---
title: "Biome Atlas — Ancient Sands"
description: "Iris biome atlas entry for terralost/ancient-sands in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`terralost/ancient-sands` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Ancient Sands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-ancient-sands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-ancient-sands.webp) | [![Ancient Sands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-ancient-sands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-ancient-sands.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |
| Underworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dunes` makes dunes with a long gentle back and a steep front. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dunes` (27..90); combined authored contribution `27..90` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `terralost/ancient-sands` | Sandstone | 20 | 160 / 40 | 2 / 2 / 416 | 1 / 1.6 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:desert`; custom identities `terralost_ancient_sands`.
- **Surface:** 3-10 blocks: `minecraft:orange_terracotta`, `minecraft:red_sand`, `minecraft:sandstone`, `minecraft:sand`; 5 blocks: `minecraft:red_sand`; 3-10 blocks at slope >= 4.5: `minecraft:sandstone`; 5 blocks: `minecraft:sand`. Wall palette: none.
- **Ground cover:** `minecraft:cactus`, `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_terralost_ancient_sands_e96a9b24`.
- **Surface:** 3-10 blocks: `minecraft:magma_block`, `minecraft:soul_sand`, `minecraft:smooth_basalt`; 5 blocks: `minecraft:soul_sand`; 3-10 blocks at slope >= 4.5: `minecraft:smooth_basalt`; 5 blocks: `minecraft:soul_sand`. Wall palette: none.
- **Ground cover:** `minecraft:warped_stem`, `minecraft:wither_rose`, `minecraft:nether_wart`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#BBA38F` | `#D8B5A8` | `#66B7BF` | `#2B5F64` | `#B4A46A` | `#988D52` |
| Underworld | `#111A1D` | `#23473A` | `#66969F` | `#274048` | `#616F75` | `#718389` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/terralost/welwitschia`, `procedural/trees/terralost/weathered-logs` |
| Rocks | `procedural/rocks/red-desert/window-arch`; `procedural/rocks/desert/hoodoos` |
| Ground | `procedural/ground/desert-pavement` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome terralost/ancient-sands
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
