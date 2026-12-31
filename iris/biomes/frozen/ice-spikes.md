---
title: "Biome Atlas — Ice Spikes"
description: "Iris biome atlas entry for frozen/ice-spikes in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/ice-spikes` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Both packs use matching compact crooked spires, drift boulders, shard fans, frost blooms, and sprigs. Placement chances, variant seeds, dimensions, and support settings match. Large formations use continuous organic supports with a 96-block terrain scan. Underworld uses soul soil and bone for these forms.

This biome places the large forms of the frozen objects: tall crooked spires, wide shard fans, arches, overhangs and spirals. They stand closer together here than in the other frozen biomes, with snow drifts between them.

| Overworld | Underworld |
|---|---|
| [![Ice Spikes in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-ice-spikes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-ice-spikes.webp) | [![Ice Spikes in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-ice-spikes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-ice-spikes.webp) |

## Underground chambers

Both packs list `shapes/frozen/blue-ice` here. The [named cave](/iris/15-caves-carving) opens twisting passages and chambers with broken pillars between world Y −64 and 40. Use `/iris goto biome ice-spikes` for the surface or `/iris goto cave blue-ice` for the underground design. The carved space uses [Ice](/iris/biomes/carving/ice) while the surface keeps Ice Spikes.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ice-field` makes tilted plates with ridges along their seams. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ice-field` (24..100); combined authored contribution `24..100` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/ice-spikes` | Glacial | 28 | 112 / 48 | 2 / 2.25 / 416 | 1 / 1.6 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_plains`; native-structure derivative `minecraft:snowy_plains`; custom identities `frozen_ice_spikes`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:snow_block`; 3 blocks at slope <= 3: `minecraft:dirt`; 3 blocks at slope <= 3: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`.
- **Ground cover:** `minecraft:icicle`, `minecraft:ice_crystal`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_ice_spikes_bb184866`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:soul_soil`; 3 blocks at slope <= 3: `minecraft:soul_soil`; 3 blocks at slope <= 3: `minecraft:soul_soil`, `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:soul_sand`.
- **Ground cover:** `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A0D0E4` | `#D0EAF2` | `#60B5CF` | `#255E6F` | `#CAE3ED` | `#94C4CE` |
| Underworld | `#111A1D` | `#265252` | `#547881` | `#20383C` | `#6B7F81` | `#6A7D82` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/frost/pressure-ridge` |
| Formations | `procedural/formations/ice/`: `large-iceberg`, `large-ice-fissure`, `large-ice-spiral`, `large-ice-overhang`, `large-ice-arch`, `large-crooked-ice-spire`, `snow-drift`, `large-ice-shard-fan` |
| Crystals | `procedural/crystals/surface/frost-bloom`, `procedural/crystals/surface/frost-sprigs` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/ice-spikes
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
