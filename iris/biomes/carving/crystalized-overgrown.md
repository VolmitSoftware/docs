---
title: "Crystalized Overgrown — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/crystalized-overgrown"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/crystalized-overgrown` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Crystalized Overgrown in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-crystalized-overgrown.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-crystalized-overgrown.webp) | [![Crystalized Overgrown in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-crystalized-overgrown.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-crystalized-overgrown.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `crystalized-overgrown` | `noise/shared/crystal/geode-caverns` | `shapes/crystal/hanging-gardens` |
| `crystalized-overgrown-child` | `noise/biomes/carving/crystalized-overgrown-child` | `shapes/crystal/bloom-pockets` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/crystal/hanging-gardens` | 5–7 × 6 | 54 × 32 | Variable, spacing 21 |
| `shapes/crystal/bloom-pockets` | 4 × 3 | 30 × 16 | — |

On Bukkit, use `/iris goto cave shapes/crystal/hanging-gardens` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `mushroom` | `carving/crystalized-overgrown` | 350 | 1300 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:amethyst_block`, `minecraft:moss_block`, `minecraft:azalea_leaves`. Decorator blocks: `minecraft:small_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:large_amethyst_bud`, `minecraft:azalea_leaves`, `minecraft:cave_vines_plant`. Registered biome: `overworld:carving_crystalized_overgrown`.

The root and child also carry patchy ceiling leaf curtains, bounded berry-vine strands, hanging amethyst rosettes and small moss root overhangs. Curtains scale to 15–35% of the local opening with a ten-block cap; vines scale to 10–30% with a twelve-block cap. Ceiling rosettes are 7 to 10 blocks high in the root and 5 to 8 in the child, with chunk chance `0.16` and two attempts. Root overhangs use chance `0.07` and hang 7 to 10 blocks. The Overworld ceiling treatment remains one block thick.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:obsidian`, `minecraft:polished_blackstone`, `minecraft:amethyst_block`. Decorator blocks: `minecraft:warped_wart_block`, `minecraft:weeping_vines_plant`. Registered biome: `underworld:underworld_carving_crystalized_overgrown_faafdba5`.

Matching canopy rosettes use amethyst and Nether wart blocks. Warped-wart overhangs replace moss roots, and Nether canopy and vine materials retain the same scale limits.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/crystalized-overgrown` | Overworld | `#9783A5` | `#645274` | `#867DB6` | `#312A4D` | `#689A72` | `#528865` |
| `carving/crystalized-overgrown-child` | Overworld | `#947C9C` | `#614C6C` | `#8272AA` | `#2F2446` | `#5F9472` | `#498365` |
| `carving/crystalized-overgrown` | Underworld | `#10171A` | `#284C5B` | `#60959F` | `#274349` | `#67797C` | `#6D7F82` |
| `carving/crystalized-overgrown-child` | Underworld | `#12191D` | `#284A5B` | `#609A9E` | `#283D43` | `#5A6C70` | `#7E9598` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/crystalized-overgrown` | Undergrowth | `procedural/undergrowth/cave/moss-pillows` |
|  | Formations | `procedural/formations/carving/root-overhang` |
|  | Crystals | `procedural/crystals/carving/canopy-crystals`; `procedural/crystals/geodes/amethyst-shards`, `procedural/crystals/geodes/geode` |
| `carving/crystalized-overgrown-child` | Undergrowth | `procedural/undergrowth/cave/moss-pillows` |
|  | Formations | `procedural/formations/carving/root-overhang` |
|  | Crystals | `procedural/crystals/carving/small-canopy-crystals`; `procedural/crystals/geodes/amethyst-shards`, `procedural/crystals/geodes/geode` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/crystalized-overgrown-child` | Child-only | Crystalized Overgrown Child; `minecraft:amethyst_block`, `minecraft:budding_amethyst` | Underworld Crystalized Overgrown Child; `minecraft:obsidian`, `minecraft:polished_blackstone`, `minecraft:amethyst_block` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/crystalized-overgrown-child` | [![Crystalized Overgrown Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-crystalized-overgrown-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-crystalized-overgrown-child.webp) | [![Crystalized Overgrown Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-crystalized-overgrown-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-crystalized-overgrown-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave crystalized-overgrown
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
