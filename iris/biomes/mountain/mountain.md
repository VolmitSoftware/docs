---
title: "Biome Atlas — Mountain"
description: "Iris biome atlas entry for mountain/mountain in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mountain/mountain` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mountain in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-mountain.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-mountain.webp) | [![Mountain in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-mountain.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-mountain.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`alpine` makes rough, ridged peaks above nearly flat valley floors. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `alpine` (26..300); combined authored contribution `26..300` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mountain/mountain` | Mountain | 40 | 176 / 52 | 4 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mountain/mountain-extended` | Mountain | 44 | 176 / 56 | 5 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:windswept_hills`; custom identities `mountain_mountain`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:grass_block`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:cyan_terracotta`; 2-3 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:blue_orchid`, `minecraft:cornflower`, `minecraft:leaf_litter`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mountain_mountain_ae24f48c`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:basalt`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:warped_nylium`; 2-3 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:polished_blackstone_button`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mountain/mountain` | Overworld | `#8AADDD` | `#B4CAE1` | `#6A9BA7` | `#2D4C53` | `#7EA170` | `#5D8758` |
| `mountain/mountain-extended` | Overworld | `#95AFDB` | `#BBCCE1` | `#77A4AD` | `#355156` | `#8CA172` | `#6B8759` |
| `mountain/mountain` | Underworld | `#1A1515` | `#495F6C` | `#B74120` | `#4E1B12` | `#59504B` | `#766B66` |
| `mountain/mountain-extended` | Underworld | `#181414` | `#4B606B` | `#AC541F` | `#4F2313` | `#584D4A` | `#625A56` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mountain/mountain` | Undergrowth | `procedural/undergrowth/mountain/creeping-pine` |
|  | Rocks | `procedural/rocks/highland/crag` |
|  | Ground | `procedural/ground/scree` |
| `mountain/mountain-extended` | Undergrowth | `procedural/undergrowth/mountain/heath-cushions` |
|  | Rocks | `procedural/rocks/highland/needles`, `procedural/rocks/highland/slate-shelves` |
|  | Ground | `procedural/ground/scree` |

## Children

### Mountain Middle (`mountain/mountain-extended`)

This child-only biome is selected from `mountain/mountain`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mountain Middle in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mountain-mountain-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-mountain-extended.webp) | [![Mountain Middle in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mountain-mountain-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-mountain-extended.webp) |

**Shared terrain:** `alpine` (26..350); combined authored contribution `26..350` blocks relative to fluid height.

- **Overworld:** `minecraft:old_growth_spruce_taiga` identity; surface 1 block at slope <= 2.6: `minecraft:grass_block`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:cyan_terracotta`; 2-4 blocks at slope >= 3.95: `minecraft:stone`, `minecraft:cobblestone`; 1 block at slope <= 4: `minecraft:grass_block`; 3 blocks at slope <= 3: `minecraft:dirt`; ground cover `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:allium`, `minecraft:white_tulip`, `minecraft:stone_button`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block at slope <= 2.6: `minecraft:basalt`; 2-4 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:warped_nylium`; 2-4 blocks at slope >= 3.95: `minecraft:blackstone`; 1 block at slope <= 4: `minecraft:basalt`; 3 blocks at slope <= 3: `minecraft:blackstone`; ground cover `minecraft:warped_roots`, `minecraft:bone_block`, `minecraft:fire`.

Direct-root children continue on their own pages: [`mountain/cliffs`](/iris/biomes/mountain/cliffs).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mountain/mountain
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
