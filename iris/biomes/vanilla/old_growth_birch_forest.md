---
title: "Biome Atlas — Old Growth Birch Forest"
description: "Iris biome atlas entry for vanilla/old_growth_birch_forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/old_growth_birch_forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Old Growth Birch Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-old_growth_birch_forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-old_growth_birch_forest.webp) | [![Old Growth Birch Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-old_growth_birch_forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-old_growth_birch_forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Underworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |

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
| `vanilla/old_growth_birch_forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_birch_forest`; native-structure derivative `minecraft:old_growth_birch_forest`; custom identities `vanilla_old_growth_birch_forest`.
- **Surface:** 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:wildflowers`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:lilac`, `minecraft:rose_bush`, `minecraft:peony`, `minecraft:leaf_litter`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_vanilla_old_growth_birch_forest_255f3354`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#95BAEA` | `#BDD8EC` | `#5B9DCA` | `#144461` | `#88BB67` | `#6BA941` |
| Underworld | `#280C0B` | `#37130F` | `#E56014` | `#711D01` | `#75391C` | `#844D2F` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/vanilla/old-growth-birch`, `procedural/trees/vanilla/broken-old-birch` |
| Undergrowth | `procedural/undergrowth/temperate/birch-stool`, `procedural/undergrowth/temperate/mossy-log` |
| Rocks | `procedural/rocks/woodland/outcrop` |
| Ground | `procedural/ground/forest-floor` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/old_growth_birch_forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
