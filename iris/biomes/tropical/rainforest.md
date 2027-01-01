---
title: "Biome Atlas — Tropical Rainforest"
description: "Iris biome atlas entry for tropical/rainforest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/rainforest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Rainforest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest.webp) | [![Tropical Rainforest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `karst` adds groups of steep towers with level ground between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (18..40), `karst` (0..56); combined authored contribution `18..96` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/rainforest` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `NOWHERE` / None |
| `tropical/jungle-denmyre` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `tropical_rainforest`.
- **Surface:** 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stripped_jungle_wood`, `minecraft:jungle_leaves`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:jungle_leaves`, `minecraft:big_dripleaf`, `minecraft:jungle_sapling`, `minecraft:leaf_litter`, `minecraft:moss_carpet`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_rainforest_7326fe1f`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:stripped_crimson_hyphae`, `minecraft:nether_wart_block`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:nether_wart_block`, `minecraft:crimson_fungus`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tropical/rainforest` | Overworld | `#7FBEDF` | `#B2D8D8` | `#429E90` | `#29645B` | `#4CA030` | `#2D832C` |
| `tropical/jungle-denmyre` | Overworld | `#7AB3B9` | `#B1C9BF` | `#3F8771` | `#275446` | `#369744` | `#1E7D3B` |
| `tropical/rainforest` | Underworld | `#300705` | `#350C0E` | `#C02D29` | `#771A25` | `#A43642` | `#942C32` |
| `tropical/jungle-denmyre` | Underworld | `#320E0A` | `#320910` | `#E34C35` | `#7A131F` | `#B42C3C` | `#962942` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tropical/rainforest` | Trees | `procedural/trees/tropical/`: `kapok`, `strangler-fig`, `tree-fern`, `giant-kapok`, `fallen-kapok` |
|  | Undergrowth | `procedural/undergrowth/tropical/taro`, `procedural/undergrowth/tropical/melon-patch` |
|  | Rocks | `procedural/rocks/jungle/root-gripped-boulder` |
| `tropical/jungle-denmyre` | Trees | `procedural/trees/tropical/rain-tree`, `procedural/trees/tropical/young-rain-tree` |
|  | Undergrowth | `procedural/undergrowth/tropical/taro`, `procedural/undergrowth/tropical/liana-loops` |
|  | Rocks | `procedural/rocks/jungle/root-gripped-boulder` |
|  | Ground | `procedural/ground/moss-bed` |

## Children

Children that are also direct land roots have their own atlas pages: [`tropical/rainforest-hills`](/iris/biomes/tropical/rainforest-hills), [`tropical/rainforest-wicked`](/iris/biomes/tropical/rainforest-wicked).

### Tropical Jungle Denmyre (`tropical/jungle-denmyre`)

This child-only biome is selected from `tropical/rainforest`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tropical Jungle Denmyre in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-jungle-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-jungle-denmyre.webp) | [![Tropical Jungle Denmyre in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-jungle-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-jungle-denmyre.webp) |

**Shared terrain:** `jungle` (17..34); combined authored contribution `17..34` blocks relative to fluid height.

- **Overworld:** `minecraft:jungle` identity; surface 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:pink_petals`, `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:big_dripleaf`.
- **Underworld:** `minecraft:crimson_forest` identity; surface 1 block: `minecraft:crimson_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/rainforest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
