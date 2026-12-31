---
title: "Biome Atlas — Tropical Volcanic Plains"
description: "Iris biome atlas entry for tropical/volcanic-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tropical/volcanic-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tropical Volcanic Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-volcanic-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-volcanic-plains.webp) | [![Tropical Volcanic Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-volcanic-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-volcanic-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |
| Underworld | `tropical` (Tropical) | 1 | 1 | 1 | 8.33% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`ridges` makes ridges whose slopes are cut by gullies. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `ridges` (27..230); combined authored contribution `27..230` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tropical/volcanic-plains` | Volcanic | 22 | 112 / 44 | 2 / 2 / 336 | 0.2 / 1 | `HEXAGON` / `SIMPLEX` |
| `tropical/volcanoes` | Volcanic | 40 | 144 / 28 | 5 / 2 / 336 | 0.2 / 1 | `HEXAGON` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Lava hydrology

Both `tropical/volcanic-plains` and its `tropical/volcanoes` child set a `hydrologyPolicy` with rainfall `1.8`, pond density `3`, `fluid: lava` and `climateZones: false`. Their streams, rivers, ponds and lakes are lava in both packs, in wet and dry climate zones alike, and the raised pond density seeds more cups in the volcanic terrain. Streams and rivers that start in the volcanic terrain run as lava, while a river that flows in from a neighboring biome keeps the dimension's tier fluid as it crosses: water in Overworld, lava in Underworld.

Submerged beds use the dimension's hydrology palette: gravel, sand, clay, and coarse dirt in Overworld, or Nether bed materials in Underworld. Dry banks retain the local volcanic layers. Lava channels, ponds and lakes have no aquatic plants. See [36b - Hydrology Policy](/iris/36b-river-policy).

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:the_void`; native-structure derivative `minecraft:the_void`; custom identities `tropical_volcanic_plains`.
- **Surface:** 1-5 blocks: `minecraft:magma_block`, `minecraft:basalt`, `minecraft:tuff`; 2 blocks: `minecraft:basalt`; 3-10 blocks: `minecraft:blackstone`. Wall palette: none.
- **Ground cover:** `minecraft:basalt`, `minecraft:sulfur_spike`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_tropical_volcanic_plains_e2a8de66`.
- **Surface:** 1-5 blocks: `minecraft:magma_block`, `minecraft:basalt`, `minecraft:blackstone`; 2 blocks: `minecraft:basalt`; 3-10 blocks: `minecraft:blackstone`. Wall palette: none.
- **Ground cover:** `minecraft:basalt`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tropical/volcanic-plains` | Overworld | `#B38B7A` | `#CEA07B` | `#607E5D` | `#3C4E39` | `#A5A351` | `#939948` |
| `tropical/volcanoes` | Overworld | `#9E756B` | `#C18567` | `#6B573F` | `#423526` | `#A1934F` | `#908945` |
| `tropical/volcanic-plains` | Underworld | `#161312` | `#4B594C` | `#AF4A1F` | `#532014` | `#534643` | `#69625D` |
| `tropical/volcanoes` | Underworld | `#191514` | `#594B43` | `#BA5B1C` | `#511D0F` | `#574B48` | `#625A55` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tropical/volcanic-plains` | Rocks | `procedural/rocks/volcanic/`: `basalt-columns`, `spatter-cone`, `lava-pool`, `vent-chimneys` |
|  | Ground | `procedural/ground/lava-crust` |
| `tropical/volcanoes` | Rocks | `procedural/rocks/volcanic/lava-spine`, `procedural/rocks/volcanic/cinder-boulders`, `procedural/rocks/volcanic/lava-pool`; `procedural/rocks/sulfur/vent-chimneys` |
|  | Ground | `procedural/ground/ash-bed` |

## Children

### Tropical Volcanoes (`tropical/volcanoes`)

This child-only biome is selected from `tropical/volcanic-plains`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tropical Volcanoes in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-volcanoes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-volcanoes.webp) | [![Tropical Volcanoes in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-volcanoes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-volcanoes.webp) |

**Shared terrain:** `alpine` (17..230); combined authored contribution `17..230` blocks relative to fluid height. `alpine` makes rough, ridged peaks above nearly flat valley floors.

**Hydrology:** the same policy as its parent, so its streams, rivers, ponds and lakes are lava in both packs and in every climate zone. See [Lava hydrology](#lava-hydrology).

- **Overworld:** `minecraft:the_void` identity; surface 1 block: `minecraft:basalt`; 2 blocks: `minecraft:basalt`; 3-10 blocks: `minecraft:blackstone`; 1-2 blocks: `minecraft:tuff`; ground cover `minecraft:basalt`, `minecraft:sulfur_spike`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block: `minecraft:basalt`; 2 blocks: `minecraft:basalt`; 3-10 blocks: `minecraft:blackstone`; 1-2 blocks: `minecraft:blackstone`; ground cover `minecraft:basalt`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tropical/volcanic-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
