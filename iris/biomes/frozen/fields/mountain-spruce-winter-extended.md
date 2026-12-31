---
title: "Biome Atlas — Mountain Forest"
description: "Iris biome atlas entry for frozen/fields/mountain-spruce-winter-extended in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/fields/mountain-spruce-winter-extended` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mountain Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-mountain-spruce-winter-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-mountain-spruce-winter-extended.webp) | [![Mountain Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-mountain-spruce-winter-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-mountain-spruce-winter-extended.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`upland` makes broad level shelves with small bumps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `upland` (32..60); combined authored contribution `32..60` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/fields/mountain-spruce-winter-extended` | Forest | 24 | 176 / 52 | None | 1 / 1.6 | `SIMPLEX` / None |
| `frozen/fields/mountain-spruce-frosty` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |
| `frozen/fields/mountain-spruce-frosty-extended` | Forest | 26 | 160 / 48 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_plains`; native-structure derivative `minecraft:snowy_plains`; custom identities `frozen_fields_mountain_spruce_winter_extended_deep`, `frozen_fields_mountain_spruce_winter_extended_middle`, `frozen_fields_mountain_spruce_winter_extended_pale`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:grass_block`, `minecraft:snow_block`; 3 blocks at slope <= 3: `minecraft:dirt`; 3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`, `minecraft:cyan_terracotta`.
- **Ground cover:** `minecraft:snow`, `minecraft:dead_bush`, `minecraft:ice_crystal`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_frozen_fields_mountain_spruce_winter_extended_ceca48a5`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:basalt`, `minecraft:blackstone`; 3 blocks at slope <= 3: `minecraft:blackstone`; 3 blocks at slope <= 3: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`, `minecraft:warped_nylium`.
- **Ground cover:** `minecraft:bone_block`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `frozen/fields/mountain-spruce-winter-extended` | Overworld, `frozen_fields_mountain_spruce_winter_extended_deep` | `#ABC1E1` | `#D0DDED` | `#598EB2` | `#26495F` | `#CEE2EB` | `#2E5677` |
| `frozen/fields/mountain-spruce-winter-extended` | Overworld, `frozen_fields_mountain_spruce_winter_extended_middle` | `#AEC4E2` | `#D3E0EF` | `#5C92B3` | `#274B60` | `#D1E5ED` | `#6488A4` |
| `frozen/fields/mountain-spruce-winter-extended` | Overworld, `frozen_fields_mountain_spruce_winter_extended_pale` | `#B1C8E4` | `#D6E4F1` | `#6095B4` | `#294C60` | `#D5E9EF` | `#94B3C8` |
| `frozen/fields/mountain-spruce-frosty` | Overworld, `frozen_fields_mountain_spruce_frosty_deep` | `#A0C3DB` | `#CBDEE9` | `#4E90AD` | `#1D495C` | `#BEDADE` | `#205670` |
| `frozen/fields/mountain-spruce-frosty` | Overworld, `frozen_fields_mountain_spruce_frosty_middle` | `#A4C6DC` | `#CFE1EB` | `#5293AE` | `#1F4B5D` | `#C2DEE0` | `#59879D` |
| `frozen/fields/mountain-spruce-frosty` | Overworld, `frozen_fields_mountain_spruce_frosty_pale` | `#A8CADD` | `#D3E5ED` | `#5696AF` | `#224D5D` | `#C6E1E2` | `#8BB2C2` |
| `frozen/fields/mountain-spruce-frosty-extended` | Overworld, `frozen_fields_mountain_spruce_frosty_extended_deep` | `#A9C7DF` | `#D1E1ED` | `#5395AD` | `#214C5C` | `#C6E1E3` | `#275C72` |
| `frozen/fields/mountain-spruce-frosty-extended` | Overworld, `frozen_fields_mountain_spruce_frosty_extended_middle` | `#ACCAE1` | `#D4E5EF` | `#5798AE` | `#234E5C` | `#CAE4E5` | `#608EA0` |
| `frozen/fields/mountain-spruce-frosty-extended` | Overworld, `frozen_fields_mountain_spruce_frosty_extended_pale` | `#B1CDE2` | `#D8E8F1` | `#5C9BAF` | `#26505D` | `#CEE7E7` | `#92B8C6` |
| `frozen/fields/mountain-spruce-winter-extended` | Underworld | `#161212` | `#4C657F` | `#C4542D` | `#54261B` | `#5A4D48` | `#625855` |
| `frozen/fields/mountain-spruce-frosty` | Underworld | `#151211` | `#47667C` | `#B55516` | `#4C1E16` | `#655752` | `#746C67` |
| `frozen/fields/mountain-spruce-frosty-extended` | Underworld | `#151111` | `#48687B` | `#BD5924` | `#4C2516` | `#625651` | `#726763` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `frozen/fields/mountain-spruce-winter-extended` | Trees | `procedural/trees/frozen/snow-ghost`, `procedural/trees/frozen/bowing-snow-ghost`, `procedural/trees/frozen/small-snow-ghost` |
|  | Rocks | `procedural/rocks/frost/erratic`, `procedural/rocks/frost/outcrop` |
| `frozen/fields/mountain-spruce-frosty` | Trees | `procedural/trees/frozen/rime-spruce`, `procedural/trees/frozen/rime-shrub` |
|  | Undergrowth | `procedural/undergrowth/frozen/creeping-pine` |
|  | Rocks | `procedural/rocks/frost/outcrop` |
| `frozen/fields/mountain-spruce-frosty-extended` | Trees | `procedural/trees/frozen/rime-spruce`, `procedural/trees/frozen/rime-shrub` |
|  | Undergrowth | `procedural/undergrowth/frozen/creeping-pine` |
|  | Rocks | `procedural/rocks/frost/crag`, `procedural/rocks/frost/boulder-nest` |

