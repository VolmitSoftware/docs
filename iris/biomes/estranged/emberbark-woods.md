---
title: "Biome Atlas — Emberbark Woods"
description: "Iris biome atlas entry for estranged/emberbark-woods in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/emberbark-woods` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Emberbark Woods in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-emberbark-woods.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-emberbark-woods.webp) | [![Emberbark Woods in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-emberbark-woods.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-emberbark-woods.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 3 | 0.3333 | 7.04% |
| Underworld | `estranged` (Estranged) | 1 | 3 | 0.3333 | 7.04% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `old-hills` adds wide, smooth hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (9..31), `old-hills` (0..60); combined authored contribution `9..91` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/emberbark-woods` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |
| `estranged/emberbark-poplar-grove` | Hills | 18 | 160 / 40 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to four blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:forest`; native-structure derivative `minecraft:forest`; custom identities `estranged_emberbark_woods`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:podzol`; 2 blocks: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:cobblestone`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:red_shrub`, `minecraft:red_mushroom`, `minecraft:brown_mushroom`, `minecraft:dead_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_emberbark_woods_0131e3ea`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 2 blocks: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:red_mushroom`, `minecraft:resin_clump`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `estranged/emberbark-woods` | Overworld | `#CFABA1` | `#E8C6AE` | `#507E80` | `#1D3D3E` | `#A88B3A` | `#C57B2C` |
| `estranged/emberbark-poplar-grove` | Overworld | `#83ADF0` | `#BCC9C4` | `#668B94` | `#294650` | `#A18A3B` | `#C75F26` |
| `estranged/emberbark-woods` | Underworld | `#071C20` | `#230819` | `#2B8D7C` | `#094C50` | `#35A19A` | `#2F8D7E` |
| `estranged/emberbark-poplar-grove` | Underworld | `#071C20` | `#160B26` | `#2B8D7C` | `#094C50` | `#35A19A` | `#2F8D7E` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `estranged/emberbark-woods` | Trees | `procedural/trees/estranged/emberbark`, `procedural/trees/estranged/tall-emberbark` |
|  | Undergrowth | `procedural/undergrowth/tundra/autumn-bramble` |
|  | Rocks | `procedural/rocks/taiga/boulder-nest` |
|  | Ground | `procedural/ground/forest-floor` |
| `estranged/emberbark-poplar-grove` | Trees | `procedural/trees/estranged/`: `flame-poplar`, `young-flame-poplar`, `charred-poplar`, `fallen-flame-poplar`, `flame-poplar-stump` |
|  | Undergrowth | `procedural/undergrowth/tundra/burning-bush` |
|  | Rocks | `procedural/rocks/taiga/river-stones` |

## Children

### Emberbark Poplar Grove

`estranged/emberbark-poplar-grove` is a child biome of `estranged/emberbark-woods`; no region lists it. Its Underworld name is **Warpedcap Hyphae Grove**. Its rarity is `3`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Emberbark Poplar Grove in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/estranged-emberbark-poplar-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-emberbark-poplar-grove.webp) | [![Warpedcap Hyphae Grove in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/estranged-emberbark-poplar-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-emberbark-poplar-grove.webp) |

**Shared terrain:** `woodland` (9..31), `old-hills` (0..60); combined authored contribution `9..91` blocks relative to fluid height.

- **Overworld:** `minecraft:forest` identity; surface 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:leaf_litter`, `minecraft:red_shrub`, `minecraft:short_grass`, `minecraft:fern`, `minecraft:torchflower`, `minecraft:orange_tulip`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`.
- **Underworld:** `minecraft:warped_forest` identity; surface 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:blackstone`; ground cover `minecraft:warped_roots`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.

Flame poplars stand close together here in young and full-grown forms. Charred trees, fallen trunks and stumps stand among them, with burning bushes and river stones between. The grove uses procedural objects only and places no saved trees.

```none
/iris find biome estranged/emberbark-poplar-grove
```

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/emberbark-woods
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
