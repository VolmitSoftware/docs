---
title: "Biome Atlas — Temperate Birch Denmyre"
description: "Iris biome atlas entry for temperate/birch-denmyre in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/birch-denmyre` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Temperate Birch Denmyre in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-birch-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-birch-denmyre.webp) | [![Temperate Birch Denmyre in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-birch-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-birch-denmyre.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |
| Underworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..24); combined authored contribution `7..24` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/birch-denmyre` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:forest`; native-structure derivative `minecraft:birch_forest`; custom identities `temperate_birch_denmyre`.
- **Surface:** 1 block: `minecraft:moss_block`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:lily_of_the_valley`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:moss_carpet`.
- **Added spawns:** `minecraft:wolf`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_birch_denmyre_1b268652`.
- **Surface:** 1 block: `minecraft:warped_wart_block`, `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:twisting_vines`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8CB6C5` | `#BCD1D2` | `#528585` | `#214040` | `#7CAB69` | `#719656` |
| Underworld | `#2A0908` | `#320E12` | `#DE4B0A` | `#65160A` | `#793623` | `#864727` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/bowed-birch`, `procedural/trees/temperate/twin-bowed-birch` |
| Undergrowth | `procedural/undergrowth/temperate/birch-stool`, `procedural/undergrowth/temperate/mossy-log` |
| Rocks | `procedural/rocks/woodland/river-stones`, `procedural/rocks/woodland/split-boulder` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/birch-denmyre
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
