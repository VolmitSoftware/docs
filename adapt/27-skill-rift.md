---
title: "Skill - Rift"
description: "Rift XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T10:21:24.320Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Rift (`rift`) gains XP from teleporting, throwing ender pearls or eyes of ender, and fighting End creatures. Travelling through a nether portal, end portal, or end gateway pays `portalTripXp` at most once per `portalTripXpCooldown`; a chorus fruit teleport pays `chorusTeleportXp` at most once per `chorusTeleportXpCooldown`. Killing a shulker or endermite pays its maximum health times `shulkerKillMaxHealthXpMultiplier` or `endermiteKillMaxHealthXpMultiplier`. Mobs from spawners, trial spawners, spawn eggs, buckets, breeding, nether portals, or golem and snowman builds, summoned minions, grave mobs, and your own pets pay no kill XP. Its 13 adaptations add short teleports, recall points, bouncing pearls, lethal-hit escape, remote storage, linked containers, item collection, targeted pearls, enderman protection, anti-levitation, and resistance after ender items are used.

[Watch the Rift Masterwork walkthrough](/adapt/masterworks/rift) to see **Riftwalker**, the 2 masteries, the capstone and each adaptation’s bonuses.

## Earning XP

Every teleport increments `rift.teleports`. Teleport XP is cooldown-gated. Throwing an ender pearl or an eye of ender pays immediately, with no cooldown. Damage to endermen, endermites, and the ender dragon pays per point of final damage after mitigation, capped at remaining health. Each target supplies up to its maximum health in Rift damage credit over ten minutes. Destroying an end crystal pays flat XP, except a crystal a player placed. Enderman kills and ender-dragon damage feed their own challenge chains.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/rift/level_up.981544def1a0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/rift/level_up-pack.7674da9181c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/rift/level_up-plain.0016ee39361e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Adaptations

Every adaptation has an Enabled control at the bottom of its level screen. Personal choices are saved per player; the server can lock controls and restrict choices. Full, half and quarter settings only reduce the earned server value. Defaults retain ordinary behavior unless a shared gesture needs one adaptation to take priority.

Anti-Levitation, Rift Visage, and Inflated Pocket Dimension are permanent. The menu asks for a confirmation before they are learned, and afterward they cannot be unlearned or refunded.

### Rift Resistance (`rift-resist`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/resist.c15c888e2a62-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/resist.d25eb3c7cc8c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/resist-pack.7e41ece97aec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/resist-pack.faf2992d0237-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/resist-plain.7973fa12d1f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/resist-plain.77da15e24679-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 5 knowledge

Right-clicking air with an eye of ender or an ender pearl in the main hand grants Resistance and 3 Rift XP. If Easy Enderchest is also learned, opening the ender chest from the hand grants Resistance for 10 ticks at amplifier 2.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `amplitude` | `1` | Resistance amplifier granted, so 1 means Resistance II. |
| `duration` | `80` | Resistance duration in ticks. |
| `activationCooldownMillis` | `4000` | Milliseconds between right-click-air activations and the XP they grant. |
| `blinkstriderResistanceTicks` | `60` | Blinkstrider Mastery: ticks of Resistance every rift teleport gives. |

### Remote Access (`rift-access`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remote Access" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/access.770334325af0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Remote Access" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/access.472f2e306ac3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Remote Access, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/access-pack.11e4e55c0ed1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Remote Access, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/access-plain.073913a2c5c1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 15 knowledge

Crafting an ender pearl with a compass creates a Reliquary Portkey. Sneak-left-click binds a container, left-click air binds the container looked at within 5 blocks, and right-click opens it; the bind and every open run container permission checks, including both halves of a double chest, breaking, burning, pushing, or exploding the container closes an open session, and a Gloss preview neither binds nor opens it.

Personal controls: Confirm unbinding (on/off); Confirm binding (on/off); Require sneak to open (on/off). Sneak-left-click air while looking away from a container clears the portkey binding and preserves the item’s other metadata. Bind and unbind confirmation each require repeating the same action within five seconds when enabled.

### Easy Enderchest (`rift-enderchest`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Easy Enderchest" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/enderchest.6975c9b1bee8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Easy Enderchest" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/enderchest.0e1b217ebdb4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Easy Enderchest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/enderchest-pack.be6dc2216f66-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Easy Enderchest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/enderchest-plain.f1eb8beb4453-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 10 knowledge

