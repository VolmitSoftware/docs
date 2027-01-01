---
title: "Biome Atlas — Savanna Plateau"
description: "Iris biome atlas entry for savanna/plateau in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`savanna/plateau` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Savanna Plateau in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-plateau.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-plateau.webp) | [![Savanna Plateau in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-plateau.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-plateau.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`upland` makes broad level shelves with small bumps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `upland` (22..48); combined authored contribution `22..48` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `savanna/plateau` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:savanna_plateau`; native-structure derivative `minecraft:savanna`; custom identities `savanna_plateau`; underground scatter `minecraft:savanna`, `minecraft:desert`; sky scatter `minecraft:desert`, `minecraft:savanna`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:granite`; 3-5 blocks at slope >= 4.6: `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:gravel`, `minecraft:coarse_dirt`, `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:cactus_flower`, `minecraft:torchflower`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_savanna_plateau_f5a10088`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:magma_block`; 3-5 blocks at slope >= 4.6: `minecraft:netherrack`, `minecraft:gravel`; 1 block: `minecraft:soul_soil`, `minecraft:netherrack`, `minecraft:magma_block`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:fire`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#9CBBDA` | `#E5D1B4` | `#5B9499` | `#294C4F` | `#DCBA56` | `#BB963D` |
| Underworld | `#2A0506` | `#371606` | `#BE5012` | `#711A10` | `#78331F` | `#7C4526` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/savanna/quiver-tree`, `procedural/trees/savanna/young-quiver-tree` |
| Undergrowth | `procedural/undergrowth/hot/agave` |
| Rocks | `procedural/rocks/savanna/balanced-rock`, `procedural/rocks/savanna/boulder-nest` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome savanna/plateau
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
