---
title: "Biome Atlas — Croak"
description: "Iris biome atlas entry for temperate/croak in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/croak` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Croak has no surface pointed-dripstone decorator in Overworld or corresponding basalt-stack decorator in Underworld. Underground cave decoration uses its separate settings.

| Overworld | Underworld |
|---|---|
| [![Croak in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-croak.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-croak.webp) | [![Croak in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-croak.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-croak.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |
| Underworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`upland` makes broad level shelves with small bumps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `upland` (20..46); combined authored contribution `20..46` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/croak` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `temperate_croak`.
- **Surface:** 1 block: `minecraft:grass_block`; 2-3 blocks: `minecraft:dirt`. Wall palette: none.
- **Ground cover:** `minecraft:tall_grass`, `minecraft:short_grass`, `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:oxeye_daisy`, `minecraft:poppy`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_croak_db29333b`.
- **Surface:** 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2-3 blocks: `minecraft:netherrack`. Wall palette: none.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8FB7D4` | `#BDD4DC` | `#4D848D` | `#1E4045` | `#A7B363` | `#859948` |
| Underworld | `#2E080A` | `#341206` | `#C35912` | `#5F1E05` | `#783D1D` | `#905131` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/temperate/sheaf-oak`, `procedural/trees/temperate/split-sheaf-oak` |
| Undergrowth | `procedural/undergrowth/temperate/cloud-azalea` |
| Rocks | `procedural/rocks/woodland/bare-rock`; `procedural/rocks/meadow/outcrop` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/croak
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
