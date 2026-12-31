---
title: "Fallen Lands Biomes"
description: "Navigation for the built-in biomes of The Fallen Lands across Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biomes, overworld, underworld, fallen"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

Green, quiet land in which a few colossal hands stand, selected by the region The Fallen Lands.

![Two arms of mossy stone that reach for each other above a forest, their fingertips almost touching](https://media.volmitsoftware.com/iris-assets/structures/fallen/two-hands-near.webp)

## The region

The hands are so old that they look like rock or dead wood. Moss and grass cover what faces up, roots run from the wrist into the ground, and pines and figs grow on the knuckles and in the palm. From far away a hand passes for a mountain or a tree. The next one is 280 to 500 blocks away.

Between them lie traces: a single finger, half a fist, and the bones of something as large as the hands. Rib cages are wide enough to walk through.

| Biome | Share of the land | What it is |
|---|---:|---|
| [Clutching Ridges](/iris/biomes/fallen/clutching-ridge) | 20% | Bare grey crests above dark hemlocks. Hands grow out of the ridge or hold on to it |
| [Finger Karst](/iris/biomes/fallen/finger-karst) | 20% | Steep green towers over wet valleys with many streams. Some of the towers have joints |
| [Unmet Hills](/iris/biomes/fallen/unmet-hills) | 20% | Wide grassland with single oaks, in which a hand shows from far away |
| [Knuckle Wood](/iris/biomes/fallen/knuckle-wood) | 20% | An old, closed forest with hands of dark wood |
| [Rib Glades](/iris/biomes/fallen/rib-glades) | 10% | Soft meadows between groves, with rib cages, spines and a pelvis |
| [Drowning Mire](/iris/biomes/fallen/drowning-mire) | 10% | Flat water, mud and reeds, and a hand that has not gone under |

The shore is a [beach of fingertips](/iris/biomes/shorelines#fallen-shore). Rib cages and single bones stand on the bottom of the [Sea of Sunken Hands](/iris/biomes/fallen/sea/sunken-hands) and of the [deep sea](/iris/biomes/fallen/sea/sunken-hands-deep), and here and there a hand reaches out of the water.

Below the ground, hands hang from the ceiling and rise from the floor of the [Reaching Dark](/iris/biomes/fallen/carving/reaching-dark). The [Ossuary](/iris/biomes/fallen/carving/ossuary) holds smaller bones. Its Underworld version has a few candles, which are not lit. Neither cave has lamps.

Graveyards, ruins, crypts and other [generated structures](/iris/46-overworld-structures) stand in the region as well.

## Great hands

Every great hand is a generated structure under `generated/fallen/`. Travel to one with its key:

```none
/iris goto structure generated/fallen/great-hand
```

[Built-In Pack Structures](/iris/46-overworld-structures#great-hands) lists all 14 with their size, their biomes and the distances between them.

Hands of stone do not burn. The wooden hands of the Knuckle Wood do, like every tree.

## Single pieces

The single fingers, the bones and everything in the caves are [procedural objects](/iris/17-procedural-objects) under `procedural/fallen/` that the biomes place. The chance counts per chunk for the whole group that a biome places together, before the distance to the next piece is checked.

| Objects | What they are | Where | Chance |
|---|---|---|---|
| `ridge/lone-finger`, `karst/lone-finger`, `wood/lone-finger` | A finger that broke off, upright or leaning, about 15 to 30 blocks high | Clutching Ridges, Finger Karst, Unmet Hills, Knuckle Wood | 0.7 to 1.4%, 64 to 96 blocks apart |
| `ridge/knuckles`, `wood/knuckles` | A fist, sunk in to the knuckles | Clutching Ridges, Unmet Hills, Knuckle Wood | In the same group as the finger |
| `shore/fingertips` | A row of fingertips that come out of the ground | Shore, Drowning Mire | 3% and 2% |
| `bones/rib-hall`, `bones/rib-gate` | A rib cage about 70 to 90 blocks long, or two or three pairs of ribs as a gate | Rib Glades, Unmet Hills, Drowning Mire | 14%, 4% and 5%, 112 blocks apart |
| `bones/spine-ridge`, `bones/spine-bridge` | Vertebrae in a row, half in the ground or as an arch | The same, `spine-bridge` only in the Rib Glades | In the same group |
| `bones/pelvis` | A pelvis with trees in it | Rib Glades | In the same group |
| `bones/shoulder-blade`, `bones/long-bone`, `bones/lone-rib`, `bones/finger-bones` | One single bone | Every land biome and the shore | 10% in the Rib Glades, 0.8 to 3% elsewhere |
| `sea/` | Rib cages, spines, a pelvis and single bones | Both seas | 1.4 to 3.5%, 48 to 80 blocks apart |
| `dark/hand-roots`, `dark/groping-hand` | Roots and hands that hang from the ceiling | Reaching Dark, the roots also in the Ossuary | 34% and 12%, in the Ossuary 7% |
| `dark/rising-hand` | A hand that rises from the floor | Reaching Dark | 22% |
| `ossuary/` | The bones at about a third of their size | Ossuary, two of them in the Reaching Dark | 8 to 16% |

The trees of the region are `trees/combed-oak`, `trees/crooked-sapling`, `trees/knuckle-pine`, `trees/ledge-pine`, `trees/ledge-fig` and `trees/ledge-bush`. The last four also grow on the hands.

## In Underworld

The same hands are of blackstone, basalt, deepslate and hyphae there, and the pool in the palm of the overflowing hand is lava. The biomes have fewer trees than in Overworld:

| Biome | Ground | Trees |
|---|---|---|
| Clutching Ridges | Soul soil, tuff and basalt | A few crimson pines |
| Finger Karst | Crimson nylium on blackstone and basalt | Crimson, dense |
| Unmet Hills | Crimson nylium | Single crimson trees |
| Knuckle Wood | Warped nylium | A warped forest. The hands are of dark crimson hyphae, so they look like dead trees in it |
| Rib Glades | Soul soil, tuff and basalt | Small groves of warped trees |
| Drowning Mire | Soul sand and soul soil | Crimson trees at the lava |

## Water

**Water policy:** `rainfall` `2`, `pondDensity` `2.5`, `shoreBiomeWidth` `3`, `wetness.min` `0.5`.

A biome with its own policy replaces these values. The water of the region also places its shore biome along rivers, ponds and lakes. See [36b - Hydrology Policy](/iris/36b-river-policy).

## Ecology

Overworld uses the pale garden derivative for the dry land and the swamp derivative for the Drowning Mire. The land biomes add monsters to the spawn tables of these derivatives: zombies, skeletons, spiders and witches on dry land, strays on the Clutching Ridges, and drowned, bogged and slimes in the mire. The page of a biome lists them under **Added spawns**. White ash drifts over the ridges, the hills and the glades, and a low rumble plays now and then in every biome.

Underworld spawns Nether mobs through the spawners listed on each page.

## Direct roots

| Page | Load key | Role | Region membership |
|---|---|---|---|
| [Ossuary](/iris/biomes/fallen/carving/ossuary) | `fallen/carving/ossuary` | Cave | The Fallen Lands |
| [Reaching Dark](/iris/biomes/fallen/carving/reaching-dark) | `fallen/carving/reaching-dark` | Cave | The Fallen Lands |
| [Clutching Ridges](/iris/biomes/fallen/clutching-ridge) | `fallen/clutching-ridge` | Land | The Fallen Lands |
| [Drowning Mire](/iris/biomes/fallen/drowning-mire) | `fallen/drowning-mire` | Land | The Fallen Lands |
| [Finger Karst](/iris/biomes/fallen/finger-karst) | `fallen/finger-karst` | Land | The Fallen Lands |
| [Knuckle Wood](/iris/biomes/fallen/knuckle-wood) | `fallen/knuckle-wood` | Land | The Fallen Lands |
| [Rib Glades](/iris/biomes/fallen/rib-glades) | `fallen/rib-glades` | Land | The Fallen Lands |
| [Sea of Sunken Hands](/iris/biomes/fallen/sea/sunken-hands) | `fallen/sea/sunken-hands` | Sea | The Fallen Lands |
| [Deep Sea of Sunken Hands](/iris/biomes/fallen/sea/sunken-hands-deep) | `fallen/sea/sunken-hands-deep` | Sea | The Fallen Lands |
| [Shorelines](/iris/biomes/shorelines) | `fallen/shore/fingertip-beach` | Shore | The Fallen Lands |
| [Unmet Hills](/iris/biomes/fallen/unmet-hills) | `fallen/unmet-hills` | Land | The Fallen Lands |

Return to [44 - Biome Catalog](/iris/44-biome-catalog).

## Pictures

| Biome | Overworld | Underworld |
|---|---|---|
| [Ossuary](/iris/biomes/fallen/carving/ossuary) | ![Ossuary in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-carving-ossuary.webp) | ![Ossuary in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-carving-ossuary.webp) |
| [Reaching Dark](/iris/biomes/fallen/carving/reaching-dark) | ![Reaching Dark in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-carving-reaching-dark.webp) | ![Reaching Dark in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-carving-reaching-dark.webp) |
| [Clutching Ridges](/iris/biomes/fallen/clutching-ridge) | ![Clutching Ridges in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-clutching-ridge.webp) | ![Clutching Ridges in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-clutching-ridge.webp) |
| [Drowning Mire](/iris/biomes/fallen/drowning-mire) | ![Drowning Mire in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-drowning-mire.webp) | ![Drowning Mire in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-drowning-mire.webp) |
| [Finger Karst](/iris/biomes/fallen/finger-karst) | ![Finger Karst in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-finger-karst.webp) | ![Finger Karst in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-finger-karst.webp) |
| [Knuckle Wood](/iris/biomes/fallen/knuckle-wood) | ![Knuckle Wood in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-knuckle-wood.webp) | ![Knuckle Wood in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-knuckle-wood.webp) |
| [Rib Glades](/iris/biomes/fallen/rib-glades) | ![Rib Glades in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-rib-glades.webp) | ![Rib Glades in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-rib-glades.webp) |
| [Sea of Sunken Hands](/iris/biomes/fallen/sea/sunken-hands) | ![Sea of Sunken Hands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-sea-sunken-hands.webp) | ![Sea of Sunken Hands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-sea-sunken-hands.webp) |
| [Deep Sea of Sunken Hands](/iris/biomes/fallen/sea/sunken-hands-deep) | ![Deep Sea of Sunken Hands in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-sea-sunken-hands-deep.webp) | ![Deep Sea of Sunken Hands in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-sea-sunken-hands-deep.webp) |
| [Fingertip Beach](/iris/biomes/shorelines) | ![Fingertip Beach in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-shore-fingertip-beach.webp) | ![Fingertip Beach in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-shore-fingertip-beach.webp) |
| [Unmet Hills](/iris/biomes/fallen/unmet-hills) | ![Unmet Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/fallen-unmet-hills.webp) | ![Unmet Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/fallen-unmet-hills.webp) |

## 3D terrain coverage

The paired packs configure `terrain3D` for 2 identities in this family: Clutching Ridges and Finger Karst. Their pages list the numeric settings. The other land biomes of the family take their ground from the height generator alone.
