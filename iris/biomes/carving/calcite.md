---
title: "Calcite Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/calcite"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/calcite` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Calcite Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-calcite.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-calcite.webp) | [![Calcite Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-calcite.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-calcite.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `calcite` | `noise/shared/crystal/geode-caverns` | `shapes/crystal/marble-shelves` |
| `calcite-child` | `noise/biomes/carving/calcite-child` | `shapes/crystal/chalk-flutes` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/crystal/marble-shelves` | 8–10 × 4 | 62 × 14 | Continuous, spacing 30 |
| `shapes/crystal/chalk-flutes` | 3 × 8–10 | 26 × 20 | — |

On Bukkit, use `/iris goto cave shapes/crystal/marble-shelves` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `frozen` | `carving/calcite` | 250 | 1550 |
| `terralost` | `carving/calcite` | 250 | 1300 |
| `tundra` | `carving/calcite` | 600 | 1900 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:calcite`, `minecraft:diorite`, `minecraft:tuff`. Decorator blocks: `minecraft:calcite`. Registered biome: `overworld:carving_calcite`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:quartz_block`. Decorator blocks: `minecraft:basalt`. Registered biome: `underworld:underworld_carving_calcite_aee5eee4`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/calcite` | Overworld | `#9BA7AA` | `#677477` | `#87B0B5` | `#294446` | `#8EA789` | `#779277` |
| `carving/calcite-child` | Overworld | `#95A1A5` | `#626E72` | `#7EA7AE` | `#243E43` | `#86A186` | `#6F8C74` |
| `carving/calcite` | Underworld | `#11191E` | `#265253` | `#639EA0` | `#273F47` | `#697D80` | `#788D94` |
| `carving/calcite-child` | Underworld | `#141B20` | `#265153` | `#5F929A` | `#273F47` | `#5C6C71` | `#7D9397` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/calcite`, `carving/calcite-child` | Rocks | `procedural/rocks/cavern/chalk-rubble`, `procedural/rocks/cavern/chalk-slab`, `procedural/rocks/cavern/chalk-spikes` |
|  | Crystals | `procedural/crystals/geodes/amethyst-shards` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/calcite-child` | Child-only | Calcite Cavern Child; `minecraft:calcite`, `minecraft:diorite`, `minecraft:stone` | Underworld Calcite Cavern Child; `minecraft:basalt`, `minecraft:quartz_block` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/calcite-child` | [![Calcite Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-calcite-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-calcite-child.webp) | [![Calcite Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-calcite-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-calcite-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave calcite
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
