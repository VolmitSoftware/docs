---
title: "Biome Atlas — Swamp Cambian Drift"
description: "Iris biome atlas entry for swamp/cambian-drift in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/cambian-drift` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Swamp Cambian Drift in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-cambian-drift.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-cambian-drift.webp) | [![Swamp Cambian Drift in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-cambian-drift.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-cambian-drift.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`fen` makes level shelves with small soft mounds. `drumlins` adds low, stretched hills that all point the same way. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `fen` (-1..10), `drumlins` (0..18); combined authored contribution `-1..28` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `swamp/cambian-drift` | Protected | 0 | None | None | None | None / None |
| `swamp/cambian-drift-extended` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `swamp/cambian-drift`: Low wetland terrain retains its water. Its elevated child supplies rock shelves.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:dark_forest`; native-structure derivative `minecraft:dark_forest`; custom identities `swamp_cambian_drift`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:podzol`, `minecraft:coarse_dirt`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:brown_mushroom`, `minecraft:fern`, `minecraft:red_mushroom`, `minecraft:moss_carpet`, `minecraft:firefly_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_cambian_drift_2b80960d`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:shroomlight`, `minecraft:twisting_vines`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `swamp/cambian-drift` | Overworld | `#889786` | `#A6A690` | `#684D27` | `#362305` | `#6A6A2F` | `#425821` |
| `swamp/cambian-drift-extended` | Overworld | `#8C9C8D` | `#A8AB95` | `#6D502F` | `#39250B` | `#726E37` | `#4C5D27` |
| `swamp/cambian-drift` | Underworld | `#041D20` | `#120B26` | `#36A999` | `#095051` | `#2C9E8B` | `#308584` |
| `swamp/cambian-drift-extended` | Underworld | `#092323` | `#150B26` | `#30A796` | `#065850` | `#1E8579` | `#2C8079` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `swamp/cambian-drift` | Trees | `procedural/trees/swamp/drift-mast`, `procedural/trees/swamp/snapped-drift-mast`, `procedural/trees/swamp/plated-fungus` |
|  | Undergrowth | `procedural/undergrowth/swamp/bog-log`, `procedural/undergrowth/swamp/thorn-tangle` |
|  | Rocks | `procedural/rocks/swamp/root-gripped-boulder` |
| `swamp/cambian-drift-extended` | Trees | `procedural/trees/swamp/drift-mast`, `procedural/trees/swamp/snapped-drift-mast`, `procedural/trees/swamp/plated-fungus` |
|  | Undergrowth | `procedural/undergrowth/swamp/rotten-stump`, `procedural/undergrowth/swamp/bog-log` |
|  | Rocks | `procedural/rocks/swamp/sunken-boulder` |

## Children

### Swamp Cambian Drift (`swamp/cambian-drift-extended`)

This child-only biome is selected from `swamp/cambian-drift`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Swamp Cambian Drift in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-cambian-drift-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-cambian-drift-extended.webp) | [![Swamp Cambian Drift in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-cambian-drift-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-cambian-drift-extended.webp) |

**Shared terrain:** `woodland` (8..28), `drumlins` (0..70); combined authored contribution `8..98` blocks relative to fluid height. `woodland` makes broad level shelves with soft hills on top.

- **Overworld:** `minecraft:dark_forest` identity; surface 1 block: `minecraft:grass_block`, `minecraft:podzol`, `minecraft:coarse_dirt`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:leaf_litter`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:dead_bush`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:twisting_vines`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/cambian-drift
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
