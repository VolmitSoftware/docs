---
title: "Biome Atlas — Swamp Roofed Forest"
description: "Iris biome atlas entry for swamp/roofed-forest in Overworld and Underworld"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/roofed-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 11.67% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 11.67% |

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

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:dark_forest`; no custom or scatter identities.
- **Surface:** 1 block(s): `minecraft:grass_block`, `minecraft:podzol`; 2-4 block(s): `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Content:** 8 object placement rule(s) drawing from 53 object key(s), including `trees/oak/mroofed1`, `trees/oak/mroofed2`, `trees/oak/mroofed3`, `trees/oak/mroofed4`, `trees/oak/mroofed5`, `trees/oak/mroofed6`, `trees/oak/mroofed7`, and 46 more. 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:dead_bush`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:crimson_fungus`, `minecraft:dark_oak_button`, `minecraft:short_grass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_roofed_forest_23165d44`.
- **Surface:** 1 block(s): `minecraft:warped_nylium`; 2-4 block(s): `minecraft:netherrack`; 6-18 block(s): `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Content:** 8 object placement rule(s) drawing from 53 object key(s), including `underworld/warped/trees/oak/mroofed1`, `underworld/warped/trees/oak/mroofed2`, `underworld/warped/trees/oak/mroofed3`, `underworld/warped/trees/oak/mroofed4`, `underworld/warped/trees/oak/mroofed5`, `underworld/warped/trees/oak/mroofed6`, `underworld/warped/trees/oak/mroofed7`, and 46 more. 5 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:warped_button`, `minecraft:nether_sprouts`, `minecraft:air`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

Children that are also direct land roots have their own atlas pages: [`swamp/sea/lake`](/iris/biomes/swamp/sea/lake).

### Swamp Roofed Forest (`swamp/roofed-forest-extended`)

This child-only biome is selected from `swamp/roofed-forest`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

**Shared terrain:** `moor` (9..54); combined authored contribution `9..54` blocks relative to fluid height. `moor` makes wide soft domes on level shelves.

- **Overworld:** `minecraft:swamp` identity; surface 1 block(s): `minecraft:grass_block`, `minecraft:podzol`; 2-4 block(s): `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`; 8 object placement rule(s) drawing from 53 object key(s), including `trees/oak/mroofed1`, `trees/oak/mroofed2`, `trees/oak/mroofed3`, `trees/oak/mroofed4`, `trees/oak/mroofed5`, `trees/oak/mroofed6`, `trees/oak/mroofed7`, and 46 more. 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:dead_bush`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:crimson_fungus`, `minecraft:dark_oak_button`, `minecraft:short_grass`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block(s): `minecraft:warped_nylium`; 2-4 block(s): `minecraft:netherrack`; 6-18 block(s): `minecraft:netherrack`, `minecraft:basalt`; 8 object placement rule(s) drawing from 53 object key(s), including `underworld/warped/trees/oak/mroofed1`, `underworld/warped/trees/oak/mroofed2`, `underworld/warped/trees/oak/mroofed3`, `underworld/warped/trees/oak/mroofed4`, `underworld/warped/trees/oak/mroofed5`, `underworld/warped/trees/oak/mroofed6`, `underworld/warped/trees/oak/mroofed7`, and 46 more. 5 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:warped_button`, `minecraft:nether_sprouts`, `minecraft:air`.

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
