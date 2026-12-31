---
title: "Biome Atlas — Mountain Forest Hills"
description: "Iris biome atlas entry for mountain/forest-extended in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mountain/forest-extended` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mountain Forest Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-forest-extended.webp) | [![Mountain Forest Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-forest-extended.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`mountain` makes rough, ridged peaks on top of wide hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `mountain` (18..220); combined authored contribution `18..220` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mountain/forest-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_spruce_taiga`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `mountain_forest_extended`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:grass_block`; 2-4 blocks at slope >= 4: `minecraft:gravel`, `minecraft:cyan_terracotta`; 2-4 blocks at slope >= 4: `minecraft:stone`, `minecraft:cobblestone`; 1 block at slope <= 4: `minecraft:grass_block`; 3 blocks at slope <= 3: `minecraft:dirt`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`, `minecraft:cyan_terracotta`.
- **Ground cover:** `minecraft:fern`, `minecraft:short_grass`, `minecraft:moss_carpet`, `minecraft:blue_orchid`, `minecraft:bush`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mountain_forest_extended_623d65f8`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:basalt`; 2-4 blocks at slope >= 4: `minecraft:gravel`, `minecraft:warped_nylium`; 2-4 blocks at slope >= 4: `minecraft:blackstone`; 1 block at slope <= 4: `minecraft:basalt`; 3 blocks at slope <= 3: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`, `minecraft:warped_nylium`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:polished_blackstone_button`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#81ABC6` | `#AEC5D1` | `#418082` | `#153E3F` | `#5E9267` | `#427653` |
| Underworld | `#171313` | `#425F66` | `#C6501D` | `#591E14` | `#544A46` | `#6B635F` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/mountain/nodding-hemlock`, `procedural/trees/mountain/young-hemlock`, `procedural/trees/mountain/boulder-spruce` |
| Undergrowth | `procedural/undergrowth/mountain/creeping-pine` |
| Rocks | `procedural/rocks/highland/balanced-rock`; `procedural/rocks/woodland/outcrop` |
| Ground | `procedural/ground/scree` |

## Children

Children that are also direct land roots have their own atlas pages: [`mountain/forest-extended`](/iris/biomes/mountain/forest-extended).

This is an intentional self-child relationship: Iris adds the current biome as an implicit option and the file explicitly adds the same key as its child, so every child slot still resolves to `mountain/forest-extended`. Resolution remains bounded by Iris's four-hop child recursion cap. The self-reference does not add another `tundra` region-list occurrence and does not change the direct `6.12%` conditional share above.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mountain/forest-extended
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
