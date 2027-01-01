---
title: "Biome Atlas — Magnetics Plains"
description: "Iris biome atlas entry for magnetics/plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`magnetics/plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Magnetics Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-plains.webp) | [![Magnetics Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |
| Underworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`magnetics/plains` makes broad level shelves joined by gentle ramps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `magnetics/plains` (-1..16); combined authored contribution `-1..16` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `magnetics/plains` | Magnetic | 18 | 112 / 36 | None | 1 / 1.6 | `HEXAGON` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `magnetics_plains`.
- **Surface:** 1 block at slope <= 4: `minecraft:grass_block`, `minecraft:moss_block`; 1-3 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`, `minecraft:coarse_dirt`; 3-6 blocks: `minecraft:mossy_cobblestone`, `minecraft:cobblestone`, `minecraft:stone`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:deepslate`, `minecraft:cobblestone`. Wall palette: `minecraft:mossy_cobblestone`, `minecraft:cobblestone`, `minecraft:stone`, `minecraft:moss_block`.
- **Ground cover:** `minecraft:dandelion`, `minecraft:poppy`, `minecraft:blue_orchid`, `minecraft:allium`, `minecraft:azure_bluet`, `minecraft:cornflower`, `minecraft:lily_of_the_valley`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:pointed_dripstone`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_magnetics_plains_af987ab6`.
- **Surface:** 1 block at slope <= 4: `minecraft:basalt`, `minecraft:nether_wart_block`; 1-3 blocks: `minecraft:blackstone`; 3-6 blocks: `minecraft:blackstone`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:nether_wart_block`.
- **Ground cover:** `minecraft:crimson_fungus`, `minecraft:crimson_roots`, `minecraft:red_mushroom`, `minecraft:fire`, `minecraft:pointed_dripstone`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#9FA7D7` | `#C5BFE2` | `#6985C0` | `#2D3F66` | `#6AB08B` | `#4D9E83` |
| Underworld | `#161313` | `#505A7B` | `#BF5128` | `#4C1D13` | `#594C49` | `#635A57` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `magnetics/plains` | Trees | `procedural/trees/magnetics/arc-oak`, `procedural/trees/magnetics/parted-oak` |
|  | Undergrowth | `procedural/undergrowth/magnetics/filing-bush` |
|  | Rocks | `procedural/rocks/woodland/fieldstones`; `procedural/rocks/magnetic/ferro-bloom` |
| `magnetics/plains` islands | Trees | `procedural/trees/mushroom/`: `fly-agaric`, `bonnet-tuft`, `puffball`, `sea-bell`; `procedural/trees/magnetics/parted-oak` |
|  | Undergrowth | `procedural/undergrowth/magnetics/filing-bush` |

## Children

No ordinary child biomes are declared.

## Floating variants

- **Overworld: [`mushroom/forest`](/iris/biomes/mushroom/forest):** rarity `1`, altitude `115..155` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/mushroom`; decorators inherit and objects inherit.
- **Overworld: [`tropical/wilds`](/iris/biomes/tropical/wilds):** rarity `1`, altitude `75..115` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/moss/hanging-garden`; decorators inherit and objects inherit.
- **Underworld: [`mushroom/forest`](/iris/biomes/mushroom/forest):** rarity `1`, altitude `115..155` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/mushroom`; decorators inherit and objects inherit.
- **Underworld: [`tropical/wilds`](/iris/biomes/tropical/wilds):** rarity `1`, altitude `75..115` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/moss/hanging-garden`; decorators inherit and objects inherit.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome magnetics/plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
