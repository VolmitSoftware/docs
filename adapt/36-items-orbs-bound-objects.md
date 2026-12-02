---
title: "Items, Orbs & Bound Objects"
description: "Experience orbs, backpacks, bound items, and stored item data"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Adapt stores custom data on ordinary items. Most of these items require the owning adaptation and still check level, permission, world, and protection. Experience and knowledge orbs do not: the player using them receives the stored reward.

## Orbs

Both orbs default to snowballs. Their material, model, and optional head texture are configurable through `items.experience-orb` and `items.knowledge-orb` in [models.toml](/adapt/06-gui-customization#modelstoml-format). `/adapt experience` and `/adapt knowledge` need `adapt.cheatitem`. From console the player argument is required. `all` writes every enabled skill. `random` picks one skill. Any other argument must be a skill id. `master` is not a skill id. `/adapt give` hands out these and every other Adapt item: [Giving items](/adapt/04-commands-permissions#giving-items).

Right-click with an orb in either hand to receive its reward. Successful use consumes one orb, including in Creative mode, and suppresses the base item's placement or projectile action. Existing orbs remain usable after appearance configuration changes; new orbs use the current appearance. Names and lore are editable through [Localization](/adapt/07-localization).

| Orb | Command | Payload |
|---|---|---|
| Experience | `/adapt experience <skill\|all\|random> [amount=10] [player]` | Skill XP |
| Knowledge | `/adapt knowledge <skill\|all\|random> [amount=10] [player]` | Knowledge |

## Bound items

Item data survives drops, chests, and restarts. Trigger, cooldown, range, and recipe rules are on the owning skill page.

| Item | Base | Owning adaptation | Stored data |
|---|---|---|---|
| Backpack | `BUNDLE` | Crafting: Backpacks. Read by Architect: Supply Line | Id, mode, capacity, used amount, serialized contents |
| Bound ender pearl | `ENDER_PEARL` | Rift: Ender Taglock, Rift Access, Rift Pearls | Target block |
| Bound eye of ender | `ENDER_EYE` | Rift: Rift Gate | Bound location |
| Bound redstone torch | `REDSTONE_TORCH` | Architect: Wireless Redstone | Target location and face |
| Bound snowball | `SNOWBALL` | Ranged: Web Bomb | Bound player |
| Chalk wand | `STICK` | Architect: Chalk Line, Chalk Geometry | Mode, world, up to 32 control points, plane |
| Measuring tape | `STICK` | Architect: Chalk Line | Marker, world, up to 2 clicked points |
| Time bomb | `LINGERING_POTION` | Chronos: Time Bomb. Checked by Instant Recall | Creation timestamp |
| Time bottle | `POTION` | Chronos: Time in a Bottle | Stored seconds |
| Omni Tool | The visible tool | Excavation: Omni Tool | Serialized remaining tools |
| Multi Armor | The visible piece | Blocking: Multi Armor | Serialized remaining pieces |
| Artificer's Crook | `IRON_HOE` | Golemancy: Animus Binding. Overseer sets its channel | Item kind and Crook channel |
| Blank Animus Core | `FIREWORK_STAR` | Golemancy: Animus Binding | Item kind |
| Blank Node | `CLAY_BALL` | Golemancy: Node Weaving | Item kind |
| Deposit Node | `BRICK` | Golemancy: Node Weaving | Item kind and node type |
| Guardian Core | `FIREWORK_STAR` | Golemancy: Guardian Core | Item kind and role |
| Guard Node | `BRICK` | Golemancy: Guardian Core | Item kind and node type |
| Gatherer Core | `FIREWORK_STAR` | Golemancy: Gatherer Core | Item kind and role |
| Collection Node | `BRICK` | Golemancy: Gatherer Core | Item kind and node type |
| Harvester Core | `FIREWORK_STAR` | Golemancy: Harvester Core | Item kind and role |
| Harvest Node | `BRICK` | Golemancy: Harvester Core | Item kind and node type |
| Lumber Core | `FIREWORK_STAR` | Golemancy: Lumber Core | Item kind and role |
| Lumber Node | `BRICK` | Golemancy: Lumber Core | Item kind and node type |
| Breaker Core | `FIREWORK_STAR` | Golemancy: Breaker Core | Item kind and role |
| Breaker Node | `BRICK` | Golemancy: Breaker Core | Item kind and node type |
| Rancher Core | `FIREWORK_STAR` | Golemancy: Rancher Core | Item kind and role |
| Pasture Node | `BRICK` | Golemancy: Rancher Core | Item kind and node type |
| Sorter Core | `FIREWORK_STAR` | Golemancy: Sorter Core | Item kind and role |
| Input Node | `BRICK` | Golemancy: Sorter Core | Item kind and node type |
| Filter Node | `BRICK` | Golemancy: Sorter Core | Item kind and node type |
| Angler Core | `FIREWORK_STAR` | Golemancy: Angler Core | Item kind and role |
| Fishing Node | `BRICK` | Golemancy: Angler Core | Item kind and node type |
| Blank Rune | `PLENTY_POTTERY_SHERD` | Golemancy: Runic Augments | Item kind |
| Rune | By aspect: Swiftness `EXPLORER_POTTERY_SHERD`, Might `ARMS_UP_POTTERY_SHERD`, Ember `BURN_POTTERY_SHERD`, Tide `ANGLER_POTTERY_SHERD`, Order `SHEAF_POTTERY_SHERD`, Entropy `DANGER_POTTERY_SHERD`, Bulwark `SHELTER_POTTERY_SHERD` | Golemancy: Runic Augments, infused at the Animus Plinth | Item kind, aspect, and tier |
| Shattered Core | `FIREWORK_STAR` | Golemancy: Golem Mending | Item kind, golem id, owner, and the fallen golem's cores, runes, settings, name, and record |
| Dormant Golem | `SNOW_BLOCK`, `BONE_BLOCK`, `IRON_BLOCK`, or the copper block of the golem's oxidation stage, waxed when the golem was waxed | Golemancy: Stasis | Item kind, golem id, owner, and the packed golem's cores, runes, settings, name, record, carried items, equipment and durability, essence, health, and copper state |
| Masterwork Heart | `HEART_OF_THE_SEA` | Golemancy: Masterwork, infused at the Animus Plinth | Item kind |

The bound redstone torch and bound eye of ender use their own cooldown groups.

Golemancy items never act as their base item. The Crook does not till, and Golemancy items do not work as ingredients outside Golemancy recipes, in anvils, grindstones, smithing tables, furnaces, stonecutters, or enchanting tables. Villagers do not take them in trades, and dispensers do not fire them. Only the owner of a Shattered Core or Dormant Golem can use it. The Shattered Core a golem leaves where it dies, and a Dormant Golem that drops because its owner's inventory is full, can be picked up only by that owner; any other Shattered Core or Dormant Golem on the ground can be picked up by anyone. Hoppers never pick up a Shattered Core or Dormant Golem from the ground. Uses and recipes: [Skill - Golemancy](/adapt/34-skill-golemancy#items-and-crafting).

Omni Tool swaps the visible tool for the block or action in progress. Sneak-drop splits it back into the stored tools. Shift-left-click does not merge tools: that click leaves the cursor empty, so the merge never runs. The same click is cancelled when the tool already holds more components than its slot budget. Destroying the combined item destroys the stored tools.

Multi Armor: left-click an elytra onto a chestplate, or the reverse, to merge. On the ground it is the chestplate. After a fall of more than four blocks it is the elytra. Sneak-drop splits them. Destroying the combined item destroys the stored pieces.

## Backpacks

The recipe is leather in the eight outer cells around a chest. Right-click opens the storage for a player who can use the adaptation.

`SLOTS` is one ordinary stack per slot. `BUNDLE` uses vanilla bundle weights on a paged view: a 64-stackable item costs 1, a 16-stackable costs 4, an unstackable costs 64, against a 64-weight budget per stack. New backpacks use `defaultStorageMode`. Crafting one empty backpack alone cycles the mode when `allowModeToggle` is true. A backpack with contents does not cycle.

A backpack cannot be placed directly inside another backpack. With `denyNestedContainers`, a shulker box or vanilla bundle that contains a backpack is also refused, scanned four levels deep. `maxStoredBytes` refuses a deposit past that size. If the item cannot accept a write-back while its window is open, Adapt returns the recoverable contents to the player.

| Key | Default | What it does |
|---|---|---|
| `slots` | `9` | Capacity in stacks. Snapped to 9, 18, 27, 36, 45, or 54. Slot count in `SLOTS`. Weight budget in stacks in `BUNDLE` |
| `defaultStorageMode` | `SLOTS` | Mode of a newly crafted backpack. Anything unrecognized is `SLOTS` |
| `allowModeToggle` | `true` | Crafting an empty backpack alone cycles its mode |
| `maxStoredBytes` | `262144` | Serialized-contents ceiling in bytes. Values below 4,096 are raised to 4,096 |
| `denyNestedContainers` | `true` | Refuses a shulker or vanilla bundle that contains a backpack, four levels deep |

Recipes: [Recipes, brewing, and value](/adapt/37-recipes-brewing-value).
