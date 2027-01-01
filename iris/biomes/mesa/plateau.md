---
title: "Biome Atlas — Mesa Plateau"
description: "Iris biome atlas entry for mesa/plateau in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mesa/plateau` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mesa Plateau in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-plateau.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-plateau.webp) | [![Mesa Plateau in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-plateau.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-plateau.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`badlands` makes a level top cut by winding ravines. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `badlands` (12..90); combined authored contribution `12..90` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mesa/plateau` | Mesa | 32 | 192 / 52 | 2 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/plateau-dirt` | Mesa | 28 | 192 / 48 | 2 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:badlands`; native-structure derivative `minecraft:badlands`; custom identities `mesa_plateau`; underground scatter `minecraft:badlands`, `minecraft:eroded_badlands`.
- **Surface:** 5 blocks at slope <= 3: `minecraft:red_terracotta`, `minecraft:terracotta`; 3-10 blocks at slope >= 3: `minecraft:terracotta`; 2-10 blocks at slope >= 3: `minecraft:orange_terracotta`; 1-10 blocks at slope >= 3: `minecraft:white_terracotta`; 4-10 blocks at slope >= 3: `minecraft:terracotta`; 3-10 blocks at slope >= 3: `minecraft:yellow_terracotta`; 1-10 blocks at slope >= 3: `minecraft:orange_terracotta`; 5-10 blocks at slope >= 3: `minecraft:terracotta`; 3-10 blocks at slope >= 3: `minecraft:brown_terracotta`; 2-10 blocks at slope >= 3: `minecraft:terracotta`; 3-10 blocks at slope >= 3: `minecraft:red_terracotta`; 3-10 blocks at slope >= 3: `minecraft:terracotta`. Wall palette: none.
- **Ground cover:** `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`, `minecraft:cactus`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mesa_plateau_3e90d30f`.
- **Surface:** 5 blocks at slope <= 3: `minecraft:nether_bricks`, `minecraft:netherrack`; 3-10 blocks at slope >= 3: `minecraft:netherrack`; 2-10 blocks at slope >= 3: `minecraft:magma_block`; 1-10 blocks at slope >= 3: `minecraft:quartz_block`; 4-10 blocks at slope >= 3: `minecraft:netherrack`; 3-10 blocks at slope >= 3: `minecraft:glowstone`; 1-10 blocks at slope >= 3: `minecraft:magma_block`; 5-10 blocks at slope >= 3: `minecraft:netherrack`; 3-10 blocks at slope >= 3: `minecraft:soul_soil`; 2-10 blocks at slope >= 3: `minecraft:netherrack`; 3-10 blocks at slope >= 3: `minecraft:nether_bricks`; 3-10 blocks at slope >= 3: `minecraft:netherrack`. Wall palette: none.
- **Ground cover:** `minecraft:fire`, `minecraft:crimson_fungus`, `minecraft:crimson_stem`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mesa/plateau` | Overworld | `#D2AEA4` | `#ECC4AE` | `#936958` | `#4C3328` | `#B5975C` | `#A57F44` |
| `mesa/plateau-dirt` | Overworld | `#CFB5A2` | `#E7D0B5` | `#8C7258` | `#483828` | `#B1A25A` | `#A08B43` |
| `mesa/plateau` | Underworld | `#161212` | `#735854` | `#A75318` | `#5C1C10` | `#584A47` | `#6D635F` |
| `mesa/plateau-dirt` | Underworld | `#151112` | `#6E5C54` | `#C24711` | `#511B10` | `#60524D` | `#6D6661` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mesa/plateau` | Undergrowth | `procedural/undergrowth/hot/agave` |
|  | Rocks | `procedural/rocks/mesa/mesa-fin`, `procedural/rocks/mesa/balanced-rock` |
| `mesa/plateau-dirt` | Trees | `procedural/trees/mesa/boojum-tree`, `procedural/trees/mesa/elephant-tree` |
|  | Undergrowth | `procedural/undergrowth/hot/cactus-garden` |
|  | Rocks | `procedural/rocks/mesa/hoodoos` |
|  | Ground | `procedural/ground/cracked-clay` |

## Children

### Mesa Plateau Dirt (`mesa/plateau-dirt`)

This child-only biome is selected from `mesa/plateau`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Plateau Dirt in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-plateau-dirt.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-plateau-dirt.webp) | [![Mesa Plateau Dirt in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-plateau-dirt.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-plateau-dirt.webp) |

**Shared terrain:** `badlands` (12..90); combined authored contribution `12..90` blocks relative to fluid height.

- **Overworld:** `minecraft:badlands` identity; surface 5 blocks: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:dirt`; 3-8 blocks: `minecraft:terracotta`; 2-8 blocks: `minecraft:orange_terracotta`; 1-8 blocks: `minecraft:white_terracotta`; 4-8 blocks: `minecraft:terracotta`; 3-8 blocks: `minecraft:yellow_terracotta`; 3-8 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dead_bush`, `minecraft:bush`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 5 blocks: `minecraft:basalt`, `minecraft:blackstone`; 3-8 blocks: `minecraft:netherrack`; 2-8 blocks: `minecraft:magma_block`; 1-8 blocks: `minecraft:quartz_block`; 4-8 blocks: `minecraft:netherrack`; 3-8 blocks: `minecraft:glowstone`; 3-8 blocks: `minecraft:soul_soil`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:basalt`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mesa/plateau
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
