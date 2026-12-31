---
title: "Biome Atlas: Unmet Hills"
description: "Iris biome atlas entry for fallen/unmet-hills in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

`fallen/unmet-hills` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Wide grassland on smooth hills, with single oaks and a few hedgerows. The view is open, so a hand shows from far away.

![A tall mossy arm with an open hand on a grassy hill](https://media.volmitsoftware.com/iris-assets/structures/fallen/open-hand.webp)

| Overworld | Underworld |
|---|---|
| [![Unmet Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-unmet-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-unmet-hills.webp) | [![Unmet Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-unmet-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-unmet-hills.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`old-hills` makes wide, smooth hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `old-hills` (4..40); combined authored contribution `4..40` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `1.8`, `pondDensity` `2`, `wetness.min` `0.6`.

Brooks and ponds are common, and dry climate zones cannot dry the hills out completely. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_unmet_hills`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:moss_block`, `minecraft:coarse_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`; 6-16 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:oxeye_daisy`, `minecraft:cornflower`, `minecraft:azure_bluet`, `minecraft:lily_of_the_valley`, `minecraft:poppy`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

Minecraft 1.21.1 has no pale garden. The biome uses `minecraft:dark_forest` there.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_fallen_unmet_hills`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:soul_soil`; 2-4 blocks: `minecraft:netherrack`; 6-16 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:warped_roots`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A2B3C8` | `#D0CBBB` | `#628FA0` | `#2F525E` | `#9AA462` | `#87974F` |
| Underworld | `#1E0A0D` | `#3A1114` | `#B54A1C` | `#5A1A0C` | `#7C2A34` | `#8C3038` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Kind | Objects |
|---|---|
| Trees, Overworld | `procedural/trees/temperate/`: `field-oak`, `forest-oak`, `young-clump-birch`, `wind-shorn-hawthorn`; `procedural/trees/swamp/young-wayward-oak`; `procedural/fallen/trees/combed-oak`, `procedural/fallen/trees/crooked-sapling` |
| Trees, Underworld | `procedural/trees/temperate/field-oak`, `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/wind-shorn-hawthorn`; `procedural/fallen/trees/combed-oak`, `procedural/fallen/trees/crooked-sapling` |
| Undergrowth, Overworld | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/hedgerow`, `procedural/undergrowth/temperate/coppice-stool`; `procedural/undergrowth/tundra/sword-fern` |
| Undergrowth, Underworld | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/hedgerow`, `procedural/undergrowth/temperate/coppice-stool` |
| Hands and bones | `procedural/fallen/ridge/lone-finger`, `procedural/fallen/ridge/knuckles`; `procedural/fallen/bones/`: `rib-hall`, `rib-gate`, `spine-ridge`, `long-bone`, `lone-rib`, `finger-bones`, `shoulder-blade` |

## Great hands

These [great hands](/iris/46-overworld-structures#great-hands) stand in this biome. The region can also place `generated/fallen/two-hands` here, two arms that reach for each other.

| Structure | What it is |
|---|---|
| `generated/fallen/broken-hand` | An arm of dark wood that lies on the ground, with a finger beside it |
| `generated/fallen/pointing-hand` | One finger that points at the sky |
| `generated/fallen/open-hand` | A tall arm with an open hand |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/unmet-hills
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