## Children

### Mountain Forest (`frozen/fields/mountain-spruce-frosty`)

This child-only biome is selected from `frozen/fields/mountain-spruce-winter-extended`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mountain Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-fields-mountain-spruce-frosty.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-mountain-spruce-frosty.webp) | [![Mountain Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-fields-mountain-spruce-frosty.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-mountain-spruce-frosty.webp) |

**Shared terrain:** `steppe` (27..49); combined authored contribution `27..49` blocks relative to fluid height. `steppe` makes level shelves with low, stretched hills.

- **Overworld:** `minecraft:snowy_plains` identity; surface 1 block at slope <= 3.3: `minecraft:grass_block`, `minecraft:snow_block`; 3 blocks at slope <= 3: `minecraft:dirt`; 3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:snow`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:sweet_berry_bush`, `minecraft:stone_button`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block at slope <= 3.3: `minecraft:basalt`, `minecraft:blackstone`; 3 blocks at slope <= 3: `minecraft:blackstone`; 3 blocks at slope <= 3: `minecraft:blackstone`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:bone_block`, `minecraft:polished_blackstone_button`, `minecraft:fire`.

### Mountain Forest (`frozen/fields/mountain-spruce-frosty-extended`)

This child-only biome is selected from `frozen/fields/mountain-spruce-frosty`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mountain Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-fields-mountain-spruce-frosty-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-mountain-spruce-frosty-extended.webp) | [![Mountain Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-fields-mountain-spruce-frosty-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-mountain-spruce-frosty-extended.webp) |

**Shared terrain:** `upland` (32..60); combined authored contribution `32..60` blocks relative to fluid height.

- **Overworld:** `minecraft:snowy_plains` identity; surface 1 block at slope <= 3.3: `minecraft:grass_block`, `minecraft:snow_block`; 3 blocks at slope <= 3: `minecraft:dirt`; 3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:bush`, `minecraft:stone_button`, `minecraft:cornflower`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block at slope <= 3.3: `minecraft:basalt`, `minecraft:blackstone`; 3 blocks at slope <= 3: `minecraft:blackstone`; 3 blocks at slope <= 3: `minecraft:blackstone`; ground cover `minecraft:crimson_roots`, `minecraft:bone_block`, `minecraft:polished_blackstone_button`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/fields/mountain-spruce-winter-extended
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
