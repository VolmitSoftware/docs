---
title: "Biome Atlas — Magnetics Frozen"
description: "Iris biome atlas entry for magnetics/frozen in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`magnetics/frozen` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Both packs use matching compact crooked spires, drift boulders, shard fans, frost blooms, and sprigs. Placement chances, variant seeds, dimensions, and support settings match. Large formations use continuous organic supports with a 96-block terrain scan. Underworld uses blackstone and crying obsidian for these forms.

| Overworld | Underworld |
|---|---|
| [![Magnetics Frozen in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-frozen.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-frozen.webp) | [![Magnetics Frozen in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-frozen.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-frozen.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |
| Underworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`magnetics/frozen` makes tilted plates with ridges along their seams. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `magnetics/frozen` (8..36); combined authored contribution `8..36` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `magnetics/frozen` | Magnetic | 18 | 112 / 36 | None | 1 / 1.6 | `HEXAGON` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:frozen_peaks`; native-structure derivative `minecraft:frozen_peaks`; custom identities `magnetics_frozen`.
- **Surface:** 1 block: `minecraft:snow_block`, `minecraft:powder_snow`; 1-3 blocks: `minecraft:packed_ice`, `minecraft:snow_block`; 3-6 blocks: `minecraft:blue_ice`, `minecraft:ice`, `minecraft:packed_ice`; 6-18 blocks: `minecraft:diorite`, `minecraft:stone`, `minecraft:andesite`, `minecraft:blue_ice`. Wall palette: `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:ice`, `minecraft:diorite`.
- **Ground cover:** `minecraft:snow`, `minecraft:icicle`, `minecraft:ice_crystal`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_magnetics_frozen_f3cc3252`.
- **Surface:** 1 block: `minecraft:blackstone`; 1-3 blocks: `minecraft:blackstone`; 3-6 blocks: `minecraft:blackstone`; 6-18 blocks: `minecraft:quartz_block`, `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:quartz_block`.
- **Ground cover:** `minecraft:pointed_dripstone`, `minecraft:dead_tube_coral`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#ACB9E2` | `#D2D0EF` | `#7C99CD` | `#374A6D` | `#C7D0EC` | `#A9B7D8` |
| Underworld | `#161312` | `#545F80` | `#C75025` | `#592118` | `#544844` | `#625856` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `magnetics/frozen` | Trees | `procedural/trees/magnetics/pole-spruce` |
|  | Undergrowth | `procedural/undergrowth/magnetics/frost-filings` |
|  | Rocks | `procedural/rocks/frost/pressure-ridge`; `procedural/rocks/magnetic/ferro-bloom` |
|  | Formations | `procedural/formations/ice/`: `crooked-ice-spire`, `ice-shard-fan`, `ice-spiral`, `ice-overhang`, `snow-drift` |
|  | Crystals | `procedural/crystals/surface/frost-bloom`, `procedural/crystals/surface/frost-sprigs` |
| `magnetics/frozen` islands | Trees | `procedural/trees/magnetics/pole-spruce` |
|  | Undergrowth | `procedural/undergrowth/magnetics/frost-filings` |

## Children

No ordinary child biomes are declared.

## Floating variants

- **Overworld: [`frozen/vander`](/iris/biomes/frozen/vander):** rarity `1`, altitude `150..185` blocks above the surface, top mode `NOISE`, maximum thickness `76`, carving biome `carving/ice/rime-garden`; decorators inherit and objects inherit.
- **Overworld: [`frozen/vander`](/iris/biomes/frozen/vander):** rarity `1`, altitude `110..145` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/ice/needle-thicket`; decorators inherit and objects inherit.
- **Overworld: [`frozen/vander`](/iris/biomes/frozen/vander):** rarity `1`, altitude `220..270` blocks above the surface, top mode `NOISE`, maximum thickness `80`, carving biome `carving/ice/ice-forest`; decorators inherit and objects inherit.
- **Underworld: [`frozen/vander`](/iris/biomes/frozen/vander):** rarity `1`, altitude `150..185` blocks above the surface, top mode `NOISE`, maximum thickness `76`, carving biome `carving/ice/rime-garden`; decorators inherit and objects inherit.
- **Underworld: [`frozen/vander`](/iris/biomes/frozen/vander):** rarity `1`, altitude `110..145` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/ice/needle-thicket`; decorators inherit and objects inherit.
- **Underworld: [`frozen/vander`](/iris/biomes/frozen/vander):** rarity `1`, altitude `220..270` blocks above the surface, top mode `NOISE`, maximum thickness `80`, carving biome `carving/ice/ice-forest`; decorators inherit and objects inherit.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome magnetics/frozen
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
