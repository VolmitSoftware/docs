---
title: "Chalk Gardens — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/chalk-gardens"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/chalk-gardens` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Chalk Gardens in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-chalk-gardens.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-chalk-gardens.webp) | [![Chalk Gardens in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-chalk-gardens.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-chalk-gardens.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `chalk-gardens` | `noise/shared/stone/veined-caverns` | `shapes/stone/terraced-gardens` |
| `chalk-gardens-child` | `noise/biomes/carving/chalk-gardens-child` | `shapes/stone/chalk-courts` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/terraced-gardens` | 6–8 × 4 | 54 × 17 | Continuous, spacing 22 |
| `shapes/stone/chalk-courts` | 4 × 4–6 | 36 × 16 | Continuous, spacing 17 |

On Bukkit, use `/iris goto cave shapes/stone/terraced-gardens` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `terralost` | `carving/chalk-gardens` | 300 | 1300 |
| `temperate` | `carving/chalk-gardens` | 400 | 2750 |
| `estranged` | `carving/chalk-gardens` | 400 | 2750 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:calcite`, `minecraft:clay`, `minecraft:diorite`, `minecraft:deepslate`. Decorator blocks: `minecraft:small_dripleaf`, `minecraft:glow_lichen`. Registered biome: `overworld:carving_chalk_gardens`.

The root uses the [Travertine Gardens formations](/iris/biomes/carving/travertine-gardens#decoration-settings): calcite banks 2 to 5 blocks high, hanging calcite pendants, mushrooms and calcite clusters. They keep their size in ordinary noise caves and in authored rooms.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:soul_soil`, `minecraft:quartz_block`. Decorator blocks: `minecraft:nether_sprouts`. Registered biome: `underworld:underworld_carving_chalk_gardens_d73335c3`.

The corresponding root formations use quartz and calcite, with warped nylium and warped fungi. Their chances and sizes match the Overworld forms.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/chalk-gardens` | Overworld | `#9BA99C` | `#697668` | `#8AB9B4` | `#2A4745` | `#89AA77` | `#6F9567` |
| `carving/chalk-gardens-child` | Overworld | `#94A398` | `#627064` | `#80AFAE` | `#244241` | `#7FA477` | `#659066` |
| `carving/chalk-gardens` | Underworld | `#131C1F` | `#28534E` | `#568182` | `#273F42` | `#5C6C71` | `#7B9397` |
| `carving/chalk-gardens-child` | Underworld | `#131C1E` | `#265150` | `#62949D` | `#244143` | `#6C8086` | `#7C9195` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/chalk-gardens` | Fungi | `procedural/fungi/carving/bank-fungi`, `procedural/fungi/carving/small-bank-fungi` |
|  | Rocks | `procedural/rocks/cavern/chalk-rubble` |
|  | Formations | `procedural/formations/carving/travertine-banks`, `procedural/formations/carving/travertine-pendants` |
|  | Crystals | `procedural/crystals/carving/calcite-blossoms`; `procedural/crystals/geodes/amethyst-shards` |
| `carving/chalk-gardens-child` | Rocks | `procedural/rocks/cavern/chalk-rubble` |
|  | Crystals | `procedural/crystals/geodes/amethyst-shards` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/chalk-gardens-child` | Child-only | Chalk Gardens Child; `minecraft:calcite`, `minecraft:clay`, `minecraft:sandstone` | Underworld Chalk Gardens Child; `minecraft:basalt`, `minecraft:soul_soil`, `minecraft:smooth_basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/chalk-gardens-child` | [![Chalk Gardens Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-chalk-gardens-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-chalk-gardens-child.webp) | [![Chalk Gardens Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-chalk-gardens-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-chalk-gardens-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave chalk-gardens
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
