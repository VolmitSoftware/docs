---
title: "Biome Atlas — Tropical Mountain Extreme"
description: "Iris biome atlas entry for tropical/mountain-extreme in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/mountain-extreme` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Mountain Extreme in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-mountain-extreme.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-mountain-extreme.webp) | [![Tropical Mountain Extreme in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-mountain-extreme.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-mountain-extreme.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`alpine` makes rough, ridged peaks above nearly flat valley floors. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `alpine` (17..290); combined authored contribution `17..290` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/mountain-extreme` | Mountain | 44 | 176 / 52 | 5 / 2.25 / 416 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Hydrology

This biome sets no hydrology policy of its own and inherits the tropical region’s rainfall `1.77` and pond density `2.5`. Streams and rivers cut their channels into its mountain terrain, and its hollows hold ponds. Overworld uses water and Underworld uses lava.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:sparse_jungle`; native-structure derivative `minecraft:jungle`; custom identities `tropical_mountain_extreme`.
- **Surface:** 1 block at slope <= 4.5: `minecraft:grass_block`; 2 blocks at slope <= 4.5: `minecraft:dirt`. Wall palette: none.
- **Ground cover:** `minecraft:short_grass`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:fern`, `minecraft:moss_carpet`, `minecraft:allium`, `minecraft:cornflower`, `minecraft:lily_of_the_valley`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_tropical_mountain_extreme_b321353c`.
- **Surface:** 1 block at slope <= 4.5: `minecraft:basalt`; 2 blocks at slope <= 4.5: `minecraft:blackstone`. Wall palette: none.
- **Ground cover:** `minecraft:nether_wart_block`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:basalt`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#90B4E0` | `#B2D3DD` | `#6AAFB4` | `#436F72` | `#68A457` | `#638839` |
| Underworld | `#171313` | `#43646C` | `#B5461B` | `#542A1B` | `#5F504C` | `#635C58` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/tropical/giant-groundsel`, `procedural/trees/tropical/giant-lobelia` |
| Undergrowth | `procedural/undergrowth/mountain/heath-cushions`; `procedural/undergrowth/temperate/pumpkin-patch`; `procedural/undergrowth/tropical/melon-patch` |
| Rocks | `procedural/rocks/highland/needles`, `procedural/rocks/highland/bare-rock` |

## Children

No child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/mountain-extreme
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
