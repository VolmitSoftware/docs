---
title: "Biome Atlas — Prismatics Green"
description: "Iris biome atlas entry for prismatics/green in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`prismatics/green` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Prismatics Green in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/prismatics-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/prismatics-green.webp) | [![Prismatics Green in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/prismatics-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/prismatics-green.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `prismatics` (Prismatics) | 1 | 1 | 1 | 6.25% |
| Underworld | `prismatics` (Prismatics) | 1 | 1 | 1 | 6.25% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`columns` makes broad shelves with groups of six-sided steps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `columns` (44..116); combined authored contribution `44..116` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `prismatics/green` | Prismatic | 32 | 144 / 24 | 4 / 2 / 392 | 1 / 1.6 | `HEXAGON` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `prismatics_green`.
- **Surface:** 1 block: `minecraft:green_terracotta`, `minecraft:moss_block`, `minecraft:grass_block`; 1-3 blocks: `minecraft:moss_block`, `minecraft:green_terracotta`; 2-4 blocks: `minecraft:green_terracotta`, `minecraft:rooted_dirt`; 2-4 blocks: `minecraft:green_terracotta`, `minecraft:moss_block`. Wall palette: `minecraft:moss_block`, `minecraft:green_terracotta`, `minecraft:tuff`.
- **Ground cover:** `minecraft:fern`, `minecraft:short_grass`, `minecraft:large_fern`, `minecraft:moss_carpet`, `minecraft:lily_of_the_valley`, `minecraft:oxeye_daisy`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_prismatics_green_70cd70fa`.
- **Surface:** 1 block: `minecraft:green_terracotta`, `minecraft:moss_block`, `minecraft:grass_block`; 1-3 blocks: `minecraft:green_terracotta`, `minecraft:moss_block`; 2-4 blocks: `minecraft:green_terracotta`, `minecraft:soul_soil`; 1-3 blocks: `minecraft:green_terracotta`, `minecraft:moss_block`. Wall palette: `minecraft:moss_block`, `minecraft:green_terracotta`, `minecraft:soul_soil`.
- **Ground cover:** `minecraft:fern`, `minecraft:short_grass`, `minecraft:warped_roots`, `minecraft:twisting_vines_plant`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#97B591` | `#B2CAB2` | `#4C804E` | `#1B381C` | `#1FB43C` | `#4FC24A` |
| Underworld | `#151111` | `#325033` | `#CB4211` | `#5C291C` | `#1FB43C` | `#4FC24A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/prismatics/fiddlehead`, `procedural/trees/prismatics/fiddlehead-sprout` |
| Rocks | `procedural/rocks/prismatic/green-rubble` |
| Crystals | `procedural/crystals/prismatic/green-shards` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome prismatics/green
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
