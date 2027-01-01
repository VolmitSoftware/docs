---
title: "Biome Atlas: Finger Karst"
description: "Iris biome atlas entry for fallen/finger-karst in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

`fallen/finger-karst` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Steep green towers stand over wet valleys with many streams. Some of the towers are fingers and have joints. Oaks, lindens and curtain willows grow in the valleys, and figs hold on to the ledges.

![Mossy towers of stone above streams and forest, some of them fingers](https://media.volmitsoftware.com/iris-assets/structures/fallen/finger-towers.webp)

![A cupped hand of mossy stone with water that runs over its edge](https://media.volmitsoftware.com/iris-assets/structures/fallen/overflowing-hand.webp)

| Overworld | Underworld |
|---|---|
| [![Finger Karst in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-finger-karst.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-finger-karst.webp) | [![Finger Karst in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-finger-karst.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-finger-karst.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 1 | 1 | 20.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. `fallen-karst` adds groups of steep towers with level ground between them. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (3..16), `fallen-karst` (0..104); combined authored contribution `3..120` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `5`, `ponds` `BLOCK`, `climateZones` `false`.

Heavy rain feeds many streams in every climate zone. Seeded ponds are off. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `fallen/finger-karst` | Fallen | 20 | 120 / 40 | 3 / 2.5 / 380 | 0.9 / 1.5 | `SIMPLEX` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:pale_garden`; native-structure derivative `minecraft:pale_garden`; custom identities `fallen_finger_karst`.
- **Surface:** 1 block at slope <= 4: `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:podzol`; 1-3 blocks at slope <= 4: `minecraft:dirt`, `minecraft:rooted_dirt`; 8-20 blocks: `minecraft:stone`, `minecraft:tuff`, `minecraft:andesite`, `minecraft:mossy_cobblestone`. Wall palette: `minecraft:stone`, `minecraft:tuff`, `minecraft:andesite`, `minecraft:mossy_cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:moss_carpet`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:lily_of_the_valley`, `minecraft:blue_orchid`.
- **Added spawns:** `minecraft:zombie`, `minecraft:skeleton`, `minecraft:spider`, `minecraft:witch`, on top of the spawn table of the derivative.

Minecraft 1.21.1 has no pale garden. The biome uses `minecraft:dark_forest` there.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:crimson_forest`; native-structure derivative `minecraft:crimson_forest`; custom identities `underworld_fallen_finger_karst`.
- **Surface:** 1 block at slope <= 4: `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:soul_soil`; 1-3 blocks at slope <= 4: `minecraft:netherrack`; 8-20 blocks: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:tuff`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:warped_roots`.
- **Entity spawners:** `nether/surface/crimson-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A7C1C6` | `#C9D8D2` | `#4F9C98` | `#245552` | `#62904F` | `#4F8349` |
| Underworld | `#1E0D08` | `#3E1A10` | `#D8641C` | `#6A220C` | `#7C2A34` | `#8C3038` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Kind | Objects |
|---|---|
| Trees, Overworld | `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/honey-linden`, `procedural/trees/temperate/young-beech`; `procedural/fallen/trees/ledge-fig`; `procedural/trees/swamp/curtain-willow`, `procedural/trees/swamp/young-curtain-willow` |
| Trees, Underworld | `procedural/trees/temperate/forest-oak`, `procedural/trees/temperate/honey-linden`; `procedural/fallen/trees/ledge-fig` |
| Undergrowth, Overworld | `procedural/undergrowth/tropical/tree-fern`; `procedural/undergrowth/tundra/sword-fern`; `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log` |
| Undergrowth, Underworld | `procedural/undergrowth/tropical/tree-fern`; `procedural/undergrowth/temperate/bramble-thicket`, `procedural/undergrowth/temperate/mossy-log` |
| Hands and bones | `procedural/fallen/karst/lone-finger`; `procedural/fallen/bones/lone-rib`, `procedural/fallen/bones/finger-bones` |

## Great hands

These [great hands](/iris/46-overworld-structures#great-hands) stand in this biome. The region can also place `generated/fallen/two-hands` here, two arms that reach for each other.

| Structure | What it is |
|---|---|
| `generated/fallen/overflowing-hand` | A cupped palm with a pool, and a thin fall over its edge |
| `generated/fallen/finger-towers` | Only the fingers, as five karst towers |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/finger-karst
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
