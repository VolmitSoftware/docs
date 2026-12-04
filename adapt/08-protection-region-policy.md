---
title: "Protection & Region Policy"
description: "WorldGuard flags, claim protection, and region policy"
published: true
date: 2026-11-27T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

WorldGuard flags and claim protectors gate Adapt. A protector allows or denies a block break, a hit, a container open, or the activator click. WorldGuard also has five region flags.

Flags are registered when Adapt enables. Install or remove WorldGuard, then restart. `protectorSupport.worldguard = false` removes WorldGuard from the default set. A per-adaptation override of `WorldGuard = true` adds it back, and that protector still reads `use-adaptations`.

With no region-policy provider, gameplay XP uses multiplier 1.0 and players receive no region power bonus or grants. A provider error blocks gameplay XP until Adapt is restarted or re-enabled. Power bonuses and region grants return to their defaults on the next tick.

## Flags

```
/rg flag <region> use-adaptations deny
/rg flag <region> adapt-xp deny
/rg flag <region> adapt-xp-multiplier 2.5
/rg flag <region> adapt-power-bonus 8
/rg flag <region> adapt-unlock-adaptations stealth-shadowmeld,axe-chop
```

`use-adaptations deny` forces active level 0 in that region. WorldGuard bypass applies to this flag.

`adapt-xp deny` zeroes gameplay awards, including silent and spatial XP. The location is the one the skill passed, often the block; awards without an explicit location use the player's current position. Bypass applies to `adapt-xp` only. `adapt-xp-multiplier` applies before novelty and the skill-line multipliers. Overlapping regions do not compound. `0` zeroes the award. Bypass does not apply to the multiplier, the power bonus, or unlocks. Where the multiplier sits in the award is in [Configuration math](/adapt/05-configuration-math).

`adapt-power-bonus` is added to max power on the one-second tick from the player's position. It is not saved. The next tick outside a region that sets it clears the bonus. If used power then exceeds max power, whole learned adaptations are unlearned and refunded as a normal unlearn does (knowledge and Vault refund of their paid levels; nothing under `hardcoreNoRefunds`): ones no other learned adaptation requires first, then the lowest-level ones, ties by skill id and adaptation id. Removing a prerequisite also removes and refunds the adaptations whose requirement it breaks. Moving to an equal or higher bonus removes nothing. Region grants are exempt. `/adapt debug mode` skips that removal.

`adapt-unlock-adaptations` takes adaptation ids, such as `rift/blink` or `alchemist:alchemy/transmute`, or `*`. A bare id is in the `adapt` namespace. Names are trimmed and lowercased. Applicable regions are combined. Each listed adaptation is granted at level 1 while the player is inside, when the skill and adaptation are enabled. Grants cost no knowledge, currency, or power, and are removed on leave, quit, and profile load. An adaptation the player already learned is left as a normal learned adaptation.

Buying a grant charges from level 0, including the granted level, and the result is a normal learned adaptation. Unlearning a grant refunds nothing. Unlearning one while still inside grants it again on the next tick.

## Protectors

`protectorSupport.*` selects the default set. A core-config reload rebuilds that set. Installing or removing a protection plugin needs a restart.

`protectionOverrides.<adaptation id>` sets a protector name to `true` to add it or `false` to remove it for that adaptation. Quote the id, which contains `/`; a bare id is in the `adapt` namespace. The activator click uses the default set only.

```toml
[protectionOverrides."rift/blink"]
WorldGuard = true
GriefPrevention = false
```

An override cannot add a protector whose plugin was absent at enable. An unknown name is skipped.

Addons can register protectors of their own, which appear in overrides under the names their addons give them.

### Fabric, Forge and NeoForge

On modded servers the server's own rules are the protector `claims`, on by default. It checks spawn protection, the world border, build height, adventure mode, the PVP rule and team friendly fire, and fires the loader's break event so claim mods such as FTB Chunks, Open Parties and Claims, Flan, Cadmus and Get Off My Lawn can refuse a break. Turn it off for one adaptation with an override:

```toml
[protectionOverrides."rift/blink"]
claims = false
```

A protector that fails while answering counts as a denial, and the failure is logged with the protector's name.

Container and item actions also fire the normal Bukkit events before Adapt changes the world. Cancelling the event stops Adapt. Adapt ignores checks it marked itself. Remote inventories do not apply vanilla reach, chest obstruction, spectator, or lock rules. Adapt dispatches these events:

| Feature | Events dispatched |
|---|---|
| Rift Access and deferred Rift Conduit actions | Marked `RIGHT_CLICK_BLOCK` for every physical container block, including both halves of a double chest. Refused when a listener denies block use |
| Initial Rift Conduit gesture | Uses its real clicked-block event and probes any other physical half |
| Indirect item-entity transfers | `PlayerAttemptPickupItemEvent` first on Paper. When capacity allows, `PlayerPickupItemEvent` then `EntityPickupItemEvent` on both Paper and Spigot |
| Veinminer | Waits for the original block to finish breaking, then uses the player's native break action for every sibling |
| Time in a Bottle | Plans a sapling tree without changing the world, authorizes the complete footprint, then fires `StructureGrowEvent` before generation |
| Chronos crop acceleration, Compost Cascade, Builder's Wand, Magic Foundation, Seed Sower, Coral Gardener | Marked `BlockBreakEvent` or `BlockPlaceEvent` authorization checks as applicable, before committing |
| Deconstruction | The normal pickup-event sequence before it replaces a dropped item |

