---
title: "M cave — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/mountain-caves"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/mountain-caves` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![M cave in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mountain-caves.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mountain-caves.webp) | [![M cave in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mountain-caves.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mountain-caves.webp) |

## Named caves

For the noise passages, `mountain-caves` uses `thresholdBias` of `0.1384`. `mountain-caves-child` uses `thresholdBias` of `0.146`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `mountain-caves` | `noise/shared/stone/ravine-chambers` | `shapes/stone/high-passes` |
| `mountain-caves-child` | `noise/shared/stone/warped-ravine-chambers` | `shapes/stone/wind-shafts` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/high-passes` | 7–9 × 7 | 54 × 26 | — |
| `shapes/stone/wind-shafts` | 4 × 8–12 | 27 × 39 | Variable, spacing 16 |

On Bukkit, use `/iris goto cave shapes/stone/high-passes` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `forests` | `carving/mountain-caves` | 200 | 1000 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:cobblestone`. Registered biome: `overworld:carving_mountain_caves`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:blackstone`. Registered biome: `underworld:underworld_carving_mountain_caves_72175720`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/mountain-caves` | Overworld | `#778592` | `#465560` | `#56849A` | `#12313E` | `#779460` | `#5A7D4E` |
| `carving/mountain-caves-child` | Overworld | `#737F8C` | `#424F5B` | `#517A93` | `#0F2B3A` | `#6D8E60` | `#50774E` |
| `carving/mountain-caves` | Underworld | `#121A1E` | `#234C56` | `#5D828B` | `#2D454B` | `#5F6D72` | `#6E8083` |
| `carving/mountain-caves-child` | Underworld | `#11181C` | `#234A56` | `#689CA2` | `#284143` | `#617579` | `#71878A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/mountain-caves`, `carving/mountain-caves-child` | Rocks | `procedural/rocks/cavern/stone-rubble`, `procedural/rocks/cavern/stone-spikes`, `procedural/rocks/cavern/stone-slab` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/mountain-caves-child` | Child-only | M cave Child; `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff` | Underworld M cave Child; `minecraft:basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/mountain-caves-child` | [![M cave Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-mountain-caves-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mountain-caves-child.webp) | [![M cave Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-mountain-caves-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mountain-caves-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave mountain-caves
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
