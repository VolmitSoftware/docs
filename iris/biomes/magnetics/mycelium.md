---
title: "Biome Atlas — Magnetics Mycelium"
description: "Iris biome atlas entry for magnetics/mycelium in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`magnetics/mycelium` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Magnetics Mycelium in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-mycelium.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/magnetics-mycelium.webp) | [![Magnetics Mycelium in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-mycelium.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/magnetics-mycelium.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |
| Underworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`magnetics/mycelium` makes soft domes on level shelves. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `magnetics/mycelium` (-1..20); combined authored contribution `-1..20` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `magnetics/mycelium` | Magnetic | 20 | 144 / 40 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:mushroom_fields`; native-structure derivative `minecraft:mushroom_fields`; custom identities `magnetics_mycelium`.
- **Surface:** 1 block: `minecraft:mycelium`, `minecraft:podzol`; 1-3 blocks: `minecraft:rooted_dirt`, `minecraft:dirt`, `minecraft:muddy_mangrove_roots`; 3-6 blocks: `minecraft:mud`, `minecraft:packed_mud`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:tuff`, `minecraft:deepslate`, `minecraft:cobbled_deepslate`, `minecraft:stone`. Wall palette: `minecraft:tuff`, `minecraft:cobbled_deepslate`, `minecraft:deepslate`, `minecraft:mud`.
- **Ground cover:** `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:moss_carpet`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_magnetics_mycelium_84a68fb4`.
- **Surface:** 1 block: `minecraft:basalt`; 1-3 blocks: `minecraft:blackstone`; 3-6 blocks: `minecraft:blackstone`; 6-18 blocks: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`.
- **Ground cover:** `minecraft:crimson_fungus`, `minecraft:red_mushroom`, `minecraft:resin_clump`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#B199CA` | `#CFB3D1` | `#7E65A9` | `#3D2C59` | `#A280B0` | `#9A6EA0` |
| Underworld | `#1A1515` | `#5F5275` | `#C65B15` | `#4B2214` | `#645652` | `#756965` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `magnetics/mycelium` | Trees | `procedural/trees/magnetics/facing-caps` |
|  | Rocks | `procedural/rocks/mushroom/mushroom-rock`; `procedural/rocks/magnetic/ferro-bloom` |
| `magnetics/mycelium` islands | Trees | `procedural/trees/magnetics/facing-caps`; `procedural/trees/mushroom/king-bolete`, `procedural/trees/mushroom/bonnet-tuft` |

## Children

No ordinary child biomes are declared.

## Floating variants

- **Overworld: [`mushroom/forest`](/iris/biomes/mushroom/forest):** rarity `1`, altitude `95..145` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/mushroom`; decorators inherit and objects inherit.
- **Underworld: [`mushroom/forest`](/iris/biomes/mushroom/forest):** rarity `1`, altitude `95..145` blocks above the surface, top mode `NOISE`, maximum thickness `72`, carving biome `carving/mushroom`; decorators inherit and objects inherit.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome magnetics/mycelium
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
