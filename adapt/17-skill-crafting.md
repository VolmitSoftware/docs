---
title: "Skill - Crafting"
description: "Crafting XP sources, adaptations, recipes, and configuration"
published: true
date: 2026-12-23T18:49:13.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Crafting gains XP from crafted output and nearby furnaces, scaled by material value, and both paths use cooldowns. Its 13 adaptations add recipes, salvage, bulk crafting, portable workstations, a bound compactor, backpacks, material refunds, equipment improvements, and food bonuses, five of which are permanent by default.

[Watch the Crafting Masterwork walkthrough](/adapt/masterworks/crafting) to see **Workshop**, the 2 masteries, the capstone and each adaptation’s bonuses.

## Earning XP

Crafting XP and crafting milestones count the output actually taken from the result slot, including completed shift-click output. Cancelled clicks, clicks that produce no output, and cancelled furnace operations earn nothing.

Reversible resource conversions earn neither crafting skill XP, crafting milestones, Bulk Artisan bonus XP or milestones, nor the Crafting XP adaptation's vanilla orb: iron, gold, and copper nugget/ingot/block conversions; netherite and raw-metal storage blocks; diamond, emerald, lapis, redstone, and coal blocks; wheat/hay, dried-kelp blocks, slime balls/blocks, honey bottles/blocks, and bone meal/blocks. Equipment, tools, and other recipes retain their normal rewards.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/crafting/level_up.a6dcaa065be5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/crafting/level_up-pack.5dcb4ab1ab79-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/crafting/level_up-plain.46eb232f640b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player controls

Every adaptation has an Enabled control in its level screen. These controls change only your player data; the server controls permitted values, defaults and locks. Personal settings never bypass learned levels, permissions, costs, cooldowns or server limits.

| Adaptation | Additional controls |
|---|---|
| A Boutilier's Backpacks (`crafting-backpacks`) | `storage`: New backpack storage; `mode-switch`: Allow storage mode switching |
| Bulk Artisan (`crafting-bulk-artisan`) | `materials`: Allowed material categories; `batch-limit`: Extra batch limit; `ingredient-reserve`: Ingredient reserve |
| Compactor (`crafting-compactor`) | `materials`: Allowed material categories; `batch-limit`: Compaction batch limit; `loose-reserve`: Loose ingredient reserve |
| Deconstruction (`crafting-deconstruction`) | `materials`: Allowed material categories; `confirmation`: Confirm named or enchanted salvage |
| Masterwork (`crafting-masterwork`) | `durability`: Durability bonus; `enchantments`: Enchantment bonus; `attributes`: Attribute bonus |
| Portable Tables (`crafting-stations`) | `sneak`: Require sneak to open; `workbench`: Crafting table; `grindstone`: Grindstone; `anvil`: Anvil; `stonecutter`: Stonecutter; `cartography`: Cartography table; `loom`: Loom |

Material filters select supported result or ingredient categories; they never enable a new recipe. Batch limits apply only to bonus production. Ingredient reserves keep 0, 8 or 32 matching items; Compactor leaves that loose reserve before compressing. Masterwork opt-outs suppress the selected bonus without another roll. Backpack preferences apply to newly crafted bags; existing bags retain their storage and contents, and mode conversion still requires an empty bag. Disabling Backpacks closes and saves its open container. Confirmations require repeating the same action on the same items within five seconds.

Toggle defaults preserve the standard behavior. Size and rate presets default to Full; material, ore and structure filters default to the standard selection. Confirmation, additional gesture restrictions and reserves are off by default. Server policies are configured as `[playerPreferences.<control-id>]` in the adaptation’s TOML file.

## Adaptations

### Deconstruction (`crafting-deconstruction`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deconstruction" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/deconstruction.be392b7a5c66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deconstruction" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/deconstruction.dccfbaf29e75-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deconstruction, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/deconstruction-pack.505065fe985d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deconstruction, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/deconstruction-plain.2a9d8e0b8cd6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 8 knowledge

