---
title: "Sandstone Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/mixed-sandstone"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/mixed-sandstone` is a child of [Sandstone](/iris/biomes/carving/sandstone) in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

The `shapes/sand/braided-beds` shape has 40 × 17 block chambers. Its columns are roughly 20–32 blocks apart and 6–10 blocks thick at the waist. The columns run continuously from floor to ceiling.

| Overworld | Underworld |
|---|---|
| [![Sandstone Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mixed-sandstone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mixed-sandstone.webp) | [![Sandstone Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mixed-sandstone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mixed-sandstone.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `mixed-sandstone` | `noise/shared/sand/veined-caverns` | `shapes/sand/braided-beds` |
| `mixed-sandstone-child` | `noise/biomes/carving/mixed-sandstone-child` | `shapes/sand/cross-beds` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/sand/braided-beds` | 6–8 × 4 | 40 × 17 | Continuous, spacing 20–32 |
| `shapes/sand/cross-beds` | 4 × 4–6 | 28 × 16 | — |

On Bukkit, use `/iris goto cave shapes/sand/braided-beds` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role

`carving/sandstone` selects `carving/mixed-sandstone` through its `children` in both packs, so it appears wherever that root does. In Underworld the Hot region also lists it with a weight of 450 of 2750. See [cave weights](/iris/12-regions).

## Terrain and generator

No surface generator band is declared; this biome supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `4`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `4`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:red_sandstone`, `minecraft:smooth_red_sandstone`, `minecraft:cut_sandstone`, and 1 more. Decorator blocks: `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dead_bush`. Registered biome: `overworld:carving_mixed_sandstone`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt`. Decorator blocks: `minecraft:nether_sprouts`. Registered biome: `underworld:underworld_carving_mixed_sandstone_84ec6aac`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/mixed-sandstone` | Overworld | `#AD9377` | `#7B6046` | `#5F958A` | `#153932` | `#B1A666` | `#939050` |
| `carving/mixed-sandstone-child` | Overworld | `#A48E70` | `#735C3F` | `#548C85` | `#0D3430` | `#A6A264` | `#888B4F` |
| `carving/mixed-sandstone` | Underworld | `#10191C` | `#285048` | `#577B82` | `#2B4448` | `#627377` | `#7F9399` |
| `carving/mixed-sandstone-child` | Underworld | `#12191D` | `#25504A` | `#628E9A` | `#294148` | `#69797F` | `#7B8E94` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/mixed-sandstone`, `carving/mixed-sandstone-child` | Rocks | `procedural/rocks/cavern/sand-pillars`, `procedural/rocks/cavern/sandstone-rubble`, `procedural/rocks/cavern/sandstone-slab` |

## Child and floating variants

These variants are reached through this biome; they are not regional slots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/mixed-sandstone-child` | Child-only | Sandstone Cavern Child; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:red_sandstone` | Underworld Sandstone Cavern Child; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/mixed-sandstone-child` | [![Sandstone Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-mixed-sandstone-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mixed-sandstone-child.webp) | [![Sandstone Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-mixed-sandstone-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mixed-sandstone-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave mixed-sandstone
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
