---
title: "Biome Atlas — Oak Forest"
description: "Iris biome atlas entry for temperate/oak-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/oak-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Oak Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-oak-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-oak-forest.webp) | [![Oak Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-oak-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-oak-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 3 | 0.3333 | 2.05% |
| Underworld | `temperate` (Temperate) | 1 | 3 | 0.3333 | 2.05% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29), `rare-hills` (0..44); combined authored contribution `7..73` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/oak-forest` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/oak-forest-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:forest`; native-structure derivative `minecraft:forest`; custom identities `temperate_oak_forest`.
- **Surface:** 1 block: `minecraft:podzol`, `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:cobblestone`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:leaf_litter`, `minecraft:poppy`, `minecraft:dandelion`, `minecraft:oxeye_daisy`, `minecraft:red_mushroom`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_oak_forest_47f30c01`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1 block: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `temperate/oak-forest` | Overworld | `#8CB6DB` | `#BAD4DF` | `#498AA1` | `#1A4351` | `#85A64B` | `#6A963B` |
| `temperate/oak-forest-extended` | Overworld | `#96BADF` | `#C0D7E3` | `#4F8FA2` | `#1E4651` | `#92AA51` | `#789A41` |
| `temperate/oak-forest` | Underworld | `#2E0E0B` | `#33100A` | `#D1651D` | `#752211` | `#824C2D` | `#92412D` |
| `temperate/oak-forest-extended` | Underworld | `#280806` | `#36130A` | `#BC621C` | `#622208` | `#874931` | `#814531` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/oak-forest` | Trees | `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/old-oak`, `procedural/trees/temperate/stag-headed-oak` |
|  | Undergrowth | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/coppice-stool`, `procedural/undergrowth/temperate/pumpkin-patch` |
|  | Rocks | `procedural/rocks/woodland/boulder-nest` |
|  | Ground | `procedural/ground/forest-floor` |
| `temperate/oak-forest-extended` | Trees | `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/old-oak`, `procedural/trees/temperate/stag-headed-oak` |
|  | Undergrowth | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/windthrown-oak` |
|  | Rocks | `procedural/rocks/woodland/outcrop`, `procedural/rocks/woodland/split-boulder` |

## Children

### Oak Forest (`temperate/oak-forest-extended`)

This child-only biome is selected from `temperate/oak-forest`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Oak Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-oak-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-oak-forest-extended.webp) | [![Oak Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-oak-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-oak-forest-extended.webp) |

**Shared terrain:** `woodland` (7..29), `old-hills` (0..90); combined authored contribution `7..119` blocks relative to fluid height. `old-hills` makes wide, smooth hills.

- **Overworld:** `minecraft:forest` identity; surface 1 block: `minecraft:podzol`, `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:leaf_litter`, `minecraft:poppy`, `minecraft:dandelion`, `minecraft:oxeye_daisy`, `minecraft:red_mushroom`, `minecraft:bush`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1 block: `minecraft:netherrack`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/oak-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
