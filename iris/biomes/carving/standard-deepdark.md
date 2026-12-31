---
title: "Global Deep-Dark Band"
description: "Paired atlas entry for the dimension-level standard-deepdark carving biome"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/standard-deepdark` is not selected from any region's `caveBiomes` list. Both dimensions add it through the enabled dimension-level `global-deepdark-band`, which contributes an extra carving pass throughout an absolute world-Y band.

| Overworld | Underworld |
|---|---|
| [![Deepdark City Expanse in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-standard-deepdark.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-standard-deepdark.webp) | [![Deepdark City Expanse in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-standard-deepdark.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-standard-deepdark.webp) |

## Broken Stair

Ledges project from alternating walls at different heights. Gaps at the back lead to narrow bypasses above the deep floor.

Use `/iris goto cave broken-stair` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `BROKEN_STAIR` within world Y `-247..-183`. Its secondary passages use `carving/dark-depths-child`. The structural block is `minecraft:deepslate` in Overworld and `minecraft:basalt` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `standard-deepdark` | `noise/biomes/carving/standard-deepdark` | `shapes/deep/echo-halls` |
| `city-basin` | `noise/biomes/carving/city-basin` | `shapes/deep/city-basin` |
| `city-basin-child` | `noise/biomes/carving/city-basin-child` | `shapes/deep/sunken-aisles` |
| `dark-depths` | `noise/biomes/carving/dark-depths` | `shapes/deep/sculk-wells` |
| `dark-depths-child` | `noise/biomes/carving/dark-depths-child` | `shapes/deep/blind-turns` |
| `standard-deepdark-child` | `noise/biomes/carving/standard-deepdark-child` | `shapes/deep/whisper-slots` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/deep/echo-halls` | 5–7 × 5 | 74 × 26 | Continuous, thickness 9, spacing 29 |
| `shapes/deep/city-basin` | 7–9 × 5 | 82 × 21 | Continuous, thickness 8, spacing 40 |
| `shapes/deep/sunken-aisles` | 5 × 8–10 | 44 × 18 | Continuous, thickness 5, spacing 17 |
| `shapes/deep/sculk-wells` | 4 × 9–13 | 33 × 42 | Variable, thickness 5, spacing 17 |
| `shapes/deep/blind-turns` | 3–5 × 5 | — | — |
| `shapes/deep/whisper-slots` | 3 × 5–7 | 28 × 16 | — |

On Bukkit, use `/iris goto cave shapes/deep/echo-halls` to visit this shape. Add `teleport=false` to print coordinates.

## Dimension-level role

| Pack | Entry id | Nominal world Y | Selection weight |
|------|----------|------------------|------------------|
| Overworld | `global-deepdark-band` | `-250..-175` | Not region-weighted; enabled across the dimension band |
| Underworld | `global-deepdark-band` | `-250..-175` | Not region-weighted; enabled across the dimension band |

The floor stays at Y −250. Seeded noise moves the ceiling by up to 26 blocks either side of Y −175. The parent and child layouts follow that boundary. Smaller patches of regional and deep cave materials meet at the edge.

Both packs enable `varyCaveWalls`. The walls between child biomes bend with height. City Basin keeps broad chambers with shallow recesses. The Dark Depths child combines folded rock with finer Simplex noise and narrow winding tunnels. The Deep Dark child joins smaller pockets with slit passages. To tune a wall, edit the corresponding noise file above. Reduce `detailDensityStyle.zoom` for smaller features or raise `detailWeight` to make them more pronounced.

The last matching dimension root selects the carving band. Its `children` refer to entry IDs, so a nested patch can select its own cave profile within the band. Regional cave profiles still contribute outside this selection.

## Carving profile

**Overworld.** Enabled local cave profile with declared vertical range `6..107`; sample step `2`; surface clearance `14`; surface breaking `disabled`; fluids `disabled`; lava `disabled`; a minimum depth below surface of `60`.

**Underworld.** Enabled local cave profile with declared vertical range `6..107`; sample step `2`; surface clearance `14`; surface breaking `disabled`; fluids `disabled`; lava `disabled`; a minimum depth below surface of `60`.

## Overworld treatment

