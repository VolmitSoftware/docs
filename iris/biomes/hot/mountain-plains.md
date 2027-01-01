---
title: "Biome Atlas — Hot Mountain Plains"
description: "Iris biome atlas entry for hot/mountain-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`hot/mountain-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Hot Mountain Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-mountain-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-mountain-plains.webp) | [![Hot Mountain Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-mountain-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-mountain-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`upland` makes broad level shelves with small bumps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `upland` (26..60); combined authored contribution `26..60` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `hot/mountain-plains` | Sandstone | 20 | 160 / 40 | 2 / 2 / 416 | 1 / 1.6 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:desert`; custom identities `hot_mountain_plains`.
- **Surface:** 4-6 blocks: `minecraft:red_sand`; 2-23 blocks: `minecraft:red_sandstone`. Wall palette: `minecraft:gray_terracotta`.
- **Ground cover:** `minecraft:cactus`, `minecraft:short_dry_grass`, `minecraft:dead_bush`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_hot_mountain_plains_ea0bf679`.
- **Surface:** 4-6 blocks: `minecraft:blackstone`; 2-23 blocks: `minecraft:smooth_basalt`. Wall palette: `minecraft:polished_blackstone`.
- **Ground cover:** `minecraft:basalt`, `minecraft:fire`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#9DBCD1` | `#E6C7AD` | `#4E9395` | `#204B4C` | `#B8A868` | `#999152` |
| Underworld | `#181414` | `#45666C` | `#AF3D19` | `#511D19` | `#564A47` | `#5F5855` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Undergrowth | `procedural/undergrowth/hot/cactus-garden`, `procedural/undergrowth/hot/tumbleweed` |
| Rocks | `procedural/rocks/red-desert/yardang` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome hot/mountain-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