Sneak-right-click a pickup-allowed dropped item with shears in the main hand to return 50 percent of the ingredient that occupies the most slots, adjusted for output count, as one or more stacks. Armor must be fully repaired, enchantments and other metadata do not hide the vanilla recipe, empty grid cells do not count, the recipe with the most occupied slots wins, a salvage worth at least as much as the source is rejected, and a denied pickup leaves the item, the shears, XP, and stats unchanged.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `masterworkSnipRadius` | `2.0` | Masterwork: radius in blocks around a snipped drop in which other salvageable drops come apart too. |

### Crafting XP (`crafting-xp`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crafting XP" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/xp.bcdf057164c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crafting XP" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/xp.257eac407d95-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Crafting XP, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/xp-pack.95d3937cf4ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crafting XP, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/xp-plain.675ba2f8c4fb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

7 levels · 3 knowledge, then 2 per level

Taking the delivered result of an eligible committed craft can spawn one vanilla XP orb of `min(maximumXpPerCraft, vanillaXpAtLevelOne + (level - 1) * vanillaXpPerAdditionalLevel)` points, which is 1 through 7 on the defaults. The amount does not scale with crafted stack size.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `vanillaXpAtLevelOne` | `1` | Vanilla XP points granted at adaptation level one. |
| `vanillaXpPerAdditionalLevel` | `1` | XP points added for every level after level one. |
| `maximumXpPerCraft` | `16` | Hard cap on one craft reward. |
| `cooldownMillis` | `30000` | Minimum milliseconds between rewards for one player. |

### Craftable Leather (`crafting-leather`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Craftable Leather" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/leather.2615d2838270-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Craftable Leather" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/leather.ae901e9752d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Craftable Leather, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/leather-pack.ad97c24e4954-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Craftable Leather, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/leather-plain.5bc982e877ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 2 knowledge

Right-click a campfire with rotten flesh to cook it into leather (`crafting-leather`: `ROTTEN_FLESH` to `LEATHER`, 100 ticks, 1 vanilla experience). Without the adaptation, that click is cancelled.

### Craftable Skulls (`crafting-skulls`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Craftable Skulls" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/skulls.005949410dd6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Craftable Skulls" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/skulls.6b38c0119c29-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Craftable Skulls, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/skulls-pack.82468f2aabc8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Craftable Skulls, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/skulls-plain.135e624bcf2b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 2 knowledge

Five shaped recipes place eight of a ring material around one `BONE_BLOCK`: `crafting-skeletonskull` maps `BONE` to `SKELETON_SKULL`, `crafting-witherskeletonskull` maps `NETHER_BRICK` to `WITHER_SKELETON_SKULL`, `crafting-zombieskull` maps `ROTTEN_FLESH` to `ZOMBIE_HEAD`, `crafting-creeperhead` maps `GUNPOWDER` to `CREEPER_HEAD`, and `crafting-dragonhead` maps `DRAGON_BREATH` to `DRAGON_HEAD`.

### A Boutilier's Backpacks (`crafting-backpacks`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Backpacks" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/backpacks.28abfc463606-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Backpacks" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/backpacks.7714876cf63d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Backpacks, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/backpacks-pack.d06c7610ed00-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Backpacks, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/backpacks-plain.fe74a8048db6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 2 knowledge

Right-click a backpack crafted from `LEATHER` and `CHEST` to open its inventory. A shapeless single-`BUNDLE` recipe consumes exactly one backpack and returns one, cycling storage mode.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `slots` | `9` | Backpack capacity. Only container-representable sizes are valid: 9, 18, 27, 36, 45, and 54. Any other value snaps to the nearest valid size, and anything under 9 or over 54 clamps to 9 or 54. In slot mode this is the number of slots and every slot holds one ordinary stack, so 9 slots is 9 stacks. In bundle mode it is how many stacks worth of weight the backpack holds, using vanilla bundle weights where an item that stacks to 64 costs 1, an item that stacks to 16 costs 4, and an unstackable item costs 64. |
| `defaultStorageMode` | `"SLOTS"` | Mode a newly crafted backpack starts in. `SLOTS` gives one ordinary stack per slot in one view. `BUNDLE` gives vanilla bundle weight semantics with a paged view. Any other value falls back to `SLOTS`. |
| `allowModeToggle` | `true` | Lets a player switch a backpack between modes by crafting it alone in a grid. The backpack has to be empty first. |
| `maxStoredBytes` | `262144` | Maximum serialized size in bytes of one backpack's contents. Deposits that would exceed it are refused, and anything already over is handed back to the player rather than dropped. |
| `denyNestedContainers` | `true` | Refuses deposits of a shulker box or vanilla bundle that itself contains an Adapt backpack. A backpack can never go directly inside another backpack regardless of this setting. |

