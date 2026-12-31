---
title: "Biome Atlas — Winter Forest"
description: "Iris biome atlas entry for frozen/tundra-winter in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/tundra-winter` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Both packs use matching compact crooked spires, drift boulders, shard fans, frost blooms, and sprigs. Placement chances, variant seeds, dimensions, and support settings match. Large formations use continuous organic supports with a 96-block terrain scan. Underworld uses soul soil and bone for these forms.

| Overworld | Underworld |
|---|---|
| [![Winter Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-tundra-winter.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-tundra-winter.webp) | [![Winter Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-tundra-winter.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-tundra-winter.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (24..90); combined authored contribution `24..90` blocks relative to fluid height.

Biome identity scatter uses `STATIC` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/tundra-winter` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:taiga`; native-structure derivative `minecraft:dark_forest`; custom identities `frozen_tundra_winter_deep`, `frozen_tundra_winter_middle`, `frozen_tundra_winter_pale`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:snow_block`, `minecraft:powder_snow`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:diorite`, `minecraft:stone`.
- **Ground cover:** `minecraft:snow`, `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:ice_crystal`, `minecraft:sweet_berry_bush`, `minecraft:white_tulip`, `minecraft:lily_of_the_valley`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_tundra_winter_68b7ffc4`.
- **Surface:** 1 block: `minecraft:soul_soil`; 2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`, `minecraft:basalt`. Wall palette: `minecraft:quartz_block`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `frozen_tundra_winter_deep` | `#A9C6D7` | `#D1E1E9` | `#558BA6` | `#234758` | `#B5D4DD` | `#486E88` |
| Overworld, `frozen_tundra_winter_middle` | `#ACC9D9` | `#D5E4EB` | `#588FA7` | `#254958` | `#B9D7DF` | `#7598AD` |
| Overworld, `frozen_tundra_winter_pale` | `#B0CDDA` | `#D8E8ED` | `#5C92A7` | `#274B58` | `#BDDAE1` | `#A4C3D3` |
| Underworld | `#131A1E` | `#1F4A4F` | `#548486` | `#2B434B` | `#6E7E84` | `#6B7C80` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/frozen/hoarfrost-oak`, `procedural/trees/frozen/hoarfrost-birch` |
| Undergrowth | `procedural/undergrowth/frozen/rime-brush`; `procedural/undergrowth/tundra/windthrown-spruce` |
| Rocks | `procedural/rocks/taiga/river-stones`; `procedural/rocks/frost/erratic` |
| Formations | `procedural/formations/ice/`: `iceberg`, `ice-fissure`, `ice-spiral`, `ice-overhang`, `ice-arch`, `crooked-ice-spire`, `snow-drift`, `ice-shard-fan` |
| Crystals | `procedural/crystals/surface/frost-bloom`, `procedural/crystals/surface/frost-sprigs` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/tundra-winter
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
