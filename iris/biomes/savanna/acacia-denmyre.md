---
title: "Biome Atlas — Savanna Acacia Denmyre"
description: "Iris biome atlas entry for savanna/acacia-denmyre in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`savanna/acacia-denmyre` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Savanna Acacia Denmyre in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-acacia-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-acacia-denmyre.webp) | [![Savanna Acacia Denmyre in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-acacia-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-acacia-denmyre.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`prairie` makes level shelves with long low ridges. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `prairie` (8..34); combined authored contribution `8..34` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `savanna/acacia-denmyre` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:savanna`; custom identities `savanna_acacia_denmyre`.
- **Surface:** 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:tall_dry_grass`, `minecraft:leaf_litter`, `minecraft:bush`, `minecraft:dead_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_savanna_acacia_denmyre_b833fbf6`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8CB9CC` | `#DBD1B0` | `#478174` | `#1D413A` | `#BBBA5E` | `#AB9D40` |
| Underworld | `#2F0C0C` | `#300C0F` | `#E46615` | `#631C05` | `#743C27` | `#804228` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/savanna/goblet-acacia` |
| Undergrowth | `procedural/undergrowth/savanna/thorn-parasol` |
| Rocks | `procedural/rocks/savanna/boulder-nest`, `procedural/rocks/savanna/termite-mound` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome savanna/acacia-denmyre
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
