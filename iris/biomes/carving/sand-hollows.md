---
title: "Sunken Oasis Hollows — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/sand-hollows"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/sand-hollows` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

The `shapes/sand/wind-hollows` shape has 53 × 13 block chambers. Its columns are roughly 23–34 blocks apart and 8–10 blocks thick at the waist. Changes with height let the pillars lean or split.

| Overworld | Underworld |
|---|---|
| [![Sunken Oasis Hollows in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sand-hollows.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sand-hollows.webp) | [![Sunken Oasis Hollows in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sand-hollows.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sand-hollows.webp) |

## Last Oasis

A low sandstone channel opens into a shaded basin. The Overworld child concentrates moss, roots and palms around the water.

Use `/iris goto cave last-oasis` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `OASIS` within world Y `-84..8`. Its secondary passages use `carving/sand-hollows-child`. The structural block is `minecraft:sandstone` in Overworld and `minecraft:red_sandstone` in Underworld.

## Named caves

In Overworld, the parent and child line the ceiling with sandstone, smooth sandstone and cut sandstone. The child favors ordinary sandstone. The floor retains its sand and red sand patches. For the noise passages, `sand-hollows` uses `thresholdBias` of `0.1306`. `sand-hollows-child` uses `thresholdBias` of `0.1248`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `sand-hollows` | `noise/shared/sand/open-hollows` | `shapes/sand/wind-hollows` |
| `sand-hollows-child` | `noise/biomes/carving/sand-hollows-child` | `shapes/sand/dune-windows` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/sand/wind-hollows` | 9–14 × 4 | 53 × 13 | Variable, spacing 23–34 |
| `shapes/sand/dune-windows` | 4 × 3 | 28 × 10 | — |

On Bukkit, use `/iris goto cave shapes/sand/wind-hollows` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `hot` | `carving/sand-hollows` | 550 | 2750 |
| `tropical` | `carving/sand-hollows` | 300 | 2750 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:cut_sandstone`, `minecraft:red_sandstone`, `minecraft:smooth_red_sandstone`, and 1 more. Decorator blocks: `minecraft:dead_bush`, `minecraft:cactus`, `minecraft:short_grass`, `minecraft:tall_grass`. Registered biome: `overworld:carving_sand_hollows`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:warped_stem`. Registered biome: `underworld:underworld_carving_sand_hollows_08e8740e`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/sand-hollows` | Overworld | `#A9A286` | `#786E53` | `#61B2AC` | `#084542` | `#A2AC5C` | `#819746` |
| `carving/sand-hollows-child` | Overworld | `#A19C80` | `#70694D` | `#56A8A8` | `#033F40` | `#96A85D` | `#759248` |
| `carving/sand-hollows` | Underworld | `#10181D` | `#27524E` | `#507883` | `#233B3E` | `#6F8587` | `#798D91` |
| `carving/sand-hollows-child` | Underworld | `#11191F` | `#255050` | `#527F85` | `#284044` | `#596B6D` | `#67787A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/sand-hollows`, `carving/sand-hollows-child` | Undergrowth | `procedural/undergrowth/cave/oasis-palm` |
|  | Rocks | `procedural/rocks/cavern/sandstone-rubble` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/sand-hollows-child` | Child-only | Sunken Oasis Hollows Child; `minecraft:moss_block`, `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:red_sandstone` | Underworld Sunken Oasis Hollows Child; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/sand-hollows-child` | [![Sunken Oasis Hollows Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-sand-hollows-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sand-hollows-child.webp) | [![Sunken Oasis Hollows Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-sand-hollows-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sand-hollows-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave sand-hollows
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
