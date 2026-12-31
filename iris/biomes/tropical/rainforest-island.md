---
title: "Biome Atlas — Tropical Rainforest Island"
description: "Iris biome atlas entry for tropical/rainforest-island in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/rainforest-island` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Rainforest Island in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest-island.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-rainforest-island.webp) | [![Tropical Rainforest Island in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest-island.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-rainforest-island.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (18..80); combined authored contribution `18..80` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/rainforest-island` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:sparse_jungle`; custom identities `tropical_rainforest_island`.
- **Surface:** 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stripped_jungle_wood`, `minecraft:jungle_leaves`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:bush`, `minecraft:jungle_leaves`, `minecraft:azalea`, `minecraft:jungle_wood`, `minecraft:flowering_azalea`, `minecraft:pink_petals`, `minecraft:red_tulip`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_rainforest_island_8cd1e4bd`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:stripped_crimson_hyphae`, `minecraft:nether_wart_block`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:nether_wart_block`, `minecraft:crimson_fungus`, `minecraft:crimson_hyphae`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#81C9E9` | `#BAE3E1` | `#59C6BE` | `#397E79` | `#6BB540` | `#439A35` |
| Underworld | `#37060A` | `#3D150E` | `#C23D2D` | `#6C0F10` | `#AC3B49` | `#95292C` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/tropical/banyan`, `procedural/trees/tropical/screw-pine` |
| Undergrowth | `procedural/undergrowth/tropical/melon-patch` |
| Rocks | `procedural/rocks/jungle/jungle-stones`, `procedural/rocks/jungle/root-gripped-boulder` |
| Ground | `procedural/ground/moss-bed` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/rainforest-island
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
