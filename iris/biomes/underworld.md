---
title: "Underworld"
description: "Dimension-wide context for the Iris Underworld biome atlas"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biomes, underworld"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
Underworld reuses the Overworld terrain graph at the same seed and coordinates, then replaces its presentation and ecology with Nether-safe content. It is an open, full-height world rather than a vanilla enclosed Nether, so its biome names describe recognizable terrain families rendered through a Nether material language.

![Drowning Mire in the Underworld pack: the same two arches in dark Nether stone, with red trees and lava below them](https://media.volmitsoftware.com/iris-assets/biomes/underworld.webp)

The [Biome Gallery](/iris/biomes/gallery) has a picture of all 386 biomes.

| Property | Value |
|---|---|
| Built-in pack | Underworld |
| Environment | `NETHER` |
| Terrain mode | `OVERWORLD` |
| Coordinate scale | 1:1 with the paired Overworld seed |
| Build range | Y `-256..512` |
| Logical height | `512` |
| Fluid level | Y `50`, using lava |
| Lighting | Fullbright |
| Upper dimension / Nether roof | None; `upperDimension` is empty |
| Regions | Frozen, Hot, Terralost, Mushroom, Forests, Tundra, The Magnetics, Temperate, Estranged, Tropical, Swamp, Prismatics, The Fallen Lands |
| Dimension carving | `carving/standard-deepdark` from Y `-250..-175` |
| Dimension ores / deposits | 11 independent ore definitions and 10 deposit passes |
| External datapacks | None |

Both packs set `surfaceDetail` to `0` on the generators of flat and gentle land, so plains and woodland floors have no bumps of one or two blocks. Mountains, cliffs and other rocky land keep the value `1`.

## 3D terrain

The paired packs configure 199 active biome profiles and 23 explicit protected identities. Mountain and cliff profiles add shelves, undercuts, and fissures. Wetlands, water basins, and loose dunes keep their height-based terrain. Rivers, ponds and lakes come from hydrology, with the same settings in both packs and each dimension's own fluid.

`fallen/drowning-mire`, `fallen/knuckle-wood`, `fallen/rib-glades`, `fallen/unmet-hills`, `temperate/lush-plains`, `temperate/lush-plains-yellow` and `temperate/stranged-plains` have no `terrain3D` settings. [Terrain shaping](/iris/biomes/terrain-shaping) lists the profile families and protected identities. The per-biome tables give exact amplitudes, feature scales, crack dimensions, and slope gates.

Underworld uses the same hydrology tier, pond, and lake geometry as Overworld, filled with lava, and the same wet and dry climate zones. Both dimensions use `hydrology.density: 0.5` to retain half the eligible water-feature candidates without changing their configured sizes. Shores and banks keep each biome's own layers.

## Foundation and fluids

The dimension rock palette is weighted toward netherrack, with blackstone, basalt, and soul soil mixed through a Simplex distribution. Lava replaces water as the dimension fluid. Both packs disable standalone cave aquifers. Underworld defines a single `lava` hydrology fluid and fills every stream, river, pond and lake with it. Individual biomes can override their surface, wall, cave, and object materials; the paired atlas entries list those local treatments rather than reducing every biome to the dimension defaults.

Stream, river, pond, and lake beds use blackstone, basalt, netherrack, and soul soil with weights `4`, `3`, `2`, and `1`. Their bed palettes use `SIMPLEX` with `style.zoom: 0.125` and `zoom: 1`. Edit `tiers[].materials.bed` and `ponds.materials.bed` to configure the mix and patch pattern. Lava beds have no aquatic decorators. See [Hydrology](/iris/36-rivers#materials).

## Biomes and ecology

Underworld keeps the paired biome load keys and terrain geometry, but it changes display names, Minecraft derivatives, custom biome color and ambience, surface palettes, objects, decorators, spawners, loot context, and other ecology. Most surface entries add Nether surface and cave spawners. The actual derivative and owned content are recorded per page because a generic “Nether version” label would hide meaningful differences.

The thirteen regions and the global Deep Dark band remain recognizable at the same coordinates as Overworld. Floating islands also keep their geometry. Nine floating entries belong to Magnetics, two to Rough Plains, and one to Cherry Grove; their materials and decoration are translated for Underworld.

## Structures and terrain parity

Underworld does not copy Overworld ores, deposits, palettes, or colors. Those systems are intentionally independent. It imports no features of Minecraft and generates no Minecraft structures, see [What the built-in packs keep](/iris/22-native-structures-datapacks#what-the-built-in-packs-keep). The towns, castles, dungeons and other [generated structures](/iris/46-overworld-structures#in-underworld) share their keys and placements with Overworld and are built of Nether materials. Terrain shape, selection geometry, child layout, cave shapes, and floating-island geometry follow Overworld. Procedural objects have the same keys, shapes, chances, seeds and support settings, with Nether materials.

Frozen surface decorations use compact crooked spires, drift boulders, shard fans, frost blooms, and sprigs. Soul forms use soul soil and bone. Blackstone forms use blackstone and crying obsidian.

The active biome keys, region display names, selector lists, and rarity weights match Overworld. Estranged uses the same shore heights, shore scale, and shore list. Hydrology geometry and rainfall policies also match. Fluids, bed materials, and aquatic plants retain their dimension-specific settings.

Return to [44 - Biome Catalog](/iris/44-biome-catalog) or compare [Overworld](/iris/biomes/overworld).
