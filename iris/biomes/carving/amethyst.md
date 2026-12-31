---
title: "Amethyst Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/amethyst"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/amethyst` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Ordinary Overworld geodes come from [vanilla placed features](/iris/35-vanilla-passthrough). Look for smooth basalt around calcite and budding amethyst. These small geodes can form outside Terralost. The cave command below locates the large Terralost gallery.

| Overworld | Underworld |
|---|---|
| [![Amethyst Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-amethyst.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-amethyst.webp) | [![Amethyst Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-amethyst.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-amethyst.webp) |

## Hollow Geode

Follow the narrow breach into a large spherical shell and a smaller side geode. Amethyst clusters point inward in Overworld. Underworld has a quartz lining and an obsidian core.

Use `/iris goto cave hollow-geode` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `GEODE` within world Y `-154..-30`. Its secondary passages use `carving/amethyst-child`. The structural block is `minecraft:calcite` in Overworld and `minecraft:obsidian` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `amethyst` | `noise/shared/crystal/geode-caverns` | `shapes/crystal/geode-galleries` |
| `amethyst-child` | `noise/biomes/carving/amethyst-child` | `shapes/crystal/crystal-needles` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/crystal/geode-galleries` | 4 × 4 | 34–56 × 24 | — |
| `shapes/crystal/crystal-needles` | 4 × 5 | 30 × 38 | Variable, thickness 3, spacing 14 |

On Bukkit, use `/iris goto cave shapes/crystal/geode-galleries` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `terralost` | `carving/amethyst` | 350 | 1300 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:amethyst_block`, `minecraft:budding_amethyst`, `minecraft:deepslate`. Decorator blocks: `minecraft:amethyst_cluster`, `minecraft:small_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:large_amethyst_bud`. Registered biome: `overworld:carving_amethyst`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:obsidian`, `minecraft:polished_blackstone`, `minecraft:amethyst_block`. Registered biome: `underworld:underworld_carving_amethyst_c079f51d`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/amethyst` | Overworld | `#796C96` | `#483D66` | `#706BAC` | `#27224A` | `#608C74` | `#4C7A66` |
| `carving/amethyst-child` | Overworld | `#77658D` | `#46375E` | `#6D60A1` | `#251C43` | `#598672` | `#457464` |
| `carving/amethyst` | Underworld | `#10151A` | `#234856` | `#578186` | `#2D484B` | `#6A7E81` | `#7A9496` |
| `carving/amethyst-child` | Underworld | `#11181E` | `#244756` | `#567F89` | `#243C3E` | `#6C8086` | `#687B80` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/amethyst`, `carving/amethyst-child` | Rocks | `procedural/rocks/cavern/chalk-rubble` |
|  | Crystals | `procedural/crystals/geodes/amethyst-shards`, `procedural/crystals/geodes/geode`, `procedural/crystals/geodes/great-geode` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/amethyst-child` | Child-only | Amethyst Cavern Child; `minecraft:amethyst_block`, `minecraft:budding_amethyst`, `minecraft:calcite`, `minecraft:deepslate`, `minecraft:tuff` | Underworld Amethyst Cavern Child; `minecraft:obsidian`, `minecraft:polished_blackstone`, `minecraft:amethyst_block` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/amethyst-child` | [![Amethyst Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-amethyst-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-amethyst-child.webp) | [![Amethyst Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-amethyst-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-amethyst-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave amethyst
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
