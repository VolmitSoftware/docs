---
title: "Biome Atlas — Mesa Valley"
description: "Iris biome atlas entry for hot/small-valley in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`hot/small-valley` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mesa Valley in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-small-valley.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-small-valley.webp) | [![Mesa Valley in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-small-valley.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-small-valley.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`badlands` makes a level top cut by winding ravines. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `badlands` (10..74); combined authored contribution `10..74` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `hot/small-valley` | Sandstone | 20 | 160 / 40 | 2 / 2 / 416 | 1 / 1.6 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:savanna`; native-structure derivative `minecraft:badlands`; custom identities `hot_small_valley`.
- **Surface:** 1 block at slope >= 2: `minecraft:terracotta`; 1 block at slope <= 2: `minecraft:red_sand`, `minecraft:orange_terracotta`, `minecraft:grass_block`; 1 block: `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`; 2 blocks: `minecraft:orange_terracotta`; 1 block: `minecraft:terracotta`; 1 block: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 1 block: `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`. Wall palette: none.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:dandelion`, `minecraft:oxeye_daisy`, `minecraft:bush`, `minecraft:flowering_azalea`.
- **Added spawns:** `minecraft:horse`, `minecraft:donkey`, `minecraft:zombie_horse`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_hot_small_valley_8b2f903a`.
- **Surface:** 1 block at slope >= 2: `minecraft:netherrack`; 1 block at slope <= 2: `minecraft:netherrack`, `minecraft:magma_block`; 1 block: `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`, `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`; 2 blocks: `minecraft:magma_block`; 1 block: `minecraft:netherrack`; 1 block: `minecraft:netherrack`, `minecraft:quartz_bricks`; 1 block: `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`. Wall palette: none.
- **Ground cover:** `minecraft:fire`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_wart_block`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#97BFC9` | `#E6CCB1` | `#508D84` | `#224843` | `#B3AF61` | `#919949` |
| Underworld | `#2A0D0A` | `#300C0C` | `#E57720` | `#711601` | `#80381F` | `#813F2E` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/hot/dragon-tree`, `procedural/trees/hot/young-dragon-tree` |
| Undergrowth | `procedural/undergrowth/hot/agave` |
| Rocks | `procedural/rocks/mesa/window-arch`, `procedural/rocks/mesa/balanced-rock` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome hot/small-valley
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
