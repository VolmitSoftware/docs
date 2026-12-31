---
title: "Biome Atlas — Stranged Plains"
description: "Iris biome atlas entry for temperate/stranged-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/stranged-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Stranged Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-stranged-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-stranged-plains.webp) | [![Stranged Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-stranged-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-stranged-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 5 | 0.2 | 1.23% |
| Underworld | `temperate` (Temperate) | 1 | 5 | 0.2 | 1.23% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`plain` makes broad level shelves joined by gentle ramps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `plain` (7..23); combined authored contribution `7..23` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `temperate_stranged_plains`.
- **Surface:** 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:wheat`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:poppy`, `minecraft:cornflower`, `minecraft:pumpkin`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_stranged_plains_d21ac979`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_wart`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#90BFD7` | `#C3DBE0` | `#538B91` | `#214347` | `#B9BB5B` | `#939944` |
| Underworld | `#2B090C` | `#361507` | `#D24E1E` | `#651B00` | `#7F4628` | `#7F3E25` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/scarecrow-tree` |
| Undergrowth | `procedural/undergrowth/temperate/pumpkin-patch` |
| Rocks | `procedural/rocks/woodland/fieldstones` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/stranged-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
