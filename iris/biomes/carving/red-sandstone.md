---
title: "Red Sandstone Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/red-sandstone"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/red-sandstone` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Red Sandstone Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-red-sandstone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-red-sandstone.webp) | [![Red Sandstone Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-red-sandstone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-red-sandstone.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `red-sandstone` | `noise/shared/sand/veined-caverns` | `shapes/sand/red-canyons` |
| `red-sandstone-child` | `noise/biomes/carving/red-sandstone-child` | `shapes/sand/chimney-rock` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/sand/red-canyons` | 5 × 11–15 | 36 × 29 | — |
| `shapes/sand/chimney-rock` | 3 × 5–7 | 27 × 34 | Variable, spacing 13 |

On Bukkit, use `/iris goto cave shapes/sand/red-canyons` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `hot` | `carving/red-sandstone` | 450 | 2750 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `4`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `4`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:smooth_red_sandstone`, `minecraft:cut_sandstone`, `minecraft:red_sandstone`, and 1 more. Decorator blocks: `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dead_bush`. Registered biome: `overworld:carving_red_sandstone`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt`. Decorator blocks: `minecraft:nether_sprouts`. Registered biome: `underworld:underworld_carving_red_sandstone_c93a7819`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/red-sandstone` | Overworld | `#AE8A73` | `#7B5743` | `#5D8B7E` | `#16342C` | `#B09E5F` | `#928748` |
| `carving/red-sandstone-child` | Overworld | `#A6856B` | `#74523B` | `#528279` | `#0F2F2A` | `#A5995C` | `#878346` |
| `carving/red-sandstone` | Underworld | `#10181A` | `#285046` | `#5A8B91` | `#243B3D` | `#718387` | `#788D92` |
| `carving/red-sandstone-child` | Underworld | `#111B1F` | `#264F48` | `#54878B` | `#29454A` | `#5A6B6F` | `#7A9396` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/red-sandstone`, `carving/red-sandstone-child` | Rocks | `procedural/rocks/cavern/sandstone-slab`, `procedural/rocks/cavern/sandstone-rubble`, `procedural/rocks/cavern/sand-pillars` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/red-sandstone-child` | Child-only | Red Sandstone Cavern Child; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:cut_sandstone` | Underworld Red Sandstone Cavern Child; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/red-sandstone-child` | [![Red Sandstone Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-red-sandstone-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-red-sandstone-child.webp) | [![Red Sandstone Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-red-sandstone-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-red-sandstone-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave red-sandstone
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
