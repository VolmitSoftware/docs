---
title: "Mushroom Tunnels — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/mushroom"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/mushroom` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Mushroom Tunnels in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mushroom.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mushroom.webp) | [![Mushroom Tunnels in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mushroom.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mushroom.webp) |

## Under the Gills

Flared stems support broad caps. The child adds curved ribs between the stems.

Use `/iris goto cave under-the-gills` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `GILLS` within world Y `-154..-30`. Its secondary passages use `carving/mushroom-child`. The structural block is `minecraft:mushroom_stem` in Overworld and `minecraft:warped_wart_block` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `mushroom` | `noise/biomes/carving/mushroom` | `shapes/fungal/cap-halls` |
| `mushroom-child` | `noise/biomes/carving/mushroom-child` | `shapes/fungal/gills` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/fungal/cap-halls` | 5–7 × 5 | 64 × 22 | Continuous, thickness 6, spacing 26 |
| `shapes/fungal/gills` | 3 × 5–7 | 34 × 13 | Continuous, thickness 4, spacing 12 |

On Bukkit, use `/iris goto cave shapes/fungal/cap-halls` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `mushroom` | `carving/mushroom` | 450 | 1300 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..640`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `12`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..640`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `12`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:mycelium`, `minecraft:red_mushroom_block`, `minecraft:stone`. Decorator blocks: `minecraft:red_mushroom`, `minecraft:brown_mushroom`. Registered biome: `overworld:carving_mushroom`.

## Underworld treatment

Derivative `minecraft:warped_forest`; vanilla derivative `minecraft:warped_forest`. Primary cave palette: `minecraft:warped_nylium`, `minecraft:warped_wart_block`, `minecraft:netherrack`. Decorator blocks: `minecraft:warped_fungus`. Registered biome: `underworld:underworld_carving_mushroom_b5c083e3`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/mushroom` | Overworld | `#877999` | `#554968` | `#8477A8` | `#302846` | `#A489B4` | `#B291BA` |
| `carving/mushroom-child` | Overworld | `#847291` | `#524361` | `#7F6D9D` | `#2E223F` | `#A182AA` | `#AE8AB0` |
| `carving/mushroom` | Underworld | `#0A1E24` | `#191531` | `#24A399` | `#0C5E58` | `#2A8C8C` | `#2B8A7F` |
| `carving/mushroom-child` | Underworld | `#061E20` | `#1E0412` | `#2D8D87` | `#065452` | `#349283` | `#1D7A67` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/mushroom`, `carving/mushroom-child` | Undergrowth | `procedural/undergrowth/cave/fungus-stump` |
|  | Fungi | `procedural/fungi/surface/red-cap-mushroom`, `procedural/fungi/surface/brown-table-mushroom`, `procedural/fungi/surface/spindle-toadstool` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/mushroom-child` | Child-only | Mushroom Tunnels Child; `minecraft:mycelium` | Underworld Mushroom Tunnels Child; `minecraft:warped_nylium` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/mushroom-child` | [![Mushroom Tunnels Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-mushroom-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-mushroom-child.webp) | [![Mushroom Tunnels Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-mushroom-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-mushroom-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave mushroom
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
