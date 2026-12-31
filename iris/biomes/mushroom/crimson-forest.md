---
title: "Biome Atlas — Crimson Mushroom Swamp"
description: "Iris biome atlas entry for mushroom/crimson-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mushroom/crimson-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Crimson Mushroom Swamp in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-crimson-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-crimson-forest.webp) | [![Crimson Mushroom Swamp in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-crimson-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-crimson-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `mushroom` (Mushroom) | 1 | 2 | 0.5 | 12.50% |
| Underworld | `mushroom` (Mushroom) | 1 | 2 | 0.5 | 12.50% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`moor` makes wide soft domes on level shelves. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `moor` (17..45); combined authored contribution `17..45` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mushroom/crimson-forest` | Fungal | 22 | 128 / 40 | None | 1 / 1.6 | `NOWHERE` / None |
| `mushroom/crimson-forest-extended` | Fungal | 22 | 128 / 40 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:mushroom_fields`; custom identities `mushroom_crimson_forest`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 8-9 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:crimson_hyphae`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:crimson_button`, `minecraft:crimson_fungus`, `minecraft:crimson_roots`, `minecraft:red_mushroom`.
Overworld mobs follow this biome's native derivative spawn table. See [Mushroom ecology](/iris/biomes/mushroom#ecology).

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_mushroom_crimson_forest_e2558e59`.
- **Surface:** 1 block: `minecraft:crimson_nylium`; 8-9 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:crimson_hyphae`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:crimson_button`, `minecraft:crimson_fungus`, `minecraft:crimson_roots`, `minecraft:red_mushroom`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mushroom/crimson-forest` | Overworld | `#A96E6A` | `#9F4C4A` | `#8F3734` | `#501414` | `#973B3C` | `#893541` |
| `mushroom/crimson-forest-extended` | Overworld | `#A16367` | `#96414A` | `#852E33` | `#4B0E14` | `#8E3642` | `#812F46` |
| `mushroom/crimson-forest` | Underworld | `#310508` | `#3D131B` | `#D9431D` | `#7E0F1D` | `#B8373C` | `#932D44` |
| `mushroom/crimson-forest-extended` | Underworld | `#360904` | `#2D0C00` | `#CC4333` | `#711317` | `#B73135` | `#8F1E28` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mushroom/crimson-forest` | Trees | `procedural/trees/mushroom/crimson-stiltcap`, `procedural/trees/mushroom/crimson-veilcap`, `procedural/trees/mushroom/bleeding-tooth` |
|  | Rocks | `procedural/rocks/mushroom/crimson-mushroom-rock`, `procedural/rocks/mushroom/crimson-boulder-nest` |
| `mushroom/crimson-forest-extended` | Trees | `procedural/trees/mushroom/crimson-veilcap`, `procedural/trees/mushroom/bleeding-tooth`, `procedural/trees/mushroom/crimson-stiltcap` |
|  | Rocks | `procedural/rocks/mushroom/crimson-boulder-nest` |

## Children

### Crimson Mushroom Swamp (`mushroom/crimson-forest-extended`)

This child-only biome is selected from `mushroom/crimson-forest`, not from a region list. Its rarity is `2`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Crimson Mushroom Swamp in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mushroom-crimson-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-crimson-forest-extended.webp) | [![Crimson Mushroom Swamp in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mushroom-crimson-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-crimson-forest-extended.webp) |

**Shared terrain:** `ledges` (21..110); combined authored contribution `21..110` blocks relative to fluid height. `ledges` makes stacked level slabs with sudden drops.

- **Overworld:** `minecraft:crimson_forest` identity; surface 1 block: `minecraft:crimson_nylium`; 8-9 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:polished_blackstone_button`, `minecraft:crimson_button`, `minecraft:crimson_fungus`, `minecraft:crimson_roots`, `minecraft:resin_clump`.
- **Underworld:** `minecraft:crimson_forest` identity; surface 1 block: `minecraft:crimson_nylium`; 8-9 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:polished_blackstone_button`, `minecraft:crimson_button`, `minecraft:crimson_fungus`, `minecraft:crimson_roots`, `minecraft:resin_clump`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mushroom/crimson-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
