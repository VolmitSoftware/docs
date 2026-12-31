---
title: "Dripstone Cavern Child — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/drip-lite"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/drip-lite` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Dripstone Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-drip-lite.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-drip-lite.webp) | [![Dripstone Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-drip-lite.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-drip-lite.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `drip-lite` | `noise/shared/stone/veined-caverns` | `shapes/stone/drip-ledges` |
| `drip-lite-child` | `noise/biomes/carving/drip-lite-child` | `shapes/stone/soda-straws` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/drip-ledges` | 6–8 × 4 | 48 × 16 | Variable, spacing 23 |
| `shapes/stone/soda-straws` | 4 × 4 | 26 × 18 | Variable, spacing 10 |

On Bukkit, use `/iris goto cave shapes/stone/drip-ledges` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `mushroom` | `carving/drip-lite` | 150 | 1300 |
| `swamp` | `carving/drip-lite` | 150 | 1400 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:dripstone_block`. Decorator blocks: `minecraft:pointed_dripstone`. Registered biome: `overworld:carving_drip_lite`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`. Decorator blocks: `minecraft:basalt`. Registered biome: `underworld:underworld_carving_drip_lite_28b4a46a`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/drip-lite` | Overworld | `#8E7D6E` | `#5D4C3F` | `#557D7B` | `#142E2D` | `#8F905D` | `#757D4C` |
| `carving/drip-lite-child` | Overworld | `#867768` | `#574738` | `#4C7475` | `#0E292A` | `#858B5B` | `#6B784A` |
| `carving/drip-lite` | Underworld | `#111B20` | `#224D4B` | `#588B93` | `#273F47` | `#6B7E82` | `#7B9294` |
| `carving/drip-lite-child` | Underworld | `#12181C` | `#1F4B4C` | `#547E85` | `#253C42` | `#617478` | `#798F91` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/drip-lite`, `carving/drip-lite-child` | Rocks | `procedural/rocks/cavern/dripstone-rubble`, `procedural/rocks/cavern/dripstone-slab`, `procedural/rocks/cavern/dripstone-spikes` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/drip-lite-child` | Child-only | Dripstone Cavern Child Child; `minecraft:dripstone_block`, `minecraft:stone` | Underworld Dripstone Cavern Child Child; `minecraft:basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/drip-lite-child` | [![Dripstone Cavern Child Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-drip-lite-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-drip-lite-child.webp) | [![Dripstone Cavern Child Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-drip-lite-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-drip-lite-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave drip-lite
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
