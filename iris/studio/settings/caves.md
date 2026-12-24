---
title: "Settings: Caves"
description: "A cave design: tunnels, caverns, or a cave made of noise"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, caves"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A cave file describes one kind of cave. Dimensions, regions and biomes name it in their list of caves, so the same design can be used in several places.

Studio edits it in [Cave explorer](/iris/studio/62-cave-explorer). Every setting is also in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Caves and carving](/iris/15-caves-carving).

## Example {#example}

The file `caves/burrow.json`:

```json
{
  "tunnel": {"width": {"min": 5, "max": 9}},
  "cavern": {"size": {"min": 18, "max": 34}, "height": 14},
  "depth": {"min": -40, "max": 30},
  "allowFluid": true,
  "opensToSurface": false
}
```

| Line | What it says |
|---|---|
| [`tunnel`](#tunnel) | Winding tunnels, 5 to 9 blocks wide. |
| [`cavern`](#cavern) | Rooms 18 to 34 blocks across and up to 14 blocks high. |
| [`depth`](#depth) | The cave lies between Y -40 and Y 30. |
| [`allowFluid`](#allowFluid) | Water can fill its low parts. |
| [`opensToSurface`](#opensToSurface) | It never opens to the surface. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Tunnel**<br>`tunnel`{#tunnel} | Long winding tunnels. Leave it out for a cave without tunnels. | [Tunnel](#cavetunnel) | Not set |
| **Cavern**<br>`cavern`{#cavern} | Large open rooms. Leave it out for a cave without caverns. | [Cavern](#cavecavern) | Not set |
| **Depth**<br>`depth`{#depth} | The heights in the world where this cave can be. Leave it out to allow every height. | [Heights of a cave](#cavedepth) | Not set |
| **Fade**<br>`fade`{#fade} | Blocks over which the cave narrows to nothing at both ends of its depth range, 0 to 128. A range changes over about 256 blocks. | Number, 0 to 128 or [number that varies](#cavevalue) | `12` |
| **Surface clearance**<br>`surfaceClearance`{#surfaceClearance} | Blocks of rock kept between the cave and the surface, 0 to 128. Ignored when [`opensToSurface`](#opensToSurface) is set. A range changes over about 256 blocks. | Number, 0 to 128 or [number that varies](#cavevalue) | `8` |
| **Ceiling fade**<br>`ceilingFade`{#ceilingFade} | Blocks over which the cave closes under the rock it keeps, instead of ending in a flat ceiling, 0 to 128. Ignored where it opens to the surface. A range changes over about 256 blocks. | Number, 0 to 128 or [number that varies](#cavevalue) | `8` |
| **Opens to surface**<br>`opensToSurface`{#opensToSurface} | Let the cave cut through the surface, which makes entrances wherever it reaches the top. | `true` or `false` | `false` |
| **Biome**<br>`biome`{#biome} | Cave biome that paints this cave's walls. Leave out to use the cave biome of the place. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **Allow fluid**<br>`allowFluid`{#allowFluid} | Allow fluid pockets up to [`fluidLevel`](#fluidLevel). Use fluid to choose their contents. | `true` or `false` | `false` |
| **Fluid min depth below surface**<br>`fluidMinDepthBelowSurface`{#fluidMinDepthBelowSurface} | Minimum depth below the surface before this cave may hold fluid. | Whole number, 0 to 64 | `12` |
| **Fluid requires floor**<br>`fluidRequiresFloor`{#fluidRequiresFloor} | Allows fluid only in closed basins of up to 16 cells with a solid floor. | `true` or `false` | `true` |
| **Allow lava**<br>`allowLava`{#allowLava} | Fill carved cells up to and including [`lavaLevel`](#lavaLevel) with lava. This takes priority over pockets. | `true` or `false` | `true` |
| **Noise**<br>`noise`{#noise} | An existing noise profile with its original height units and object placement settings. Use in its own file. | [Noise cave](#caveprofile) | Not set |
| **Seed**<br>`seed`{#seed} | Stable seed offset for this design. When omitted the cave key determines the offset. | Whole number | Not set |
| **Priority**<br>`priority`{#priority} | At a crossing the highest priority shape supplies the biome and liquids. Ties follow the local list order. | Whole number | `0` |
| **Lava level**<br>`lavaLevel`{#lavaLevel} | The highest world height with lava. Leave it out to use the one of the dimension. | Whole number | Not set |
| **Fluid level**<br>`fluidLevel`{#fluidLevel} | Maximum world Y for fluid pockets. Omit to use the dimension fluid level. | Whole number | Not set |
| **Fluid**<br>`fluid`{#fluid} | The fluid in the pools of this cave. `DIMENSION` uses the fluid of the dimension. | `DIMENSION`, `WATER` or `LAVA`, see [what they do](#values-cave-cavefluid) | `DIMENSION` |

## Tunnel {#cavetunnel}

Long winding passages.

Used by [Tunnel](#tunnel).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#cavetunnel-width} | Tunnel width in blocks, 1 to 64. A range changes over about 1.5 horizontal spacings. | Number, 1 to 64 or [number that varies](#cavevalue) | `{"min": 4, "max": 7}` |
| **Height**<br>`height`{#cavetunnel-height} | Tunnel height in blocks, 1 to 64. A range without a style follows the width: low where the tunnel is narrow, tall where it is wide. Leave out for round tunnels. | Number, 1 to 64 or [number that varies](#cavevalue) | Not set |
| **Spacing**<br>`spacing`{#cavetunnel-spacing} | Blocks between neighboring tunnels. | [Distance between tunnels](#cavetunnelspacing) | The defaults of [Distance between tunnels](#cavetunnelspacing) |
| **Warp**<br>`warp`{#cavetunnel-warp} | Noise that bends the tunnels: zoom sets how often they turn, multiplier how many blocks they swing. A flat style keeps them straight. Leave out for a gentle bend that scales with spacing. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Vertical warp**<br>`verticalWarp`{#cavetunnel-verticalWarp} | How far the warp moves tunnels up and down, as a share of how far it swings them sideways, 0 to 1. 0 adds no rise and fall. A range changes over about 6 horizontal spacings. | Number, 0 to 1 or [number that varies](#cavevalue) | `0.5` |
| **Coverage**<br>`coverage`{#cavetunnel-coverage} | Where tunnels occur: a share of the underground from 0 to 1, or `{share, softness, style}`. Softness, 0 to 1, is how gradually tunnels thin out at the edge of an area, from abrupt dead ends to long tails; style is the noise that shapes the areas. Share and softness change over about 6 horizontal spacings as a range. Leave out to put tunnels everywhere. | Number or [share of tunnels](#cavetunnelcoverage) | Not set |

## Number that varies {#cavevalue}

A number, or a lowest and a highest number that change across the world. A noise style decides where.

Used on the page [Caves](/iris/studio/settings/caves).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#cavevalue-min} | The value where the noise is lowest. | Number | **Required.** Starts as `0` |
| **Max**<br>`max`{#cavevalue-max} | The value where the noise is highest. | Number | **Required.** Starts as `0` |
| **Style**<br>`style`{#cavevalue-style} | The noise that decides where the value is low or high, its zoom as written. Leave out and the cave picks a smooth noise for this key. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |

## Distance between tunnels {#cavetunnelspacing}

How far apart the tunnels are.

Used by [Tunnel: Spacing](#cavetunnel-spacing).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Horizontal**<br>`horizontal`{#cavetunnelspacing-horizontal} | Blocks between tunnels side by side. Larger gives longer, straighter and sparser tunnels. | Whole number, 16 to 512 | `96` |
| **Vertical**<br>`vertical`{#cavetunnelspacing-vertical} | Blocks between tunnels stacked above each other. Below horizontal keeps tunnels closer to level. | Whole number, 8 to 512 | `69` |

## Share of tunnels {#cavetunnelcoverage}

Where tunnels are: a number for the share, or an object with a share, a softness and a noise.

Used by [Tunnel: Coverage](#cavetunnel-coverage).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Share**<br>`share`{#cavetunnelcoverage-share} | Share of the underground that has tunnels, 0 to 1. A range changes over about 6 horizontal spacings. | Number, 0 to 1 or [number that varies](#cavevalue) | `1` |
| **Softness**<br>`softness`{#cavetunnelcoverage-softness} | How gradually tunnels thin out at the edge of an area, 0 for abrupt dead ends to 1 for long tails. | Number, 0 to 1 or [number that varies](#cavevalue) | `0.3` |
| **Style**<br>`style`{#cavetunnelcoverage-style} | The noise that shapes the areas with tunnels. Leave out for areas a few spacings across. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |

## Cavern {#cavecavern}

Large open rooms.

Used by [Cavern](#cavern).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Size**<br>`size`{#cavecavern-size} | Rough span of a room in blocks, 16 to 512. A range changes over about 4 room sizes. | Number, 16 to 512 or [number that varies](#cavevalue) | `56` |
| **Height**<br>`height`{#cavecavern-height} | Rough height of a room in blocks, 8 to 256. A range changes over about 4 room sizes. | Number, 8 to 256 or [number that varies](#cavevalue) | `22` |
| **Coverage**<br>`coverage`{#cavecavern-coverage} | Share of the underground that is cavern, 0 to 0.6. 0.1 gives scattered rooms, 0.3 joins them into halls. A range changes over about 4 room sizes; a min of 0 leaves areas without rooms. A range in size, height or roughness makes the share approximate. | Number, 0 to 0.6 or [number that varies](#cavevalue) | `0.1` |
| **Roughness**<br>`roughness`{#cavecavern-roughness} | Strength of the finer noise on room walls, 0 to 1. 0 gives smooth bubbles. Ignored with a style, and in rooms under about 20 blocks tall or across. A range changes over about 4 room sizes. | Number, 0 to 1 or [number that varies](#cavevalue) | `0.3` |
| **Style**<br>`style`{#cavecavern-style} | Noise that shapes the rooms. Scaled to size and height, so its zoom has no effect; a fracture stays in blocks. Detail under about 12 blocks is lost. Leave out for smooth rooms with rough walls. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Terraces**<br>`terraces`{#cavecavern-terraces} | Height in blocks of the level steps the floors rise in, 0 to 32. Floors stay level between steps, which gives lakes and buildings flat ground. Rooms lose up to one step of height. 0 leaves the floors sloped. | Whole number, 0 to 32 | `0` |
| **Pillars**<br>`pillars`{#cavecavern-pillars} | Rock columns left standing inside the rooms. Leave out for open rooms. | [Pillars](#cavepillars) | Not set |

## Pillars {#cavepillars}

Rock columns left standing inside caverns.

Used by [Cavern: Pillars](#cavecavern-pillars).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Spacing**<br>`spacing`{#cavepillars-spacing} | Rough distance between pillars in blocks, 6 to 256. A range changes over about 4 room sizes. | Number, 6 to 256 or [number that varies](#cavevalue) | `22` |
| **Thickness**<br>`thickness`{#cavepillars-thickness} | Rough thickness of a pillar at its middle, in blocks, 1 to 64. Pillars widen towards floor and ceiling. A range changes over about 4 room sizes. | Number, 1 to 64 or [number that varies](#cavevalue) | `4` |
| **Flare**<br>`flare`{#cavepillars-flare} | How many times more ground a pillar covers at floor and ceiling than at its middle, 1 to 16. 1 gives straight columns. A range changes over about 4 room sizes. | Number, 1 to 16 or [number that varies](#cavevalue) | `4` |
| **Vertical**<br>`vertical`{#cavepillars-vertical} | Blocks over which the pillars change with height, 8 to 512, so they lean, pinch and break off. Detail under about 12 blocks is lost. A range changes over about 4 room sizes. Leave out for columns that run straight from floor to ceiling. | Number, 8 to 512 or [number that varies](#cavevalue) | Not set |
| **Style**<br>`style`{#cavepillars-style} | Noise that places the pillars. Scaled to spacing, so its zoom has no effect; a fracture stays in blocks. Leave out for evenly scattered pillars. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Forms**<br>`forms`{#cavepillars-forms} | Silhouettes the pillars pick from. Each pillar measures the floor and ceiling where it stands. flare, vertical and style have no effect with forms. Leave out for round columns that widen into floor and ceiling. | List. Each entry: [pillar form](#cavepillarform) | Empty |
| **Chance**<br>`chance`{#cavepillars-chance} | Share of the places a pillar could stand in that have one, 0 to 1. A range from 0 leaves clearings. Needs forms. | Number, 0 to 1 or [number that varies](#cavevalue) | `1` |
| **Biome**<br>`biome`{#cavepillars-biome} | Cave biome that paints the pillars and the ground around them. Leave out to paint them like the rest of the room. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **Ring**<br>`ring`{#cavepillars-ring} | Blocks of floor and ceiling around a pillar that take its biome, 0 to 16. | Whole number, 0 to 16 | `2` |

## Pillar form {#cavepillarform}

One shape among the pillars of a cavern. Each pillar takes its own numbers from the ranges.

Used by [Pillars: Forms](#cavepillars-forms).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Shape**<br>`shape`{#cavepillarform-shape} | The shape of the pillar. | One of [21 values](#values-cavepillarshape) | **Required.** Starts as `COLUMN` |
| **Weight**<br>`weight`{#cavepillarform-weight} | How often this form is picked against the others that fit the room. | Whole number, 1 to 1000 | `1` |
| **Thickness**<br>`thickness`{#cavepillarform-thickness} | Thickness in blocks, 1 to 64. Leave out to use the thickness of the pillars. | Number, 1 to 64 or [number that varies](#cavevalue) | Not set |
| **Foot**<br>`foot`{#cavepillarform-foot} | Width at the floor against the middle, 0.2 to 8. | Number, 0.2 to 8 or [number that varies](#cavevalue) | `1.6` |
| **Head**<br>`head`{#cavepillarform-head} | Width at the ceiling against the middle, 0.2 to 8. | Number, 0.2 to 8 or [number that varies](#cavevalue) | `1.5` |
| **Lean**<br>`lean`{#cavepillarform-lean} | How far the pillar leans, as a share of its height, 0 to 1. | Number, 0 to 1 or [number that varies](#cavevalue) | `0` |
| **Roughness**<br>`roughness`{#cavepillarform-roughness} | How uneven the surface is, 0 to 1. | Number, 0 to 1 or [number that varies](#cavevalue) | `0.25` |
| **Min height**<br>`minHeight`{#cavepillarform-minHeight} | Lowest room, in blocks from floor to ceiling, this form stands in. | Whole number, 2 to 512 | `4` |
| **Max height**<br>`maxHeight`{#cavepillarform-maxHeight} | Highest room, in blocks from floor to ceiling, this form stands in. | Whole number, 2 to 512 | `512` |

## Heights of a cave {#cavedepth}

The world heights where a cave can be.

Used by [Depth](#depth).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#cavedepth-min} | Lowest world Y. A range changes over about 256 blocks. | Number or [number that varies](#cavevalue) | `16` |
| **Max**<br>`max`{#cavedepth-max} | Highest world Y. A range changes over about 256 blocks. | Number or [number that varies](#cavevalue) | `32` |

## Noise cave {#caveprofile}

A cave that is cut out of the rock by noise.

Used by [Biomes: Cave profile](/iris/studio/settings/biomes#caveProfile), [Noise](#noise), [Dimensions: Cave profile](/iris/studio/settings/dimensions#caveProfile), [Regions: Cave profile](/iris/studio/settings/regions#caveProfile).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#caveprofile-enabled} | Turns this noise cave on. | `true` or `false` | `false` |
| **Vertical range**<br>`verticalRange`{#caveprofile-verticalRange} | The heights where this cave can be, counted from the bottom of the world. | [Range](/iris/studio/settings/values#range) | `{"min": 0, "max": 384}` |
| **Vertical edge fade**<br>`verticalEdgeFade`{#caveprofile-verticalEdgeFade} | Over how many blocks the cave closes toward the ends of [`verticalRange`](#caveprofile-verticalRange), so that its floor and ceiling are not cut off flat. | Whole number, 0 to 128 | `20` |
| **Vertical edge fade strength**<br>`verticalEdgeFadeStrength`{#caveprofile-verticalEdgeFadeStrength} | How strongly the cave closes toward the ends of [`verticalRange`](#caveprofile-verticalRange). | Number, 0 to 1 | `0.18` |
| **Base density style**<br>`baseDensityStyle`{#caveprofile-baseDensityStyle} | The noise that makes the large open spaces. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS_DOUBLE"}` |
| **Detail density style**<br>`detailDensityStyle`{#caveprofile-detailDensityStyle} | The noise that adds small shapes to them. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Warp style**<br>`warpStyle`{#caveprofile-warpStyle} | The noise that bends the cave. | [Noise style](/iris/studio/settings/noise#generatorstyle) | The defaults of [Noise style](/iris/studio/settings/noise#generatorstyle) |
| **Base weight**<br>`baseWeight`{#caveprofile-baseWeight} | How strongly the noise of [`baseDensityStyle`](#caveprofile-baseDensityStyle) counts. | Number, 0 or more | `1` |
| **Detail weight**<br>`detailWeight`{#caveprofile-detailWeight} | How strongly the noise of [`detailDensityStyle`](#caveprofile-detailDensityStyle) counts. | Number, 0 or more | `0.35` |
| **Warp strength**<br>`warpStrength`{#caveprofile-warpStrength} | How many blocks the cave is bent. | Number, 0 or more | `0` |
| **Density threshold**<br>`densityThreshold`{#caveprofile-densityThreshold} | Up to which value the noise is cut away. A higher number opens more space. | [Range with noise](/iris/studio/settings/noise#styledrange) | [Filled in](#caveprofile-densityThreshold-default) |
| **Threshold bias**<br>`thresholdBias`{#caveprofile-thresholdBias} | A number taken off [`densityThreshold`](#caveprofile-densityThreshold), to close the whole cave a little. | Number, 0 to 1 | `0.16` |
| **Sample step**<br>`sampleStep`{#caveprofile-sampleStep} | How many blocks apart the cave is measured from top to bottom. | Whole number, 1 to 8 | `1` |
| **Adaptive sampling**<br>`adaptiveSampling`{#caveprofile-adaptiveSampling} | Measures only the places close to a wall in full detail. This takes less work. | `true` or `false` | `true` |
| **Adaptive sample step**<br>`adaptiveSampleStep`{#caveprofile-adaptiveSampleStep} | How careful [`adaptiveSampling`](#caveprofile-adaptiveSampling) is. A number below 8 makes it measure a little more in full detail. | Whole number, 2 to 4 | `2` |
| **Adaptive threshold margin**<br>`adaptiveThresholdMargin`{#caveprofile-adaptiveThresholdMargin} | How much more than needed [`adaptiveSampling`](#caveprofile-adaptiveSampling) measures in full detail. | Number, 0 to 1 | `0.04` |
| **Surface clearance**<br>`surfaceClearance`{#caveprofile-surfaceClearance} | How many blocks of ground stay above the cave. | Whole number, 0 to 64 | `4` |
| **Allow surface break**<br>`allowSurfaceBreak`{#caveprofile-allowSurfaceBreak} | Lets the cave open to the surface in some places. | `true` or `false` | `true` |
| **Surface break style**<br>`surfaceBreakStyle`{#caveprofile-surfaceBreakStyle} | The noise that decides where the cave can open to the surface. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX", "zoom": 0.08}` |
| **Surface break noise threshold**<br>`surfaceBreakNoiseThreshold`{#caveprofile-surfaceBreakNoiseThreshold} | How strong the noise of [`surfaceBreakStyle`](#caveprofile-surfaceBreakStyle) has to be for an opening. A higher number makes fewer of them. | Number, -1 to 1 | `0.62` |
| **Surface break depth**<br>`surfaceBreakDepth`{#caveprofile-surfaceBreakDepth} | How many blocks below the ground an opening starts. | Whole number, 0 to 64 | `18` |
| **Surface break threshold boost**<br>`surfaceBreakThresholdBoost`{#caveprofile-surfaceBreakThresholdBoost} | How much wider the cave gets inside an opening. | Number, 0 to 1 | `0.2` |
| **Object min depth below surface**<br>`objectMinDepthBelowSurface`{#caveprofile-objectMinDepthBelowSurface} | How many blocks below the ground the objects of cave biomes start. | Whole number, 0 to 64 | `6` |
| **Modules**<br>`modules`{#caveprofile-modules} | More layers of noise that add or remove space. | List. Each entry: [layer of a noise cave](#cavefieldmodule) | Empty |
| **Default object anchor**<br>`defaultObjectAnchor`{#caveprofile-defaultObjectAnchor} | Where objects sit in this cave when their placement does not say it: on the floor, on the ceiling or anywhere. | `PROFILE_DEFAULT`, `FLOOR`, `CEILING`, `CENTER` or `ANY`, see [what they do](/iris/studio/settings/object-placement#values-caveanchormode) | `FLOOR` |
| **Default object place mode**<br>`defaultObjectPlaceMode`{#caveprofile-defaultObjectPlaceMode} | How objects of cave biomes meet the ground when their placement leaves mode at `CENTER_HEIGHT`. `FAST_MIN_STILT` keeps them from floating. | One of [21 values](/iris/studio/settings/object-placement#values-objectplacemode) | Not set |
| **Anchor scan step**<br>`anchorScanStep`{#caveprofile-anchorScanStep} | How many blocks apart Iris looks for a floor or a ceiling for an object. | Whole number, 1 to 8 | `1` |
| **Anchor search attempts**<br>`anchorSearchAttempts`{#caveprofile-anchorSearchAttempts} | How many spots in a chunk Iris tries to find a place for an object. | Whole number, 1 to 64 | `6` |
| **Allow fluid**<br>`allowFluid`{#caveprofile-allowFluid} | Fills the cave with the fluid of the dimension below the fluid level. | `true` or `false` | `true` |
| **Fluid min depth below surface**<br>`fluidMinDepthBelowSurface`{#caveprofile-fluidMinDepthBelowSurface} | How many blocks below the ground fluid can start. | Whole number, 0 to 64 | `12` |
| **Fluid requires floor**<br>`fluidRequiresFloor`{#caveprofile-fluidRequiresFloor} | Allows fluid only over solid ground. | `true` or `false` | `true` |
| **Allow lava**<br>`allowLava`{#caveprofile-allowLava} | Puts lava into the lowest part of the cave. | `true` or `false` | `true` |

**Density threshold** starts as:{#caveprofile-densityThreshold-default}

```json
"densityThreshold": {
  "min": -0.2,
  "max": 0.2,
  "style": {"style": "CELLULAR_IRIS_DOUBLE"}
}
```

## Layer of a noise cave {#cavefieldmodule}

One more layer of noise that adds or removes space.

Used by [Noise cave: Modules](#caveprofile-modules).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Style**<br>`style`{#cavefieldmodule-style} | The noise of this layer. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS_DOUBLE"}` |
| **Weight**<br>`weight`{#cavefieldmodule-weight} | How strongly this layer counts. | Number, 0 or more | `1` |
| **Threshold**<br>`threshold`{#cavefieldmodule-threshold} | Moves the point at which this layer cuts rock away. | Number, -1 to 1 | `0` |
| **Vertical range**<br>`verticalRange`{#cavefieldmodule-verticalRange} | The heights where this layer works, counted from the bottom of the world. | [Range](/iris/studio/settings/values#range) | `{"min": 0, "max": 384}` |
| **Invert**<br>`invert`{#cavefieldmodule-invert} | Swaps open space and rock in this layer. | `true` or `false` | `false` |

## Values to choose from {#choices}

### Cave mode {#values-mode}

Used by [Biomes: Cave mode](/iris/studio/settings/biomes#caveMode), [Dimensions: Cave mode](/iris/studio/settings/dimensions#caveMode), [Regions: Cave mode](/iris/studio/settings/regions#caveMode).

| Value | What it does |
|---|---|
| `ADD` | Keep the inherited shapes and add this list. |
| `REPLACE` | Drop the inherited shapes and use only this list. |
| `DISABLE` | Drop the inherited shapes and ignore this list. |

### Pillar form, Shape {#values-cavepillarshape}

Used by [Pillar form: Shape](#cavepillarform-shape).

| Value | What it does |
|---|---|
| `COLUMN` | A round column that widens into the floor by foot and into the ceiling by head. |
| `HEXAGONS` | A bundle of six-sided columns that step down away from the middle, like cooled basalt. |
| `CONE` | Wide on the floor and thin at the ceiling. |
| `HOURGLASS` | Pinched halfway up, wide at floor and ceiling. |
| `STALAGMITE` | A spike standing on the floor that stops short of the ceiling. |
| `STALACTITE` | A spike hanging from the ceiling that stops short of the floor. |
| `JAWS` | A spike from the floor and one from the ceiling that almost meet. |
| `HOODOO` | A banded stem under a wide capstone, free of the ceiling. head is the width of the capstone. |
| `UMBRELLA` | A column whose top opens into the ceiling like an umbrella. head is the width of the umbrella. |
| `CHIMNEY` | A hollow vent with openings at its foot and an open top. |
| `TWISTED` | Two to four strands wound around each other. |
| `ROOTED` | A trunk on spreading legs. A head above 1 also branches it into the ceiling. |
| `BLADE` | A thin standing fin with a ragged top. |
| `ARCH` | A free arch with both ends on the floor. |
| `BROKEN` | A snapped column: a stump, a stub above it and the fallen piece on the floor. |
| `TIERED` | Bells stacked on each other, each widest at its rim. |
| `BEADED` | A string of round beads. |
| `CLUSTER` | A group of thin columns and spikes of different heights. |
| `SPIRAL` | A thin core with a ramp winding up around it. |
| `CURTAIN` | A wavy sheet hanging from the ceiling. |
| `SHARDS` | Pointed crystals leaning out of one spot on the floor, some with a twin on the ceiling. |

### Fluid {#values-cave-cavefluid}

Used by [Fluid](#fluid).

| Value | What it does |
|---|---|
| `DIMENSION` | The fluid palette of the dimension. |
| `WATER` | Water, whatever the dimension uses. |
| `LAVA` | Lava, whatever the dimension uses. |
