---
title: "Biome Atlas — Mistveil Swamp"
description: "Iris biome atlas entry for estranged/mistveil-swamp in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/mistveil-swamp` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Mistveil Swamp in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-mistveil-swamp.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-mistveil-swamp.webp) | [![Mistveil Swamp in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-mistveil-swamp.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-mistveil-swamp.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |
| Underworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`fen` makes level shelves with small soft mounds. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `fen` (5..13), `rare-hills` (0..30); combined authored contribution `5..43` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/mistveil-swamp` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `estranged/mistveil-swamp`: Wetland water and soft banks keep their height-based terrain.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to four blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:swamp`; custom identities `estranged_mistveil_swamp`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:podzol`, `minecraft:mud`; 2-3 blocks: `minecraft:dirt`, `minecraft:mud`. Wall palette: `minecraft:stone`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:fern`, `minecraft:short_grass`, `minecraft:moss_carpet`, `minecraft:blue_orchid`, `minecraft:firefly_bush`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:lily_pad`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_mistveil_swamp_eb0851e8`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 2-3 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:brown_mushroom`, `minecraft:warped_fungus`, `minecraft:twisting_vines_plant`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8DA8A6` | `#A3B6AE` | `#456658` | `#1A3027` | `#506A3C` | `#3D5C35` |
| Underworld | `#081D22` | `#0F0A25` | `#29999A` | `#0C4F4A` | `#339287` | `#348F80` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/estranged/mistveil-spire`, `procedural/trees/estranged/young-mistveil` |
| Undergrowth | `procedural/undergrowth/swamp/bog-log` |
| Rocks | `procedural/rocks/swamp/sunken-boulder` |
| Ground | `procedural/ground/moss-bed` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/mistveil-swamp
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