### Portable Tables (`crafting-stations`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Portable Tables" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/stations.9361d0ccc020-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Portable Tables" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/stations.9facb0a9c9a9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Portable Tables, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/stations-pack.f30a5e39fb2f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Portable Tables, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/stations-plain.ece0460b20dd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 2 knowledge

Right-click air, left-click air, or left-click a block with the station in the main hand to open it: `CRAFTING_TABLE` opens `WORKBENCH`, `GRINDSTONE` opens `GRINDSTONE`, `ANVIL` opens `ANVIL`, `STONECUTTER` opens `STONECUTTER`, `CARTOGRAPHY_TABLE` opens `CARTOGRAPHY`, and `LOOM` opens `LOOM`. Items left inside are lost when it closes.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldown` | `125` | Vanilla item cooldown applied to the station item after an open, in server ticks (20 ticks = 1 second). |
| `hungerCost` | `2` | Food points spent per open. The open is refused if your food level is below this. |
| `masterworkCooldown` | `40` | Masterwork: reuse wait in ticks after opening a portable station. |

### Ore Reconstruction (`crafting-reconstruction`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Reconstruction" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/reconstruction.f1385024eefc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Reconstruction" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/reconstruction.55c4e84852a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Reconstruction, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/reconstruction-pack.9eaabee4acb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Reconstruction, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/reconstruction-plain.7f9e72831d0f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 2 knowledge

Nineteen shapeless recipes turn eight drops plus one host into one ore: `STONE` hosts `IRON_INGOT`, `GOLD_INGOT`, `COPPER_INGOT`, `LAPIS_LAZULI`, `REDSTONE`, `EMERALD`, `DIAMOND`, and `COAL` into the matching ore, `DEEPSLATE` hosts those eight into the matching `DEEPSLATE_*` ore, and `NETHER_BRICKS` hosts `GOLD_INGOT` into `NETHER_GOLD_ORE`, `QUARTZ` into `NETHER_QUARTZ_ORE`, and `NETHERITE_SCRAP` into `ANCIENT_DEBRIS`.

### Bulk Artisan (`crafting-bulk-artisan`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulk Artisan" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/bulk_artisan.cba6c28e042e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulk Artisan" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/bulk_artisan.6281c475a9f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulk Artisan, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/bulk_artisan-pack.3d8b40c51a5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulk Artisan, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/bulk_artisan-plain.17806002d34a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 3 per level

A completed shift-click craft pulls matching ingredients from the inventory and crafts extra items up to the batch cap. Custom recipes retain their exact ingredient requirements, including item metadata. Buckets and bottles from milk, water, lava, powder snow, honey and dragon's breath come back as they do at a table.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `batchCapBase` | `32` | Bonus items a shift-craft can add at level 1. |
| `batchCapFactor` | `96` | Additional bonus items unlocked across the level range. |
| `xpPerBatchItem` | `0.5` | Skill XP per bonus item from an eligible recipe. Reversible resource conversions still produce their batch but earn no XP or batch milestone credit. |
| `throttleMs` | `250` | Minimum milliseconds between bulk batches for one player. |

### Thrifty Hands (`crafting-thrifty-hands`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrifty Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/thrifty_hands.6a83d3be1ffb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thrifty Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/thrifty_hands.71f0e1b066e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thrifty Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/thrifty_hands-pack.21d0e395254a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thrifty Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/thrifty_hands-plain.ad5968790d95-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 3 per level

Take the result of a recipe that uses at least three different materials for a chance to get one ingredient back. A shift-click batch gives Thrifty Hands one chance per click. Repeated slots of the same material count as one type. If the choice lands on a rare ingredient such as a smithing template or nether star, `rareRefundChance` decides whether you get it back. Otherwise you get a common ingredient if the recipe has one.

Ingredient refunds apply only after you take the result. Each occupied recipe slot can pay one refund across all abilities. For example, if [Blood Set Craft](/adapt/mutation-abilities/crafting#blood-set-craft) returns the only diamond in the recipe, Thrifty Hands can still return a different ingredient. A bucket of milk that leaves an empty bucket behind cannot also give you the milk back.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `refundChanceBase` | `0.15` | Chance to refund an ingredient at level 1, 0-1. |
| `refundChanceFactor` | `0.5` | Additional refund chance gained across the level range. |
| `refundChanceMax` | `0.6` | Ceiling on the refund chance. |
| `rareIngredients` | smithing templates, `nether_star`, netherite, `heart_of_the_sea`, `heavy_core`, `echo_shard`, `totem_of_undying`, `elytra` and other rare items | Ingredients refunded only rarely. Item ids; a leading `*` matches any id ending with the rest, as in `*_smithing_template`. |
| `rareRefundChance` | `0.02` | Chance a refund that lands on a rare ingredient hands it back, 0-1. |

### Masterwork (`crafting-masterwork`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/masterwork.337bee49f791-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/masterwork.25373dc13e53-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Masterwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/masterwork-pack.54db43fe18db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Masterwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/masterwork-plain.f40544be3acb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 4 per level

Each crafted tool or armor output, wolf armor included, rolls independently, including every item in a shift-click batch, and a success adds a random fraction of base durability shown as `+N Masterwork`; on 528 base durability the top of that roll is `+264 Masterwork`, not a fixed bonus. Masterwork does not refund ingredients.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `rollChanceBase` | `0.2` | Chance a crafted tool or armor piece rolls masterwork at level 1, 0-1. |
| `rollChanceFactor` | `0.55` | Additional roll chance gained across the level range. |
| `rollChanceMax` | `0.75` | Ceiling on the masterwork roll chance. |
| `bonusPercentBase` | `0.1` | Fraction of base durability added by a masterwork roll at level 1. |
| `bonusPercentFactor` | `0.4` | Additional durability fraction gained across the level range. |
| `bonusRollMinimumFraction` | `0.5` | Minimum fraction of the level-scaled maximum durability bonus used by each successful random roll, 0-1. |
| `enchantmentChance` | `0.1` | Chance a successful masterwork also gains one compatible beneficial level-one enchantment, 0-1. |
| `attributeChance` | `0.15` | Chance a full-level masterwork roll also grants an attribute bonus, 0-1. |
| `attackDamageBonus` | `1.0` | Attack damage added by that bonus on a tool. |
| `armorBonus` | `1.0` | Armor added by that bonus on an armor piece. |
| `masterworkPityEvery` | `5` | Masterwork: a roll that would miss for this many committed crafts in a row is forced through instead. |

### Compactor (`crafting-compactor`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/compactor.489d8489d5b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/compactor.b0d614192241-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Compactor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/compactor-pack.fe4d3cbee243-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Compactor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/compactor-plain.c9db499cc0a7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 4 knowledge

Sneak and press swap-hands while looking at a `CRAFTING_TABLE` within 5 blocks, with no container open, to compact every supported material that totals at least 64 plain units anywhere in the inventory, including stacks split across slots. Iron, gold, coal, redstone, copper, lapis lazuli, raw iron, raw gold, raw copper, diamond, emerald, and netherite compact at 9:1, and glowstone dust at 4:1, leaving the remainder; neither hand has to hold an item.

### Tinkerer (`crafting-tinkerer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tinkerer" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/tinkerer.4578d8e50458-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tinkerer" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/tinkerer.c0c91c72bf2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tinkerer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/tinkerer-pack.d8afcd176f83-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tinkerer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/tinkerer-plain.be36aa5d3dc3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 4 per level

