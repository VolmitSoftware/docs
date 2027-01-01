---
title: "Biome Atlas — Alpine Grove"
description: "Iris biome atlas entry for terralost/alpine-grove in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`terralost/alpine-grove` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Alpine Grove in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-alpine-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-alpine-grove.webp) | [![Alpine Grove in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-alpine-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-alpine-grove.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |
| Underworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (27..90); combined authored contribution `27..90` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `terralost/alpine-grove` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:frozen_peaks`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `terralost_alpine_grove_1`, `terralost_alpine_grove_2`; underground scatter `minecraft:old_growth_pine_taiga`, `minecraft:windswept_hills`.
- **Surface:** 3-5 blocks: `minecraft:powder_snow`, `minecraft:snow_block`; 1-2 blocks: `minecraft:snow_block`; 1 block: `minecraft:packed_ice`. Wall palette: none.
- **Ground cover:** `minecraft:snow`, `minecraft:ice_crystal`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_terralost_alpine_grove_81a1a327`.
- **Surface:** 3-5 blocks: `minecraft:soul_soil`; 1-2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`. Wall palette: none.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:soul_fire`, `minecraft:dead_horn_coral`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `terralost_alpine_grove_1` | `#ADBCCE` | `#D7D8E1` | `#6B93BB` | `#324B64` | `#A5C7BA` | `#6A997D` |
| Overworld, `terralost_alpine_grove_2` | `#B0C0CF` | `#D6DBE4` | `#6C97BC` | `#324D64` | `#B6D1CB` | `#E6ECEF` |
| Underworld | `#10171A` | `#254F56` | `#5A878C` | `#233E43` | `#5E7072` | `#66777C` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/terralost/ice-bound-fir`, `procedural/trees/terralost/buried-fir`, `procedural/trees/terralost/bowed-fir` |
| Undergrowth | `procedural/undergrowth/frozen/rime-brush`, `procedural/undergrowth/frozen/creeping-pine` |
| Rocks | `procedural/rocks/frost/erratic`, `procedural/rocks/frost/pressure-ridge` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome terralost/alpine-grove
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
