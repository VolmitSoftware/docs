---
title: "Biome Atlas — Tropical Rainforest Wicked"
description: "Iris biome atlas entry for tropical/rainforest-wicked in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/rainforest-wicked` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Rainforest Wicked in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest-wicked.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest-wicked.webp) | [![Tropical Rainforest Wicked in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest-wicked.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest-wicked.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `karst` adds groups of steep towers with level ground between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (18..40), `karst` (0..110); combined authored contribution `18..150` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/rainforest-wicked` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `NOWHERE` / None |
| `tropical/jungle-denmyre` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tropical/rainforest-wicked-child` | Cliff | 42 | 144 / 44 | 4 / 2.25 / 336 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:sparse_jungle`; custom identities `tropical_rainforest_wicked`.
- **Surface:** 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stripped_jungle_wood`, `minecraft:jungle_leaves`.
- **Ground cover:** `minecraft:fern`, `minecraft:large_fern`, `minecraft:tall_grass`, `minecraft:sweet_berry_bush`, `minecraft:dead_bush`, `minecraft:dark_oak_wood`, `minecraft:jungle_wood`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:moss_carpet`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_rainforest_wicked_5c2e5dfb`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:stripped_crimson_hyphae`, `minecraft:nether_wart_block`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:nether_wart_block`, `minecraft:crimson_hyphae`, `minecraft:stripped_crimson_hyphae`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tropical/rainforest-wicked` | Overworld | `#78AFBC` | `#ACC6C0` | `#36816E` | `#215044` | `#377E2B` | `#446E13` |
| `tropical/jungle-denmyre` | Overworld | `#7AB3B9` | `#B1C9BF` | `#3F8771` | `#275446` | `#369744` | `#1E7D3B` |
| `tropical/rainforest-wicked-child` | Overworld | `#75A9AF` | `#A8BFB6` | `#387761` | `#214A3B` | `#267933` | `#32671B` |
| `tropical/rainforest-wicked` | Underworld | `#32090D` | `#31080D` | `#CB4020` | `#7D1E26` | `#9F2831` | `#80192C` |
| `tropical/jungle-denmyre` | Underworld | `#320E0A` | `#320910` | `#E34C35` | `#7A131F` | `#B42C3C` | `#962942` |
| `tropical/rainforest-wicked-child` | Underworld | `#2E080B` | `#2F070F` | `#C54932` | `#741913` | `#942329` | `#932430` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tropical/rainforest-wicked` | Trees | `procedural/trees/tropical/corkscrew-tree`, `procedural/trees/tropical/corkscrew-snag` |
|  | Undergrowth | `procedural/undergrowth/tropical/liana-loops` |
|  | Rocks | `procedural/rocks/jungle/root-gripped-boulder` |
|  | Ground | `procedural/ground/moss-bed` |
| `tropical/jungle-denmyre` | Trees | `procedural/trees/tropical/rain-tree`, `procedural/trees/tropical/young-rain-tree` |
|  | Undergrowth | `procedural/undergrowth/tropical/taro`, `procedural/undergrowth/tropical/liana-loops` |
|  | Rocks | `procedural/rocks/jungle/root-gripped-boulder` |
|  | Ground | `procedural/ground/moss-bed` |
| `tropical/rainforest-wicked-child` | Trees | `procedural/trees/tropical/looping-tree`, `procedural/trees/tropical/corkscrew-snag` |
|  | Undergrowth | `procedural/undergrowth/tropical/liana-loops`, `procedural/undergrowth/tropical/taro` |
|  | Rocks | `procedural/rocks/jungle/split-boulder` |

## Children

Children that are also direct land roots have their own atlas pages: [`tropical/rainforest-hills`](/iris/biomes/tropical/rainforest-hills).

### Tropical Jungle Denmyre (`tropical/jungle-denmyre`)

This child-only biome is selected from `tropical/rainforest-wicked`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tropical Jungle Denmyre in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-jungle-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-jungle-denmyre.webp) | [![Tropical Jungle Denmyre in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-jungle-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-jungle-denmyre.webp) |

**Shared terrain:** `jungle` (17..34); combined authored contribution `17..34` blocks relative to fluid height.

- **Overworld:** `minecraft:jungle` identity; surface 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:pink_petals`, `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:big_dripleaf`.
- **Underworld:** `minecraft:crimson_forest` identity; surface 1 block: `minecraft:crimson_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`.

### Tropical Rainforest Wicked Child (`tropical/rainforest-wicked-child`)

This child-only biome is selected from `tropical/rainforest-wicked`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tropical Rainforest Wicked Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-rainforest-wicked-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest-wicked-child.webp) | [![Tropical Rainforest Wicked Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-rainforest-wicked-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest-wicked-child.webp) |

**Shared terrain:** `ridges` (21..220); combined authored contribution `21..220` blocks relative to fluid height. `ridges` makes ridges whose slopes are cut by gullies.

- **Overworld:** `minecraft:jungle` identity; surface 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:tall_grass`, `minecraft:fern`, `minecraft:moss_carpet`, `minecraft:moss_block`, `minecraft:azalea`, `minecraft:big_dripleaf`, `minecraft:firefly_bush`, `minecraft:jungle_wood`, `minecraft:dark_oak_button`.
- **Underworld:** `minecraft:crimson_forest` identity; surface 1 block: `minecraft:crimson_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:nether_wart_block`, `minecraft:crimson_fungus`, `minecraft:shroomlight`, `minecraft:crimson_hyphae`, `minecraft:crimson_button`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/rainforest-wicked
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
