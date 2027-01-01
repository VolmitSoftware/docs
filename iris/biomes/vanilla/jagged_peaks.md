---
title: "Biome Atlas — Jagged Peaks"
description: "Iris biome atlas entry for vanilla/jagged_peaks in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/jagged_peaks` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Jagged Peaks in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-jagged_peaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-jagged_peaks.webp) | [![Jagged Peaks in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-jagged_peaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-jagged_peaks.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 12 | 0.0833 | 0.47% |
| Underworld | `frozen` (Frozen) | 1 | 12 | 0.0833 | 0.47% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`spikes` makes rounded humps with narrow creases between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `spikes` (23..220); combined authored contribution `23..220` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/jagged_peaks` | Mountain | 42 | 136 / 56 | 4 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jagged_peaks`; native-structure derivative `minecraft:jagged_peaks`; custom identities `vanilla_jagged_peaks`.
- **Surface:** 1-3 blocks at slope <= 2.4: `minecraft:snow_block`; 2-4 blocks: `minecraft:stone`, `minecraft:packed_ice`, `minecraft:andesite`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:snow`, `minecraft:icicle`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_vanilla_jagged_peaks_f101a2c2`.
- **Surface:** 1-3 blocks at slope <= 2.4: `minecraft:basalt`, `minecraft:smooth_basalt`; 2-4 blocks: `minecraft:basalt`, `minecraft:smooth_basalt`, `minecraft:gravel`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:smooth_basalt`, `minecraft:blackstone`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A7B9EC` | `#C7D9F0` | `#628DBB` | `#1E3B5A` | `#80B497` | `#60A17B` |
| Underworld | `#2D0A0A` | `#3A151B` | `#D15018` | `#70270F` | `#844420` | `#843D27` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/frost/outcrop`; `procedural/rocks/highland/needles` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/jagged_peaks
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
