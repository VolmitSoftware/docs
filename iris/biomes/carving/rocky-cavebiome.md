---
title: "Rocky Hollows — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/rocky-cavebiome"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/rocky-cavebiome` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

The `shapes/stone/scree` shape has 51 × 23 block chambers. Its columns are roughly 18–30 blocks apart and 8–12 blocks thick at the waist. Changes with height let the pillars lean or split.

The `shapes/stone/web-maze` shape has 24 × 14 block chambers. Its columns are roughly 13–20 blocks apart and 4–6 blocks thick at the waist. Changes with height let the pillars lean or split.

| Overworld | Underworld |
|---|---|
| [![Rocky Hollows in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-rocky-cavebiome.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-rocky-cavebiome.webp) | [![Rocky Hollows in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-rocky-cavebiome.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-rocky-cavebiome.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `rocky-cavebiome` | `noise/biomes/carving/rocky-cavebiome` | `shapes/stone/scree` |
| `rocky-cavebiome-child` | `noise/biomes/carving/rocky-cavebiome-child` | `shapes/stone/rockfall` |
| `spider-infestation` | `noise/biomes/carving/spider-infestation` | `shapes/stone/web-maze` |
| `spider-infestation-child` | `noise/biomes/carving/spider-infestation-child` | `shapes/stone/egg-sacs` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/scree` | 5–7 × 6 | 51 × 23 | Variable, spacing 18–30 |
| `shapes/stone/rockfall` | 4 × 4–6 | 32 × 20 | Variable, spacing 16 |
| `shapes/stone/web-maze` | 3 × 4 | 24 × 14 | Variable, spacing 13–20 |
| `shapes/stone/egg-sacs` | 3 × 3 | 27 × 21 | — |

On Bukkit, use `/iris goto cave shapes/stone/scree` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `frozen` | `carving/rocky-cavebiome` | 300 | 1550 |
| `mushroom` | `carving/rocky-cavebiome` | 150 | 1300 |
| `forests` | `carving/rocky-cavebiome` | 250 | 1000 |
| `tundra` | `carving/rocky-cavebiome` | 300 | 1900 |
| `temperate` | `carving/rocky-cavebiome` | 900 | 2750 |
| `estranged` | `carving/rocky-cavebiome` | 900 | 2750 |
| `fallen-lands` | `carving/rocky-cavebiome` | 250 | 1350 |

The `drowned-galleries` dimension feature also selects this biome at world Y `-120..-28`. Placement uses spacing `1152` and probability `0.18`. The room has radius `34`, height `30`, `shapeWarp` of `0.98` and a formation fraction of `0.08`. Continuous pillars are spaced about 21 blocks apart. The four-block pool has water and stone banks in Overworld, lava and basalt in Underworld.

## Terrain and generator

`rare-hills` maps to `1..1` relative to the dimension fluid height.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:andesite`, `minecraft:cobblestone`, `minecraft:stone`, `minecraft:deepslate`, `minecraft:tuff`. Registered biome: `overworld:carving_rocky_cavebiome`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:blackstone`. Registered biome: `underworld:underworld_carving_rocky_cavebiome_f42beb45`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/rocky-cavebiome` | Overworld | `#708089` | `#3F5058` | `#477A8A` | `#092C36` | `#7B935A` | `#5E7C47` |
| `carving/deep` | Overworld | `#626E77` | `#333F47` | `#3E6073` | `#0B212D` | `#71895D` | `#55734B` |
| `carving/rocky-cavebiome-child` | Overworld | `#6B7A84` | `#3B4A53` | `#417083` | `#062733` | `#718E59` | `#547747` |
| `carving/spider-infestation` | Overworld | `#727268` | `#444339` | `#555E4D` | `#1B2015` | `#7B7D5F` | `#636A4C` |
| `carving/rocky-cavebiome` | Underworld | `#131A1F` | `#214B53` | `#537E85` | `#243A40` | `#5B6C6F` | `#748B8D` |
| `carving/deep` | Underworld | `#131B20` | `#204853` | `#537D80` | `#284448` | `#6B8184` | `#687B7D` |
| `carving/rocky-cavebiome-child` | Underworld | `#11191B` | `#214A53` | `#5E9192` | `#23373C` | `#617476` | `#677B7F` |
| `carving/spider-infestation` | Underworld | `#171D21` | `#20282B` | `#AB592E` | `#583027` | `#6A8183` | `#66767A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/rocky-cavebiome`, `carving/rocky-cavebiome-child` | Rocks | `procedural/rocks/cavern/stone-rubble`, `procedural/rocks/cavern/stone-slab`, `procedural/rocks/cavern/stone-spikes` |
| `carving/deep` | Rocks | `procedural/rocks/cavern/stone-rubble`, `procedural/rocks/cavern/stone-spikes` |
| `carving/spider-infestation` | Rocks | `procedural/rocks/cavern/chalk-rubble`, `procedural/rocks/cavern/chalk-spikes` |
|  | Remains | `procedural/remains/scattered-bones` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/deep` | Child-only; [open its page](/iris/biomes/carving/deep) | Deepened cave; `minecraft:stone`, `minecraft:andesite` | Underworld Deepened cave; `minecraft:basalt` |
| `carving/drip-lite` | Also a direct root; [open its page](/iris/biomes/carving/drip-lite) | Dripstone Cavern Child; `minecraft:dripstone_block` | Underworld Dripstone Cavern Child; `minecraft:basalt` |
| `carving/chalk-gardens` | Also a direct root; [open its page](/iris/biomes/carving/chalk-gardens) | Chalk Gardens; `minecraft:calcite`, `minecraft:clay` | Underworld Chalk Gardens; `minecraft:basalt`, `minecraft:soul_soil` |
| `carving/rocky-cavebiome-child` | Child-only | Rocky Hollows Child; `minecraft:andesite`, `minecraft:cobblestone`, `minecraft:stone`, `minecraft:mossy_cobblestone` | Underworld Rocky Hollows Child; `minecraft:basalt`, `minecraft:blackstone` |
| `carving/spider-infestation` | Child-only | Spider Infestation; `minecraft:calcite`, `minecraft:bone_block` | Underworld Spider Infestation; `minecraft:diorite`, `minecraft:bone_block` |

`carving/spider-infestation` branches from the rocky root into a maze of tuff and calcite in Overworld and of basalt and diorite in Underworld. Its child `carving/spider-infestation-child` opens into pockets.

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/rocky-cavebiome-child` | [![Rocky Hollows Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-rocky-cavebiome-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-rocky-cavebiome-child.webp) | [![Rocky Hollows Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-rocky-cavebiome-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-rocky-cavebiome-child.webp) |
| `carving/spider-infestation` | [![Spider Infestation in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-spider-infestation.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-spider-infestation.webp) | [![Spider Infestation in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-spider-infestation.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-spider-infestation.webp) |
| `carving/spider-infestation-child` | [![Spider Infestation Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-spider-infestation-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-spider-infestation-child.webp) | [![Spider Infestation Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-spider-infestation-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-spider-infestation-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave rocky-cavebiome
/iris goto cave drowned-galleries radius=8192 teleport=false
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