A right-click on air, a left-click on air, or a left-click on a block, with an ender chest in the main hand, opens it and starts a 100-tick cooldown on that item; a click during the cooldown is cancelled. Learned Rift Resistance also applies Resistance for 10 ticks at amplifier 2.

Personal controls: Open gesture (Left click or right-click air/Left click only/Right-click air only); Require sneaking (on/off).

### Rift Gate (`rift-gate`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/gate.36609aaed6a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/gate.3f2113f44850-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Gate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/gate-pack.a32e7cdf656b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Gate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/gate-pack.d6538f57c41f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Gate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/gate-plain.6359360131b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Gate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/gate-plain.c096b834ff37-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 30 knowledge

A sneak-left-click on a block with the crafted eye, made from an emerald, an amethyst shard, and an ender pearl, binds the current location; a sneak-left-click on air unbinds it, and a right-click starts an 85-tick channel with Levitation for 85 ticks. The eye and its cooldown are spent when the channel starts, so stowing or dropping the eye does not refund them, and a plain eye of ender can still be thrown to find a stronghold.

Personal controls: Confirm binding (on/off); Confirm unbinding (on/off); Channel countdown (on/off). Confirmation requires the same bind or unbind action again within five seconds. Countdown is private. Changing preferences never resets a committed recall cost or cooldown.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `consumeOnUse` | `true` | When true the bound eye is consumed by a completed teleport. When false the eye survives and a 150 tick cooldown gates reuse. |
| `requireCraftedEye` | `true` | When true only the crafted bound eye works and the recipe is registered. When false any eye of ender can be bound. |
| `doorwayOpenTicks` | `200` | On modded servers: ticks the gate doorway stays open after the channel. |
| `masterworkChannelShare` | `0.5` | Share of the channel a masterworked gate keeps. |

### Rift Blink (`rift-blink`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/blink.01a68ad8a446-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/blink.e417ef31316a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/blink-pack.2fa9ede66eee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/blink-pack.384c112254eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/blink-plain.2f52179086d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/blink-plain.77781c511b9b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 1 knowledge, then 7 per level

In Manual mode, a second mid-air jump in Survival blinks along your chosen direction without consuming a pearl. Use the controls at the bottom of Blink's level screen to choose how it works. Your choices affect only your player and remain saved when you change learned levels.

| Control | Choices | Default / unlock |
|---|---|---|
| Enabled | On / Off | On, level 1 |
| Phasing | Hold sneak / Aim only / Never / Automatic | Hold sneak, level 1 |
| Landing preference | Distance / Verticality | Distance, level 1 |
| Landing snap | Server depth / At most 2 blocks / Keep aimed height | Server depth |
| Exit momentum | Full / Half / Stop | Full server momentum |
| Activation | Manual / Reactive | Manual; Reactive unlocks at level 2 |
| Blink Direction | Look direction / Movement direction | Look direction, level 1; shown only in Manual mode |
| Reactive direction | Look direction / Movement direction / Away from attacker | Look direction; shown only at level 2+ in Reactive mode |

Movement direction follows your current motion, including vertical movement, and falls back to where you look when stationary. Movement speed does not increase Blink range. This direction choice is separate from Exit momentum, which controls the impulse after landing.

Hold sneak uses the normal obstacle-stopping blink unless you are sneaking. Aim only permits phasing along your chosen direction without holding sneak. Never always stops at obstacles. The server's `allowPhasing` setting overrides all phase choices.

Automatic phasing chooses mantle behavior when the chosen direction points upward with a vertical component greater than 0.2, and phase behavior when it points level or downward. Server phasing restrictions still apply. Landing snap can reduce the downward search or retain the aimed height; exit momentum can reduce or remove the server impulse.

Manual Blink takes priority over Instant Recall’s double-jump gesture while both are eligible; choosing Reactive Blink releases that gesture to Instant Recall.

Distance chooses the farthest usable landing along the chosen direction, with normal mantling onto a hit ledge when phasing is off. Verticality prefers higher usable landings near that line, within `verticalSearchHeight` and the same total range; ties prefer distance. With phasing off, raised landings must have a clear line of sight. Open-air landings can still leave you falling. Only loaded destinations available to the current region are considered.

Reactive replaces double-jump activation. A direct melee, sweep, or projectile hit triggers a blink when ready. The default direction is where you are looking. Movement direction follows your current motion, with the same stationary fallback as Manual mode. Away from attacker moves horizontally away from the attack source and falls back to look direction when that source is unavailable. Environmental damage, thorns, and Blink's own pearl damage do not trigger a reaction.

