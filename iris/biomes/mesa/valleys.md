---
title: "Biome Atlas — Mesa Valley"
description: "Iris biome atlas entry for mesa/valleys in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mesa/valleys` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mesa Valley in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-valleys.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mesa-valleys.webp) | [![Mesa Valley in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-valleys.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mesa-valleys.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 2 | 1 | 2 | 11.65% |
| Underworld | `hot` (Hot) | 2 | 1 | 2 | 11.65% |

Each repeated entry contributes another `1 / rarity` weight.

The `hot` region intentionally lists `mesa/valleys` twice. Those two direct occurrences produce the combined raw weight `2` and the `11.65%` conditional land-list share shown above. `mesa/valleys` is also a child option of [`mesa/mesa`](/iris/biomes/mesa/mesa), but child resolution happens after root selection and does not create a third region-list occurrence.

## Shared terrain

`plain` makes broad level shelves joined by gentle ramps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `plain` (8..24); combined authored contribution `8..24` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mesa/valleys` | Sandstone | 20 | 160 / 40 | 2 / 2 / 416 | 1 / 1.6 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:savanna`; native-structure derivative `minecraft:badlands`; custom identities `mesa_valleys`.
- **Surface:** 1 block at slope >= 2: `minecraft:terracotta`; 1 block at slope <= 2: `minecraft:red_sand`, `minecraft:orange_terracotta`, `minecraft:grass_block`; 1 block: `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`; 2 blocks: `minecraft:orange_terracotta`; 1 block: `minecraft:terracotta`; 1 block: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 1 block: `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`. Wall palette: none.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:orange_tulip`, `minecraft:poppy`, `minecraft:wildflowers`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`, `minecraft:cactus`.
- **Added spawns:** `minecraft:horse`, `minecraft:donkey`, `minecraft:zombie_horse`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mesa_valleys_4ba9014b`.
- **Surface:** 1 block at slope >= 2: `minecraft:netherrack`; 1 block at slope <= 2: `minecraft:blackstone`, `minecraft:magma_block`, `minecraft:basalt`; 1 block: `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`, `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`; 2 blocks: `minecraft:magma_block`; 1 block: `minecraft:netherrack`; 1 block: `minecraft:netherrack`, `minecraft:quartz_bricks`; 1 block: `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`. Wall palette: none.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`, `minecraft:basalt`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#D0B9A3` | `#E7D5B7` | `#8A7353` | `#473925` | `#B4AA5D` | `#A39245` |
| Underworld | `#171313` | `#6E5E52` | `#B0521D` | `#522016` | `#554C47` | `#756C68` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/mesa/joshua-tree`, `procedural/trees/mesa/young-joshua-tree` |
| Undergrowth | `procedural/undergrowth/hot/cactus-garden` |
| Rocks | `procedural/rocks/mesa/hoodoos`, `procedural/rocks/mesa/balanced-rock` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mesa/valleys
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
