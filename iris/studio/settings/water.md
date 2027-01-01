---
title: "Settings: Rivers, ponds and lakes"
description: "Rivers, ponds and lakes of a dimension"
published: true
date: 2027-01-01T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, water"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

These settings belong to `hydrology` in a [dimension](/iris/studio/settings/dimensions#hydrology). They decide where rivers run, how wide they are, and where ponds and lakes form.

How it works in the world is on [Hydrology](/iris/36-rivers).

## Water of the dimension {#hydrology}

Water for this dimension: rivers and streams that follow the drainage of the terrain, ponds and lakes at every height, and underground water.

Used by [Dimensions: Hydrology](/iris/studio/settings/dimensions#hydrology).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrology-enabled} | Turns rivers, streams, ponds, lakes and underground water on for this dimension. | `true` or `false` | `false` |
| **Density**<br>`density`{#hydrology-density} | How much of the water to keep. 0.5 keeps half of the rivers, ponds, lakes and underground water, without changing how large they are. | Number, 0 to 1 | `1` |
| **Climate**<br>`climate`{#hydrology-climate} | Wet and dry zones that decide where streams and ponds gather. Within a wet zone the configured density applies unchanged. | [Wet and dry zones](#hydrologyclimate) | The defaults of [Wet and dry zones](#hydrologyclimate) |
| **Drainage**<br>`drainage`{#hydrology-drainage} | How water drains across the terrain before rivers and ponds are placed. | [Where rain runs](#hydrologydrainage) | The defaults of [Where rain runs](#hydrologydrainage) |
| **Tiers**<br>`tiers`{#hydrology-tiers} | Size classes of flowing water, from the smallest stream to the largest river. Each channel takes the largest tier whose minimum catchment it reaches. | List. Each entry: [river size](#hydrologytier) | [Filled in](#hydrology-tiers-default) |
| **Ponds**<br>`ponds`{#hydrology-ponds} | Standing water above sea level: natural hollows, seeded cups and dams. | [Ponds](#hydrologyponds) | `{"fluid": "water"}` |
| **Lakes**<br>`lakes`{#hydrology-lakes} | Large lakes that fill the biggest hollows in the terrain. | [Lakes](#hydrologylakes) | The defaults of [Lakes](#hydrologylakes) |
| **Deformation**<br>`deformation`{#hydrology-deformation} | How the ground around water is reshaped. | [Shaping the ground around water](#hydrologydeformation) | The defaults of [Shaping the ground around water](#hydrologydeformation) |
| **Underground**<br>`underground`{#hydrology-underground} | Sea inlets on the coast, and pools and springs in caves. | [Water at the coast and below ground](/iris/studio/settings/water-underground#hydrologyunderground) | The defaults of [Water at the coast and below ground](/iris/studio/settings/water-underground#hydrologyunderground) |
| **Fluids**<br>`fluids`{#hydrology-fluids} | Named fluids that tiers, ponds, cave pools and hydrology policies fill their water with. | List. Each entry: [fluid](#fluidprofile) | One entry with its defaults |
| **Prefetch rings**<br>`prefetchRings`{#hydrology-prefetchRings} | How far ahead Iris plans the water, in rings of 512 by 512 blocks around the area that is being generated. | Whole number, 0 to 4 | `1` |
| **Persist**<br>`persist`{#hydrology-persist} | Saves finished water plans with the world, so they are not planned again after a restart. | `true` or `false` | `true` |

**Tiers** starts as:{#hydrology-tiers-default}

```json
"tiers": [
  {},
  {
    "name": "river",
    "minCatchment": 20000,
    "halfWidth": [2, 8],
    "depthRatio": 0.45,
    "inset": 2,
    "bankBand": 32
  },
  {
    "name": "major",
    "minCatchment": 320000,
    "halfWidth": [8, 16],
    "depthRatio": 0.5,
    "inset": 3,
    "bankBand": 48
  }
]
```

## Wet and dry zones {#hydrologyclimate}

Wet and dry zones across the dimension. A noise field splits the land into zones: wet zones keep the rainfall and pond density of their biome, dry zones lose them. Streams and ponds then cluster in the wet zones instead of reaching every hill, and a river that rises in a wet zone still flows on through dry land.

Used by [Water of the dimension: Climate](#hydrology-climate).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrologyclimate-enabled} | Turns wet and dry zones on. When off, rainfall and pond density follow the hydrology policies alone. | `true` or `false` | `false` |
| **Style**<br>`style`{#hydrologyclimate-style} | Noise that lays out the zones. Land where its value is below dryness is dry. A larger zoom makes larger zones. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX", "zoom": 24}` |
| **Dryness**<br>`dryness`{#hydrologyclimate-dryness} | Noise value below which land is dry. 0 keeps all land wet, and higher values dry out more of it. | Number, 0 to 1 | `0.5` |
| **Transition**<br>`transition`{#hydrologyclimate-transition} | Width of the noise band over which rainfall fades from dry to wet. 0 gives sharp zone edges. | Number, 0 to 1 | `0.1` |
| **Dry rainfall**<br>`dryRainfall`{#hydrologyclimate-dryRainfall} | Share of the area's rainfall and pond density kept in dry zones. 0 lets dry zones start no streams or ponds of their own. | Number, 0 to 1 | `0` |

## Where rain runs {#hydrologydrainage}

How water drains across the terrain. Hollows fill until they spill, every column gets a downhill path to the sea, and flow gathers into channels.

Used by [Water of the dimension: Drainage](#hydrology-drainage).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Fill epsilon**<br>`fillEpsilon`{#hydrologydrainage-fillEpsilon} | Height step in blocks added across filled flats, so water on level ground still has a downhill path. | Number, 0.00001 to 0.1 | `0.001` |
| **Breach depth**<br>`breachDepth`{#hydrologydrainage-breachDepth} | Hollows deeper than this many blocks are drained by a cut through their lowest rim instead of filling with water. | Whole number, 0 to 256 | `24` |
| **Wetness thinning**<br>`wetnessThinning`{#hydrologydrainage-wetnessThinning} | Removes some stream heads in dry areas, so dry biomes have fewer streams than wet ones. | `true` or `false` | `true` |
| **Min head keep**<br>`minHeadKeep`{#hydrologydrainage-minHeadKeep} | Smallest share of stream heads kept in the driest areas when wetness thinning is on. | Number, 0 to 1 | `0.25` |
| **Head relief**<br>`headRelief`{#hydrologydrainage-headRelief} | A stream only starts where the ground falls by at least this many blocks within 64 blocks downhill, so level ground does not sprout streams. 0 lets streams start anywhere. | Number, 0 to 64 | `1` |
| **Saturation catchment**<br>`saturationCatchment`{#hydrologydrainage-saturationCatchment} | Catchment in square blocks at which flow stops growing, which caps the width of rivers far downstream. | Number, 1024 or more | `4194304` |

## River size {#hydrologytier}

One size of flowing water, from a brook to a wide river. Iris calls it a tier. The more land drains into a river, the wider it gets.

Used by [Water of the dimension: Tiers](#hydrology-tiers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#hydrologytier-name} | Channel type of this tier for locate, maps and history: stream, river or major (also `major_river`). Any other name takes the type of its rank by [`minCatchment`](#hydrologytier-minCatchment) instead: the lowest tier is a stream, the highest a major river and any between are rivers. Configuration error messages also use the name. | `stream`, `river`, `major` or `major_river`, or another name | **Required.** Starts as `stream` |
| **Fluid**<br>`fluid`{#hydrologytier-fluid} | Name of the fluid profile that fills this tier's channels. | A name from `hydrology.fluids.name` | **Required.** Starts as `water` |
| **Min catchment**<br>`minCatchment`{#hydrologytier-minCatchment} | Upstream catchment in square blocks a channel needs to belong to this tier. | Number, 0 or more | `1500` |
| **Half width**<br>`halfWidth`{#hydrologytier-halfWidth} | Smallest and largest half-width of the water surface in blocks, written as \[min, max\]. The largest is at most 64. With riverbed enabled it is the half-width of the whole bed. | List of numbers, at least 2 | `[0.5, 2]` |
| **Width factor**<br>`widthFactor`{#hydrologytier-widthFactor} | How fast the half-width grows from its smallest value, per unit of the square root of catchment divided by 2500. | Number, 0 to 16 | `1` |
| **Depth ratio**<br>`depthRatio`{#hydrologytier-depthRatio} | Water depth at the middle of the channel as a fraction of the half-width. Every channel is at least one block deep. | Number, 0.05 to 2 | `0.4` |
| **Inset**<br>`inset`{#hydrologytier-inset} | Blocks the water surface sits below the ground it flows through. | Whole number, 0 to 16 | `1` |
| **Cascades**<br>`cascades`{#hydrologytier-cascades} | Groups the drops of a run into step-pools: the drops within 2.5 to 5 channel widths, from 6 to 32 blocks, join into one step. A step that starts with a cascade is at most [`waterfallMinDrop`](#hydrologytier-waterfallMinDrop) plus 2 blocks, and that limit ends the group early on steep ground. A step that starts with a waterfall is that waterfall plus the small drops it gathers below it. When false, drops are spread into a gentler slope where the terrain allows, including the step where a channel joins lower water; drops that cannot be spread, such as a junction right below a pond outlet, stay as small cascades below the waterfall minimum. | `true` or `false` | `true` |
| **Waterfall min drop**<br>`waterfallMinDrop`{#hydrologytier-waterfallMinDrop} | Smallest drop in blocks that becomes a waterfall. | Whole number, 2 to 64 | `6` |
| **Step height**<br>`stepHeight`{#hydrologytier-stepHeight} | Smallest step in blocks between this tier's water surfaces. 2 keeps channel surfaces on every second height above the sea. 1 lets a channel fall one block at a time and works best with cascades false, which spreads drops into a gentle slope. Minecraft fills the inner corners of a one-block step with sources, so such a step runs straight along the block grid or in long stairs. Falls and plunge pools are unchanged. Ponds and lakes always use 2. A tier cannot use a larger step than the next larger tier. | Whole number, 1 to 2 | `2` |
| **Bank band**<br>`bankBand`{#hydrologytier-bankBand} | Width in blocks of the band beside the water where the ground is reshaped into banks. 0 leaves the ground beside the channel as it is. | Whole number, 0 to 64 | `0` |
| **Bank style**<br>`bankStyle`{#hydrologytier-bankStyle} | Shape of the banks inside the bank band. | `SMOOTH`, `LINEAR`, `CONCAVE`, `TERRACED` or `CLIFF`, see [what they do](#values-bankstyle) | `SMOOTH` |
| **Width variation**<br>`widthVariation`{#hydrologytier-widthVariation} | How much the half-width swings along the channel, as a share of it: narrow runs and wide pools every 50 to 150 blocks. 0 keeps the width the catchment gives. | Number, 0 to 0.6 | `0` |
| **Bend asymmetry**<br>`bendAsymmetry`{#hydrologytier-bendAsymmetry} | How different the two banks of a bend are. The outside of a bend gets a steeper bank and the deepest water, the inside a gentler bank, shallow water and a wider floodplain. 0 makes both banks alike. | Number, 0 to 1 | `0` |
| **Floodplain**<br>`floodplain`{#hydrologytier-floodplain} | Width in blocks of the flat ground one block above the water between the channel and its bank band. [`bendAsymmetry`](#hydrologytier-bendAsymmetry) widens it on the inside of bends and narrows it on the outside. The bank band, the floodplain and their widening on bends together reach at most 64 blocks. 0 means no floodplain. | Whole number, 0 to 32 | `0` |
| **Edge**<br>`edge`{#hydrologytier-edge} | How the channel finds the edge of its water. `LINE` keeps the half-width strip, `CONTOUR` lets the water spread over low ground beside it so the shoreline follows the land. With `CONTOUR` the ground beside the water is shaped by contour, not by [`bankBand`](#hydrologytier-bankBand) and [`bankStyle`](#hydrologytier-bankStyle). | `LINE` or `CONTOUR`, see [what they do](#values-channeledge) | `LINE` |
| **Contour**<br>`contour`{#hydrologytier-contour} | How far the water spreads and the ground is lowered beside a channel with edge `CONTOUR`. | [Water that follows the ground](#hydrologycontour) | The defaults of [Water that follows the ground](#hydrologycontour) |
| **Bed**<br>`bed`{#hydrologytier-bed} | The shape of the bed under the water. | [Bed of a channel](#hydrologybed) | The defaults of [Bed of a channel](#hydrologybed) |
| **Cover cuts**<br>`coverCuts`{#hydrologytier-coverCuts} | Paints the ground this tier's channels cut away with the layers the uncut slope would have had, so a lowered bank keeps its grass instead of turning to the steep-slope layers the cut exposes. | `true` or `false` | `false` |
| **Clean shores**<br>`cleanShores`{#hydrologytier-cleanShores} | Floods ground one block wide that stands between two sides of the water beside this tier's channels, so a ragged shore leaves no thin strips. Single blocks in the water are flooded without it too. | `true` or `false` | `false` |
| **Bars**<br>`bars`{#hydrologytier-bars} | Gravel bars on the inner bank of bends. Needs edge `CONTOUR`. | [Gravel bars](#hydrologybars) | The defaults of [Gravel bars](#hydrologybars) |
| **Riverbed**<br>`riverbed`{#hydrologytier-riverbed} | A wide dry bed with narrower water and side arms winding through it. Needs edge `CONTOUR`. | [Dry riverbed](#hydrologyriverbed) | The defaults of [Dry riverbed](#hydrologyriverbed) |
| **Rocks**<br>`rocks`{#hydrologytier-rocks} | Rock groups at the water's edge. Needs edge `CONTOUR`. | [Rocks in the water](#hydrologyrocks) | The defaults of [Rocks in the water](#hydrologyrocks) |
| **Falls**<br>`falls`{#hydrologytier-falls} | Waterfalls that break over rough rock instead of dropping in one flat sheet. Needs edge `CONTOUR`. | [Broken waterfalls](#hydrologyfalls) | The defaults of [Broken waterfalls](#hydrologyfalls) |
| **Valley**<br>`valley`{#hydrologytier-valley} | A wide valley around the channel. Needs edge `CONTOUR`. | [River valley](#hydrologyvalley) | The defaults of [River valley](#hydrologyvalley) |
| **Source**<br>`source`{#hydrologytier-source} | How the channel begins at its source. | [Source of a river](#hydrologysource) | The defaults of [Source of a river](#hydrologysource) |
| **Meander**<br>`meander`{#hydrologytier-meander} | How the channel bends along its course. | [Bends](#hydrologymeander) | The defaults of [Bends](#hydrologymeander) |
| **Estuary**<br>`estuary`{#hydrologytier-estuary} | How the channel widens into an estuary where it reaches the sea. | [River mouth](#hydrologyestuary) | The defaults of [River mouth](#hydrologyestuary) |
| **Delta**<br>`delta`{#hydrologytier-delta} | How the estuary splits into delta channels across low coastal ground. | [Delta](#hydrologydelta) | The defaults of [Delta](#hydrologydelta) |
| **Materials**<br>`materials`{#hydrologytier-materials} | Blocks painted on the bed, shore and banks of this tier. | [Blocks around water](#hydrologymaterials) | The defaults of [Blocks around water](#hydrologymaterials) |
| **Decorators**<br>`decorators`{#hydrologytier-decorators} | Plants for this tier's channels, written like biome decorators. `partOf` chooses where each one grows: `SEA_FLOOR` on the bed under water (seagrass, kelp, coral; never taller than the water depth minus one, and only where the water is at least two blocks deep), `SEA_SURFACE` on still water (lily pads; never on falls, cascades or flowing water) and `SHORE_LINE` on the dry banks and shore beside the water (reeds, sugar cane, ferns). Nothing grows in lava. Empty by default. | List. Each entry: [decorator](/iris/studio/settings/surface#decorator) | Empty |

## Water that follows the ground {#hydrologycontour}

How water spreads over the ground next to a channel with the edge `CONTOUR`, and how far that ground is lowered.

Used by [River size: Contour](#hydrologytier-contour).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Spread**<br>`spread`{#hydrologycontour-spread} | How far past the channel line the water may spread over low ground, as a multiple of the half-width. | Number, 1 to 3 | `1.35` |
| **Wobble**<br>`wobble`{#hydrologycontour-wobble} | Slow swing of each shoreline in and out along the channel, as a share of the half-width. | Number, 0 to 1 | `0.2` |
| **Roughness**<br>`roughness`{#hydrologycontour-roughness} | How broken the shoreline and the first blocks of bank are along rough stretches, in blocks. Calm stretches between them and the ground further away stay smooth. | Number, 0 to 3 | `0` |
| **Cut reach**<br>`cutReach`{#hydrologycontour-cutReach} | Blocks beside the spread over which the lowered ground eases back into the natural slope. | Number, 0 to 32 | `6` |
| **Cut reach per width**<br>`cutReachPerWidth`{#hydrologycontour-cutReachPerWidth} | Blocks added to [`cutReach`](#hydrologycontour-cutReach) per block of half-width, so wide channels ease out further. The contour spread, the cut reach and the floodplain reach at most 64 blocks from the water. | Number, 0 to 8 | `2.5` |

## Bed of a channel {#hydrologybed}

The shape of a channel's bed under the water.

Used by [River size: Bed](#hydrologytier-bed).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Shape**<br>`shape`{#hydrologybed-shape} | Cross-section of the bed. | `BOWL` or `SHALLOW`, see [what they do](#values-bedshape) | `BOWL` |
| **Noise**<br>`noise`{#hydrologybed-noise} | Extra unevenness of the bed in blocks, so the floor is not one smooth curve. The bed always stays at least one block under the water. | Number, 0 to 4 | `0` |

## Gravel bars {#hydrologybars}

Flat banks of gravel on the inside of bends. They need the edge `CONTOUR`.

Used by [River size: Bars](#hydrologytier-bars).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrologybars-enabled} | Lays bars on the inner bank of this tier's bends. | `true` or `false` | `false` |
| **Min half width**<br>`minHalfWidth`{#hydrologybars-minHalfWidth} | Narrowest channel half-width in blocks that gets bars. | Number, 1 to 32 | `4` |
| **Reach**<br>`reach`{#hydrologybars-reach} | How far into the channel a bar reaches on the sharpest bends, as a share of the half-width. | Number, 0 to 0.8 | `0.55` |

## Dry riverbed {#hydrologyriverbed}

A wide dry bed with a narrower stream that winds through it. `halfWidth` of the tier is half the width of the whole bed.

Used by [River size: Riverbed](#hydrologytier-riverbed).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrologyriverbed-enabled} | Gives this tier's channels a bed wider than their water. | `true` or `false` | `false` |
| **Water**<br>`water`{#hydrologyriverbed-water} | Share of the bed's width the water fills. | Number, 0.1 to 1 | `0.3` |
| **Lean**<br>`lean`{#hydrologyriverbed-lean} | How far the water moves to the outside of a bend, which leaves the inside dry. 0 keeps it in the middle. | Number, 0 to 1 | `0.65` |
| **Wander**<br>`wander`{#hydrologyriverbed-wander} | How far the water wanders across the bed on its own, on straight stretches too. | Number, 0 to 1 | `0.3` |
| **Variation**<br>`variation`{#hydrologyriverbed-variation} | How much the width of the water changes along the river. 0 keeps one width. | Number, 0 to 1 | `0.45` |
| **Arms**<br>`arms`{#hydrologyriverbed-arms} | How many side arms leave the water and join it again further down, with an island between. 0 makes none. Steep and narrow stretches never have any. | Number, 0 to 1 | `0.6` |
| **Arm size**<br>`armSize`{#hydrologyriverbed-armSize} | Width of the side arms as a share of the main water, written as \[min, max\]. | List of numbers, at least 2 | `[0.2, 0.5]` |
| **Overgrown**<br>`overgrown`{#hydrologyriverbed-overgrown} | Share of the high, dry parts of the bed that carry the bank blocks and their plants. The rest stays bare. | Number, 0 to 1 | `0.4` |

## Rocks in the water {#hydrologyrocks}

Groups of rocks at the water's edge, standing on the bed and half sunk into the bank. They gather along rough stretches of the channel, stay off the inside of bends and never close the channel. Painted with the rock blocks of the tier's materials. Needs edge `CONTOUR`.

Used by [River size: Rocks](#hydrologytier-rocks).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrologyrocks-enabled} | Places rock groups along this tier's channels. | `true` or `false` | `false` |
| **Density**<br>`density`{#hydrologyrocks-density} | Chance of a rock group every 34 blocks along a rough stretch. A group is a big outcrop, a low ledge along the bank or a few loose stones. | Number, 0 to 1 | `0.6` |
| **Size**<br>`size`{#hydrologyrocks-size} | Size of the rocks in blocks. Loose stones stay well below it, the main rock of an outcrop is up to twice as large to each side. | Number, 1 to 6 | `3` |

## Broken waterfalls {#hydrologyfalls}

Breaks waterfalls over rough rock. The water drops from slab to slab at different depths and heights instead of in one flat sheet, dry rocks split it, and broken rock stands beside the fall and at its foot. Applies to every drop of at least `waterfallMinDrop` blocks. Painted with the rock blocks of the tier's materials. Needs edge `CONTOUR`.

Used by [River size: Falls](#hydrologytier-falls).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrologyfalls-enabled} | Breaks this tier's waterfalls over rough rock. | `true` or `false` | `false` |
| **Run**<br>`run`{#hydrologyfalls-run} | Blocks a waterfall stretches along the river for every block it drops. 0 keeps the water falling straight down, 1 makes a long cascade. | Number, 0 to 2 | `0.6` |
| **Size**<br>`size`{#hydrologyfalls-size} | Width in blocks of the rock slabs the water breaks over. | Number, 1.5 to 6 | `2.4` |
| **Rocks**<br>`rocks`{#hydrologyfalls-rocks} | Share of the slabs at the sides of the water that stand dry above it. The middle of the water always stays open. | Number, 0 to 1 | `0.4` |

## River valley {#hydrologyvalley}

A valley around the channel: flat ground beside the water, then sides that rise into the natural land. It grows with the channel and narrows where the channel is steep. Replaces the tier's floodplain and the cut reach of contour. Needs edge `CONTOUR`.

Used by [River size: Valley](#hydrologytier-valley).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrologyvalley-enabled} | Gives this tier's channels a valley. | `true` or `false` | `false` |
| **Plain**<br>`plain`{#hydrologyvalley-plain} | Blocks of flat ground beside the narrowest channel. | Number, 0 to 32 | `4` |
| **Plain per width**<br>`plainPerWidth`{#hydrologyvalley-plainPerWidth} | Blocks of flat ground added per block of half-width. | Number, 0 to 4 | `1.2` |
| **Slope**<br>`slope`{#hydrologyvalley-slope} | Blocks the valley sides rise per block. Beside steep channels they are up to 3.5 times as steep. | Number, 0.05 to 2 | `0.24` |
| **Variation**<br>`variation`{#hydrologyvalley-variation} | How much the flat ground and the steepness of the sides change along the channel. 0 keeps one shape. | Number, 0 to 1 | `0.5` |
| **Outer slope**<br>`outerSlope`{#hydrologyvalley-outerSlope} | Blocks the ground falls per block where the land beside the channel lies below the water and is filled up to it. | Number, 0.05 to 2 | `0.22` |
| **Reach**<br>`reach`{#hydrologyvalley-reach} | Blocks from the bed over which the valley eases back into the natural land. | Number, 4 to 128 | `30` |
| **Reach per width**<br>`reachPerWidth`{#hydrologyvalley-reachPerWidth} | Blocks added to reach per block of half-width. The valley reaches at most 128 blocks. | Number, 0 to 8 | `4` |

## Source of a river {#hydrologysource}

How a channel begins at its source.

Used by [River size: Source](#hydrologytier-source).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Growth**<br>`growth`{#hydrologysource-growth} | Blocks over which a channel grows to its full width after starting in a small spring pool. Above 24 it keeps growing past the places where smaller channels join it. | Whole number, 8 to 320 | `24` |
| **Min length**<br>`minLength`{#hydrologysource-minLength} | Shortest channel in blocks, from its source to the edge of the channel it joins. Shorter ones are left out. 0 keeps every channel. | Whole number, 0 to 320 | `0` |

## Bends {#hydrologymeander}

How a channel bends. With the shape `SINE` only shape counts, the other settings are for `KINOSHITA` and `WINDING`.

Used by [River size: Meander](#hydrologytier-meander).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Shape**<br>`shape`{#hydrologymeander-shape} | The curve the bends follow. | `SINE`, `KINOSHITA` or `WINDING`, see [what they do](#values-meandershape) | `SINE` |
| **Angle**<br>`angle`{#hydrologymeander-angle} | Largest angle in degrees between the channel and its valley. Higher makes tighter loops. | Number, 10 to 85 | `72` |
| **Wavelength**<br>`wavelength`{#hydrologymeander-wavelength} | Length of one full pair of bends, in channel widths. | Number, 2 to 40 | `11` |
| **Irregularity**<br>`irregularity`{#hydrologymeander-irregularity} | Random spread of each bend's length and size, so no two bends match. | Number, 0 to 1 | `0.45` |
| **Skew**<br>`skew`{#hydrologymeander-skew} | How far each bend leans downstream. | Number, -0.2 to 0.2 | `0.03` |
| **Fatness**<br>`fatness`{#hydrologymeander-fatness} | How much each bend fattens at its apex. | Number, -0.2 to 0.2 | `0.06` |
| **Steep slope**<br>`steepSlope`{#hydrologymeander-steepSlope} | Valley gradient, in blocks of drop per block, at which the bends shrink to about 30% of their size. Steeper channels run straighter. | Number, 0.001 to 0.5 | `0.08` |
| **Smoothing**<br>`smoothing`{#hydrologymeander-smoothing} | Only for `WINDING`. Share of the bend length over which the valley line is smoothed before it bends. 0 keeps every turn of the drainage path, higher gives calmer and longer curves. | Number, 0 to 0.5 | `0.22` |
| **Bend length**<br>`bendLength`{#hydrologymeander-bendLength} | Only for `WINDING`. Shortest and longest pair of bends in blocks, written as \[min, max\], whatever the channel width asks for. | List of numbers, at least 2 | `[38, 230]` |

## River mouth {#hydrologyestuary}

Where a channel reaches the sea it widens into an estuary: water at sea level that holds the sea's own fluid, so the sea's surface layers and ice continue across it.

Used by [River size: Estuary](#hydrologytier-estuary).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Length**<br>`length`{#hydrologyestuary-length} | Most blocks upstream of the mouth the estuary reaches. It stops where the lower bank rises more than `deformation.maxFill` blocks above sea level. 0 ends the channel in a plain mouth. | Whole number, 0 to 256 | `48` |
| **Flare**<br>`flare`{#hydrologyestuary-flare} | Half-width at the mouth of a full-length estuary as a multiple of the channel's own half-width. The channel widens slowly at first and fastest near the mouth while its depth tapers to one block there; an estuary cut short by higher banks widens less. The half-width never passes 64. 1 keeps the channel's width. | Number, 1 to 4 | `2.5` |

## Delta {#hydrologydelta}

Where a channel's estuary crosses low coastal ground it can split into a delta: extra channels at sea level that branch from the estuary and fan out to the sea on both sides of it.

Used by [River size: Delta](#hydrologytier-delta).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Channels**<br>`channels`{#hydrologydelta-channels} | Channels that branch from each estuary of this tier: 0 for no delta, or 2 to 4. Each has the half-width of the channel where its estuary starts divided by the square root of this count. A delta channel is left out where it would cross ground more than `deformation.maxFill` blocks above sea level, a pond or lake, or another channel, or where it does not reach the sea within length blocks; sea inlets keep clear of delta channels. | Whole number: `0`, `2`, `3` or `4` | `0` |
| **Spread degrees**<br>`spreadDegrees`{#hydrologydelta-spreadDegrees} | Largest angle in degrees between a delta channel and its estuary. The channels share the angles up to this value on both sides of the estuary, each turned a little at random, and bend gently back toward the sea. | Number, 10 to 80 | `35` |
| **Length**<br>`length`{#hydrologydelta-length} | Most blocks a delta channel runs from its estuary before it reaches the sea. This length, plus the tier's `halfWidth` max, plus `bankBand`, plus 3 must not exceed 512. | Whole number, 8 to 384 | `64` |

## Blocks around water {#hydrologymaterials}

The blocks of the bottom and the banks. Where you leave one out, the ground of the biome stays.

Used by [Ponds: Materials](#hydrologyponds-materials), [River size: Materials](#hydrologytier-materials).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Bed**<br>`bed`{#hydrologymaterials-bed} | Palette painted on the ground under the water. Leave unset to keep the biome's layers. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Shore**<br>`shore`{#hydrologymaterials-shore} | Palette painted on the strip of ground along the water's edge. Leave unset to keep the biome's layers. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Shore depth**<br>`shoreDepth`{#hydrologymaterials-shoreDepth} | Layers of the shore palette painted downward from the surface, in blocks. | Whole number, 1 to 8 | `2` |
| **Bank**<br>`bank`{#hydrologymaterials-bank} | Palette painted on the reshaped banks beyond the shore. Leave unset to keep the biome's layers. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Rock**<br>`rock`{#hydrologymaterials-rock} | Palette of the rock groups at the water's edge. Leave unset to build them from the bed palette. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Allow gravity blocks**<br>`allowGravityBlocks`{#hydrologymaterials-allowGravityBlocks} | Allows sand, gravel and other falling blocks in the bed, shore and banks. When false, falling blocks are kept away from the water so nothing can collapse into it. | `true` or `false` | `true` |

## Ponds {#hydrologyponds}

Standing water above sea level. Ponds fill natural hollows, seeded cups and optional dams, each with its own level, so ponds sit at many heights and streams link them into chains. Lakes take their freeboard, [`dryDrawdown`](#hydrologyponds-dryDrawdown), shore roundness, materials, decorators and fluid from here as well.

Used by [Water of the dimension: Ponds](#hydrology-ponds).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Fluid**<br>`fluid`{#hydrologyponds-fluid} | Name of the fluid profile that fills ponds and lakes. | A name from `hydrology.fluids.name` | **Required.** Starts as `water` |
| **Natural**<br>`natural`{#hydrologyponds-natural} | Ponds that fill hollows already present in the terrain. | [Ponds in hollows](#pondnatural) | The defaults of [Ponds in hollows](#pondnatural) |
| **Seeded**<br>`seeded`{#hydrologyponds-seeded} | Ponds cut into the terrain as bowls where the land has few hollows of its own. | [Ponds that are dug](#pondseeded) | The defaults of [Ponds that are dug](#pondseeded) |
| **Dams**<br>`dams`{#hydrologyponds-dams} | Raised rims that hold ponds above their natural spill height. | [Dams](#ponddams) | The defaults of [Dams](#ponddams) |
| **Freeboard**<br>`freeboard`{#hydrologyponds-freeboard} | Blocks the pond or lake surface sits below its spill point, written as \[min, max\]. Each pond and lake picks a value in this range. | List of whole numbers, at least 2 | `[1, 3]` |
| **Dry drawdown**<br>`dryDrawdown`{#hydrologyponds-dryDrawdown} | Most extra blocks a pond or lake surface drops below its freeboard, in the driest areas. The drop is this value times the dryness at the floor, rounded: one minus the zone wetness, after the area's wetness bounds, where the dimension's wet and dry zones apply, and one minus the area's rainfall elsewhere, so water at a wetness or rainfall of 1 or more stays full. | Whole number, 0 to 32 | `6` |
| **Shore**<br>`shore`{#hydrologyponds-shore} | Shape of pond shores and floors. Lakes take only its roundness. | [Shore of a pond](#pondshore) | The defaults of [Shore of a pond](#pondshore) |
| **Materials**<br>`materials`{#hydrologyponds-materials} | Blocks painted on pond and lake floors and shores. | [Blocks around water](#hydrologymaterials) | The defaults of [Blocks around water](#hydrologymaterials) |
| **Decorators**<br>`decorators`{#hydrologyponds-decorators} | Plants for ponds and lakes, written like biome decorators. `partOf` chooses where each one grows: `SEA_FLOOR` on the floor under water (seagrass, kelp, coral; never taller than the water depth minus one, and only where the water is at least two blocks deep), `SEA_SURFACE` on the still water surface (lily pads) and `SHORE_LINE` on the dry shore beside the water (reeds, sugar cane, ferns). Nothing grows in lava. Empty by default. | List. Each entry: [decorator](/iris/studio/settings/surface#decorator) | Empty |

## Ponds in hollows {#pondnatural}

Ponds that fill hollows already present in the terrain, up to just below the point where they would spill.

Used by [Ponds: Natural](#hydrologyponds-natural).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#pondnatural-enabled} | Fills natural hollows with water. | `true` or `false` | `true` |
| **Keep**<br>`keep`{#pondnatural-keep} | How many of the hollows that fit become ponds, from 0 for none to 1 for all. `pondDensity` of the area then changes the number. | Number, 0 to 1 | `1` |
| **Min area**<br>`minArea`{#pondnatural-minArea} | Smallest pond surface in square blocks. | Whole number, 16 to 16777216 | `256` |
| **Max area**<br>`maxArea`{#pondnatural-maxArea} | Largest pond surface in square blocks. Larger hollows become lakes or are drained. | Whole number, 16 to 16777216 | `65536` |
| **Min depth**<br>`minDepth`{#pondnatural-minDepth} | Smallest hollow depth in blocks that holds a pond or a lake. | Number, 0.5 to 64 | `2` |

## Ponds that are dug {#pondseeded}

Ponds cut into the terrain as bowls. The shore follows the ground, and the water stands no higher than the lowest ground around it.

Used by [Ponds: Seeded](#hydrologyponds-seeded).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#pondseeded-enabled} | Cuts seeded cups into the terrain. | `true` or `false` | `true` |
| **Density**<br>`density`{#pondseeded-density} | How many cups are cut into each square of 512 by 512 blocks. `pondDensity` of the area then changes the number. | Number, 0 to 64 | `4` |
| **Radius**<br>`radius`{#pondseeded-radius} | Cup radius in blocks, written as \[min, max\]. | List of whole numbers, at least 2 | `[6, 24]` |
| **Depth**<br>`depth`{#pondseeded-depth} | Cup depth in blocks, written as \[min, max\]. | List of whole numbers, at least 2 | `[3, 8]` |
| **Max slope**<br>`maxSlope`{#pondseeded-maxSlope} | Steepest ground slope, as rise over run, that accepts a cup. | Number, 0 to 4 | `0.6` |
| **Along channels**<br>`alongChannels`{#pondseeded-alongChannels} | Places chains of cups along streams, each one spilling into the next one downstream at a lower level. | `true` or `false` | `true` |
| **Channel spacing**<br>`channelSpacing`{#pondseeded-channelSpacing} | Distance in blocks between chained cups along a stream, written as \[min, max\]. | List of whole numbers, at least 2 | `[96, 256]` |

## Dams {#ponddams}

Raised rims on the downhill side of ponds that hold the water above its natural spill height.

Used by [Ponds: Dams](#hydrologyponds-dams).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#ponddams-enabled} | Raises the downhill rim of ponds to hold more water. | `true` or `false` | `false` |
| **Max raise**<br>`maxRaise`{#ponddams-maxRaise} | Most blocks a dam raises a pond rim. | Whole number, 1 to 16 | `4` |

## Shore of a pond {#pondshore}

Shape of pond shores and floors. Lakes take only roundness.

Used by [Ponds: Shore](#hydrologyponds-shore).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Roundness**<br>`roundness`{#pondshore-roundness} | Strength of the noise that rounds and roughens pond and lake outlines. 0 follows the terrain exactly. | Number, 0 to 4 | `0.5` |
| **Shelf**<br>`shelf`{#pondshore-shelf} | Width in blocks of the shallow shelf along the shore before the floor reaches full depth. | Whole number, 0 to 64 | `6` |
| **Taper**<br>`taper`{#pondshore-taper} | Width in blocks of the ground outside the shore that slopes down to the water. | Whole number, 0 to 64 | `14` |
| **Max depth**<br>`maxDepth`{#pondshore-maxDepth} | Deepest pond floor below the water surface, in blocks. | Whole number, 1 to 64 | `8` |

## Lakes {#hydrologylakes}

Large lakes that fill the biggest hollows in the terrain. Each lake has one water level across its whole surface. A hollow becomes a lake only when it is at least `ponds.natural.minDepth` deep and no more than 2048 blocks across. Lakes take their freeboard, `dryDrawdown`, shore roundness, materials, decorators and fluid from ponds.

Used by [Water of the dimension: Lakes](#hydrology-lakes).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#hydrologylakes-enabled} | Turns large hollows into lakes. | `true` or `false` | `true` |
| **Min area**<br>`minArea`{#hydrologylakes-minArea} | Smallest lake surface in square blocks. | Whole number, 1024 to 4194304 | `65536` |
| **Max area**<br>`maxArea`{#hydrologylakes-maxArea} | Largest lake surface in square blocks. Larger hollows are drained by a cut through their rim. | Whole number, 1024 to 4194304 | `4194304` |

## Shaping the ground around water {#hydrologydeformation}

How the ground around water is reshaped: channels and pond floors are cut, banks are sloped and low edges are raised to hold the water in.

Used by [Water of the dimension: Deformation](#hydrology-deformation).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Max fill**<br>`maxFill`{#hydrologydeformation-maxFill} | Most blocks the ground may be raised to hold water in, such as a berm beside a perched stream. | Whole number, 0 to 32 | `6` |
| **Bank slope**<br>`bankSlope`{#hydrologydeformation-bankSlope} | Base slope of banks, as rise over run. | Number, 0 to 4 | `0.2` |
| **Bank steep factor**<br>`bankSteepFactor`{#hydrologydeformation-bankSteepFactor} | How much steeper a bank stays where the natural ground between it and the water is steep. | Number, 0 to 16 | `3.5` |
| **Bank noise**<br>`bankNoise`{#hydrologydeformation-bankNoise} | Strength of the smooth noise that roughens bank edges. | Number, 0 to 2 | `0.2` |
| **Cave mask**<br>`caveMask`{#hydrologydeformation-caveMask} | Keeps caves from opening under water, so rivers and ponds never drain into them. | `true` or `false` | `true` |

## Fluid {#fluidprofile}

A fluid with a name. Rivers, ponds and cave pools pick it by that name.

Used by [Water of the dimension: Fluids](#hydrology-fluids).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#fluidprofile-name} | Name that tiers, ponds, cave pools and hydrology policies use to pick this fluid. | Text | **Required.** Starts as `water` |
| **Palette**<br>`palette`{#fluidprofile-palette} | Blocks that fill the water feature. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | **Required.** Starts as `{"palette": [{"block": "minecraft:water"}]}` |
| **Seam**<br>`seam`{#fluidprofile-seam} | The name of another fluid that goes between this one and a different fluid or the sea, such as obsidian where lava meets water. That fluid can be made of solid blocks, but then it only works as a seam. When it is left out, the two fluids touch. | A name from `hydrology.fluids.name` | Not set |

## Values to choose from {#choices}

### River size, Bank style {#values-bankstyle}

Used by [River size: Bank style](#hydrologytier-bankStyle), [Sea inlets: Bank style](/iris/studio/settings/water-underground#seainlets-bankStyle).

| Value | What it does |
|---|---|
| `SMOOTH` | An eased curve from the water's edge up to the natural ground, flat at both ends and steepest across the middle of the band. |
| `LINEAR` | A straight slope from the water's edge to the natural ground, with a sharp shoulder at the shore and a sharp lip at the top. |
| `CONCAVE` | A hollowed bank that climbs fast beside the water and flattens out toward the natural ground. |
| `TERRACED` | The eased curve cut into level steps between the water's edge and the natural ground. |
| `CLIFF` | A level bench beside the water, then a steep wall up to the natural ground. |

### Bed of a channel, Shape {#values-bedshape}

Used by [Bed of a channel: Shape](#hydrologybed-shape).

| Value | What it does |
|---|---|
| `BOWL` | One bowl across the whole width of the water, deepest at the middle as `depthRatio` sets. |
| `SHALLOW` | Shallow water along both banks that slopes down to the same depth at the middle. |

### River size, Edge {#values-channeledge}

Used by [River size: Edge](#hydrologytier-edge).

| Value | What it does |
|---|---|
| `LINE` | The water fills a strip of the channel's half-width around its line, whatever the ground beside it does. |
| `CONTOUR` | The water also spreads over the low ground beside the line, up to the contour spread, so the shoreline follows the land. The ground beyond is lowered toward the water and eased back into the natural slope. |

### Bends, Shape {#values-meandershape}

Used by [Bends: Shape](#hydrologymeander-shape).

| Value | What it does |
|---|---|
| `SINE` | A sum of three sine waves along the channel. |
| `KINOSHITA` | The curve of real rivers: the bends lean downstream and are widest at their tip, and each one is a little different. On steep ground they get smaller. |
| `WINDING` | The same bends drawn along the whole river instead of one stretch at a time, on a smoothed valley line. Long, wide loops that run on past every side river, for rivers that should look drawn by hand. |
