---
title: "Biome Atlas — Birchglass Heath"
description: "Iris biome atlas entry for estranged/birchglass-heath in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/birchglass-heath` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Birchglass Heath in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-birchglass-heath.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-birchglass-heath.webp) | [![Birchglass Heath in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-birchglass-heath.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-birchglass-heath.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 3 | 0.3333 | 7.04% |
| Underworld | `estranged` (Estranged) | 1 | 3 | 0.3333 | 7.04% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`moor` makes wide soft domes on level shelves. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `moor` (9..38), `rare-hills` (0..36); combined authored contribution `9..74` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/birchglass-heath` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to four blocks to meet the terrain.

## Hydrology

Birchglass Heath inherits the dimension's hydrology bed and plant settings. Submerged Overworld beds use gravel, sand, clay, and coarse dirt in `SIMPLEX` patches. Seagrass, tall seagrass, and short kelp grow where source water and depth permit. The grass-and-dirt layers below describe its dry terrain.

Underworld beds use blackstone, basalt, netherrack, and soul soil beneath lava, without aquatic plants. Set `hydrologyPolicy.decorators` on this biome to override its water plants. See [water beds and plants](/iris/biomes/overworld#water-beds-and-plants) for the inherited chances and kelp heights.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:birch_forest`; native-structure derivative `minecraft:birch_forest`; custom identities `estranged_birchglass_heath`.
- **Surface:** 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:lily_of_the_valley`, `minecraft:white_tulip`, `minecraft:azure_bluet`, `minecraft:white_candle`, `minecraft:light_blue_candle`, `minecraft:leaf_litter`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_birchglass_heath_90308537`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:brown_mushroom`, `minecraft:white_candle`, `minecraft:light_blue_candle`, `minecraft:warped_roots`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B8CDE4` | `#D7E9E6` | `#8AB7C1` | `#3D5B62` | `#A9C98C` | `#CFE2BE` |
| Underworld | `#072122` | `#1C132F` | `#24A898` | `#0D4D48` | `#328D7F` | `#2D7C6D` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/estranged/birchglass`, `procedural/trees/estranged/wide-birchglass` |
| Undergrowth | `procedural/undergrowth/mountain/heath-cushions` |
| Rocks | `procedural/rocks/highland/bare-rock`, `procedural/rocks/highland/balanced-rock` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/birchglass-heath
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
