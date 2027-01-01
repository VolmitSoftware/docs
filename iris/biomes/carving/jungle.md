---
title: "Jungle Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/jungle"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/jungle` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Cavern figs and taro with broad leaves fill the main cavern and its child, with moss pillows and mossy rubble between them. They ask for enough headroom, so low passages stay open.

| Overworld | Underworld |
|---|---|
| [![Jungle Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-jungle.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-jungle.webp) | [![Jungle Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-jungle.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-jungle.webp) |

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

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:grass_block`, `minecraft:rooted_dirt`, `minecraft:coarse_dirt`, `minecraft:jungle_wood`, `minecraft:stripped_jungle_wood`. Decorator blocks: `minecraft:big_dripleaf`, `minecraft:cave_vines`, `minecraft:jungle_sapling`, `minecraft:tall_grass`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:twisting_vines`, `minecraft:jungle_wood`. Registered biome: `overworld:carving_jungle`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:warped_hyphae`, `minecraft:stripped_warped_hyphae`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:weeping_vines_plant`, `minecraft:warped_fungus`, `minecraft:twisting_vines`, `minecraft:warped_hyphae`. Registered biome: `underworld:underworld_carving_jungle_4c175ea7`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/jungle` | Overworld | `#6A907F` | `#3A5E4C` | `#449080` | `#02362E` | `#589545` | `#3C7D3A` |
| `carving/jungle-child` | Overworld | `#628A7C` | `#31594A` | `#36877D` | `#00312C` | `#49904A` | `#2D783D` |
| `carving/jungle` | Underworld | `#10171C` | `#264F46` | `#518386` | `#2C494C` | `#647478` | `#789092` |
| `carving/jungle-child` | Underworld | `#131C20` | `#234D47` | `#56828D` | `#21363D` | `#64757C` | `#6B7D80` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/jungle`, `carving/jungle-child` | Undergrowth | `procedural/undergrowth/cave/cavern-fig`, `procedural/undergrowth/cave/cavern-taro`, `procedural/undergrowth/cave/moss-pillows` |
|  | Rocks | `procedural/rocks/cavern/moss-rubble` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss` | Also a direct root; [open its page](/iris/biomes/carving/moss) | Moss Galleries; `minecraft:moss_block`, `minecraft:rooted_dirt` | Underworld Moss Galleries; `minecraft:warped_nylium`, `minecraft:soul_soil` |
| `carving/sand-hollows` | Also a direct root; [open its page](/iris/biomes/carving/sand-hollows) | Sunken Oasis Hollows; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta` | Underworld Sunken Oasis Hollows; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack` |
| `carving/jungle-child` | Child-only | Jungle Cavern Child; `minecraft:grass_block`, `minecraft:moss_block` | Underworld Jungle Cavern Child; `minecraft:soul_soil`, `minecraft:warped_wart_block` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/jungle-child` | [![Jungle Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-jungle-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-jungle-child.webp) | [![Jungle Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-jungle-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-jungle-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave jungle
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
