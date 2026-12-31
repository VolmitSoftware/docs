---
title: "Biome Atlas — Large Mountain"
description: "Iris biome atlas entry for frozen/mountains/large-mountain in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/mountains/large-mountain` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Large Mountain in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-mountains-large-mountain.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-mountains-large-mountain.webp) | [![Large Mountain in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-mountains-large-mountain.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-mountains-large-mountain.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`mountain` makes rough, ridged peaks on top of wide hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `mountain` (26..210); combined authored contribution `26..210` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/mountains/large-mountain` | Glacial | 40 | 176 / 56 | 4 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `frozen/mountains/large-mountain-top` | Glacial | 32 | 144 / 52 | 2 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_taiga`; native-structure derivative `minecraft:snowy_taiga`; custom identities `frozen_mountains_large_mountain`.
- **Surface:** 0-2 blocks at slope <= 3.5: `minecraft:snow_block`; 1 block at slope <= 3.5: `minecraft:grass_block`; 7-18 blocks at slope <= 3.5: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:stone_button`, `minecraft:icicle`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_frozen_mountains_large_mountain_a4760c1e`.
- **Surface:** 0-2 blocks at slope <= 3.5: `minecraft:blackstone`; 1 block at slope <= 3.5: `minecraft:basalt`; 7-18 blocks at slope <= 3.5: `minecraft:blackstone`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:bone_block`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `frozen/mountains/large-mountain` | Overworld | `#A2BDE1` | `#C9D9EB` | `#6A98BD` | `#304D65` | `#C1D3E8` | `#9AB5CD` |
| `frozen/mountains/large-mountain-top` | Overworld | `#B3C5E5` | `#D7E2F2` | `#78A5C3` | `#385568` | `#D1DFF2` | `#B1C7DE` |
| `frozen/mountains/large-mountain` | Underworld | `#161212` | `#4D627D` | `#B1390E` | `#56211A` | `#655953` | `#625855` |
| `frozen/mountains/large-mountain-top` | Underworld | `#171414` | `#51667C` | `#B74C29` | `#5D221A` | `#5C4E4B` | `#756B65` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `frozen/mountains/large-mountain` | Trees | `procedural/trees/frozen/flag-spruce`, `procedural/trees/frozen/krummholz` |
|  | Rocks | `procedural/rocks/frost/erratic` |
|  | Ground | `procedural/ground/scree` |
| `frozen/mountains/large-mountain-top` | Trees | `procedural/trees/frozen/flag-spruce`, `procedural/trees/frozen/krummholz` |
|  | Rocks | `procedural/rocks/frost/crag`, `procedural/rocks/frost/outcrop` |

## Children

### Large Mountain Top (`frozen/mountains/large-mountain-top`)

This child-only biome is selected from `frozen/mountains/large-mountain`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Large Mountain Top in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-mountains-large-mountain-top.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-mountains-large-mountain-top.webp) | [![Large Mountain Top in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-mountains-large-mountain-top.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-mountains-large-mountain-top.webp) |

**Shared terrain:** `alpine` (26..320); combined authored contribution `26..320` blocks relative to fluid height. `alpine` makes rough, ridged peaks above nearly flat valley floors.

- **Overworld:** `minecraft:snowy_taiga` identity; surface 0-2 blocks at slope <= 3.5: `minecraft:snow_block`; 1 block at slope <= 3.5: `minecraft:grass_block`; 7-18 blocks at slope <= 3.5: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:snow`, `minecraft:stone_button`, `minecraft:ice_crystal`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 0-2 blocks at slope <= 3.5: `minecraft:blackstone`; 1 block at slope <= 3.5: `minecraft:basalt`; 7-18 blocks at slope <= 3.5: `minecraft:blackstone`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`; ground cover `minecraft:polished_blackstone_button`, `minecraft:bone_block`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/mountains/large-mountain
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
