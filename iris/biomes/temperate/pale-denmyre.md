---
title: "Biome Atlas — Pale Denmyre"
description: "Iris biome atlas entry for temperate/pale-denmyre in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/pale-denmyre` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Pale Denmyre in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-pale-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-pale-denmyre.webp) | [![Pale Denmyre in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-pale-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-pale-denmyre.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 5 | 0.2 | 1.23% |
| Underworld | `temperate` (Temperate) | 1 | 5 | 0.2 | 1.23% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..24); combined authored contribution `7..24` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/pale-denmyre` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:dark_forest`; native-structure derivative `minecraft:pale_garden`; custom identities `temperate_pale_denmyre`.
- **Surface:** 1 block: `minecraft:pale_moss_block`, `minecraft:mud`, `minecraft:rooted_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:mud`, `minecraft:calcite`; 6-18 blocks: `minecraft:stone`, `minecraft:tuff`, `minecraft:calcite`. Wall palette: `minecraft:stone`, `minecraft:calcite`, `minecraft:tuff`.
- **Ground cover:** `minecraft:pale_moss_carpet`, `minecraft:closed_eyeblossom`, `minecraft:open_eyeblossom`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`.
- **Creaking encounters:** Heart-bearing pale oak trees spawn a linked Creaking at night when a player is nearby and monster spawning is enabled. Each `vanilla/trees/pale_oak_creaking` variant contains a natural heart between aligned pale oak logs. Destroying the heart removes its Creaking.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_temperate_pale_denmyre_33ec4b0d`.
- **Surface:** 1 block: `minecraft:warped_wart_block`, `minecraft:warped_nylium`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:brown_mushroom`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#777B78` | `#656A67` | `#4D5E63` | `#212B2E` | `#6F746E` | `#9A9D96` |
| Underworld | `#072526` | `#18061D` | `#2B8D7E` | `#0B5C5A` | `#258D84` | `#29887C` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/hollow-pale-oak`, `procedural/trees/temperate/pale-stump-tower` |
| Rocks | `procedural/rocks/pale/split-boulder`, `procedural/rocks/pale/boulder-nest` |
| Ground | `procedural/ground/pale-moss-bed` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/pale-denmyre
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
