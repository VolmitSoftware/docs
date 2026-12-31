---
title: "Biome Atlas — Hot Oasis"
description: "Iris biome atlas entry for hot/oasis in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`hot/oasis` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Hot Oasis in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-oasis.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-oasis.webp) | [![Hot Oasis in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-oasis.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-oasis.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`marsh` makes level ground with shallow channels that split and join again. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `marsh` (-1..8); combined authored contribution `-1..8` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `hot/oasis` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `hot/oasis`: Oasis pools and their banks keep their height-based terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:desert`; custom identities `hot_oasis`.
- **Surface:** 5 blocks: `minecraft:grass_block`, `minecraft:moss_block`. Wall palette: none.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:azalea`, `minecraft:blue_orchid`, `minecraft:pink_tulip`, `minecraft:azure_bluet`, `minecraft:flowering_azalea`, `minecraft:sugar_cane`, `minecraft:lily_pad`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_hot_oasis_4941ce39`.
- **Surface:** 5 blocks: `minecraft:netherrack`, `minecraft:nether_wart_block`. Wall palette: none.
- **Ground cover:** `minecraft:crimson_stem`, `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:nether_wart_block`, `minecraft:shroomlight`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#90C7DD` | `#D7DAC0` | `#4EC3BD` | `#1A6662` | `#8DB456` | `#679E44` |
| Underworld | `#2F0C0B` | `#38141A` | `#D56A14` | `#601D0C` | `#6D3322` | `#9B4833` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/hot/date-palm` |
| Undergrowth | `procedural/undergrowth/hot/agave` |
| Rocks | `procedural/rocks/desert/desert-stones` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome hot/oasis
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
