---
title: "Biome Atlas — Tundra Bonsai Forest"
description: "Iris biome atlas entry for tundra/bonsai-forest in Overworld and Underworld"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/bonsai-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. `drumlins` adds low, stretched hills that all point the same way. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (20..42), `drumlins` (0..64); combined authored contribution `20..106` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/bonsai-forest` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/bonsai-extended` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/redwood-extended-cliffs` | Cliff | 40 | 152 / 52 | 4 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:taiga`; native-structure derivative `minecraft:flower_forest`; custom identities `tundra_bonsai_forest`.
- **Surface:** 1 block(s): `minecraft:podzol`; 2-4 block(s): `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:coarse_dirt`.
- **Content:** 8 object placement rule(s) drawing from 47 object key(s), including `clutter/camp1`, `trees/bonsai/med-1`, `trees/bonsai/med-2`, `trees/bonsai/med-3`, `trees/bonsai/med-4`, `clutter/stoneclutt1`, `clutter/stoneclutt2`, and 40 more. 8 decorator rule(s) (4 shared snippet reference(s)) using `minecraft:stone_button`, `minecraft:white_tulip`, `minecraft:cornflower`, `minecraft:blue_orchid`, `minecraft:lily_of_the_valley`, `minecraft:sweet_berry_bush`, `minecraft:fern`, `minecraft:orange_tulip`, `minecraft:dead_bush`, `minecraft:poppy`, and 2 more.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_bonsai_forest_8901a8a5`.
- **Surface:** 1 block(s): `minecraft:soul_soil`; 2-4 block(s): `minecraft:soul_soil`; 6-18 block(s): `minecraft:basalt`. Wall palette: `minecraft:soul_soil`.
- **Content:** 8 object placement rule(s) drawing from 47 object key(s), including `underworld/soul/clutter/camp1`, `underworld/soul/trees/bonsai/med-1`, `underworld/soul/trees/bonsai/med-2`, `underworld/soul/trees/bonsai/med-3`, `underworld/soul/trees/bonsai/med-4`, `underworld/soul/clutter/stoneclutt1`, `underworld/soul/clutter/stoneclutt2`, and 40 more. 9 decorator rule(s) (5 shared snippet reference(s)) using `minecraft:polished_blackstone_button`, `minecraft:soul_fire`, `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:air`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

Children that are also direct land roots have their own atlas pages: [`tundra/sequia-redwoods`](/iris/biomes/tundra/sequia-redwoods).

### Tundra Bonsai Forest (`tundra/bonsai-extended`)

This child-only biome is selected from `tundra/bonsai-forest`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `3` of `10` slots (30.00%); later child hops are resolved separately.

**Shared terrain:** `steppe` (20..42); combined authored contribution `20..42` blocks relative to fluid height.

- **Overworld:** `minecraft:taiga` identity; surface 1 block(s): `minecraft:podzol`; 2-4 block(s): `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`; 8 object placement rule(s) drawing from 47 object key(s), including `clutter/camp1`, `trees/bonsai/med-1`, `trees/bonsai/med-2`, `trees/bonsai/med-3`, `trees/bonsai/med-4`, `clutter/stoneclutt1`, `clutter/stoneclutt2`, and 40 more. 8 decorator rule(s) (4 shared snippet reference(s)) using `minecraft:stone_button`, `minecraft:white_tulip`, `minecraft:cornflower`, `minecraft:blue_orchid`, `minecraft:lily_of_the_valley`, `minecraft:sweet_berry_bush`, `minecraft:fern`, `minecraft:orange_tulip`, `minecraft:dead_bush`, `minecraft:poppy`, and 2 more.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block(s): `minecraft:soul_soil`; 2-4 block(s): `minecraft:soul_soil`; 6-18 block(s): `minecraft:basalt`; 8 object placement rule(s) drawing from 47 object key(s), including `underworld/soul/clutter/camp1`, `underworld/soul/trees/bonsai/med-1`, `underworld/soul/trees/bonsai/med-2`, `underworld/soul/trees/bonsai/med-3`, `underworld/soul/trees/bonsai/med-4`, `underworld/soul/clutter/stoneclutt1`, `underworld/soul/clutter/stoneclutt2`, and 40 more. 9 decorator rule(s) (5 shared snippet reference(s)) using `minecraft:polished_blackstone_button`, `minecraft:soul_fire`, `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:air`.

Direct-root children continue on their own pages: [`tundra/sequia-redwoods`](/iris/biomes/tundra/sequia-redwoods).

### Tundra Redwood Cliffs (`tundra/redwood-extended-cliffs`)

This child-only biome is selected from `tundra/bonsai-extended`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `7` slots (14.29%); later child hops are resolved separately.

**Shared terrain:** `faults` (27..170); combined authored contribution `27..170` blocks relative to fluid height. `faults` makes level blocks shifted up and down along long straight breaks.

- **Overworld:** `minecraft:taiga` identity; surface 1 block(s): `minecraft:coarse_dirt`, `minecraft:grass_block`, `minecraft:podzol`; 2 block(s): `minecraft:dirt`; 1 block(s): `minecraft:dirt`, `minecraft:stone`; 10 object placement rule(s) drawing from 59 object key(s), including `clutter/boulder1`, `clutter/boulder2`, `clutter/boulder3`, `clutter/boulder4`, `clutter/boulder5`, `clutter/boulder6`, `clutter/boulder7`, and 52 more. 10 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:white_tulip`, `minecraft:cornflower`, `minecraft:blue_orchid`, `minecraft:lily_of_the_valley`, `minecraft:sweet_berry_bush`, `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, and 3 more.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block(s): `minecraft:soul_soil`; 2 block(s): `minecraft:soul_soil`; 1 block(s): `minecraft:soul_soil`, `minecraft:basalt`; 10 object placement rule(s) drawing from 59 object key(s), including `underworld/soul/clutter/boulder1`, `underworld/soul/clutter/boulder2`, `underworld/soul/clutter/boulder3`, `underworld/soul/clutter/boulder4`, `underworld/soul/clutter/boulder5`, `underworld/soul/clutter/boulder6`, `underworld/soul/clutter/boulder7`, and 52 more. 11 decorator rule(s) (4 shared snippet reference(s)) using `minecraft:soul_fire`, `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:blackstone_slab`, `minecraft:air`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/bonsai-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
