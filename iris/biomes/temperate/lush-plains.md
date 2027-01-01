---
title: "Biome Atlas — Lush Plains"
description: "Iris biome atlas entry for temperate/lush-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/lush-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Lush Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-lush-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-lush-plains.webp) | [![Lush Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-lush-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-lush-plains.webp) |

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
| `temperate/lush-plains` | None | 0 | None | None | None | None / None |
| `temperate/lush-plains-red` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/lush-plains-yellow` | None | 0 | None | None | None | None / None |
| `temperate/overflowed` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `temperate/lush-plains` and `temperate/lush-plains-yellow` have no `terrain3D` settings. The height generator alone shapes their ground.
- `temperate/overflowed`: Flooded terrain keeps its height-based floor and water.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:flower_forest`; native-structure derivative `minecraft:flower_forest`; custom identities `temperate_lush_plains`.
- **Surface:** 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:orange_tulip`, `minecraft:white_tulip`, `minecraft:azure_bluet`, `minecraft:blue_orchid`, `minecraft:allium`, `minecraft:cornflower`, `minecraft:oxeye_daisy`, `minecraft:pink_tulip`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_lush_plains_9430edfe`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:warped_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `temperate/lush-plains` | Overworld | `#8BBEE7` | `#BEDCE8` | `#4498B3` | `#144B5B` | `#81B84D` | `#62A33E` |
| `temperate/lush-plains-yellow` | Overworld | `#95C2DC` | `#C6DEE4` | `#4F9CAD` | `#1C4C57` | `#A7B957` | `#B1AD3F` |
| `temperate/lush-plains-red` | Overworld | `#A6BCDF` | `#CBDCE8` | `#5A8DAA` | `#254456` | `#91AA55` | `#818F40` |
| `temperate/overflowed` | Overworld | `#89B2C2` | `#B9CED0` | `#4E7F78` | `#1F3D39` | `#89A763` | `#78914B` |
| `temperate/lush-plains` | Underworld | `#310706` | `#381312` | `#E85C0E` | `#6E1906` | `#824B29` | `#89462A` |
| `temperate/lush-plains-yellow` | Underworld | `#290B08` | `#3A170D` | `#C96822` | `#68190C` | `#854B2D` | `#8A442A` |
| `temperate/lush-plains-red` | Underworld | `#2C0509` | `#39160E` | `#D16215` | `#66180F` | `#753B20` | `#995034` |
| `temperate/overflowed` | Underworld | `#280B09` | `#310D0A` | `#D85624` | `#6D210C` | `#884828` | `#914B2E` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/lush-plains` | Trees | `procedural/trees/temperate/horse-chestnut` |
|  | Undergrowth | `procedural/undergrowth/tropical/melon-patch` |
|  | Rocks | `procedural/rocks/meadow/boulder-nest` |
| `temperate/lush-plains-yellow` | Trees | `procedural/trees/temperate/golden-chain-tree` |
|  | Undergrowth | `procedural/undergrowth/savanna/hay-stooks` |
|  | Rocks | `procedural/rocks/meadow/outcrop` |
| `temperate/lush-plains-red` | Trees | `procedural/trees/temperate/flame-tree` |
|  | Undergrowth | `procedural/undergrowth/temperate/pumpkin-patch` |
|  | Rocks | `procedural/rocks/woodland/bare-rock` |
| `temperate/overflowed` | Trees | `procedural/trees/temperate/pollard-willow` |
|  | Undergrowth | `procedural/undergrowth/swamp/reed-bed`, `procedural/undergrowth/swamp/sallow` |
|  | Rocks | `procedural/rocks/swamp/bog-stones` |

## Children

### Lush Plains Yellow (`temperate/lush-plains-yellow`)

This child-only biome is selected from `temperate/lush-plains`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `6` slots (16.67%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Lush Plains Yellow in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-lush-plains-yellow.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-lush-plains-yellow.webp) | [![Lush Plains Yellow in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-lush-plains-yellow.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-lush-plains-yellow.webp) |

**Shared terrain:** `plain` (7..23); combined authored contribution `7..23` blocks relative to fluid height.

- **Overworld:** `minecraft:flower_forest` identity; surface 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:dandelion`, `minecraft:wildflowers`, `minecraft:sunflower`, `minecraft:short_grass`, `minecraft:tall_dry_grass`, `minecraft:golden_dandelion`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:gravel`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.

### Lush Plains Red (`temperate/lush-plains-red`)

This child-only biome is selected from `temperate/lush-plains`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `6` slots (16.67%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Lush Plains Red in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-lush-plains-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-lush-plains-red.webp) | [![Lush Plains Red in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-lush-plains-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-lush-plains-red.webp) |

**Shared terrain:** `plain` (7..23); combined authored contribution `7..23` blocks relative to fluid height.

- **Overworld:** `minecraft:flower_forest` identity; surface 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:poppy`, `minecraft:red_tulip`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:rose_bush`, `minecraft:red_shrub`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:nether_wart_block`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.

### Overflowed (`temperate/overflowed`)

This child-only biome is selected from `temperate/lush-plains`, not from a region list. Its rarity is `2`.
In that immediate child choice it contributes `2` of `6` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Overflowed in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-overflowed.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-overflowed.webp) | [![Overflowed in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-overflowed.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-overflowed.webp) |

**Shared terrain:** `marsh` (-5..2); combined authored contribution `-5..2` blocks relative to fluid height. `marsh` makes level ground with shallow channels that split and join again.

- **Overworld:** `minecraft:plains` identity; surface 1 block: `minecraft:mud`, `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:blue_orchid`, `minecraft:firefly_bush`, `minecraft:sugar_cane`, `minecraft:lily_pad`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:soul_soil`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`; ground cover `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:soul_fire`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/lush-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
