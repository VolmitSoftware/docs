---
title: "Biome Atlas — Stiltroot Shallows"
description: "Iris biome atlas entry for estranged/stiltroot-shallows in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/stiltroot-shallows` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Stiltroot Shallows in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-stiltroot-shallows.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-stiltroot-shallows.webp) | [![Stiltroot Shallows in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-stiltroot-shallows.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-stiltroot-shallows.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 5 | 0.2 | 4.23% |
| Underworld | `estranged` (Estranged) | 1 | 5 | 0.2 | 4.23% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`marsh` makes level ground with shallow channels that split and join again. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `marsh` (2..7); combined authored contribution `2..7` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/stiltroot-shallows` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `estranged/stiltroot-shallows`: Shallow water and rooted banks keep their height-based terrain.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to five blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:mangrove_swamp`; native-structure derivative `minecraft:mangrove_swamp`; custom identities `estranged_stiltroot_shallows`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:mud`, `minecraft:dirt`; 2-3 blocks: `minecraft:mud`, `minecraft:dirt`. Wall palette: `minecraft:stone`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:mangrove_propagule`, `minecraft:big_dripleaf`, `minecraft:brown_mushroom`, `minecraft:blue_orchid`, `minecraft:lily_pad`, `minecraft:seagrass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_stiltroot_shallows_8e684f5a`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 2-3 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:twisting_vines_plant`, `minecraft:warped_fungus`, `minecraft:brown_mushroom`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#90B0C3` | `#AECCC4` | `#4C7A66` | `#1B3B2E` | `#5E8A3C` | `#54803A` |
| Underworld | `#071C20` | `#120B26` | `#2CA590` | `#0C5E56` | `#389F9B` | `#328885` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/estranged/stiltroot` |
| Undergrowth | `procedural/undergrowth/swamp/reed-bed` |
| Rocks | `procedural/rocks/swamp/bog-stones` |
| Ground | `procedural/ground/cracked-mud` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/stiltroot-shallows
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
