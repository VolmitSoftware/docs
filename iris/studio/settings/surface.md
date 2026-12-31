---
title: "Settings: Ground, plants and ores"
description: "Palettes, plants, slopes and ores"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, surface"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

These settings cover the ground: which blocks it is made of, what small things grow on it, and which ores lie below. Biomes use all of them, and regions and dimensions use some.

How it works in the world is on [Surfaces, decorators and deposits](/iris/16-surfaces-decorators-deposits).

## Palette of blocks {#materialpalette}

One or more blocks and the noise that mixes them. A list of blocks or a single block works too.

Used on the pages [Dimensions](/iris/studio/settings/dimensions), [Ground, plants and ores](/iris/studio/settings/surface), [Placing objects](/iris/studio/settings/object-placement), [Water of a biome or region](/iris/studio/settings/water-policy), [Rivers, ponds and lakes](/iris/studio/settings/water), [Water below ground and at the coast](/iris/studio/settings/water-underground), [Parts of a procedural object](/iris/studio/settings/procedural-parts), [Generated structures](/iris/studio/settings/structure-layouts), [Placing structures](/iris/studio/settings/structure-placement).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Palette**<br>`palette`{#materialpalette-palette} | The blocks of this layer. | List. Each entry: [block](/iris/studio/settings/blocks) | **Required.** Starts as `[{"block": "STONE"}]` |
| **Style**<br>`style`{#materialpalette-style} | The noise that mixes the blocks of the layer. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "STATIC"}` |
| **Zoom**<br>`zoom`{#materialpalette-zoom} | The size of the patches when a layer has several blocks. A higher number makes them wider. | Number, 0.0001 or more | `5` |

## Slope {#slopeclip}

Limits something to ground that is not too flat and not too steep.

Used by [Layer of the ground: Slope condition](/iris/studio/settings/biomes#biomepalettelayer-slopeCondition), [Decorator: Slope condition](#decorator-slopeCondition), [Object placement: Slope condition](/iris/studio/settings/object-placement#objectplacement-slopeCondition).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Minimum slope**<br>`minimumSlope`{#slopeclip-minimumSlope} | The flattest ground that still counts, in blocks of height per block. | Number, 0 to 1024 | `0` |
| **Maximum slope**<br>`maximumSlope`{#slopeclip-maximumSlope} | The steepest ground that still counts, in blocks of height per block. | Number, 0 to 1024 | `10` |

## Decorator {#decorator}

Grass, flowers, cactus and other small things that cover the ground.

Used by [Biomes: Decorators](/iris/studio/settings/biomes#decorators), [Cave pools of an area: Decorators](/iris/studio/settings/water-policy#cavepoolpolicy-decorators), [Water of an area: Decorators](/iris/studio/settings/water-policy#hydrologypolicy-decorators), [Ponds: Decorators](/iris/studio/settings/water#hydrologyponds-decorators), [River size: Decorators](/iris/studio/settings/water#hydrologytier-decorators).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Chance**<br>`chance`{#decorator-chance} | How much of the ground the decorator takes, from 0 to 1. With a static style it is the chance of each block, and a chunk has 256 of them. With any other style it is the part of the noise at or below this value. `SIMPLEX` has almost no noise below 0.18, and 0.3 there takes about a seventh of the ground. | Number, 0 to 1 | **Required.** Starts as `0.1` |
| **Palette**<br>`palette`{#decorator-palette} | The blocks to pick from. | List. Each entry: [block](/iris/studio/settings/blocks) | **Required.** Starts as `[{"block": "grass"}]` |
| **Variance**<br>`variance`{#decorator-variance} | How the blocks of a palette with several entries are mixed. A static style mixes them at random, a smooth one makes streaks. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "STATIC"}` |
| **Force place**<br>`forcePlace`{#decorator-forcePlace} | Places the decorator on any block, also on one where it could not stand, such as grass on stone. | `true` or `false` | `false` |
| **Force block**<br>`forceBlock`{#decorator-forceBlock} | Changes the block below the decorator to this one. It works like [`forcePlace`](#decorator-forcePlace) too. | [Block](/iris/studio/settings/blocks) | Not set |
| **Whitelist**<br>`whitelist`{#decorator-whitelist} | The only blocks on which the decorator can stand. | List. Each entry: [block](/iris/studio/settings/blocks) | Not set |
| **Blacklist**<br>`blacklist`{#decorator-blacklist} | Blocks on which the decorator never stands. | List. Each entry: [block](/iris/studio/settings/blocks) | Not set |
| **Slope condition**<br>`slopeCondition`{#decorator-slopeCondition} | How steep the ground can be, measured 3 blocks around the spot. | [Slope](#slopeclip) | The defaults of [Slope](#slopeclip) |
| **Headroom**<br>`headroom`{#decorator-headroom} | How high a cave has to be at the spot. It only counts in caves. | [Room above the floor](#headroom) | The defaults of [Room above the floor](#headroom) |
| **Wall band**<br>`wallBand`{#decorator-wallBand} | Which part of a cave wall the decorator grows on. It only counts when [`partOf`](#decorator-partOf) is `WALL`. | [Band on a cave wall](#wallband) | The defaults of [Band on a cave wall](#wallband) |
| **Absolute max stack**<br>`absoluteMaxStack`{#decorator-absoluteMaxStack} | The highest stack when [`scaleStack`](#decorator-scaleStack) is on, for very high caves. | Whole number | `30` |
| **Style**<br>`style`{#decorator-style} | The noise that decides where the decorator stands. A static style spreads it evenly. Every other style makes patches where its noise is lowest: many plants in the middle, fewer towards the edge and a few between the patches. An expression or an image map is followed block by block instead. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "STATIC"}` |
| **Patch fill**<br>`patchFill`{#decorator-patchFill} | How much of the ground is covered in the middle of a patch, where 1 is every block. A lower value spreads the same number of plants over wider and thinner patches. A chance too high for the patches spreads the rest over all ground, and this is then the difference between the thickest and the thinnest places. Only for a style that makes patches, so not for `STATIC`, an expression or an image map. | Number, 0.01 to 1 | `0.3` |
| **Height variance**<br>`heightVariance`{#decorator-heightVariance} | How the height of a stack is picked between [`stackMin`](#decorator-stackMin) and [`stackMax`](#decorator-stackMax). A static style picks at random, a smooth one makes waves. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "STATIC"}` |
| **Part of**<br>`partOf`{#decorator-partOf} | Where the decorator belongs, such as the shore line, the sea floor or a cave wall. | `NONE`, `SHORE_LINE`, `SEA_SURFACE`, `SEA_FLOOR`, `CEILING` or `WALL`, see [what they do](#values-decorationpart) | `NONE` |
| **Stack min**<br>`stackMin`{#decorator-stackMin} | The fewest blocks on top of each other. 3 stacks at least three. | Whole number, 1 to 2032 | `1` |
| **Stack max**<br>`stackMax`{#decorator-stackMax} | The most blocks on top of each other. | Whole number, 1 to 2032 | `1` |
| **Scale stack**<br>`scaleStack`{#decorator-scaleStack} | Reads [`stackMin`](#decorator-stackMin) and [`stackMax`](#decorator-stackMax) as a share of the height of the cave instead of blocks. 50 fills half of it. | `true` or `false` | `false` |
| **Top palette**<br>`topPalette`{#decorator-topPalette} | The blocks at the top of a stack, such as the tip of bamboo. | List. Each entry: [block](/iris/studio/settings/blocks) | Empty |
| **Top threshold**<br>`topThreshold`{#decorator-topThreshold} | From which part of a stack on [`topPalette`](#decorator-topPalette) is used, from 0 to 1. | Number, 0.01 to 1 | `1` |

## Room above the floor {#headroom}

Limits things in caves by the height between the floor and the ceiling. Water and lava count as open space.

Used by [Decorator: Headroom](#decorator-headroom), [Object placement: Headroom](/iris/studio/settings/object-placement#objectplacement-headroom).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#headroom-min} | The lowest open height this can be placed in. | Whole number, 1 to 256 | `1` |
| **Max**<br>`max`{#headroom-max} | The highest open height this can be placed in. 256 means no upper limit. | Whole number, 1 to 256 | `256` |

## Band on a cave wall {#wallband}

The part of a cave wall that a decorator grows on.

Used by [Decorator: Wall band](#decorator-wallBand).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **From**<br>`from`{#wallband-from} | Where the band starts, from 0 at the cave floor to 1 at the ceiling. | Number, 0 to 1 | `0` |
| **To**<br>`to`{#wallband-to} | Where the band ends, from 0 at the cave floor to 1 at the ceiling. | Number, 0 to 1 | `1` |
| **Floor gap**<br>`floorGap`{#wallband-floorGap} | How many blocks above the cave floor stay clear. | Whole number, 0 to 256 | `0` |
| **Ceiling gap**<br>`ceilingGap`{#wallband-ceilingGap} | How many blocks below the cave ceiling stay clear. | Whole number, 0 to 256 | `0` |

## Deposit {#depositgenerator}

A pocket of ore or other blocks in the rock.

Used by [Biomes: Deposits](/iris/studio/settings/biomes#deposits), [Dimensions: Deposits](/iris/studio/settings/dimensions#deposits), [Regions: Deposits](/iris/studio/settings/regions#deposits).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min height**<br>`minHeight`{#depositgenerator-minHeight} | The lowest place where the deposit starts, counted from the bottom of the world. A number below 0 lets it run out into the floor of the world. | Whole number, -8192 to 8192 | **Required.** Starts as `1` |
| **Max height**<br>`maxHeight`{#depositgenerator-maxHeight} | The highest place where the deposit starts, counted from the bottom of the world. | Whole number, -8192 to 8192 | **Required.** Starts as `75` |
| **Min size**<br>`minSize`{#depositgenerator-minSize} | The smallest deposit in blocks, or the smallest vein size as Minecraft counts it, depending on shape. | Whole number, 0 to 8192 | **Required.** Starts as `0` |
| **Max size**<br>`maxSize`{#depositgenerator-maxSize} | The largest deposit in blocks, or the largest vein size as Minecraft counts it, depending on shape. | Whole number, 0 to 8192 | **Required.** Starts as `128` |
| **Max per chunk**<br>`maxPerChunk`{#depositgenerator-maxPerChunk} | The most deposits in a chunk. | Whole number, 0 to 2048 | **Required.** Starts as `3` |
| **Min per chunk**<br>`minPerChunk`{#depositgenerator-minPerChunk} | The fewest deposits in a chunk. | Whole number, 0 to 2048 | **Required.** Starts as `0` |
| **Palette**<br>`palette`{#depositgenerator-palette} | The blocks of the deposit. Every entry is equally likely, its weight is ignored. | List. Each entry: [block](/iris/studio/settings/blocks) | **Required** |
| **Height distribution**<br>`heightDistribution`{#depositgenerator-heightDistribution} | How the height is drawn. `CLIPPED_UNIFORM` first cuts the range to the ground that is there. `UNIFORM` and `TRIANGLE` draw from the whole range and skip what lies outside the ground, `TRIANGLE` mostly from its middle. | `CLIPPED_UNIFORM`, `UNIFORM` or `TRIANGLE`, see [what they do](#values-depositheightdistribution) | `CLIPPED_UNIFORM` |
| **Placement scope**<br>`placementScope`{#depositgenerator-placementScope} | Where the deposit can be: below the ground, in rock above it, or at every height. | `TERRAIN`, `ABOVE_TERRAIN` or `FULL_HEIGHT`, see [what they do](#values-depositplacementscope) | `TERRAIN` |
| **Surface clearance**<br>`surfaceClearance`{#depositgenerator-surfaceClearance} | How many blocks of ground stay above the deposit. 0 lets it reach the surface, as in Minecraft. | Whole number, 0 to 256 | `7` |
| **Shape**<br>`shape`{#depositgenerator-shape} | The form of a deposit. `IRIS` is a clump with an exact number of blocks. The other two are the ore veins of Minecraft. | `IRIS`, `VANILLA_ELLIPSOID` or `VANILLA_SCATTERED`, see [what they do](#values-depositshape) | `IRIS` |
| **Spawn chance**<br>`spawnChance`{#depositgenerator-spawnChance} | The chance that a chunk has any of these deposits, from 0 to 1. | Number, 0 to 1 | `1` |
| **Per clump spawn chance**<br>`perClumpSpawnChance`{#depositgenerator-perClumpSpawnChance} | The chance of each single deposit in such a chunk, from 0 to 1. | Number, 0 to 1 | `1` |
| **Discard chance on air exposure**<br>`discardChanceOnAirExposure`{#depositgenerator-discardChanceOnAirExposure} | The chance that an ore block is left out where it would touch air, from 0 to 1. | Number, 0 to 1 | `0` |
| **Varience**<br>`varience`{#depositgenerator-varience} | How many different shapes Iris prepares and draws from. | Whole number, 1 to 64 | `3` |
| **Replaceable blocks**<br>`replaceableBlocks`{#depositgenerator-replaceableBlocks} | The blocks that the deposit may replace. An empty list allows every solid block. | List of [blocks](/iris/studio/80-settings#block) | Empty |
| **Surface replaceable blocks**<br>`surfaceReplaceableBlocks`{#depositgenerator-surfaceReplaceableBlocks} | The blocks that the deposit may replace at the surface. An empty list uses [`replaceableBlocks`](#depositgenerator-replaceableBlocks). The walls of caves do not count as surface. | List of [blocks](/iris/studio/80-settings#block) | Empty |
| **Biome scope**<br>`biomeScope`{#depositgenerator-biomeScope} | Whether [`includedBiomes`](#depositgenerator-includedBiomes) and [`excludedBiomes`](#depositgenerator-excludedBiomes) look at the biome on the ground or at the cave biome. | `SURFACE` or `CAVE`, see [what they do](#values-depositbiomescope) | `CAVE` |
| **Included biomes**<br>`includedBiomes`{#depositgenerator-includedBiomes} | The only biomes with this deposit, as biomes of the pack or of Minecraft. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) or [minecraft biome](/iris/studio/80-settings#worldgen-biome) | Empty |
| **Excluded biomes**<br>`excludedBiomes`{#depositgenerator-excludedBiomes} | Biomes without this deposit, as biomes of the pack or of Minecraft. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) or [minecraft biome](/iris/studio/80-settings#worldgen-biome) | Empty |
| **Replace bedrock**<br>`replaceBedrock`{#depositgenerator-replaceBedrock} | Lets the deposit replace bedrock too. | `true` or `false` | `false` |

## Swapped ores {#depositvariant}

Swaps ores for others between two heights, such as deepslate ore for the ordinary one deep down.

Used by [Biomes: Deposit variants](/iris/studio/settings/biomes#depositVariants), [Dimensions: Deposit variants](/iris/studio/settings/dimensions#depositVariants), [Regions: Deposit variants](/iris/studio/settings/regions#depositVariants).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min height**<br>`minHeight`{#depositvariant-minHeight} | The lowest world height of the swap. | Whole number, -2048 to 8192 | **Required.** Starts as `0` |
| **Max height**<br>`maxHeight`{#depositvariant-maxHeight} | The highest world height of the swap. | Whole number, -2048 to 8192 | **Required.** Starts as `0` |
| **Remap**<br>`remap`{#depositvariant-remap} | Pairs of blocks: the ore that is swapped, and the one that takes its place. The states of the first block do not matter. | Pairs of [block](/iris/studio/80-settings#block) and [block](/iris/studio/80-settings#block) | **Required** |

## Scattered ore {#oregenerator}

Single ore blocks that noise scatters through the rock. The one of the biome wins over the one of the region, and that one over the one of the dimension.

Used by [Biomes: Ores](/iris/studio/settings/biomes#ores), [Dimensions: Ores](/iris/studio/settings/dimensions#ores), [Regions: Ores](/iris/studio/settings/regions#ores).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Palette**<br>`palette`{#oregenerator-palette} | The ore blocks. Without one nothing is placed. | [Palette of blocks](#materialpalette) | `{"palette": []}` |
| **Chance style**<br>`chanceStyle`{#oregenerator-chanceStyle} | The noise that decides where ore is. `STATIC` scatters single blocks, smooth styles make veins. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "STATIC"}` |
| **Generate surface**<br>`generateSurface`{#oregenerator-generateSurface} | Lets the ore replace blocks of the ground layers too, not only the rock below. | `true` or `false` | `false` |
| **Threshold**<br>`threshold`{#oregenerator-threshold} | How much ore there is, from 0 (none) to 1 (everything in range). | Number, 0 to 1 | `0.5` |
| **Range**<br>`range`{#oregenerator-range} | The heights with this ore, counted from the bottom of the world. | [Range](/iris/studio/settings/values#range) | `{"min": 30, "max": 80}` |

## Values to choose from {#choices}

### Decorator, Part of {#values-decorationpart}

Used by [Decorator: Part of](#decorator-partOf).

| Value | What it does |
|---|---|
| `NONE` | On top of the ground. |
| `SHORE_LINE` | On the land next to water, such as sugar cane. |
| `SEA_SURFACE` | On the surface of the water, such as lily pads. |
| `SEA_FLOOR` | On the bottom of the sea, all of it under water. |
| `CEILING` | On the ceilings of caves and below overhangs. |
| `WALL` | On the walls of caves, pillars and galleries. Every open block beside a wall is one spot. Vines and lichen cling to the wall, chains point away from it, and full blocks stay as they are. A stack goes down along the wall and ends with `topPalette`. `forceBlock` and `slopeCondition` have no effect here. |

### Features of Minecraft, Steps {#values-decorationstep}

Used by [Features of Minecraft: Steps](/iris/studio/settings/structure-placement#importedfeaturecontrol-steps), [Features of Minecraft: Disabled steps](/iris/studio/settings/structure-placement#importedfeaturecontrol-disabledSteps).

| Value | What it does |
|---|---|
| `RAW_GENERATION` | The first step, before lakes. |
| `LAKES` | Lakes. |
| `LOCAL_MODIFICATIONS` | Geodes, icebergs and groups of dripstone. |
| `UNDERGROUND_STRUCTURES` | Features that Minecraft counts as underground structures. Structures themselves have a setting of their own. |
| `SURFACE_STRUCTURES` | Features that belong to structures on the surface. |
| `STRONGHOLDS` | Strongholds. |
| `UNDERGROUND_ORES` | Ores, also those of mods. |
| `UNDERGROUND_DECORATION` | Things in caves, such as glow lichen, sculk and cave plants. |
| `FLUID_SPRINGS` | Small springs of water and lava. |
| `VEGETAL_DECORATION` | Trees, grass, flowers, kelp and most other plants. |
| `TOP_LAYER_MODIFICATION` | Ice and snow on top of the ground. |

### Deposit, Biome scope {#values-depositbiomescope}

Used by [Deposit: Biome scope](#depositgenerator-biomeScope).

| Value | What it does |
|---|---|
| `SURFACE` | The biome on the surface above. |
| `CAVE` | The biome of the cave at that spot. |

### Deposit, Height distribution {#values-depositheightdistribution}

Used by [Deposit: Height distribution](#depositgenerator-heightDistribution).

| Value | What it does |
|---|---|
| `CLIPPED_UNIFORM` | Every height is equally likely. Heights outside the ground are cut off first, so none of the tries are lost. |
| `UNIFORM` | Every height is equally likely. A try that lands outside the ground is lost. |
| `TRIANGLE` | Heights in the middle are the most likely, those at the ends the least. A try that lands outside the ground is lost. |

### Deposit, Placement scope {#values-depositplacementscope}

Used by [Deposit: Placement scope](#depositgenerator-placementScope).

| Value | What it does |
|---|---|
| `TERRAIN` | In the ground below the surface. |
| `ABOVE_TERRAIN` | Only in solid blocks above the surface, such as rock overhangs. |
| `FULL_HEIGHT` | In solid blocks at any height of the world. |

### Deposit, Shape {#values-depositshape}

Used by [Deposit: Shape](#depositgenerator-shape).

| Value | What it does |
|---|---|
| `IRIS` | A clump with an exact number of blocks. |
| `VANILLA_ELLIPSOID` | Long, rounded veins like the ones of Minecraft. |
| `VANILLA_SCATTERED` | Loose single blocks, like the scattered ores of Minecraft. |

### Surface {#values-surface}

Used by [Entities: Surface](/iris/studio/settings/entities#surface).

| Value | What it does |
|---|---|
| `LAND` | Any ground. |
| `ANIMAL` | Ground where animals can spawn, such as grass, dirt and podzol. |
| `WATER` | In water. |
| `OVERWORLD` | On ground or in water. |
| `LAVA` | In lava. |
