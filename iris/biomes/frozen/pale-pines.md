---
title: "Biome Atlas — Pale Pines"
description: "Iris biome atlas entry for frozen/pale-pines in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/pale-pines` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Pale Pines in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-pale-pines.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-pale-pines.webp) | [![Pale Pines in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-pale-pines.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-pale-pines.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 6 | 0.1667 | 0.95% |
| Underworld | `frozen` (Frozen) | 1 | 6 | 0.1667 | 0.95% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (24..46); combined authored contribution `24..46` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/pale-pines` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_taiga`; native-structure derivative `minecraft:snowy_taiga`; custom identities `frozen_pale_pines`.
- **Surface:** 0-1 blocks: `minecraft:snow_block`; 1 block: `minecraft:pale_moss_block`, `minecraft:grass_block`; 3-6 blocks: `minecraft:dirt`, `minecraft:calcite`, `minecraft:packed_ice`; 6-18 blocks: `minecraft:stone`, `minecraft:calcite`. Wall palette: `minecraft:stone`, `minecraft:calcite`, `minecraft:packed_ice`.
- **Ground cover:** `minecraft:snow`, `minecraft:pale_moss_carpet`, `minecraft:closed_eyeblossom`.
- **Creaking encounters:** Heart-bearing pale oak trees spawn a linked Creaking at night when a player is nearby and monster spawning is enabled. Each `vanilla/trees/pale_oak_creaking` variant contains a natural heart between aligned pale oak logs. Destroying the heart removes its Creaking.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_pale_pines_3ea25f8c`.
- **Surface:** 0-1 blocks: `minecraft:soul_soil`; 1 block: `minecraft:warped_wart_block`, `minecraft:soul_soil`; 3-6 blocks: `minecraft:soul_soil`, `minecraft:basalt`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:soul_soil`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#C2D1D7` | `#DCE6E8` | `#82A1AF` | `#728A99` | `#D5DDDC` | `#BCC3C2` |
| Underworld | `#131C20` | `#295456` | `#557B80` | `#234144` | `#637377` | `#6D7F85` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/frozen/mourning-pine`, `procedural/trees/frozen/hooded-pine` |
| Rocks | `procedural/rocks/pale/split-boulder`, `procedural/rocks/pale/boulder-nest` |
| Saved models, Overworld | `vanilla/trees/`: `pale_oak_creaking` to `pale_oak_creaking_3` |
| Saved models, Underworld | `underworld/warped/vanilla/trees/`: `pale_oak_creaking` to `pale_oak_creaking_3` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/pale-pines
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
