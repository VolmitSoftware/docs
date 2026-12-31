---
title: "Biome Atlas — Tropical Wilds"
description: "Iris biome atlas entry for tropical/wilds in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/wilds` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Wilds in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-wilds.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-wilds.webp) | [![Tropical Wilds in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-wilds.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-wilds.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (18..40); combined authored contribution `18..40` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/wilds` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tropical/highlands` | Mountain | 32 | 144 / 48 | 2 / 2.25 / 416 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `tropical_wilds`; underground scatter `minecraft:jungle`.
- **Surface:** 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:wildflowers`, `minecraft:pitcher_plant`, `minecraft:torchflower`, `minecraft:bush`, `minecraft:potatoes`, `minecraft:carrots`, `minecraft:beetroots`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_wilds_bad3e830`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tropical/wilds` | Overworld | `#7EBCD0` | `#B4D4CF` | `#3E9980` | `#266050` | `#3C7325` | `#3E6C16` |
| `tropical/highlands` | Overworld | `#8CBDE8` | `#B5DAE1` | `#48A79F` | `#2D6A65` | `#74A73A` | `#698B1D` |
| `tropical/wilds` | Underworld | `#310605` | `#340B0B` | `#C82D19` | `#721823` | `#9F323D` | `#982B39` |
| `tropical/highlands` | Underworld | `#2F0706` | `#360F04` | `#E73128` | `#782120` | `#AA353B` | `#801A29` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tropical/wilds` | Trees | `procedural/trees/tropical/jackfruit-tree`, `procedural/trees/tropical/banana-plant`, `procedural/trees/tropical/mango-tree` |
|  | Undergrowth | `procedural/undergrowth/tropical/tree-fern` |
|  | Rocks | `procedural/rocks/jungle/split-boulder`, `procedural/rocks/jungle/jungle-stones` |
| `tropical/highlands` | Trees | `procedural/trees/tropical/candelabra-pine` |
|  | Undergrowth | `procedural/undergrowth/tropical/tree-fern` |
|  | Rocks | `procedural/rocks/jungle/karst-tower`, `procedural/rocks/jungle/root-gripped-boulder` |
|  | Ground | `procedural/ground/moss-bed` |

## Children

### Tropical Highlands (`tropical/highlands`)

This child-only biome is selected from `tropical/wilds`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tropical Highlands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-highlands.webp) | [![Tropical Highlands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-highlands.webp) |

**Shared terrain:** `jungle` (18..40), `ranges` (0..260); combined authored contribution `18..300` blocks relative to fluid height. `ranges` makes long mountain chains with wide level valleys.

- **Overworld:** `minecraft:jungle` identity; surface 1 block: `minecraft:grass_block`, `minecraft:podzol`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:tall_grass`, `minecraft:moss_carpet`, `minecraft:azalea`, `minecraft:oxeye_daisy`, `minecraft:lily_of_the_valley`, `minecraft:peony`.
- **Underworld:** `minecraft:crimson_forest` identity; surface 1 block: `minecraft:crimson_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:nether_wart_block`, `minecraft:crimson_fungus`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/wilds
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
