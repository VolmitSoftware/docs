---
title: "Skill - Herbalism"
description: "Herbalism XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T05:49:21.327Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Herbalism gains XP from harvesting and planting crops, shearing, composting, and eating. Its 15 adaptations cover crop growth, replanting, area sowing, direct inventory drops, composting, food bonuses, farming drops, hunger-based defense, farmland protection, and recipes for mycelium, grass blocks, mushroom blocks, and cobwebs.

[Watch the Herbalism Masterwork walkthrough](/adapt/masterworks/herbalism) to see **Harvest Moon**, the 3 masteries, the capstone and each adaptation’s bonuses.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/herbalism/level_up.f41afd56f6f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/herbalism/level_up-pack.09ea59ed476c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/herbalism/level_up-plain.15edcd89150d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player controls

Every adaptation has an Enabled control in its level screen. These controls change only your player data; the server controls permitted values, defaults and locks. Personal settings never bypass learned levels, permissions, costs, cooldowns or server limits.

| Adaptation | Additional controls |
|---|---|
| Bee Shepherd (`herbalism-bee-shepherd`) | `growth-particles`: Growth particles; `bee-attraction`: Bee attraction; `growth`: Crop growth; `food-reserve`: Keep eight food points |
| Compost Cascade (`herbalism-compost-cascade`) | `materials`: Allowed plant materials; `leaves`: Consume leaves; `dropped-items`: Consume dropped items; `inventory-items`: Consume inventory items; `item-reserve`: Keep eight items per stack |
| Growth Aura (`herbalism-growth-aura`) | Growables submenu with one `growable-<plant>` toggle per plant; `surface-only`: Only surface crops; `food-reserve`: Keep sixteen food points; `radius`: Growth radius |
| Harvest & Replant (`herbalism-replant`) | `materials`: Allowed plant materials; `sneak`: Require sneak to replant |
| Hoe Drop to Inventory (`herbalism-drop-to-inventory`) | `materials`: Allowed plant materials; `seeds-only`: Only collect planting items |
| Hungry Shield (`herbalism-hungry-shield`) | `food-reserve`: Keep eight food points; `basics`: Environmental damage; `melee`: Melee damage; `fire`: Fire damage; `burst`: Projectile and explosion damage; `magic`: Magic damage |
| Rooted Footing (`herbalism-rooted-footing`) | `farmland`: Farmland protection; `fall-conversion`: Fall-to-hunger conversion; `food-reserve`: Keep eight food points |
| Seed Sower (`herbalism-seed-sower`) | `materials`: Allowed plant materials; `radius`: Planting radius; `seed-reserve`: Keep eight held seeds |
| Spore Bloom (`herbalism-spore-bloom`) | `flower-conversion`: Convert flowers to mushrooms; `soil-conversion`: Convert spread soil; `spread-limit`: Spread block limit |

Food reserves retain eight food points for Bee Shepherd, Hungry Shield and Rooted Footing; Growth Aura can retain sixteen instead of its normal ten-point floor. Compost Cascade’s reserve keeps eight items in each consumed stack, and its drop and inventory sources can be disabled independently. Seed Sower can retain eight held seeds. Compost Cascade, Harvest & Replant, Drop to Inventory and Seed Sower plant filters select all supported plants or one crop/material family. Growth Aura's Growables button opens a submenu where each plant is toggled separately. Replant’s pickup integration also respects Drop to Inventory’s material filter. Hungry Shield exclusions remain within learned damage coverage. Spore Bloom can independently suppress soil conversion or flower conversion, and smaller spread presets never reduce an accepted action’s catalyst or food cost.

Toggle defaults preserve the standard behavior. Size and rate presets default to Full; material, ore and structure filters default to the standard selection. Confirmation, additional gesture restrictions and reserves are off by default. Server policies are configured as `[playerPreferences.<control-id>]` in the adaptation’s TOML file.

Harvesting advances crop milestones only when the harvest has positive XP integrity. A harvest excluded by the server's bone-meal policy provides no milestone credit. Crops that Growth Aura, Bee Shepherd, Compost Cascade or any other Adapt growth effect aged count as bone-mealed, the same as crops a player bone-mealed.

## Adaptations

Herbalist's Myconid, Herbalist's Terralid, Mushroom Maker, Webby Creator, and Rooted Footing default to `permanent = true`. The first purchase asks for confirmation, normal players cannot unlearn them, and an administrative bypass can lower them without a refund.

