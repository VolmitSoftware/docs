---
title: "Biome Atlas — Mushroom Plains"
description: "Iris biome atlas entry for mushroom/plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mushroom/plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mushroom Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-plains.webp) | [![Mushroom Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `mushroom` (Mushroom) | 1 | 1 | 1 | 25.00% |
| Underworld | `mushroom` (Mushroom) | 1 | 1 | 1 | 25.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`moor` makes wide soft domes on level shelves. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `moor` (17..31); combined authored contribution `17..31` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mushroom/plains` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:mushroom_fields`; native-structure derivative `minecraft:mushroom_fields`; custom identities `mushroom_plains`.
- **Surface:** 1 block: `minecraft:mycelium`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:stone_button`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`.
Overworld mobs follow this biome's native derivative spawn table. See [Mushroom ecology](/iris/biomes/mushroom#ecology).

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_mushroom_plains_b788c088`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:warped_fungus`, `minecraft:brown_mushroom`, `minecraft:nether_sprouts`, `minecraft:warped_roots`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#BFB7E5` | `#DACBED` | `#A29DD4` | `#575378` | `#B79FCD` | `#CDB2DC` |
| Underworld | `#092424` | `#241129` | `#2DA199` | `#08544B` | `#279181` | `#268D86` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/mushroom/puffball`, `procedural/trees/mushroom/fairy-ring`, `procedural/trees/mushroom/giant-parasol` |
| Rocks | `procedural/rocks/mushroom/mushroom-rock`, `procedural/rocks/mushroom/boulder-nest` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mushroom/plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
