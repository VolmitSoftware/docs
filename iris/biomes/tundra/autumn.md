---
title: "Biome Atlas — Tundra Autumn"
description: "Iris biome atlas entry for tundra/autumn in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/autumn` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Autumn in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-autumn.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-autumn.webp) | [![Tundra Autumn in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-autumn.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-autumn.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `old-hills` adds wide, smooth hills. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (19..41), `old-hills` (0..80); combined authored contribution `19..121` blocks relative to fluid height.

Biome identity scatter uses `CELLULAR` noise at zoom `0.4` in the Overworld configuration, so every color fills its own patch of the wood. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/autumn` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/autumn-extended` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/redwood-extended-cliffs` | Cliff | 40 | 152 / 52 | 4 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |
| `tundra/amber-poplar-forest` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:taiga`; native-structure derivative `minecraft:dark_forest`; custom identities `tundra_autumn_red`, `tundra_autumn_scarlet`, `tundra_autumn_vermilion`, `tundra_autumn_orange`, `tundra_autumn_yellow`.
- **Surface:** 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`, `minecraft:podzol`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:diorite`, `minecraft:stone`.
- **Ground cover:** `minecraft:leaf_litter`, `minecraft:red_shrub`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:brown_mushroom`, `minecraft:orange_tulip`, `minecraft:sweet_berry_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_autumn_58e71fce`.
- **Surface:** 1 block: `minecraft:soul_soil`; 2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`, `minecraft:basalt`. Wall palette: `minecraft:quartz_block`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:warped_fungus`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

### Autumn leaves

The crowns are red, orange and golden yellow. Two things set the color of a tree:

- **Its place.** Five colors are spread over the wood in patches of about 40 blocks. Jungle and mangrove leaves take the color of the patch they stand in, so a crown on the edge of two patches shows both.
- **Its theme.** Every larch gets one of four themes from `snippet/procedural-theme/autumn/`: `ember` (tinted leaves with some orange poplar), `amber` (orange poplar with some tinted leaves), `gold` (yellow poplar with some orange) or `sun` (yellow poplar).

Before Minecraft 26.3 there are no poplar leaves. The [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) table then uses acacia and jungle leaves, which take the color of the patch.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/autumn` | Overworld, `tundra_autumn_red` | `#A1B6D1` | `#E2CBCA` | `#598190` | `#233F48` | `#B36B47` | `#E82A1A` |
| `tundra/autumn` | Overworld, `tundra_autumn_scarlet` | `#9EBCD2` | `#E5D0C2` | `#5A8590` | `#234148` | `#B57346` | `#F83A18` |
| `tundra/autumn` | Overworld, `tundra_autumn_vermilion` | `#9EBCD2` | `#E5D0C2` | `#5A8590` | `#234148` | `#B87B46` | `#FF4A18` |
| `tundra/autumn` | Overworld, `tundra_autumn_orange` | `#9EBCD2` | `#E5D0C2` | `#5A8590` | `#234148` | `#BC8B46` | `#FF6C1C` |
| `tundra/autumn` | Overworld, `tundra_autumn_yellow` | `#9DC1D2` | `#E3D6BF` | `#5C8991` | `#244348` | `#C08757` | `#FF9E20` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_red` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#E43420` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_scarlet` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#F84620` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_vermilion` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FF6022` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_orange` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FF8624` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_gold` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FFAA2A` |
| `tundra/autumn-extended` | Overworld, `tundra_autumn_extended_red` | `#ABB8D2` | `#E4CFCC` | `#638695` | `#29414B` | `#B3764E` | `#E63424` |
| `tundra/autumn-extended` | Overworld, `tundra_autumn_extended_scarlet` | `#A7BDD4` | `#E6D4C5` | `#658A96` | `#2A434B` | `#B57D50` | `#F84020` |
| `tundra/autumn-extended` | Overworld, `tundra_autumn_extended_vermilion` | `#A7BDD4` | `#E6D4C5` | `#658A96` | `#2A434B` | `#B78551` | `#FF5220` |
| `tundra/autumn-extended` | Overworld, `tundra_autumn_extended_orange` | `#A7BDD4` | `#E6D4C5` | `#658A96` | `#2A434B` | `#BB9454` | `#FF7424` |
| `tundra/autumn-extended` | Overworld, `tundra_autumn_extended_yellow` | `#A6C3D4` | `#E3DAC3` | `#678E97` | `#2B454B` | `#BF9161` | `#FFA62A` |
| `tundra/amber-poplar-forest` | Overworld | `#83ADF0` | `#BCC9C4` | `#668B94` | `#294650` | `#A18F43` | `#D17C29` |
| `tundra/autumn` | Underworld | `#141D20` | `#244E56` | `#5E8890` | `#263A41` | `#5C6D72` | `#65767A` |
| `tundra/redwood-extended-cliffs` | Underworld | `#141D20` | `#234E4A` | `#649099` | `#243A41` | `#6F8288` | `#6F8789` |
| `tundra/autumn-extended` | Underworld | `#121B1F` | `#274E5A` | `#629399` | `#253C45` | `#617378` | `#64767C` |
| `tundra/amber-poplar-forest` | Underworld | `#141D20` | `#1F4B4C` | `#5E8890` | `#263A41` | `#5C6D72` | `#65767A` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/autumn` | Trees | `procedural/trees/tundra/`: `golden-larch`, `young-larch`, `rowan`, `broken-larch` |
|  | Undergrowth | `procedural/undergrowth/tundra/burning-bush`, `procedural/undergrowth/tundra/autumn-bramble`, `procedural/undergrowth/tundra/jagged-stump`; `procedural/undergrowth/temperate/pumpkin-patch` |
|  | Rocks | `procedural/rocks/taiga/erratic`, `procedural/rocks/taiga/river-stones` |
| `tundra/redwood-extended-cliffs` | Trees | `procedural/trees/tundra/coast-redwood`, `procedural/trees/tundra/young-redwood`, `procedural/trees/tundra/redwood-ring` |
|  | Undergrowth, Overworld | `procedural/undergrowth/tundra/bracken`, `procedural/undergrowth/tundra/spruce-thicket`, `procedural/undergrowth/tundra/jagged-stump` |
|  | Undergrowth, Underworld | `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/spruce-thicket`, `procedural/undergrowth/tundra/jagged-stump` |
|  | Rocks | `procedural/rocks/taiga/split-boulder` |
| `tundra/autumn-extended` | Trees | `procedural/trees/tundra/`: `golden-larch`, `young-larch`, `rowan`, `broken-larch` |
|  | Undergrowth | `procedural/undergrowth/tundra/burning-bush`, `procedural/undergrowth/tundra/windthrown-spruce`, `procedural/undergrowth/tundra/root-arches` |
|  | Rocks | `procedural/rocks/taiga/outcrop`, `procedural/rocks/taiga/boulder-nest` |
| `tundra/amber-poplar-forest` | Trees | `procedural/trees/tundra/`: `young-amber-poplar`, `amber-poplar`, `leaning-amber-poplar`, `forked-amber-poplar` |
|  | Rocks | `procedural/rocks/taiga/river-stones`, `procedural/rocks/taiga/boulder-nest` |
|  | Ground | `procedural/ground/forest-floor` |
|  | Saved models, Overworld | `trees/poplar/`: `young-orange`, `mature-orange`, `leaning-orange`, `forked-orange`, `broken-orange`, `young-yellow`, `mature-yellow`, `leaning-yellow`, `forked-yellow`, `broken-yellow`, `fallen-1`, `fallen-2`, `stump-1`, `stump-2` |
|  | Saved models, Underworld | `underworld/soul/trees/poplar/`: `young-orange`, `mature-orange`, `leaning-orange`, `forked-orange`, `broken-orange`, `young-yellow`, `mature-yellow`, `leaning-yellow`, `forked-yellow`, `broken-yellow`, `fallen-1`, `fallen-2`, `stump-1`, `stump-2` |

## Children

### Tundra Redwood Cliffs (`tundra/redwood-extended-cliffs`)

This child-only biome is selected from `tundra/autumn`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `8` slots (12.50%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Redwood Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-redwood-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-redwood-extended-cliffs.webp) | [![Tundra Redwood Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-redwood-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-redwood-extended-cliffs.webp) |

**Shared terrain:** `faults` (27..170); combined authored contribution `27..170` blocks relative to fluid height. `faults` makes level blocks shifted up and down along long straight breaks.

- **Overworld:** `minecraft:taiga` identity; surface 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`, `minecraft:podzol`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:fern`, `minecraft:large_fern`, `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:sweet_berry_bush`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`; 2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:soul_fire`.

### Tundra Autumn (`tundra/autumn-extended`)

This child-only biome is selected from `tundra/autumn`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `3` of `8` slots (37.50%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Autumn in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-autumn-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-autumn-extended.webp) | [![Tundra Autumn in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-autumn-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-autumn-extended.webp) |

**Shared terrain:** `upland` (29..57); combined authored contribution `29..57` blocks relative to fluid height. `upland` makes broad level shelves with small bumps.

- **Overworld:** `minecraft:taiga` identity; surface 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`, `minecraft:podzol`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:leaf_litter`, `minecraft:red_shrub`, `minecraft:sweet_berry_bush`, `minecraft:short_grass`, `minecraft:large_fern`, `minecraft:cornflower`, `minecraft:lily_of_the_valley`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`; 2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:soul_fire`.

### Amber Poplar Forest

`tundra/amber-poplar-forest` is a child biome of `tundra/autumn`; no region lists it. Its Underworld name is **Sable Hyphae Forest**. Its rarity is `3`.
In that immediate child choice it contributes `1` of `8` slots (12.50%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Amber Poplar Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-amber-poplar-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-amber-poplar-forest.webp) | [![Sable Hyphae Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-amber-poplar-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-amber-poplar-forest.webp) |

**Shared terrain:** `woodland` (19..41), `old-hills` (0..80); combined authored contribution `19..121` blocks relative to fluid height.

- **Overworld:** `minecraft:taiga` identity; surface 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:leaf_litter`, `minecraft:red_shrub`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:lily_of_the_valley`, `minecraft:white_tulip`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`, `minecraft:soul_sand`, `minecraft:warped_nylium`; 2-4 blocks: `minecraft:soul_soil`, `minecraft:netherrack`; 6-18 blocks: `minecraft:basalt`, `minecraft:blackstone`; ground cover `minecraft:crimson_roots`, `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:soul_fire`.

Saved poplars from `trees/poplar/` make up most of the forest: young, mature, leaning, forked and broken trees, fallen trunks and stumps. Four procedural trees add young, mature, leaning and forked poplars between them.

```none
/iris find biome tundra/amber-poplar-forest
```

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/autumn
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
