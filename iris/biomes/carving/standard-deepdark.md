---
title: "Global Deep-Dark Band"
description: "Paired atlas entry for the dimension-level standard-deepdark carving biome"
published: true
date: 2026-12-21T04:15:19.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/standard-deepdark` is not selected from any region's `caveBiomes` list. Both dimensions add it through the enabled dimension-level `global-deepdark-band`, which contributes an extra carving pass throughout an absolute world-Y band.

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
| `shapes/deep/echo-halls` | 5–7 × 5 | 46 × 22 | Continuous, thickness 7, spacing 24 |
| `shapes/deep/city-basin` | 7–9 × 5 | 55 × 16 | Continuous, thickness 6, spacing 31 |
| `shapes/deep/sunken-aisles` | 5 × 8–10 | 29 × 14 | Continuous, thickness 4, spacing 13 |
| `shapes/deep/sculk-wells` | 4 × 9–13 | 22 × 32 | Variable, thickness 4, spacing 13 |
| `shapes/deep/blind-turns` | 3–5 × 5 | — | — |
| `shapes/deep/whisper-slots` | 3 × 5–7 | 19 × 12 | — |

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

Derivative `minecraft:deep_dark`; vanilla derivative `minecraft:deep_dark`. Primary cave palette: `minecraft:sculk`, `minecraft:deepslate`. Decorator blocks: `minecraft:sculk_sensor`, `minecraft:sculk_catalyst`, `minecraft:sculk_shrieker`. Object set: `clutter/stoneclutt1`, `clutter/stoneclutt2`, `clutter/stoneclutt3`, `clutter/stoneclutt4`, `clutter/stoneclutt5`, `clutter/stoneclutt6`, `clutter/stoneclutt7`, `clutter/rock1`, and 10 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:warped_wart_block`, `minecraft:basalt`. Decorator blocks: `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:crying_obsidian`. Object set: `underworld/soul/clutter/stoneclutt1`, `underworld/soul/clutter/stoneclutt2`, `underworld/soul/clutter/stoneclutt3`, `underworld/soul/clutter/stoneclutt4`, `underworld/soul/clutter/stoneclutt5`, `underworld/soul/clutter/stoneclutt6`, `underworld/soul/clutter/stoneclutt7`, `underworld/soul/clutter/rock1`, and 10 more. Custom registered biome id: `underworld_carving_standard_deepdark_20f9224a`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/city-basin` | Child-only | Ancient City Basin; `minecraft:sculk`, `minecraft:deepslate` | Underworld Ancient City Basin; `minecraft:warped_wart_block`, `minecraft:basalt` |
| `carving/city-basin-child` | Child-only descendant of `carving/city-basin` | Ancient City Basin Child; weighted `minecraft:sculk` and `minecraft:deepslate` | Underworld Ancient City Basin Child; weighted `minecraft:warped_wart_block` and `minecraft:basalt` |
| `carving/dark-depths` | Child-only | Deepdark Eroded Faults; `minecraft:obsidian`, `minecraft:deepslate`, `minecraft:black_concrete` | Underworld Deepdark Eroded Faults; `minecraft:obsidian`, `minecraft:basalt`, `minecraft:blackstone` |
| `carving/dark-depths-child` | Child-only descendant of `carving/dark-depths` | Deepdark Eroded Faults Child; weighted `minecraft:obsidian` and `minecraft:blackstone` | Underworld Deepdark Eroded Faults Child; the same weighted `minecraft:obsidian` and `minecraft:blackstone` treatment |
| `carving/standard-deepdark-child` | Child-only | Deepdark City Expanse Child; `minecraft:sculk`, `minecraft:deepslate` | Underworld Deepdark City Expanse Child; `minecraft:warped_wart_block`, `minecraft:basalt` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave standard-deepdark
/iris what biome
/iris edit biome carving/standard-deepdark
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
