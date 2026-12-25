---
title: "Biome Atlas — Tundra Mountains"
description: "Iris biome atlas entry for tundra/mountains in Overworld and Underworld"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/mountains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 2 | 1 | 2 | 12.25% |
| Underworld | `tundra` (Tundra) | 2 | 1 | 2 | 12.25% |

Each repeated entry contributes another `1 / rarity` weight.

The `tundra` region intentionally lists `tundra/mountains` twice. Those two direct list occurrences produce the combined raw weight `2` and the `12.25%` conditional land-list share shown above. Its child link to [`tundra/mountains-extended-cliffs`](/iris/biomes/tundra/mountains-extended-cliffs) is resolved only after a root has been selected; that recursive reachability does not add another region-list occurrence.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. `ranges` adds long mountain chains with wide level valleys. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (20..42), `ranges` (0..230); combined authored contribution `20..272` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/mountains` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `tundra_mountains`; underground scatter `minecraft:plains`, `minecraft:old_growth_pine_taiga`, `minecraft:windswept_hills`, `minecraft:swamp`; sky scatter `minecraft:snowy_taiga`, `minecraft:frozen_peaks`.
- **Surface:** 3-5 block(s) at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 block(s) at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block(s): `minecraft:grass_block`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Content:** 5 object placement rule(s) drawing from 38 object key(s), including `clutter/gravelsplotch1`, `clutter/gravelsplotch2`, `clutter/gravelsplotch3`, `clutter/gravelsplotch4`, `trees/spruce/levergreen1`, `trees/spruce/levergreen2`, `trees/spruce/levergreen3`, and 31 more. 3 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:white_tulip`, `minecraft:blue_orchid`, `minecraft:poppy`, `minecraft:sweet_berry_bush`, `minecraft:short_grass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_tundra_mountains_9c1ed867`.
- **Surface:** 3-5 block(s) at slope >= 6.9: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`; 3-5 block(s) at slope >= 5.3: `minecraft:blackstone`, `minecraft:gravel`; 1 block(s): `minecraft:basalt`; 6-18 block(s): `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`.
- **Content:** 5 object placement rule(s) drawing from 38 object key(s), including `underworld/basalt/clutter/gravelsplotch1`, `underworld/basalt/clutter/gravelsplotch2`, `underworld/basalt/clutter/gravelsplotch3`, `underworld/basalt/clutter/gravelsplotch4`, `underworld/basalt/trees/spruce/levergreen1`, `underworld/basalt/trees/spruce/levergreen2`, `underworld/basalt/trees/spruce/levergreen3`, and 31 more. 4 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:fire`, `minecraft:nether_sprouts`, `minecraft:air`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

Children that are also direct land roots have their own atlas pages: [`tundra/mountains-extended-cliffs`](/iris/biomes/tundra/mountains-extended-cliffs).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/mountains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
