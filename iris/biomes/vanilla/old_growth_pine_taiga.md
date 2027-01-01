---
title: "Biome Atlas — Old Growth Pine Taiga"
description: "Iris biome atlas entry for vanilla/old_growth_pine_taiga in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/old_growth_pine_taiga` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Old Growth Pine Taiga in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-old_growth_pine_taiga.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-old_growth_pine_taiga.webp) | [![Old Growth Pine Taiga in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-old_growth_pine_taiga.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-old_growth_pine_taiga.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Underworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `ranges` adds long mountain chains with wide level valleys. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29), `ranges` (0..260); combined authored contribution `7..289` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/old_growth_pine_taiga` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_pine_taiga`; native-structure derivative `minecraft:old_growth_pine_taiga`; custom identities `vanilla_old_growth_pine_taiga`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:coarse_dirt`, `minecraft:podzol`, `minecraft:grass_block`, `minecraft:moss_block`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:cyan_terracotta`; 2-4 blocks at slope >= 3.95: `minecraft:stone`, `minecraft:cobblestone`; 1 block at slope <= 4: `minecraft:grass_block`; 3 blocks at slope <= 3: `minecraft:dirt`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`, `minecraft:cyan_terracotta`.
- **Ground cover:** `minecraft:fern`, `minecraft:large_fern`, `minecraft:short_grass`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:dead_bush`, `minecraft:moss_carpet`, `minecraft:sweet_berry_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_vanilla_old_growth_pine_taiga_8fd8bce2`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:soul_soil`, `minecraft:warped_nylium`, `minecraft:netherrack`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:warped_nylium`; 2-4 blocks at slope >= 3.95: `minecraft:netherrack`, `minecraft:blackstone`; 1 block at slope <= 4: `minecraft:netherrack`; 3 blocks at slope <= 3: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`, `minecraft:gravel`, `minecraft:warped_nylium`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8AB2DC` | `#B4CFE0` | `#287082` | `#022E38` | `#86B783` | `#68A464` |
| Underworld | `#2E0F0C` | `#300C0E` | `#C34F03` | `#6C2011` | `#7A3E2A` | `#834425` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/vanilla/old-growth-pine`, `procedural/trees/vanilla/old-growth-spruce`, `procedural/trees/vanilla/old-pine-snag` |
| Undergrowth | `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/windthrown-spruce` |
| Rocks | `procedural/rocks/taiga/erratic`, `procedural/rocks/taiga/boulder-nest` |
| Ground | `procedural/ground/forest-floor` |

## Children

### Mountain Middle

Both packs use `mountain/cute_cliffs+`; the `+` is part of the child key.

This child-only biome is selected from `vanilla/old_growth_pine_taiga`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.
Each pack’s Mountain Middle biome intentionally lists its own key as its child. Its explicit self entry and implicit current-biome option both resolve to the same biome through Iris's bounded four-hop child recursion; this preserves reachability without adding region-list weight.

**Shared terrain:** `ledges` (22..184); combined authored contribution `22..184` blocks relative to fluid height. `ledges` makes stacked level slabs with sudden drops.

- **Overworld:** `minecraft:old_growth_spruce_taiga` identity; surface 1 block(s) at slope 0-2.6: `minecraft:grass_block`; 2-4 block(s) at slope >= 3.95: `minecraft:gravel`, `minecraft:cyan_terracotta`; 2-4 block(s) at slope >= 3.95: `minecraft:stone`, `minecraft:cobblestone`; 1 block(s) at slope 0-4: `minecraft:grass_block`; 3 block(s) at slope 0-3: `minecraft:dirt`; 3 decorator rule(s) using `minecraft:dandelion`, `minecraft:poppy`, `minecraft:blue_orchid`, `minecraft:allium`, `minecraft:azure_bluet`, `minecraft:red_tulip`, `minecraft:orange_tulip`, `minecraft:white_tulip`, `minecraft:pink_tulip`, and 5 more.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block(s) at slope 0-2.6: `minecraft:basalt`; 2-4 block(s) at slope >= 3.95: `minecraft:gravel`, `minecraft:warped_nylium`; 2-4 block(s) at slope >= 3.95: `minecraft:blackstone`; 1 block(s) at slope 0-4: `minecraft:basalt`; 3 block(s) at slope 0-3: `minecraft:blackstone`; 4 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.

| Biome | Overworld | Underworld |
|---|---|---|
| `mountain/cute_cliffs+` | [![Mountain Middle in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mountain-cute_cliffs-plus.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-cute_cliffs-plus.webp) | [![Mountain Middle in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mountain-cute_cliffs-plus.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-cute_cliffs-plus.webp) |

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/old_growth_pine_taiga
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
