---
title: "Biome Atlas — Windswept Gravelly Hills"
description: "Iris biome atlas entry for vanilla/windswept_gravelly_hills in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/windswept_gravelly_hills` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Windswept Gravelly Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-windswept_gravelly_hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-windswept_gravelly_hills.webp) | [![Windswept Gravelly Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-windswept_gravelly_hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-windswept_gravelly_hills.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |
| Underworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ridges` makes ridges whose slopes are cut by gullies. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ridges` (14..220); combined authored contribution `14..220` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/windswept_gravelly_hills` | Cliff | 40 | 152 / 48 | 4 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_gravelly_hills`; native-structure derivative `minecraft:windswept_gravelly_hills`; custom identities `vanilla_windswept_gravelly_hills`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:stone`, `minecraft:gravel`, `minecraft:grass_block`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`; 2-3 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:fern`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_vanilla_windswept_gravelly_hills_544268e5`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:basalt`, `minecraft:gravel`, `minecraft:warped_nylium`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`; 2-3 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#9BB5E2` | `#BFD4E7` | `#5476A6` | `#1A304F` | `#8AB689` | `#6DA36B` |
| Underworld | `#171313` | `#505E7E` | `#B23E1B` | `#511511` | `#645752` | `#746964` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/vanilla/creeping-spruce` |
| Rocks | `procedural/rocks/highland/slate-fins`, `procedural/rocks/highland/crag` |
| Ground | `procedural/ground/scree`, `procedural/ground/gravel-bar` |

## Children

### Mountain Middle

Both packs use `mountain/cute_cliffs+`; the `+` is part of the child key.

This child-only biome is selected from `vanilla/windswept_gravelly_hills`, not from a region list. Its rarity is `1`.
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
/iris find biome vanilla/windswept_gravelly_hills
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