Combining two damaged tools of the same type writes the higher level of each enchantment from either input onto the current craft result, keeps a maximum-level enchantment even when the preserve roll fails, and composes with earlier result changes such as Masterwork instead of replacing them.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `preserveChanceBase` | `0.4` | Chance to keep every enchantment at level 1, 0-1. When the roll fails, one random enchantment is dropped instead. |
| `preserveChanceFactor` | `0.6` | Additional preservation chance gained across the level range. |

### Provisioner (`crafting-provisioner`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Provisioner" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/provisioner.049d0d08d2c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Provisioner" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/provisioner.c6112ba28de0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Provisioner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/provisioner-pack.5fa94b1b9927-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Provisioner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/crafting/provisioner-plain.4efe867ad21c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 3 per level

Completing a food craft, or smelting food, can add extra portions to the normal output. Craft clicks that cannot take the result grant no portions.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `bonusChanceBase` | `0.25` | Chance of bonus portions at level 1, 0-1. |
| `bonusChanceFactor` | `0.5` | Additional bonus chance gained across the level range. |
| `bonusChanceMax` | `0.75` | Ceiling on the bonus chance. |
| `bonusPortionsBase` | `1` | Bonus portions granted per activation at level 1. |
| `bonusPortionsFactor` | `2` | Additional bonus portions unlocked across the level range. |
| `cookingRadius` | `8.0` | Blocks searched around a furnace for a player to credit. |

