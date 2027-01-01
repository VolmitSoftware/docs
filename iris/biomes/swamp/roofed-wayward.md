---
title: "Biome Atlas — Swamp Roofed Wayward"
description: "Iris biome atlas entry for swamp/roofed-wayward in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/roofed-wayward` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Swamp Roofed Wayward in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-roofed-wayward.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-roofed-wayward.webp) | [![Swamp Roofed Wayward in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-roofed-wayward.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-roofed-wayward.webp) |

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
| `swamp/roofed-wayward` | Protected | 0 | None | None | None | None / None |
| `swamp/roofed-wayward-extended` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `swamp/roofed-wayward`: Low wetland forest retains its floor. Its elevated child supplies rock shelves.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:dark_forest`; custom identities `swamp_roofed_wayward`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:moss_carpet`, `minecraft:leaf_litter`, `minecraft:dead_bush`, `minecraft:dark_oak_button`.
- **Added spawns:** `minecraft:frog`, `minecraft:bogged`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_roofed_wayward_0dc9dae2`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:warped_button`, `minecraft:twisting_vines`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `swamp/roofed-wayward` | Overworld | `#82A2A7` | `#97B6AB` | `#475940` | `#1F2B1A` | `#617748` | `#4A6838` |
| `swamp/roofed-wayward-extended` | Overworld | `#89A6AC` | `#9BBAB1` | `#4E5C43` | `#232D1B` | `#6B7C4D` | `#546C3D` |
| `swamp/roofed-wayward` | Underworld | `#051C20` | `#21091D` | `#238E81` | `#135A5C` | `#269390` | `#298279` |
| `swamp/roofed-wayward-extended` | Underworld | `#051E1F` | `#250B1D` | `#27A28F` | `#075A55` | `#279284` | `#257263` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `swamp/roofed-wayward` | Trees | `procedural/trees/swamp/wayward-oak`, `procedural/trees/swamp/young-wayward-oak`, `procedural/trees/swamp/leaning-toadstools` |
|  | Undergrowth | `procedural/undergrowth/swamp/thorn-tangle` |
|  | Rocks | `procedural/rocks/swamp/bog-stones`, `procedural/rocks/swamp/root-gripped-boulder` |
| `swamp/roofed-wayward-extended` | Trees | `procedural/trees/swamp/wayward-oak`, `procedural/trees/swamp/young-wayward-oak`, `procedural/trees/swamp/leaning-toadstools` |
|  | Undergrowth | `procedural/undergrowth/swamp/thorn-tangle`, `procedural/undergrowth/swamp/bog-log` |
|  | Rocks | `procedural/rocks/swamp/sunken-boulder` |
|  | Ground | `procedural/ground/moss-bed` |

## Children

Children that are also direct land roots have their own atlas pages: [`swamp/sea/lake`](/iris/biomes/swamp/sea/lake).

### Swamp Roofed Wayward (`swamp/roofed-wayward-extended`)

This child-only biome is selected from `swamp/roofed-wayward`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Swamp Roofed Wayward in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-roofed-wayward-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-roofed-wayward-extended.webp) | [![Swamp Roofed Wayward in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-roofed-wayward-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-roofed-wayward-extended.webp) |

**Shared terrain:** `moor` (9..54); combined authored contribution `9..54` blocks relative to fluid height. `moor` makes wide soft domes on level shelves.

- **Overworld:** `minecraft:swamp` identity; surface 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:sweet_berry_bush`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:twisting_vines`.

Direct-root children continue on their own pages: [`swamp/sea/lake`](/iris/biomes/swamp/sea/lake).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/roofed-wayward
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
