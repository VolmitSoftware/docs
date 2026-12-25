---
title: "Biome Atlas — Tropical Rainforest Wicked"
description: "Iris biome atlas entry for tropical/rainforest-wicked in Overworld and Underworld"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/rainforest-wicked` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `karst` adds groups of steep towers with level ground between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (18..40), `karst` (0..110); combined authored contribution `18..150` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/rainforest-wicked` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `NOWHERE` / None |
| `tropical/jungle-denmyre` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tropical/rainforest-wicked-child` | Cliff | 42 | 144 / 44 | 4 / 2.25 / 336 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:sparse_jungle`; custom identities `tropical_rainforest_wicked`.
- **Surface:** 1 block(s): `minecraft:grass_block`; 2-4 block(s): `minecraft:dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stripped_jungle_wood`, `minecraft:jungle_leaves`.
- **Content:** 7 object placement rule(s) drawing from 35 object key(s), including `clutter/bincluster1`, `clutter/camp1`, `trees/jungle/cocogeneric2`, `trees/jungle/cocogeneric3`, `trees/jungle/cocogeneric4`, `trees/jungle/cocogeneric5`, `trees/jungle/lgeneric6`, and 28 more. 3 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:jungle_leaves`, `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:jungle_wood`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_tropical_rainforest_wicked_5c2e5dfb`.
- **Surface:** 1 block(s): `minecraft:crimson_nylium`; 2-4 block(s): `minecraft:netherrack`; 6-18 block(s): `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:stripped_crimson_hyphae`, `minecraft:nether_wart_block`.
- **Content:** 7 object placement rule(s) drawing from 35 object key(s), including `underworld/crimson/clutter/bincluster1`, `underworld/crimson/clutter/camp1`, `underworld/crimson/trees/jungle/cocogeneric2`, `underworld/crimson/trees/jungle/cocogeneric3`, `underworld/crimson/trees/jungle/cocogeneric4`, `underworld/crimson/trees/jungle/cocogeneric5`, `underworld/crimson/trees/jungle/lgeneric6`, and 28 more. 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:nether_wart_block`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:crimson_hyphae`, `minecraft:air`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

Children that are also direct land roots have their own atlas pages: [`tropical/rainforest-hills`](/iris/biomes/tropical/rainforest-hills).

### Tropical Jungle Denmyre (`tropical/jungle-denmyre`)

This child-only biome is selected from `tropical/rainforest-wicked`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

**Shared terrain:** `jungle` (17..34); combined authored contribution `17..34` blocks relative to fluid height.

- **Overworld:** `minecraft:jungle` identity; surface 1 block(s): `minecraft:grass_block`; 1 block(s): `minecraft:dirt`; 1-3 block(s): `minecraft:coarse_dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`; 2 object placement rule(s) drawing from 17 object key(s), including `trees/acacia/denmyre1`, `trees/acacia/denmyre2`, `trees/acacia/denmyre3`, `trees/acacia/denmyre4`, `trees/acacia/denmyre5`, `trees/acacia/denmyre6`, `trees/acacia/denmyre7`, and 10 more. 3 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:short_grass`, `minecraft:stone_button`, `minecraft:tall_grass`.
- **Underworld:** `minecraft:crimson_forest` identity; surface 1 block(s): `minecraft:crimson_nylium`; 1 block(s): `minecraft:netherrack`; 1-3 block(s): `minecraft:netherrack`; 6-18 block(s): `minecraft:netherrack`, `minecraft:basalt`; 2 object placement rule(s) drawing from 17 object key(s), including `underworld/crimson/trees/acacia/denmyre1`, `underworld/crimson/trees/acacia/denmyre2`, `underworld/crimson/trees/acacia/denmyre3`, `underworld/crimson/trees/acacia/denmyre4`, `underworld/crimson/trees/acacia/denmyre5`, `underworld/crimson/trees/acacia/denmyre6`, `underworld/crimson/trees/acacia/denmyre7`, and 10 more. 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`, `minecraft:crimson_fungus`, `minecraft:air`.

### Tropical Rainforest Wicked Child (`tropical/rainforest-wicked-child`)

This child-only biome is selected from `tropical/rainforest-wicked`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

**Shared terrain:** `ridges` (21..220); combined authored contribution `21..220` blocks relative to fluid height. `ridges` makes ridges whose slopes are cut by gullies.

- **Overworld:** `minecraft:jungle` identity; surface 1 block(s): `minecraft:grass_block`; 2-4 block(s): `minecraft:dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`; 7 object placement rule(s) drawing from 35 object key(s), including `clutter/bincluster1`, `clutter/camp1`, `trees/jungle/cocogeneric2`, `trees/jungle/cocogeneric3`, `trees/jungle/cocogeneric4`, `trees/jungle/cocogeneric5`, `trees/jungle/lgeneric6`, and 28 more. 3 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:jungle_leaves`, `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:jungle_wood`.
- **Underworld:** `minecraft:crimson_forest` identity; surface 1 block(s): `minecraft:crimson_nylium`; 2-4 block(s): `minecraft:netherrack`; 6-18 block(s): `minecraft:netherrack`, `minecraft:basalt`; 7 object placement rule(s) drawing from 35 object key(s), including `underworld/crimson/clutter/bincluster1`, `underworld/crimson/clutter/camp1`, `underworld/crimson/trees/jungle/cocogeneric2`, `underworld/crimson/trees/jungle/cocogeneric3`, `underworld/crimson/trees/jungle/cocogeneric4`, `underworld/crimson/trees/jungle/cocogeneric5`, `underworld/crimson/trees/jungle/lgeneric6`, and 28 more. 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:nether_wart_block`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:crimson_hyphae`, `minecraft:air`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/rainforest-wicked
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