### Growth Aura (`herbalism-growth-aura`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Growth Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/growth_aura.a3148e75f109-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Growth Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/growth_aura.6974e458a257-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Growth Aura, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/growth_aura-pack.56943342b680-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Growth Aura, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/growth_aura-pack.a459389fcf1e-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Growth Aura, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/growth_aura-plain.9e0e4dc2b239-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Growth Aura, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/growth_aura-plain.3d545464983d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

7 levels · 12 knowledge, then 8 per level

Each pulse samples `ceil(clamp(radius * radius, 3, 256))` blocks inside radius `levelPercent * radiusFactor` and, a second or two later, advances a crop that is not fully grown by `level * strengthFactor` age steps, capped by the crop's remaining age. Food per step interpolates from `maxFoodCost` at no progress to `minFoodCost` at full level.

The Growables button in the settings row opens a submenu with one toggle per plant the aura grows. Every toggle starts on, and the aura skips any plant you switch off. A plant whose blocks are all in the server's [`blacklistedGrowables`](/adapt/01-installation-configuration#growth-blacklist) list shows as unavailable and is never grown.

| Toggle | Blocks it covers |
|---|---|
| `growable-wheat` | `WHEAT` |
| `growable-carrots` | `CARROTS` |
| `growable-potatoes` | `POTATOES` |
| `growable-beetroots` | `BEETROOTS` |
| `growable-melons` | `MELON_STEM` |
| `growable-pumpkins` | `PUMPKIN_STEM` |
| `growable-nether-wart` | `NETHER_WART` |
| `growable-sweet-berries` | `SWEET_BERRY_BUSH` |
| `growable-glow-berries` | `CAVE_VINES` |
| `growable-cocoa` | `COCOA` |
| `growable-torchflowers` | `TORCHFLOWER_CROP` |
| `growable-pitcher-plants` | `PITCHER_CROP` |
| `growable-sugar-cane` | `SUGAR_CANE` |
| `growable-cactus` | `CACTUS` |
| `growable-bamboo` | `BAMBOO` |
| `growable-kelp` | `KELP` |
| `growable-nether-vines` | `WEEPING_VINES`, `TWISTING_VINES` |
| `growable-chorus` | `CHORUS_FLOWER` |
| `growable-mangrove-propagules` | `MANGROVE_PROPAGULE` |
| `growable-other` | Any other block with a growth age |

Each toggle has its own server policy under `[playerPreferences.growable-<plant>]` in `adaptations/herbalism-growth-aura.toml`, so a server can change a plant's default or lock it per adaptation.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `surfaceOnly` | `true` | Only grows crops sitting directly on top of the highest block in their column. |
| `minFoodCost` | `0.05` | Food points per age step at full level. |
| `maxFoodCost` | `0.4` | Food points per age step at no level progress. |
| `radiusFactor` | `18` | Aura radius in blocks at full level. |
| `strengthFactor` | `0.75` | Age steps granted per adaptation level on a successful hit. |
| `masterworkRadiusMultiplier` | `1.25` | Masterwork: multiplier on the aura radius. |

### Harvest & Replant (`herbalism-replant`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvest &amp; Replant" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/replant.ec2c001483fb-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Harvest &amp; Replant" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/replant.d45bae97b5e9-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Harvest &amp; Replant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/replant-pack.9b4ccfb261b4-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Harvest &amp; Replant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/replant-plain.445767b54d10-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 4 knowledge, then 6 per level

Right-click a fully grown crop with a hoe that is not on cooldown. Adapt checks the off hand first. The crop drops its loot and uses one seed from that loot to replant at age 0. If the loot has no seed, the crop is removed.

- **Radius:** `level - radiusSub`. A radius of 0 harvests only the clicked crop. Larger radii cover `floor(radius)` vertically and `round(radius)` horizontally, one ring outward from the clicked crop every `sweepTicksPerRing` ticks.
- **Tool damage:** `1 + ((level - 1) * 7)`.
- **Cooldown:** `cooldownLvl1` ticks at level 1, otherwise `(baseCooldown - cooldownFactor * levelPercent) + bonusCooldown` ticks.
- **XP:** `harvestPerAgeXP * age`, plus `plantCropSeedsXP` when a seed is reclaimed.

