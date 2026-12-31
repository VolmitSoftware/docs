---
title: "Biome Atlas — Pale Oak Highlands"
description: "Iris biome atlas entry for mountain/pale-oak-highlands in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mountain/pale-oak-highlands` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Pale Oak Highlands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-pale-oak-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-pale-oak-highlands.webp) | [![Pale Oak Highlands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-pale-oak-highlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-pale-oak-highlands.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 6 | 0.1667 | 1.02% |
| Underworld | `tundra` (Tundra) | 1 | 6 | 0.1667 | 1.02% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`moor` makes wide soft domes on level shelves. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `moor` (14..50); combined authored contribution `14..50` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mountain/pale-oak-highlands` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_spruce_taiga`; native-structure derivative `minecraft:pale_garden`; custom identities `mountain_pale_oak_highlands`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:pale_moss_block`, `minecraft:grass_block`; 2-4 blocks at slope >= 3.4: `minecraft:calcite`, `minecraft:diorite`, `minecraft:tuff`; 3-5 blocks at slope <= 3.3: `minecraft:dirt`, `minecraft:rooted_dirt`. Wall palette: `minecraft:calcite`, `minecraft:stone`, `minecraft:tuff`, `minecraft:diorite`.
- **Ground cover:** `minecraft:pale_moss_carpet`, `minecraft:short_grass`, `minecraft:closed_eyeblossom`, `minecraft:open_eyeblossom`, `minecraft:dead_bush`.
- **Creaking encounters:** Heart-bearing pale oak trees spawn a linked Creaking at night when a player is nearby and monster spawning is enabled. Each `vanilla/trees/pale_oak_creaking` variant contains a natural heart between aligned pale oak logs. Destroying the heart removes its Creaking.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mountain_pale_oak_highlands_887ab35a`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:nether_wart_block`, `minecraft:basalt`; 2-4 blocks at slope >= 3.4: `minecraft:blackstone`, `minecraft:quartz_block`; 3-5 blocks at slope <= 3.3: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`, `minecraft:quartz_block`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:bone_block`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B7C3C9` | `#C5CCCA` | `#829A9E` | `#3C4B4E` | `#919A8E` | `#B1B5AF` |
| Underworld | `#191515` | `#5A646C` | `#CB4F1E` | `#58281B` | `#655953` | `#5D5452` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/mountain/antler-oak`, `procedural/trees/mountain/combed-pale-oak` |
| Rocks | `procedural/rocks/pale/split-boulder`, `procedural/rocks/pale/outcrop` |
| Ground | `procedural/ground/pale-moss-bed` |
| Saved models, Overworld | `vanilla/trees/`: `pale_oak_creaking` to `pale_oak_creaking_3` |
| Saved models, Underworld | `underworld/wastes/vanilla/trees/`: `pale_oak_creaking` to `pale_oak_creaking_3` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mountain/pale-oak-highlands
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
