---
title: "Biome Atlas — Amethyst Rainforest"
description: "Iris biome atlas entry for terralost/amethyst-rainforest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`terralost/amethyst-rainforest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Amethyst Rainforest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-amethyst-rainforest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/terralost-amethyst-rainforest.webp) | [![Amethyst Rainforest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-amethyst-rainforest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/terralost-amethyst-rainforest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |
| Underworld | `terralost` (Terralost) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `karst` adds groups of steep towers with level ground between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (29..53), `karst` (0..100); combined authored contribution `29..153` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `terralost/amethyst-rainforest` | Sculptural | 30 | 128 / 48 | 3 / 2.25 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `terralost_amethyst_rainforest_lilac`, `terralost_amethyst_rainforest_violet`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:stone`, `minecraft:coarse_dirt`, `minecraft:diorite`; 2-4 blocks: `minecraft:dirt`; 1 block: `minecraft:stone`. Wall palette: none.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:tall_grass`, `minecraft:lilac`, `minecraft:allium`, `minecraft:pink_petals`, `minecraft:medium_amethyst_bud`, `minecraft:large_amethyst_bud`, `minecraft:small_amethyst_bud`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_terralost_amethyst_rainforest_56058a4a`.
- **Surface:** 1 block: `minecraft:soul_soil`, `minecraft:basalt`, `minecraft:quartz_block`; 2-4 blocks: `minecraft:soul_soil`; 1 block: `minecraft:basalt`. Wall palette: none.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:soul_fire`, `minecraft:wither_rose`, `minecraft:medium_amethyst_bud`, `minecraft:small_amethyst_bud`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `terralost_amethyst_rainforest_lilac` | `#C7C0F2` | `#E0D7F5` | `#8EA2DE` | `#475378` | `#6DA666` | `#A485DA` |
| Overworld, `terralost_amethyst_rainforest_violet` | `#C2BDF2` | `#DCD4F4` | `#8D9EDD` | `#465078` | `#7FAA6B` | `#896ACE` |
| Underworld | `#111B1F` | `#305162` | `#547B80` | `#263C43` | `#59696D` | `#778B90` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/terralost/amethyst-strangler`, `procedural/trees/terralost/tiered-kapok`, `procedural/trees/terralost/violet-tree-fern` |
| Rocks | `procedural/rocks/jungle/root-gripped-boulder` |
| Ground | `procedural/ground/moss-bed` |
| Crystals | `procedural/crystals/geodes/geode`, `procedural/crystals/geodes/amethyst-seam` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome terralost/amethyst-rainforest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
