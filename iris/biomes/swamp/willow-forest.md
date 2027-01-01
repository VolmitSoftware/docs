---
title: "Biome Atlas — Swamp Willow Forest"
description: "Iris biome atlas entry for swamp/willow-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/willow-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Swamp Willow Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-willow-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-willow-forest.webp) | [![Swamp Willow Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-willow-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-willow-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`fen` makes level shelves with small soft mounds. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `fen` (6..15); combined authored contribution `6..15` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `swamp/willow-forest` | Protected | 0 | None | None | None | None / None |
| `swamp/denmyre` | Protected | 0 | None | None | None | None / None |
| `swamp/willow-forest-extended` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `swamp/willow-forest`: Low wetland forest retains its floor. Its elevated child supplies rock shelves.
- `swamp/denmyre`: Low wetland terrain retains its water and tree supports.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:dark_forest`; custom identities `swamp_willow_forest`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:blue_orchid`, `minecraft:lily_of_the_valley`, `minecraft:moss_carpet`, `minecraft:firefly_bush`, `minecraft:brown_mushroom`.
- **Added spawns:** `minecraft:frog`, `minecraft:bogged`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_willow_forest_9ec04f6f`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:shroomlight`, `minecraft:twisting_vines`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `swamp/willow-forest` | Overworld | `#89ABB5` | `#9BC1B9` | `#416757` | `#183429` | `#628252` | `#667A41` |
| `swamp/denmyre` | Overworld | `#859F97` | `#A0B09C` | `#525232` | `#272710` | `#60743F` | `#4B6432` |
| `swamp/willow-forest-extended` | Overworld | `#90AFBA` | `#9FC4BF` | `#496A59` | `#1D3629` | `#6C8757` | `#707F47` |
| `swamp/willow-forest` | Underworld | `#082020` | `#280C1D` | `#259C89` | `#0A5754` | `#2C988A` | `#297A75` |
| `swamp/denmyre` | Underworld | `#071B20` | `#1C0A22` | `#27968A` | `#115D5E` | `#2A9D87` | `#2C7671` |
| `swamp/willow-forest-extended` | Underworld | `#041B20` | `#2A0D1C` | `#31A79D` | `#0D5455` | `#1E8078` | `#278B88` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `swamp/willow-forest` | Trees | `procedural/trees/swamp/curtain-willow`, `procedural/trees/swamp/young-curtain-willow`, `procedural/trees/swamp/sunken-willow` |
|  | Undergrowth | `procedural/undergrowth/swamp/reed-bed`, `procedural/undergrowth/swamp/bog-log` |
|  | Rocks | `procedural/rocks/swamp/bog-stones` |
|  | Ground | `procedural/ground/moss-bed` |
| `swamp/denmyre` | Trees | `procedural/trees/swamp/den-oak` |
|  | Undergrowth | `procedural/undergrowth/swamp/thorn-tangle` |
|  | Rocks | `procedural/rocks/swamp/root-gripped-boulder`, `procedural/rocks/swamp/bog-stones` |
| `swamp/willow-forest-extended` | Trees | `procedural/trees/swamp/curtain-willow`, `procedural/trees/swamp/young-curtain-willow`, `procedural/trees/swamp/sunken-willow` |
|  | Undergrowth | `procedural/undergrowth/swamp/sallow`, `procedural/undergrowth/swamp/rotten-stump` |
|  | Rocks | `procedural/rocks/swamp/root-gripped-boulder` |

## Children

The authored child list contains `swamp/denmyre` once, `swamp/marsh` once and `swamp/willow-forest-extended` three times; the parent itself is the sixth implicit option. All four biomes have rarity `1`, so the repeated extended key intentionally receives `3` of `6` immediate child slots (50%), while the parent, denmyre and marsh each receive `1` of `6` (16.67%). This affects selection inside an already-selected willow-forest root and does not add region-list weight.

Children that are also direct land roots have their own atlas pages: [`swamp/marsh`](/iris/biomes/swamp/marsh).

### Swamp Denmyre (`swamp/denmyre`)

This child-only biome is selected from `swamp/willow-forest`, not from a region list. Its rarity is `1`.
Its single child-list occurrence contributes `1` of `6` slots (16.67%) in the immediate choice; later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Swamp Denmyre in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-denmyre.webp) | [![Swamp Denmyre in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-denmyre.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-denmyre.webp) |

**Shared terrain:** `fen` (6..13); combined authored contribution `6..13` blocks relative to fluid height.

- **Overworld:** `minecraft:swamp` identity; surface 1 block: `minecraft:grass_block`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:moss_carpet`, `minecraft:fern`, `minecraft:moss_block`, `minecraft:leaf_litter`, `minecraft:brown_mushroom`, `minecraft:sweet_berry_bush`, `minecraft:dark_oak_button`, `minecraft:tall_grass`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_wart_block`, `minecraft:warped_fungus`, `minecraft:twisting_vines`, `minecraft:warped_button`.

### Swamp Willow Forest (`swamp/willow-forest-extended`)

This child-only biome is selected from `swamp/willow-forest`, not from a region list. Its rarity is `1`.
Its three repeated child-list occurrences contribute `3` of `6` slots (50.00%) in the immediate choice; later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Swamp Willow Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-willow-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-willow-forest-extended.webp) | [![Swamp Willow Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-willow-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-willow-forest-extended.webp) |

**Shared terrain:** `moor` (9..48); combined authored contribution `9..48` blocks relative to fluid height. `moor` makes wide soft domes on level shelves.

- **Overworld:** `minecraft:swamp` identity; surface 1 block: `minecraft:grass_block`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:moss_carpet`, `minecraft:leaf_litter`, `minecraft:lily_of_the_valley`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:twisting_vines`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/willow-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
