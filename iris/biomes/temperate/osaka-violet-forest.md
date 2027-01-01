---
title: "Biome Atlas — Osaka Violet Forest"
description: "Iris biome atlas entry for temperate/osaka-violet-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/osaka-violet-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Osaka Violet Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-osaka-violet-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-osaka-violet-forest.webp) | [![Osaka Violet Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-osaka-violet-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-osaka-violet-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 4 | 0.25 | 1.54% |
| Underworld | `temperate` (Temperate) | 1 | 4 | 0.25 | 1.54% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29); combined authored contribution `7..29` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/osaka-violet-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:flower_forest`; native-structure derivative `minecraft:forest`; custom identities `temperate_osaka_violet_forest_lilac`, `temperate_osaka_violet_forest_wisteria`; underground scatter `minecraft:forest`.
- **Surface:** 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:allium`, `minecraft:lilac`, `minecraft:short_grass`, `minecraft:pink_petals`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_osaka_violet_forest_ac174e2d`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `temperate_osaka_violet_forest_lilac` | `#C6B9E3` | `#E4D4EC` | `#8E8BC1` | `#444263` | `#8CBA7F` | `#C395DF` |
| Overworld, `temperate_osaka_violet_forest_wisteria` | `#BAAFE0` | `#DDCDE9` | `#7A79B4` | `#39385C` | `#75AB77` | `#A875CF` |
| Underworld | `#2E0706` | `#3C171B` | `#BF420D` | `#731200` | `#794328` | `#855036` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/wisteria-tree`, `procedural/trees/temperate/leaning-wisteria-tree` |
| Fungi | `procedural/fungi/surface/fairy-ring` |
| Rocks | `procedural/rocks/woodland/boulder-nest` |
| Ground | `procedural/ground/moss-bed` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/osaka-violet-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
