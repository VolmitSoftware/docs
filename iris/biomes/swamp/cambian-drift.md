---
title: "Biome Atlas — Swamp Cambian Drift"
description: "Iris biome atlas entry for swamp/cambian-drift in Overworld and Underworld"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/cambian-drift` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 11.67% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 11.67% |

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
- **Surface:** 1 block(s): `minecraft:grass_block`, `minecraft:podzol`, `minecraft:coarse_dirt`; 1 block(s): `minecraft:dirt`; 1-3 block(s): `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Content:** 7 object placement rule(s) drawing from 40 object key(s), including `trees/darkoak/talldrift1`, `trees/darkoak/talldrift2`, `trees/darkoak/talldrift3`, `trees/darkoak/talldrift4`, `trees/darkoak/talldrift5`, `trees/darkoak/talldrift6`, `trees/darkoak/talldrift7`, and 33 more. 3 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:dead_bush`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:crimson_fungus`, `minecraft:short_grass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_cambian_drift_2b80960d`.
- **Surface:** 1 block(s): `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block(s): `minecraft:netherrack`; 1-3 block(s): `minecraft:netherrack`; 6-18 block(s): `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Content:** 7 object placement rule(s) drawing from 40 object key(s), including `underworld/warped/trees/darkoak/talldrift1`, `underworld/warped/trees/darkoak/talldrift2`, `underworld/warped/trees/darkoak/talldrift3`, `underworld/warped/trees/darkoak/talldrift4`, `underworld/warped/trees/darkoak/talldrift5`, `underworld/warped/trees/darkoak/talldrift6`, `underworld/warped/trees/darkoak/talldrift7`, and 33 more. 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:air`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

### Swamp Cambian Drift (`swamp/cambian-drift-extended`)

This child-only biome is selected from `swamp/cambian-drift`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

**Shared terrain:** `woodland` (8..28), `drumlins` (0..70); combined authored contribution `8..98` blocks relative to fluid height. `woodland` makes broad level shelves with soft hills on top.

- **Overworld:** `minecraft:dark_forest` identity; surface 1 block(s): `minecraft:grass_block`, `minecraft:podzol`, `minecraft:coarse_dirt`; 1 block(s): `minecraft:dirt`; 1-3 block(s): `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 block(s): `minecraft:stone`, `minecraft:andesite`; 7 object placement rule(s) drawing from 40 object key(s), including `trees/darkoak/talldrift1`, `trees/darkoak/talldrift2`, `trees/darkoak/talldrift3`, `trees/darkoak/talldrift4`, `trees/darkoak/talldrift5`, `trees/darkoak/talldrift6`, `trees/darkoak/talldrift7`, and 33 more. 3 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:dead_bush`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:crimson_fungus`, `minecraft:short_grass`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block(s): `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block(s): `minecraft:netherrack`; 1-3 block(s): `minecraft:netherrack`; 6-18 block(s): `minecraft:netherrack`, `minecraft:basalt`; 7 object placement rule(s) drawing from 40 object key(s), including `underworld/warped/trees/darkoak/talldrift1`, `underworld/warped/trees/darkoak/talldrift2`, `underworld/warped/trees/darkoak/talldrift3`, `underworld/warped/trees/darkoak/talldrift4`, `underworld/warped/trees/darkoak/talldrift5`, `underworld/warped/trees/darkoak/talldrift6`, `underworld/warped/trees/darkoak/talldrift7`, and 33 more. 4 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:air`.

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
