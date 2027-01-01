---
title: "Biome Atlas — Frozen Pine Plains"
description: "Iris biome atlas entry for frozen/pine-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/pine-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Frozen Pine Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-pine-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-pine-plains.webp) | [![Frozen Pine Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-pine-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-pine-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (24..46); combined authored contribution `24..46` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/pine-plains` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `frozen/pine-hills` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_taiga`; native-structure derivative `minecraft:snowy_taiga`; custom identities `frozen_pine_plains`.
- **Surface:** 0-1 blocks: `minecraft:snow_block`; 1 block: `minecraft:grass_block`; 4-7 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:cornflower`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_pine_plains_9363a804`.
- **Surface:** 0-1 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`; 4-7 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `frozen/pine-plains` | Overworld | `#ACCDE1` | `#D6E8F1` | `#5B9CBA` | `#255063` | `#C7E0EA` | `#A1C5CE` |
| `frozen/pine-hills` | Overworld | `#A8C9E2` | `#D2E4F0` | `#5291B5` | `#204A61` | `#BED9E7` | `#98BFCC` |
| `frozen/pine-plains` | Underworld | `#11181D` | `#275256` | `#588087` | `#243D44` | `#607174` | `#63797B` |
| `frozen/pine-hills` | Underworld | `#10181A` | `#234C55` | `#65919D` | `#27474A` | `#627579` | `#7F9397` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `frozen/pine-plains` | Trees | `procedural/trees/frozen/plate-pine` |
|  | Rocks | `procedural/rocks/frost/erratic` |
|  | Ground | `procedural/ground/stone-rings` |
| `frozen/pine-hills` | Trees | `procedural/trees/frozen/lodgepole-pine`, `procedural/trees/frozen/leaning-lodgepole-pine`, `procedural/trees/frozen/fallen-lodgepoles` |
|  | Rocks | `procedural/rocks/frost/boulder-nest`, `procedural/rocks/frost/crag` |

## Children

### Frozen Pine Hills (`frozen/pine-hills`)

This child-only biome is selected from `frozen/pine-plains`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Frozen Pine Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-pine-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-pine-hills.webp) | [![Frozen Pine Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-pine-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-pine-hills.webp) |

**Shared terrain:** `steppe` (24..46), `drumlins` (0..50); combined authored contribution `24..96` blocks relative to fluid height. `drumlins` makes low, stretched hills that all point the same way.

- **Overworld:** `minecraft:snowy_taiga` identity; surface 0-1 blocks: `minecraft:snow_block`; 1 block: `minecraft:grass_block`; 6-28 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:snow`, `minecraft:fern`, `minecraft:spruce_button`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 0-1 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`; 6-28 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`, `minecraft:bone_block`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/pine-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
