---
title: "Biome Atlas — Birch Forest"
description: "Iris biome atlas entry for temperate/birch-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/birch-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Birch Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-birch-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-birch-forest.webp) | [![Birch Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-birch-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-birch-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 6 | 0.1667 | 1.02% |
| Underworld | `temperate` (Temperate) | 1 | 6 | 0.1667 | 1.02% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29), `rare-hills` (0..54); combined authored contribution `7..83` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/birch-forest` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/birch-forest-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/golden-poplar-grove` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:birch_forest`; native-structure derivative `minecraft:birch_forest`; custom identities `temperate_birch_forest`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:gravel`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:allium`, `minecraft:poppy`, `minecraft:dandelion`, `minecraft:azure_bluet`, `minecraft:pink_tulip`, `minecraft:cornflower`, `minecraft:lily_of_the_valley`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:wildflowers`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_birch_forest_020baae5`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `temperate/birch-forest` | Overworld | `#95C1E1` | `#C5DEE7` | `#5C99AD` | `#254B57` | `#99B769` | `#92AA59` |
| `temperate/birch-forest-extended` | Overworld | `#9FC4E5` | `#CBE1EB` | `#629EAD` | `#294E57` | `#A6BC6F` | `#9DAE60` |
| `temperate/golden-poplar-grove` | Overworld | `#83ADF0` | `#BCC9C4` | `#668B94` | `#294650` | `#91AD52` | `#D0B440` |
| `temperate/birch-forest` | Underworld | `#2D0A09` | `#3A1610` | `#CA6121` | `#651A0D` | `#864323` | `#814929` |
| `temperate/birch-forest-extended` | Underworld | `#270B08` | `#3C180F` | `#E3550D` | `#651F0F` | `#6E3C1D` | `#834030` |
| `temperate/golden-poplar-grove` | Underworld | `#2D0A09` | `#310F08` | `#CA6121` | `#651A0D` | `#864323` | `#814929` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/birch-forest` | Undergrowth | `procedural/undergrowth/temperate/mossy-log` |
|  | Fungi | `procedural/fungi/surface/fairy-ring` |
|  | Rocks | `procedural/rocks/woodland/boulder-nest`, `procedural/rocks/woodland/fieldstones` |
|  | Ground | `procedural/ground/forest-floor` |
|  | Saved models, Overworld | `trees/birch/`: `antioch3` to `antioch6b`, `forest1` to `forest4` |
|  | Saved models, Underworld | `underworld/wastes/trees/birch/`: `antioch3` to `antioch6b`, `forest1` to `forest4` |
| `temperate/birch-forest-extended` | Undergrowth | `procedural/undergrowth/temperate/mossy-log` |
|  | Fungi | `procedural/fungi/surface/fairy-ring` |
|  | Rocks | `procedural/rocks/woodland/outcrop` |
|  | Ground | `procedural/ground/forest-floor` |
|  | Saved models, Overworld | `trees/birch/`: `antioch3` to `antioch6b`, `forest1` to `forest4` |
|  | Saved models, Underworld | `underworld/wastes/trees/birch/`: `antioch3` to `antioch6b`, `forest1` to `forest4` |
| `temperate/golden-poplar-grove` | Trees | `procedural/trees/temperate/`: `young-golden-poplar`, `golden-poplar`, `leaning-golden-poplar`, `forked-golden-poplar` |
|  | Rocks | `procedural/rocks/woodland/fieldstones`, `procedural/rocks/woodland/boulder-nest` |
|  | Ground | `procedural/ground/forest-floor` |
|  | Saved models, Overworld | `trees/poplar/`: `young-yellow`, `mature-yellow`, `leaning-yellow`, `forked-yellow`, `broken-yellow`, `fallen-1`, `fallen-2`, `stump-1`, `stump-2` |
|  | Saved models, Underworld | `underworld/wastes/trees/poplar/`: `young-yellow`, `mature-yellow`, `leaning-yellow`, `forked-yellow`, `broken-yellow`, `fallen-1`, `fallen-2`, `stump-1`, `stump-2` |

## Children

Children that are also direct land roots have their own atlas pages: [`temperate/birch-thin`](/iris/biomes/temperate/birch-thin).

### Birch Forest (`temperate/birch-forest-extended`)

This child-only biome is selected from `temperate/birch-forest`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `4` of `12` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Birch Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-birch-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-birch-forest-extended.webp) | [![Birch Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-birch-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-birch-forest-extended.webp) |

**Shared terrain:** `woodland` (7..29), `old-hills` (0..76); combined authored contribution `7..105` blocks relative to fluid height. `old-hills` makes wide, smooth hills.

- **Overworld:** `minecraft:birch_forest` identity; surface 1 block: `minecraft:grass_block`, `minecraft:gravel`; 1 block: `minecraft:dirt`; 1-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:allium`, `minecraft:poppy`, `minecraft:dandelion`, `minecraft:azure_bluet`, `minecraft:pink_tulip`, `minecraft:cornflower`, `minecraft:lily_of_the_valley`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:wildflowers`, and 1 more.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 1-3 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:fire`.

Direct-root children continue on their own pages: [`temperate/birch-thin`](/iris/biomes/temperate/birch-thin).

### Golden Poplar Grove

`temperate/golden-poplar-grove` is a child biome of `temperate/birch-forest`; no region lists it. Its Underworld name is **Crimson Spire Grove**. Its rarity is `3`.
In that immediate child choice it contributes `4` of `12` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Golden Poplar Grove in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-golden-poplar-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-golden-poplar-grove.webp) | [![Crimson Spire Grove in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-golden-poplar-grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-golden-poplar-grove.webp) |

**Shared terrain:** `woodland` (7..29), `rare-hills` (0..54); combined authored contribution `7..83` blocks relative to fluid height.

- **Overworld:** `minecraft:birch_forest` identity; surface 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:leaf_litter`, `minecraft:red_shrub`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:dandelion`, `minecraft:oxeye_daisy`, `minecraft:azure_bluet`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:gravel`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:warped_fungus`.

Saved poplars from `trees/poplar/` make up most of the forest: young, mature, leaning, forked and broken trees, fallen trunks and stumps. Four procedural trees add young, mature, leaning and forked poplars between them.

```none
/iris find biome temperate/golden-poplar-grove
```

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/birch-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
