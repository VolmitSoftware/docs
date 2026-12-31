---
title: "Magnetic Hollows — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/magnetic-hollows"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/magnetic-hollows` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Magnetic Hollows in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-magnetic-hollows.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-magnetic-hollows.webp) | [![Magnetic Hollows in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-magnetic-hollows.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-magnetic-hollows.webp) |

## Compass Chamber

Slanted mineral ridges point at a suspended knot. The central formation is obsidian in Overworld and polished basalt in Underworld.

Use `/iris goto cave compass-chamber` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `COMPASS` within world Y `-154..-30`. Its secondary passages use `carving/magnetic-hollows-child`. The structural block is `minecraft:polished_basalt` in Overworld and `minecraft:obsidian` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `magnetic-hollows` | `noise/biomes/carving/magnetic-hollows` | `shapes/magnetic/lodestone-rings` |
| `magnetic-hollows-child` | `noise/biomes/carving/magnetic-hollows` | `shapes/magnetic/iron-filings` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/magnetic/lodestone-rings` | 4–6 × 5 | 46 × 22 | Continuous, thickness 8, spacing 22 |
| `shapes/magnetic/iron-filings` | 4 × 8 | 26 × 18 | — |

On Bukkit, use `/iris goto cave shapes/magnetic/lodestone-rings` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `magnetics` | `carving/magnetic-hollows` | 123 | 344 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..660`; sample step `2`; surface clearance `12`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..660`; sample step `2`; surface clearance `12`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:smooth_basalt`, `minecraft:andesite`, `minecraft:tuff`, `minecraft:calcite`, `minecraft:amethyst_block`, `minecraft:deepslate`, `minecraft:stone`. Decorator blocks: `minecraft:small_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:large_amethyst_bud`, `minecraft:amethyst_cluster`. Registered biome: `overworld:carving_magnetic_hollows`.

## Underworld treatment

Derivative `minecraft:basalt_deltas`; vanilla derivative `minecraft:basalt_deltas`. Primary cave palette: `minecraft:smooth_basalt`, `minecraft:basalt`, `minecraft:blackstone`, `minecraft:obsidian`, `minecraft:amethyst_block`, `minecraft:netherrack`, `minecraft:soul_soil`. Registered biome: `underworld:underworld_carving_magnetic_hollows`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#717595` | `#404564` | `#59699D` | `#1A2343` | `#699176` | `#507D67` |
| Underworld | `#16151C` | `#413851` | `#A54A28` | `#421201` | `#5D4E4E` | `#695958` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/magnetic/ferro-bloom`; `procedural/rocks/cavern/stone-rubble` |
| Crystals | `procedural/crystals/geodes/great-geode` |

## Child and floating variants

`carving/magnetic-hollows-child` is selected through its parent. Its Overworld walls use `smooth_basalt`, `andesite`, `tuff`, `deepslate`. Underworld walls use `basalt`, `blackstone`, `smooth_basalt`. Both use `procedural/formations/carving/flux-fissure`.

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/magnetic-hollows-child` | [![Iron Filings in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-magnetic-hollows-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-magnetic-hollows-child.webp) | [![Iron Filings in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-magnetic-hollows-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-magnetic-hollows-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave magnetic-hollows
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
