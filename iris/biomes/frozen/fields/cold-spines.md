---
title: "Biome Atlas — Cold Spines"
description: "Iris biome atlas entry for frozen/fields/cold-spines in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/fields/cold-spines` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Cold Spines in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-cold-spines.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-fields-cold-spines.webp) | [![Cold Spines in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-cold-spines.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-fields-cold-spines.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ice-field` makes tilted plates with ridges along their seams. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ice-field` (24..66); combined authored contribution `24..66` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/fields/cold-spines` | Hills | 22 | 112 / 44 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_plains`; native-structure derivative `minecraft:snowy_plains`; custom identities `frozen_fields_cold_spines_deep`, `frozen_fields_cold_spines_middle`, `frozen_fields_cold_spines_pale`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:snow_block`; 3 blocks at slope <= 3: `minecraft:dirt`; 3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`, `minecraft:cyan_terracotta`.
- **Ground cover:** `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`, `minecraft:white_tulip`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_fields_cold_spines_b4b44f68`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:soul_soil`; 3 blocks at slope <= 3: `minecraft:soul_soil`; 3 blocks at slope <= 3: `minecraft:soul_soil`, `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:soul_sand`, `minecraft:warped_nylium`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld, `frozen_fields_cold_spines_deep` | `#AFBFD8` | `#D2DCE8` | `#688DB2` | `#2F475F` | `#CCDAE3` | `#345175` |
| Overworld, `frozen_fields_cold_spines_middle` | `#B2C2DA` | `#D5DFEB` | `#6A90B4` | `#314960` | `#CFDDE6` | `#6683A2` |
| Overworld, `frozen_fields_cold_spines_pale` | `#B5C6DC` | `#D8E3ED` | `#6E94B5` | `#334B60` | `#D3E0E8` | `#96AEC5` |
| Underworld | `#0F161A` | `#264256` | `#517B83` | `#2C454B` | `#6B7D81` | `#7B8F94` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/frozen/spine-pine`, `procedural/trees/frozen/young-spine-pine` |
| Undergrowth | `procedural/undergrowth/frozen/rime-brush` |
| Rocks | `procedural/rocks/frost/pressure-ridge` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/fields/cold-spines
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
