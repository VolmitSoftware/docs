---
title: "Biome Atlas — Rainforest Hills"
description: "Iris biome atlas entry for tropical/rainforest-hills in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/rainforest-hills` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Rainforest Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest-hills.webp) | [![Rainforest Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest-hills.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `old-hills` adds wide, smooth hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (18..40), `old-hills` (0..60); combined authored contribution `18..100` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/rainforest-hills` | Cliff | 32 | 128 / 44 | 2 / 2.25 / 336 | 1 / 1.6 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `tropical_rainforest_hills`.
- **Surface:** 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stripped_jungle_wood`, `minecraft:jungle_leaves`.
- **Ground cover:** `minecraft:fern`, `minecraft:large_fern`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:jungle_sapling`, `minecraft:blue_orchid`, `minecraft:leaf_litter`, `minecraft:jungle_wood`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_rainforest_hills_d8d03778`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:stripped_crimson_hyphae`, `minecraft:nether_wart_block`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:crimson_hyphae`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#82C2DC` | `#B8DBD8` | `#4BA493` | `#2F685D` | `#63A32E` | `#438825` |
| Underworld | `#330205` | `#391108` | `#C0442F` | `#651812` | `#982C3B` | `#912334` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/tropical/cecropia`, `procedural/trees/tropical/walking-palm` |
| Undergrowth | `procedural/undergrowth/tropical/taro`, `procedural/undergrowth/tropical/melon-patch` |
| Rocks | `procedural/rocks/jungle/split-boulder`, `procedural/rocks/jungle/jungle-stones`, `procedural/rocks/jungle/karst-tower` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/rainforest-hills
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
