---
title: "Biome Atlas: Fields of Sweeping Arms"
description: "Iris biome atlas entry for fallen/sweeping-arms in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

`fallen/sweeping-arms` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Mossy hills under open oak woods. Arms of grey stone and moss rise between the trees. Some sweep in a long bow over the ground and end in an open hand, others stand upright with claws. Fingers and small hands push out of the grass around them. A few groves grow in an open palm, and some of these hide a barrel.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`old-hills` makes wide, smooth hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `old-hills` (3..44); combined authored contribution `3..44` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `1.8`, `pondDensity` `2`, `wetness.min` `0.6`.

Brooks and ponds are common, and dry climate zones cannot dry the hills out completely. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_sweeping_arms`.
- **Surface:** 1 block: `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:coarse_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`; 6-16 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:oxeye_daisy`, `minecraft:cornflower`, `minecraft:azure_bluet`, `minecraft:lily_of_the_valley`, `minecraft:poppy`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_fallen_sweeping_arms`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:soul_soil`; 2-4 blocks: `minecraft:netherrack`; 6-16 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:warped_roots`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `fallen/sweeping-arms` | Overworld | `#A9B3AC` | `#B4BBB0` | `#6D8A80` | `#3E524B` | `#8A9B74` | `#7E9168` |
| `fallen/rib-hollow` | Overworld | `#AEB2AE` | `#BCBFB8` | `#7C8E88` | `#475652` | `#8A9B70` | `#80936A` |
| `fallen/sweeping-arms` | Underworld | `#1E0A0D` | `#3A1114` | `#B54A1C` | `#5A1A0C` | `#7C2A34` | `#8C3038` |
| `fallen/rib-hollow` | Underworld | `#120F0D` | `#3C342C` | `#B0541C` | `#4C1E0E` | `#8A8068` | `#948A70` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Recipes |
|---|---|---|
| `fallen/sweeping-arms` | Trees | `procedural/trees/temperate/field-oak`, `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/young-clump-birch`; `procedural/trees/mountain/young-hemlock`; `procedural/trees/swamp/young-wayward-oak`, `procedural/trees/swamp/young-curtain-willow`; `procedural/fallen/trees/combed-oak`, `procedural/fallen/trees/handed-oak`, `procedural/fallen/trees/crooked-sapling` |
|  | Undergrowth | `procedural/undergrowth/temperate/`: `bramble-thicket`, `coppice-stool`, `mossy-log`, `windthrown-oak`; `procedural/undergrowth/tundra/sword-fern` |
|  | Hands and bones | `procedural/fallen/field/`: `raised-claw`, `raised-open-hand`, `towering-arm`, `overhanging-claw`, `entwined-arms`, `overgrown-arm`, `two-raised-arms`, `double-jointed-arm`, `grove-of-arms`, `sweeping-arm`, `steep-sweeping-arm`, `thin-sweeping-arm`, `turning-sweeping-arm`, `twin-sweeping-arms`, `bowed-hand`, `crossed-arms`, `gripped-wrist`, `palm-grove`, `winding-arm`, `branching-hand`, `crawling-hand`, `digging-hand`, `hand-mound`, `round-skull`, `small-hands`, `small-fingers` |
| `fallen/rib-hollow` | Trees | `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/field-oak`, `procedural/trees/temperate/young-clump-birch`; `procedural/trees/swamp/young-wayward-oak`; `procedural/fallen/trees/crooked-sapling` |
|  | Undergrowth | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log`; `procedural/undergrowth/tundra/sword-fern` |
|  | Hands and bones | `procedural/fallen/hollow/`: `rib-cage`, `spine-arch`, `standing-rib-cage`, `risen-one`, `lone-jaw`, `skull-and-jaw`, `fallen-skull`, `dead-hand`, `bare-boned-arm`, `small-hands` |

## Children

### Rib Hollow (`fallen/rib-hollow`)

This child-only biome is selected from `fallen/sweeping-arms`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

**Shared terrain:** `old-hills` (1..30); combined authored contribution `1..30` blocks relative to fluid height.

- **Overworld:** `minecraft:pale_garden` identity; surface 1 block: `minecraft:pale_moss_block`, `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:coarse_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`; 6-16 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:white_tulip`, `minecraft:oxeye_daisy`, `minecraft:closed_eyeblossom`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`, `minecraft:soul_sand`, `minecraft:tuff`, `minecraft:basalt`; 2-4 blocks: `minecraft:soul_soil`; 6-16 blocks: `minecraft:tuff`, `minecraft:smooth_basalt`; ground cover `minecraft:nether_sprouts`.

Rib cages and spine arches stand across the hills, and most are large enough to walk through. Jaws, skulls and single arms lie between the oaks.

```none
/iris find biome fallen/rib-hollow
```

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/sweeping-arms
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
