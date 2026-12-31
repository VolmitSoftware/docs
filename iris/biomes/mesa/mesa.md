---
title: "Biome Atlas — Mesa"
description: "Iris biome atlas entry for mesa/mesa in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mesa/mesa` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mesa in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-mesa.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-mesa.webp) | [![Mesa in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-mesa.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-mesa.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 2 | 0.5 | 2.91% |
| Underworld | `hot` (Hot) | 1 | 2 | 0.5 | 2.91% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`mesa` makes flat steps with steep risers. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `mesa` (16..190); combined authored contribution `16..190` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mesa/mesa` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/blue` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/green` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/red` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/yellow` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:badlands`; native-structure derivative `minecraft:badlands`; custom identities `mesa_mesa`; underground scatter `minecraft:badlands`, `minecraft:eroded_badlands`.
- **Surface:** 2-3 blocks: `minecraft:clay`, `minecraft:diorite`, `minecraft:andesite`, `minecraft:stone`, `minecraft:orange_terracotta`, `minecraft:terracotta`, and 1 more; 2-3 blocks: `minecraft:light_gray_terracotta`; 2-3 blocks: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:orange_terracotta`; 3-4 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 1 block: `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`. Wall palette: none.
- **Ground cover:** `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mesa_mesa_d10b8dba`.
- **Surface:** 2-3 blocks: `minecraft:blackstone`, `minecraft:quartz_bricks`, `minecraft:basalt`, `minecraft:magma_block`, `minecraft:netherrack`; 2-3 blocks: `minecraft:quartz_bricks`; 2-3 blocks: `minecraft:netherrack`, `minecraft:quartz_bricks`; 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:magma_block`; 3-4 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:netherrack`, `minecraft:quartz_bricks`; 1 block: `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`. Wall palette: none.
- **Ground cover:** `minecraft:fire`, `minecraft:crimson_roots`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mesa/mesa` | Overworld | `#D1B3A5` | `#E7CBB4` | `#92735E` | `#4B392C` | `#B49C5F` | `#A3844A` |
| `mesa/red` | Overworld | `#D9AEAE` | `#F3C4BC` | `#A56763` | `#56312F` | `#B79562` | `#A87D4B` |
| `mesa/blue` | Overworld | `#ACAED1` | `#CEC1DC` | `#5D719B` | `#2C3851` | `#8BA17A` | `#6D8A68` |
| `mesa/green` | Overworld | `#BCC1A4` | `#D0D9B8` | `#6E825C` | `#35422B` | `#9EA962` | `#81924E` |
| `mesa/yellow` | Overworld | `#D4C2A4` | `#EBDEB5` | `#9C8657` | `#514326` | `#BAAC63` | `#A8944D` |
| `mesa/mesa` | Underworld | `#171313` | `#705B55` | `#AF531D` | `#4A1A14` | `#645653` | `#655D58` |
| `mesa/red` | Underworld | `#181414` | `#7B5558` | `#C55A23` | `#5D2819` | `#625651` | `#69605B` |
| `mesa/blue` | Underworld | `#181414` | `#545C7A` | `#A6451A` | `#5D1E15` | `#554C48` | `#746A67` |
| `mesa/green` | Underworld | `#191515` | `#5C6555` | `#B5531E` | `#4C1D15` | `#5D514D` | `#726A65` |
| `mesa/yellow` | Underworld | `#161313` | `#70614E` | `#B43F1A` | `#4F2113` | `#5F544F` | `#665B58` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mesa/mesa` | Undergrowth | `procedural/undergrowth/hot/tumbleweed` |
|  | Rocks | `procedural/rocks/mesa/hoodoos`, `procedural/rocks/mesa/window-arch` |
|  | Ground | `procedural/ground/cracked-clay` |
| `mesa/red` | Rocks | `procedural/rocks/mesa/red-fin`, `procedural/rocks/mesa/red-hoodoos`, `procedural/rocks/mesa/red-balanced-rock` |
| `mesa/blue` | Rocks | `procedural/rocks/mesa/blue-hoodoos`, `procedural/rocks/mesa/blue-fin`, `procedural/rocks/mesa/blue-balanced-rock` |
| `mesa/green` | Rocks | `procedural/rocks/mesa/green-balanced-rock`, `procedural/rocks/mesa/green-hoodoos`, `procedural/rocks/mesa/green-fin` |
| `mesa/yellow` | Rocks | `procedural/rocks/mesa/yellow-balanced-rock`, `procedural/rocks/mesa/yellow-fin`, `procedural/rocks/mesa/yellow-hoodoos` |

## Children

The child list intentionally repeats several keys. Child occurrences use the child-slot calculation independently of the direct region-list weighting above:

| Child choice | Child-list occurrences | Combined slots | Immediate child-choice share | Reachability |
|---|---:|---:|---:|---|
| Parent `mesa/mesa` | 1 implicit parent option | 1 | 5.26% | Current root |
| `mesa/valleys` | 1 | 2 | 10.53% | Also a direct land root |
| `mesa/dark` | 2 | 4 | 21.05% | Also a direct land root |
| `mesa/red` | 2 | 4 | 21.05% | Child-only |
| `mesa/blue` | 2 | 4 | 21.05% | Child-only |
| `mesa/green` | 1 | 2 | 10.53% | Child-only |
| `mesa/yellow` | 1 | 2 | 10.53% | Child-only |

The 19 slots describe only the immediate child choice after `mesa/mesa` has already won the `hot` region land pick. Repeated child keys increase their share inside this parent; they do not increase `mesa/mesa` own direct region weight or create unbounded recursion.

Children that are also direct land roots have their own atlas pages: [`mesa/dark`](/iris/biomes/mesa/dark), [`mesa/valleys`](/iris/biomes/mesa/valleys).

### Mesa Red (`mesa/red`)

This child-only biome is selected from `mesa/mesa`, not from a region list. Its rarity is `1`.
Its two repeated child-list occurrences contribute `4` of `19` slots (21.05%) in the immediate choice; later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Red in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-red.webp) | [![Mesa Red in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-red.webp) |

**Shared terrain:** `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 blocks: `minecraft:pink_terracotta`; 2-3 blocks: `minecraft:red_terracotta`; 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:light_gray_terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:stone_button`, `minecraft:resin_clump`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 blocks: `minecraft:crimson_nylium`; 2-3 blocks: `minecraft:nether_bricks`; 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:quartz_bricks`; 2-3 blocks: `minecraft:soul_soil`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:polished_blackstone_button`, `minecraft:nether_wart_block`.

### Mesa Blue (`mesa/blue`)

This child-only biome is selected from `mesa/mesa`, not from a region list. Its rarity is `1`.
Its two repeated child-list occurrences contribute `4` of `19` slots (21.05%) in the immediate choice; later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Blue in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-blue.webp) | [![Mesa Blue in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-blue.webp) |

**Shared terrain:** `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 blocks: `minecraft:cyan_terracotta`; 2-3 blocks: `minecraft:blue_terracotta`; 2-3 blocks: `minecraft:light_blue_terracotta`; 2-3 blocks: `minecraft:magenta_terracotta`; ground cover `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:small_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:stone_button`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 blocks: `minecraft:warped_nylium`; 2-3 blocks: `minecraft:warped_wart_block`; 2-3 blocks: `minecraft:warped_wart_block`; 2-3 blocks: `minecraft:nether_wart_block`; ground cover `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:twisting_vines`, `minecraft:polished_blackstone_button`.

