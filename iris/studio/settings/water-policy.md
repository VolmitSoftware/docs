---
title: "Settings: Water of a biome or region"
description: "How wet an area is, and which water it may have"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, water-policy"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A policy changes the water of one area: less rain, no ponds, another fluid. Biomes, regions and the dimension each have one, and what a biome leaves out comes from the region and then from the dimension.

How it works in the world is on [Hydrology Policy](/iris/36b-river-policy).

## Water of an area {#hydrologypolicy}

The water of a biome, a region or the dimension. A value that you leave out comes from the level above: from the biome around a child biome, then from the region, then from the dimension.

Used by [Biomes: Hydrology policy](/iris/studio/settings/biomes#hydrologyPolicy), [Dimensions: Hydrology policy](/iris/studio/settings/dimensions#hydrologyPolicy), [Regions: Hydrology policy](/iris/studio/settings/regions#hydrologyPolicy).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Rainfall**<br>`rainfall`{#hydrologypolicy-rainfall} | How much water falls in this area, compared with the usual amount. More makes more and larger streams. Where the wet and dry zones do not apply, values below 1 also lower the surface of ponds and lakes. With no value anywhere it is 1. | Number, 0 to 16 | Not set |
| **Pond density**<br>`pondDensity`{#hydrologypolicy-pondDensity} | How many ponds form in this area, compared with the usual number. With no value anywhere it is 1. | Number, 0 to 16 | Not set |
| **Climate zones**<br>`climateZones`{#hydrologypolicy-climateZones} | Whether the dimension's wet and dry zones apply in this area. false keeps this area's full rainfall and pond density even inside a dry zone. With no value set anywhere they apply. | `true` or `false` | Not set |
| **Wetness**<br>`wetness`{#hydrologypolicy-wetness} | Bounds on the wetness of the dimension's wet and dry zones in this area: min keeps a swamp wet inside a dry zone, max keeps a desert mostly dry inside a wet zone. The bounded wetness scales the area's rainfall and pond density and sets how far ponds and lakes whose floor lies here drop below their freeboard. It has no effect where the wet and dry zones are off or [`climateZones`](#hydrologypolicy-climateZones) is false. A scope that sets it replaces both bounds, and a bound it leaves out is 0 for min and 1 for max. With no value set anywhere the zone wetness applies unchanged. | [Limits for wet and dry zones](#hydrologywetness) | Not set |
| **Streams**<br>`streams`{#hydrologypolicy-streams} | Whether streams and rivers may form in this area. With no value set anywhere they are allowed. | `ALLOW` or `BLOCK`, see [what they do](#values-hydrologypermission) | Not set |
| **Ponds**<br>`ponds`{#hydrologypolicy-ponds} | Whether ponds may form in this area. With no value set anywhere they are allowed. | `ALLOW` or `BLOCK`, see [what they do](#values-hydrologypermission) | Not set |
| **Fluid**<br>`fluid`{#hydrologypolicy-fluid} | Name of a fluid profile that fills the water in this area instead of its usual fluid: ponds and lakes whose floor lies here, and every stretch of stream or river whose upstream end lies here, for the whole stretch. A stretch that starts elsewhere keeps its own fluid while it crosses this area. Set on a cave biome, a region or the dimension, it also fills the cave pools there. It cannot name a seam profile. | A name from `dimensions/hydrology.fluids.name` | Not set |
| **Shore biomes**<br>`shoreBiomes`{#hydrologypolicy-shoreBiomes} | Biomes placed along the water's edge in this area, in a band as wide as [`shoreBiomeWidth`](#hydrologypolicy-shoreBiomeWidth). Without a [`shoreBiomeWidth`](#hydrologypolicy-shoreBiomeWidth) above 0 the list places nothing. An empty list clears the inherited biomes. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) | Not set |
| **Shore biome width**<br>`shoreBiomeWidth`{#hydrologypolicy-shoreBiomeWidth} | Width in blocks of the shore biome band along the water. 0 places no shore biome. | Whole number, 0 to 31 | Not set |
| **Decorators**<br>`decorators`{#hydrologypolicy-decorators} | Plants for the rivers, streams, ponds and lakes in this area, replacing the decorators of the tiers and ponds there. Written like the tier and pond decorators: `partOf` `SEA_FLOOR`, `SEA_SURFACE` or `SHORE_LINE`. An empty list grows no plants here. With no value set anywhere, the tiers and ponds use their own decorators. | List. Each entry: [decorator](/iris/studio/settings/surface#decorator) | Not set |
| **Cave pools**<br>`cavePools`{#hydrologypolicy-cavePools} | Overrides for the pools standing in the caves here: how many, how large, and their bed, rim, crust and plants. Each value inside is inherited on its own. | [Cave pools of an area](#cavepoolpolicy) | Not set |
| **Crevasses**<br>`crevasses`{#hydrologypolicy-crevasses} | Cracks in the cave floors here. A scope that sets it replaces the inherited one whole. With no value set anywhere there are none. | [Crevasses](#crevasses) | Not set |

## Limits for wet and dry zones {#hydrologywetness}

Bounds on how wet the dimension's wet and dry zones make this area. The zone wetness runs from the climate's `dryRainfall` in dry zones to 1 in wet zones and is held between min and max here. The bounded wetness scales rainfall and pond density, and a pond or lake whose floor lies here drops `ponds.dryDrawdown` times one minus it, rounded, below its freeboard.

Used by [Water of an area: Wetness](#hydrologypolicy-wetness).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#hydrologywetness-min} | Lowest wetness this area falls to, even inside a dry zone. 0.7 keeps 70% of the rainfall and pond density in dry zones and lowers ponds and lakes by at most 30% of `ponds.dryDrawdown`. Left out, it is 0. | Number, 0 to 1 | `0` |
| **Max**<br>`max`{#hydrologywetness-max} | Highest wetness this area reaches, even inside a wet zone. 0.35 keeps at most 35% of the rainfall and pond density and lowers ponds and lakes by at least 65% of `ponds.dryDrawdown`. Must not be below min. Left out, it is 1. | Number, 0 to 1 | `1` |

## Cave pools of an area {#cavepoolpolicy}

The pools in the caves of a biome, a region or the dimension. Each value that you leave out comes from the level above: biome, region, dimension.

Used by [Water of an area: Cave pools](#hydrologypolicy-cavePools).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Density**<br>`density`{#cavepoolpolicy-density} | How many places per chunk are tried for a pool on the cave floors of this area. The density of the hydrology settings then thins them out. 0 leaves this area without pools. | Number, 0 to 8 | Not set |
| **Stream chance**<br>`streamChance`{#cavepoolpolicy-streamChance} | How likely a place is to become a shallow stream along the cave floor instead of a pool. 0 makes only pools. | Number, 0 to 1 | Not set |
| **Min area**<br>`minArea`{#cavepoolpolicy-minArea} | Smallest pool surface in square blocks. With steps it counts all pools of the flight together. | Whole number, 1 to 2025 | Not set |
| **Max area**<br>`maxArea`{#cavepoolpolicy-maxArea} | Largest pool surface in square blocks. With steps it holds for each pool of the flight. | Whole number, 1 to 2025 | Not set |
| **Max depth**<br>`maxDepth`{#cavepoolpolicy-maxDepth} | Deepest pool in blocks. | Whole number, 1 to 16 | Not set |
| **Radius**<br>`radius`{#cavepoolpolicy-radius} | Half-size in blocks of the square a pool may spread over, written as \[min, max\] within 1..22 and drawn per site. 22 makes the largest pool 45 blocks across: with its walls that fills the three by three chunks a pool may write to. | List of whole numbers, at least 2 | Not set |
| **Freeboard**<br>`freeboard`{#cavepoolpolicy-freeboard} | Blocks the pool surface sits below the highest level the cave holds, written as \[min, max\]. The max must stay below [`maxDepth`](#cavepoolpolicy-maxDepth). | List of whole numbers, at least 2 | Not set |
| **Cut**<br>`cut`{#cavepoolpolicy-cut} | Blocks of cave floor a pool may cut away to spread. 0 only fills the dips the cave already has, which are rarely wider than a dozen blocks. 1 sinks the pool into level floor, and higher values also level the slopes around it, which is how a lake 40 blocks across fits on an uneven cave floor. Left unset everywhere it is 0. | Whole number, 0 to 4 | Not set |
| **Steps**<br>`steps`{#cavepoolpolicy-steps} | Pools in one flight. Each stands cut blocks above the one before, up the slope of the cave floor, with a lip of floor between them. Needs a cut of 1 or more, and a flight ends early where the floor stops rising. Left unset everywhere it is 1. | Whole number, 1 to 8 | Not set |
| **Bed**<br>`bed`{#cavepoolpolicy-bed} | Solid blocks under the water and on its sides, such as sulfur or blue ice. Unset keeps the floor the cave biome gives it. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Rim**<br>`rim`{#cavepoolpolicy-rim} | Solid blocks on the shore around the pool, at the height of its surface. Unset leaves the shore alone. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Rim width**<br>`rimWidth`{#cavepoolpolicy-rimWidth} | Width of the rim in blocks. Its outer edge wavers. Left unset everywhere it is 1. | Whole number, 1 to 6 | Not set |
| **Crust**<br>`crust`{#cavepoolpolicy-crust} | Solid blocks that cap the pool, such as brittle ice. They take the place of the top block of fluid, so there is always fluid or bed right under them. Unset leaves the pool open. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Crust cover**<br>`crustCover`{#cavepoolpolicy-crustCover} | Share of the pool the crust covers. Below 1 it leaves rounded open patches. Left unset everywhere it is 1. | Number, 0 to 1 | Not set |
| **Decorators**<br>`decorators`{#cavepoolpolicy-decorators} | Plants for the cave pools here, written like the tier and pond decorators: `partOf` `SEA_FLOOR` grows from the bed, `SEA_SURFACE` floats on open water and `SHORE_LINE` stands beside it. In shallow pools a `SEA_FLOOR` plant such as small dripleaf may rise above the water. An empty list grows nothing. Unset everywhere, pools have no plants. | List. Each entry: [decorator](/iris/studio/settings/surface#decorator) | Not set |

## Crevasses {#crevasses}

Long narrow cracks in the floor of a cave, with a pointed end on both sides. A thin lid can hide parts of them.

Used by [Water of an area: Crevasses](#hydrologypolicy-crevasses).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Chance**<br>`chance`{#crevasses-chance} | Chance per chunk to try for a crevasse. Most tries on short or broken floors find no room. | Number, 0 to 1 | `0.12` |
| **Length**<br>`length`{#crevasses-length} | Length in blocks from tip to tip, written as \[min, max\] within 8..40. A crack that runs out of floor before the min is not cut. | List of whole numbers, at least 2 | `[18, 34]` |
| **Width**<br>`width`{#crevasses-width} | Width in blocks at the middle of the crack, written as \[min, max\] within 2..8. It narrows toward both tips and toward the bottom. | List of whole numbers, at least 2 | `[2, 4]` |
| **Depth**<br>`depth`{#crevasses-depth} | Blocks from the cave floor down to the crevasse floor at the middle of the crack, written as \[min, max\] within 3..24. Both ends slope up to the cave floor, so there is a way out. The default of 7 to 11 costs a player 4 to 8 health; from 23 on a fall kills. | List of whole numbers, at least 2 | `[7, 11]` |
| **Fork chance**<br>`forkChance`{#crevasses-forkChance} | Chance for a side crack to split off. | Number, 0 to 1 | `0.25` |
| **Lid**<br>`lid`{#crevasses-lid} | Solid blocks that bridge the top of the crack, level with the cave floor, such as brittle ice. Unset leaves the crack open. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Lid cover**<br>`lidCover`{#crevasses-lidCover} | Share of the crack the lid still covers. The rest has fallen in, and some of it lies on the bottom. | Number, 0 to 1 | `0.75` |
| **Walls**<br>`walls`{#crevasses-walls} | Solid blocks for the sides of the crack, such as blue ice. Unset uses the wall of the cave biome. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Bottom**<br>`bottom`{#crevasses-bottom} | What lies at the bottom. | [Bottom of a crevasse](#crevassebottom) | The defaults of [Bottom of a crevasse](#crevassebottom) |

## Bottom of a crevasse {#crevassebottom}

What lies at the bottom: a fluid or a filling of blocks, not both. Without either it is bare rock.

Used by [Crevasses: Bottom](#crevasses-bottom).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Fluid**<br>`fluid`{#crevassebottom-fluid} | Name of the fluid profile that stands in the bottom of the crack. It lies level, so the shallow ends stay dry. It cannot name a seam profile. | A name from `dimensions/hydrology.fluids.name` | Not set |
| **Fill**<br>`fill`{#crevassebottom-fill} | Blocks that fill the bottom of the crack, such as powder snow. Blocks that fall, such as gravel, are not allowed. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Depth**<br>`depth`{#crevassebottom-depth} | Depth of the fluid or fill in blocks, written as \[min, max\] within 1..6. At least two blocks of open crack always stay above it. | List of whole numbers, at least 2 | `[1, 2]` |
| **Floor**<br>`floor`{#crevassebottom-floor} | Solid blocks for the floor of the crack. Unset uses the floor of the cave biome. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |

## Values to choose from {#choices}

### Water of an area, Streams {#values-hydrologypermission}

Used by [Water of an area: Streams](#hydrologypolicy-streams), [Water of an area: Ponds](#hydrologypolicy-ponds).

| Value | What it does |
|---|---|
| `ALLOW` | The feature may form in this area. |
| `BLOCK` | The feature never forms in this area. |
