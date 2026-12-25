---
title: "Biome Atlas — Birchglass Heath"
description: "Iris biome atlas entry for estranged/birchglass-heath in Overworld and Underworld"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/birchglass-heath` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack and can add crying obsidian at the tips.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `estranged/birchglass-heath` uses `procedural/trees/estranged/birchglass`, `procedural/trees/estranged/wide-birchglass`.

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

The named tree recipes use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to four blocks to meet the terrain.

## Hydrology

Birchglass Heath inherits the dimension's hydrology bed and plant settings. Submerged Overworld beds use gravel, sand, clay, and coarse dirt in `SIMPLEX` patches. Seagrass, tall seagrass, and short kelp grow where source water and depth permit. The grass-and-dirt layers below describe its dry terrain.

Underworld beds use blackstone, basalt, netherrack, and soul soil beneath lava, without aquatic plants. Set `hydrologyPolicy.decorators` on this biome to override its water plants. See [water beds and plants](/iris/biomes/overworld#water-beds-and-plants) for the inherited chances and kelp heights.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:birch_forest`; native-structure derivative `minecraft:birch_forest`; custom identities `estranged_birchglass`.
- **Surface:** 1 block(s): `minecraft:grass_block`; 2 block(s): `minecraft:dirt`; 1-3 block(s): `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Content:** 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:short_grass`, `minecraft:oxeye_daisy`, `minecraft:lily_of_the_valley`, `minecraft:white_tulip`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_birchglass_heath_90308537`.
- **Surface:** 1 block(s): `minecraft:warped_nylium`; 2 block(s): `minecraft:netherrack`; 1-3 block(s): `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Content:** 5 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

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
