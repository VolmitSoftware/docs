---
title: "Biome Atlas — Tundra Ether"
description: "Iris biome atlas entry for tundra/ether in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/ether` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Ether in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-ether.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-ether.webp) | [![Tundra Ether in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-ether.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-ether.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 13 | 0.0769 | 0.47% |
| Underworld | `tundra` (Tundra) | 1 | 13 | 0.0769 | 0.47% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`upland` makes broad level shelves with small bumps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `upland` (29..57); combined authored contribution `29..57` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/ether` | Forest | 24 | 128 / 44 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/taiga-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `tundra_ether`; underground scatter `minecraft:old_growth_pine_taiga`, `minecraft:windswept_hills`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:lily_of_the_valley`, `minecraft:white_tulip`, `minecraft:azure_bluet`, `minecraft:pale_moss_carpet`, `minecraft:closed_eyeblossom`, `minecraft:fern`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_ether_74965f92`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:basalt`, `minecraft:soul_sand`; 3-5 blocks at slope >= 5.3: `minecraft:soul_soil`, `minecraft:soul_sand`; 1 block: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/ether` | Overworld | `#B6A2EA` | `#C6B2E6` | `#7A5AEE` | `#38287C` | `#CFF0EC` | `#CDAEFF` |
| `tundra/taiga-extended` | Overworld | `#95B9D5` | `#BCD3E0` | `#5D8893` | `#25424A` | `#9FA869` | `#7B8F55` |
| `tundra/ether` | Underworld | `#161A2A` | `#3A4678` | `#6C80B0` | `#262E50` | `#7884A0` | `#8E9CC0` |
| `tundra/taiga-extended` | Underworld | `#121A20` | `#224E52` | `#567F89` | `#2A4148` | `#697C83` | `#799295` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/ether` | Trees | `procedural/trees/magic/mist-mast`, `procedural/trees/magic/drop-tree`, `procedural/trees/magic/young-mist-mast` |
|  | Rocks | `procedural/rocks/megalith/magic-obelisk`, `procedural/rocks/megalith/menhir`; `procedural/rocks/magic/pale-shards` |
|  | Ruins | `procedural/ruins/ruined-arch`; `procedural/sites/circle/trilithon` |
|  | Ground | `procedural/ground/gravel-patch` |
| `tundra/taiga-extended` | Trees | `procedural/trees/tundra/skirted-fir`, `procedural/trees/tundra/weeping-birch`, `procedural/trees/tundra/taiga-snag` |
|  | Undergrowth | `procedural/undergrowth/tundra/jagged-stump` |
|  | Rocks | `procedural/rocks/taiga/outcrop` |
|  | Ground | `procedural/ground/gravel-bar` |

## Children

### Tundra Taiga (`tundra/taiga-extended`)

This child-only biome is selected from `tundra/ether`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `13` of `14` slots (92.86%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Taiga in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-taiga-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-taiga-extended.webp) | [![Tundra Taiga in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-taiga-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-taiga-extended.webp) |

**Shared terrain:** `steppe` (20..42), `old-hills` (0..96); combined authored contribution `20..138` blocks relative to fluid height. `steppe` makes level shelves with low, stretched hills. `old-hills` adds wide, smooth hills.

- **Overworld:** `minecraft:old_growth_spruce_taiga` identity; surface 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:pale_moss_carpet`, `minecraft:white_tulip`, `minecraft:azure_bluet`, `minecraft:short_dry_grass`, `minecraft:bush`, `minecraft:red_shrub`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:bone_block`, `minecraft:crimson_roots`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/ether
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
