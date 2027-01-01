---
title: "Deepened Ravine — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/deepravine"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/deepravine` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

The `shapes/stone/rift` shape has 34 × 43 block chambers. Its columns are roughly 23–36 blocks apart and 6–12 blocks thick at the waist. Changes with height let the pillars lean or split.

| Overworld | Underworld |
|---|---|
| [![Deepened Ravine in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deepravine.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deepravine.webp) | [![Deepened Ravine in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deepravine.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deepravine.webp) |

## Named caves

For the noise passages, `deepravine` uses `thresholdBias` of `0.1384`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `deepravine` | `noise/shared/stone/ravine-chambers` | `shapes/stone/rift` |
| `deepravine-child` | `noise/biomes/carving/deepravine-child` | `shapes/stone/side-faults` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/rift` | 5 × 16–24 | 34 × 43 | Variable, spacing 23–36 |
| `shapes/stone/side-faults` | 3 × 12–16 | — | — |

On Bukkit, use `/iris goto cave shapes/stone/rift` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `terralost` | `carving/deepravine` | 200 | 1300 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:deep_dark`; vanilla derivative `minecraft:deep_dark`. Primary cave palette: `minecraft:stone`, `minecraft:andesite`. Decorator blocks: `minecraft:hanging_roots`, `minecraft:stone`. Registered biome: `overworld:carving_deepravine`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`. Decorator blocks: `minecraft:weeping_vines`, `minecraft:basalt`. Registered biome: `underworld:underworld_carving_deepravine_cd74f011`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/deepravine` | Overworld | `#5D6F76` | `#2E4146` | `#3A6876` | `#05252D` | `#708D63` | `#547650` |
| `carving/deepravine-child` | Overworld | `#586971` | `#2A3B42` | `#335F6F` | `#021F2A` | `#678861` | `#4B714F` |
| `carving/deepravine` | Underworld | `#141C20` | `#1D484F` | `#64949A` | `#253C41` | `#5D6B70` | `#667A7D` |
| `carving/deepravine-child` | Underworld | `#111A1D` | `#1D474F` | `#5A8387` | `#263C41` | `#687A7D` | `#6C7F83` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/deepravine`, `carving/deepravine-child` | Rocks | `procedural/rocks/cavern/stone-slab`, `procedural/rocks/cavern/stone-rubble` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/deepravine-child` | Child-only | Deepened Ravine Child; `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff` | Underworld Deepened Ravine Child; `minecraft:basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/deepravine-child` | [![Deepened Ravine Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-deepravine-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deepravine-child.webp) | [![Deepened Ravine Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-deepravine-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deepravine-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave deepravine
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
