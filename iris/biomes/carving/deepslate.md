---
title: "Deepslate Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/deepslate"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/deepslate` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Deepslate Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deepslate.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deepslate.webp) | [![Deepslate Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deepslate.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deepslate.webp) |

## Split Book

Three gently folded passages stack above one another. Slanting cuts link them, with more pronounced folds in the child.

Use `/iris goto cave split-book` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `SPLIT_BEDS` within world Y `-154..-30`. Its secondary passages use `carving/deepslate-child`. The structural block is `minecraft:deepslate` in Overworld and `minecraft:basalt` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `deepslate` | `noise/shared/stone/veined-caverns` | `shapes/stone/slate-beds` |
| `deepslate-child` | `noise/biomes/carving/deepslate-child` | `shapes/stone/slate-stacks` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/slate-beds` | 10–15 × 4 | 81 × 10 | — |
| `shapes/stone/slate-stacks` | 4–6 × 7 | 39 × 23 | Continuous, thickness 4, spacing 13 |

On Bukkit, use `/iris goto cave shapes/stone/slate-beds` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `terralost` | `carving/deepslate` | 200 | 1300 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:deep_dark`; vanilla derivative `minecraft:deep_dark`. Primary cave palette: `minecraft:deepslate`, `minecraft:tuff`. Registered biome: `overworld:carving_deepslate`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`. Registered biome: `underworld:underworld_carving_deepslate_db092a34`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/deepslate` | Overworld | `#626670` | `#333841` | `#42576E` | `#101D2A` | `#688361` | `#507051` |
| `carving/deepslate-child` | Overworld | `#5D606A` | `#2F333C` | `#3D4E66` | `#0D1826` | `#5F7E5F` | `#486A4F` |
| `carving/deepslate` | Underworld | `#11191D` | `#204653` | `#578B90` | `#273F45` | `#677C80` | `#6A7A80` |
| `carving/deepslate-child` | Underworld | `#10191D` | `#204553` | `#6A9CA2` | `#28454B` | `#68797E` | `#65787A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/deepslate`, `carving/deepslate-child` | Rocks | `procedural/rocks/cavern/deepslate-rubble`, `procedural/rocks/cavern/deepslate-slab`, `procedural/rocks/cavern/deepslate-spikes` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/deepslate-child` | Child-only | Deepslate Cavern Child; `minecraft:deepslate`, `minecraft:tuff`, `minecraft:andesite` | Underworld Deepslate Cavern Child; `minecraft:basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/deepslate-child` | [![Deepslate Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-deepslate-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deepslate-child.webp) | [![Deepslate Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-deepslate-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deepslate-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave deepslate
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
