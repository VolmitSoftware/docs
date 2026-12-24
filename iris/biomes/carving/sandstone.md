---
title: "Sandstone Oasis Caverns — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/sandstone"
published: true
date: 2026-12-24T16:25:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/sandstone` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

## Named caves

For the noise passages, `sandstone` uses `thresholdBias` of `0.1306`. `sandstone-child` uses `thresholdBias` of `0.136`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `sandstone` | `noise/shared/sand/open-hollows` | `shapes/sand/sandstone-arches` |
| `sandstone-child` | `noise/biomes/carving/sandstone-child` | `shapes/sand/honeycomb` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/sand/sandstone-arches` | 5–7 × 6 | 51 × 22 | Continuous, spacing 21 |
| `shapes/sand/honeycomb` | 4 × 4 | 24 × 17 | Continuous, spacing 13 |

On Bukkit, use `/iris goto cave shapes/sand/sandstone-arches` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `hot` | `carving/sandstone` | 800 | 2750 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:cut_sandstone`, `minecraft:red_sandstone`, `minecraft:smooth_red_sandstone`, and 1 more. Decorator blocks: `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dead_bush`. Object set: `clutter/jungleclutt11`, `clutter/jungleclutt12`, `clutter/jungleclutt13`, `clutter/junglestone2`, `clutter/rdesertpost1`, `clutter/rdesertpost2`, `clutter/rdesertpost3`, `clutter/desertpost1`, and 6 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt`. Decorator blocks: `minecraft:soul_fire`, `minecraft:nether_sprouts`. Object set: `underworld/soul/clutter/jungleclutt11`, `underworld/soul/clutter/jungleclutt12`, `underworld/soul/clutter/jungleclutt13`, `underworld/soul/clutter/junglestone2`, `underworld/soul/clutter/rdesertpost1`, `underworld/soul/clutter/rdesertpost2`, `underworld/soul/clutter/rdesertpost3`, `underworld/soul/clutter/desertpost1`, and 6 more. Custom registered biome id: `underworld_carving_sandstone_afdadce1`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/sand-hollows` | Also a direct root; [open its page](/iris/biomes/carving/sand-hollows) | Sunken Oasis Hollows; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sunken Oasis Hollows; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |
| `carving/mixed-sandstone` | Child-only; [open its page](/iris/biomes/carving/mixed-sandstone) | Sandstone Cavern; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sandstone Cavern; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |
| `carving/sandstone-child` | Child-only | Sandstone Oasis Caverns Child; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sandstone Oasis Caverns Child; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave sandstone
/iris what biome
/iris edit biome carving/sandstone
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
