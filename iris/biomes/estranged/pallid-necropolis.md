---
title: "Biome Atlas — Pallid Necropolis"
description: "Iris biome atlas entry for estranged/pallid-necropolis in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/pallid-necropolis` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Pallid Necropolis in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-pallid-necropolis.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-pallid-necropolis.webp) | [![Pallid Necropolis in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-pallid-necropolis.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-pallid-necropolis.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |
| Underworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`sinkholes` makes level ground with round pits. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `sinkholes` (2..40); combined authored contribution `2..40` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/pallid-necropolis` | Sculptural | 26 | 160 / 44 | 2 / 2.25 / 392 | 1 / 1.6 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to four blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:dark_forest`; native-structure derivative `minecraft:pale_garden`; custom identities `estranged_pallid_necropolis`.
- **Surface:** 1 block: `minecraft:pale_moss_block`, `minecraft:calcite`, `minecraft:diorite`, `minecraft:bone_block`; 2-5 blocks: `minecraft:calcite`, `minecraft:diorite`, `minecraft:rooted_dirt`; 8-20 blocks: `minecraft:tuff`, `minecraft:calcite`, `minecraft:stone`. Wall palette: `minecraft:calcite`, `minecraft:diorite`, `minecraft:tuff`, `minecraft:bone_block`.
- **Ground cover:** `minecraft:pale_moss_carpet`, `minecraft:closed_eyeblossom`, `minecraft:open_eyeblossom`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_pallid_necropolis_8bcbe4bc`.
- **Surface:** 1 block: `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:quartz_block`, `minecraft:bone_block`; 2-5 blocks: `minecraft:netherrack`, `minecraft:quartz_block`; 8-20 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:quartz_block`, `minecraft:bone_block`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A8A8A3` | `#858984` | `#7E8B89` | `#596360` | `#8F938C` | `#C6C7C0` |
| Underworld | `#091F25` | `#180B25` | `#379C9C` | `#115757` | `#248177` | `#297B70` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/estranged/pallid-willow`, `procedural/trees/estranged/pallid-spindle` |
| Rocks | `procedural/rocks/pale/outcrop` |
| Ground | `procedural/ground/pale-moss-bed` |
| Remains | `procedural/remains/pallid-grave`, `procedural/remains/pallid-gibbet` |
| Ruins | `procedural/ruins/pallid-marker` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/pallid-necropolis
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
