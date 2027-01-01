---
title: "Biome Atlas — Tundra Magic Violet Forest"
description: "Iris biome atlas entry for temperate/reaching-forest-violet in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/reaching-forest-violet` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Magic Violet Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-reaching-forest-violet.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-reaching-forest-violet.webp) | [![Tundra Magic Violet Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-reaching-forest-violet.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-reaching-forest-violet.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 7 | 0.1429 | 1.64% |
| Underworld | `forests` (Forests) | 1 | 7 | 0.1429 | 1.64% |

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
| `temperate/reaching-forest-violet` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `temperate_reaching_forest_violet`; underground scatter `minecraft:old_growth_pine_taiga`, `minecraft:windswept_hills`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:allium`, `minecraft:lilac`, `minecraft:white_tulip`, `minecraft:amethyst_cluster`, `minecraft:large_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:firefly_bush`, `minecraft:poppy`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_reaching_forest_violet_4e8f0da2`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:netherrack`, `minecraft:basalt`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:netherrack`, `minecraft:gravel`; 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:twisting_vines`, `minecraft:glowstone`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#BC72E6` | `#C684E2` | `#6A3CEA` | `#2E1470` | `#C27EE4` | `#B646F2` |
| Underworld | `#24082A` | `#3E0C40` | `#B03A8C` | `#4A1248` | `#7E3466` | `#8C3A74` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/magic/bell-tree`, `procedural/trees/magic/young-bell-tree` |
| Undergrowth | `procedural/undergrowth/magic/bowed-bush` |
| Rocks | `procedural/rocks/megalith/magic-obelisk`, `procedural/rocks/megalith/menhir`; `procedural/rocks/magic/leaning-shards` |
| Ruins | `procedural/ruins/ruined-arch`; `procedural/sites/circle/trilithon` |
| Ground | `procedural/ground/gravel-bar` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/reaching-forest-violet
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
