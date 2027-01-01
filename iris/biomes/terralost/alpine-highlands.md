---
title: "Biome Atlas — Alpine Highlands"
description: "Iris biome atlas entry for terralost/alpine-highlands in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`terralost/alpine-highlands` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Alpine Highlands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-alpine-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-alpine-highlands.webp) | [![Alpine Highlands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-alpine-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-alpine-highlands.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |
| Underworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `ranges` adds long mountain chains with wide level valleys. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (29..53), `ranges` (0..220); combined authored contribution `29..273` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `terralost/alpine-highlands` | Mountain | 38 | 144 / 52 | 3 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:taiga`; native-structure derivative `minecraft:taiga`; custom identities `terralost_alpine_highlands_1`, `terralost_alpine_highlands_2`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:stone`, `minecraft:coarse_dirt`, `minecraft:diorite`; 2-4 blocks: `minecraft:dirt`; 1 block: `minecraft:stone`. Wall palette: `minecraft:diorite`, `minecraft:stone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:tall_grass`, `minecraft:bush`, `minecraft:cornflower`, `minecraft:oxeye_daisy`, `minecraft:azure_bluet`, `minecraft:sweet_berry_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_terralost_alpine_highlands_485bb1e4`.
- **Surface:** 1 block: `minecraft:soul_soil`, `minecraft:basalt`, `minecraft:quartz_block`; 2-4 blocks: `minecraft:soul_soil`; 1 block: `minecraft:basalt`. Wall palette: `minecraft:quartz_block`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:soul_fire`, `minecraft:wither_rose`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `terralost_alpine_highlands_1` | `#9ABAE4` | `#C0D8EE` | `#5C9CB4` | `#27505F` | `#87B250` | `#6A994A` |
| Overworld, `terralost_alpine_highlands_2` | `#91B8E3` | `#B9D5EA` | `#5298AA` | `#214E59` | `#6EAF5B` | `#539556` |
| Underworld | `#0F171A` | `#204C49` | `#598185` | `#293E45` | `#5C7072` | `#657679` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/terralost/upturned-fir`, `procedural/trees/terralost/young-upturned-fir`, `procedural/trees/terralost/silver-snag` |
| Undergrowth | `procedural/undergrowth/mountain/heath-cushions`, `procedural/undergrowth/mountain/gorse`; `procedural/undergrowth/tundra/jagged-stump`; `procedural/undergrowth/temperate/pumpkin-patch` |
| Rocks | `procedural/rocks/highland/tor` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome terralost/alpine-highlands
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
