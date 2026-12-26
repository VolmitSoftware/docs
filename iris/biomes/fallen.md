---
title: "Fallen Lands Biomes"
description: "Navigation for the built-in biomes of The Fallen Lands across Overworld and Underworld"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biomes, overworld, underworld, fallen"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

Mossy land with hands, arms, skulls and ribs of stone and wood, selected by the region The Fallen Lands.

This family has **1 child-only reachable variant**, Rib Hollow, documented with [Fields of Sweeping Arms](/iris/biomes/fallen/sweeping-arms#children).

## The region

The bodies are part of the landscape. They are built of stone, wood and moss, and ordinary oaks, willows, hemlocks and birches grow between them. Each biome uses them in its own way:

- [Fields of Sweeping Arms](/iris/biomes/fallen/sweeping-arms): open hills with long arms, and Rib Hollow with arches of ribs.
- [Finger Forest](/iris/biomes/fallen/finger-forest): a closed forest with thin hands among the trunks.
- [Valley of Skulls](/iris/biomes/fallen/valley-of-skulls): wide valleys and large skulls.
- [Terraces of Pouring Hands](/iris/biomes/fallen/pouring-hands): steps with waterfalls that run out of cupped hands.
- [Bare Hands](/iris/biomes/fallen/bare-hands): the high cliffs of the region.
- [Grasping Mire](/iris/biomes/fallen/grasping-mire) and [Drowned Hands](/iris/biomes/fallen/drowned-hands): a fen and a marsh with hands in the mud and water.

The caves continue the theme with hanging hands in the [Reaching Dark](/iris/biomes/fallen/carving/reaching-dark) and stone skulls in the [Ossuary](/iris/biomes/fallen/carving/ossuary). The shore is a [beach of fingertips](/iris/biomes/shorelines#fallen-shore).

The recipes of the bodies are under `procedural/fallen/` in each pack, one folder for each kind of place. Underworld uses the same shapes in tuff, basalt, blackstone and hyphae.

Graveyards, ruins, crypts and other [generated structures](/iris/46-overworld-structures) stand in the region as well.

## Water

**Water policy:** `rainfall` `2`, `pondDensity` `2.5`, `shoreBiomeWidth` `3`, `wetness.min` `0.5`.

A biome with its own policy replaces these values. The water of the region also places its shore biome along rivers, ponds and lakes. See [36b - Hydrology Policy](/iris/36b-river-policy).

## Ecology

Overworld uses mostly the pale garden and swamp derivatives here. The land biomes add monsters to the spawn tables of these derivatives: zombies, skeletons, spiders and witches on dry land, strays on the cliffs, and drowned, bogged and slimes in the mire and the marsh. The page of a biome lists them under **Added spawns**. White ash drifts through the air, and a low rumble plays now and then.

Underworld spawns Nether mobs through the spawners listed on each page.

## Direct roots

| Page | Load key | Role | Region membership |
|---|---|---|---|
| [Bare Hands](/iris/biomes/fallen/bare-hands) | `fallen/bare-hands` | Land | The Fallen Lands |
| [Ossuary](/iris/biomes/fallen/carving/ossuary) | `fallen/carving/ossuary` | Cave | The Fallen Lands |
| [Reaching Dark](/iris/biomes/fallen/carving/reaching-dark) | `fallen/carving/reaching-dark` | Cave | The Fallen Lands |
| [Drowned Hands](/iris/biomes/fallen/drowned-hands) | `fallen/drowned-hands` | Land | The Fallen Lands |
| [Finger Forest](/iris/biomes/fallen/finger-forest) | `fallen/finger-forest` | Land | The Fallen Lands |
| [Grasping Mire](/iris/biomes/fallen/grasping-mire) | `fallen/grasping-mire` | Land | The Fallen Lands |
| [Terraces of Pouring Hands](/iris/biomes/fallen/pouring-hands) | `fallen/pouring-hands` | Land | The Fallen Lands |
| [Sea of Sunken Hands](/iris/biomes/fallen/sea/sunken-hands) | `fallen/sea/sunken-hands` | Sea | The Fallen Lands |
| [Deep Sea of Sunken Hands](/iris/biomes/fallen/sea/sunken-hands-deep) | `fallen/sea/sunken-hands-deep` | Sea | The Fallen Lands |
| [Shorelines](/iris/biomes/shorelines) | `fallen/shore/fingertip-beach` | Shore | The Fallen Lands |
| [Fields of Sweeping Arms](/iris/biomes/fallen/sweeping-arms) | `fallen/sweeping-arms` | Land | The Fallen Lands |
| [Valley of Skulls](/iris/biomes/fallen/valley-of-skulls) | `fallen/valley-of-skulls` | Land | The Fallen Lands |

Return to [44 - Biome Catalog](/iris/44-biome-catalog).

## 3D terrain coverage

The paired packs configure `terrain3D` for 3 identities in this family: 3 fallen. Each entry lists the numeric settings for its root and children. The other land biomes of the family take their ground from the height generator alone.
