---
title: "Biome Atlas — Plains"
description: "Iris biome atlas entry for temperate/plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-plains.webp) | [![Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 2 | 0.5 | 3.07% |
| Underworld | `temperate` (Temperate) | 1 | 2 | 0.5 | 3.07% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`plain` makes broad level shelves joined by gentle ramps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `plain` (7..23); combined authored contribution `7..23` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/plains` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `temperate_plains`.
- **Surface:** 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:oxeye_daisy`, `minecraft:azure_bluet`, `minecraft:cornflower`, `minecraft:dandelion`, `minecraft:poppy`, `minecraft:leaf_litter`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_plains_5f3a692b`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8EB9E2` | `#BDD8E4` | `#4F8FAD` | `#1D4658` | `#95B964` | `#79A54B` |
| Underworld | `#300A09` | `#35110D` | `#CE5208` | `#632108` | `#7E2F1D` | `#874330` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/field-oak` |
| Undergrowth | `procedural/undergrowth/temperate/pumpkin-patch` |
| Rocks | `procedural/rocks/meadow/boulder-nest`; `procedural/rocks/woodland/bare-rock` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
