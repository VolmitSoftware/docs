---
title: "Biome Atlas — Birch Thin Forest"
description: "Iris biome atlas entry for temperate/birch-thin in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/birch-thin` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Birch Thin Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-birch-thin.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-birch-thin.webp) | [![Birch Thin Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-birch-thin.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-birch-thin.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 4 | 0.25 | 1.54% |
| Underworld | `temperate` (Temperate) | 1 | 4 | 0.25 | 1.54% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29), `rare-hills` (0..40); combined authored contribution `7..69` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/birch-thin` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:birch_forest`; native-structure derivative `minecraft:birch_forest`; custom identities `temperate_birch_thin`.
- **Surface:** 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:wildflowers`, `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:fern`, `minecraft:brown_mushroom`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_birch_thin_ccdb300e`.
- **Surface:** 1 block: `minecraft:netherrack`, `minecraft:warped_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#99C5DA` | `#CBE1E5` | `#659FAF` | `#2A4E58` | `#B7BE72` | `#ABAD60` |
| Underworld | `#280A0B` | `#3A180A` | `#E35A25` | `#741B0D` | `#712E1E` | `#824A2B` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/whip-birch`, `procedural/trees/temperate/bent-whip-birch` |
| Rocks | `procedural/rocks/woodland/bare-rock`, `procedural/rocks/woodland/fieldstones` |
| Ground | `procedural/ground/gravel-patch` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/birch-thin
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
