---
title: "Polarity Grotto — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/polarity-grotto"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/polarity-grotto` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Polarity Grotto in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-polarity-grotto.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-polarity-grotto.webp) | [![Polarity Grotto in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-polarity-grotto.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-polarity-grotto.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `polarity-grotto` | `noise/biomes/carving/polarity-grotto` | `shapes/magnetic/pole-pairs` |
| `polarity-grotto-child` | `noise/biomes/carving/polarity-grotto` | `shapes/magnetic/pole-shadows` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/magnetic/pole-pairs` | 4 × 8–12 | 36 × 32 | Variable, spacing 17 |
| `shapes/magnetic/pole-shadows` | 5–7 × 3 | 33 × 12 | — |

On Bukkit, use `/iris goto cave shapes/magnetic/pole-pairs` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `magnetics` | `carving/polarity-grotto` | 123 | 344 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `9`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `9`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `9`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `9`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:moss_block`, `minecraft:rooted_dirt`, `minecraft:andesite`, `minecraft:tuff`, `minecraft:mossy_cobblestone`, `minecraft:stone`. Registered biome: `overworld:carving_polarity_grotto`.

## Underworld treatment

Derivative `minecraft:warped_forest`; vanilla derivative `minecraft:warped_forest`. Primary cave palette: `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:basalt`, `minecraft:blackstone`. Registered biome: `underworld:underworld_carving_polarity_grotto`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#578082` | `#255050` | `#337D8A` | `#022D34` | `#63946C` | `#497F5D` |
| Underworld | `#031A1C` | `#02353A` | `#307672` | `#022B29` | `#467D76` | `#50867C` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Undergrowth | `procedural/undergrowth/cave/green-fiddleheads`, `procedural/undergrowth/cave/moss-pillows` |
| Rocks | `procedural/rocks/magnetic/ferro-bloom` |

## Child and floating variants

`carving/polarity-grotto-child` is selected through its parent. Its Overworld walls use `deepslate`, `tuff`, `polished_basalt`, `chiseled_deepslate`. Underworld walls use `blackstone`, `soul_soil`, `basalt`, `obsidian`. Both use `procedural/formations/carving/flux-fissure`.

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/polarity-grotto-child` | [![Pole Shadows in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-polarity-grotto-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-polarity-grotto-child.webp) | [![Pole Shadows in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-polarity-grotto-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-polarity-grotto-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave polarity-grotto
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
