---
title: "Biome Atlas: Bare Hands"
description: "Iris biome atlas entry for fallen/bare-hands in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

`fallen/bare-hands` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

High cliffs with little soil. Arms and hands of bare stone grow out of the rock: fists, praying hands, pointing fingers and arms that lean out over the drop. Only wind-bent oaks, hawthorns and small conifers hold on beside them.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 14.29% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`cliffs` makes wide level steps with steep edges. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `cliffs` (30..170); combined authored contribution `30..170` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `2.4`, `pondDensity` `2`, `wetness.min` `0.6`.

Streams start on the heights and drop down the faces. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `fallen/bare-hands` | Fallen | 34 | 130 / 30 | 3 / 2.5 / 380 | 0.9 / 1.5 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_bare_hands`.
- **Surface:** 1 block at slope <= 3: `minecraft:andesite`, `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:stone`, `minecraft:coarse_dirt`; 1-3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:coarse_dirt`; 3-8 blocks: `minecraft:stone`, `minecraft:andesite`; 10-26 blocks: `minecraft:andesite`, `minecraft:tuff`, `minecraft:stone`. Wall palette: `minecraft:andesite`, `minecraft:stone`, `minecraft:tuff`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:moss_carpet`, `minecraft:oxeye_daisy`, `minecraft:azure_bluet`, `minecraft:allium`.
- **Added spawns:** `minecraft:skeleton`, `minecraft:stray`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_fallen_bare_hands`.
- **Surface:** 1 block: `minecraft:soul_soil`, `minecraft:tuff`, `minecraft:smooth_basalt`, `minecraft:gravel`; 3-8 blocks: `minecraft:tuff`, `minecraft:smooth_basalt`; 10-26 blocks: `minecraft:tuff`, `minecraft:basalt`, `minecraft:smooth_basalt`. Wall palette: `minecraft:tuff`, `minecraft:basalt`, `minecraft:smooth_basalt`.
- **Ground cover:** `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B8C0C2` | `#C6CBCA` | `#7A9698` | `#44595C` | `#A3A694` | `#A8AA9A` |
| Underworld | `#14110E` | `#4A4238` | `#B85A20` | `#4E2210` | `#8A8068` | `#948A70` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Recipes |
|---|---|
| Trees | `procedural/trees/vanilla/wind-bent-oak`; `procedural/trees/temperate/wind-shorn-hawthorn`; `procedural/trees/mountain/boulder-spruce`, `procedural/trees/mountain/young-hemlock`; `procedural/trees/tundra/rock-pine`; `procedural/fallen/trees/crooked-sapling` |
| Undergrowth | `procedural/undergrowth/tundra/sword-fern` |
| Hands and bones | `procedural/fallen/height/`: `raised-claw`, `towering-arm`, `old-raised-hand`, `raised-open-hand`, `bare-boned-arm`, `praying-hands`, `gripped-wrist`, `steep-sweeping-arm`, `warding-arm`, `raised-fist`, `maimed-hand`, `broken-arm`, `elbowed-arm`, `pointing-hand`, `hand-on-rock`, `crossed-arms`, `meeting-hands`, `closing-claws`, `rising-hand`, `horned-skull`, `cliff-skull`, `small-hands`, `small-fingers` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/bare-hands
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
