---
title: "Biome Atlas — Frozen Spruce Plains"
description: "Iris biome atlas entry for frozen/spruce-plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/spruce-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Frozen Spruce Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-spruce-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-spruce-plains.webp) | [![Frozen Spruce Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-spruce-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-spruce-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (24..46); combined authored contribution `24..46` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/spruce-plains` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `frozen/spruce-hills` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `frozen/spruce-hills-extended` | Forest | 24 | 160 / 44 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_taiga`; native-structure derivative `minecraft:snowy_taiga`; custom identities `frozen_spruce_plains`.
- **Surface:** 0-1 blocks: `minecraft:snow_block`; 1 block: `minecraft:grass_block`; 4-7 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:snow`, `minecraft:short_grass`, `minecraft:bush`, `minecraft:spruce_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_spruce_plains_b590ed84`.
- **Surface:** 0-1 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`; 4-7 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:polished_blackstone_button`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `frozen/spruce-plains` | Overworld | `#B1C6E1` | `#D6E3F0` | `#6590BB` | `#2D4965` | `#CDD8EC` | `#93AECA` |
| `frozen/spruce-hills` | Overworld | `#ADC3E2` | `#D3E0EF` | `#6089B8` | `#2A4563` | `#C7D1E9` | `#88A1C1` |
| `frozen/spruce-hills-extended` | Overworld | `#B6C6E5` | `#D8E3F2` | `#628FB9` | `#2B4964` | `#CCD8EE` | `#8DA8C5` |
| `frozen/spruce-plains` | Underworld | `#10181C` | `#2D475C` | `#6795A0` | `#20393F` | `#5E6F70` | `#768E91` |
| `frozen/spruce-hills` | Underworld | `#10171B` | `#2E465C` | `#5E9598` | `#213B3F` | `#6F8388` | `#748C8E` |
| `frozen/spruce-hills-extended` | Underworld | `#131C1E` | `#2D4C5F` | `#618992` | `#263D40` | `#5B6D70` | `#6D8687` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `frozen/spruce-plains` | Trees | `procedural/trees/frozen/harp-spruce`, `procedural/trees/frozen/candelabra-spruce` |
|  | Rocks | `procedural/rocks/frost/erratic` |
|  | Ground | `procedural/ground/stone-rings` |
| `frozen/spruce-hills` | Trees | `procedural/trees/frozen/tent-spruce`, `procedural/trees/frozen/young-tent-spruce` |
|  | Undergrowth | `procedural/undergrowth/frozen/creeping-pine` |
|  | Rocks | `procedural/rocks/frost/boulder-nest` |
| `frozen/spruce-hills-extended` | Trees | `procedural/trees/frozen/tent-spruce`, `procedural/trees/frozen/young-tent-spruce` |
|  | Rocks | `procedural/rocks/frost/crag`, `procedural/rocks/frost/outcrop` |
|  | Ground | `procedural/ground/scree` |

## Children

### Frozen Spruce Hills (`frozen/spruce-hills`)

This child-only biome is selected from `frozen/spruce-plains`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Frozen Spruce Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-spruce-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-spruce-hills.webp) | [![Frozen Spruce Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-spruce-hills.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-spruce-hills.webp) |

**Shared terrain:** `steppe` (24..46), `rare-hills` (0..30); combined authored contribution `24..76` blocks relative to fluid height. `rare-hills` makes a few steep hills on otherwise level ground.

- **Overworld:** `minecraft:snowy_taiga` identity; surface 0-2 blocks: `minecraft:snow_block`; 1 block: `minecraft:grass_block`; 6-28 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:snow`, `minecraft:fern`, `minecraft:brown_mushroom`, `minecraft:large_fern`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 0-2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`; 6-28 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:bone_block`.

### Frozen Spruce Hills (`frozen/spruce-hills-extended`)

This child-only biome is selected from `frozen/spruce-hills`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Frozen Spruce Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/frozen-spruce-hills-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/frozen-spruce-hills-extended.webp) | [![Frozen Spruce Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/frozen-spruce-hills-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/frozen-spruce-hills-extended.webp) |

**Shared terrain:** `mountain` (22..160); combined authored contribution `22..160` blocks relative to fluid height. `mountain` makes rough, ridged peaks on top of wide hills.

- **Overworld:** `minecraft:snowy_taiga` identity; surface 0-2 blocks: `minecraft:snow_block`; 1 block: `minecraft:grass_block`; 6-28 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:snow`, `minecraft:fern`, `minecraft:sweet_berry_bush`, `minecraft:stone_button`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 0-2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`; 6-28 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/spruce-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
