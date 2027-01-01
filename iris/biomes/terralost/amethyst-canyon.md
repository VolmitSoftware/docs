---
title: "Biome Atlas — Amethyst Rainforest"
description: "Iris biome atlas entry for terralost/amethyst-canyon in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`terralost/amethyst-canyon` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Amethyst Rainforest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-amethyst-canyon.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-amethyst-canyon.webp) | [![Amethyst Rainforest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-amethyst-canyon.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-amethyst-canyon.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |
| Underworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`badlands` makes a level top cut by winding ravines. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `badlands` (20..104); combined authored contribution `20..104` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `terralost/amethyst-canyon` | Cliff | 46 | 160 / 48 | 5 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `terralost_amethyst_canyon_lilac`, `terralost_amethyst_canyon_violet`.
- **Surface:** 1-3 blocks: `minecraft:calcite`, `minecraft:smooth_basalt`; 2-5 blocks: `minecraft:tuff`. Wall palette: none.
- **Ground cover:** `minecraft:amethyst_cluster`, `minecraft:large_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:small_amethyst_bud`, `minecraft:pointed_dripstone`, `minecraft:purple_candle`, `minecraft:moss_carpet`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_terralost_amethyst_canyon_e70dc85c`.
- **Surface:** 1-3 blocks: `minecraft:blackstone`, `minecraft:smooth_basalt`; 2-5 blocks: `minecraft:blackstone`. Wall palette: none.
- **Ground cover:** `minecraft:amethyst_cluster`, `minecraft:large_amethyst_bud`, `minecraft:small_amethyst_bud`, `minecraft:pointed_dripstone`, `minecraft:purple_candle`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `terralost_amethyst_canyon_lilac` | `#C7B7EB` | `#DDCFEE` | `#9299D6` | `#494D73` | `#649C6A` | `#B08BD7` |
| Overworld, `terralost_amethyst_canyon_violet` | `#C3B3EC` | `#DACBED` | `#9194D5` | `#494B73` | `#73A06C` | `#9570CC` |
| Underworld | `#1A1515` | `#5E5E82` | `#D1521E` | `#5E271C` | `#554A46` | `#6F6762` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/terralost/geode-clasper`, `procedural/trees/terralost/violet-tree-fern`, `procedural/trees/terralost/amethyst-strangler` |
| Crystals | `procedural/crystals/geodes/amethyst-seam`, `procedural/crystals/geodes/geode`, `procedural/crystals/geodes/amethyst-shards`; `procedural/crystals/surface/amethyst-cluster` |

## Children

Children that are also direct land roots have their own atlas pages: [`terralost/amethyst-rainforest`](/iris/biomes/terralost/amethyst-rainforest).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome terralost/amethyst-canyon
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
