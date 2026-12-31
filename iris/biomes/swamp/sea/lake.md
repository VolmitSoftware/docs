---
title: "Biome Atlas — Swampy Marsh"
description: "Iris biome atlas entry for swamp/sea/lake in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`swamp/sea/lake` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Swampy Marsh in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-sea-lake.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/swamp-sea-lake.webp) | [![Swampy Marsh in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-sea-lake.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/swamp-sea-lake.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |
| Underworld | `swamp` (Swamp) | 1 | 1 | 1 | 13.22% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`underwater` makes soft hills and hollows on the bottom. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `underwater` (-32..-10); combined authored contribution `-32..-10` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `swamp/sea/lake` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `swamp/sea/lake`: Lake beds keep their height-based terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:swamp`; custom identities `swamp_sea_lake`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:podzol`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:seagrass`, `minecraft:tall_seagrass`, `minecraft:kelp_plant`, `minecraft:lily_pad`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_swamp_sea_lake_ddf0ed8f`.
- **Surface:** 1 block: `minecraft:basalt`; 1 block: `minecraft:blackstone`; 1-3 blocks: `minecraft:blackstone`; 6-18 blocks: `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`.
- **Ground cover:** `minecraft:magma_block`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#8CACAB` | `#A4BFAF` | `#546B4F` | `#253522` | `#70834C` | `#5E7541` |
| Underworld | `#191514` | `#535D53` | `#C3571C` | `#5B201B` | `#5C524D` | `#6B625D` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Undergrowth | `procedural/undergrowth/swamp/reed-bed`, `procedural/undergrowth/swamp/sallow` |
| Rocks | `procedural/rocks/seabed/seabed-stones` |

## Children

Children that are also direct land roots have their own atlas pages: [`swamp/marsh`](/iris/biomes/swamp/marsh).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome swamp/sea/lake
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
