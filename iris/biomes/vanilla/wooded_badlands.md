---
title: "Biome Atlas — Wooded Badlands"
description: "Iris biome atlas entry for vanilla/wooded_badlands in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/wooded_badlands` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Wooded Badlands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-wooded_badlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-wooded_badlands.webp) | [![Wooded Badlands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-wooded_badlands.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-wooded_badlands.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`badlands` makes a level top cut by winding ravines. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `badlands` (12..76); combined authored contribution `12..76` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/wooded_badlands` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:wooded_badlands`; native-structure derivative `minecraft:wooded_badlands`; custom identities `vanilla_wooded_badlands`.
- **Surface:** 1 block at slope >= 2: `minecraft:terracotta`; 1 block at slope <= 2: `minecraft:red_sand`, `minecraft:orange_terracotta`, `minecraft:grass_block`; 1 block: `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`; 2 blocks: `minecraft:orange_terracotta`; 1 block: `minecraft:terracotta`; 1 block: `minecraft:terracotta`, `minecraft:light_gray_terracotta`; 1 block: `minecraft:light_gray_terracotta`; 1 block: `minecraft:terracotta`. Wall palette: none.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:dead_bush`, `minecraft:cactus`, `minecraft:leaf_litter`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_vanilla_wooded_badlands_29c5759d`.
- **Surface:** 1 block at slope >= 2: `minecraft:netherrack`; 1 block at slope <= 2: `minecraft:blackstone`, `minecraft:magma_block`, `minecraft:basalt`; 1 block: `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`, `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`; 2 blocks: `minecraft:magma_block`; 1 block: `minecraft:netherrack`; 1 block: `minecraft:netherrack`, `minecraft:quartz_bricks`; 1 block: `minecraft:quartz_bricks`; 1 block: `minecraft:netherrack`. Wall palette: none.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#98BED2` | `#E9CFB6` | `#4E7F81` | `#143638` | `#90814D` | `#9E814D` |
| Underworld | `#171313` | `#4D646B` | `#BF3814` | `#502014` | `#665754` | `#766C66` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/vanilla/badlands-juniper`, `procedural/trees/vanilla/juniper-snag` |
| Undergrowth | `procedural/undergrowth/hot/cactus-garden` |
| Rocks | `procedural/rocks/mesa/hoodoos`, `procedural/rocks/mesa/mesa-fin`, `procedural/rocks/mesa/window-arch` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/wooded_badlands
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
