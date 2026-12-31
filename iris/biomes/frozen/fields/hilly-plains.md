---
title: "Biome Atlas — Hilly Plains"
description: "Iris biome atlas entry for frozen/fields/hilly-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/fields/hilly-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Both packs use matching compact crooked spires, drift boulders, shard fans, frost blooms, and sprigs. Placement chances, variant seeds, dimensions, and support settings match. Large formations use continuous organic supports with a 96-block terrain scan. Underworld uses soul soil and bone for these forms.

| Overworld | Underworld |
|---|---|
| [![Hilly Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-hilly-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-hilly-plains.webp) | [![Hilly Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-hilly-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-hilly-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ice-field` makes tilted plates with ridges along their seams. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ice-field` (-1..34); combined authored contribution `-1..34` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/fields/hilly-plains` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `frozen/fields/hilly-plains`: Low river-shaped terrain keeps its height-based channels.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_plains`; native-structure derivative `minecraft:snowy_plains`; custom identities `frozen_fields_hilly_plains_deep`, `frozen_fields_hilly_plains_middle`, `frozen_fields_hilly_plains_pale`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:snow_block`; 3 blocks at slope <= 3: `minecraft:dirt`; 3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`.
- **Ground cover:** `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:fern`, `minecraft:ice_crystal`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_fields_hilly_plains_85504a5f`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:soul_soil`; 3 blocks at slope <= 3: `minecraft:soul_soil`; 3 blocks at slope <= 3: `minecraft:soul_soil`, `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:soul_sand`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `frozen_fields_hilly_plains_deep` | `#A9C5DC` | `#D1E1EB` | `#5D94B3` | `#274B60` | `#CCDFE5` | `#2C5A79` |
| Overworld, `frozen_fields_hilly_plains_middle` | `#ADC8DE` | `#D4E4EE` | `#6097B5` | `#294D60` | `#CFE2E7` | `#678FA8` |
| Overworld, `frozen_fields_hilly_plains_pale` | `#B1CBDF` | `#D8E7F0` | `#649AB6` | `#2C4F61` | `#D3E5E9` | `#9AB9CC` |
| Underworld | `#10191C` | `#1D484F` | `#6696A1` | `#284549` | `#728589` | `#718387` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Undergrowth | `procedural/undergrowth/frozen/creeping-pine` |
| Rocks | `procedural/rocks/frost/boulder-nest` |
| Formations | `procedural/formations/ice/`: `iceberg`, `ice-fissure`, `ice-spiral`, `ice-overhang`, `ice-arch`, `crooked-ice-spire`, `snow-drift`, `ice-shard-fan` |
| Ground | `procedural/ground/stone-rings` |
| Crystals | `procedural/crystals/surface/frost-bloom`, `procedural/crystals/surface/frost-sprigs` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/fields/hilly-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
