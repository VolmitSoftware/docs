---
title: "Biome Atlas — Swamp Forest"
description: "Iris biome atlas entry for swamp/swamp-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/swamp-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Swamp Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-swamp-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-swamp-forest.webp) | [![Swamp Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-swamp-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-swamp-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 2 | 0.5 | 6.61% |
| Underworld | `swamp` (Swamp) | 1 | 2 | 0.5 | 6.61% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`fen` makes level shelves with small soft mounds. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `fen` (6..10); combined authored contribution `6..10` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `swamp/swamp-forest` | Protected | 0 | None | None | None | None / None |
| `swamp/swamp-puddle` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `swamp/swamp-forest`: Low wetland forest retains its floor and tree supports.
- `swamp/swamp-puddle`: Puddle beds keep their height-based terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:swamp`; custom identities `swamp_swamp_forest`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:mud`, `minecraft:dirt`, `minecraft:coarse_dirt`; 3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`. Wall palette: none.
- **Ground cover:** `minecraft:dark_oak_leaves`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:moss_carpet`, `minecraft:blue_orchid`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:dark_oak_wood`, `minecraft:firefly_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_swamp_forest_d10481fa`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:netherrack`; 3 blocks: `minecraft:netherrack`; 3 blocks: `minecraft:netherrack`, `minecraft:nether_quartz_ore`. Wall palette: none.
- **Ground cover:** `minecraft:warped_wart_block`, `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:warped_hyphae`, `minecraft:shroomlight`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `swamp/swamp-forest` | Overworld | `#5E8C74` | `#426E48` | `#4C5A20` | `#1E260A` | `#5A6C36` | `#587C3C` |
| `swamp/swamp-puddle` | Overworld | `#77978C` | `#5F7E60` | `#55603D` | `#282F15` | `#5E6D3F` | `#4F623B` |
| `swamp/swamp-forest` | Underworld | `#081E1F` | `#0C2E30` | `#2AAE9B` | `#0E5253` | `#2E8988` | `#258881` |
| `swamp/swamp-puddle` | Underworld | `#0B2026` | `#180821` | `#379C8E` | `#105A56` | `#268480` | `#257468` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `swamp/swamp-forest` | Trees | `procedural/trees/magic/mire-tree`, `procedural/trees/magic/bowing-tree` |
|  | Undergrowth | `procedural/undergrowth/swamp/cypress-knees`, `procedural/undergrowth/swamp/rotten-stump`; `procedural/undergrowth/magic/fallen-rope-tree` |
|  | Rocks | `procedural/rocks/swamp/bog-stones` |
| `swamp/swamp-puddle` | Trees | `procedural/trees/swamp/puddle-willow`, `procedural/trees/swamp/young-puddle-willow` |
|  | Undergrowth | `procedural/undergrowth/swamp/reed-bed` |
|  | Rocks | `procedural/rocks/swamp/bog-stones` |

## Children

### Swamp Puddle (`swamp/swamp-puddle`)

This child-only biome is selected from `swamp/swamp-forest`, not from a region list. Its rarity is `2`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Swamp Puddle in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-swamp-puddle.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-swamp-puddle.webp) | [![Swamp Puddle in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-swamp-puddle.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-swamp-puddle.webp) |

**Shared terrain:** `underwater` (-7..-6); combined authored contribution `-7..-6` blocks relative to fluid height. `underwater` makes soft hills and hollows on the bottom.

- **Overworld:** `minecraft:swamp` identity; surface 1 block: `minecraft:grass_block`, `minecraft:mud`, `minecraft:dirt`, `minecraft:coarse_dirt`; 3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:stone`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:blue_orchid`, `minecraft:large_fern`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:netherrack`; 3 blocks: `minecraft:netherrack`; 3 blocks: `minecraft:netherrack`, `minecraft:nether_quartz_ore`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/swamp-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
