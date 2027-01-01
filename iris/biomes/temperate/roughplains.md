---
title: "Biome Atlas — Rough Plains"
description: "Iris biome atlas entry for temperate/roughplains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/roughplains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Rough Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-roughplains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-roughplains.webp) | [![Rough Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-roughplains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-roughplains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |
| Underworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`moor` makes wide soft domes on level shelves. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `moor` (7..42); combined authored contribution `7..42` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/roughplains` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:plains`; native-structure derivative `minecraft:plains`; custom identities `temperate_roughplains`.
- **Surface:** 1 block at slope <= 4: `minecraft:coarse_dirt`, `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:andesite`, `minecraft:stone`, `minecraft:cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:fern`, `minecraft:bush`, `minecraft:allium`, `minecraft:azure_bluet`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_roughplains_f02a733d`.
- **Surface:** 1 block at slope <= 4: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:gravel`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`. Wall palette: `minecraft:basalt`, `minecraft:netherrack`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#92B2CF` | `#BCD0D9` | `#558292` | `#233E48` | `#9AA664` | `#7D8F50` |
| Underworld | `#2A0605` | `#321006` | `#EB4607` | `#752212` | `#733A23` | `#8E482D` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/roughplains` | Trees | `procedural/trees/temperate/wind-shorn-hawthorn` |
|  | Undergrowth | `procedural/undergrowth/mountain/gorse` |
|  | Rocks | `procedural/rocks/highland/bare-rock`, `procedural/rocks/highland/tor` |

## Children

No ordinary child biomes are declared.

## Floating variants

- **Both packs: [`mushroom/forest`](/iris/biomes/mushroom/forest):** rarity `1`, altitude `95..170` blocks above the surface, top mode `BIOME`, maximum thickness `72`; decorators inherit and objects inherit.
- **Both packs: [`tropical/wilds`](/iris/biomes/tropical/wilds):** rarity `1`, altitude `35..170` blocks above the surface, top mode `BIOME`, maximum thickness `112`; decorators inherit and objects inherit.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/roughplains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
