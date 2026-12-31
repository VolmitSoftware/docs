---
title: "Deepened cave — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/deep"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/deep` is a child of [Rocky Cavebiome](/iris/biomes/carving/rocky-cavebiome) in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Deepened cave in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deep.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deep.webp) | [![Deepened cave in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deep.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deep.webp) |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `deep` | `noise/shared/stone/veined-caverns` | `shapes/stone/vaults` |
| `deep-child` | `noise/biomes/carving/deep-child` | `shapes/stone/keyholes` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/vaults` | 5–7 × 5 | 57 × 21 | Continuous, spacing 25 |
| `shapes/stone/keyholes` | 3 × 7–9 | 24 × 22 | — |

On Bukkit, use `/iris goto cave shapes/stone/vaults` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role

No region lists `carving/deep`. `carving/rocky-cavebiome` selects it through its `children` in both packs, so it appears wherever that root does. See [cave weights](/iris/12-regions).

## Terrain and generator

No surface generator band is declared; this biome supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:deep_dark`; vanilla derivative `minecraft:deep_dark`. Primary cave palette: `minecraft:stone`, `minecraft:andesite`. Registered biome: `overworld:carving_deep`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`. Registered biome: `underworld:underworld_carving_deep_7a89cdd0`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/deep` | Overworld | `#626E77` | `#333F47` | `#3E6073` | `#0B212D` | `#71895D` | `#55734B` |
| `carving/deep-child` | Overworld | `#5D6771` | `#2F3942` | `#39566C` | `#081B28` | `#67845C` | `#4C6D4A` |
| `carving/deep` | Underworld | `#131B20` | `#204853` | `#537D80` | `#284448` | `#6B8184` | `#687B7D` |
| `carving/deep-child` | Underworld | `#12191E` | `#1F4652` | `#538687` | `#273F47` | `#607375` | `#708286` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/deep`, `carving/deep-child` | Rocks | `procedural/rocks/cavern/stone-rubble`, `procedural/rocks/cavern/stone-spikes` |

## Child and floating variants

These variants are reached through this biome; they are not regional slots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/deep-child` | Child-only | Deepened cave Child; `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff` | Underworld Deepened cave Child; `minecraft:basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/deep-child` | [![Deepened cave Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-deep-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-deep-child.webp) | [![Deepened cave Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-deep-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-deep-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave deep
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
