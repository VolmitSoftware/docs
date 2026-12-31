---
title: "Flux Crystal Caverns — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/flux-crystal-caverns"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/flux-crystal-caverns` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Flux Crystal Caverns in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-flux-crystal-caverns.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-flux-crystal-caverns.webp) | [![Flux Crystal Caverns in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-flux-crystal-caverns.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-flux-crystal-caverns.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `flux-crystal-caverns` | `noise/biomes/carving/flux-crystal-caverns` | `shapes/magnetic/flux-columns` |
| `flux-crystal-caverns-child` | `noise/biomes/carving/flux-crystal-caverns` | `shapes/magnetic/crystal-bridges` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/magnetic/flux-columns` | 5 × 7–9 | 60 × 31 | Continuous, spacing 19 |
| `shapes/magnetic/crystal-bridges` | 6–8 × 4 | 42 × 16 | Variable, spacing 16 |

On Bukkit, use `/iris goto cave shapes/magnetic/flux-columns` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `magnetics` | `carving/flux-crystal-caverns` | 98 | 344 |

The `crystal-faults` dimension feature also selects this biome at world Y `-160..-48`. Placement uses spacing `1536` and probability `0.18`. The room has radius `13`, height `44`, `shapeWarp` of `0.87` and a formation fraction of `0.24`. The dry fault runs 208 blocks between shelves of deepslate in Overworld and blackstone in Underworld.

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..680`; sample step `2`; surface clearance `12`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `12`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..680`; sample step `2`; surface clearance `12`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `12`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:calcite`, `minecraft:smooth_basalt`, `minecraft:amethyst_block`, `minecraft:tuff`. Registered biome: `overworld:carving_flux_crystal_caverns`.

Sparse hanging amethyst clusters are 7 to 10 blocks high. Their chunk placement chance is `0.09` with one attempt. Low deepslate fractures with amethyst buds use chance `0.055` and stand three blocks high. Both have 24 variants and keep their size in large rooms.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:quartz_block`, `minecraft:smooth_basalt`, `minecraft:amethyst_block`, `minecraft:blackstone`. Registered biome: `underworld:underworld_carving_flux_crystal_caverns`.

The hanging clusters use amethyst on smooth basalt. The fractures use blackstone. Sizes and chances match the Overworld treatment.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#7789AE` | `#43597B` | `#6892C5` | `#1B3554` | `#6D9E8D` | `#54897D` |
| Underworld | `#101622` | `#2B2D49` | `#4F7984` | `#082D35` | `#677F87` | `#728B92` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/cavern/chalk-rubble` |
| Formations | `procedural/formations/carving/flux-fissure` |
| Crystals | `procedural/crystals/carving/hanging-flux-crystal`; `procedural/crystals/geodes/geode`, `procedural/crystals/geodes/amethyst-shards` |

## Child and floating variants

`carving/flux-crystal-caverns-child` is selected through its parent. Its Overworld walls use `amethyst_block`, `calcite`, `smooth_basalt`, `budding_amethyst`. Underworld walls use `quartz_block`, `blackstone`, `smooth_basalt`, `amethyst_block`. Both use `procedural/crystals/carving/hanging-flux-crystal`.

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/flux-crystal-caverns-child` | [![Crystal Bridges in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-flux-crystal-caverns-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-flux-crystal-caverns-child.webp) | [![Crystal Bridges in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-flux-crystal-caverns-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-flux-crystal-caverns-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave flux-crystal-caverns
/iris goto cave crystal-faults radius=8192 teleport=false
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
