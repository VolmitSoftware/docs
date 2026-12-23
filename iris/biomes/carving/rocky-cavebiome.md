---
title: "Rocky Hollows — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/rocky-cavebiome"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/rocky-cavebiome` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Use `/iris goto cave stone-river` to visit the [gallery](/iris/15b-subterrain-features) at world Y `-100..-32`. Its `GORGE` layout holds a two-block-deep channel of water in Overworld and lava in Underworld. The dry bank follows bends and changes in channel width. Side passages use `carving/rocky-cavebiome-child`.

The `shapes/stone/scree` shape has 34 × 18 block chambers. Its columns are roughly 14–23 blocks apart and 6–9 blocks thick at the waist. Changes with height let the pillars lean or split.

In Overworld, the `shapes/stone/web-maze` shape has 16 × 11 block chambers. Its columns are roughly 10–15 blocks apart and 3–5 blocks thick at the waist. Changes with height let the pillars lean or split.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `rocky-cavebiome` | `noise/biomes/carving/rocky-cavebiome` | `shapes/stone/scree` |
| `rocky-cavebiome-child` | `noise/biomes/carving/rocky-cavebiome-child` | `shapes/stone/rockfall` / `shapes/stone/rockfall`, `shapes/stone/web-maze` |
| `spider-infestation` | `noise/biomes/carving/spider-infestation` (Overworld) | `shapes/stone/web-maze` (Overworld) |
| `spider-infestation-child` | `noise/biomes/carving/spider-infestation-child` (Overworld) | `shapes/stone/egg-sacs` (Overworld) |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/scree` | 5–7 × 6 | 34 × 18 | Variable, spacing 14–23 |
| `shapes/stone/rockfall` | 4 × 4–6 | 21 × 15 | Variable, spacing 12 |
| `shapes/stone/web-maze` | 3 × 4 / 3 × 3 | 16 × 11 / — | Variable, spacing 10–15 / — |
| `shapes/stone/egg-sacs` | 3 × 3 (Overworld) | 18 × 16 (Overworld) | — (Overworld) |

On Bukkit, use `/iris goto cave shapes/stone/scree` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `estranged` | `carving/rocky-cavebiome` | 971 | 3686 |
| `forests` | `carving/rocky-cavebiome` | 242 | 822 |
| `mushroom` | `carving/rocky-cavebiome` | 191 | 1366 |
| `temperate` | `carving/rocky-cavebiome` | 971 | 3686 |

The `drowned-galleries` dimension feature also selects this biome at world Y `-120..-28`. Placement uses spacing `1152` and probability `0.18`. The room has radius `29`, height `20`, `shapeWarp` of `0.98` and a formation fraction of `0.08`. Continuous pillars are spaced about 21 blocks apart. The four-block pool has water and stone banks in Overworld, lava and basalt in Underworld.

## Terrain and generator

`rare-hills` maps to `1..1` relative to the dimension fluid height.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:andesite`, `minecraft:cobblestone`, `minecraft:stone`, `minecraft:deepslate`, `minecraft:tuff`. Object set: `clutter/stoneclutt4`, `clutter/stoneclutt5`, `clutter/stoneclutt6`, `clutter/stoneclutt1`, `clutter/stoneclutt2`, `clutter/stoneclutt3`, `clutter/rock1`, `clutter/rock2`, and 4 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:blackstone`. Object set: `underworld/soul/clutter/stoneclutt4`, `underworld/soul/clutter/stoneclutt5`, `underworld/soul/clutter/stoneclutt6`, `underworld/soul/clutter/stoneclutt1`, `underworld/soul/clutter/stoneclutt2`, `underworld/soul/clutter/stoneclutt3`, `underworld/soul/clutter/rock1`, `underworld/soul/clutter/rock2`, and 4 more. Custom registered biome id: `underworld_carving_rocky_cavebiome_f42beb45`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/deep` | Also a direct root; [open its page](/iris/biomes/carving/deep) | Deepened cave; `minecraft:stone`, `minecraft:andesite` | Underworld Deepened cave; `minecraft:basalt` |
| `carving/drip-lite` | Also a direct root; [open its page](/iris/biomes/carving/drip-lite) | Dripstone Cavern Child; `minecraft:dripstone_block` | Underworld Dripstone Cavern Child; `minecraft:basalt` |
| `carving/chalk-gardens` | Also a direct root; [open its page](/iris/biomes/carving/chalk-gardens) | Chalk Gardens; `minecraft:calcite`, `minecraft:clay`, `minecraft:diorite`, `minecraft:deepslate` | Underworld Chalk Gardens; `minecraft:basalt`, `minecraft:soul_soil`, `minecraft:quartz_block` |
| `carving/rocky-cavebiome-child` | Child-only | Rocky Hollows Child; `minecraft:andesite`, `minecraft:cobblestone`, `minecraft:stone`, `minecraft:mossy_cobblestone`, `minecraft:deepslate`, and 1 more | Underworld Rocky Hollows Child; `minecraft:basalt`, `minecraft:blackstone` |

In Overworld, `carving/spider-infestation` branches from the rocky root into a tuff maze. Its child `carving/spider-infestation-child` adds deepslate and opens into pockets. Underworld places the maze directly in `carving/rocky-cavebiome-child`.

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave rocky-cavebiome
/iris goto cave drowned-galleries radius=8192 teleport=false
/iris what biome
/iris edit biome carving/rocky-cavebiome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