On Folia, an adaptation whose targets span more than one region is skipped. Air-click targeting is off. A direct block click still runs.

## Reference

### Region flags

| Flag | Type | Default | Effect |
|---|---|---|---|
| `use-adaptations` | State | unset | `deny` makes every adaptation inert inside the region |
| `adapt-xp` | State | `allow` | `deny` zeroes gameplay XP earned in the region |
| `adapt-xp-multiplier` | Double | unset (`1.0`) | Scales XP earned in the region, clamped to `[0, 1000]` |
| `adapt-power-bonus` | Integer | unset (`0`) | Extra max power while standing in the region, clamped to `[-4096, 4096]` |
| `adapt-unlock-adaptations` | Set of String | unset (empty) | Temporarily grants the named adaptations at level 1. `*` grants all |

A non-finite multiplier resolves to `1.0`. Max power itself floors at `0`. A large negative power bonus cannot produce a negative budget.

```
maxPower = max(0, floor(maxPowerScale * sqrt(masterLevel)) + regionPowerBonus)
```

### Policy defaults

| Condition | Result |
|---|---|
| No installed policy source | Default policy |
| Missing player or missing location with a healthy provider | Default policy |
| `protectorSupport.worldguard = false` with a healthy provider | Default policy |
| Provider error | Gameplay XP blocked; no region power bonus or grants |
| Source quarantined | Gameplay XP blocked; other policy values use defaults; the provider is not queried until Adapt is re-enabled |

### Protector settings

| Config key | Default | Soft depend | Protector name |
|------------|---------|-------------|----------------|
| `protectorSupport.worldguard` | `true` | WorldGuard | `WorldGuard` |
| `protectorSupport.factionsClaim` | `false` | Factions | `Factions` |
| `protectorSupport.chestProtect` | `true` | ChestProtect | `ChestProtect` |
| `protectorSupport.residence` | `true` | Residence | `Residence` |
| `protectorSupport.griefdefender` | `true` | GriefDefender | `GriefDefender` |
| `protectorSupport.griefprevention` | `true` | GriefPrevention | `GriefPrevention` |
| `protectorSupport.lockettePro` | `true` | LockettePro | `LockettePro` |

Each WorldGuard check also requires `use-adaptations` to be unset or `allow`:

| Adapt check | WorldGuard flag |
|---|---|
| `checkRegion` | `use-adaptations` |
| `canBlockBreak` | `use-adaptations` + `BLOCK_BREAK` |
| `canBlockPlace` | `use-adaptations` + `BLOCK_PLACE` |
| `canPVP` | `use-adaptations` + `PVP` |
| `canPVE` | `use-adaptations` + `DAMAGE_ANIMALS` |
| `canInteract` | `use-adaptations` + `INTERACT` |
| `canAccessChest` | `use-adaptations` + `CHEST_ACCESS` |

GriefPrevention checks the claim at the location Adapt checks:

| Adapt check | GriefPrevention rule |
|---|---|
| `canBlockBreak`, `canBlockPlace` | Build trust in the claim. Claim owners, players ignoring claims, and players with `griefprevention.adminclaims` in an admin claim pass. |
| `canAccessChest` | Container trust in the claim. |
| `canPVE` for a mob | Monsters always pass. Creatures, such as animals, fish, golems, and villagers, need container trust while GriefPrevention's `GriefPrevention.Claims.ProtectCreatures` setting is on. Bats, armor stands, and other mobs that are not creatures pass. |

GriefPrevention counts as monsters every monster, shulkers, the killer bunny, aggressive pandas, and hoglins and polar bears that are hunting and were not lured. `canPVP`, `canInteract`, `checkRegion`, and `canPVE` checks that name only a location are not limited by GriefPrevention. The mob check covers damage from golems and Adapt minions such as skeletal servants, a Rancher's work on animals, and adaptations that pass the mob they hit. Adaptations that judge a hit by its location use the location check.

Factions checks the faction that owns the location's chunk. Wilderness and admin bypass pass every check:

| Adapt check | Factions rule |
|---|---|
| `canBlockBreak` | The faction's `DESTROY` permission for the player |
| `canBlockPlace` | The faction's `BUILD` permission for the player |
| `canAccessChest` | The faction's `CONTAINER` permission for the player |
| `canPVP` | The player's own territory, or territory that allows PvP |
| `canPVE` for a mob | Monsters always pass. Creatures need the player's own territory. |
| `checkRegion` | The player's own territory |

Factions sorts monsters and creatures as GriefPrevention does, except that a hunting hoglin or polar bear always counts as a monster. `canInteract` and `canPVE` checks that name only a location are not limited by Factions.
