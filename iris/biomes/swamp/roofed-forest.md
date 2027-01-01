---
title: "Biome Atlas — Swamp Roofed Forest"
description: "Iris biome atlas entry for swamp/roofed-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/roofed-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Swamp Roofed Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-roofed-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-roofed-forest.webp) | [![Swamp Roofed Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-roofed-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-roofed-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..24); combined authored contribution `7..24` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `swamp/roofed-forest` | Protected | 0 | None | None | None | None / None |
| `swamp/roofed-forest-extended` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `swamp/roofed-forest`: Low wetland forest retains its floor. Its elevated child supplies rock shelves.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:dark_forest`; custom identities `swamp_roofed_forest`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:moss_carpet`, `minecraft:dark_oak_button`.
- **Added spawns:** `minecraft:frog`, `minecraft:bogged`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_roofed_forest_23165d44`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:warped_button`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `swamp/roofed-forest` | Overworld | `#86A6A3` | `#9FB8A7` | `#545C3C` | `#282D16` | `#6C7C45` | `#556C35` |
| `swamp/roofed-forest-extended` | Overworld | `#8CAAA9` | `#A3BCAD` | `#5B6040` | `#2C2F18` | `#76814C` | `#5F713B` |
| `swamp/roofed-forest` | Underworld | `#071F20` | `#200C23` | `#238B86` | `#0B564F` | `#248E7E` | `#207D7D` |
| `swamp/roofed-forest-extended` | Underworld | `#051A1F` | `#230D24` | `#339C8F` | `#065D5D` | `#1E8182` | `#1D7871` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `swamp/roofed-forest` | Trees | `procedural/trees/swamp/thatch-oak`, `procedural/trees/swamp/young-thatch-oak`, `procedural/trees/swamp/penny-bun` |
|  | Undergrowth | `procedural/undergrowth/swamp/rotten-stump`, `procedural/undergrowth/swamp/bog-log` |
|  | Fungi | `procedural/fungi/surface/fairy-ring` |
|  | Rocks | `procedural/rocks/swamp/sunken-boulder` |
| `swamp/roofed-forest-extended` | Trees | `procedural/trees/swamp/thatch-oak`, `procedural/trees/swamp/young-thatch-oak`, `procedural/trees/swamp/penny-bun` |
|  | Undergrowth | `procedural/undergrowth/temperate/mossy-log` |
|  | Fungi | `procedural/fungi/surface/fairy-ring` |
|  | Rocks | `procedural/rocks/swamp/root-gripped-boulder` |
|  | Ground | `procedural/ground/moss-bed` |

## Children

Children that are also direct land roots have their own atlas pages: [`swamp/sea/lake`](/iris/biomes/swamp/sea/lake).

### Swamp Roofed Forest (`swamp/roofed-forest-extended`)

This child-only biome is selected from `swamp/roofed-forest`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Swamp Roofed Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-roofed-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-roofed-forest-extended.webp) | [![Swamp Roofed Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-roofed-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-roofed-forest-extended.webp) |

**Shared terrain:** `moor` (9..54); combined authored contribution `9..54` blocks relative to fluid height. `moor` makes wide soft domes on level shelves.

- **Overworld:** `minecraft:swamp` identity; surface 1 block: `minecraft:grass_block`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:lily_of_the_valley`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:dark_oak_button`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:twisting_vines`.

Direct-root children continue on their own pages: [`swamp/sea/lake`](/iris/biomes/swamp/sea/lake).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/roofed-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
