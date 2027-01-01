---
title: "Biome Atlas — Calcite Peaks"
description: "Iris biome atlas entry for mountain/calcite-base in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mountain/calcite-base` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Calcite Peaks in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-calcite-base.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-calcite-base.webp) | [![Calcite Peaks in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-calcite-base.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-calcite-base.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ridges` makes ridges whose slopes are cut by gullies. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ridges` (24..260); combined authored contribution `24..260` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mountain/calcite-base` | Mountain | 36 | 120 / 52 | 2 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:windswept_hills`; custom identities `mountain_calcite_base`.
- **Surface:** 2 blocks at slope <= 3.6: `minecraft:grass_block`; 2 blocks at slope >= 3.6: `minecraft:calcite`. Wall palette: `minecraft:stone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:oxeye_daisy`, `minecraft:azure_bluet`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mountain_calcite_base_2bae18be`.
- **Surface:** 2 blocks at slope <= 3.6: `minecraft:basalt`; 2 blocks at slope >= 3.6: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:bone_block`, `minecraft:polished_blackstone_button`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#AAC4DD` | `#D1E1EB` | `#93BDC1` | `#445E61` | `#9EAF83` | `#7C9666` |
| Underworld | `#161313` | `#53666E` | `#CE5723` | `#581810` | `#5D524E` | `#726965` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/chalk/`: `limestone-pavement`, `needles`, `outcrop`, `boulder-nest` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mountain/calcite-base
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
