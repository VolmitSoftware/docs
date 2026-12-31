---
title: "Biome Atlas — Tundra Taiga"
description: "Iris biome atlas entry for tundra/taiga in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/taiga` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Taiga in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-taiga.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-taiga.webp) | [![Tundra Taiga in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-taiga.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-taiga.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (20..42); combined authored contribution `20..42` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/taiga` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/russet-poplar-woods` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_spruce_taiga`; native-structure derivative `minecraft:taiga`; custom identities `tundra_taiga`.
- **Surface:** 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:azure_bluet`, `minecraft:large_fern`, `minecraft:tall_grass`, `minecraft:sweet_berry_bush`, `minecraft:red_shrub`, `minecraft:blue_orchid`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_taiga_f3883e8a`.
- **Surface:** 1 block: `minecraft:soul_soil`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:bone_block`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/taiga` | Overworld | `#90B2D2` | `#B6CDDC` | `#548291` | `#1F3F49` | `#88A05D` | `#64864E` |
| `tundra/russet-poplar-woods` | Overworld | `#83ADF0` | `#BCC9C4` | `#668B94` | `#294650` | `#7F984B` | `#AA472D` |
| `tundra/taiga` | Underworld | `#111A1F` | `#224C53` | `#5E9090` | `#28414A` | `#5E6F72` | `#758C8F` |
| `tundra/russet-poplar-woods` | Underworld | `#111A1F` | `#1F4B4E` | `#5E9090` | `#28414A` | `#5E6F72` | `#758C8F` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/taiga` | Trees | `procedural/trees/tundra/skirted-fir`, `procedural/trees/tundra/weeping-birch`, `procedural/trees/tundra/taiga-snag` |
|  | Undergrowth | `procedural/undergrowth/tundra/windthrown-spruce` |
|  | Rocks | `procedural/rocks/taiga/erratic`, `procedural/rocks/taiga/boulder-nest` |
| `tundra/russet-poplar-woods` | Trees | `procedural/trees/tundra/`: `young-russet-poplar`, `russet-poplar`, `leaning-russet-poplar`, `forked-russet-poplar` |
|  | Undergrowth | `procedural/undergrowth/tundra/autumn-bramble` |
|  | Rocks | `procedural/rocks/taiga/outcrop` |
|  | Ground | `procedural/ground/forest-floor` |
|  | Saved models, Overworld | `trees/poplar/`: `young-red`, `mature-red`, `leaning-red`, `forked-red`, `broken-red`, `young-orange`, `mature-orange`, `leaning-orange`, `forked-orange`, `broken-orange`, `fallen-1`, `fallen-2`, `stump-1`, `stump-2` |
|  | Saved models, Underworld | `underworld/soul/trees/poplar/`: `young-red`, `mature-red`, `leaning-red`, `forked-red`, `broken-red`, `young-orange`, `mature-orange`, `leaning-orange`, `forked-orange`, `broken-orange`, `fallen-1`, `fallen-2`, `stump-1`, `stump-2` |

## Children

### Russet Poplar Woods

`tundra/russet-poplar-woods` is a child biome of `tundra/taiga`; no region lists it. Its Underworld name is **Sallow Hyphae Woods**. Its rarity is `3`.
In that immediate child choice it contributes `1` of `4` slots (25.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Russet Poplar Woods in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-russet-poplar-woods.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-russet-poplar-woods.webp) | [![Sallow Hyphae Woods in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-russet-poplar-woods.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-russet-poplar-woods.webp) |

**Shared terrain:** `steppe` (20..42); combined authored contribution `20..42` blocks relative to fluid height.

- **Overworld:** `minecraft:old_growth_spruce_taiga` identity; surface 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:leaf_litter`, `minecraft:red_shrub`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:lily_of_the_valley`, `minecraft:cornflower`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`, `minecraft:soul_sand`, `minecraft:warped_nylium`; 2-4 blocks: `minecraft:soul_soil`, `minecraft:netherrack`; 6-18 blocks: `minecraft:basalt`, `minecraft:blackstone`; ground cover `minecraft:crimson_roots`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:soul_fire`.

Saved poplars from `trees/poplar/` make up most of the forest: young, mature, leaning, forked and broken trees, fallen trunks and stumps. Four procedural trees add young, mature, leaning and forked poplars between them.

```none
/iris find biome tundra/russet-poplar-woods
```

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/taiga
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
