---
title: "Biome Atlas — Tropical Mountain Plains"
description: "Iris biome atlas entry for tropical/mountain-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/mountain-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Mountain Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-mountain-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-mountain-plains.webp) | [![Tropical Mountain Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-mountain-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-mountain-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`upland` makes broad level shelves with small bumps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `upland` (29..63); combined authored contribution `29..63` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/mountain-plains` | Mountain | 24 | 160 / 48 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `tropical_mountain_plains`.
- **Surface:** 1 block at slope <= 4.5: `minecraft:grass_block`; 2 blocks at slope <= 4.5: `minecraft:dirt`. Wall palette: none.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:pink_petals`, `minecraft:pink_tulip`, `minecraft:oxeye_daisy`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_tropical_mountain_plains_54f0e163`.
- **Surface:** 1 block at slope <= 4.5: `minecraft:basalt`; 2 blocks at slope <= 4.5: `minecraft:blackstone`. Wall palette: none.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:nether_wart_block`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A3C0E8` | `#DED6ED` | `#5CADB7` | `#3A6E74` | `#7AAE41` | `#4F9433` |
| Underworld | `#151212` | `#426873` | `#B14A1D` | `#4C1E15` | `#514643` | `#615A56` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/tropical/floss-silk-tree` |
| Undergrowth | `procedural/undergrowth/tropical/taro`, `procedural/undergrowth/tropical/melon-patch` |
| Rocks | `procedural/rocks/jungle/split-boulder`, `procedural/rocks/jungle/jungle-stones` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/mountain-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
