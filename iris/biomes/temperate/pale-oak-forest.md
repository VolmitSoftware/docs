---
title: "Biome Atlas — Pale Oak Forest"
description: "Iris biome atlas entry for temperate/pale-oak-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/pale-oak-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Pale Oak Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-pale-oak-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-pale-oak-forest.webp) | [![Pale Oak Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-pale-oak-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-pale-oak-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 6 | 0.1667 | 1.02% |
| Underworld | `temperate` (Temperate) | 1 | 6 | 0.1667 | 1.02% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29), `rare-hills` (0..40); combined authored contribution `7..69` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/pale-oak-forest` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:forest`; native-structure derivative `minecraft:pale_garden`; custom identities `temperate_pale_oak_forest`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:pale_moss_block`, `minecraft:coarse_dirt`; 2-3 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`; 2-5 blocks: `minecraft:stone`, `minecraft:calcite`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:calcite`.
- **Ground cover:** `minecraft:pale_moss_carpet`, `minecraft:short_grass`, `minecraft:closed_eyeblossom`, `minecraft:open_eyeblossom`.
- **Creaking encounters:** Heart-bearing pale oak trees spawn a linked Creaking at night when a player is nearby and monster spawning is enabled. Each `vanilla/trees/pale_oak_creaking` variant contains a natural heart between aligned pale oak logs. Destroying the heart removes its Creaking.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_pale_oak_forest_b7eb343c`.
- **Surface:** 1 block: `minecraft:netherrack`, `minecraft:nether_wart_block`; 2-3 blocks: `minecraft:netherrack`; 2-5 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:fire`, `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B4BCBE` | `#A6AAA7` | `#75868F` | `#364046` | `#7E867A` | `#A8AAA5` |
| Underworld | `#290A0B` | `#391416` | `#C15612` | `#761705` | `#78331F` | `#834F33` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/pale/outcrop` |
| Ground | `procedural/ground/pale-moss-bed` |
| Saved models, Overworld | `vanilla/trees/`: `pale_oak` to `pale_oak_3`, `pale_oak_bonemeal` to `pale_oak_bonemeal_3`, `pale_oak_creaking` to `pale_oak_creaking_3` |
| Saved models, Underworld | `underworld/wastes/vanilla/trees/`: `pale_oak` to `pale_oak_3`, `pale_oak_bonemeal` to `pale_oak_bonemeal_3`, `pale_oak_creaking` to `pale_oak_creaking_3` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/pale-oak-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
