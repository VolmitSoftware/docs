---
title: "Biome Atlas — Sakura Forest"
description: "Iris biome atlas entry for temperate/sakura-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/sakura-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Sakura Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-sakura-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-sakura-forest.webp) | [![Sakura Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-sakura-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-sakura-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 4 | 0.25 | 1.54% |
| Underworld | `temperate` (Temperate) | 1 | 4 | 0.25 | 1.54% |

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
| `temperate/sakura-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:flower_forest`; native-structure derivative `minecraft:forest`; custom identities `temperate_sakura_forest_light`, `temperate_sakura_forest_deep`; underground scatter `minecraft:birch_forest`.
- **Surface:** 1 block: `minecraft:moss_block`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:pink_petals`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:stone_button`, `minecraft:moss_carpet`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_sakura_forest_e92fbeca`.
- **Surface:** 1 block: `minecraft:nether_wart_block`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`, `minecraft:warped_fungus`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `temperate_sakura_forest_light` | `#DAC2D7` | `#F0DFE8` | `#BFA7CA` | `#7A5D80` | `#9DBE7D` | `#E4B0C3` |
| Overworld, `temperate_sakura_forest_deep` | `#D1B7D4` | `#ECD7E5` | `#AD92BE` | `#694A76` | `#87B375` | `#CD8AA7` |
| Underworld | `#300F0C` | `#3D1915` | `#EC5D19` | `#751200` | `#7A3725` | `#8D4B28` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/weeping-cherry`, `procedural/trees/temperate/young-weeping-cherry` |
| Undergrowth | `procedural/undergrowth/temperate/cloud-azalea` |
| Rocks | `procedural/rocks/woodland/split-boulder` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/sakura-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
