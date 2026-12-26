---
title: "Biome Atlas: Finger Forest"
description: "Iris biome atlas entry for fallen/finger-forest in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

`fallen/finger-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

A closed oak forest in which thin hands and arms stand among the trunks. They are built of pale oak and moss, so from a distance they pass for trees. A few real trees join in: the handed beech holds hands in its crown, the finger poplar has knuckles, and the leaves of the hair willow hang from a skull.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (6..30); combined authored contribution `6..30` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `1.6`, `pondDensity` `2`, `wetness.min` `0.5`.

Streams run between the trees, and ponds collect in the hollows. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_finger_forest`.
- **Surface:** 1 block: `minecraft:pale_moss_block`, `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`; 6-16 blocks: `minecraft:tuff`, `minecraft:stone`. Wall palette: `minecraft:tuff`, `minecraft:stone`, `minecraft:andesite`, `minecraft:pale_moss_block`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:lily_of_the_valley`, `minecraft:azure_bluet`, `minecraft:closed_eyeblossom`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_fallen_finger_forest`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`, `minecraft:soul_soil`; 2-4 blocks: `minecraft:netherrack`; 6-16 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:warped_fungus`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B9BBB6` | `#C2C4BD` | `#7E8E8A` | `#4B5A56` | `#869A6C` | `#7C9266` |
| Underworld | `#081E20` | `#123236` | `#B5561C` | `#50200F` | `#2B8F8A` | `#2F9A90` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Recipes |
|---|---|
| Trees | `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/old-oak`, `procedural/trees/temperate/young-clump-birch`; `procedural/trees/swamp/wayward-oak`, `procedural/trees/swamp/young-wayward-oak`, `procedural/trees/swamp/young-curtain-willow`; `procedural/trees/mountain/young-hemlock`; `procedural/fallen/trees/`: `handed-beech`, `finger-poplar`, `mourner`, `hair-willow` |
| Undergrowth | `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/root-arches`; `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log`, `procedural/undergrowth/temperate/windthrown-oak` |
| Hands and bones | `procedural/fallen/forest/`: `branching-hand`, `tree-of-hands`, `braided-arms`, `arm-bearing-arms`, `thin-overhanging-claw`, `winding-arm`, `many-fingered-hand`, `old-raised-hand`, `embracing-arms`, `young-raised-hand`, `two-armed-stem`, `three-armed-stem`, `thin-bowed-hand`, `striding-arm`, `closing-claws`, `cage-of-claws`, `pointing-hand`, `lone-claw`, `long-fingertips`, `root-hand`, `rooted-skull`, `small-hands`, `small-fingers` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/finger-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