### Mesa Green (`mesa/green`)

This child-only biome is selected from `mesa/mesa`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `2` of `19` slots (10.53%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Green in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-green.webp) | [![Mesa Green in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-green.webp) |

**Shared terrain:** `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 blocks: `minecraft:lime_terracotta`; 2-3 blocks: `minecraft:green_terracotta`; 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:cactus`, `minecraft:stone_button`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 blocks: `minecraft:warped_nylium`; 2-3 blocks: `minecraft:warped_nylium`; 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:soul_soil`; ground cover `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:warped_stem`, `minecraft:polished_blackstone_button`.

### Mesa Yellow (`mesa/yellow`)

This child-only biome is selected from `mesa/mesa`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `2` of `19` slots (10.53%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Yellow in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-yellow.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-yellow.webp) | [![Mesa Yellow in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-yellow.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-yellow.webp) |

**Shared terrain:** `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:white_terracotta`; 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:red_terracotta`; 4 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:yellow_terracotta`; 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:dead_bush`, `minecraft:stone_button`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:quartz_block`; 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:nether_bricks`; 4 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:glowstone`; 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:soul_soil`; ground cover `minecraft:fire`, `minecraft:bone_block`, `minecraft:polished_blackstone_button`.

Direct-root children continue on their own pages: [`mesa/dark`](/iris/biomes/mesa/dark).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mesa/mesa
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
