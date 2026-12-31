---
title: "Biome Atlas: Rib Glades"
description: "Iris biome atlas entry for fallen/rib-glades in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

`fallen/rib-glades` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Soft meadows lie between groves of oak and birch. The bones of something as large as the hands lie in the grass: rib cages to walk through, spines that arch out of the ground, and a pelvis with trees in it.

| Overworld | Underworld |
|---|---|
| [![Rib Glades in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-rib-glades.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-rib-glades.webp) | [![Rib Glades in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-rib-glades.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-rib-glades.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 2 | 0.5 | 10.00% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 2 | 0.5 | 10.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (3..34); combined authored contribution `3..34` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `1.8`, `pondDensity` `2`, `wetness.min` `0.6`.

Brooks and ponds lie in the bowls, and dry climate zones cannot dry them out completely. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_rib_glades`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:moss_block`, `minecraft:coarse_dirt`, `minecraft:gravel`; 2-4 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`. Wall palette: `minecraft:andesite`, `minecraft:stone`, `minecraft:tuff`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:moss_carpet`, `minecraft:oxeye_daisy`, `minecraft:azure_bluet`, `minecraft:lily_of_the_valley`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

Minecraft 1.21.1 has no pale garden. The biome uses `minecraft:dark_forest` there.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_fallen_rib_glades`.
- **Surface:** 1 block: `minecraft:soul_soil`, `minecraft:soul_sand`, `minecraft:tuff`, `minecraft:basalt`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:tuff`, `minecraft:smooth_basalt`. Wall palette: `minecraft:tuff`, `minecraft:basalt`, `minecraft:smooth_basalt`.
- **Ground cover:** `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#ACB6B9` | `#C8C8BD` | `#6F9090` | `#3B5555` | `#99A578` | `#80935F` |
| Underworld | `#120F0D` | `#3C342C` | `#B0541C` | `#4C1E0E` | `#8A8068` | `#948A70` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Kind | Objects |
|---|---|
| Trees, Overworld | `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/field-oak`, `procedural/trees/temperate/young-clump-birch`; `procedural/trees/swamp/young-wayward-oak`; `procedural/fallen/trees/crooked-sapling` |
| Trees, Underworld | `procedural/trees/temperate/young-clump-birch`; `procedural/trees/swamp/young-wayward-oak` |
| Undergrowth, Overworld | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log`; `procedural/undergrowth/tundra/sword-fern` |
| Undergrowth, Underworld | `procedural/undergrowth/tundra/sword-fern` |
| Hands and bones | `procedural/fallen/bones/`: `rib-hall`, `rib-gate`, `spine-ridge`, `spine-bridge`, `pelvis`, `shoulder-blade`, `long-bone`, `finger-bones`, `lone-rib` |

## Great hands

The biome has no hands of its own. The region can place `generated/fallen/two-hands` here, two arms that reach for each other. See [Great hands](/iris/46-overworld-structures#great-hands).

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/rib-glades
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
