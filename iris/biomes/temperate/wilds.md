---
title: "Biome Atlas — Temperate Wilds"
description: "Iris biome atlas entry for temperate/wilds in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/wilds` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Temperate Wilds in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-wilds.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-wilds.webp) | [![Temperate Wilds in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-wilds.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-wilds.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |
| Underworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`plain` makes broad level shelves joined by gentle ramps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `plain` (7..23); combined authored contribution `7..23` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/wilds` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/highlands` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/wilds-extended` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `temperate_wilds`.
- **Surface:** 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:carrots`, `minecraft:potatoes`, `minecraft:beetroots`, `minecraft:dandelion`, `minecraft:poppy`, `minecraft:rose_bush`, `minecraft:oxeye_daisy`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_wilds_130639fb`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:nether_wart`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `temperate/wilds` | Overworld | `#80B3CC` | `#B4CFD3` | `#276B79` | `#06323B` | `#479849` | `#34773F` |
| `temperate/highlands` | Overworld | `#91B5DD` | `#BCD4E1` | `#508CA7` | `#1E4454` | `#86B06C` | `#659957` |
| `temperate/wilds-extended` | Overworld | `#8AB6D1` | `#BAD2D8` | `#2F6F79` | `#0C353B` | `#5A9C4B` | `#447B42` |
| `temperate/wilds` | Underworld | `#2E0608` | `#310D13` | `#CE4006` | `#722003` | `#6E4228` | `#7D4C2F` |
| `temperate/highlands` | Underworld | `#2C0C0A` | `#341011` | `#DE591F` | `#671A11` | `#7C3929` | `#894B35` |
| `temperate/wilds-extended` | Underworld | `#2C0B0D` | `#330F14` | `#E35824` | `#761B07` | `#8A4424` | `#9A4D37` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/wilds` | Undergrowth | `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/hedgerow` |
|  | Rocks | `procedural/rocks/meadow/outcrop` |
| `temperate/highlands` | Undergrowth | `procedural/undergrowth/temperate/coppice-stool`, `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/windthrown-oak` |
|  | Rocks | `procedural/rocks/highland/tor`; `procedural/rocks/woodland/outcrop` |
| `temperate/wilds-extended` | Undergrowth | `procedural/undergrowth/mountain/gorse` |
|  | Rocks | `procedural/rocks/highland/balanced-rock`; `procedural/rocks/meadow/crag` |

## Children

### Temperate Highlands (`temperate/highlands`)

This child-only biome is selected from `temperate/wilds`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Temperate Highlands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-highlands.webp) | [![Temperate Highlands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-highlands.webp) |

**Shared terrain:** `upland` (16..40); combined authored contribution `16..40` blocks relative to fluid height. `upland` makes broad level shelves with small bumps.

- **Overworld:** `minecraft:forest` identity; surface 1 block: `minecraft:grass_block`, `minecraft:podzol`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:allium`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:brown_mushroom`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.

### Temperate Wilds (`temperate/wilds-extended`)

This child-only biome is selected from `temperate/wilds`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Temperate Wilds in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-wilds-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-wilds-extended.webp) | [![Temperate Wilds in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-wilds-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-wilds-extended.webp) |

**Shared terrain:** `upland` (20..46); combined authored contribution `20..46` blocks relative to fluid height.

- **Overworld:** `minecraft:plains` identity; surface 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:carrots`, `minecraft:potatoes`, `minecraft:beetroots`, `minecraft:dandelion`, `minecraft:poppy`, `minecraft:rose_bush`, `minecraft:oxeye_daisy`, and 1 more.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:nether_wart`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/wilds
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
