---
title: "ByteCompanions: Companions and collections"
description: "The dashboard, collection, loadouts, personalization, interactions, trials, viewer settings, and starter setup"
published: true
date: 2026-11-26T00:00:00.000Z
tags: "bytecompanions, companions, collections"
editor: markdown
dateCreated: 2026-10-08T00:00:00.000Z
---

This page describes what players do with companions: the menus, loadouts, names and outfits, actions, private trials, and viewer settings. It ends with the eight starter companions and the operator setup menu.

## Companion definitions

Each `companions/<id>.toml` file defines one companion: its model (`HEAD` or `FULL_BODY`), the menu item under `display.item`, appearance flags and scale, equipment per slot, animations per channel, and optional `display.category` and `variants`. Saving a file applies it through hot reload. `appearance.scale` accepts `-1` for the default or a value above zero.

`display.rarity` sets the tier shown in menus: `common` (the default), `uncommon`, `rare`, `epic`, `legendary`, or `mythic`. An optional `[shop]` section sells the companion for Vault money; `price` is a positive number and `duration` is a time such as `7d`, or `permanent` (the default). See [Vault](/bytecompanions/09-integrations#vault).

```toml
[display]
rarity = "legendary"

[shop]
price = 5000.0
duration = "30d"
```

Categories and variant IDs use 1 to 32 lowercase letters, digits, underscores, or hyphens. A companion without `display.category` is in `general`. Players see variants as outfits in Personalize. At most 32 variants per companion, and a player needs `bytecompanions.variant.<companion>.<variant>` to choose one.

A variant either lists its own `equipment`, with an optional plain `name` of up to 32 characters for the menus, or has one key, `template`, naming another definition with the same model. An equipment variant replaces only the slots it lists and keeps the rest. A template variant borrows that definition's equipment and animations but not its bonuses.

Either form takes an optional `required-level` from 1 to 1000. The outfit then unlocks on its own once the companion reaches that level, without the variant node. The menu shows the level it needs, and the owner gets a chat line on the level-up that unlocks it. The `bee` starter carries a commented example.

```toml
[display]
category = "miniatures"

[variants.gilded]
name = "Gilded"

[variants.gilded.equipment.HEAD]
material = "GOLDEN_HELMET"

[variants.gilded.equipment.HAND]
material = "GOLDEN_SWORD"

[variants.moss]
template = "mushroom"
```

The starter companions include outfits: Gilded and Shadow on `warrior`, Snow Trail and Desert Trail on `scout`, Weathered and Oxidized on `copper`, Brown Cap on `mushroom`, Armored on `myself`, Carved Pumpkin on `lantern`, and Beehive on `bee`. Servers that installed the starters before 2.0.0 keep their existing files, so `/bytecompanions setup` does not add these outfits; copy the `variants` tables from a fresh install instead.

A player needs `bytecompanions.companion.<id>` to equip a companion. `general.companionLimits` caps how many companions, full-body models, and head-only models one player can equip at once. An `exclusive = true` companion cannot share the player with another companion.

### Overlays

An armor stand holds one item per slot. Overlays add more: each `overlays.<id>` table is an extra invisible stand that moves, turns, and poses with the companion and wears its own equipment, so one slot can show several items, such as a helmet over a player head.

| Key | Default | Effect |
|---|---|---|
| `overlays.<id>.equipment.<SLOT>` | none | An item for that slot on the overlay. Slot names and item keys are the same as the companion's own `equipment` tables. |
| `overlays.<id>.lock-head-yaw` | `false` | `true` holds the overlay's head straight ahead with no pitch or yaw, while the companion's head keeps turning. Body rotation and arm and leg poses always follow the companion. |

An overlay never shows its own body, arms, base plate, or name; only its equipment is visible. It is small when the companion's `appearance.small` is `true` and uses the companion's `appearance.scale`. Companion Studio has no overlay fields, and saving a companion from Studio keeps its `overlays` tables.

```toml
[equipment.HEAD]
material = "PLAYER_HEAD"

[overlays.crown.equipment.HEAD]
material = "GOLDEN_HELMET"
```

## Dashboard and collection

`/bytecompanions menu` opens the collection: a six-row menu with 45 companions per page and a control row along the bottom. Each entry shows its rarity, level and progress, and whether it is equipped, available, or locked; a timed unlock also shows its time left. The bottom row holds the access filter (all, owned, locked, favorites), the category filter, search, sort (name, rarity, level, owned first), page arrows, settings, and close. Search asks for text in chat, matches IDs and names, expires after 60 seconds, and accepts `cancel`; while a search is active the center button clears it. Owned means the player has the companion's permission or a stored unlock. Filters last for the current connection.

Selecting a companion opens its dashboard. The top shows the companion and an equip toggle, or a Buy button when it is for sale and not owned. Below are particles, bonuses, upgrades, boosts, personalization, actions, loadouts, and a private trial, with a favorite toggle in the bottom row. Bonus pages are read-only and show stacking and overridden contributions; Refresh updates them. With `menus.rightClickDashboard` on, a main-hand right-click on your own companion opens the same dashboard. Off-hand clicks, attacks, other players, and decorations do not. Players with `bytecompanions.command.setup` find the setup button in settings, and in an empty collection.

Equip and remove feedback waits for the database write. A failed write keeps the visual change for the session and warns that it may revert after reconnecting. While a player's data is still loading, the menus report it instead of creating an empty record.

## Unlock items

`/bytecompanions unlock item <player> <target> [time]` gives the player a glowing paper item for a companion, particle, or outfit unlock. Right-clicking it stores the unlock and uses up one item. A player who already owns the unlock keeps the item. If the unlock cannot be saved, the item comes back. Items for a companion or effect that no longer exists are refused and kept.

## Mystery boxes

`features/boxes.toml` defines boxes: an item name and material, and 1 to 54 weighted rewards. A reward `target` uses the same format as `/bytecompanions unlock`, with an optional `time` such as `7d`. `/bytecompanions box give <player> <box> [amount]` hands out box items. Right-clicking one opens a spinning reel that slows down and stops on the reward, then stores the unlock. The reward is saved before the spin starts, so closing the window early only skips the animation.

A reward the player already owns forever is never drawn. When every reward is owned, the box is kept and the player is told. If the unlock cannot be saved, the box comes back. `[settings]` sets `spin-ticks` (1 to 20) and `spin-steps` (8 to 60).

## Loadouts

`/bytecompanions loadouts` lists saved loadouts. A loadout stores the equipped companion IDs with each one's name, outfit, particle choice, and formation order. Save current loadout asks for a name in chat; names use 1 to 32 letters, digits, underscores, or hyphens and are stored in lowercase, and saving under an existing name replaces it. `collections.maximumLoadouts` caps the count.

Each entry lists its companions. Left-click uses the loadout; right-click opens its details, which show every companion's name, outfit, effect, and formation, with buttons to use it, update it with the companions out now, or delete it. The loadout in use is highlighted. Deleting has its own confirmation screen.

Using a loadout rechecks permissions, available definitions, particle access, exclusivity, and companion limits, then replaces the whole selection in one step. A cancelled equip or remove rejects the whole transition.

## Personalization

Personalize has four buttons, each showing its current value. Name: left-click to rename (a plain name of up to 32 characters), right-click to reset. Outfit: left-click to choose a permitted variant, right-click to go back to the default. Formation: left-click and right-click step through default, line, grid, orbit, and hat. Hat sits the companion on the player's head, and further companions stack upward in line order. It needs `bytecompanions.formation.hat`. Place in line: left-click moves the companion forward among equipped companions, right-click moves it back. These choices belong to the player and never edit the shared definition. Name prompts arrive in chat, expire after 60 seconds, and accept `cancel`. Changing a name or formation keeps the selected particle effect. Removing a companion keeps its particle choice for the next equip; only explicit particle removal clears it.

## Interactions

The dashboard offers Pet, Wave, Sit, Stay, and Call; `/bytecompanions interact <action> [companion]` does the same. Sit and Stay hold the companion in place until Call, a world change, or a distance of more than 16 blocks. Pet and Wave play a two-second pose. Actions share a two-second cooldown, which Call bypasses. With `collections.idleReactions` on, a stationary companion reacts on its own about every 30 seconds. Head-only models cannot show limb poses. `collections.personalityEnabled = false` hides the actions and rejects the command.

## Presence

`[presence]` in `config.toml` controls how companions show around their owner. With `hideWhenInvisible` on, an invisible player's companions disappear for everyone, the owner included, and return when the effect ends. `combatHideSeconds` hides them for that many seconds after the player deals or takes damage from a player, mob, or projectile; 0 turns it off.

With `levelNametag` on, companions that level up show their level after the nametag. Each player can turn it off for their own companions with `/bytecompanions nametag off`; the choice is stored on the player. With `chatBubbles` on, a companion says a short line in place of its nametag when it levels up or eats a treat, for `bubbleSeconds`.

## Private trials

Try privately shows a companion to the player alone for `collections.trialSeconds`, including companions the player cannot equip. A trial grants no bonuses and changes no saved selection. One trial is active per player; starting another replaces it. Stop private trial, expiry, a real equip of the same companion, death, a world change, quitting, or a runtime reload ends it.

## Viewer settings

`/bytecompanions settings` opens viewer settings. They change what you see, not what others see or what you have equipped, and they persist with your collection profile.

| Choice | Effect |
|---|---|
| Visibility: All companions | See every eligible companion and the static decorations |
| Visibility: Only mine | See only your own companions |
| Visibility: Hide companions | See no companions, decorations, or their particles |
| Particles: Full | Receive every particle frame |
| Particles: Reduced | Receive every other frame |
| Particles: Off | Receive no companion particles |

`performance.maximumParticleIntensity` caps the particle choice; the more restrictive of the two applies.

A hidden owner (Bukkit `hidePlayer` or a true `vanished` metadata value) still sees their own companions, while nobody else does. `serverRules.hiddenWorlds` and a WorldGuard `bytecompanions-visuals` deny flag hide companions without touching saved selections.

## Starter companions

Fresh installs receive eight companions built from vanilla blocks, equipment, dyed armor, and player heads. They float or hover beside the player. The survival bonuses come from the bundled feature files and apply only when the matching feature is on.

| ID | Name | Model | Category | Bundled survival bonus |
|---|---|---|---|---|
| `bee` | Honey Nest | Head | `nature` | Speed I |
| `copper` | Copper Tinker | Full body | `miniatures` | +10% block experience |
| `lantern` | Lantern Wisp | Head | `charms` | none |
| `mushroom` | Moss Forager | Full body | `nature` | Night Vision I |
| `myself` | Mini Me | Full body | `miniatures` | Speed I |
| `rainbow` | Color Runner | Full body | `miniatures` | Speed I |
| `scout` | Trail Scout | Full body | `miniatures` | +10% fishing experience |
| `warrior` | Pocket Knight | Full body | `miniatures` | +10% mob experience |

Mini Me uses the player's own head. The three Speed entries use highest-value stacking, so they do not add up. The bundled attribute file has no active entries.

## Starter setup

`/bytecompanions setup` opens a player-only menu for operators with `bytecompanions.command.setup`. Choose Cosmetic companions or Survival companions, review the changes, then confirm Apply setup.

| Profile | Changes to `config.toml` |
|---|---|
| Cosmetic | `features.attributes`, `features.buffs`, and `features.effects` off; `features.particles` on; `features.progression` and `features.boosters` off |
| Survival | `features.attributes`, `features.buffs`, and `features.effects` on; `features.particles` on; `features.progression` and `features.boosters` off |

Both profiles install any missing starter companion file, keep existing companion and feature files, and leave every other setting alone. Survival therefore activates every bonus already defined in the feature files, including custom companions. Setup grants no player permissions.

The confirmation is bound to the configuration revision it was opened with; if the file changed meanwhile, reopen setup. A failed apply keeps the previous settings and removes the files that attempt created.

## Related pages

- [Commands and permissions *The player commands and the nodes behind each menu*](/bytecompanions/02-commands-permissions)
- [Configuration *The `collections`, `menus`, and `general.companionLimits` sections*](/bytecompanions/03-configuration)
- [Companion Studio *Editing the shared definitions*](/bytecompanions/06-companion-studio)
- [Particles and features *Particle effects and the bonus feature files*](/bytecompanions/08-particles-and-features)
{.links-list}
