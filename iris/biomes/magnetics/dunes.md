---
title: "Biome Atlas — Magnetics Dunes"
description: "Iris biome atlas entry for magnetics/dunes in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`magnetics/dunes` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Magnetics Dunes in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-dunes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-dunes.webp) | [![Magnetics Dunes in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-dunes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-dunes.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |
| Underworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`magnetics/dunes` makes dunes with a long gentle back and a steep front. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `magnetics/dunes` (-1..24); combined authored contribution `-1..24` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `magnetics/dunes` | Magnetic | 14 | 128 / 44 | None | 1 / 1.6 | `HEXAGON` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:desert`; custom identities `magnetics_dunes`.
- **Surface:** 1 block: `minecraft:sandstone`, `minecraft:smooth_sandstone`; 1-4 blocks: `minecraft:sandstone`, `minecraft:cut_sandstone`; 4-8 blocks: `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`; 8-18 blocks: `minecraft:sandstone`, `minecraft:smooth_sandstone`, `minecraft:stone`, `minecraft:terracotta`. Wall palette: `minecraft:sandstone`, `minecraft:smooth_sandstone`, `minecraft:cut_sandstone`, `minecraft:chiseled_sandstone`.
- **Ground cover:** `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:pointed_dripstone`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_magnetics_dunes_a5367b36`.
- **Surface:** 1 block: `minecraft:smooth_basalt`; 1-4 blocks: `minecraft:smooth_basalt`; 4-8 blocks: `minecraft:smooth_basalt`, `minecraft:netherrack`; 8-18 blocks: `minecraft:smooth_basalt`, `minecraft:blackstone`, `minecraft:netherrack`. Wall palette: `minecraft:smooth_basalt`.
- **Ground cover:** `minecraft:crimson_fungus`, `minecraft:dead_fire_coral`, `minecraft:dead_bubble_coral`, `minecraft:pointed_dripstone`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B8AED1` | `#E6C1B5` | `#6486B0` | `#29405C` | `#AD9E68` | `#938B50` |
| Underworld | `#171313` | `#4F5F7C` | `#BD4A25` | `#4D2516` | `#564C47` | `#615A56` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `magnetics/dunes` | Trees | `procedural/trees/magnetics/filings-burst` |
|  | Undergrowth | `procedural/undergrowth/magnetics/dead-filing-bush` |
|  | Rocks | `procedural/rocks/desert/mushroom-rock`; `procedural/rocks/magnetic/ferro-bloom` |
| `magnetics/dunes` islands | Undergrowth | `procedural/undergrowth/magnetics/dead-filing-bush` |
|  | Rocks | `procedural/rocks/desert/desert-stones`; `procedural/rocks/magnetic/ferro-bloom` |

## Children

No ordinary child biomes are declared.

## Floating variants

- **Overworld: [`magnetics/dunes`](/iris/biomes/magnetics/dunes):** rarity `1`, altitude `90..130` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/sand-hollows-child`; decorators inherit and objects do not inherit.
- **Underworld: [`magnetics/dunes`](/iris/biomes/magnetics/dunes):** rarity `1`, altitude `90..130` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/sand-hollows-child`; decorators inherit and objects do not inherit.

This is an intentional floating self-target: the island reuses `magnetics/dunes` terrain and biome treatment above columns already owned by that biome. Floating-island evaluation is separate from ordinary child recursion and region selection, so the self-target does not add a land-list occurrence or change the direct `16.67%` conditional share above.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome magnetics/dunes
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
