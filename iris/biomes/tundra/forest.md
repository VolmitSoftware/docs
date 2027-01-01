---
title: "Biome Atlas — Tundra Forest"
description: "Iris biome atlas entry for tundra/forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-forest.webp) | [![Tundra Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. `drumlins` adds low, stretched hills that all point the same way. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (20..42), `drumlins` (0..44); combined authored contribution `20..86` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/forest` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/forest-extended-cliffs` | Cliff | 38 | 128 / 44 | 3 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `tundra_forest`; underground scatter `minecraft:old_growth_pine_taiga`, `minecraft:windswept_hills`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:moss_carpet`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:sweet_berry_bush`, `minecraft:large_fern`, `minecraft:brown_mushroom`, `minecraft:leaf_litter`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_forest_bd598b3e`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:basalt`, `minecraft:soul_sand`; 3-5 blocks at slope >= 5.3: `minecraft:soul_soil`, `minecraft:soul_sand`; 1 block: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:warped_fungus`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/forest` | Overworld | `#85AECA` | `#AEC7D4` | `#4C7E85` | `#1A3D42` | `#639C6F` | `#45805B` |
| `tundra/forest-extended-cliffs` | Overworld | `#89B1C8` | `#B1CBD4` | `#568486` | `#204042` | `#779E74` | `#57845F` |
| `tundra/forest` | Underworld | `#10171B` | `#1D4948` | `#64959B` | `#233B42` | `#718289` | `#7E9396` |
| `tundra/forest-extended-cliffs` | Underworld | `#11181D` | `#1E4A47` | `#639395` | `#213A3C` | `#5C6B6F` | `#728588` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/forest` | Trees | `procedural/trees/tundra/black-spruce`, `procedural/trees/tundra/leaning-black-spruce`, `procedural/trees/tundra/black-spruce-clump` |
|  | Undergrowth | `procedural/undergrowth/tundra/spruce-thicket` |
|  | Rocks | `procedural/rocks/taiga/outcrop` |
|  | Ground | `procedural/ground/scree` |
| `tundra/forest-extended-cliffs` | Trees | `procedural/trees/tundra/`: `black-spruce`, `leaning-black-spruce`, `black-spruce-clump`, `pistolbutt-spruce` |
|  | Undergrowth | `procedural/undergrowth/tundra/jagged-stump` |
|  | Rocks | `procedural/rocks/highland/slate-fins`, `procedural/rocks/highland/crag` |
|  | Ground | `procedural/ground/scree` |

## Children

### Tundra Forest Cliffs (`tundra/forest-extended-cliffs`)

This child-only biome is selected from `tundra/forest`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Forest Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-forest-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-forest-extended-cliffs.webp) | [![Tundra Forest Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-forest-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-forest-extended-cliffs.webp) |

**Shared terrain:** `faults` (27..170); combined authored contribution `27..170` blocks relative to fluid height. `faults` makes level blocks shifted up and down along long straight breaks.

- **Overworld:** `minecraft:windswept_hills` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.2: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:moss_carpet`, `minecraft:sweet_berry_bush`, `minecraft:bush`, `minecraft:stone_button`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:basalt`, `minecraft:soul_sand`; 3-5 blocks at slope >= 5.2: `minecraft:soul_soil`, `minecraft:soul_sand`; 1 block: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:polished_blackstone_button`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
