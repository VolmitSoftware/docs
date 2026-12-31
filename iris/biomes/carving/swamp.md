---
title: "Swamp Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/swamp"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/swamp` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Sunless oaks grow on the dry ground among fungus stumps, moss pillows and mossy rubble. They ask for enough headroom, so the oaks keep to the higher parts of the cave.

| Overworld | Underworld |
|---|---|
| [![Swamp Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-swamp.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-swamp.webp) | [![Swamp Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-swamp.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-swamp.webp) |

## Stillwater Shelf

Follow the low crack to a dry rim. One or two blocks of fluid cover the floor under three to five blocks of air. A single island breaks the long view.

Use `/iris goto cave stillwater-shelf` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `STILLWATER` within world Y `-61..-37`. Its secondary passages use `carving/swamp-child`. The structural block is `minecraft:deepslate` in Overworld and `minecraft:blackstone` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `swamp` | `noise/biomes/carving/swamp` | `shapes/wet/sumps` |
| `swamp-child` | `noise/biomes/carving/swamp-child` | `shapes/wet/reed-beds` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/wet/sumps` | 6–8 × 4 | 47 × 14 | Continuous, thickness 5, spacing 25 |
| `shapes/wet/reed-beds` | 4 × 4 | 34 × 13 | Continuous, thickness 3, spacing 13 |

On Bukkit, use `/iris goto cave shapes/wet/sumps` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `swamp` | `carving/swamp` | 450 | 1400 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..690`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..690`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:grass_block`, `minecraft:podzol`, `minecraft:rooted_dirt`, `minecraft:coarse_dirt`, `minecraft:dark_oak_wood`, `minecraft:spruce_wood`. Decorator blocks: `minecraft:short_grass`, `minecraft:fern`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`. Registered biome: `overworld:carving_swamp`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:warped_hyphae`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`. Registered biome: `underworld:underworld_carving_swamp_6594342d`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/swamp` | Overworld | `#697665` | `#3C4635` | `#525231` | `#1B1B06` | `#647340` | `#516636` |
| `carving/swamp-child` | Overworld | `#627161` | `#344132` | `#474B2B` | `#151703` | `#5B6E3F` | `#486135` |
| `carving/swamp` | Underworld | `#121A20` | `#244B3F` | `#57858F` | `#284447` | `#6C8085` | `#64797A` |
| `carving/swamp-child` | Underworld | `#121A1E` | `#224A3F` | `#5C9093` | `#264144` | `#687E81` | `#697A7D` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/swamp`, `carving/swamp-child` | Undergrowth | `procedural/undergrowth/cave/sunless-oak`, `procedural/undergrowth/cave/fungus-stump`, `procedural/undergrowth/cave/moss-pillows` |
|  | Rocks | `procedural/rocks/cavern/moss-rubble`, `procedural/rocks/cavern/moss-slab` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss` | Also a direct root; [open its page](/iris/biomes/carving/moss) | Moss Galleries; `minecraft:moss_block`, `minecraft:rooted_dirt` | Underworld Moss Galleries; `minecraft:warped_nylium`, `minecraft:soul_soil` |
| `carving/swamp-child` | Child-only | Swamp Cavern Child; `minecraft:grass_block`, `minecraft:podzol` | Underworld Swamp Cavern Child; `minecraft:soul_soil` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/swamp-child` | [![Swamp Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-swamp-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-swamp-child.webp) | [![Swamp Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-swamp-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-swamp-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave swamp
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
