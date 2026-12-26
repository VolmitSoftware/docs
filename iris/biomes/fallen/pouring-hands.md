---
title: "Biome Atlas: Terraces of Pouring Hands"
description: "Iris biome atlas entry for fallen/pouring-hands in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

`fallen/pouring-hands` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Green terraces climb the slopes in steps. Large cupped hands of jungle wood stand on them, and water spills between their fingers onto the terrace below. Other hands hold a small pond or a grove in the palm. Linden, beech and combed oaks grow on the steps.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ledges` makes stacked level slabs with sudden drops. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ledges` (8..118); combined authored contribution `8..118` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `5`, `ponds` `BLOCK`, `climateZones` `false`.

Heavy rain feeds many streams, which fall from step to step in every climate zone. Seeded ponds are off: the hands hold the still water. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `fallen/pouring-hands` | Fallen | 18 | 120 / 26 | 3 / 2.5 / 380 | 0.9 / 1.5 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_pouring_hands`.
- **Surface:** 1 block at slope <= 4: `minecraft:moss_block`, `minecraft:grass_block`; 1-3 blocks at slope <= 4: `minecraft:dirt`, `minecraft:rooted_dirt`; 8-20 blocks: `minecraft:stone`, `minecraft:tuff`, `minecraft:andesite`, `minecraft:mossy_cobblestone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:lily_of_the_valley`, `minecraft:blue_orchid`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_fallen_pouring_hands`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:soul_soil`, `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 8-20 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A8B8B8` | `#B3C2BE` | `#5F9A96` | `#2F5A5A` | `#7FA06E` | `#74966A` |
| Underworld | `#1E0D08` | `#3E1A10` | `#D8641C` | `#6A220C` | `#7C2A34` | `#8C3038` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Recipes |
|---|---|
| Trees | `procedural/trees/temperate/`: `forest-oak`, `honey-linden`, `young-beech`, `grey-beech`; `procedural/trees/swamp/curtain-willow`; `procedural/fallen/trees/combed-oak`, `procedural/fallen/trees/handed-willow`, `procedural/fallen/trees/crooked-sapling` |
| Undergrowth | `procedural/undergrowth/tundra/sword-fern`; `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log` |
| Hands and bones | `procedural/fallen/terrace/`: `cupped-hands`, `high-cupped-hands`, `hand-in-falls`, `hands-in-falls`, `weeping-hand`, `entwined-arms`, `overgrown-arm`, `raised-claw`, `overhanging-claw`, `two-hands-from-one-wrist`, `hand-from-palm`, `sweeping-arm`, `palm-pond`, `palm-grove`, `hand-on-rock`, `bowed-hand`, `old-bowed-hand`, `two-armed-stem`, `meeting-hands`, `planted-skull`, `small-hands`, `small-fingers` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/pouring-hands
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
