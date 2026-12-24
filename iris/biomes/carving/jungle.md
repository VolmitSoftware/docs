---
title: "Jungle Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/jungle"
published: true
date: 2026-12-24T16:25:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/jungle` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

In both packs the tree placement rolls once per chunk with chance `0.75` in the main cavern and `0.85` in the child. A successful roll allows three attempts. Four sizes between `0.31` and `0.46` of the original tree fit openings of different heights. Underworld uses Nether trees.

Use `/iris goto cave root-arches` to visit the [gallery](/iris/15b-subterrain-features) at world Y `-66..2`. Its `ARCHES` layout holds a two-block-deep channel of water in Overworld and lava in Underworld. The dry bank follows bends and changes in channel width. Side passages use `carving/jungle-child`.

## Named caves

The Overworld root and child place big dripleaf on the floor and short cave vines on the ceiling. Underworld uses the matching warped vegetation palette. For the noise passages, `jungle` uses `thresholdBias` of `0.156`. `jungle-child` uses `thresholdBias` of `0.156`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `jungle` | `noise/shared/lush/overgrown-caverns` | `shapes/lush/root-galleries` |
| `jungle-child` | `noise/biomes/carving/jungle-child` | `shapes/lush/root-knots` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/lush/root-galleries` | 6–8 × 7 | 45 × 27 | Variable, spacing 22 |
| `shapes/lush/root-knots` | 4 × 4–6 | 27 × 16 | Continuous, spacing 13 |

On Bukkit, use `/iris goto cave shapes/lush/root-galleries` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `tropical` | `carving/jungle` | 900 | 2750 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:grass_block`, `minecraft:jungle_wood`, `minecraft:stripped_jungle_wood`, `minecraft:rooted_dirt`, `minecraft:coarse_dirt`. Decorator blocks: `minecraft:big_dripleaf`, `minecraft:cave_vines`, `minecraft:jungle_sapling`, `minecraft:tall_grass`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:azalea`, `minecraft:flowering_azalea`, and 3 more. Object set: `clutter/jungleclutt11`, `clutter/jungleclutt12`, `clutter/jungleclutt13`, `clutter/jungleclutt4`, `trees/jungle/mgeneric1`, `trees/jungle/mgeneric2`, `trees/jungle/mgeneric3`, `trees/jungle/mgeneric4`, and 14 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:warped_hyphae`, `minecraft:stripped_warped_hyphae`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:weeping_vines_plant`, `minecraft:warped_fungus`, `minecraft:soul_fire`, `minecraft:twisting_vines`, `minecraft:warped_hyphae`, `minecraft:shroomlight`. Object set: `underworld/soul/clutter/jungleclutt11`, `underworld/soul/clutter/jungleclutt12`, `underworld/soul/clutter/jungleclutt13`, `underworld/soul/clutter/jungleclutt4`, `underworld/soul/trees/jungle/mgeneric1`, `underworld/soul/trees/jungle/mgeneric2`, `underworld/soul/trees/jungle/mgeneric3`, `underworld/soul/trees/jungle/mgeneric4`, and 14 more. Custom registered biome id: `underworld_carving_jungle_4c175ea7`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss` | Also a direct root; [open its page](/iris/biomes/carving/moss) | Moss Galleries; `minecraft:moss_block`, `minecraft:rooted_dirt`, `minecraft:stone`, `minecraft:mossy_cobblestone`, `minecraft:tuff`, and 1 more | Underworld Moss Galleries; `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, `minecraft:blackstone`, and 2 more |
| `carving/sand-hollows` | Also a direct root; [open its page](/iris/biomes/carving/sand-hollows) | Sunken Oasis Hollows; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sunken Oasis Hollows; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |
| `carving/jungle-child` | Child-only | Jungle Cavern Child; `minecraft:grass_block`, `minecraft:moss_block`, `minecraft:rooted_dirt`, `minecraft:coarse_dirt`, `minecraft:jungle_wood`, and 1 more | Underworld Jungle Cavern Child; `minecraft:soul_soil`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, `minecraft:stripped_warped_hyphae` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave jungle
/iris what biome
/iris edit biome carving/jungle
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
