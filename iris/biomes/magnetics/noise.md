---
title: "Biome Atlas — Magnetics Noise"
description: "Iris biome atlas entry for magnetics/noise in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`magnetics/noise` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Magnetics Noise in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-noise.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-noise.webp) | [![Magnetics Noise in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-noise.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-noise.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |
| Underworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`magnetics/noise` makes narrow ridges that all run the same way. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `magnetics/noise` (-1..24); combined authored contribution `-1..24` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `magnetics/noise` | Magnetic | 22 | 128 / 44 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `magnetics_noise`.
- **Surface:** 1 block: `minecraft:andesite`, `minecraft:coarse_dirt`, `minecraft:granite`, `minecraft:diorite`; 1-3 blocks: `minecraft:coarse_dirt`, `minecraft:andesite`, `minecraft:dirt`; 3-7 blocks: `minecraft:granite`, `minecraft:diorite`, `minecraft:andesite`; 7-18 blocks: `minecraft:granite`, `minecraft:diorite`, `minecraft:stone`, `minecraft:deepslate`, `minecraft:andesite`. Wall palette: `minecraft:granite`, `minecraft:diorite`, `minecraft:andesite`, `minecraft:stone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:dandelion`, `minecraft:poppy`, `minecraft:short_dry_grass`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_magnetics_noise_5791b146`.
- **Surface:** 1 block: `minecraft:basalt`, `minecraft:blackstone`, `minecraft:magma_block`, `minecraft:quartz_block`; 1-3 blocks: `minecraft:blackstone`, `minecraft:basalt`; 3-7 blocks: `minecraft:magma_block`, `minecraft:quartz_block`, `minecraft:basalt`; 7-18 blocks: `minecraft:magma_block`, `minecraft:quartz_block`, `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:magma_block`, `minecraft:quartz_block`, `minecraft:basalt`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:fire`, `minecraft:crimson_fungus`, `minecraft:brown_mushroom`, `minecraft:dead_fire_coral`, `minecraft:dead_tube_coral`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A1A1C0` | `#C1B9CF` | `#6A769B` | `#303750` | `#7B9C7C` | `#638B71` |
| Underworld | `#171313` | `#545772` | `#BE581D` | `#551E12` | `#544A46` | `#6F6761` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `magnetics/noise` | Trees | `procedural/trees/magnetics/shifted-oak` |
|  | Undergrowth | `procedural/undergrowth/magnetics/filing-bush` |
|  | Rocks | `procedural/rocks/magnetic/split-boulder`, `procedural/rocks/magnetic/tor`, `procedural/rocks/magnetic/ferro-bloom` |
| `magnetics/noise` islands | Trees | `procedural/trees/magnetics/shifted-oak` |
|  | Undergrowth | `procedural/undergrowth/magnetics/filing-bush` |
|  | Rocks | `procedural/rocks/magnetic/split-boulder` |

## Children

No ordinary child biomes are declared.

## Floating variants

- **Overworld: [`temperate/plains`](/iris/biomes/temperate/plains):** rarity `1`, altitude `125..165` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/rocky-cavebiome-child`; decorators inherit and objects inherit.
- **Underworld: [`temperate/plains`](/iris/biomes/temperate/plains):** rarity `1`, altitude `125..165` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/rocky-cavebiome-child`; decorators inherit and objects inherit.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome magnetics/noise
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
