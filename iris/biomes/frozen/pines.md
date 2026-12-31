---
title: "Biome Atlas — Frozen Pines"
description: "Iris biome atlas entry for frozen/pines in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/pines` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Both packs use matching compact crooked spires, drift boulders, shard fans, frost blooms, and sprigs. Placement chances, variant seeds, dimensions, and support settings match. Large formations use continuous organic supports with a 96-block terrain scan. Underworld uses soul soil and bone for these forms.

| Overworld | Underworld |
|---|---|
| [![Frozen Pines in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-pines.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-pines.webp) | [![Frozen Pines in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-pines.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-pines.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (24..46); combined authored contribution `24..46` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/pines` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_taiga`; native-structure derivative `minecraft:snowy_taiga`; custom identities `frozen_pines_deep`, `frozen_pines_middle`, `frozen_pines_pale`.
- **Surface:** 0-1 blocks: `minecraft:snow_block`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:dirt`; 2-4 blocks: `minecraft:packed_ice`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:snow`, `minecraft:fern`, `minecraft:sweet_berry_bush`, `minecraft:white_tulip`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_pines_11ba5ddb`.
- **Surface:** 0-1 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`; 6-18 blocks: `minecraft:soul_soil`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:bone_block`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `frozen_pines_deep` | `#A2C2E0` | `#CCDDEC` | `#5489B2` | `#224560` | `#C5D7E8` | `#31597A` |
| Overworld, `frozen_pines_middle` | `#A6C5E1` | `#CFE1EE` | `#568DB4` | `#234760` | `#C8DAEA` | `#6488A5` |
| Overworld, `frozen_pines_pale` | `#ABC8E2` | `#D3E4F0` | `#5990B4` | `#254961` | `#CBDEEC` | `#95B2C8` |
| Underworld | `#121A20` | `#224554` | `#608C96` | `#263D40` | `#728589` | `#647679` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/frozen/bell-fir` |
| Undergrowth | `procedural/undergrowth/frozen/rime-brush` |
| Rocks | `procedural/rocks/frost/outcrop` |
| Formations | `procedural/formations/ice/`: `iceberg`, `ice-fissure`, `ice-spiral`, `ice-overhang`, `ice-arch`, `crooked-ice-spire`, `snow-drift`, `ice-shard-fan` |
| Crystals | `procedural/crystals/surface/frost-bloom`, `procedural/crystals/surface/frost-sprigs` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/pines
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
