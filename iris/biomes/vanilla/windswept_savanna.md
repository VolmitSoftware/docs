---
title: "Biome Atlas — Windswept Savanna"
description: "Iris biome atlas entry for vanilla/windswept_savanna in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/windswept_savanna` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Windswept Savanna in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-windswept_savanna.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-windswept_savanna.webp) | [![Windswept Savanna in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-windswept_savanna.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-windswept_savanna.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ridges` makes ridges whose slopes are cut by gullies. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ridges` (9..96); combined authored contribution `9..96` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/windswept_savanna` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_savanna`; native-structure derivative `minecraft:windswept_savanna`; custom identities `vanilla_windswept_savanna`.
- **Surface:** 1 block: `minecraft:stone`, `minecraft:coarse_dirt`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_vanilla_windswept_savanna_d7a5c2fe`.
- **Surface:** 1 block: `minecraft:blackstone`, `minecraft:crimson_nylium`, `minecraft:basalt`; 1 block: `minecraft:blackstone`; 1-3 blocks: `minecraft:blackstone`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#92BEDD` | `#E2D7BC` | `#358395` | `#023842` | `#BFB755` | `#AEA42A` |
| Underworld | `#171313` | `#416575` | `#D05815` | `#51170E` | `#5C514D` | `#625856` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/vanilla/windswept-acacia` |
| Undergrowth | `procedural/undergrowth/hot/agave` |
| Rocks | `procedural/rocks/savanna/balanced-rock`, `procedural/rocks/savanna/termite-mound` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/windswept_savanna
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
