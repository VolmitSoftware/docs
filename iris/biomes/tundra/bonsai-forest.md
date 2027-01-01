---
title: "Biome Atlas — Tundra Bonsai Forest"
description: "Iris biome atlas entry for tundra/bonsai-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/bonsai-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Bonsai Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-bonsai-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-bonsai-forest.webp) | [![Tundra Bonsai Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-bonsai-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-bonsai-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`steppe` makes level shelves with low, stretched hills. `drumlins` adds low, stretched hills that all point the same way. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `steppe` (20..42), `drumlins` (0..64); combined authored contribution `20..106` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/bonsai-forest` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/bonsai-extended` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/redwood-extended-cliffs` | Cliff | 40 | 152 / 52 | 4 / 2.25 / 336 | 0.2 / 1 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:taiga`; native-structure derivative `minecraft:flower_forest`; custom identities `tundra_bonsai_forest`.
- **Surface:** 1 block: `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:coarse_dirt`.
- **Ground cover:** `minecraft:moss_carpet`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:pink_petals`, `minecraft:fern`, `minecraft:stone_button`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_bonsai_forest_8901a8a5`.
- **Surface:** 1 block: `minecraft:soul_soil`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:soul_soil`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:warped_roots`, `minecraft:polished_blackstone_button`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/bonsai-forest` | Overworld | `#D7B4B2` | `#EFD4CB` | `#588B8A` | `#204443` | `#C48647` | `#6E8B4C` |
| `tundra/bonsai-extended` | Overworld | `#D2B3A8` | `#EAD2C3` | `#63908C` | `#284744` | `#C19151` | `#7D8F50` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_red` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#E43420` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_scarlet` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#F84620` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_vermilion` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FF6022` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_orange` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FF8624` |
| `tundra/redwood-extended-cliffs` | Overworld, `tundra_redwood_extended_cliffs_gold` | `#92B4C6` | `#B8CDD4` | `#507E7F` | `#1D3D3E` | `#C4944A` | `#FFAA2A` |
| `tundra/bonsai-forest` | Underworld | `#10161B` | `#29534D` | `#639F9F` | `#23383F` | `#6A7D7F` | `#748D8F` |
| `tundra/bonsai-extended` | Underworld | `#0F161A` | `#2A5249` | `#619394` | `#223B3F` | `#66787B` | `#7C9096` |
| `tundra/redwood-extended-cliffs` | Underworld | `#141D20` | `#234E4A` | `#649099` | `#243A41` | `#6F8288` | `#6F8789` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/bonsai-forest` | Trees | `procedural/trees/tundra/cloud-pine`, `procedural/trees/tundra/cascade-pine`, `procedural/trees/tundra/rock-pine` |
|  | Rocks | `procedural/rocks/highland/slate-shelves`; `procedural/rocks/taiga/river-stones` |
|  | Ground | `procedural/ground/moss-bed` |
| `tundra/bonsai-extended` | Trees | `procedural/trees/tundra/cloud-pine`, `procedural/trees/tundra/cascade-pine`, `procedural/trees/tundra/rock-pine` |
|  | Undergrowth | `procedural/undergrowth/tundra/sword-fern` |
|  | Rocks | `procedural/rocks/highland/slate-fins`; `procedural/rocks/taiga/boulder-nest` |
|  | Ground | `procedural/ground/moss-bed` |
| `tundra/redwood-extended-cliffs` | Trees | `procedural/trees/tundra/coast-redwood`, `procedural/trees/tundra/young-redwood`, `procedural/trees/tundra/redwood-ring` |
|  | Undergrowth, Overworld | `procedural/undergrowth/tundra/bracken`, `procedural/undergrowth/tundra/spruce-thicket`, `procedural/undergrowth/tundra/jagged-stump` |
|  | Undergrowth, Underworld | `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/spruce-thicket`, `procedural/undergrowth/tundra/jagged-stump` |
|  | Rocks | `procedural/rocks/taiga/split-boulder` |

## Children

Children that are also direct land roots have their own atlas pages: [`tundra/sequia-redwoods`](/iris/biomes/tundra/sequia-redwoods).

### Tundra Bonsai Forest (`tundra/bonsai-extended`)

This child-only biome is selected from `tundra/bonsai-forest`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `3` of `10` slots (30.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Bonsai Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-bonsai-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-bonsai-extended.webp) | [![Tundra Bonsai Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-bonsai-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-bonsai-extended.webp) |

**Shared terrain:** `steppe` (20..42); combined authored contribution `20..42` blocks relative to fluid height.

- **Overworld:** `minecraft:taiga` identity; surface 1 block: `minecraft:podzol`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:moss_carpet`, `minecraft:azalea`, `minecraft:stone_button`, `minecraft:short_dry_grass`, `minecraft:bush`, `minecraft:pink_petals`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:polished_blackstone_button`, `minecraft:warped_fungus`, `minecraft:warped_roots`, `minecraft:soul_fire`.

Direct-root children continue on their own pages: [`tundra/sequia-redwoods`](/iris/biomes/tundra/sequia-redwoods).

### Tundra Redwood Cliffs (`tundra/redwood-extended-cliffs`)

This child-only biome is selected from `tundra/bonsai-extended`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `1` of `7` slots (14.29%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Redwood Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-redwood-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-redwood-extended-cliffs.webp) | [![Tundra Redwood Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-redwood-extended-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-redwood-extended-cliffs.webp) |

**Shared terrain:** `faults` (27..170); combined authored contribution `27..170` blocks relative to fluid height. `faults` makes level blocks shifted up and down along long straight breaks.

- **Overworld:** `minecraft:taiga` identity; surface 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`, `minecraft:podzol`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:fern`, `minecraft:large_fern`, `minecraft:short_grass`, `minecraft:leaf_litter`, `minecraft:sweet_berry_bush`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`; 2 blocks: `minecraft:soul_soil`; 1 block: `minecraft:soul_soil`, `minecraft:basalt`; ground cover `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/bonsai-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
