---
title: "Biome Atlas — Glacial"
description: "Iris biome atlas entry for frozen/mountains/extreem-ice-spikes in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/mountains/extreem-ice-spikes` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Glacial in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-mountains-extreem-ice-spikes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-mountains-extreem-ice-spikes.webp) | [![Glacial in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-mountains-extreem-ice-spikes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-mountains-extreem-ice-spikes.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 12 | 0.0833 | 0.47% |
| Underworld | `frozen` (Frozen) | 1 | 12 | 0.0833 | 0.47% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`spikes` makes rounded humps with narrow creases between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `spikes` (23..225); combined authored contribution `23..225` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/mountains/extreem-ice-spikes` | Glacial | 36 | 112 / 56 | 3 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:frozen_peaks`; native-structure derivative `minecraft:frozen_peaks`; custom identities `frozen_mountains_extreem_ice_spikes`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:blue_ice`, `minecraft:packed_ice`. Wall palette: `minecraft:blue_ice`, `minecraft:packed_ice`.
- **Ground cover:** `minecraft:icicle`, `minecraft:ice_crystal`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_frozen_mountains_extreem_ice_spikes_9d844e62`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`.
- **Ground cover:** `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#96C5E2` | `#C6DFEC` | `#58A3C5` | `#22546A` | `#C2DCEB` | `#A1C4D5` |
| Underworld | `#171313` | `#47667C` | `#C74019` | `#56251B` | `#544B46` | `#6B625C` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/frost/pressure-ridge` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/mountains/extreem-ice-spikes
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
