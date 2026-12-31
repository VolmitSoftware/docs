---
title: "Biome Atlas — Tropical Bamboo Forest"
description: "Iris biome atlas entry for tropical/bamboo-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/bamboo-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Bamboo Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-bamboo-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-bamboo-forest.webp) | [![Tropical Bamboo Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-bamboo-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-bamboo-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `karst` adds groups of steep towers with level ground between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (18..40), `karst` (0..76); combined authored contribution `18..116` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/bamboo-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:bamboo_jungle`; custom identities `tropical_bamboo_forest`; underground scatter `minecraft:bamboo_jungle`; sky scatter `minecraft:bamboo_jungle`.
- **Surface:** 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:bamboo`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:leaf_litter`, `minecraft:bamboo_sapling`, `minecraft:fern`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_bamboo_forest_30a304a6`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_stem`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:crimson_roots`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#86C3CE` | `#BEDAD1` | `#54A38F` | `#34675A` | `#488B25` | `#40963E` |
| Underworld | `#330306` | `#380F0C` | `#CC4E34` | `#79131E` | `#AD2831` | `#881B2A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/tropical/giant-bamboo`, `procedural/trees/tropical/arching-bamboo` |
| Undergrowth | `procedural/undergrowth/tropical/taro`, `procedural/undergrowth/tropical/melon-patch` |
| Rocks | `procedural/rocks/jungle/jungle-stones`, `procedural/rocks/jungle/split-boulder`, `procedural/rocks/jungle/karst-tower` |

## Children

Children that are also direct land roots have their own atlas pages: [`tropical/wilds`](/iris/biomes/tropical/wilds).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/bamboo-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