Derivative `minecraft:deep_dark`; vanilla derivative `minecraft:deep_dark`. Primary cave palette: `minecraft:sculk`, `minecraft:deepslate`. Decorator blocks: `minecraft:sculk_sensor`, `minecraft:sculk_catalyst`, `minecraft:sculk_shrieker`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:warped_wart_block`, `minecraft:basalt`. Decorator blocks: `minecraft:soul_sand`, `minecraft:soul_soil`. Registered biome: `underworld:underworld_carving_standard_deepdark_20f9224a`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/standard-deepdark` | Underworld | `#11191F` | `#1B4745` | `#638D95` | `#263F47` | `#65787E` | `#7E9197` |
| `carving/city-basin` | Underworld | `#0F171A` | `#1B4745` | `#618994` | `#20393C` | `#728588` | `#697A7E` |
| `carving/city-basin-child` | Underworld | `#121A20` | `#1B4745` | `#5E959D` | `#294648` | `#5C6B6F` | `#708789` |
| `carving/dark-depths` | Underworld | `#111A20` | `#1B4745` | `#6696A1` | `#28484C` | `#6C8386` | `#76888E` |
| `carving/dark-depths-child` | Underworld | `#111A1E` | `#1B4745` | `#5D8F9B` | `#2B4349` | `#6A7F84` | `#76888C` |
| `carving/standard-deepdark-child` | Underworld | `#11181C` | `#1B4745` | `#567E83` | `#283E46` | `#6C7E81` | `#66777C` |

In Overworld, `carving/standard-deepdark`, `carving/city-basin`, `carving/city-basin-child`, `carving/dark-depths`, `carving/dark-depths-child`, `carving/standard-deepdark-child` keep the colors of `minecraft:deep_dark`.

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/standard-deepdark`, `carving/standard-deepdark-child` | Rocks | `procedural/rocks/cavern/deepslate-rubble`, `procedural/rocks/cavern/deepslate-slab`, `procedural/rocks/cavern/deepslate-spikes` |
| `carving/city-basin`, `carving/city-basin-child` | Rocks | `procedural/rocks/cavern/deepslate-rubble`, `procedural/rocks/cavern/deepslate-slab` |
| `carving/dark-depths`, `carving/dark-depths-child` | Rocks | `procedural/rocks/cavern/deepslate-spikes`, `procedural/rocks/cavern/deepslate-rubble` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/city-basin` | Child-only | Ancient City Basin; `minecraft:sculk`, `minecraft:deepslate` | Underworld Ancient City Basin; `minecraft:warped_wart_block`, `minecraft:basalt` |
| `carving/city-basin-child` | Child-only descendant of `carving/city-basin` | Ancient City Basin Child; `minecraft:sculk`, `minecraft:deepslate` | Underworld Ancient City Basin Child; `minecraft:warped_wart_block`, `minecraft:basalt` |
| `carving/dark-depths` | Child-only | Deepdark Eroded Faults; `minecraft:obsidian` | Underworld Deepdark Eroded Faults; `minecraft:obsidian` |
| `carving/dark-depths-child` | Child-only descendant of `carving/dark-depths` | Deepdark Eroded Faults Child; `minecraft:obsidian`, `minecraft:blackstone` | Underworld Deepdark Eroded Faults Child; `minecraft:obsidian`, `minecraft:blackstone` |
| `carving/standard-deepdark-child` | Child-only | Deepdark City Expanse Child; `minecraft:sculk`, `minecraft:deepslate` | Underworld Deepdark City Expanse Child; `minecraft:warped_wart_block`, `minecraft:basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/city-basin` | [![Ancient City Basin in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-city-basin.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-city-basin.webp) | [![Ancient City Basin in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-city-basin.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-city-basin.webp) |
| `carving/city-basin-child` | [![Ancient City Basin Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-city-basin-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-city-basin-child.webp) | [![Ancient City Basin Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-city-basin-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-city-basin-child.webp) |
| `carving/dark-depths` | [![Deepdark Eroded Faults in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-dark-depths.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-dark-depths.webp) | [![Deepdark Eroded Faults in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-dark-depths.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-dark-depths.webp) |
| `carving/dark-depths-child` | [![Deepdark Eroded Faults Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-dark-depths-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-dark-depths-child.webp) | [![Deepdark Eroded Faults Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-dark-depths-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-dark-depths-child.webp) |
| `carving/standard-deepdark-child` | [![Deepdark City Expanse Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-standard-deepdark-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-standard-deepdark-child.webp) | [![Deepdark City Expanse Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-standard-deepdark-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-standard-deepdark-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave standard-deepdark
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
