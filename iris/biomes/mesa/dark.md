---
title: "Biome Atlas — Mesa Dark"
description: "Iris biome atlas entry for mesa/dark in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mesa/dark` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mesa Dark in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-dark.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-dark.webp) | [![Mesa Dark in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-dark.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-dark.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

This biome also appears twice in [`mesa/mesa`](/iris/biomes/mesa/mesa) child list, where the repeated entries contribute `4` of `19` immediate child slots (21.05%). That child share is evaluated only after `mesa/mesa` wins root selection; it is separate from `mesa/dark` own direct `hot` region-list occurrence and conditional share above.

## Shared terrain

`mesa` makes flat steps with steep risers. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mesa/dark` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/blue` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/cliffs` | Mesa | 42 | 160 / 44 | 5 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/green` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mesa/red` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_savanna`; native-structure derivative `minecraft:eroded_badlands`; custom identities `mesa_dark`.
- **Surface:** 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; 2-3 blocks: `minecraft:gray_terracotta`; 2-3 blocks: `minecraft:black_terracotta`; 2-3 blocks: `minecraft:gray_terracotta`; 2-3 blocks: `minecraft:brown_terracotta`. Wall palette: `minecraft:brown_terracotta`, `minecraft:gray_terracotta`, `minecraft:black_terracotta`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:dead_bush`, `minecraft:basalt`.
- **Added spawns:** `minecraft:horse`, `minecraft:donkey`, `minecraft:zombie_horse`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mesa_dark_fb4fe10e`.
- **Surface:** 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:soul_soil`; 2-3 blocks: `minecraft:polished_blackstone`; 2-3 blocks: `minecraft:blackstone`; 2-3 blocks: `minecraft:polished_blackstone`; 2-3 blocks: `minecraft:soul_soil`. Wall palette: `minecraft:soul_soil`, `minecraft:polished_blackstone`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:fire`, `minecraft:basalt`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mesa/dark` | Overworld | `#B69592` | `#CFA79B` | `#6F4F49` | `#382421` | `#987B4F` | `#85653D` |
| `mesa/cliffs` | Overworld | `#C9A8A2` | `#E4BEAD` | `#8C685C` | `#48322B` | `#AE905F` | `#9C7947` |
| `mesa/red` | Overworld | `#D9AEAE` | `#F3C4BC` | `#A56763` | `#56312F` | `#B79562` | `#A87D4B` |
| `mesa/green` | Overworld | `#BCC1A4` | `#D0D9B8` | `#6E825C` | `#35422B` | `#9EA962` | `#81924E` |
| `mesa/blue` | Overworld | `#ACAED1` | `#CEC1DC` | `#5D719B` | `#2C3851` | `#8BA17A` | `#6D8A68` |
| `mesa/dark` | Underworld | `#161312` | `#675153` | `#BE3811` | `#522218` | `#655953` | `#605855` |
| `mesa/cliffs` | Underworld | `#1A1515` | `#6F5756` | `#B44224` | `#561F11` | `#5A4E4B` | `#6F6661` |
| `mesa/red` | Underworld | `#181414` | `#7B5558` | `#C55A23` | `#5D2819` | `#625651` | `#69605B` |
| `mesa/green` | Underworld | `#191515` | `#5C6555` | `#B5531E` | `#4C1D15` | `#5D514D` | `#726A65` |
| `mesa/blue` | Underworld | `#181414` | `#545C7A` | `#A6451A` | `#5D1E15` | `#554C48` | `#746A67` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mesa/dark` | Rocks | `procedural/rocks/mesa/dark-hoodoos`, `procedural/rocks/mesa/dark-balanced-rock` |
| `mesa/cliffs` | Rocks | `procedural/rocks/mesa/dark-fin`, `procedural/rocks/mesa/dark-balanced-rock` |
| `mesa/red` | Rocks | `procedural/rocks/mesa/red-fin`, `procedural/rocks/mesa/red-hoodoos`, `procedural/rocks/mesa/red-balanced-rock` |
| `mesa/green` | Rocks | `procedural/rocks/mesa/green-balanced-rock`, `procedural/rocks/mesa/green-hoodoos`, `procedural/rocks/mesa/green-fin` |
| `mesa/blue` | Rocks | `procedural/rocks/mesa/blue-hoodoos`, `procedural/rocks/mesa/blue-fin`, `procedural/rocks/mesa/blue-balanced-rock` |

## Children

### Mesa Cliffs (`mesa/cliffs`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-cliffs.webp) | [![Mesa Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-cliffs.webp) |

**Shared terrain:** `ledges` (16..150); combined authored contribution `16..150` blocks relative to fluid height. `ledges` makes stacked level slabs with sudden drops.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 4-2 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; 2-3 blocks: `minecraft:gray_terracotta`; 2-3 blocks: `minecraft:black_terracotta`; 2-3 blocks: `minecraft:gray_terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:stone_button`, `minecraft:pointed_dripstone`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 4-2 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:soul_soil`; 2-3 blocks: `minecraft:polished_blackstone`; 2-3 blocks: `minecraft:blackstone`; 2-3 blocks: `minecraft:polished_blackstone`; 2-3 blocks: `minecraft:soul_soil`; ground cover `minecraft:fire`, `minecraft:polished_blackstone_button`, `minecraft:basalt`.

### Mesa Red (`mesa/red`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Red in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-red.webp) | [![Mesa Red in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-red.webp) |

**Shared terrain:** `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 blocks: `minecraft:pink_terracotta`; 2-3 blocks: `minecraft:red_terracotta`; 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:light_gray_terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:stone_button`, `minecraft:resin_clump`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 blocks: `minecraft:crimson_nylium`; 2-3 blocks: `minecraft:nether_bricks`; 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:quartz_bricks`; 2-3 blocks: `minecraft:soul_soil`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:polished_blackstone_button`, `minecraft:nether_wart_block`.

### Mesa Green (`mesa/green`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Green in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-green.webp) | [![Mesa Green in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-green.webp) |

**Shared terrain:** `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 blocks: `minecraft:lime_terracotta`; 2-3 blocks: `minecraft:green_terracotta`; 2-3 blocks: `minecraft:terracotta`; 2-3 blocks: `minecraft:brown_terracotta`; ground cover `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:cactus`, `minecraft:stone_button`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 blocks: `minecraft:warped_nylium`; 2-3 blocks: `minecraft:warped_nylium`; 2-3 blocks: `minecraft:netherrack`; 2-3 blocks: `minecraft:soul_soil`; ground cover `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:warped_stem`, `minecraft:polished_blackstone_button`.

### Mesa Blue (`mesa/blue`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mesa Blue in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mesa-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-blue.webp) | [![Mesa Blue in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mesa-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-blue.webp) |

**Shared terrain:** `mesa` (16..160); combined authored contribution `16..160` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 blocks: `minecraft:cyan_terracotta`; 2-3 blocks: `minecraft:blue_terracotta`; 2-3 blocks: `minecraft:light_blue_terracotta`; 2-3 blocks: `minecraft:magenta_terracotta`; ground cover `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:small_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:stone_button`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 blocks: `minecraft:warped_nylium`; 2-3 blocks: `minecraft:warped_wart_block`; 2-3 blocks: `minecraft:warped_wart_block`; 2-3 blocks: `minecraft:nether_wart_block`; ground cover `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:twisting_vines`, `minecraft:polished_blackstone_button`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mesa/dark
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
