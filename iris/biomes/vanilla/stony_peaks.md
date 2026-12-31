---
title: "Biome Atlas — Stony Peaks"
description: "Iris biome atlas entry for vanilla/stony_peaks in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/stony_peaks` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Stony Peaks in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-stony_peaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-stony_peaks.webp) | [![Stony Peaks in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-stony_peaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-stony_peaks.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 12 | 0.0833 | 0.51% |
| Underworld | `temperate` (Temperate) | 1 | 12 | 0.0833 | 0.51% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`spikes` makes rounded humps with narrow creases between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `spikes` (23..200); combined authored contribution `23..200` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/stony_peaks` | Mountain | 38 | 112 / 52 | 4 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

Stony Peaks uses `SIMPLEX` density noise.

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:stony_peaks`; native-structure derivative `minecraft:stony_peaks`; custom identities `vanilla_stony_peaks`.
- **Surface:** 1-2 blocks at slope <= 2.2: `minecraft:stone`, `minecraft:gravel`, `minecraft:andesite`, `minecraft:calcite`; 2-4 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`, `minecraft:calcite`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:andesite`, `minecraft:stone`, `minecraft:cobblestone`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_vanilla_stony_peaks_fcd80798`.
- **Surface:** 1-2 blocks at slope <= 2.2: `minecraft:blackstone`, `minecraft:gravel`, `minecraft:netherrack`, `minecraft:basalt`; 2-4 blocks: `minecraft:blackstone`, `minecraft:netherrack`, `minecraft:tuff`, `minecraft:basalt`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:netherrack`, `minecraft:blackstone`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#98B9D1` | `#C1D5DD` | `#518295` | `#153744` | `#9EAB7E` | `#859764` |
| Underworld | `#290A08` | `#321103` | `#D86817` | `#671708` | `#84422F` | `#7B492C` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/highland/slate-fins`; `procedural/rocks/chalk/outcrop` |
| Ground | `procedural/ground/scree` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/stony_peaks
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
