---
title: "Datapack Export"
description: "Compile an Iris pack into a vanilla worldgen datapack for Minecraft 26.3 and later"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-10-28T00:00:00.000Z
---
Iris Studio can turn a dimension of your pack into a worldgen datapack. Minecraft 26.3 and later loads it without Iris and builds the biomes, terrain, rivers, caves, plants, objects and structures with its own generator. Minecraft can do less than Iris, and [Limits](#limits) lists every difference.

You need the [desktop app](/iris/studio/73-desktop-app), because the export runs with the Iris that is built into it.

## Export a world and start a server with it

This example exports the built-in Overworld for Minecraft 26.4.1 and starts a server with it.

1. Open the pack in the desktop app. To export a pack from a server or from the browser, save a ZIP there and open it in the app.
2. Click **Export dimension** and fix what **Project health** lists.
3. Click **Minecraft datapack** and choose the options below. After a few seconds, **Different from Iris** lists by topic what will not be the same in Minecraft. A button such as **3 files** shows the files a line is about and what Iris says about each of them. Then click **Build and review**.
4. Read the report. It has the same list, now with the objects and the loot. [Limits](#limits) explains every line. **Save report** saves it as a JSON file, with the name and the message of each limit.
5. Click **Save overworld-26.4.1-overworld.zip**.
6. On the server, create the folder `world/datapacks/` before the first start and copy the ZIP into it. `world` is the `level-name` from `server.properties`. Leave `level-type` as it is.
7. Start the server. The Overworld comes from the datapack, the Nether and the End from Minecraft. The server needs neither Iris nor the pack.

In singleplayer, open **Data Packs** on the Create New World screen, drag the ZIP into the window and move it to the **Selected** column. Keep **Default** in that column, because the datapack builds on the data of Minecraft. Keep the default world type.

| Option | Default | What it does |
|---|---|---|
| **Target version** | 26.4.1 | The Minecraft version, 26.3 or 26.4.1. A datapack works only with the version it was built for |
| **World type** | **Overworld** | How the datapack joins a world, see the next section |
| **Namespace** | `iris_export` | The first part of every name in the datapack. Lowercase letters, digits, `_` and `-` |
| **Include objects** | on | Turn it off to leave out trees and builds |
| **Remove unused files** | off | Leaves out [files that the pack does not use](/iris/studio/45-check-export#leave-out-unused-files) before the build. The datapack holds only what its world uses in either case |

Each biome of the pack becomes a Minecraft biome with the id `<namespace>:<biome key>`, for example for `/locate biome`. Iris writes the key in lowercase and replaces characters that Minecraft does not accept.

## Choose a world type

| World type | Result | How to install it |
|---|---|---|
| **Overworld** | Your land replaces the normal Overworld | Copy the ZIP into `world/datapacks/` before the first start and leave `level-type` as it is. In an existing world, only new chunks come from the datapack, with a sharp edge to the old ones |
| **Preset** | A world type of its own, `<namespace>:<dimension>` | Copy the ZIP into `world/datapacks/` before the first start and set `level-type=<namespace>:<dimension>`. In singleplayer, add the ZIP under **Data Packs** and choose the world type of that name. Worlds of another type do not change |
| **Dimension** | A world beside the others, `<namespace>:<dimension>` | Copy the ZIP into the `datapacks` folder of any world and restart. Players get there with a command such as `/execute in iris_export:overworld run tp @s 0 200 0`, or through a portal of another plugin or mod |

Water stands at the same height as in the Iris world.

## Limits

The biome selector uses the available region, surface, cave and child entries in list order with their relative weights. A weighted child list includes its parent only when listed or when no children remain available. Minecraft noise can produce different map coverage from Iris even with the same selection shares.

The table lists every difference from an Iris world with the same pack. Studio shows the limits that concern your pack as short sentences, sorted by topic. The saved report also has the names from the second column. A row without a name is not in the report. Messages about rivers and water appear only for features the pack uses, once for each dimension, region or biome that sets them.

| Area | Limit | Behavior |
|---|---|---|
| World | | The exported world is a statistical likeness of the Iris world. The same seed gives a different layout, with matching proportions of biomes, regions, land and sea, terrain heights and caves |
| World | | Realms cannot load worldgen datapacks |
| World | | Minecraft shows an experimental-features warning when a world is created with a worldgen datapack |
| World | `DIMENSION_HEIGHT` | The dimension's minimum Y and height align to multiples of 16. The height is at most 4064 blocks, and minimum Y plus height is at most 2032 |
| Image maps | `IMAGE_MAP` | [Image maps](/iris/37-image-maps) are not exported. A dimension that uses them generates from its procedural layers alone. A generator style that uses one exports as its base noise style |
| Noise | | Minecraft noise replaces Iris noise. Each noise style is fitted to Minecraft noise at its configured scale |
| Noise | `NOISE_STYLE` | A style that Minecraft noise cannot reproduce loses part of its shape. Pattern styles such as `CRATER` and `VORTEX` export as fitted smooth noise. `cellularFrequency` is ignored. Cellular styles in cave density modules export as smooth noise. Generator `cellFractureHeight` and noise layer `octaves` multipliers are ignored |
| Noise | | Cellular, glob, vascular, and hexagon styles export as cellular noise in the same style family |
| Terrain | | Terrain blends between biomes over a grid of cells. The cell size follows each generator's interpolator `horizontalScale` |
| Terrain | `FLOATING_ISLAND` | Floating islands export without wall warp, interior carving, and island water |
| Terrain | | Biome [`terrain3D`](/iris/47-volumetric-terrain) overhangs follow each biome's own terrain height, without the slope that blending adds between biomes. Overhangs under plateau edges are shallower than in Iris, and steep blended slopes have more overhang air |
| Biomes | `BIOME_VARIANT` | A biome with several `customDerivitives` or `biomeScatter` entries exports as one Minecraft biome built from the first entry |
| Biomes | `VANILLA_BIOME_DATA` | Each biome copies music, ambience, mob spawns, and structure tags from its vanilla derivative in the target version. When that version does not have the derivative, the biome is built from its Iris fields alone |
| Biomes | `SHORE_WIDTH` | `shoreMinimumWidth` is not exported. The shore band follows the shore height only |
| Biomes | | Sea, shore, and underground biome edges follow the terrain height before biome blending. Where terrain blends down to the sea, sea biomes reach further inland and shore bands are narrower than in Iris. Land biomes whose generator `min` values add up to less than `0` keep their own biome down to that depth, matching the in-game rule in [12 - Regions](/iris/12-regions#land-biomes-below-the-water-line) |
| Rivers | `RIVER_DRAINAGE` | Rivers are valleys calculated from the seed, with water only up to the dimension's `fluidHeight`. They do not follow drainage, so tributaries cross instead of joining, and river width follows elevation |
| Rivers | `RIVER_FLUID` | Rivers fill with the first block of the dimension's `fluidPalette`. A tier `fluid` or [hydrology policy](/iris/36b-river-policy#fluid) `fluid` made of other blocks, such as lava rivers in a water dimension, is not exported. A [`seam`](/iris/36-rivers#hydrologyfluids) on a river fluid's profile is not exported either, including a seam on a fluid made of the dimension fluid's block. The warning names the fluid and its seam, if it has one. A fluid made only of the dimension fluid's block that has no seam exports unchanged |
| Rivers | `RIVER_POLICY` | [Hydrology policy](/iris/36b-river-policy) `rainfall` other than `1` and `streams: BLOCK` are not exported, so rivers form at the same density in every biome and region |
| Rivers | `RIVER_CLIMATE` | [Wet and dry zones](/iris/36-rivers#hydrologyclimate) are not exported, so rivers start in dry zones as they do in wet ones. Hydrology policy [`wetness`](/iris/36b-river-policy#wetness) bounds are not exported either; the warning names the biome, region or dimension that sets them |
| Rivers | `RIVER_SHORE_BIOME` | Hydrology policy [shore biomes](/iris/36b-river-policy#shore-biomes) are not exported. The ground along the water keeps its own biome |
| Rivers | `RIVER_DECORATOR` | Tier and hydrology policy `decorators` are not exported, so rivers grow no [water plants](/iris/36-rivers#water-plants) of their own |
| Water | `ELEVATED_WATER` | [Hydrology](/iris/36-rivers) ponds, lakes, and waterfalls are not exported, and river valleys above `fluidHeight` are dry. Hydrology bed, shore, and bank materials are not exported |
| Water | `SEA_INLET` | Hydrology [sea inlets](/iris/36-rivers#undergroundseainlets) are not exported, so low coasts have no tidal arms |
| Water | `GROTTO` | Hydrology [grottos](/iris/36-rivers#undergroundgrottos) are not exported, so tall coasts have no sea caves |
| Water | `CAVE_POOL` | Hydrology [cave pools](/iris/36-rivers#undergroundcavepools) are not exported, so cave floors hold no standing water of their own |
| Water | `CAVE_POOL` | Hydrology [lava caves](/iris/36-rivers#undergroundlavacaves) are not exported, so deep caves hold no lava lakes, streams or falls |
| Water | | Water below `fluidHeight` is placed in cells of 16 × 12 × 16 blocks, so some low ground beside shores and cliffs stays dry. Caves within 8 blocks of the terrain surface in ground less than 8 blocks above `fluidHeight`, and caves near coasts, fill with the dimension fluid up to `fluidHeight`. In a dimension whose fluid is lava, the sea does not enter any cave, and at least 4 blocks of rock stay between a cave and the sea floor above it |
| Caves | `CAVE_SHAPES` | [Tunnels and caverns](/iris/15-caves-carving), such as the `shapes/…` entries in `caves` of the built-in packs, are not exported. The warning names each dimension, region and biome that lists some. The noise caves of the dimension and of cave biomes stay |
| Caves | `CAVE_NOISE` | Noise caves that a surface biome sets, or a region without cave biomes, are not exported. The land there has the noise caves of the dimension |
| Caves | `CAVE_BIOME` | A noise cave with a `biome` exports without it, so the cave keeps the biome of the place it cuts through. A biome that only cave files use is not exported, and its blocks, decorators and objects are missing |
| Caves | `LAVA_HEIGHT` | Cave lava fills carved space up to the dimension's `caveLavaHeight` when that level is at or below world Y -10. A higher lava level exports without lava |
| Caves | `WALL_PALETTE` | Each cave wall palette keeps its 3 most common materials, and a dimension uses at most 8 wall palettes, or 7 when it has the deep caves described under `DEEP_CAVE_LAYERS`. A cave biome over that limit uses the kept palette that shares the most blocks with its own |
| Caves | `DEEP_CAVE_LAYERS` | Caves below Y -54 are open air, or at and below `fluidHeight` if that is lower. Where the dimension's fluid is lava, this covers every cave at or below `fluidHeight`. These deep caves keep their wall palettes but have no floor or ceiling surface layers. The pack's own deep lava band stays lava |
| Caves | `SUBTERRAIN_VARIANT` | [Authored subterrain features](/iris/15b-subterrain-features) export as underground structures. Each room exports as up to 3 fixed shapes, and every placement uses one of them with a random quarter turn instead of a new shape |
| Caves | `SUBTERRAIN_TERRAIN` | Subterrain rooms are placed after terrain and caves. A room's walls, floor, and ceiling are placed only where solid ground remains, so caves that cross them stay open. Rooms also generate below oceans, rivers, and cave pools, overlapping rooms ignore `priority`, and later decoration can overlap a room |
| Caves | `SUBTERRAIN_BIOME` | A room's `biome` is not exported. The room keeps the surrounding biome with its mob spawns, ambience, decorators, and objects. The room biome's floor, ceiling, and wall blocks are built into the room |
| Caves | `SUBTERRAIN_BOUNDS` | Room blocks more than 128 blocks from the room's center are left out |
| Caves | | Noise caves with `allowFluid` hold more of the dimension fluid than in Iris, up to `fluidHeight` |
| Caves | | Caves of neighboring cave biomes merge over 16 blocks, where Iris uses 3. A cave that reaches a biome without caves gets narrower and closes within that distance |
| Caves | | The export adds no Minecraft carvers or ore veins |
| Surface | `BLOCK_STATE` | A block that the target version does not have is replaced as on a server that lacks it: by its [fallback](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) in the pack or the `backup` of its entry. Without either it is left out, and rock and fluid use the next block of their palette. A biome, region or cave that needs such a block is not exported. A block whose properties the target version rejects exports in its default state |
| Surface | `LAYER_THICKNESS` | Layer thickness varies with Minecraft's surface noise, so stacked layers in one biome vary together. Locked layers use each layer's mean thickness |
| Surface | `SLOPE` | Slope-dependent layers, decorators, and object placements measure slope over 3 blocks in the four cardinal directions. Objects wider than 32 blocks ignore `slopeCondition` |
| Surface | `SEA_LAYER` | `seaLayers` are not exported |
| Surface | | Post-processing terrain smoothing, which removes one-block bumps and fills one-block pits, is not exported |
| Decoration | `DECORATOR_STYLE` | A decorator whose `style` is not `STATIC` covers the same share of columns as in the Iris world. Where the style forms patches, a Minecraft noise with the same patch size and coverage replaces it, so patches keep their size and spacing but not their exact shapes. Plants stand equally thick over a whole patch instead of thinning out toward its edge. Stacked decorators, decorators with a `forceBlock` or `topPalette`, underwater decorators, and cave ceiling decorators keep the coverage without the patches. A `variance` style that is not `STATIC` is not exported, so palette blocks are picked at random by weight |
| Decoration | | Two-block plants such as `tall_seagrass` place both halves, including on the sea floor, where Iris places only the palette half |
| Decoration | `CAVE_DECORATOR` | Cave ceiling decorators place at an estimated density instead of on every cave ceiling. [`WALL` decorators](/iris/16-surfaces-decorators-deposits#cave-walls) are left out, because a Minecraft feature cannot find the walls of a cave |
| Decoration | | The `headroom` of decorators and of cave objects is not exported, so they also appear in caves that are too low or too high for them |
| Decoration | `SCALE_STACK` | Decorators with `scaleStack` use their fixed stack range instead of scaling to the space available |
| Decoration | `DEPOSIT_SCOPE` | Deposits with `placementScope: ABOVE_TERRAIN` also generate inside overhangs and floating terrain within their height band |
| Decoration | `DEPOSIT_SIZE` | Deposit clumps export at their average size. A clump holds at most 64 blocks, and a deposit places at most 256 clumps per chunk |
| Objects | `WIDE_OBJECT` | Objects up to 32 blocks wide export as features. Wider objects export as single-piece structures that generate at most once per chunk for each `objects[]` entry, always start at a corner of the chunk, and generate without the `requireSurfaceSupport` check |
| Objects | `OBJECT_PLACEMENT` | Vanilla surface features cannot enforce `separation` or apply `chanceStyle`. Remove these options from the export copy of the pack to use ordinary chance and density |
| Objects | `OBJECT_GROUND_FILTER` | The [ground filter](/iris/20-object-placement#ground-filter) is exported for surface placements and checks only the origin column; `groundFilterFootprint` is not exported. Only vanilla block IDs and tags are exported, and block state properties are dropped, so the whole block matches. A placement whose whitelist has no vanilla entries is skipped, and objects wider than 32 blocks are skipped when the placement has a filter. Cave placements export without the filter |
| Objects | `OBJECT_VARIANT` | Rotations other than multiples of 90 degrees, scale variations, warps, and `mirror` export as up to 32 pre-built variants. A [procedural object](/iris/17-procedural-objects) exports all its `variants`, each as likely as the others. Together with rotation, scale, warp, and mirror they make at most 32 templates per procedural object in a placement, spread evenly over all of them. A procedural object with a `room` param is not sized to its cave |
| Objects | | Procedural tree roots do not check for caves or Minecraft structures below them. Trees wider than 32 blocks keep their built roots |
| Objects | `OBJECT_VACUUM` | Vacuum terrain shaping is not exported. Objects in a vacuum mode place at their center height |
| Objects | | Surface objects place at the terrain height under their center. `MIN_HEIGHT`, `MAX_HEIGHT`, their `FAST_` forms, and the stilt modes built on them take the lowest or highest terrain across every rotation the placement allows, not only the rotation that is placed. The object moves at most 32 blocks from the terrain height under its center, and placements that need more are skipped. Objects wider than 32 blocks place at the terrain height under their center. `requireSurfaceSupport` checks the corners of the object's lowest row, widened by `surfaceSupportBuffer`, instead of every column under it. Each corner needs `surfaceSupportDepth` blocks of solid ground within 16 blocks below the object's anchor height, so objects are skipped where the ground falls more than 16 blocks across their footprint. Stilted placements skip this check and stilt down to the ground |
| Objects | | Leaves and other waterloggable object blocks fill with water where they replace water or touch it from the side or above, and the water spreads through connected leaves. Iris fills every block that can hold water where it stands in water, and dries the ones above it |
| Objects | | Sea pickles, coral plants, and coral fans with nothing under them in the object, and coral wall fans with nothing behind them, are left out |
| Objects | `STRUCTURE_AVOIDANCE` | Objects do not avoid Minecraft structures |
| Objects | `CUSTOM_BLOCK` | Object blocks that are not Minecraft blocks, such as blocks from plugins or mods, are replaced by their fallback in the pack or left out |
| Objects | `OBJECT_CONTENTS` | [Loot, spawners, and signs](/iris/17-procedural-objects#loot-spawners-signs-and-markers) of a procedural object's blocks are exported with it. A loot table that does not exist is left out. Where some containers of a kind have loot of their own, the others that face the same way stay empty |
| Objects | `TILE_ENTITY` | Object tile data that has no Minecraft block entity form is dropped, and the block exports as a plain block |
| Objects | | Noise-styled object `edit` rules apply per placement, without continuity across the world |
| Entities | `CUSTOM_ENTITY` | A marker on a block of a procedural object exports the mobs of its `initialSpawns`, such as the villager of a house, and they stand there when the chunk generates. What keeps spawning at the marker is not exported, nor are entities that are not Minecraft ones, or the equipment, passengers, attributes, drops, and commands of an entity. The `markers` and `entitySpawners` rules of placements are not exported either. Other mobs come from the exported biome spawn settings |
| Loot | `LOOT_RARITY` | Loot tables convert to Minecraft loot tables. Each entry's `rarity` becomes a proportional weight, and an empty entry stands for the rolls that give nothing |
| Loot | `CUSTOM_ITEM` | Loot entries for items that are not Minecraft items are left out |
| Structures | `STRUCTURE_PLACEMENT` | A structure placement exports with Minecraft's placement rules. A placement is left out when its region or biome scope has no exported biome, when its height band lies outside the dimension, or when its `RANDOM_SPREAD` values break `0 <= separation < spacing <= 4096`. A native entry with an invalid structure id is left out. A subterrain room is left out when no exported biome lies in its `allowedRegions`, when its `probability` is 0, or when it does not fit its `worldYRange` inside the dimension. Terrain modes other than `SOURCE` and `PRESERVE`, `stilt` foundations, the `minHeight` and `maxHeight` gate of surface placements, and `jigsaw` settings or height bands on native structures of another type are not exported. Concentric ring values are clamped to Minecraft's range. Placements that share a `placementId` export as one grid, and in each biome the nearest of them applies. A placement or subterrain room scoped to a region also generates in other regions that share its biomes |
| Structures | `STRUCTURE_ADJUSTMENT` | `importedStructures` adjustments export only where Minecraft has an equivalent: `yShift` on jigsaw structures and the `PRESERVE` terrain mode. `yBand`, `stilt`, other terrain modes, and `yShift` on other structures are not exported. A stronghold with a `yBand`, for example, generates at Minecraft's own height |
| Structures | `VANILLA_STRUCTURE_DATA` | A [native structure](/iris/22-native-structures-datapacks#place-a-native-structure-yourself) exports only when the target version of Minecraft has it. Structures from datapacks and mods are left out |
| Structures | `LAYOUT_STRUCTURE` | An [Iris structure](/iris/21c-generated-structures) exports as up to 5 fixed sites that repeat across the world. Each has to fit within 112 blocks of its center. On the surface they are built for level ground: Minecraft levels the land under the whole site like a box, and ground the site raises or lowers is grass, dirt, and stone in every biome. Trees can grow into a site and rivers can run through it. Sites stay out of sea biomes unless the placement sets `allowWater` or `underwater`. Caves that cut into a dungeon or a buried assembly stay open, because Iris closes its walls against them only while it generates a world. Containers without loot of their own use the loot of the structure and the dimension, not that of the region or biome. A structure that does not fit, is higher than its height band, or cannot be built is left out |
| Export | `TRIMMED_CONTENT` | Content that nothing in the exported world uses is left out, such as objects, structures, noises, and features that nothing places. The note says how many files and bytes that saved |
| Export | `GENERATION_COST` | Part of the exported world is expensive for Minecraft to compute, and the work that uses it slows down in proportion. The warning names the part. A climate value such as `noise_settings/<dimension>/temperature` slows biome lookups, which `/locate`, structure placement, and lookups outside generated chunks use. `noise_settings/<dimension>/final_density` slows chunk generation and terrain height lookups. `worldgen/density_function` means the density function files are large, so the world loads more slowly and uses more memory |

## Related

- [11 - Dimensions](/iris/11-dimensions)
- [15 - Caves & Carving](/iris/15-caves-carving)
- [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits)
- [17 - Procedural Objects](/iris/17-procedural-objects)
- [20 - Object Placement](/iris/20-object-placement)
- [21c - Generated Structures](/iris/21c-generated-structures)
- [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks)
- [25 - Pack Management](/iris/25-pack-management)
- [36 - Hydrology](/iris/36-rivers)
- [37 - Image Maps](/iris/37-image-maps)
