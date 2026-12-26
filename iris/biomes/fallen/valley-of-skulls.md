---
title: "Biome Atlas: Valley of Skulls"
description: "Iris biome atlas entry for fallen/valley-of-skulls in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

`fallen/valley-of-skulls` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Wide valleys with skulls on the floor and in the slopes. Round, long, horned and broken skulls of tuff and stone lie half sunk in moss, and wayward oaks, hemlocks and black spruces grow around them. Cliff skulls look out of steep rock. The two largest forms, the gaping skull and the sunken skull, are rare and hold a chest in the throat.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (3..84); combined authored contribution `3..84` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `2.2`, `pondDensity` `2`, `wetness.min` `0.6`.

The valley floors collect streams and ponds. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `fallen/valley-of-skulls` | Fallen | 22 | 150 / 34 | 3 / 2.5 / 380 | 0.9 / 1.5 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_valley_of_skulls`.
- **Surface:** 1 block at slope <= 4: `minecraft:tuff`, `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:podzol`; 2-4 blocks at slope <= 4: `minecraft:dirt`, `minecraft:tuff`; 8-20 blocks: `minecraft:tuff`, `minecraft:deepslate`, `minecraft:stone`. Wall palette: `minecraft:deepslate`, `minecraft:tuff`, `minecraft:cobbled_deepslate`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:brown_mushroom`, `minecraft:azure_bluet`, `minecraft:wither_rose`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_fallen_valley_of_skulls`.
- **Surface:** 1 block: `minecraft:soul_soil`, `minecraft:blackstone`, `minecraft:basalt`, `minecraft:crimson_nylium`; 2-4 blocks: `minecraft:blackstone`, `minecraft:basalt`; 8-20 blocks: `minecraft:basalt`, `minecraft:blackstone`. Wall palette: `minecraft:basalt`, `minecraft:blackstone`, `minecraft:smooth_basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_roots`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#97A09D` | `#A3ABA6` | `#5C7A78` | `#30464A` | `#75866A` | `#6C7E60` |
| Underworld | `#120E10` | `#2A2024` | `#C2521A` | `#541C0C` | `#4A3C40` | `#584448` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Recipes |
|---|---|
| Trees | `procedural/trees/swamp/wayward-oak`, `procedural/trees/swamp/young-wayward-oak`; `procedural/trees/mountain/nodding-hemlock`, `procedural/trees/mountain/young-hemlock`, `procedural/trees/mountain/boulder-spruce`; `procedural/trees/tundra/black-spruce`; `procedural/fallen/trees/mourner`, `procedural/fallen/trees/hair-willow` |
| Undergrowth | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log`; `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/root-arches`; `procedural/undergrowth/swamp/rotten-stump` |
| Hands and bones | `procedural/fallen/valley/`: `round-skull`, `long-skull`, `broad-skull`, `horned-skull`, `ram-skull`, `one-horned-skull`, `broken-skull`, `beast-skull`, `fallen-skull`, `upturned-skull`, `rooted-skull`, `skull-mound`, `skull-and-jaw`, `gaping-skull`, `sunken-skull`, `cliff-skull`, `skull-heap`, `skull-pillar`, `child-skull`, `bare-boned-arm`, `begging-arm`, `hand-from-palm`, `limp-hand`, `broken-arm`, `small-hands`, `small-fingers` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/valley-of-skulls
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
