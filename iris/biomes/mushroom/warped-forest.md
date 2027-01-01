---
title: "Biome Atlas — Mushroom Warped Forest"
description: "Iris biome atlas entry for mushroom/warped-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mushroom/warped-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mushroom Warped Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-warped-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-warped-forest.webp) | [![Mushroom Warped Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-warped-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-warped-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `mushroom` (Mushroom) | 1 | 2 | 0.5 | 12.50% |
| Underworld | `mushroom` (Mushroom) | 1 | 2 | 0.5 | 12.50% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (19..55); combined authored contribution `19..55` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mushroom/warped-forest` | Fungal | 22 | 128 / 40 | None | 1 / 1.6 | `NOWHERE` / None |
| `mushroom/warped-forest-extended` | Fungal | 22 | 128 / 40 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:mushroom_fields`; custom identities `mushroom_warped_forest`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 8-9 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 45-65 blocks: `minecraft:blackstone`. Wall palette: `minecraft:warped_hyphae`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:warped_button`, `minecraft:warped_fungus`, `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:twisting_vines_plant`.
Overworld mobs follow this biome's native derivative spawn table. See [Mushroom ecology](/iris/biomes/mushroom#ecology).

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_mushroom_warped_forest_4744ac00`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 8-9 blocks: `minecraft:netherrack`; 45-65 blocks: `minecraft:blackstone`. Wall palette: `minecraft:warped_hyphae`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:warped_button`, `minecraft:warped_fungus`, `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:twisting_vines_plant`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mushroom/warped-forest` | Overworld | `#79B8B7` | `#61A49A` | `#4E9F99` | `#1C5653` | `#5FB7A5` | `#56AC88` |
| `mushroom/warped-forest-extended` | Overworld | `#6CB0A9` | `#569B8B` | `#3E9487` | `#105048` | `#56AF93` | `#52A275` |
| `mushroom/warped-forest` | Underworld | `#071E21` | `#160A24` | `#219395` | `#09504E` | `#2B917E` | `#2C7C71` |
| `mushroom/warped-forest-extended` | Underworld | `#062425` | `#0E0924` | `#269B90` | `#0E514C` | `#228C80` | `#297D70` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mushroom/warped-forest`, `mushroom/warped-forest-extended` | Trees | `procedural/trees/mushroom/warped-trumpet`, `procedural/trees/mushroom/warped-corkscrew` |
|  | Rocks | `procedural/rocks/mushroom/warped-split-boulder`, `procedural/rocks/mushroom/warped-boulder-nest` |

## Children

### Mushroom Warped Forest (`mushroom/warped-forest-extended`)

This child-only biome is selected from `mushroom/warped-forest`, not from a region list. Its rarity is `2`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mushroom Warped Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mushroom-warped-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-warped-forest-extended.webp) | [![Mushroom Warped Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mushroom-warped-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-warped-forest-extended.webp) |

**Shared terrain:** `ledges` (21..110); combined authored contribution `21..110` blocks relative to fluid height. `ledges` makes stacked level slabs with sudden drops.

- **Overworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`; 8-9 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 45-65 blocks: `minecraft:blackstone`; ground cover `minecraft:polished_blackstone_button`, `minecraft:warped_button`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:twisting_vines_plant`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`; 8-9 blocks: `minecraft:netherrack`; 45-65 blocks: `minecraft:blackstone`; ground cover `minecraft:polished_blackstone_button`, `minecraft:warped_button`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:twisting_vines_plant`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mushroom/warped-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
