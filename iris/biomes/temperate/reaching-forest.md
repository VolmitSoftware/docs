---
title: "Biome Atlas — Tundra Magic Forest"
description: "Iris biome atlas entry for temperate/reaching-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/reaching-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Magic Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-reaching-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-reaching-forest.webp) | [![Tundra Magic Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-reaching-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-reaching-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 7 | 0.1429 | 0.88% |
| Underworld | `temperate` (Temperate) | 1 | 7 | 0.1429 | 0.88% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (9..60); combined authored contribution `9..60` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/reaching-forest` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `temperate_reaching_forest`; underground scatter `minecraft:old_growth_pine_taiga`, `minecraft:windswept_hills`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:pale_moss_carpet`, `minecraft:blue_orchid`, `minecraft:closed_eyeblossom`, `minecraft:brown_mushroom`, `minecraft:sweet_berry_bush`, `minecraft:bush`, `minecraft:poppy`, `minecraft:red_tulip`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_reaching_forest_6d4bc948`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:netherrack`, `minecraft:basalt`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:netherrack`, `minecraft:gravel`; 1 block: `minecraft:soul_soil`, `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:soul_fire`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#5F64CA` | `#6C68B4` | `#4230D6` | `#16124E` | `#4C7AD2` | `#4672F4` |
| Underworld | `#29060C` | `#450A14` | `#D7541F` | `#69250F` | `#8A3A24` | `#8F3230` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/magic/reaching-tree`, `procedural/trees/magic/young-rope-tree` |
| Undergrowth | `procedural/undergrowth/magic/fallen-rope-tree` |
| Rocks | `procedural/rocks/megalith/magic-obelisk`, `procedural/rocks/megalith/menhir`; `procedural/rocks/magic/leaning-shards` |
| Ruins | `procedural/ruins/ruined-arch`; `procedural/sites/circle/trilithon` |
| Ground | `procedural/ground/gravel-patch` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/reaching-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
