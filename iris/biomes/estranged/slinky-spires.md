---
title: "Biome Atlas — Wilted Lollipops"
description: "Iris biome atlas entry for estranged/slinky-spires in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/slinky-spires` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Wilted Lollipops in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-slinky-spires.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-slinky-spires.webp) | [![Wilted Lollipops in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-slinky-spires.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-slinky-spires.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |
| Underworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `karst` adds groups of steep towers with level ground between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (9..31), `karst` (0..70); combined authored contribution `9..101` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/slinky-spires` | Sculptural | 32 | 112 / 48 | 2 / 2.25 / 392 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to four blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:forest`; native-structure derivative `minecraft:forest`; custom identities `estranged_slinky_spires`.
- **Surface:** 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:allium`, `minecraft:pink_tulip`, `minecraft:blue_orchid`, `minecraft:short_grass`, `minecraft:lily_of_the_valley`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_slinky_spires_a80590d0`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:twisting_vines_plant`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#E1B4D3` | `#F8D3DB` | `#72BDBF` | `#2A5F61` | `#8BB365` | `#E08FCB` |
| Underworld | `#092022` | `#290E20` | `#239D96` | `#045757` | `#239485` | `#1B7261` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/estranged/pink-lollipop-tree`, `procedural/trees/estranged/teal-lollipop-tree` |
| Undergrowth | `procedural/undergrowth/temperate/hedgerow` |
| Rocks | `procedural/rocks/meadow/boulder-nest` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/slinky-spires
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
