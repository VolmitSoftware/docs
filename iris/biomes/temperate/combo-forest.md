---
title: "Biome Atlas — Combo Forest"
description: "Iris biome atlas entry for temperate/combo-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/combo-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Combo Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-combo-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-combo-forest.webp) | [![Combo Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-combo-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-combo-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 2 | 0.5 | 5.73% |
| Overworld | `temperate` (Temperate) | 1 | 2 | 0.5 | 3.07% |
| Underworld | `forests` (Forests) | 1 | 2 | 0.5 | 5.73% |
| Underworld | `temperate` (Temperate) | 1 | 2 | 0.5 | 3.07% |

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
| `temperate/combo-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/combo-forest-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/oak-denmyre` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:forest`; native-structure derivative `minecraft:forest`; custom identities `temperate_combo_forest`.
- **Surface:** 1 block: `minecraft:podzol`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:fern`, `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:rose_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_combo_forest_859c40da`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:warped_roots`, `minecraft:crimson_fungus`, `minecraft:warped_fungus`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `temperate/combo-forest` | Overworld | `#8BBBDC` | `#BDD8E1` | `#4E8DA6` | `#1D4453` | `#87B15E` | `#819F47` |
| `temperate/oak-denmyre` | Overworld | `#84B0BB` | `#B6CBCA` | `#4A7C78` | `#1C3C39` | `#719A52` | `#578643` |
| `temperate/combo-forest-extended` | Overworld | `#95BEE1` | `#C3DBE5` | `#5392A6` | `#204753` | `#94B564` | `#8EA34E` |
| `temperate/combo-forest` | Underworld | `#2E0709` | `#35110F` | `#EB4E08` | `#6D0C00` | `#753729` | `#894534` |
| `temperate/oak-denmyre` | Underworld | `#2B0905` | `#300D0D` | `#E8520D` | `#70170D` | `#70371A` | `#804634` |
| `temperate/combo-forest-extended` | Underworld | `#310D09` | `#39150F` | `#C9481C` | `#621C09` | `#733724` | `#954F34` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/combo-forest` | Trees | `procedural/trees/temperate/entwined-oak-and-birch`, `procedural/trees/temperate/grey-beech`, `procedural/trees/temperate/young-beech` |
|  | Undergrowth | `procedural/undergrowth/temperate/windthrown-oak`, `procedural/undergrowth/temperate/mossy-log` |
|  | Rocks | `procedural/rocks/woodland/boulder-nest` |
|  | Ground | `procedural/ground/forest-floor` |
| `temperate/oak-denmyre` | Trees | `procedural/trees/temperate/kneeling-oak` |
|  | Undergrowth | `procedural/undergrowth/temperate/mossy-log` |
|  | Rocks | `procedural/rocks/jungle/root-gripped-boulder`; `procedural/rocks/woodland/split-boulder` |
| `temperate/combo-forest-extended` | Trees | `procedural/trees/temperate/entwined-oak-and-birch`, `procedural/trees/temperate/grey-beech`, `procedural/trees/temperate/young-beech` |
|  | Undergrowth | `procedural/undergrowth/temperate/windthrown-oak` |
|  | Fungi | `procedural/fungi/surface/fairy-ring` |
|  | Rocks | `procedural/rocks/woodland/outcrop` |
|  | Ground | `procedural/ground/forest-floor` |

## Children

### Oak Denmyre (`temperate/oak-denmyre`)

This child-only biome is selected from `temperate/combo-forest`, not from a region list. Its rarity is `4`.
In that immediate child choice it contributes `1` of `7` slots (14.29%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Oak Denmyre in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-oak-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-oak-denmyre.webp) | [![Oak Denmyre in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-oak-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-oak-denmyre.webp) |

**Shared terrain:** `woodland` (7..24); combined authored contribution `7..24` blocks relative to fluid height.

- **Overworld:** `minecraft:forest` identity; surface 1 block: `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:podzol`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:fern`, `minecraft:short_grass`, `minecraft:moss_carpet`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:lily_of_the_valley`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:soul_soil`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:fire`.

### Combo Forest (`temperate/combo-forest-extended`)

This child-only biome is selected from `temperate/combo-forest`, not from a region list. Its rarity is `2`.
In that immediate child choice it contributes `3` of `7` slots (42.86%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Combo Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-combo-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-combo-forest-extended.webp) | [![Combo Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-combo-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-combo-forest-extended.webp) |

**Shared terrain:** `woodland` (7..29), `drumlins` (0..60); combined authored contribution `7..89` blocks relative to fluid height. `drumlins` makes low, stretched hills that all point the same way.

- **Overworld:** `minecraft:forest` identity; surface 1 block: `minecraft:podzol`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:fern`, `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:rose_bush`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:crimson_nylium`, `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:warped_roots`, `minecraft:crimson_fungus`, `minecraft:warped_fungus`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/combo-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
