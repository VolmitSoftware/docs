---
title: "Biome Atlas — Swamp Marsh"
description: "Iris biome atlas entry for swamp/marsh in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/marsh` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Swamp Marsh in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-marsh.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-marsh.webp) | [![Swamp Marsh in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-marsh.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-marsh.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`fen` makes level shelves with small soft mounds. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `fen` (6..13); combined authored contribution `6..13` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `swamp/marsh` | Protected | 0 | None | None | None | None / None |
| `swamp/marsh-rotten` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `swamp/marsh`: Marsh floors and banks keep their height-based terrain.
- `swamp/marsh-rotten`: Flooded marsh floors keep their height-based terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:swamp`; custom identities `swamp_marsh`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:podzol`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:fern`, `minecraft:blue_orchid`, `minecraft:firefly_bush`, `minecraft:sugar_cane`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_swamp_marsh_e05fcd66`.
- **Surface:** 1 block: `minecraft:warped_nylium`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:shroomlight`, `minecraft:twisting_vines`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `swamp/marsh` | Overworld | `#92B2B3` | `#A9C6B8` | `#6D6037` | `#372E0F` | `#787C3E` | `#656F33` |
| `swamp/marsh-rotten` | Overworld | `#90A497` | `#ADB59F` | `#67512B` | `#352607` | `#756D33` | `#62612B` |
| `swamp/marsh` | Underworld | `#0A2424` | `#270F25` | `#31A49A` | `#0C545A` | `#238F91` | `#227768` |
| `swamp/marsh-rotten` | Underworld | `#082122` | `#190D28` | `#319287` | `#055A52` | `#2D9C90` | `#258E84` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `swamp/marsh` | Trees | `procedural/trees/swamp/osier-pollard` |
|  | Undergrowth | `procedural/undergrowth/swamp/reed-bed`, `procedural/undergrowth/swamp/sallow` |
|  | Rocks | `procedural/rocks/swamp/bog-stones` |
| `swamp/marsh-rotten` | Trees | `procedural/trees/swamp/rotten-osier` |
|  | Undergrowth | `procedural/undergrowth/swamp/sallow`, `procedural/undergrowth/swamp/rotten-stump` |
|  | Rocks | `procedural/rocks/swamp/sunken-boulder` |
|  | Ground | `procedural/ground/cracked-mud` |

## Children

### Swamp Marsh Rotten (`swamp/marsh-rotten`)

This child-only biome is selected from `swamp/marsh`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Swamp Marsh Rotten in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/swamp-marsh-rotten.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-marsh-rotten.webp) | [![Swamp Marsh Rotten in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/swamp-marsh-rotten.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-marsh-rotten.webp) |

**Shared terrain:** `marsh` (-1..9); combined authored contribution `-1..9` blocks relative to fluid height. `marsh` makes level ground with shallow channels that split and join again.

- **Overworld:** `minecraft:swamp` identity; surface 1 block: `minecraft:grass_block`, `minecraft:podzol`, `minecraft:mud`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:dead_bush`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:tall_grass`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`, `minecraft:leaf_litter`, `minecraft:muddy_mangrove_roots`, `minecraft:dark_oak_button`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:warped_wart_block`, `minecraft:warped_button`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/marsh
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
