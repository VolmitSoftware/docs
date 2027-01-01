---
title: "Biome Atlas — Mountain"
description: "Iris biome atlas entry for frozen/mountains/mountian-alpha in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/mountains/mountian-alpha` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mountain in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-mountains-mountian-alpha.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-mountains-mountian-alpha.webp) | [![Mountain in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-mountains-mountian-alpha.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-mountains-mountian-alpha.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`alpine` makes rough, ridged peaks above nearly flat valley floors. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `alpine` (26..370); combined authored contribution `26..370` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/mountains/mountian-alpha` | Glacial | 36 | 176 / 52 | 4 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `frozen_mountains_mountian_alpha`.
- **Surface:** 3-4 blocks at slope <= 4: `minecraft:snow_block`, `minecraft:powder_snow`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`.
- **Ground cover:** `minecraft:snow`, `minecraft:ice_crystal`, `minecraft:icicle`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_frozen_mountains_mountian_alpha_944cd67c`.
- **Surface:** 3-4 blocks at slope <= 4: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`.
- **Ground cover:** `minecraft:bone_block`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A4C1E0` | `#CCDDEC` | `#6CA4BE` | `#305565` | `#CDDDEA` | `#AAC1D2` |
| Underworld | `#161313` | `#4B6579` | `#B2491B` | `#571810` | `#5A504B` | `#665C58` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/frost/crag`, `procedural/rocks/frost/pressure-ridge` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/mountains/mountian-alpha
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
