---
title: "Biome Atlas — Prismatics Cyan"
description: "Iris biome atlas entry for prismatics/cyan in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`prismatics/cyan` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Prismatics Cyan in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/prismatics-cyan.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/prismatics-cyan.webp) | [![Prismatics Cyan in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/prismatics-cyan.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/prismatics-cyan.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `prismatics` (Prismatics) | 1 | 1 | 1 | 6.25% |
| Underworld | `prismatics` (Prismatics) | 1 | 1 | 1 | 6.25% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`columns` makes broad shelves with groups of six-sided steps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `columns` (44..116); combined authored contribution `44..116` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `prismatics/cyan` | Prismatic | 32 | 144 / 24 | 4 / 2 / 392 | 1 / 1.6 | `HEXAGON` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `prismatics_cyan`.
- **Surface:** 1 block: `minecraft:prismarine`, `minecraft:warped_wart_block`, `minecraft:grass_block`, `minecraft:warped_nylium`; 1-3 blocks: `minecraft:warped_wart_block`, `minecraft:prismarine`; 2-4 blocks: `minecraft:prismarine`, `minecraft:warped_wart_block`; 1-3 blocks: `minecraft:cyan_terracotta`, `minecraft:warped_wart_block`. Wall palette: `minecraft:prismarine`, `minecraft:warped_wart_block`, `minecraft:cyan_terracotta`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_prismatics_cyan_5dc9b2ab`.
- **Surface:** 1 block: `minecraft:prismarine`, `minecraft:warped_wart_block`, `minecraft:warped_nylium`; 1-3 blocks: `minecraft:warped_wart_block`, `minecraft:prismarine`; 2-4 blocks: `minecraft:prismarine`, `minecraft:warped_wart_block`; 1-3 blocks: `minecraft:warped_wart_block`. Wall palette: `minecraft:prismarine`, `minecraft:warped_wart_block`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8BCBCB` | `#B4DFE2` | `#329E9F` | `#054647` | `#18E6DC` | `#54D8D0` |
| Underworld | `#151212` | `#1F5A5B` | `#B85828` | `#4D1A11` | `#594D4A` | `#6E6660` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/prismatics/sea-tentacles`, `procedural/trees/prismatics/curled-tentacle` |
| Crystals | `procedural/crystals/prismatic/cyan-shards`, `procedural/crystals/prismatic/cyan-prisms` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome prismatics/cyan
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
