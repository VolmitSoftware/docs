---
title: "Biome Atlas — Hot Desert Dunes"
description: "Iris biome atlas entry for hot/desert-dunes in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`hot/desert-dunes` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Hot Desert Dunes in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-desert-dunes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-desert-dunes.webp) | [![Hot Desert Dunes in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-desert-dunes.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-desert-dunes.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dunes` makes dunes with a long gentle back and a steep front. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dunes` (12..62); combined authored contribution `12..62` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `hot/desert-dunes` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `hot/desert-dunes`: Loose sand dunes retain their smooth surface.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:desert`; native-structure derivative `minecraft:desert`; custom identities `hot_desert_dunes`.
- **Surface:** 3-10 blocks at slope >= 4.5: `minecraft:terracotta`; 5 blocks: `minecraft:sand`. Wall palette: none.
- **Ground cover:** `minecraft:cactus`, `minecraft:dead_bush`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_hot_desert_dunes_05362482`.
- **Surface:** 3-10 blocks at slope >= 4.5: `minecraft:netherrack`; 5 blocks: `minecraft:netherrack`. Wall palette: none.
- **Ground cover:** `minecraft:crimson_stem`, `minecraft:crimson_roots`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#9EC4D8` | `#E7D9BD` | `#59ABAE` | `#25585A` | `#BDB372` | `#9F9C58` |
| Underworld | `#270A08` | `#3D1912` | `#C95B0C` | `#66130C` | `#6C3421` | `#7F3B2C` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Rocks | `procedural/rocks/desert/yardang`, `procedural/rocks/desert/desert-stones`, `procedural/rocks/desert/window-arch` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome hot/desert-dunes
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
