---
title: "Biome Atlas: Clutching Ridges"
description: "Iris biome atlas entry for fallen/clutching-ridge in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

`fallen/clutching-ridge` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Long grey crests of bare rock stand above dark hemlocks and knuckle pines. Hands of stone grow out of the ridges or hold on to them. Moss and grass cover their upper sides, so from far away a hand looks like part of the mountain.

![An open hand of mossy stone that grows out of a ridge, with pines on its knuckles](https://media.volmitsoftware.com/iris-assets/structures/fallen/great-hand-near.webp)

| Overworld | Underworld |
|---|---|
| [![Clutching Ridges in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-clutching-ridge.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-clutching-ridge.webp) | [![Clutching Ridges in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-clutching-ridge.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-clutching-ridge.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ridges` makes ridges whose slopes are cut by gullies. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ridges` (14..132); combined authored contribution `14..132` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `2.2`, `pondDensity` `2`, `wetness.min` `0.6`.

Streams start on the crests and run down through the gullies. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `fallen/clutching-ridge` | Fallen | 28 | 140 / 36 | 3 / 2.5 / 380 | 0.9 / 1.5 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_clutching_ridge`.
- **Surface:** 1 block at slope <= 3: `minecraft:grass_block`, `minecraft:moss_block`, `minecraft:coarse_dirt`, `minecraft:podzol`, `minecraft:andesite`; 1-3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:coarse_dirt`; 8-22 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:tuff`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:oxeye_daisy`, `minecraft:azure_bluet`, `minecraft:allium`.
- **Added spawns:** `minecraft:skeleton`, `minecraft:stray`, `minecraft:zombie`, on top of the spawn table of the derivative.

Minecraft 1.21.1 has no pale garden. The biome uses `minecraft:dark_forest` there.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_fallen_clutching_ridge`.
- **Surface:** 1 block at slope <= 3: `minecraft:soul_soil`, `minecraft:soul_sand`, `minecraft:tuff`, `minecraft:basalt`; 1-3 blocks at slope <= 3: `minecraft:soul_soil`; 8-22 blocks: `minecraft:tuff`, `minecraft:smooth_basalt`. Wall palette: `minecraft:tuff`, `minecraft:basalt`, `minecraft:smooth_basalt`.
- **Ground cover:** `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8D97AD` | `#B9B0AC` | `#557784` | `#2B434C` | `#7F8B58` | `#5F7446` |
| Underworld | `#14110E` | `#4A4238` | `#B85A20` | `#4E2210` | `#8A8068` | `#948A70` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Kind | Objects |
|---|---|
| Trees, Overworld | `procedural/fallen/trees/knuckle-pine`, `procedural/fallen/trees/crooked-sapling`; `procedural/trees/tundra/rock-pine`; `procedural/trees/mountain/young-hemlock`, `procedural/trees/mountain/nodding-hemlock`, `procedural/trees/mountain/boulder-spruce`; `procedural/trees/vanilla/wind-bent-oak` |
| Trees, Underworld | `procedural/fallen/trees/knuckle-pine`, `procedural/fallen/trees/crooked-sapling`; `procedural/trees/mountain/young-hemlock`, `procedural/trees/mountain/nodding-hemlock`, `procedural/trees/mountain/boulder-spruce`; `procedural/trees/vanilla/wind-bent-oak` |
| Undergrowth, Overworld | `procedural/undergrowth/mountain/creeping-pine`; `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/root-arches`; `procedural/undergrowth/temperate/bramble-thicket` |
| Undergrowth, Underworld | `procedural/undergrowth/mountain/creeping-pine`; `procedural/undergrowth/temperate/bramble-thicket` |
| Hands and bones | `procedural/fallen/ridge/lone-finger`, `procedural/fallen/ridge/knuckles`; `procedural/fallen/bones/lone-rib`, `procedural/fallen/bones/shoulder-blade`, `procedural/fallen/bones/long-bone` |

## Great hands

These [great hands](/iris/46-overworld-structures#great-hands) stand in this biome. The region can also place `generated/fallen/two-hands` here, two arms that reach for each other.

| Structure | What it is |
|---|---|
| `generated/fallen/great-hand` | An open hand that grows out of a rocky mound. One or two fingers can be missing |
| `generated/fallen/clawing-hand` | A bent hand that claws at the ridge |
| `generated/fallen/holding-hand` | A hand that has closed around a crest |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/clutching-ridge
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
