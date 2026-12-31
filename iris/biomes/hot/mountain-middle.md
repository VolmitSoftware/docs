---
title: "Biome Atlas — Hot Mountain Middle"
description: "Iris biome atlas entry for hot/mountain-middle in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`hot/mountain-middle` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Hot Mountain Middle in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-mountain-middle.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-mountain-middle.webp) | [![Hot Mountain Middle in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-mountain-middle.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-mountain-middle.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ridges` makes ridges whose slopes are cut by gullies. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ridges` (16..225); combined authored contribution `16..225` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `hot/mountain-middle` | Mountain | 40 | 160 / 48 | 4 / 2.25 / 416 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:desert`; custom identities `hot_mountain_middle`.
- **Surface:** 1 block at slope <= 3: `minecraft:red_sand`; 2-4 blocks at slope >= 3.95: `minecraft:brown_terracotta`, `minecraft:gray_terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:gray_terracotta`.
- **Ground cover:** `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:polished_blackstone_button`, `minecraft:pointed_dripstone`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_hot_mountain_middle_46768763`.
- **Surface:** 1 block at slope <= 3: `minecraft:blackstone`; 2-4 blocks at slope >= 3.95: `minecraft:soul_soil`, `minecraft:polished_blackstone`; 2-3 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:polished_blackstone`.
- **Ground cover:** `minecraft:fire`, `minecraft:polished_blackstone_button`, `minecraft:basalt`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#96B5CF` | `#DAC3A8` | `#4D8C92` | `#20474B` | `#AFA267` | `#8E8D52` |
| Underworld | `#151111` | `#45636C` | `#B64011` | `#512116` | `#574B48` | `#6E6360` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Undergrowth | `procedural/undergrowth/hot/agave` |
| Rocks | `procedural/rocks/red-desert/mushroom-rock`; `procedural/rocks/mesa/mesa-fin` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome hot/mountain-middle
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
