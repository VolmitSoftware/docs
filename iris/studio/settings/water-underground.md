---
title: "Settings: Water below ground and at the coast"
description: "Cave pools, springs, sinking rivers, sea inlets and sea caves"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, water-underground"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

These settings belong to `underground` in the [hydrology](/iris/studio/settings/water) of a dimension. They bring water into caves, and the sea into the coast.

How it works in the world is on [Hydrology](/iris/36-rivers).

## Water at the coast and below ground {#hydrologyunderground}

Sea inlets and grottos on the coast, and water below the surface: rivers that sink into caves, pools on cave floors and springs in cave walls.

Used by [Water of the dimension: Underground](/iris/studio/settings/water#hydrology-underground).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Sea inlets**<br>`seaInlets`{#hydrologyunderground-seaInlets} | Tidal arms of the sea that wind inland from low coasts at sea level. | [Sea inlets](#seainlets) | The defaults of [Sea inlets](#seainlets) |
| **Grottos**<br>`grottos`{#hydrologyunderground-grottos} | Sea caves: winding water passages at sea level that run from the sea into tall coastal rock. | [Sea caves](#grottos) | The defaults of [Sea caves](#grottos) |
| **Sinking rivers**<br>`sinkingRivers`{#hydrologyunderground-sinkingRivers} | Side rivers that run into a cave and keep dropping underground. | [Sinking rivers](#sinkingrivers) | The defaults of [Sinking rivers](#sinkingrivers) |
| **Passages**<br>`passages`{#hydrologyunderground-passages} | Cave shape whose passages the dry tunnels of grottos and sinking rivers lead into. Name a shape that the dimension lists as a cave, otherwise the tunnels end in rock. Empty leaves both without a way on. | Name of a file in [`caves`](/iris/studio/settings/caves) | Empty |
| **Cave pools**<br>`cavePools`{#hydrologyunderground-cavePools} | Standing water on the floors of carved caves. | [Cave pools](#cavepools) | `{"fluid": "water"}` |
| **Cave springs**<br>`caveSprings`{#hydrologyunderground-caveSprings} | Seep points in cave walls with one source block that the game's fluid physics spreads. | [Cave springs](#cavesprings) | `{"fluid": "lava"}` |

## Sea inlets {#seainlets}

Tidal arms of the sea: winding water courses open to the sky, flat at sea level and filled with sea water, wide at the coast and narrowing inland between shaped banks. They form on low coasts and keep clear of rivers, ponds and lakes.

Used by [Water at the coast and below ground: Sea inlets](#hydrologyunderground-seaInlets).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#seainlets-enabled} | Cuts sea inlets into low coasts. | `true` or `false` | `true` |
| **Spacing**<br>`spacing`{#seainlets-spacing} | Size in blocks of the square cells of the site grid. Each cell holds at most one inlet; inlets in neighboring cells can lie closer than this. | Whole number, 32 to 4096 | `160` |
| **Length**<br>`length`{#seainlets-length} | Length of an inlet in blocks along its center line, written as \[min, max\]. An arm that cannot reach the min is left out. The max, plus the meander, plus [`mouthHalfWidth`](#seainlets-mouthHalfWidth) max, plus [`bankBand`](#seainlets-bankBand) must not exceed 512. | List of whole numbers, at least 2 | `[64, 256]` |
| **Maximum bank height**<br>`maximumBankHeight`{#seainlets-maximumBankHeight} | Highest ground in blocks above sea level an inlet may cut through. An arm also stays under the height its bank band can grade back without a sheer wall, about 1.7 times [`bankBand`](#seainlets-bankBand). It routes around or stops short of higher ground, so lower values keep inlets out of hills. | Whole number, 2 to 128 | `44` |
| **Mouth half width**<br>`mouthHalfWidth`{#seainlets-mouthHalfWidth} | Half-width of the water at the sea in blocks, written as \[min, max\], each from 2 to 32. The min must not be below [`headHalfWidth`](#seainlets-headHalfWidth) max. | List of numbers, at least 2 | `[13, 15]` |
| **Head half width**<br>`headHalfWidth`{#seainlets-headHalfWidth} | Half-width of the water at the inland end in blocks, written as \[min, max\], each from 1 to 8. | List of numbers, at least 2 | `[2.5, 3]` |
| **Taper**<br>`taper`{#seainlets-taper} | How the width falls from mouth to head. 1 narrows evenly; above 1 stays narrow further from the head and widens late near the sea; below 1 widens early. | Number, 0.5 to 4 | `1.4` |
| **Width variation**<br>`widthVariation`{#seainlets-widthVariation} | Slow change in width along the arm, as a fraction of the width at that point. | Number, 0 to 0.5 | `0.18` |
| **Meander width**<br>`meanderWidth`{#seainlets-meanderWidth} | Half-width in blocks that sets the size of the bends, as a river of that half-width would meander. Larger values give longer, wider bends. | Number, 1 to 16 | `4` |
| **Depth**<br>`depth`{#seainlets-depth} | Water depth at the middle of the arm in blocks, written as \[min, max\], each from 2 to 16. The depth runs from min at the head to max toward the sea, and shoals to 1 at both ends. | List of whole numbers, at least 2 | `[2, 5]` |
| **Bank band**<br>`bankBand`{#seainlets-bankBand} | Width in blocks of the band of ground beside the water that is shaped into banks. | Whole number, 4 to 64 | `32` |
| **Bank style**<br>`bankStyle`{#seainlets-bankStyle} | Profile of the banks across [`bankBand`](#seainlets-bankBand). | `SMOOTH`, `LINEAR`, `CONCAVE`, `TERRACED` or `CLIFF`, see [what they do](/iris/studio/settings/water#values-bankstyle) | `SMOOTH` |

## Sea caves {#grottos}

Passages at sea level that run from the sea into the rock of the coast and open into caverns.

Used by [Water at the coast and below ground: Grottos](#hydrologyunderground-grottos).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#grottos-enabled} | Cuts grottos into tall coasts. | `true` or `false` | `true` |
| **Spacing**<br>`spacing`{#grottos-spacing} | Size in blocks of the square cells of the site grid. Each cell holds at most one grotto. | Whole number, 64 to 4096 | `176` |
| **Radius**<br>`radius`{#grottos-radius} | Half-width of the passage in blocks, written as \[min, max\], each from 2 to 16. Caverns open wider than this, and the rock around a passage can pinch it narrower. | List of numbers, at least 2 | `[4, 7]` |
| **Headroom**<br>`headroom`{#grottos-headroom} | Height of the roof above the water in blocks, written as \[min, max\], each from 3 to 32. Caverns rise higher than this, and a roof stays under the ground above it. | List of whole numbers, at least 2 | `[5, 10]` |
| **Mouth width**<br>`mouthWidth`{#grottos-mouthWidth} | Half-width of the opening at the sea in blocks, written as \[min, max\], each from 3 to 24. | List of numbers, at least 2 | `[7, 11]` |
| **Length**<br>`length`{#grottos-length} | Length of a grotto in blocks along its winding center line, written as \[min, max\]. A passage that cannot reach the min is left out. The max must not exceed 384. | List of whole numbers, at least 2 | `[96, 320]` |
| **Roughness**<br>`roughness`{#grottos-roughness} | How irregular the walls, roof and floor are. 0 leaves smooth arched tubes; 1 gives deep overhangs, hanging rock and pockets. | Number, 0 to 1 | `0.6` |
| **Arms**<br>`arms`{#grottos-arms} | Most side passages one grotto may have. Each one leaves the main passage where the rock has room for it. | Whole number, 0 to 4 | `2` |
| **Link chance**<br>`linkChance`{#grottos-linkChance} | Chance that a dry tunnel leads from the landing of a grotto into the cave passages named by underground.passages. | Number, 0 to 1 | `0.7` |
| **Biome**<br>`biome`{#grottos-biome} | Cave biome that paints the walls and floors of grottos. Empty keeps the cave biomes around them. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |

## Sinking rivers {#sinkingrivers}

Side rivers that turn into the ground shortly before they would join a larger river. The water runs into a cave mouth and drops through runs, waterfalls and pools down to a hall with a lake.

Used by [Water at the coast and below ground: Sinking rivers](#hydrologyunderground-sinkingRivers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#sinkingrivers-enabled} | Sends side rivers underground. | `true` or `false` | `true` |
| **Chance**<br>`chance`{#sinkingrivers-chance} | Chance that a side river with enough rock around its last stretch goes underground. | Number, 0 to 1 | `0.9` |
| **Length**<br>`length`{#sinkingrivers-length} | Length of the cave in blocks along its winding center line, written as \[min, max\], each from 64 to 512. A river without room for the min stays on the surface. | List of whole numbers, at least 2 | `[160, 420]` |
| **Drop**<br>`drop`{#sinkingrivers-drop} | Blocks from the river at the cave mouth down to the lake in the hall, written as \[min, max\], each from 8 to 320. | List of whole numbers, at least 2 | `[60, 140]` |
| **Lowest Y**<br>`lowestY`{#sinkingrivers-lowestY} | Lowest world Y that any part of the cave may reach. Keep it above the lava level of the caves. | Whole number, -2032 to 2031 | `-100` |
| **Radius**<br>`radius`{#sinkingrivers-radius} | Half-width of the passage in blocks, written as \[min, max\], each from 2 to 16. The pools below waterfalls open wider than this. | List of numbers, at least 2 | `[4, 7]` |
| **Headroom**<br>`headroom`{#sinkingrivers-headroom} | Height of the roof above the water in blocks, written as \[min, max\], each from 3 to 32. | List of whole numbers, at least 2 | `[5, 11]` |
| **Fall height**<br>`fallHeight`{#sinkingrivers-fallHeight} | Height of the waterfalls in blocks, written as \[min, max\], each from 2 to 32. | List of whole numbers, at least 2 | `[3, 20]` |
| **Hall radius**<br>`hallRadius`{#sinkingrivers-hallRadius} | Half-width in blocks of the hall at the end, written as \[min, max\], each from 6 to 32. | List of numbers, at least 2 | `[12, 20]` |
| **Link chance**<br>`linkChance`{#sinkingrivers-linkChance} | Chance that a dry tunnel leads from the hall into the cave passages named by underground.passages. | Number, 0 to 1 | `0.9` |
| **Roughness**<br>`roughness`{#sinkingrivers-roughness} | How irregular the walls, roof and floor are. 0 leaves smooth arched tubes; 1 gives deep overhangs, hanging rock and pockets. | Number, 0 to 1 | `0.6` |
| **Biome**<br>`biome`{#sinkingrivers-biome} | Cave biome that paints the walls and floors of the cave. Empty keeps the cave biomes around it. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |

## Cave pools {#cavepools}

Standing water on the floors of carved caves. A pool fills a dip in the cave floor only up to the highest level the surrounding rock holds.

Used by [Water at the coast and below ground: Cave pools](#hydrologyunderground-cavePools).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Fluid**<br>`fluid`{#cavepools-fluid} | Name of the fluid profile that fills cave pools. The hydrology policy fluid of the cave biome at the pool replaces it, then that of its region, then that of the dimension. A surface biome's policy never fills cave pools. | A name from `hydrology.fluids.name` | **Required.** Starts as `water` |
| **Enabled**<br>`enabled`{#cavepools-enabled} | Fills dips in cave floors with standing water. | `true` or `false` | `true` |
| **Density**<br>`density`{#cavepools-density} | How many places per chunk are tried for a pool. | Number, 0 to 8 | `0.15` |
| **Stream chance**<br>`streamChance`{#cavepools-streamChance} | How likely a place is to become a shallow stream along the cave floor. It follows level or falling rock and can spill over a ledge. | Number, 0 to 1 | `0` |
| **Inlet chance**<br>`inletChance`{#cavepools-inletChance} | How likely each chunk is to get a short passage that leads water from a river or pond on the surface into a cave below. | Number, 0 to 1 | `0` |
| **Min area**<br>`minArea`{#cavepools-minArea} | Smallest pool surface in square blocks. | Whole number, 1 to 2025 | `6` |
| **Max area**<br>`maxArea`{#cavepools-maxArea} | Largest pool surface in square blocks. | Whole number, 1 to 2025 | `400` |
| **Max depth**<br>`maxDepth`{#cavepools-maxDepth} | Deepest pool in blocks. | Whole number, 1 to 16 | `4` |
| **Radius**<br>`radius`{#cavepools-radius} | Half-size in blocks of the square box around the site inside which a pool settles and spreads, at most 22. Up to 15 the box is centered on the site column; a larger box shifts so that the pool stays within one chunk of the chunk that holds its site. | Whole number, 1 to 22 | `15` |
| **Freeboard**<br>`freeboard`{#cavepools-freeboard} | Blocks the pool surface sits below the highest level the cave holds, written as \[min, max\]. | List of whole numbers, at least 2 | `[0, 1]` |
| **Deep fluid**<br>`deepFluid`{#cavepools-deepFluid} | Name of the fluid profile that fills pools at or below [`deepFluidMaxY`](#cavepools-deepFluidMaxY). Unset keeps the same fluid at every depth. A hydrology policy that names a fluid still replaces it. | A name from `hydrology.fluids.name` | Not set |
| **Deep fluid max Y**<br>`deepFluidMaxY`{#cavepools-deepFluidMaxY} | Highest world Y that [`deepFluid`](#cavepools-deepFluid) fills. No pool crosses this height: a pool rising from below stops at it. | Whole number, -2032 to 2031 | `-128` |

## Cave springs {#cavesprings}

Water that runs out of the walls of caves and flows down as it does in Minecraft.

Used by [Water at the coast and below ground: Cave springs](#hydrologyunderground-caveSprings).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Fluid**<br>`fluid`{#cavesprings-fluid} | Name of the fluid profile a spring runs with. The hydrology policy fluid of the cave biome at the seep replaces it, then that of its region, then that of the dimension. | A name from `hydrology.fluids.name` | **Required.** Starts as `lava` |
| **Enabled**<br>`enabled`{#cavesprings-enabled} | Places springs in cave walls. | `true` or `false` | `false` |
| **Density**<br>`density`{#cavesprings-density} | How many places per chunk are tried for a spring. | Number, 0 to 2 | `0.05` |
| **Min depth below surface**<br>`minDepthBelowSurface`{#cavesprings-minDepthBelowSurface} | Fewest blocks of ground kept between the surface and a spring, its opening and the cave it runs into. | Whole number, 0 to 256 | `16` |
