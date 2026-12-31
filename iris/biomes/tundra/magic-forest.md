---
title: "Biome Atlas — Tundra Magic Forest"
description: "Iris biome atlas entry for tundra/magic-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`tundra/magic-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Tundra Magic Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-magic-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-magic-forest.webp) | [![Tundra Magic Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-magic-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-magic-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `tundra` (Tundra) | 1 | 7 | 0.1429 | 0.87% |
| Underworld | `tundra` (Tundra) | 1 | 7 | 0.1429 | 0.87% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`moor` makes wide soft domes on level shelves. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `moor` (17..53); combined authored contribution `17..53` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `tundra/magic-forest` | Hills | 18 | 144 / 44 | None | 1 / 1.6 | `SIMPLEX` / None |
| `tundra/magic-forest-extended` | Forest | 26 | 144 / 48 | None | 0.2 / 1 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_hills`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `tundra_magic_forest`; underground scatter `minecraft:old_growth_pine_taiga`, `minecraft:windswept_hills`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:firefly_bush`, `minecraft:blue_orchid`, `minecraft:cornflower`, `minecraft:poppy`, `minecraft:pink_tulip`, `minecraft:red_tulip`, `minecraft:fern`, `minecraft:sweet_berry_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_tundra_magic_forest_87f352cf`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:basalt`, `minecraft:soul_sand`; 3-5 blocks at slope >= 5.3: `minecraft:soul_soil`, `minecraft:soul_sand`; 1 block: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:warped_roots`, `minecraft:twisting_vines`, `minecraft:soul_fire`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tundra/magic-forest` | Overworld | `#6E82DE` | `#7C7DBC` | `#5038E4` | `#1C1A62` | `#4C86CF` | `#2F9FE6` |
| `tundra/magic-forest-extended` | Overworld | `#8584DC` | `#938CC6` | `#6A48E6` | `#2A1E6A` | `#5494D6` | `#3AB6E2` |
| `tundra/magic-forest` | Underworld | `#0F1A24` | `#11485C` | `#3E8C98` | `#16333E` | `#4E8490` | `#3F8C96` |
| `tundra/magic-forest-extended` | Underworld | `#0F1824` | `#1A4470` | `#4A84A4` | `#1C3448` | `#567E98` | `#4C8AA8` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tundra/magic-forest` | Trees | `procedural/trees/magic/elder-tree`, `procedural/trees/magic/rope-tree`, `procedural/trees/magic/serpent-tree`, `procedural/trees/magic/rose-tree`, `procedural/trees/magic/young-rope-tree` |
|  | Undergrowth | `procedural/undergrowth/magic/bowed-bush`, `procedural/undergrowth/magic/fallen-rope-tree` |
|  | Fungi | `procedural/fungi/surface/fairy-ring` |
|  | Rocks | `procedural/rocks/megalith/magic-obelisk`, `procedural/rocks/megalith/menhir` |
|  | Ruins | `procedural/ruins/ruined-arch`; `procedural/sites/circle/trilithon` |
|  | Ground | `procedural/ground/gravel-patch` |
|  | Crystals | `procedural/crystals/surface/amethyst-cluster` |
| `tundra/magic-forest-extended` | Trees | `procedural/trees/magic/elder-tree`, `procedural/trees/magic/parted-tree`, `procedural/trees/magic/serpent-tree`, `procedural/trees/magic/young-rope-tree` |
|  | Undergrowth | `procedural/undergrowth/magic/bowed-bush` |
|  | Rocks | `procedural/rocks/megalith/magic-obelisk`, `procedural/rocks/megalith/menhir`; `procedural/rocks/magic/leaning-shards` |
|  | Ruins | `procedural/ruins/ruined-arch`; `procedural/sites/circle/trilithon` |
|  | Ground | `procedural/ground/scree` |
|  | Crystals | `procedural/crystals/surface/amethyst-cluster` |

## Children

### Tundra Magic Forest (`tundra/magic-forest-extended`)

This child-only biome is selected from `tundra/magic-forest`, not from a region list. Its rarity is `7`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Tundra Magic Forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tundra-magic-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tundra-magic-forest-extended.webp) | [![Tundra Magic Forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tundra-magic-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tundra-magic-forest-extended.webp) |

**Shared terrain:** `faults` (27..190); combined authored contribution `27..190` blocks relative to fluid height. `faults` makes level blocks shifted up and down along long straight breaks.

- **Overworld:** `minecraft:windswept_hills` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`; 3-5 blocks at slope >= 5.3: `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_grass`, `minecraft:allium`, `minecraft:cornflower`, `minecraft:poppy`, `minecraft:orange_tulip`, `minecraft:large_fern`, `minecraft:firefly_bush`, `minecraft:fern`.
- **Underworld:** `minecraft:soul_sand_valley` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:basalt`, `minecraft:soul_sand`; 3-5 blocks at slope >= 5.3: `minecraft:soul_soil`, `minecraft:soul_sand`; 1 block: `minecraft:soul_soil`; 6-18 blocks: `minecraft:basalt`; ground cover `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:soul_fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome tundra/magic-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
