---
title: "Biome Atlas — Grove"
description: "Iris biome atlas entry for vanilla/grove in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/grove` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Grove in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-grove.webp) | [![Grove in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-grove.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. `ranges` adds long mountain chains with wide level valleys. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (22..44), `ranges` (0..220); combined authored contribution `22..264` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/grove` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:grove`; native-structure derivative `minecraft:grove`; custom identities `vanilla_grove`.
- **Surface:** 0-2 blocks at slope <= 3.5: `minecraft:snow_block`; 1 block at slope <= 3.5: `minecraft:grass_block`; 7-18 blocks at slope <= 3.5: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:snow`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_vanilla_grove_0ebc8f16`.
- **Surface:** 0-2 blocks at slope <= 3.5: `minecraft:soul_soil`; 1 block at slope <= 3.5: `minecraft:soul_soil`; 7-18 blocks at slope <= 3.5: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A9BEE9` | `#CBDDF0` | `#5D82B6` | `#1D3657` | `#80B497` | `#60A17B` |
| Underworld | `#10171B` | `#264758` | `#5C838C` | `#2A3F46` | `#67777E` | `#788C93` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/vanilla/snow-laden-spruce`, `procedural/trees/vanilla/drifted-spruce` |
| Undergrowth | `procedural/undergrowth/frozen/creeping-pine` |
| Rocks | `procedural/rocks/frost/erratic`, `procedural/rocks/frost/crag` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/grove
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
