---
title: "Biome Atlas — Mangrove Swamp"
description: "Iris biome atlas entry for vanilla/mangrove_swamp in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/mangrove_swamp` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mangrove Swamp in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-mangrove_swamp.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-mangrove_swamp.webp) | [![Mangrove Swamp in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-mangrove_swamp.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-mangrove_swamp.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`marsh` makes level ground with shallow channels that split and join again. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `marsh` (-1..9); combined authored contribution `-1..9` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/mangrove_swamp` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `vanilla/mangrove_swamp`: Mangrove water and rooted banks keep their height-based terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:mangrove_swamp`; native-structure derivative `minecraft:mangrove_swamp`; custom identities `vanilla_mangrove_swamp`.
- **Surface:** 1 block: `minecraft:muddy_mangrove_roots`, `minecraft:mud`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:fern`, `minecraft:moss_carpet`, `minecraft:firefly_bush`, `minecraft:mangrove_propagule`, `minecraft:blue_orchid`, `minecraft:lily_pad`, `minecraft:seagrass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_vanilla_mangrove_swamp_df7ec4c6`.
- **Surface:** 1 block: `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:warped_nylium`; 1 block: `minecraft:soul_soil`; 1-3 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:soul_fire`, `minecraft:twisting_vines`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#92BAD7` | `#BAD5CE` | `#3A7A6A` | `#2A4737` | `#6A7039` | `#8DB127` |
| Underworld | `#11191D` | `#23473A` | `#57828A` | `#22393D` | `#6D8487` | `#657A7B` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/vanilla/prop-root-mangrove`, `procedural/trees/vanilla/tall-mangrove`, `procedural/trees/vanilla/young-mangrove` |
| Undergrowth | `procedural/undergrowth/swamp/mangrove-stilts`, `procedural/undergrowth/swamp/cypress-knees`, `procedural/undergrowth/swamp/reed-bed` |
| Rocks | `procedural/rocks/swamp/bog-stones` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/mangrove_swamp
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
