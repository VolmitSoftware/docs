---
title: "Biome Atlas — Frosted Peaks"
description: "Iris biome atlas entry for tundra/frosted-peaks in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/frosted-peaks` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Frosted Peaks in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-frosted-peaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-frosted-peaks.webp) | [![Frosted Peaks in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-frosted-peaks.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-frosted-peaks.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 5 | 0.2 | 1.22% |
| Underworld | `tundra` (Tundra) | 1 | 5 | 0.2 | 1.22% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`alpine` makes rough, ridged peaks above nearly flat valley floors. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `alpine` (23..310); combined authored contribution `23..310` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/frosted-peaks` | Glacial | 34 | 144 / 52 | 3 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `tundra/frosted-peaks-extended` | Glacial | 40 | 160 / 56 | 4 / 2.25 / 416 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_spruce_taiga`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `tundra_frosted_peaks`.
- **Surface:** 1 block at slope 0.1-1.65: `minecraft:snow_block`; 2-4 blocks at slope 3.95-6: `minecraft:diorite`, `minecraft:stone`; 2-4 blocks at slope >= 2.5: `minecraft:smooth_basalt`, `minecraft:stone`, `minecraft:tuff`, `minecraft:gravel`; 2-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`, `minecraft:basalt`.
- **Ground cover:** `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:fern`, `minecraft:dead_bush`, `minecraft:icicle`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_frosted_peaks_9714b1d0`.
- **Surface:** 1 block at slope 0.1-1.65: `minecraft:soul_soil`; 2-4 blocks at slope 3.95-6: `minecraft:quartz_block`, `minecraft:basalt`; 2-4 blocks at slope >= 2.5: `minecraft:smooth_basalt`, `minecraft:basalt`, `minecraft:polished_blackstone`, `minecraft:soul_sand`; 2-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:soul_sand`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/frosted-peaks` | Overworld | `#A8C5DC` | `#CDE0EA` | `#76A7BB` | `#315260` | `#88BCC2` | `#7AA7B1` |
| `tundra/frosted-peaks-extended` | Overworld | `#AFCCDE` | `#D4E6EE` | `#84B4C3` | `#395963` | `#9CC7C9` | `#8AB3B9` |
| `tundra/frosted-peaks` | Underworld | `#10181C` | `#2A525C` | `#5E8F9C` | `#22383C` | `#5D6D72` | `#788E92` |
| `tundra/frosted-peaks-extended` | Underworld | `#10181C` | `#295459` | `#528287` | `#243E41` | `#66787C` | `#667B7E` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/frosted-peaks` | Rocks | `procedural/rocks/frost/crag`, `procedural/rocks/frost/outcrop` |
| `tundra/frosted-peaks-extended` | Rocks | `procedural/rocks/frost/erratic`, `procedural/rocks/frost/pressure-ridge` |
|  | Ground | `procedural/ground/scree` |

## Children

### Frosted Peaks (`tundra/frosted-peaks-extended`)

This child-only biome is selected from `tundra/frosted-peaks`, not from a region list. Its rarity is `5`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Frosted Peaks in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-frosted-peaks-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-frosted-peaks-extended.webp) | [![Frosted Peaks in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-frosted-peaks-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-frosted-peaks-extended.webp) |

**Shared terrain:** `alpine` (33..350); combined authored contribution `33..350` blocks relative to fluid height.

- **Overworld:** `minecraft:old_growth_spruce_taiga` identity; surface 1 block at slope 0.1-1.65: `minecraft:snow_block`; 2-4 blocks at slope 3.95-6: `minecraft:diorite`, `minecraft:stone`; 2-4 blocks at slope >= 2.5: `minecraft:smooth_basalt`, `minecraft:stone`, `minecraft:tuff`, `minecraft:gravel`; 2-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:snow`, `minecraft:short_dry_grass`, `minecraft:ice_crystal`, `minecraft:dead_bush`, `minecraft:icicle`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block at slope 0.1-1.65: `minecraft:soul_soil`; 2-4 blocks at slope 3.95-6: `minecraft:quartz_block`, `minecraft:basalt`; 2-4 blocks at slope >= 2.5: `minecraft:smooth_basalt`, `minecraft:basalt`, `minecraft:polished_blackstone`, `minecraft:soul_sand`; 2-18 blocks: `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:bone_block`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/frosted-peaks
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
