---
title: "Biome Atlas: Drowned Hands"
description: "Iris biome atlas entry for fallen/drowned-hands in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

`fallen/drowned-hands` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

A marsh that lies partly under the water line. Fingers and claws break the surface between reeds, sallows and driftwood. Curtain willows grow on the banks that stay dry.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`marsh` makes level ground with shallow channels that split and join again. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `marsh` (-9..4); combined authored contribution `-9..4` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `streams` `BLOCK`, `ponds` `BLOCK`.

The marsh takes its water from the sea level, so it starts no streams and ponds of its own. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:swamp`; custom identities `fallen_drowned_hands`.
- **Surface:** 1 block: `minecraft:mud`, `minecraft:moss_block`, `minecraft:gravel`, `minecraft:clay`; 2-4 blocks: `minecraft:mud`, `minecraft:clay`, `minecraft:dirt`; 6-14 blocks: `minecraft:stone`, `minecraft:tuff`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:bush`, `minecraft:seagrass`, `minecraft:lily_pad`.
- **Added spawns:** `minecraft:drowned`, `minecraft:bogged`, `minecraft:slime`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_fallen_drowned_hands`.
- **Surface:** 1 block: `minecraft:blackstone`, `minecraft:gravel`, `minecraft:soul_soil`, `minecraft:basalt`; 2-4 blocks: `minecraft:blackstone`, `minecraft:basalt`; 6-14 blocks: `minecraft:basalt`, `minecraft:blackstone`. Wall palette: `minecraft:basalt`, `minecraft:blackstone`, `minecraft:smooth_basalt`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A3ADAE` | `#AEB7B6` | `#5A7D7A` | `#2E4746` | `#7C8C70` | `#6F8066` |
| Underworld | `#1C0C08` | `#3A1A12` | `#E06A1C` | `#702408` | `#4E3A34` | `#5A443C` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Recipes |
|---|---|
| Trees | `procedural/trees/swamp/curtain-willow`, `procedural/trees/swamp/young-curtain-willow`, `procedural/trees/swamp/shore-alder`; `procedural/fallen/trees/handed-willow`, `procedural/fallen/trees/crooked-sapling` |
| Undergrowth | `procedural/undergrowth/swamp/reed-bed`, `procedural/undergrowth/swamp/sallow`, `procedural/undergrowth/swamp/rotten-stump`; `procedural/undergrowth/shore/driftwood` |
| Hands and bones | `procedural/fallen/coast/`: `raised-claw`, `towering-arm`, `overhanging-claw`, `sweeping-arm`, `closing-claws`, `limp-hand`, `crooked-arm`, `maimed-hand`, `fingertips`, `beast-skull`, `rib-cage`, `small-hands` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/drowned-hands
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
