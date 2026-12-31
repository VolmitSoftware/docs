---
title: "Biome Atlas — Mushroom Forest Hills"
description: "Iris biome atlas entry for mushroom/forest-extended in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mushroom/forest-extended` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mushroom Forest Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mushroom-forest-extended.webp) | [![Mushroom Forest Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mushroom-forest-extended.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `mushroom` (Mushroom) | 1 | 1 | 1 | 25.00% |
| Underworld | `mushroom` (Mushroom) | 1 | 1 | 1 | 25.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`mushroom-caps` makes large rounded domes with level gaps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `mushroom-caps` (18..110); combined authored contribution `18..110` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mushroom/forest-extended` | Fungal | 22 | 128 / 40 | None | 1 / 1.6 | `NOWHERE` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:mushroom_fields`; native-structure derivative `minecraft:mushroom_fields`; custom identities `mushroom_forest_extended`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:gravel`, `minecraft:red_mushroom_block`; 3-5 blocks at slope >= 4.6: `minecraft:gravel`, `minecraft:brown_mushroom_block`; 1 block: `minecraft:mycelium`, `minecraft:gravel`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:stone_button`, `minecraft:brown_mushroom`, `minecraft:dead_bush`, `minecraft:moss_carpet`.
Overworld mobs follow this biome's native derivative spawn table. See [Mushroom ecology](/iris/biomes/mushroom#ecology).

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_mushroom_forest_extended_ac59d800`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:gravel`, `minecraft:warped_wart_block`; 3-5 blocks at slope >= 4.6: `minecraft:gravel`, `minecraft:warped_wart_block`; 1 block: `minecraft:warped_nylium`, `minecraft:gravel`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:polished_blackstone_button`, `minecraft:warped_fungus`, `minecraft:brown_mushroom`, `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#C6AED9` | `#DDC3E0` | `#9B91C8` | `#534C71` | `#B598C4` | `#CEA8D5` |
| Underworld | `#052425` | `#280B1A` | `#279B96` | `#044F51` | `#268A83` | `#249089` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/mushroom/bonnet-tuft`, `procedural/trees/mushroom/shelf-spire`, `procedural/trees/mushroom/fly-agaric` |
| Undergrowth | `procedural/undergrowth/swamp/rotten-stump` |
| Fungi | `procedural/fungi/surface/spindle-toadstool` |
| Rocks | `procedural/rocks/mushroom/boulder-nest` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mushroom/forest-extended
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
