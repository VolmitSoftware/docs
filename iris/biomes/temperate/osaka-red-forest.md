---
title: "Biome Atlas — Temperate Osaka Red Forest"
description: "Iris biome atlas entry for temperate/osaka-red-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/osaka-red-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Temperate Osaka Red Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-osaka-red-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-osaka-red-forest.webp) | [![Temperate Osaka Red Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-osaka-red-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-osaka-red-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 4 | 0.25 | 2.86% |
| Overworld | `temperate` (Temperate) | 1 | 4 | 0.25 | 1.54% |
| Underworld | `forests` (Forests) | 1 | 4 | 0.25 | 2.86% |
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
| `temperate/osaka-red-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:flower_forest`; native-structure derivative `minecraft:forest`; custom identities `temperate_osaka_red_forest_scarlet`, `temperate_osaka_red_forest_garnet`; underground scatter `minecraft:forest`.
- **Surface:** 1 block: `minecraft:podzol`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:large_fern`, `minecraft:red_shrub`, `minecraft:red_mushroom`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_osaka_red_forest_bbdd99c3`.
- **Surface:** 1 block: `minecraft:nether_wart_block`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `temperate_osaka_red_forest_scarlet` | `#D0B9A5` | `#E7D8C5` | `#599198` | `#24474B` | `#919D53` | `#BC4A41` |
| Overworld, `temperate_osaka_red_forest_garnet` | `#CFB0A1` | `#E5D0BE` | `#4C8589` | `#1D4043` | `#8E8E46` | `#983B38` |
| Underworld | `#2C0A0D` | `#3B180C` | `#CF4108` | `#63170B` | `#73311A` | `#924935` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/red-maple`, `procedural/trees/temperate/tall-red-maple`, `procedural/trees/temperate/young-red-maple` |
| Undergrowth | `procedural/undergrowth/temperate/mossy-log` |
| Rocks | `procedural/rocks/woodland/outcrop`, `procedural/rocks/woodland/river-stones` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/osaka-red-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
