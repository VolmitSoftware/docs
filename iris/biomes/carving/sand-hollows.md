---
title: "Sunken Oasis Hollows — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/sand-hollows"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/sand-hollows` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

The `shapes/sand/wind-hollows` shape has 36 × 8 block chambers. Its columns are roughly 18–26 blocks apart and 6–8 blocks thick at the waist. Changes with height let the pillars lean or split.

## Last Oasis

A low sandstone channel opens into a shaded basin. The Overworld child concentrates moss, roots and palms around the water.

Use `/iris goto cave last-oasis` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `OASIS` within world Y `-84..8`. Its secondary passages use `carving/sand-hollows-child`. The structural block is `minecraft:sandstone` in Overworld and `minecraft:red_sandstone` in Underworld.

## Named caves

In Overworld, the parent and child line the ceiling with sandstone, smooth sandstone and cut sandstone. The child favors ordinary sandstone. The floor retains its sand and red sand patches. For the noise passages, `sand-hollows` uses `thresholdBias` of `0.1306`. `sand-hollows-child` uses `thresholdBias` of `0.1248`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `sand-hollows` | `noise/shared/sand/open-hollows` / `noise/shared/hollows/sand-shallow-y700` | `shapes/sand/wind-hollows` |
| `sand-hollows-child` | `noise/biomes/carving/sand-hollows-child` | `shapes/sand/dune-windows` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/sand/wind-hollows` | 9–14 × 4 | 36 × 8 | Variable, spacing 18–26 |
| `shapes/sand/dune-windows` | 4 × 3 | 19 × 8 | — |

On Bukkit, use `/iris goto cave shapes/sand/wind-hollows` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `hot` | `carving/sand-hollows` | 365 | 3401 |
| `tropical` | `carving/sand-hollows` | 537 | 3770 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:cut_sandstone`, `minecraft:red_sandstone`, `minecraft:smooth_red_sandstone`, and 1 more. Decorator blocks: `minecraft:dead_bush`, `minecraft:sand`, `minecraft:red_sand`, `minecraft:cactus`, `minecraft:short_grass`, `minecraft:tall_grass`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:warped_stem`, `minecraft:soul_fire`. Custom registered biome id: `underworld_carving_sand_hollows_08e8740e`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/sand-hollows-child` | Child-only | Sunken Oasis Hollows Child; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sunken Oasis Hollows Child; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave sand-hollows
/iris what biome
/iris edit biome carving/sand-hollows
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
