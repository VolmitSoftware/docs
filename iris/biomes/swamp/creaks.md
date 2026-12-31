---
title: "Biome Atlas — The Creaks"
description: "Iris biome atlas entry for swamp/creaks in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/creaks` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![The Creaks in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-creaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-creaks.webp) | [![The Creaks in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-creaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-creaks.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 15 | 0.0667 | 0.88% |
| Underworld | `swamp` (Swamp) | 1 | 15 | 0.0667 | 0.88% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (8..26); combined authored contribution `8..26` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `swamp/creaks` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:dark_forest`; custom identities `swamp_creaks_1`, `swamp_creaks_2`, `swamp_creaks_3`, `swamp_creaks_4`, `swamp_creaks_5`, `swamp_creaks_6`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:pale_moss_block`; 2-4 blocks: `minecraft:dirt`, `minecraft:pale_moss_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:pale_oak_sapling`, `minecraft:closed_eyeblossom`, `minecraft:open_eyeblossom`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:pale_moss_carpet`, `minecraft:crimson_fungus`, `minecraft:dead_bubble_coral_fan`, `minecraft:dead_tube_coral`, `minecraft:short_grass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_creaks_f436feb9`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:warped_wart_block`; 2-4 blocks: `minecraft:netherrack`, `minecraft:warped_wart_block`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:crimson_fungus`, `minecraft:warped_wart_block`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `swamp_creaks_1` | `#333333` | `#333333` | `#373E43` | `#171C20` | `#353839` | `#858687` |
| Overworld, `swamp_creaks_2` | `#333333` | `#333333` | `#373E43` | `#171C20` | `#353839` | `#7B7A7B` |
| Overworld, `swamp_creaks_3` | `#333333` | `#333333` | `#373E43` | `#171C20` | `#353839` | `#717273` |
| Overworld, `swamp_creaks_4` | `#333333` | `#333333` | `#373E43` | `#171C20` | `#353839` | `#8F8F90` |
| Overworld, `swamp_creaks_5` | `#333333` | `#333333` | `#373E43` | `#171C20` | `#353839` | `#979899` |
| Overworld, `swamp_creaks_6` | `#333333` | `#333333` | `#373E43` | `#171C20` | `#353839` | `#A2A1A2` |
| Underworld | `#082223` | `#0E0924` | `#27A996` | `#065958` | `#229083` | `#1F7C77` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/swamp/creaking-oak`, `procedural/trees/swamp/creaking-snag`, `procedural/trees/swamp/crooked-ink-cap` |
| Undergrowth | `procedural/undergrowth/swamp/thorn-tangle` |
| Rocks | `procedural/rocks/pale/split-boulder` |
| Ground | `procedural/ground/pale-moss-bed` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/creaks
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
