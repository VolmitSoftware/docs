---
title: "Biome Atlas — Mesa Plateau High"
description: "Iris biome atlas entry for mesa/plateau-high in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mesa/plateau-high` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mesa Plateau High in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-plateau-high.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-plateau-high.webp) | [![Mesa Plateau High in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-plateau-high.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-plateau-high.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 3 | 0.3333 | 1.94% |
| Underworld | `hot` (Hot) | 1 | 3 | 0.3333 | 1.94% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`badlands` makes a level top cut by winding ravines. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `badlands` (12..108); combined authored contribution `12..108` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mesa/plateau-high` | Mesa | 40 | 176 / 48 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/plateau-dirt-high` | Mesa | 36 | 176 / 52 | 3 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:badlands`; native-structure derivative `minecraft:badlands`; custom identities `mesa_plateau_high`; underground scatter `minecraft:badlands`, `minecraft:eroded_badlands`.
- **Surface:** 5 blocks: `minecraft:red_terracotta`, `minecraft:terracotta`; 3-8 blocks: `minecraft:terracotta`; 2-8 blocks: `minecraft:orange_terracotta`; 1-8 blocks: `minecraft:white_terracotta`; 4-8 blocks: `minecraft:terracotta`; 3-8 blocks: `minecraft:yellow_terracotta`; 3-8 blocks: `minecraft:brown_terracotta`. Wall palette: none.
- **Ground cover:** `minecraft:short_dry_grass`, `minecraft:dead_bush`, `minecraft:stone_button`, `minecraft:pointed_dripstone`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mesa_plateau_high_112cc4be`.
- **Surface:** 5 blocks: `minecraft:nether_bricks`, `minecraft:netherrack`; 3-8 blocks: `minecraft:netherrack`; 2-8 blocks: `minecraft:magma_block`; 1-8 blocks: `minecraft:quartz_block`; 4-8 blocks: `minecraft:netherrack`; 3-8 blocks: `minecraft:glowstone`; 3-8 blocks: `minecraft:soul_soil`. Wall palette: none.
- **Ground cover:** `minecraft:fire`, `minecraft:polished_blackstone_button`, `minecraft:basalt`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mesa/plateau-high` | Overworld | `#D4B1AC` | `#EFC7B8` | `#986F64` | `#4F362F` | `#B99964` | `#A9814D` |
| `mesa/plateau-dirt-high` | Overworld | `#D1B8A9` | `#EAD3BC` | `#927763` | `#4B3B2E` | `#B8A461` | `#A68C4B` |
| `mesa/plateau-high` | Underworld | `#171313` | `#735959` | `#AE4C15` | `#571D14` | `#524742` | `#655B58` |
| `mesa/plateau-dirt-high` | Underworld | `#1A1515` | `#6F5D58` | `#CF4D13` | `#5D2C1C` | `#554A47` | `#675E5A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mesa/plateau-high` | Rocks | `procedural/rocks/mesa/window-arch`, `procedural/rocks/mesa/hoodoos` |
| `mesa/plateau-dirt-high` | Trees | `procedural/trees/mesa/boojum-tree` |
|  | Undergrowth | `procedural/undergrowth/hot/agave`, `procedural/undergrowth/hot/tumbleweed` |
|  | Rocks | `procedural/rocks/mesa/balanced-rock` |

## Children

### Mesa Plateau Dirt high (`mesa/plateau-dirt-high`)

This child-only biome is selected from `mesa/plateau-high`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `3` of `4` slots (75.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Plateau Dirt high in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-plateau-dirt-high.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-plateau-dirt-high.webp) | [![Mesa Plateau Dirt high in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-plateau-dirt-high.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-plateau-dirt-high.webp) |

**Shared terrain:** `badlands` (12..112); combined authored contribution `12..112` blocks relative to fluid height.

- **Overworld:** `minecraft:badlands` identity; surface 5 blocks: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:dirt`; 3-8 blocks: `minecraft:terracotta`; 2-8 blocks: `minecraft:orange_terracotta`; 1-8 blocks: `minecraft:white_terracotta`; 4-8 blocks: `minecraft:terracotta`; 3-8 blocks: `minecraft:yellow_terracotta`; 3-8 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:wildflowers`, `minecraft:dead_bush`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 5 blocks: `minecraft:basalt`, `minecraft:blackstone`; 3-8 blocks: `minecraft:netherrack`; 2-8 blocks: `minecraft:magma_block`; 1-8 blocks: `minecraft:quartz_block`; 4-8 blocks: `minecraft:netherrack`; 3-8 blocks: `minecraft:glowstone`; 3-8 blocks: `minecraft:soul_soil`; ground cover `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:basalt`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mesa/plateau-high
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
