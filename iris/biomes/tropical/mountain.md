---
title: "Biome Atlas — Extreme mountains"
description: "Iris biome atlas entry for tropical/mountain in Overworld and Underworld"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/mountain` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`jungle` makes broad shelves with shallow ravines. `ranges` adds long mountain chains with wide level valleys. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `jungle` (18..40), `ranges` (0..260); combined authored contribution `18..300` blocks relative to fluid height.

Biome identity scatter uses `NOWHERE` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/mountain` | Mountain | 40 | 160 / 48 | 4 / 2.25 / 416 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |
| `tropical/mountain-middle` | Mountain | 36 | 152 / 48 | 3 / 2.25 / 416 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Hydrology

The biome sets no hydrology policy of its own and inherits the tropical region’s `hydrologyPolicy`: rainfall `1.77` and pond density `2.5`. The region also lists the tropical beaches as shore biomes, but no `shoreBiomeWidth` is set, so no shore band is placed. See [36b - Hydrology Policy](/iris/36b-river-policy).

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:jungle`; native-structure derivative `minecraft:jungle`; custom identities `tropical_mountain`.
- **Surface:** 1 block(s): `minecraft:grass_block`; 1 block(s): `minecraft:dirt`, `minecraft:rooted_dirt`. Wall palette: none.
- **Content:** 3 object placement rule(s) drawing from 18 object key(s), including `clutter/sbush1`, `clutter/sbush2`, `clutter/sbush3`, `trees/jungle/lgeneric1`, `trees/jungle/lgeneric2`, `trees/jungle/lgeneric3`, `trees/jungle/lgeneric4`, and 11 more. 4 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dandelion`, `minecraft:poppy`, `minecraft:blue_orchid`, `minecraft:allium`, `minecraft:azure_bluet`, `minecraft:red_tulip`, `minecraft:orange_tulip`, `minecraft:white_tulip`, and 4 more.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_tropical_mountain_9e00c594`.
- **Surface:** 1 block(s): `minecraft:basalt`; 1 block(s): `minecraft:blackstone`. Wall palette: none.
- **Content:** 3 object placement rule(s) drawing from 18 object key(s), including `underworld/basalt/clutter/sbush1`, `underworld/basalt/clutter/sbush2`, `underworld/basalt/clutter/sbush3`, `underworld/basalt/trees/jungle/lgeneric1`, `underworld/basalt/trees/jungle/lgeneric2`, `underworld/basalt/trees/jungle/lgeneric3`, `underworld/basalt/trees/jungle/lgeneric4`, and 11 more. 5 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:fire`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:air`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

### Tropical Mountain Middle (`tropical/mountain-middle`)

This child-only biome is selected from `tropical/mountain`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

**Shared terrain:** `alpine` (17..260); combined authored contribution `17..260` blocks relative to fluid height. `alpine` makes rough, ridged peaks above nearly flat valley floors.

- **Overworld:** `minecraft:jungle` identity; surface 2 block(s) at slope 0-3: `minecraft:grass_block`; 6-10 block(s) at slope 3-255: `minecraft:terracotta`; 6-10 block(s) at slope 3-255: `minecraft:orange_terracotta`; 6-10 block(s) at slope 3-255: `minecraft:red_terracotta`; 3 object placement rule(s) drawing from 18 object key(s), including `clutter/sbush1`, `clutter/sbush2`, `clutter/sbush3`, `trees/jungle/lgeneric1`, `trees/jungle/lgeneric2`, `trees/jungle/lgeneric3`, `trees/jungle/lgeneric4`, and 11 more. 4 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dandelion`, `minecraft:poppy`, `minecraft:blue_orchid`, `minecraft:allium`, `minecraft:azure_bluet`, `minecraft:red_tulip`, `minecraft:orange_tulip`, `minecraft:white_tulip`, and 4 more.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2 block(s) at slope 0-3: `minecraft:basalt`; 6-10 block(s) at slope 3-255: `minecraft:netherrack`; 6-10 block(s) at slope 3-255: `minecraft:magma_block`; 6-10 block(s) at slope 3-255: `minecraft:nether_bricks`; 3 object placement rule(s) drawing from 18 object key(s), including `underworld/basalt/clutter/sbush1`, `underworld/basalt/clutter/sbush2`, `underworld/basalt/clutter/sbush3`, `underworld/basalt/trees/jungle/lgeneric1`, `underworld/basalt/trees/jungle/lgeneric2`, `underworld/basalt/trees/jungle/lgeneric3`, `underworld/basalt/trees/jungle/lgeneric4`, and 11 more. 5 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:fire`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:air`.

Direct-root children continue on their own pages: [`tropical/plains`](/iris/biomes/tropical/plains).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/mountain
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
