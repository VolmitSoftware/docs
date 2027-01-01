---
title: "Biome Atlas — Prismatics Blue"
description: "Iris biome atlas entry for prismatics/blue in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`prismatics/blue` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Prismatics Blue in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/prismatics-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/prismatics-blue.webp) | [![Prismatics Blue in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/prismatics-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/prismatics-blue.webp) |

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
| `prismatics/blue` | Prismatic | 32 | 144 / 24 | 4 / 2 / 392 | 1 / 1.6 | `HEXAGON` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `prismatics_blue`.
- **Surface:** 1 block: `minecraft:sculk`, `minecraft:blue_terracotta`, `minecraft:grass_block`, `minecraft:light_blue_terracotta`; 1-3 blocks: `minecraft:blue_terracotta`, `minecraft:sculk`; 2-4 blocks: `minecraft:blue_terracotta`, `minecraft:light_blue_terracotta`; 2-4 blocks: `minecraft:deepslate`, `minecraft:blue_terracotta`. Wall palette: `minecraft:sculk`, `minecraft:blue_terracotta`, `minecraft:light_blue_terracotta`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:cornflower`, `minecraft:blue_orchid`, `minecraft:sculk_vein`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_prismatics_blue_30d00b90`.
- **Surface:** 1 block: `minecraft:sculk`, `minecraft:blue_terracotta`, `minecraft:grass_block`, `minecraft:light_blue_terracotta`; 1-3 blocks: `minecraft:blue_terracotta`, `minecraft:sculk`; 2-4 blocks: `minecraft:blue_terracotta`, `minecraft:light_blue_terracotta`; 2-4 blocks: `minecraft:deepslate`, `minecraft:blue_terracotta`. Wall palette: `minecraft:sculk`, `minecraft:blue_terracotta`, `minecraft:light_blue_terracotta`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:sculk_vein`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8AA4DE` | `#ADBBE6` | `#405EAD` | `#162650` | `#2A5CFF` | `#4F7DFF` |
| Underworld | `#161212` | `#2A3D6C` | `#AB481F` | `#561F10` | `#2A5CFF` | `#4F7DFF` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/prismatics/crook-bell`, `procedural/trees/prismatics/bell-shoot` |
| Rocks | `procedural/rocks/prismatic/blue-rubble` |
| Crystals | `procedural/crystals/prismatic/blue-prisms` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome prismatics/blue
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
