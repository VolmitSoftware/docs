---
title: "Biome Atlas — Tundra Redwood Forest"
description: "Iris biome atlas entry for tundra/redwood-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/redwood-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Redwood Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-redwood-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-redwood-forest.webp) | [![Tundra Redwood Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-redwood-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-redwood-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 3 | 0.3333 | 3.82% |
| Overworld | `tundra` (Tundra) | 1 | 3 | 0.3333 | 2.04% |
| Underworld | `forests` (Forests) | 1 | 3 | 0.3333 | 3.82% |
| Underworld | `tundra` (Tundra) | 1 | 3 | 0.3333 | 2.04% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (20..42); combined authored contribution `20..42` blocks relative to fluid height.

Biome identity scatter uses `CELLULAR` noise at zoom `0.45` in the Overworld configuration, so every color fills its own patch of the wood. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/redwood-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/redwood-extended-cliffs` | Cliff | 40 | 152 / 52 | 4 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:taiga`; native-structure derivative `minecraft:dark_forest`; custom identities `tundra_redwood_forest_red`, `tundra_redwood_forest_scarlet`, `tundra_redwood_forest_vermilion`, `tundra_redwood_forest_orange`, `tundra_redwood_forest_gold`.
- **Surface:** 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`, `minecraft:podzol`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:coarse_dirt`, `minecraft:dirt`, `minecraft:stone`.
- **Ground cover:** `minecraft:large_fern`, `minecraft:fern`, `minecraft:leaf_litter`, `minecraft:lily_of_the_valley`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_redwood_forest_dda91a1f`.
- **Surface:** 1 block: `minecraft:soul_soil`; 2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`, `minecraft:basalt`. Wall palette: `minecraft:soul_soil`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

### Autumn leaves

The crowns are red, orange and golden yellow. Two things set the color of a tree:

- **Its place.** Five colors are spread over the wood in patches of about 45 blocks. Jungle and mangrove leaves take the color of the patch they stand in, so a crown on the edge of two patches shows both.
- **Its theme.** Every redwood gets one of three themes from `snippet/procedural-theme/autumn/`: `ember` (tinted leaves with some orange poplar), `amber` (orange poplar with some tinted leaves) or `gold` (yellow poplar with some orange).

Before Minecraft 26.3 there are no poplar leaves. The [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) table then uses acacia and jungle leaves, which take the color of the patch.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/redwood-forest` | Overworld, `tundra_redwood_forest_red` | `#89B2C3` | `#B3CBD1` | `#467977` | `#173B39` | `#C8923F` | `#E42C18` |
| `tundra/redwood-forest` | Overworld, `tundra_redwood_forest_scarlet` | `#89B2C3` | `#B3CBD1` | `#467977` | `#173B39` | `#C8923F` | `#F83E18` |
| `tundra/redwood-forest` | Overworld, `tundra_redwood_forest_vermilion` | `#89B2C3` | `#B3CBD1` | `#467977` | `#173B39` | `#C8923F` | `#FF581A` |
| `tundra/redwood-forest` | Overworld, `tundra_redwood_forest_orange` | `#89B2C3` | `#B3CBD1` | `#467977` | `#173B39` | `#C8923F` | `#FF7E1C` |
| `tundra/redwood-forest` | Overworld, `tundra_redwood_forest_gold` | `#89B2C3` | `#B3CBD1` | `#467977` | `#173B39` | `#C8923F` | `#FFA41E` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_red` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#E43420` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_scarlet` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#F84620` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_vermilion` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FF6022` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_orange` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FF8624` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_gold` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FFAA2A` |
| `tundra/redwood-forest` | Underworld | `#10161A` | `#214B43` | `#609799` | `#264046` | `#6C8184` | `#65757A` |
| `tundra/redwood-extended-cliffs` | Underworld | `#141D20` | `#234E4A` | `#649099` | `#243A41` | `#6F8288` | `#6F8789` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/redwood-forest` | Trees | `procedural/trees/tundra/`: `coast-redwood`, `young-redwood`, `hollow-redwood`, `redwood-ring`, `fallen-redwood` |
|  | Undergrowth, Overworld | `procedural/undergrowth/tundra/`: `bracken`, `root-arches`, `hollow-redwood`, `windthrown-spruce` |
|  | Undergrowth, Underworld | `procedural/undergrowth/tundra/`: `sword-fern`, `root-arches`, `hollow-redwood`, `windthrown-spruce` |
|  | Rocks | `procedural/rocks/taiga/boulder-nest` |
| `tundra/redwood-extended-cliffs` | Trees | `procedural/trees/tundra/coast-redwood`, `procedural/trees/tundra/young-redwood`, `procedural/trees/tundra/redwood-ring` |
|  | Undergrowth, Overworld | `procedural/undergrowth/tundra/bracken`, `procedural/undergrowth/tundra/spruce-thicket`, `procedural/undergrowth/tundra/jagged-stump` |
|  | Undergrowth, Underworld | `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/spruce-thicket`, `procedural/undergrowth/tundra/jagged-stump` |
|  | Rocks | `procedural/rocks/taiga/split-boulder` |

## Children

### Tundra Redwood Cliffs (`tundra/redwood-extended-cliffs`)

This child-only biome is selected from `tundra/redwood-forest`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Redwood Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-redwood-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-redwood-extended-cliffs.webp) | [![Tundra Redwood Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-redwood-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-redwood-extended-cliffs.webp) |

**Shared terrain:** `faults` (27..170); combined authored contribution `27..170` blocks relative to fluid height. `faults` makes level blocks shifted up and down along long straight breaks.

- **Overworld:** `minecraft:taiga` identity; surface 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`, `minecraft:podzol`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:fern`, `minecraft:large_fern`, `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:sweet_berry_bush`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`; 2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/redwood-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
