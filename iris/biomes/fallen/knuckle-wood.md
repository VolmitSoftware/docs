---
title: "Biome Atlas: Knuckle Wood"
description: "Iris biome atlas entry for fallen/knuckle-wood in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

`fallen/knuckle-wood` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

An old, closed forest of oak and beech. The hands in it are of dark wood, and some of their fingers have grown on as branches. They burn like every tree.

![A dark wooden arm above a forest, its hand hanging down between the crowns](https://media.volmitsoftware.com/iris-assets/structures/fallen/limp-hand.webp)

| Overworld | Underworld |
|---|---|
| [![Knuckle Wood in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-knuckle-wood.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-knuckle-wood.webp) | [![Knuckle Wood in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-knuckle-wood.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-knuckle-wood.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (6..38); combined authored contribution `6..38` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `1.6`, `pondDensity` `2`, `wetness.min` `0.5`.

Streams run between the trees, and ponds collect in the hollows. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_knuckle_wood`.
- **Surface:** 1 block: `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:podzol`, `minecraft:rooted_dirt`; 2-4 blocks: `minecraft:dirt`, `minecraft:rooted_dirt`; 6-16 blocks: `minecraft:tuff`, `minecraft:stone`. Wall palette: `minecraft:tuff`, `minecraft:stone`, `minecraft:andesite`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:brown_mushroom`, `minecraft:lily_of_the_valley`, `minecraft:azure_bluet`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

Minecraft 1.21.1 has no pale garden. The biome uses `minecraft:dark_forest` there.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_fallen_knuckle_wood`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-16 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:nether_sprouts`, `minecraft:warped_fungus`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#92A299` | `#A6B0A1` | `#5A7B6E` | `#2C443C` | `#6B7E47` | `#5D723B` |
| Underworld | `#0A1516` | `#16302F` | `#B5501C` | `#4E1C10` | `#1F6F6A` | `#2A7C76` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Kind | Objects |
|---|---|
| Trees, Overworld | `procedural/trees/temperate/`: `forest-oak`, `old-oak`, `grey-beech`, `young-beech`; `procedural/trees/swamp/wayward-oak`, `procedural/trees/swamp/young-curtain-willow`; `procedural/trees/mountain/young-hemlock`; `procedural/fallen/trees/combed-oak`, `procedural/fallen/trees/crooked-sapling` |
| Trees, Underworld | `procedural/trees/swamp/wayward-oak`, `procedural/trees/swamp/young-wayward-oak`, `procedural/trees/swamp/young-curtain-willow`; `procedural/trees/temperate/young-clump-birch` |
| Undergrowth, Overworld | `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/root-arches`; `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log`, `procedural/undergrowth/temperate/windthrown-oak` |
| Undergrowth, Underworld | `procedural/undergrowth/swamp/sallow`, `procedural/undergrowth/swamp/bog-log`; `procedural/undergrowth/tundra/sword-fern`, `procedural/undergrowth/tundra/root-arches` |
| Hands and bones | `procedural/fallen/wood/lone-finger`, `procedural/fallen/wood/knuckles`; `procedural/fallen/bones/lone-rib`, `procedural/fallen/bones/finger-bones` |

## Great hands

These [great hands](/iris/46-overworld-structures#great-hands) stand in this biome. The region can also place `generated/fallen/two-hands` here, two arms that reach for each other.

| Structure | What it is |
|---|---|
| `generated/fallen/reaching-hand` | A wooden arm that leans and reaches out |
| `generated/fallen/limp-hand` | A wooden arm whose hand hangs down |
| `generated/fallen/broken-hand` | An arm of dark wood that lies on the ground, with a finger beside it |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/knuckle-wood
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
