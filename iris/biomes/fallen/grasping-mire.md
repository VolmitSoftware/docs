---
title: "Biome Atlas: Grasping Mire"
description: "Iris biome atlas entry for fallen/grasping-mire in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

`fallen/grasping-mire` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

A flat wet fen of mud, moss and many ponds. Alders and willows stand on the low banks. Hands of mangrove wood and mud reach out of the ground, and a few long arms rise above the reeds.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`fen` makes level shelves with small soft mounds. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `fen` (3..12); combined authored contribution `3..12` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `2`, `pondDensity` `5`, `climateZones` `false`.

The mire has the densest ponds of the region and keeps them in every climate zone. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:mangrove_swamp`; native-structure derivative `minecraft:swamp`; custom identities `fallen_grasping_mire`.
- **Surface:** 1 block: `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:mud`, `minecraft:rooted_dirt`; 2-4 blocks: `minecraft:mud`, `minecraft:rooted_dirt`; 5-12 blocks: `minecraft:tuff`, `minecraft:stone`. Wall palette: `minecraft:tuff`, `minecraft:stone`, `minecraft:mossy_cobblestone`, `minecraft:mud`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:blue_orchid`, `minecraft:firefly_bush`, `minecraft:brown_mushroom`.
- **Added spawns:** `minecraft:drowned`, `minecraft:bogged`, `minecraft:slime`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_fallen_grasping_mire`.
- **Surface:** 1 block: `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:blackstone`; 2-4 blocks: `minecraft:soul_soil`; 5-12 blocks: `minecraft:soul_soil`, `minecraft:basalt`, `minecraft:blackstone`. Wall palette: `minecraft:soul_soil`, `minecraft:basalt`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B5AFA6` | `#C0B8AC` | `#8A7A62` | `#544636` | `#9A9470` | `#8C8664` |
| Underworld | `#160F0B` | `#33261E` | `#B0541C` | `#4C1E0E` | `#6B5240` | `#745A46` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Recipes |
|---|---|
| Trees | `procedural/trees/swamp/`: `shore-alder`, `young-curtain-willow`, `curtain-willow`, `young-wayward-oak`; `procedural/fallen/trees/mourner`, `procedural/fallen/trees/handed-willow` |
| Undergrowth | `procedural/undergrowth/swamp/`: `sallow`, `reed-bed`, `rotten-stump`, `bog-log`; `procedural/undergrowth/temperate/bramble-thicket` |
| Hands and bones | `procedural/fallen/mire/`: `raised-open-hand`, `branching-hand`, `winding-arm`, `bare-boned-arm`, `grove-of-arms`, `begging-arm`, `crooked-arm`, `beckoning-hand`, `rising-hand`, `standing-hand`, `crawling-hand`, `dragging-arm`, `buried-fist`, `child-skull`, `small-hands`, `small-fingers` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/grasping-mire
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