A successful reactive blink avoids the triggering attack and pays normal Blink self-damage. If no usable destination exists or the teleport is refused, the attack still hurts you. Manual and Reactive share a cooldown; changing a preference does not reset it. Further hits while a teleport is pending are not automatically dodged. Resetting or transferring player progression while a reactive teleport is pending does not erase its damage or cost.

Range is `baseDistance + (levelPercent * distanceFactor)`. Self-damage is `pearlDamageBase - ((level - 1) * pearlDamageReductionPerLevel)`, floored at `minimumPearlDamage`. The server controls these values and can lock any player preference or restrict its choices through [player preference policy](/adapt/01-installation-configuration#player-preferences).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldownMillis` | `2000` | Milliseconds between successful blinks, shared by both activation modes. |
| `pearlDamageBase` | `5.0` | Self-damage at level 1, in health points (2 = 1 heart). |
| `pearlDamageReductionPerLevel` | `1.0` | Self-damage removed per level past the first. |
| `minimumPearlDamage` | `1.0` | Minimum Blink self-damage. |
| `baseDistance` | `12` | Range before the level bonus. |
| `distanceFactor` | `20` | Additional range at maximum level. Total range is bounded to 128 blocks. |
| `groundSnapDepth` | `5` | Downward search for solid ground, bounded to 0-32 blocks. |
| `momentumCarry` | `0.35` | Velocity along the chosen blink direction after landing. |
| `minBlinkDistance` | `1.5` | Minimum accepted travel distance in blocks, at least 0.5. |
| `allowPhasing` | `true` | Allows obstacle traversal when the effective phasing preference requests it. |
| `verticalSearchHeight` | `6` | Extra upward search for Verticality, bounded to 0-16 blocks. |
| `masterworkSwapTagMillis` | `30000` | How long a sneak-hit swap tag waits for the next blink, in milliseconds, for a player who masterworked Rift. |

### Anti-Levitation (`rift-descent`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anti-Levitation" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/descent.fecef4066132-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anti-Levitation" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/descent.46d63feaee9a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Anti-Levitation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/descent-pack.f9cee80fe084-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Anti-Levitation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/descent-pack.8ba014f030e5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Anti-Levitation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/descent-plain.fa17f28b670a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Anti-Levitation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/descent-plain.3a24d58c6c96-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 3 knowledge

Sneaking while levitating removes Levitation and sets the fall-damage multiplier to -1 for `cooldown * 20` ticks. Fall speed does not change.

Personal controls: Levitation cancellation (Press sneak/Automatic).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldown` | `5.0` | Seconds between uses, and also the length of the fall damage protection. |

### Rift Visage (`rift-visage`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Visage" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/visage.d76add4371c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Visage" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/visage.a58424e72c83-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Visage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/visage-pack.cde5d9e2a092-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Visage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/visage-pack.269fd410c7d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Visage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/visage-plain.c5f08fe1e68b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Visage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/visage-plain.b66731be9ccb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 2 knowledge

An enderman does not target a player who has at least one ender pearl anywhere in the inventory, unless the player hurt it or an enderman next to it.

### Ender Taglock (`rift-ender-taglock`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/ender_taglock.56d30685ec76-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ender Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/ender_taglock.b817da8f8bbd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ender Taglock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/ender_taglock-pack.2cd9e690741c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ender Taglock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/ender_taglock-pack.701a4e019846-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ender Taglock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/ender_taglock-plain.30707f6533a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ender Taglock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/ender_taglock-plain.a65ddf97ae86-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 7 knowledge

Sneak-hitting with a plain ender pearl in the main hand tags an entity and deals no damage; throwing that pearl teleports the target, not the thrower. Level 1 tags passive and hostile mobs, level 2 adds villagers and large targets, level 3 tags any entity including players, and the throw cooldown floors at 4 ticks.

Personal controls: Taglock targets (All eligible targets/Hostile mobs only/Animals only/Players only); Confirm binding with a second hit (on/off). When confirmation is enabled, repeat the same tagging hit within five seconds; the first hit does not bind or deal damage.

The health cost does not knock the affected player back.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `throwCooldownTicksBase` | `30` | Cooldown between tagged pearl throws before the level reduction, in ticks. |
| `throwCooldownTicksFactor` | `14` | Cooldown ticks removed at max level. |
| `suppressPearlTeleportWindowMillis` | `250` | How long the thrower's own vanilla pearl teleport stays suppressed after a taglocked pearl lands. |
| `largeWidthThreshold` | `1.3` | Hitbox width in blocks at or above which a target counts as large for level 2. |
| `largeHeightThreshold` | `2.35` | Hitbox height in blocks at or above which a target counts as large for level 2. |
| `xpOnTag` | `8` | Rift XP granted for tagging an entity. |
| `tagXpWindowMillis` | `600000` | Milliseconds to replenish one stack of tagging XP credit, so tagging pearl after pearl stops paying. Clamped to 1000–86400000. |
| `xpOnThrow` | `5` | Rift XP granted for throwing a tagged pearl. |
| `xpOnTeleport` | `14` | Rift XP granted when a tagged target is relocated. |
| `damageSender` | `true` | When true the thrower takes the pearl teleport damage. When false the teleported target takes it instead. |
| `masterworkDazeTicks` | `40` | Ticks of Slowness and Weakness a taglocked target lands with when the thrower masterworked Rift. |

### Inflated Pocket Dimension (`rift-inflated-pocket-dimension`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inflated Pocket Dimension" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/inflated_pocket_dimension.914eafa3e41c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Inflated Pocket Dimension" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/inflated_pocket_dimension.20bc93d5ae80-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Inflated Pocket Dimension, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/inflated_pocket_dimension-pack.7fb92295e609-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Inflated Pocket Dimension, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/inflated_pocket_dimension-plain.90ef11276fb3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 7 knowledge

With an empty main hand, right-clicking a block, or right-clicking or left-clicking air at the block looked at within 5 blocks, pulls that block from the ender chest; while placing, a low stack refills up to `buildRefillAmount` or the item's max stack, whichever is smaller. A sneak-drop stores the item in the ender chest instead of dropping it. Storage XP and its milestone credit share an allowance of one stack per material, replenished gradually over `transferXpWindowMillis`; the allowance survives reconnects. The item's actual stack limit applies, including 16-item and unstackable materials.

Personal controls: Pull on click (on/off); Refill building stack (on/off); Store sneak-dropped items (on/off); Item selection (All eligible items/Blocks only/Food only).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `buildRefillAmount` | `64` | Items pulled from the ender chest to top up the held stack while building. |
| `rightClickPullAmount` | `64` | Items pulled per right-click on a block. |
| `xpPerTransferredItem` | `0.08` | Rift XP per storage-credit item, subject to the per-material allowance. Pulls and build refills award no XP. |
| `transferXpWindowMillis` | `600000` | Milliseconds to replenish one stack of storage credit per material. Clamped to 1000–86400000. |

### Void Magnet (`rift-void-magnet`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_magnet.989e0aeba7cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_magnet.0738787766d0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Magnet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_magnet-pack.acc2f2e6b366-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Magnet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_magnet-pack.69db176f92f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Magnet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_magnet-plain.0d0a19388946-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Magnet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_magnet-plain.7e74cea7cba4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Sneaking pulls nearby item drops into the ender chest on a repeating pulse. Radius is capped at 16 blocks, items per pulse at 32, and the pulse delay floors at 2 ticks; an item the player could not pick up by hand stays on the ground. Player-thrown drops can be collected but earn no magnet XP or item-pull milestone credit.

Personal controls: Collection control (While sneaking/Automatic collection); Pickup destination (Ender chest then inventory/Inventory then ender chest/Ender chest only/Inventory only); Item selection (All eligible items/Blocks only/Food only). Automatic collection stays armed until its mode or Enabled control is changed. Server destination restrictions still apply.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `allowEnderChestOverflow` | `false` | When true, items that do not fit in the ender chest go to your normal inventory. When false they stay on the ground. |
| `radiusBase` | `5` | Magnet radius in blocks before the level bonus. |
| `radiusFactor` | `9` | Magnet radius in blocks added at max level. |
| `maxItemsBase` | `10` | Item drops pulled per pulse before the level bonus. |
| `maxItemsFactor` | `22` | Item drops per pulse added at max level. |
| `pulseTicksBase` | `20` | Ticks between pulses before the level reduction. |
| `pulseTicksFactor` | `12` | Ticks removed from the pulse delay at max level. |
| `xpPerMovedItem` | `0.7` | Rift XP per collected item that was not thrown by a player. |
| `masterworkRadiusMultiplier` | `1.5` | Multiplies the pull radius for a player who masterworked Rift; the hard radius cap still applies. |

### Void Skin (`rift-void-skin`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_skin.7c1a95721abd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_skin.f7fde2afb4ef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_skin-pack.393c10c5571e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_skin-pack.d95d48930862-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_skin-plain.271563a33e5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/void_skin-plain.22edb77b6c59-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 6 knowledge, then 8 per level

A hit whose remaining damage would exhaust your health after armor, resistance, and absorption is cancelled, spends one plain ender pearl, and blinks the player to a safe spot or, if none exists, to the current world spawn; the search radius is clamped to 3-16 blocks. With no plain pearl, a cooldown still running, or no usable world spawn, the hit lands.

The cooldown starts when the lethal hit is prevented and continues across reconnects, server restarts, configuration reloads, unlearning, and personal-setting changes. A failed or interrupted escape returns its reserved pearl but keeps the cooldown. If no destination or payment is available before the hit is prevented, neither the pearl nor the cooldown is spent.

Personal controls: Death-save priority (First/Normal/Last); Plain pearl reserve (No reserve/Keep 1 pearl/Keep 4 pearls); Rescue damage causes (All lethal damage/Combat damage only/Environmental damage only); World spawn fallback (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldownBaseMillis` | `120000` | Milliseconds between escapes at level 1. |
| `cooldownReductionPerLevelMillis` | `18000` | Cooldown milliseconds removed per level past the first. |
| `minimumCooldownMillis` | `45000` | Floor on the escape cooldown, in milliseconds. |
| `resistanceTicksBase` | `60` | Resistance duration after an escape before the level bonus, in ticks. |
| `resistanceTicksPerLevel` | `20` | Resistance ticks added per level. |
| `resistanceAmplifier` | `2` | Resistance amplifier applied after an escape, so 2 means Resistance III. |
| `searchRadius` | `9` | Horizontal search radius for a safe blink spot, in blocks. |
| `minRadius` | `4` | Shortest horizontal blink distance, in blocks. |
| `xpOnEscape` | `40` | Rift XP granted when an escape triggers. |
| `masterworkResistanceMultiplier` | `2.0` | Multiplies the Resistance time after an escape for a player who masterworked Rift; the escape still costs a pearl. |
| `lastDoorInvisibleTicks` | `200` | Last Door Mastery: ticks of Invisibility an escape gives. |

### Pearl Rebound (`rift-pearl-rebound`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Rebound" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/pearl_rebound.6ef9d467e260-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Rebound" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/pearl_rebound.bd157cb1cda2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pearl Rebound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/pearl_rebound-pack.b86a2eb87fe9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pearl Rebound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/pearl_rebound-pack.576f6ed3effb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pearl Rebound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/pearl_rebound-plain.1950643ab00c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pearl Rebound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/pearl_rebound-plain.9e479d64157f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 3 knowledge, then 5 per level

A plain ender pearl rebounds once. Fetch Shot, Floaters, and Pinning Shot can apply to the same pearl and remain attached after its bounce. Ender Taglock and other exclusive projectile payloads prevent rebound. Ricochet Bolt does not bounce pearls; Pearl Rebound controls their bounce. Damage reduction and aim bias both cap at 0.9.

Personal controls: Pearl rebound (on/off); Pearl damage reduction (on/off); Require sneak when throwing (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `damageReductionBase` | `0.3` | Fraction of pearl teleport damage removed at level 1, 0-1. |
| `damageReductionPerLevel` | `0.15` | Extra damage reduction fraction per level past the first. |
| `aimBiasBase` | `0.3` | Fraction the rebounded pearl steers toward your look direction at level 1, 0-1. |
| `aimBiasPerLevel` | `0.15` | Extra steering fraction per level past the first. |
| `reboundSpeed` | `1.5` | Launch speed of the rebounded pearl, in blocks per tick. Floor is 0.4. |
| `xpOnRebound` | `6` | Rift XP granted each time a pearl rebounds. |
| `masterworkBanks` | `2` | Surfaces a pearl banks off for a player who masterworked Rift. |

### Rift Conduit (`rift-conduit`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Conduit" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/conduit.d198c92e31f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Conduit" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/conduit.64cdd884f3e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Conduit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/conduit-pack.0303fcce009b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Conduit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/rift/conduit-plain.f5ac185bf76e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 8 knowledge

A plain ender pearl sneak-right-clicked on a container becomes a conduit taglock, and right-clicking a second container links the pair. Items move when either container closes, both ends re-check container permissions, and rejected items return to the source; throughput is clamped to 1-1152 items, range to 512 blocks, a miss only prints a hint, a plain pearl captures a source only on a sneak-click, and the taglock cannot be thrown without this adaptation.

Personal controls: Link containers (on/off); Transfer on close (on/off); Item selection (All eligible items/Blocks only/Food only). An item filter applies when you close a link that you created. Other players closing it use ordinary transfer rules, subject to their own Enabled and Transfer on close controls. Links without an owner retain ordinary transfer rules.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `throughputBase` | `48` | Items moved per flow before the level bonus. |
| `throughputFactor` | `336` | Items per flow added at max level. |
| `rangeBase` | `24` | Binding range in blocks before the level bonus. |
| `rangeFactor` | `200` | Binding range in blocks added at max level. |
| `crossDimensionAtMax` | `true` | Allows linking containers in different worlds once the adaptation is at max level. |
| `xpOnLink` | `30` | Rift XP granted when a new link is formed. |
| `xpPerFlow` | `0.4` | Rift XP granted per item flowed between linked containers. |
| `transferXpWindowMillis` | `600000` | Milliseconds to refill one stack of flow XP credit per material, so moving the same items back and forth stops paying. |
| `masterworkHopperFlowDelayTicks` | `20` | Ticks after a hopper feeds a linked container before it flows to its partner, for an owner who masterworked Rift. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/rift.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole Rift skill off when false. |
| `skillColor` | `"&5"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `portal`, `chorus`, `teleport`, `throw`, `damage`, `kill`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `portal = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `throwEnderpearlXP` | `65` | XP granted per ender pearl thrown. |
| `throwEnderEyeXP` | `30` | XP granted per eye of ender thrown. |
| `teleportXP` | `15` | XP granted per teleport, subject to the teleport cooldown. |
| `teleportXPCooldown` | `60000` | Milliseconds between teleport XP awards. The stat still counts every teleport. |
| `destroyEndCrystalXP` | `250` | XP granted for destroying an end crystal no player placed. |
| `damageEndermanXPMultiplier` | `4` | XP per point of damage dealt to endermen. |
| `damageEndermiteXPMultiplier` | `2` | XP per point of damage dealt to endermites. |
| `damageEnderdragonXPMultiplier` | `8` | XP per point of damage dealt to the ender dragon. |
| `challengeRiftReward` | `500` | Base XP reward for every Rift challenge chain. |
| `portalTripXp` | `40` | XP for travelling through a nether portal, end portal, or end gateway. |
| `portalTripXpCooldown` | `60000` | Milliseconds between paid portal trips. |
| `chorusTeleportXp` | `20` | XP for a chorus fruit teleport. |
| `chorusTeleportXpCooldown` | `10000` | Milliseconds between paid chorus fruit teleports. |
| `shulkerKillMaxHealthXpMultiplier` | `3` | XP per point of maximum health for killing a shulker. |
| `endermiteKillMaxHealthXpMultiplier` | `3` | XP per point of maximum health for killing an endermite. |
| `masterworkBlinkCharges` | `3` | Masterwork: Rift Blink charges a masterworked player holds. |
| `masterworkBlinkLineDamage` | `4.0` | Masterwork: damage a blink deals to each creature on its line. |
| `masterworkBlinkGlowTicks` | `60` | Masterwork: ticks a creature on a blink's line glows. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_rift_50` | 50 | `challengeRiftReward` |
| `challenge_rift_500` | 500 | `challengeRiftReward` x 3 |
| `challenge_rift_5k` | 5000 | `challengeRiftReward` x 8 |
| `challenge_rift_pearls_50` | 50 | `challengeRiftReward` |
| `challenge_rift_pearls_500` | 500 | `challengeRiftReward` x 3 |
| `challenge_rift_enderman_50` | 50 | `challengeRiftReward` |
| `challenge_rift_enderman_500` | 500 | `challengeRiftReward` x 3 |
| `challenge_rift_dragon_500` | 500 | `challengeRiftReward` |
| `challenge_rift_dragon_5k` | 5000 | `challengeRiftReward` x 3 |
| `challenge_rift_crystal_10` | 10 | `challengeRiftReward` |
| `challenge_rift_crystal_100` | 100 | `challengeRiftReward` x 3 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Rift upgrades](/adapt/upgrades/rift).
