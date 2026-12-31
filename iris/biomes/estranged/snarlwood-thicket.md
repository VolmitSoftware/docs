---
title: "Biome Atlas — Snarlwood Thicket"
description: "Iris biome atlas entry for estranged/snarlwood-thicket in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/snarlwood-thicket` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Snarlwood Thicket in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-snarlwood-thicket.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-snarlwood-thicket.webp) | [![Snarlwood Thicket in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-snarlwood-thicket.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-snarlwood-thicket.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 3 | 0.3333 | 7.04% |
| Underworld | `estranged` (Estranged) | 1 | 3 | 0.3333 | 7.04% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`moor` makes wide soft domes on level shelves. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `moor` (9..50), `rare-hills` (0..44); combined authored contribution `9..94` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/snarlwood-thicket` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to four blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:dark_forest`; native-structure derivative `minecraft:dark_forest`; custom identities `estranged_snarlwood_thicket`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:podzol`, `minecraft:coarse_dirt`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:mossy_cobblestone`, `minecraft:cobblestone`.
- **Ground cover:** `minecraft:fern`, `minecraft:short_grass`, `minecraft:bush`, `minecraft:large_fern`, `minecraft:dead_bush`, `minecraft:red_shrub`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:cobweb`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_snarlwood_thicket_ac2e8269`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:twisting_vines_plant`, `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:cobweb`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8C90AB` | `#AEA7B9` | `#405165` | `#192532` | `#50663A` | `#435B2E` |
| Underworld | `#0A2326` | `#19051B` | `#33ABAB` | `#0B5152` | `#329B96` | `#228A7F` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/estranged/snarlwood` |
| Undergrowth | `procedural/undergrowth/temperate/bramble-thicket` |
| Rocks | `procedural/rocks/taiga/split-boulder`, `procedural/rocks/taiga/erratic` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/snarlwood-thicket
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
