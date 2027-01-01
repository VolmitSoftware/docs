---
title: "Biome Atlas — Frozen Hills"
description: "Iris biome atlas entry for frozen/hills in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/hills` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Frozen Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-hills.webp) | [![Frozen Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-hills.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. `drumlins` adds low, stretched hills that all point the same way. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (24..46), `drumlins` (0..56); combined authored contribution `24..102` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/hills` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |
| `frozen/hills-extended` | Glacial | 24 | 160 / 44 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_taiga`; native-structure derivative `minecraft:snowy_taiga`; custom identities `frozen_hills`.
- **Surface:** 0-2 blocks at slope <= 3.5: `minecraft:snow_block`; 1 block at slope <= 3.5: `minecraft:grass_block`; 7-18 blocks at slope <= 3.5: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:dead_bush`, `minecraft:sweet_berry_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_hills_6d48a2f1`.
- **Surface:** 0-2 blocks at slope <= 3.5: `minecraft:soul_soil`; 1 block at slope <= 3.5: `minecraft:soul_soil`; 7-18 blocks at slope <= 3.5: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `frozen/hills` | Overworld | `#AAC4E1` | `#D1E0EE` | `#5A8EBD` | `#264866` | `#C9D9EF` | `#ACC4D9` |
| `frozen/hills-extended` | Overworld | `#B2C8E5` | `#D7E4F1` | `#5D94BD` | `#274C66` | `#CFE0F4` | `#B2CBDE` |
| `frozen/hills` | Underworld | `#10171A` | `#254657` | `#517781` | `#2C4549` | `#617376` | `#75898D` |
| `frozen/hills-extended` | Underworld | `#10181B` | `#2A4E5D` | `#5B8893` | `#2C484B` | `#6D7F84` | `#6C8384` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `frozen/hills` | Trees | `procedural/trees/frozen/bowed-birch` |
|  | Undergrowth | `procedural/undergrowth/frozen/rime-brush` |
|  | Rocks | `procedural/rocks/frost/erratic` |
| `frozen/hills-extended` | Trees | `procedural/trees/frozen/bowed-birch` |
|  | Rocks | `procedural/rocks/frost/crag`, `procedural/rocks/frost/outcrop` |
|  | Ground | `procedural/ground/scree` |

## Children

Children that are also direct land roots have their own atlas pages: [`frozen/vander`](/iris/biomes/frozen/vander).

### Frozen Hills (`frozen/hills-extended`)

This child-only biome is selected from `frozen/hills`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `4` of `9` slots (44.44%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Frozen Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-hills-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-hills-extended.webp) | [![Frozen Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-hills-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-hills-extended.webp) |

**Shared terrain:** `steppe` (24..46), `old-hills` (0..104); combined authored contribution `24..150` blocks relative to fluid height. `old-hills` makes wide, smooth hills.

- **Overworld:** `minecraft:snowy_taiga` identity; surface 0-2 blocks at slope <= 3.5: `minecraft:snow_block`; 1 block at slope <= 3.5: `minecraft:grass_block`; 7-18 blocks at slope <= 3.5: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:ice_crystal`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 0-2 blocks at slope <= 3.5: `minecraft:soul_soil`; 1 block at slope <= 3.5: `minecraft:soul_soil`; 7-18 blocks at slope <= 3.5: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:warped_roots`, `minecraft:bone_block`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/hills
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
