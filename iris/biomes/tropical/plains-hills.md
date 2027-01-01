---
title: "Biome Atlas — Tropical Plains Hills"
description: "Iris biome atlas entry for tropical/plains-hills in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/plains-hills` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Plains Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-plains-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-plains-hills.webp) | [![Tropical Plains Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-plains-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-plains-hills.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`plain` makes broad level shelves joined by gentle ramps. `old-hills` adds wide, smooth hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `plain` (17..33), `old-hills` (0..46); combined authored contribution `17..79` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/plains-hills` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `tropical_plains_hills`.
- **Surface:** 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:terracotta`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:pink_tulip`, `minecraft:allium`, `minecraft:wildflowers`, `minecraft:lilac`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_plains_hills_1f7c1c9b`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 2 blocks: `minecraft:netherrack`; 1 block: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_wart_block`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8CC2EA` | `#B8DEE3` | `#46AEAB` | `#2C6E6D` | `#88AB29` | `#68971A` |
| Underworld | `#350405` | `#391403` | `#C53527` | `#6B1612` | `#B32C3C` | `#953138` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/tropical/traveller-tree`, `procedural/trees/tropical/mango-tree` |
| Undergrowth | `procedural/undergrowth/tropical/tree-fern`, `procedural/undergrowth/tropical/melon-patch` |
| Rocks | `procedural/rocks/jungle/karst-tower`, `procedural/rocks/jungle/split-boulder` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/plains-hills
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
