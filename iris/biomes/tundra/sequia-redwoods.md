---
title: "Biome Atlas — Tundra Sequoia Redwoods"
description: "Iris biome atlas entry for tundra/sequia-redwoods in Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/sequia-redwoods` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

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
| `tundra/sequia-redwoods` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/sequia-redwoods-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:taiga`; native-structure derivative `minecraft:windswept_hills`; custom identities `tundra_sequia_redwoods`.
- **Surface:** 1 block: `minecraft:podzol`, `minecraft:coarse_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:coarse_dirt`.
- **Ground cover:** `minecraft:leaf_litter`, `minecraft:fern`, `minecraft:wildflowers`, `minecraft:short_dry_grass`, `minecraft:spruce_button`, `minecraft:red_tulip`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_sequia_redwoods_f7d32b0b`.
- **Surface:** 1 block: `minecraft:soul_soil`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:soul_soil`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:polished_blackstone_button`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/sequia-redwoods` | Overworld | `#CEBB9E` | `#EEDCB9` | `#538580` | `#1E413E` | `#999F53` | `#778941` |
| `tundra/sequia-redwoods-extended` | Overworld | `#C6BA9A` | `#E5DBB8` | `#5E8A82` | `#25443F` | `#A8A159` | `#868C45` |
| `tundra/sequia-redwoods` | Underworld | `#11191D` | `#2C5449` | `#639497` | `#293F45` | `#5C6D73` | `#6B7F84` |
| `tundra/sequia-redwoods-extended` | Underworld | `#0F161A` | `#2C5145` | `#64909C` | `#233A3E` | `#71868A` | `#71858A` |

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Recipes |
|---|---|---|
| `tundra/sequia-redwoods` | Trees | `procedural/trees/tundra/giant-sequoia`, `procedural/trees/tundra/young-sequoia`, `procedural/trees/tundra/broken-sequoia` |
|  | Undergrowth | `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/hollow-redwood` |
|  | Rocks | `procedural/rocks/taiga/erratic` |
|  | Ground | `procedural/ground/gravel-patch` |
|  | Remains | `procedural/remains/supply-cache` |
| `tundra/sequia-redwoods-extended` | Trees | `procedural/trees/tundra/giant-sequoia`, `procedural/trees/tundra/young-sequoia`, `procedural/trees/tundra/broken-sequoia` |
|  | Undergrowth | `procedural/undergrowth/tundra/jagged-stump`, `procedural/undergrowth/tundra/windthrown-spruce` |
|  | Rocks | `procedural/rocks/taiga/split-boulder` |
|  | Ground | `procedural/ground/gravel-patch` |
|  | Remains | `procedural/remains/woodland-lean-to` |

## Children

### Tundra Sequoia Redwoods (`tundra/sequia-redwoods-extended`)

This child-only biome is selected from `tundra/sequia-redwoods`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

**Shared terrain:** `faults` (27..170); combined authored contribution `27..170` blocks relative to fluid height. `faults` makes level blocks shifted up and down along long straight breaks.

- **Overworld:** `minecraft:taiga` identity; surface 1 block: `minecraft:podzol`, `minecraft:coarse_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:leaf_litter`, `minecraft:short_dry_grass`, `minecraft:dead_bush`, `minecraft:spruce_button`, `minecraft:fern`, `minecraft:orange_tulip`, `minecraft:poppy`, `minecraft:stone_button`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 1 block: `minecraft:soul_soil`; 2-4 blocks: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:polished_blackstone_button`, `minecraft:nether_sprouts`, `minecraft:crimson_fungus`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/sequia-redwoods
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
