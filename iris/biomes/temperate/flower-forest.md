---
title: "Biome Atlas — Temperate Flower Forest"
description: "Iris biome atlas entry for temperate/flower-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/flower-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Temperate Flower Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-flower-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-flower-forest.webp) | [![Temperate Flower Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-flower-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-flower-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 3 | 0.3333 | 3.82% |
| Underworld | `forests` (Forests) | 1 | 3 | 0.3333 | 3.82% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29); combined authored contribution `7..29` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/flower-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/flower-forest-extended` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:flower_forest`; native-structure derivative `minecraft:flower_forest`; custom identities `temperate_flower_forest`; underground scatter `minecraft:flower_forest`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:gravel`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:dandelion`, `minecraft:short_grass`, `minecraft:poppy`, `minecraft:blue_orchid`, `minecraft:allium`, `minecraft:azure_bluet`, `minecraft:red_tulip`, `minecraft:orange_tulip`, `minecraft:white_tulip`, `minecraft:pink_tulip`, `minecraft:oxeye_daisy`, `minecraft:cornflower`, and 8 more.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_flower_forest_c5e36db2`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:warped_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:warped_fungus`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `temperate/flower-forest` | Overworld | `#A3C0E8` | `#DBDCF2` | `#5499BA` | `#204B5E` | `#71AF49` | `#83B34A` |
| `temperate/flower-forest-extended` | Overworld | `#ADC4EB` | `#E1DFF4` | `#599EBA` | `#234E5E` | `#82B34E` | `#92B750` |
| `temperate/flower-forest` | Underworld | `#31090B` | `#3C1618` | `#ED7312` | `#68270C` | `#893E20` | `#8D5133` |
| `temperate/flower-forest-extended` | Underworld | `#2E0C0D` | `#3D1815` | `#D95A10` | `#6C220A` | `#78381F` | `#964F36` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/flower-forest` | Trees | `procedural/trees/temperate/flowering-dogwood`, `procedural/trees/temperate/honey-linden` |
|  | Undergrowth | `procedural/undergrowth/temperate/bee-tree` |
|  | Fungi | `procedural/fungi/surface/fairy-ring` |
|  | Rocks | `procedural/rocks/meadow/boulder-nest`; `procedural/rocks/woodland/river-stones` |
| `temperate/flower-forest-extended` | Trees | `procedural/trees/temperate/flowering-dogwood`, `procedural/trees/temperate/honey-linden` |
|  | Undergrowth | `procedural/undergrowth/temperate/bee-tree` |
|  | Rocks | `procedural/rocks/meadow/outcrop`, `procedural/rocks/meadow/crag` |

## Children

### Temperate Flower Forest (`temperate/flower-forest-extended`)

This child-only biome is selected from `temperate/flower-forest`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Temperate Flower Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-flower-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-flower-forest-extended.webp) | [![Temperate Flower Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-flower-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-flower-forest-extended.webp) |

**Shared terrain:** `woodland` (7..29), `old-hills` (0..64); combined authored contribution `7..93` blocks relative to fluid height. `old-hills` makes wide, smooth hills.

- **Overworld:** `minecraft:flower_forest` identity; surface 1 block: `minecraft:grass_block`, `minecraft:gravel`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:dandelion`, `minecraft:short_grass`, `minecraft:poppy`, `minecraft:blue_orchid`, `minecraft:allium`, `minecraft:azure_bluet`, `minecraft:red_tulip`, `minecraft:orange_tulip`, `minecraft:white_tulip`, `minecraft:pink_tulip`, and 10 more.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:warped_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:warped_fungus`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/flower-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
