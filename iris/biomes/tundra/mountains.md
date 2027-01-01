---
title: "Biome Atlas — Tundra Mountains"
description: "Iris biome atlas entry for tundra/mountains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/mountains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Mountains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-mountains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-mountains.webp) | [![Tundra Mountains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-mountains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-mountains.webp) |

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
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_dry_grass`, `minecraft:short_grass`, `minecraft:tall_dry_grass`, `minecraft:azure_bluet`, `minecraft:oxeye_daisy`, `minecraft:bush`, `minecraft:dead_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_tundra_mountains_9c1ed867`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:blackstone`, `minecraft:gravel`; 1 block: `minecraft:basalt`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:polished_blackstone_button`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#94B4DA` | `#B9CFE2` | `#668D9D` | `#2A4550` | `#ADA45B` | `#858845` |
| Underworld | `#181414` | `#4E606F` | `#C54811` | `#5B2515` | `#534845` | `#5D5451` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/tundra/curtain-spruce`, `procedural/trees/tundra/lightning-spruce` |
| Rocks | `procedural/rocks/highland/crag`; `procedural/rocks/taiga/erratic` |
| Ground | `procedural/ground/scree` |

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
