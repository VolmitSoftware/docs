---
title: "Biome Atlas: Drowning Mire"
description: "Iris biome atlas entry for fallen/drowning-mire in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

`fallen/drowning-mire` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Flat water, mud and reeds, with alders and curtain willows on the low banks. Fingertips stick out of the mud, and rib cages stand in the shallows. In a few places a whole hand has not gone under.

![Tall grey ribs with moss and vines among the trees, with water behind them](https://media.volmitsoftware.com/iris-assets/structures/fallen/rib-cage-far.webp)

| Overworld | Underworld |
|---|---|
| [![Drowning Mire in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-drowning-mire.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/fallen-drowning-mire.webp) | [![Drowning Mire in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-drowning-mire.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/fallen-drowning-mire.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `fallen-lands` (The Fallen Lands) | 1 | 2 | 0.5 | 10.00% |
| Underworld | `fallen-lands` (The Fallen Lands) | 1 | 2 | 0.5 | 10.00% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`marsh` makes level ground with shallow channels that split and join again. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `marsh` (-5..6); combined authored contribution `-5..6` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## Water

**Water policy:** `rainfall` `2`, `pondDensity` `5`, `climateZones` `false`.

The mire has the densest ponds of the region and keeps them in every climate zone. The setting is explained in [36b - Hydrology Policy](/iris/36b-river-policy).

## 3D terrain

This biome has no `terrain3D` settings. The height generator alone shapes its ground, so slopes have no shelves or undercuts.
Each pack retains its own materials, decoration, objects, and ores.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:swamp`; native-structure derivative `minecraft:swamp`; custom identities `fallen_drowning_mire`.
- **Surface:** 1 block: `minecraft:mud`, `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:rooted_dirt`; 2-4 blocks: `minecraft:mud`, `minecraft:rooted_dirt`, `minecraft:clay`; 5-12 blocks: `minecraft:tuff`, `minecraft:stone`. Wall palette: `minecraft:tuff`, `minecraft:stone`, `minecraft:mossy_cobblestone`, `minecraft:mud`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:fern`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:bush`, `minecraft:moss_carpet`, `minecraft:blue_orchid`, `minecraft:firefly_bush`, `minecraft:brown_mushroom`, `minecraft:seagrass`, `minecraft:lily_pad`.
- **Added spawns:** `minecraft:drowned`, `minecraft:bogged`, `minecraft:slime`, on top of the spawn table of the derivative.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_fallen_drowning_mire`.
- **Surface:** 1 block: `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:blackstone`; 2-4 blocks: `minecraft:soul_soil`; 5-12 blocks: `minecraft:soul_soil`, `minecraft:basalt`, `minecraft:blackstone`. Wall palette: `minecraft:soul_soil`, `minecraft:basalt`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:nether_sprouts`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#9BA5A2` | `#AFB4A7` | `#5F7056` | `#2F3D2E` | `#7E8659` | `#6D784B` |
| Underworld | `#160F0B` | `#33261E` | `#B0541C` | `#4C1E0E` | `#6B5240` | `#745A46` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks, except where a row names the pack.

| Kind | Objects |
|---|---|
| Trees, Overworld | `procedural/trees/swamp/`: `shore-alder`, `curtain-willow`, `young-curtain-willow`, `young-wayward-oak` |
| Trees, Underworld | `procedural/trees/swamp/shore-alder` |
| Undergrowth, Overworld | `procedural/undergrowth/swamp/`: `reed-bed`, `sallow`, `rotten-stump`, `bog-log`; `procedural/undergrowth/temperate/bramble-thicket` |
| Undergrowth, Underworld | `procedural/undergrowth/swamp/reed-bed`; `procedural/undergrowth/temperate/bramble-thicket` |
| Hands and bones | `procedural/fallen/shore/fingertips`; `procedural/fallen/bones/`: `rib-hall`, `rib-gate`, `spine-ridge`, `lone-rib`, `finger-bones` |

## Great hands

These [great hands](/iris/46-overworld-structures#great-hands) stand in this biome. The region can also place `generated/fallen/two-hands` here, two arms that reach for each other.

| Structure | What it is |
|---|---|
| `generated/fallen/sinking-hand` | A hand that stands in the water up to the wrist |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome fallen/drowning-mire
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
