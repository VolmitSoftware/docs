---
title: "Biome Atlas — Mountain Cliffs"
description: "Iris biome atlas entry for mountain/cliffs in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mountain/cliffs` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mountain Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-cliffs.webp) | [![Mountain Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-cliffs.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 3 | 0.3333 | 2.04% |
| Underworld | `tundra` (Tundra) | 1 | 3 | 0.3333 | 2.04% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`cliffs` makes wide level steps with steep edges. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `cliffs` (20..160); combined authored contribution `20..160` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mountain/cliffs` | Cliff | 42 | 144 / 48 | 4 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `mountain/cliffs-extended` | Cliff | 48 | 176 / 48 | 6 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_spruce_taiga`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `mountain_cliffs`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:grass_block`; 1-2 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:cyan_terracotta`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`, `minecraft:cyan_terracotta`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:stone_button`, `minecraft:sweet_berry_bush`, `minecraft:allium`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mountain_cliffs_cf669059`.
- **Surface:** 1 block at slope <= 2.6: `minecraft:basalt`; 1-2 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:warped_nylium`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`, `minecraft:warped_nylium`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mountain/cliffs` | Overworld | `#91A7D8` | `#B5C6DD` | `#719FA4` | `#314E51` | `#789A76` | `#5A8361` |
| `mountain/cliffs-extended` | Overworld | `#A0A8D4` | `#BEC7DD` | `#7EA7AD` | `#395256` | `#999C75` | `#7B865D` |
| `mountain/cliffs` | Underworld | `#151211` | `#495E67` | `#B33D1E` | `#5C1D18` | `#514643` | `#746965` |
| `mountain/cliffs-extended` | Underworld | `#171314` | `#4C5F68` | `#AF4C0D` | `#4A1914` | `#574C48` | `#635956` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mountain/cliffs` | Undergrowth | `procedural/undergrowth/mountain/heath-cushions`, `procedural/undergrowth/mountain/creeping-pine` |
|  | Rocks | `procedural/rocks/highland/slate-shelves`, `procedural/rocks/highland/needles` |
|  | Ground | `procedural/ground/scree` |
| `mountain/cliffs-extended` | Undergrowth | `procedural/undergrowth/mountain/gorse` |
|  | Rocks | `procedural/rocks/highland/slate-fins`, `procedural/rocks/highland/crag` |
|  | Ground | `procedural/ground/scree` |

## Children

### Mountain Cliffs (`mountain/cliffs-extended`)

This child-only biome is selected from `mountain/cliffs`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mountain Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mountain-cliffs-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-cliffs-extended.webp) | [![Mountain Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mountain-cliffs-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-cliffs-extended.webp) |

**Shared terrain:** `cliffs` (20..240); combined authored contribution `20..240` blocks relative to fluid height.

- **Overworld:** `minecraft:old_growth_spruce_taiga` identity; surface 1 block at slope <= 2.6: `minecraft:grass_block`; 1-2 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:cyan_terracotta`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_dry_grass`, `minecraft:short_grass`, `minecraft:bush`, `minecraft:stone_button`, `minecraft:dead_bush`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block at slope <= 2.6: `minecraft:basalt`; 1-2 blocks at slope >= 3.95: `minecraft:gravel`, `minecraft:warped_nylium`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mountain/cliffs
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