## Reference

### XP sources

Taking a craft result pays `amount * itemValue * craftingValueXPMultiplier + baseCraftingXP`, gated by `cooldownDelay` per player. It adds to `crafted.items` and `crafted.value`, plus `crafting.tools` for pickaxes, axes, shovels, hoes, and swords, or `crafting.armor` for helmets, chestplates, leggings, and boots.

Smelting pays `furnaceBaseXP + resultValue * furnaceValueXPMultiplier`, granted spatially within `furnaceXPRadius` for `furnaceXPDuration`, and sets no stats. It is gated by `furnaceXpCooldown` per furnace block, keyed by world and coordinates.

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/crafting.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole skill on or off. |
| `skillColor` | `"&e"` | Legacy ampersand color code for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `recipe`, `smelt`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `recipe = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `furnaceBaseXP` | `30` | Flat XP granted for a furnace smelt, before item value. |
| `furnaceValueXPMultiplier` | `4` | Multiplier applied to the smelted result's value when adding to furnace XP. |
| `furnaceXPRadius` | `32` | Blocks from the furnace within which players receive the XP. |
| `cooldownDelay` | `3000` | Minimum milliseconds between craft XP awards for one player. |
| `furnaceXPDuration` | `10000` | Milliseconds the furnace XP pulse stays claimable by players in range. |
| `furnaceXpCooldown` | `10000` | Milliseconds before the same furnace block can pay out again. |
| `craftingValueXPMultiplier` | `2.0` | Multiplier applied to crafted item value for both XP and the `crafted.value` stat. |
| `baseCraftingXP` | `1.5` | Flat XP added on top of value XP for every paying craft. |
| `challengeCraft1kReward` | `1200` | Base knowledge reward for the Crafting challenge chains. |
| `masterworkWorkshopRange` | `8` | Blocks from you within which a recipe book click at a crafting table takes ingredients from containers (Workshop). |
| `productionLineFurnaces` | `3` | Production Line Mastery: how many touching furnaces, the opened one included, a shift-clicked stack splits across. |
| `capstoneWorkshopRange` | `16` | Capstone: Workshop's reach for containers once the Capstone is bought, in blocks. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_craft_1k` | 1000 | `challengeCraft1kReward` |
| `challenge_craft_5k` | 5000 | `challengeCraft1kReward` |
| `challenge_craft_50k` | 50000 | `challengeCraft1kReward` |
| `challenge_craft_value_10k` | 10000 | `challengeCraft1kReward` |
| `challenge_craft_value_100k` | 100000 | `challengeCraft1kReward` x2 |
| `challenge_craft_tools_25` | 25 | `challengeCraft1kReward` |
| `challenge_craft_tools_250` | 250 | `challengeCraft1kReward` x2 |
| `challenge_craft_armor_25` | 25 | `challengeCraft1kReward` |
| `challenge_craft_armor_250` | 250 | `challengeCraft1kReward` x2 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Crafting upgrades](/adapt/upgrades/crafting).