Hoe Drop to Inventory sends the loot to the inventory.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldownLvl1` | `2` | Hoe cooldown in ticks while the adaptation is at level 1. |
| `baseCooldown` | `30` | Starting hoe cooldown in ticks above level 1. |
| `cooldownFactor` | `30` | Ticks removed from that cooldown at full level. |
| `bonusCooldown` | `20` | Flat ticks added to the scaled cooldown. |
| `radiusSub` | `1` | Levels subtracted before the level becomes a block radius. |
| `sweepTicksPerRing` | `3` | Ticks between each ring of an area harvest as it spreads outward. |
| `masterworkSowDelayTicks` | `2` | Ticks after the last ring of a masterworked harvest sweep before its empty farmland is sown. |

### Hungry Shield (`herbalism-hungry-shield`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hungry Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hungry_shield.462f5795b04b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Hungry Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hungry_shield.a76dddf36ac1-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Hungry Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hungry_shield-pack.5c39ac3d79ca-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hungry Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hungry_shield-pack.426c993fd7f0-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hungry Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hungry_shield-plain.fb78c2d6fa3c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hungry Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hungry_shield-plain.cdef949b7b8b-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 10 knowledge, then 7 per level

Damage is reduced by moving `min(damage * effectiveness, max(0, foodLevel + saturation - 6))` into food and saturation, where effectiveness is `min(maxEffectiveness, levelPercent^2 + effectivenessBase)`, and skill XP equals the amount absorbed. The last 6 food points are never spent, unabsorbed damage lands normally, and damage over time (fire, fire tick, lava, campfire, hot floor, poison, wither, drowning, freeze) charges at most once per `dotChargeIntervalMs`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `effectivenessBase` | `0.15` | Fraction of damage moved to hunger at no level progress, 0-1. |
| `maxEffectiveness` | `0.95` | Hard ceiling on that fraction, 0-1. |
| `basicsUnlockLevel` | `1` | Level needed for contact, cramming, drowning, suffocation, wall, magma, and freeze. |
| `meleeUnlockLevel` | `2` | Level needed for melee, sweep, and thorns. |
| `fireUnlockLevel` | `3` | Level needed for fire, fire tick, lava, and campfire. |
| `burstUnlockLevel` | `4` | Level needed for projectile, explosion, falling block, and lightning. |
| `magicUnlockLevel` | `5` | Level needed for magic, poison, wither, dragon breath, and sonic boom. |
| `dotChargeIntervalMs` | `1000` | Milliseconds between hunger charges for damage-over-time sources. |

### Herbalist's Hippo (`herbalism-hippo`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herbalist&#x27;s Hippo" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hippo.9cd93449535a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Herbalist&#x27;s Hippo" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hippo.e9e90e34dd31-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Herbalist&#x27;s Hippo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hippo-pack.46943eb0f5ee-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Herbalist&#x27;s Hippo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/hippo-plain.83b34a09de20-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

7 levels · 3 knowledge, then 8 per level

Eating anything on the food list adds `2 + level` food, capped at 20, and the same amount of saturation, capped at the new food value, plus 5 skill XP. Golden apples, enchanted golden apples, and golden carrots use that same bonus, and there are no adaptation-specific config keys.

### Hoe Drop to Inventory (`herbalism-drop-to-inventory`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoe Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/drop_to_inventory.68fdcc2a19ad-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Hoe Drop to Inventory" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/drop_to_inventory.735433afc56a-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Hoe Drop to Inventory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/drop_to_inventory-pack.435c32c64363-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hoe Drop to Inventory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/drop_to_inventory-plain.ecc5a59feb0d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 2 knowledge

In survival, blocks broken with a hoe in the main hand send their drops to the inventory and pay 2 skill XP per item caught. Protection-denied items stay dropped, overflow drops at the feet, and there are no adaptation-specific config keys.

### Herbalist's Luck (`herbalism-luck`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herbalist&#x27;s Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/luck.eee81974adc4-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Herbalist&#x27;s Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/luck.5908a9a98994-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Herbalist&#x27;s Luck, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/luck-pack.89b64b0d1658-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Herbalist&#x27;s Luck, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/luck-plain.59c1298ebd4c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

7 levels · 3 knowledge, then 8 per level

Breaking grass can drop melon seeds, pumpkin seeds, or cocoa beans, and breaking a flower can drop a potato, carrot, beetroot, or apple, for 100 skill XP per lucky drop. Chance is `min(highChance, level * level + lowChance)` out of 100, using the raw adaptation level rather than level percent.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `lowChance` | `0.0` | Flat percentage added to the level-squared chance, 0-100. |
| `highChance` | `90` | Hard ceiling on the drop chance, 0-100. |

### Herbalist's Myconid (`herbalism-myconid`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herbalist&#x27;s Myconid" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/myconid.740e6b2da696-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Herbalist&#x27;s Myconid" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/myconid.66eb854c10a7-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Herbalist&#x27;s Myconid, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/myconid-pack.be0e70341555-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Herbalist&#x27;s Myconid, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/myconid-plain.a93e61e7e8cc-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 3 knowledge

Shapeless recipe `adapt:herbalism-dirt-myconid` turns `DIRT` + `RED_MUSHROOM` + `BROWN_MUSHROOM` into one `MYCELIUM`. It is active without learning and has no adaptation-specific config keys.

### Herbalist's Terralid (`herbalism-terralid`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herbalist&#x27;s Terralid" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/terralid.b99e4564baa8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Herbalist&#x27;s Terralid" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/terralid.cbb11bafb626-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Herbalist&#x27;s Terralid, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/terralid-pack.d301ca7eb084-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Herbalist&#x27;s Terralid, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/terralid-plain.be26dea40cf1-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 3 knowledge

Shaped recipe `adapt:herbalism-dirt-terralid`, `SSS` over `DDD` with `S` = `WHEAT_SEEDS` and `D` = `DIRT`, produces three `GRASS_BLOCK`. It is active without learning and has no adaptation-specific config keys.

### Mushroom Maker (`herbalism-mushroom-blocks`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mushroom Maker" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/mushroom_blocks.e623cc25087f-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Mushroom Maker" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/mushroom_blocks.4472d1bd1a94-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Mushroom Maker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/mushroom_blocks-pack.dd152112ab6d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mushroom Maker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/mushroom_blocks-plain.f4cdee7a9e0b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 2 knowledge

Four recipes: `adapt:herbalism-redmushblock` and `adapt:herbalism-brownmushblock` are 2x2 mushrooms to one matching mushroom block, and `adapt:herbalism-mushstemred` and `adapt:herbalism-mushstembrown` convert either mushroom block into one `MUSHROOM_STEM`. The stat counts only the two block recipes; the recipes are active without learning and have no adaptation-specific config keys.

### Webby Creator (`herbalism-cobweb`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Webby Creator" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/cobweb.c73f50538f35-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Webby Creator" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/cobweb.9bc49dc468bb-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Webby Creator, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/cobweb-pack.55f663404e48-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Webby Creator, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/cobweb-plain.8d4a9cc560dc-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 2 knowledge

Shaped recipe `adapt:herbalism-cobwebblock` turns a 3x3 of `STRING` into one `COBWEB`. It is active without learning and has no adaptation-specific config keys.

### Seed Sower (`herbalism-seed-sower`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seed Sower" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/seed_sower.14cac5eac911-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Seed Sower" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/seed_sower.facf782edc17-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Seed Sower, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/seed_sower-pack.c94b6e488b70-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seed Sower, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/seed_sower-plain.74090024b18b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 3 knowledge

Sneak-right-click with wheat seeds, carrots, potatoes, beetroot seeds, melon seeds, pumpkin seeds, torchflower seeds, or nether wart to plant empty tiles above `FARMLAND`, or `SOUL_SAND` for nether wart, on the clicked block's plane or on the looked-at block within 5 blocks when the click is air, up to the crop cap and the held seed count. Radius is `max(1, round(baseRadius + levelPercent * radiusFactor))`, the cap is `max(1, round(baseCropCount + levelPercent * cropCountFactor))`, and the seed-item cooldown is `max(2, round(cooldownTicksBase - levelPercent * cooldownTicksReduction))` ticks; a partial failure rolls the crops back and refunds the seeds, and creative mode does not consume them.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `baseRadius` | `1` | Plant radius in blocks at no level progress. |
| `radiusFactor` | `2` | Blocks of radius added at full level. |
| `baseCropCount` | `3` | Crops planted per use at no level progress. |
| `cropCountFactor` | `10` | Crops added to that cap at full level. |
| `cooldownTicksBase` | `60` | Seed cooldown in ticks at no level progress. |
| `cooldownTicksReduction` | `42` | Ticks removed from that cooldown at full level. |
| `xpPerCrop` | `1.45` | Herbalism skill XP per crop planted. |

### Compost Cascade (`herbalism-compost-cascade`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Compost Cascade" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/compost_cascade.065c2de462fa-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Compost Cascade" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/compost_cascade.b5559d9b57dc-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Compost Cascade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/compost_cascade-pack.32f1553df2fb-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Compost Cascade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/compost_cascade-pack.3fcf10da8d0b-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Compost Cascade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/compost_cascade-plain.b0ba81976fc3-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Compost Cascade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/compost_cascade-plain.a344583a7e64-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

6 levels · 4 knowledge

Sneak-right-click a composter, or one looked at within 5 blocks, to pull in nearby ground items, harvest and replant mature crops, strip leaves when `consumeLeaves` is true, feed compostable inventory items, spend the new compost on immature crops, drop bone meal at the composter, and roll a valuable drop only when the composter is full. Crops in the server's [`blacklistedGrowables`](/adapt/01-installation-configuration#growth-blacklist) list are harvested when ripe but never matured. The item budget is 40 percent field scan, 20 percent inventory, and the rest loose drops, and those drops are tagged so a later cascade ignores them; maturation attempts are `min(configuredAttempts, levelGains + overflowFills)`; bone meal is `baseBoneMeal + (itemsConsumed / itemsPerBoneMeal) + overflowBoneMeal`, plus the ready bonus the first time the composter reaches level 8, capped at a stack; full-composter weights are honeycomb 45 percent, glow berries 25, amethyst shards 18, emerald 9, and diamond 3; XP is `(itemsConsumed * xpPerItemConsumed) + (levelGains * xpPerLevelGain) + (cropsMatured * xpPerCropMatured)`.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `consumeLeaves` | `false` | Lets the cascade break and compost leaf blocks in range. |
| `radiusBase` | `5.0` | Cascade radius in blocks at no level progress. |
| `radiusFactor` | `12.0` | Blocks of radius added at full level. |
| `maxItemsBase` | `80.0` | Items processed per cascade at no level progress. |
| `maxItemsFactor` | `240.0` | Items added to that budget at full level. |
| `fillChanceBase` | `0.5` | Chance one composted item adds a compost level, 0-1. |
| `fillChanceFactor` | `0.42` | Extra fill chance at full level, 0-1. |
| `maxFillChance` | `0.98` | Hard ceiling on fill chance, 0-1. |
| `leafCompostBurstsBase` | `3` | Leaf items credited per broken leaf block at no level progress. |
| `leafCompostBurstsFactor` | `9` | Extra leaf items credited at full level. |
| `leafFillChanceMultiplierBase` | `1.35` | Multiplier on fill chance for leaves at no level progress. |
| `leafFillChanceMultiplierFactor` | `0.7` | Extra leaf multiplier at full level. Result is capped at 1.0. |
| `cooldownTicksBase` | `36.0` | Composter cooldown in ticks at no level progress. |
| `cooldownTicksReduction` | `28.0` | Ticks removed from that cooldown at full level. |
| `boneMealBase` | `2.0` | Bone meal dropped per cascade at no level progress. |
| `boneMealFactor` | `6.0` | Extra bone meal at full level. |
| `readyBonusBoneMealBase` | `2.0` | Extra bone meal when the composter first fills, at no level progress. |
| `readyBonusBoneMealFactor` | `8.0` | Extra fill bonus at full level. |
| `itemsPerBoneMealBase` | `20.0` | Items consumed per extra bone meal at no level progress. |
| `itemsPerBoneMealReduction` | `14.0` | Items removed from that ratio at full level. |
| `overflowFillsPerBoneMeal` | `4` | Fills wasted on an already-full composter that convert to one bone meal. |
| `maturationAttemptsBase` | `6` | Crop maturation attempts at level one. |
| `maturationAttemptsPerLevel` | `6` | Extra maturation attempts per level above one. |
| `valuableChanceBase` | `0.01` | Chance per roll of a valuable drop at no level progress, 0-1. |
| `valuableChanceFactor` | `0.09` | Extra valuable chance at full level, 0-1. |
| `maxValuableChance` | `0.12` | Hard ceiling on valuable chance, 0-1. |
| `valuableRollsBase` | `1` | Valuable rolls per full composter at no level progress. |
| `valuableRollsFactor` | `3` | Extra rolls at full level. |
| `xpPerItemConsumed` | `1.2` | Herbalism skill XP per item composted. |
| `xpPerLevelGain` | `2.8` | Herbalism skill XP per compost level gained. |
| `xpPerCropMatured` | `2.0` | Herbalism skill XP per crop pushed forward a stage. |

### Rooted Footing (`herbalism-rooted-footing`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/rooted_footing.b9e5ee12ab68-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Rooted Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/rooted_footing.fb7849bd107d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Rooted Footing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/rooted_footing-pack.4c62662c692d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rooted Footing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/rooted_footing-pack.1e23dc01fb84-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rooted Footing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/rooted_footing-plain.c282126d111d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rooted Footing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/rooted_footing-plain.3e4e3f81fc72-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1 level · 3 knowledge

Walking or jumping on `FARMLAND` does not trample it, and part of fall damage on farmland, grass block, moss block, mycelium, dirt, or rooted dirt directly underneath is paid from food. The absorb cap is `damage * min(maxAbsorbPercent, absorbBase + levelPercent * absorbFactor)` and the amount taken is `min(absorbCap, usableFood / foodPerDamage)`; covering the whole fall cancels it, and the adaptation is active without learning.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `absorbBase` | `0.28` | Fraction of fall damage eligible for conversion at no level progress, 0-1. |
| `absorbFactor` | `0.12` | Extra fraction at full level, 0-1. |
| `maxAbsorbPercent` | `0.45` | Hard ceiling on that fraction, 0-1. |
| `foodPerDamage` | `1.8` | Food points spent per point of damage absorbed. |

### Bee Shepherd (`herbalism-bee-shepherd`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bee Shepherd" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/bee_shepherd.373b674a10c2-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bee Shepherd" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/bee_shepherd.e47135e1264e-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bee Shepherd, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/bee_shepherd-pack.caae72edfd7a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bee Shepherd, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/bee_shepherd-pack.cc8cc56376d3-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bee Shepherd, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/bee_shepherd-plain.3ed227728a33-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bee Shepherd, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/bee_shepherd-plain.ba8378692fee-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 3 knowledge

Hold a flower in either hand to pulse crop growth while you have enough food. Each pulse pulls at most 8 nearby bees and clears their attack targets. Crops in the server's [`blacklistedGrowables`](/adapt/01-installation-configuration#growth-blacklist) list are not grown.

Supported flowers include tulip, dandelion, poppy, blue orchid, allium, azure bluet, oxeye daisy, cornflower, lily of the valley, wither rose, sunflower, lilac, rose bush, peony, torchflower, and pink petals.

- **Radius:** `radiusBase + levelPercent * radiusFactor`.
- **Growth attempts:** `round(growthAttemptsBase + levelPercent * growthAttemptsFactor)` times `1 + min(bees, maxBonusBees) * growthBonusPerBee`.
- **Age step:** `round(growthStepBase + levelPercent * growthStepFactor)`.
- **Food cost:** `max(1, round(foodCostBase - levelPercent * foodCostFactor))`, charged once per pulse at the first committed growth.
- **Pulse spacing:** `max(250, round(pulseMillisBase - levelPercent * pulseMillisFactor))` ms.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `showGrowthParticles` | `true` | Emits the per-crop growth particles. |
| `radiusBase` | `7` | Pulse radius in blocks at no level progress. |
| `radiusFactor` | `12` | Blocks of radius added at full level. |
| `growthAttemptsBase` | `10` | Growth attempts per pulse at no level progress. |
| `growthAttemptsFactor` | `18` | Extra attempts at full level. |
| `growthBonusPerBee` | `0.15` | Fraction of base attempts added per herded bee. |
| `maxBonusBees` | `5` | Herded bees that count toward the bonus. |
| `growthStepBase` | `1` | Age stages per successful growth at no level progress. |
| `growthStepFactor` | `2.0` | Extra age stages at full level. |
| `foodCostBase` | `1` | Food points per pulse at no level progress. |
| `foodCostFactor` | `1.2` | Food points removed from that cost at full level. Minimum is 1. |
| `pulseMillisBase` | `900` | Milliseconds between pulses at no level progress. |
| `pulseMillisFactor` | `650` | Milliseconds removed from that spacing at full level. |
| `beePullStrengthBase` | `0.07` | Velocity applied to herded bees at no level progress. |
| `beePullStrengthFactor` | `0.14` | Extra pull velocity at full level. |
| `xpPerGrowth` | `0.9` | Herbalism skill XP per crop grown. |
| `masterworkSwarmBees` | `3` | Most herded bees sent at a mob that targets a masterworked shepherd holding a flower. |
| `masterworkBlindTicks` | `60` | Ticks a mob swarmed by a masterworked shepherd's bees stays blind. |

### Spore Bloom (`herbalism-spore-bloom`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spore Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/spore_bloom.084fb2a96961-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Spore Bloom" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/spore_bloom.b4d6ee04b8be-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Spore Bloom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/spore_bloom-pack.5e2066ea25df-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spore Bloom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/spore_bloom-pack.5f8ec06a31ef-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spore Bloom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/spore_bloom-plain.2999a522754d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spore Bloom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/herbalism/spore_bloom-plain.9fd9a696091f-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge

Sneak-placing `RED_MUSHROOM` or `BROWN_MUSHROOM` on `MYCELIUM` or `PODZOL` cancels the placement and blooms that surface outward through dirt, grass block, coarse dirt, rooted dirt, mycelium, and podzol; warm-colored flowers become red mushrooms, cool-colored flowers become brown, and any other flower follows the held mushroom when `swapFlowersToMushrooms` is true. Attempts are `round(bloomAttemptsBase + levelPercent * bloomAttemptsFactor) + (level - 1) * bloomAttemptsPerLevel`, radius is `bloomRadiusBase + levelPercent * bloomRadiusFactor` and at level 5 is at least 6 with the first 6 rings filled, mushroom cost is `sporeCostBase + (level - 1) * sporeCostPerLevel`, cooldown is `max(250, round(cooldownMillisBase - levelPercent * cooldownMillisFactor))` ms, and mushrooms and hunger are charged only after the first block converts.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `swapFlowersToMushrooms` | `true` | Lets the bloom replace flowers with mushrooms. |
| `bloomAttemptsBase` | `26` | Blocks visited per bloom at no level progress. |
| `bloomAttemptsFactor` | `58` | Extra blocks visited at full level. |
| `bloomAttemptsPerLevel` | `12` | Extra blocks visited per level above one. |
| `sporeCostBase` | `1` | Mushrooms consumed by a level one bloom. |
| `sporeCostPerLevel` | `1` | Extra mushrooms consumed per level above one. |
| `bloomRadiusBase` | `5` | Bloom radius in blocks at no level progress. |
| `bloomRadiusFactor` | `10` | Blocks of radius added at full level. |
| `spokesBase` | `6` | Spokes used to build the ring pattern at no level progress. Sectors are three times this, clamped to 8-48. |
| `spokesFactor` | `7` | Extra spokes at full level. |
| `blocksPerPulseBase` | `2` | Blocks converted per pulse at no level progress. |
| `blocksPerPulseFactor` | `4` | Extra blocks per pulse at full level. |
| `spreadIntervalTicksBase` | `3` | Server ticks between pulses at no level progress. |
| `spreadIntervalTicksFactor` | `1.6` | Ticks removed from that interval at full level. |
| `foodCostBase` | `2` | Food points per bloom at no level progress. |
| `foodCostFactor` | `1.2` | Food points removed from that cost at full level. Minimum is 1. |
| `cooldownMillisBase` | `1700` | Milliseconds between blooms at no level progress. |
| `cooldownMillisFactor` | `1100` | Milliseconds removed from that cooldown at full level. |
| `xpPerMushroomPlaced` | `1.4` | Herbalism skill XP per block the bloom converts. |
| `masterworkSpreadSpeedMultiplier` | `2` | Masterwork: multiplier on the blocks a masterworked bloom converts each pulse; the bloom covers the same ground, only faster. |

## Reference

### Skill XP and stats

| What you do | XP awarded | Cooldown-gated |
|---|---|---|
| Eat food (not a potion) | `foodConsumeXP` | Yes |
| Shear an entity | `shearXP`, once per animal per `shearRepeatMillis` | No |
| Harvest or break a crop | `harvestPerAgeXP` × crop age × anti-farm multipliers | No |
| Plant a crop | Same formula, but a new seed is age 0, so this pays nothing | No |
| Use a composter | See below | Yes |

Only `Ageable` blocks pay — breaking a non-crop block awards nothing. `plantCropSeedsXP` is what
actually pays for replanting, and only Harvest & Replant uses it.

Composter XP is checked one tick after the interaction, at most once per `composterXpCooldown`. If the composter level rose, or dropped from above zero to zero, the award is `composterBaseXP + (newLevel * composterLevelXPMultiplier) + (newLevel == 0 ? composterEmptyBonus : composterNonZeroLevelBonus)`.

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/herbalism.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole skill and its adaptations off when false. |
| `harvestXpCooldown` | `3500` | Minimum milliseconds between XP awards for eating. Harvesting has no cooldown. |
| `foodConsumeXP` | `35` | Skill XP for eating one non-potion item. |
| `shearXP` | `35` | Skill XP for one shear. |
| `shearRepeatMillis` | `300000` | Milliseconds before shearing the same animal pays again. |
| `harvestPerAgeXP` | `5.0` | Skill XP per age step of the harvested or placed crop. |
| `plantCropSeedsXP` | `4.0` | Skill XP that Harvest & Replant pays for each crop it replants. |
| `composterBaseXP` | `2.5` | Flat skill XP for a composter interaction that changed its level. |
| `composterLevelXPMultiplier` | `1.25` | Extra skill XP per compost level the composter now holds. |
| `composterNonZeroLevelBonus` | `25` | Bonus skill XP when the composter ends above level zero. |
| `composterEmptyBonus` | `5` | Bonus skill XP when the composter empties after producing bone meal. |
| `composterXpCooldown` | `10000` | Minimum milliseconds between composter XP awards. |
| `challengeEat100Reward` | `1250` | Knowledge reward for `challenge_eat_100`. |
| `challengeEat1kReward` | `4000` | Knowledge reward for `challenge_eat_1000`. The 10000 tier pays this times 5. |
| `challengeHarvest100Reward` | `1250` | Knowledge reward for `challenge_harvest_100`. |
| `challengeHarvest1kReward` | `4000` | Knowledge reward for `challenge_harvest_1000`. |
| `challengePlant100Reward` | `1250` | Knowledge reward for `challenge_plant_100`. |
| `challengePlant1kReward` | `4000` | Knowledge reward for `challenge_plant_1k`. |
| `challengePlant5kReward` | `8000` | Knowledge reward for `challenge_plant_5k`. |
| `challengeCompost50Reward` | `1250` | Knowledge reward for `challenge_compost_50`. |
| `challengeCompost500Reward` | `4000` | Knowledge reward for `challenge_compost_500`. |
| `challengeShear50Reward` | `1250` | Knowledge reward for `challenge_shear_50`. |
| `challengeShear250Reward` | `4000` | Knowledge reward for `challenge_shear_250`. |
| `skillColor` | `"&a"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `harvest`, `eat`, `shear`, `compost`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `harvest = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `masterworkSweepCrops` | `128` | Most ripe crops one Harvest Moon sweep harvests and replants, besides the one broken. |
| `masterworkFieldScanLimit` | `512` | Most crops of one field, ripe or not, that a Harvest Moon sweep looks at. Lower values cap the work of one break. |
| `masterworkSeedsPerStage` | `7` | Spare seeds a Harvest Moon sweep composts to grow the least grown crop of the field one stage. 0 turns composting off. |
| `tendedGroundReach` | `5` | Tended Ground: farthest block a flower holder's Growth Aura works where they look. |
| `fieldHandCascadeReach` | `4` | Field Hand: blocks added to the Compost Cascade radius. |
| `foragersTableResistanceSeconds` | `5` | Forager's Table: seconds of Resistance I a Hungry Hippo meal gives when it runs past full. |
| `capstoneSweepCrops` | `192` | Long Rows: most ripe crops one Harvest Moon sweep harvests and replants, besides the one broken. |

### Shared knobs

| Key | Behavior |
|-----|----------|
| `baseCost`, `costFactor`, `maxLevel`, `initialCost` | Knowledge cost curve and level cap. Defaults per adaptation below. |

In the formulas below, `levelPercent` is the learned level divided by `maxLevel`, clamped to 0 through 1.

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_eat_100` | 100 | `challengeEat100Reward` |
| `challenge_eat_1000` | 1000 | `challengeEat1kReward` |
| `challenge_eat_10000` | 10000 | `challengeEat1kReward` * 2 |
| `challenge_harvest_100` | 100 | `challengeHarvest100Reward` |
| `challenge_harvest_1000` | 1000 | `challengeHarvest1kReward` |
| `challenge_plant_100` | 100 | `challengePlant100Reward` |
| `challenge_plant_1k` | 1000 | `challengePlant1kReward` |
| `challenge_plant_5k` | 5000 | `challengePlant5kReward` |
| `challenge_compost_50` | 50 | `challengeCompost50Reward` |
| `challenge_compost_500` | 500 | `challengeCompost500Reward` |
| `challenge_shear_50` | 50 | `challengeShear50Reward` |
| `challenge_shear_250` | 250 | `challengeShear250Reward` |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Herbalism upgrades](/adapt/upgrades/herbalism).
