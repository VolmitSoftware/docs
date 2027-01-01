---
title: "Iris Studio: Water"
description: "Set the streams, rivers, waterfalls, ponds, lakes, sea inlets and cave water of your world, and see what each value does"
published: true
date: 2027-01-01T00:00:00.000Z
tags: "iris, iris-studio, hydrology, rivers, water"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The page **Water** holds all water settings of your world except the sea. You decide how much water there is, how wide and deep it gets and what its banks look like. Iris decides where it runs: rain collects in hollows, flows downhill and grows from a stream to a river on its way to the sea.

Click **Water** in the tree to open it. A region and a biome have a tab **Water** on their own page, for [rules that count only there](#rules-for-one-region-or-biome). On the layer **Rivers** of the [map](/iris/studio/50-maps#rivers), the button **Edit water** leads here, too.

The height of the sea is a setting of the world. See [Build limits](/iris/studio/52-geography#build-limits).

## The parts of the editor

![The page Water with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/water-screen.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Water templates** | Ready groups of settings |
| 2 | **Rivers map** | Opens the [map](/iris/studio/50-maps#rivers) with the layer **Rivers** |
| 3 | **Channel**, **Pond**, **Cave room**, **Map**, **3D**, **Region caves** | What the preview shows. The arrow below the preview saves it as a picture |
| 4 | **stream**, **river**, **major** | Which size of river you edit |
| 5 | Tabs | Groups of settings |
| 6 | Settings | The values of the open tab |
| 7 | **Effective policy** | The rules that apply here, and the files they come from |

**Channel** and **Pond** show a cut through one river or one pond, so that you can judge its shape without searching for one. **Map** and **3D** show real land. They open on the region that the 3D world showed last, or on the place of the map when you come from there with **Edit water**. **Cave room** shows one cave with its water, and **Region caves** all caves of a region.

> The browser draws all of this as a sketch. Rivers run through valleys and join each other, ponds lie in hollows, and amount, size, banks and materials follow your settings. The finished world has its own courses. You see them in the [desktop app](/iris/studio/73-desktop-app) or in a [browser linked to it](/iris/studio/50-maps#get-exact-maps). [A few settings](#what-the-sketch-leaves-out) show only there.
{.is-info}

## Start with a template

<div class="studio-demo">
<p><strong>Apply a water template</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/water-template-editor.webm" aria-label="Opening Water templates, choosing Mountain stream, looking at the stony banks and undoing it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Water** in the tree, then the tab **Channels**, then **stream** above the preview.
2. Click **Water templates** and choose **Mountain stream**.
3. The banks turn from sand to cobblestone. The tab on the right shows the values that the template set.
4. Click **Undo** at the top right to take the whole template back.

| Start values | **Mountain stream** |
|---|---|
| ![A stream between sandy banks](https://media.volmitsoftware.com/iris-assets/studio/world/template-start.webp) | ![The same stream between stony banks](https://media.volmitsoftware.com/iris-assets/studio/world/template-mountain.webp) |

A template changes the values in this table and leaves everything else alone. It also switches water on. You can apply several, one after the other. **Undo** takes back one at a time.

| Template | What it sets |
|---|---|
| **Mountain stream** | Narrow streams that start early, fall from 4 blocks on and run over gravel and andesite, with cobblestone banks |
| **River delta** | The largest rivers split into 3 arms before the sea, each up to 120 blocks long |
| **Winding river** | Streams and rivers in long bends with a stony bed, a valley, rocks and broken falls |
| **Lake country** | Hollows from 16,384 square blocks on become lakes. Shores are uneven, with a wide shallow edge |
| **Oases** | Dry land with a few round ponds on sand |
| **Underground river** | Many pools and streams on cave floors, and inlets from the surface |
| **Tidal caves** | More sea inlets between cliffs, and long sea caves |

Compare the layer **Rivers** of the map before and after. **River delta** acts on major rivers that reach the sea, so look for it along a coast. Arms only form where the land is no higher above the sea than **Max fill** on the tab **Climate**, which starts at 6 blocks. **Tidal caves** mostly adds grottos.

## Find an example of each kind

The quickest way to judge a setting is a place that has it.

<div class="studio-demo">
<p><strong>Find falling water</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/water-find-editor.webm" aria-label="Clicking Cascade in the list of the Rivers layer, finding a river that drops in steps and opening the same place in 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Map** in the tree, choose the layer **Rivers** and click a kind of water in the list on the right, here **Cascade**. Everything else fades.
2. The number behind each kind is its share of the map. If it says 0.0%, move the map or go to another region. `<0.1%` means that there is a little, so look for thin lines.
3. Click a bright place on the map. Then click **View in 3D** at the top of the panel, and zoom in.

| You are looking for | Where to look |
|---|---|
| Stream, river, major river | The layer **Rivers**. Streams start on slopes, major rivers run close to the sea |
| Cascade, waterfall | **Rivers**, on slopes. A cascade is a step of 2 blocks or more, a waterfall one of 6 or more. Both are thin lines across the river. Set **Waterfall drop** to 2 in every tier to mark all steps as waterfalls |
| Pond, lake | **Rivers**, or **Water** on the layer **Biomes** for a larger area. Lakes are rare with the start values. The template **Lake country** makes more of them |
| Mouth | **Rivers**, where a river meets the sea |
| Sea inlet, grotto | **Rivers**. Inlets lie on low coasts, grottos in tall ones |
| Cave pool, crevasse | **Region caves** with **Fluids only**, here or on the page of the [caves](/iris/studio/62-cave-explorer) |

In the game, `/iris find river` takes you to each kind. See [Water inspection](/iris/36c-river-inspection).

## Climate: how much water and where

**Water density** is the first value to change. It is the share of all possible streams, ponds, lakes, inlets and cave pools that are kept.

| **Water density** `0.1` | `0.5` | `1` |
|---|---|---|
| ![Hills and a forest with one river](https://media.volmitsoftware.com/iris-assets/studio/world/water-density-low.webp) | ![The same land with streams that feed the rivers](https://media.volmitsoftware.com/iris-assets/studio/world/water-start.webp) | ![The same land with a few more streams](https://media.volmitsoftware.com/iris-assets/studio/world/water-density-high.webp) |

Small streams go first when you lower the value. At `0` only the sea is left.

**Climate zones** split the land into wet and dry areas. Wet areas keep their water. In dry areas no stream starts and no pond forms, but rivers from wet land still cross them.

| No zones | **Dryness** `0.5` | **Dryness** `0.75` |
|---|---|---|
| ![Streams and ponds everywhere](https://media.volmitsoftware.com/iris-assets/studio/world/zones-off.webp) | ![Water in some parts of the land](https://media.volmitsoftware.com/iris-assets/studio/world/zones-start.webp) | ![Large dry areas](https://media.volmitsoftware.com/iris-assets/studio/world/zones-dry.webp) |

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Enable hydrology** | Turns all water except the sea on or off | off | A new world from the [project wizard](/iris/studio/35-wizard-water) has it on |
| **Water density** | Share of water places that are kept, 0 to 1 | 1 | Lower means fewer places. A kept river still runs all the way to the sea |
| **Climate zones** | Wet and dry areas | off | On gathers the water in some areas |
| **Climate style** | The pattern of the zones | SIMPLEX, zoom 24 | A larger zoom makes larger zones |
| **Dryness** | How much of the land is dry, 0 to 1 | 0.5 | Higher dries out more land |
| **Transition** | Width of the change from dry to wet, 0 to 1 | 0.1 | 0 gives a sharp edge |
| **Dry rainfall** | Share of the rain that dry land keeps, 0 to 1 | 0 | 0.2 leaves a few small streams and ponds in dry land |
| **Breach depth** | Hollows deeper than this are drained by a cut through their edge, 0 to 256 | 24 | Higher allows deeper ponds and lakes |
| **Head relief** | How far the ground has to fall within 64 blocks for a stream to start, 0 to 64 | 1 | Higher keeps streams off flat land. Completely level land gets ponds, but no streams |
| **Wetness thinning** | Removes some stream sources in areas with little rain | on | Off treats dry and wet biomes alike |
| **Min head keep** | Smallest share of sources that thinning leaves, 0 to 1 | 0.25 | Higher leaves more streams in dry biomes |
| **Fill epsilon** | Tiny slope added to flat ground so that water finds a way | 0.001 | Leave it alone |
| **Flow limit** | Land area after which a river stops growing | 4,194,304 | Lower keeps long rivers narrower |
| **Max fill** | How far low banks may be raised to hold the water, 0 to 32 | 6 | Higher keeps rivers high above low land, with taller banks |
| **Bank slope** | Slope of the banks, 0 to 4 | 0.2 | Higher makes steeper, narrower banks |
| **Steepness** | How much steeper banks stay in steep land, 0 to 16 | 3.5 | Higher keeps cliffs beside the water |
| **Bank noise** | Unevenness of the banks, 0 to 2 | 0.2 | 0 gives smooth banks |
| **Seal cave roofs below water** | Keeps caves from opening under rivers and ponds | on | Off lets caves cut into the ground under water |
| **Prefetch rings** | How many squares of water are planned ahead, 0 to 4 | 1 | Speed only. Higher needs more memory |
| **Keep water plans** | Saves the planned water with the world | on | Speed only |

## Channels: streams and rivers

A channel is any flowing water. Each size of channel is a **tier** with its own settings. Iris counts how much land drains into a place. With 1,500 square blocks a stream starts, and when enough land has joined it, the stream becomes a river and later a major river.

<div class="studio-demo">
<p><strong>Make a river wider and deeper</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/water-channel-editor.webm" aria-label="Choosing the river tier, raising its half width and depth ratio and looking at the map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the tab **Channels** and click **river** above the preview.
2. Type `30` in **Half width**, **Max**. The water gets wider.
3. Type `0.5` in **Depth ratio**. The water is half as deep as it is half wide.
4. Click **Map** to see where such rivers run.

| **Half width** 4 to 12 | 2 to 5 |
|---|---|
| ![A cut through a wide river](https://media.volmitsoftware.com/iris-assets/studio/world/channel-start.webp) | ![A cut through a narrow river](https://media.volmitsoftware.com/iris-assets/studio/world/channel-narrow.webp) |

| **Depth ratio** `0.45` | `1.4` |
|---|---|
| ![A shallow river bed](https://media.volmitsoftware.com/iris-assets/studio/world/channel-start.webp) | ![A deep river bed](https://media.volmitsoftware.com/iris-assets/studio/world/channel-deep.webp) |

| **Inset** `2` | `10` |
|---|---|
| ![Water close to the height of the land](https://media.volmitsoftware.com/iris-assets/studio/world/channel-line.webp) | ![Water far below the land between high banks](https://media.volmitsoftware.com/iris-assets/studio/world/channel-inset.webp) |

| Setting | What it does | Start (stream, river, major) | What changes |
|---|---|---|---|
| **Add tier**, **Remove tier** | Adds or removes a size | 3 tiers | A new tier starts above the largest one |
| **Name** | `stream`, `river` or `major` | | The kind of water that maps and `/iris find river` report |
| **Catchment** | Land area in square blocks that has to drain here | 1,500, 20,000, 320,000 | Lower makes this size start earlier, so there is more of it |
| **Half width** | Distance from the middle of the water to its edge, up to 64 | 0.5 to 2, 2 to 8, 8 to 16 | The river starts with the first number and grows to the second |
| **Width factor** | How fast it grows, 0 to 16 | 1 | Higher reaches the full width sooner |
| **Depth ratio** | Depth in the middle, as a share of the half width, 0.05 to 2 | 0.4, 0.45, 0.5 | Higher is deeper. Every channel has at least 1 block of water |
| **Inset** | How far the water lies below the land, 0 to 16 | 1, 2, 3 | Higher cuts deeper into the land |
| **Cascades** | Joins small drops into steps with pools | on | Off spreads small drops into a slope |
| **Waterfall drop** | Smallest drop that becomes a waterfall, 2 to 64 | 6 | Lower gives more and smaller waterfalls |
| **Step height** | Smallest step between two water levels, 1 or 2 | 2 | 1 lets the river fall one block at a time, in steps that run straight across. A tier cannot have a larger step than the next larger one |
| **Width variation** | How much the width swings along the river, 0 to 0.6 | 0 | Higher gives narrow runs and wide pools |
| **Edge** | **LINE** keeps the shore parallel to the river. **CONTOUR** lets it follow the land | LINE | [More below](#rivers-that-follow-the-land) |
| **Bank band** | How many blocks beside the water are shaped into a bank, 0 to 64 | 0, 32, 48 | Higher gives wide, soft banks. 0 leaves the land as it is |
| **Bank style** | Shape of that bank | SMOOTH | [More below](#banks) |
| **Bend asymmetry** | How different the two sides of a bend are, 0 to 1 | 0 | Higher gives a steep outer bank and a shallow inner one |
| **Floodplain** | Flat ground beside the water, 0 to 32 blocks | 0 | Higher gives meadows along the river |
| **Cover cuts** | Puts the grass and soil of the biome on cut banks | off | On hides bare rock |
| **Clean shores** | Floods ground one block wide between two sides of the water | off | On removes thin strips along a ragged shore. Single blocks in the water are flooded either way |
| **Fluid** | What flows here | water | See [Fluids](#fluids) |

### Banks

**Bank band** and **Bank style** appear while **Edge** is **LINE**. The band is the strip beside the water that is shaped, and the style is its form:

| **Bank style** | What it looks like |
|---|---|
| **SMOOTH** | A soft curve, flat at the water and at the top |
| **LINEAR** | A straight slope with a sharp edge at both ends |
| **CONCAVE** | Climbs fast beside the water and flattens out towards the land |
| **TERRACED** | The soft curve in level steps |
| **CLIFF** | A level strip beside the water, then a steep wall |

The styles differ most where the land lies high above the water, so give them an **Inset** of 4 or more and a wide band. [Bank styles](/iris/36-rivers#bank-styles) in the Iris guide has more on them.

### Rivers that follow the land

With **Edge** on **CONTOUR**, the water also fills low ground beside it, so its shore looks natural. Bank band and bank style are replaced by the groups **Contour**, **Riverbed**, **Valley**, **Bars**, **Rocks** and **Falls**. The groups **Bends**, **Bed** and **Source** work with both edges. The template **Winding river** sets all of them to values that work well together. Start there.

| Group | What it does | Values to change first |
|---|---|---|
| **Bends** | The curves. **SINE** is gentle, **KINOSHITA** leans the bends downstream, **WINDING** draws long loops | **Wavelength** (11) is the length of a pair of bends in river widths. Lower gives tighter bends |
| **Bed** | **BOWL** is deepest in the middle, **SHALLOW** keeps shallow water along both sides | **Noise** (0) makes the bed uneven, up to 4 blocks |
| **Source** | A stream starts in a small spring pool, usually 3 to 5 blocks across. Channels leaving a pond or lake use its outlet instead. | **Growth** (24) sets the distance in blocks from the spring to full width. **Min length** (0) leaves out shorter channels |
| **Contour** | How far the water may spread | **Spread** (1.35) and **Wobble** (0.2). Higher gives a more uneven shore |
| **Riverbed** | A stony bed that is wider than the water, with islands | **Water** (0.3) is the share of the bed that is wet. **Arms** (0.6) is how often the river splits |
| **Valley** | Flat ground and soft sides along the river | **Plain** (4) is the flat part in blocks, **Slope** (0.24) the steepness of the sides, **Reach** (30) how far the valley goes |
| **Bars** | Gravel banks on the inside of bends | **Reach** (0.55) is how far they go into the water |
| **Rocks** | Rocks in rough water | **Density** (0.6) and **Size** (3) |
| **Falls** | Waterfalls that break over rocks | **Run** (0.6) is how far they stretch along the river. 0 lets the water fall straight down |

**Riverbed**, **Valley**, **Bars**, **Rocks** and **Falls** are off until you switch them on. The remaining values of each group are in the [settings reference](/iris/studio/settings/water), and [River shapes](/iris/36-rivers#river-shapes) explains them all.

### Mouths, materials and plants

| Setting | What it does | Start |
|---|---|---|
| **Estuary**: **Length** | How many blocks before the sea the river widens, 0 to 256 | 48 |
| **Estuary**: **Flare** | How wide it gets there, 1 to 4 times its width | 2.5 |
| **Delta**: **Branches** | Splits the mouth into 2, 3 or 4 arms, on coasts no higher than **Max fill** | 0 |
| **Delta**: **Spread degrees** | How far apart the arms go, 10 to 80 | 35 |
| **Delta**: **Length** | Length of the arms, 8 to 384 blocks | 64 |
| **Bed**, **Shore**, **Bank**, **Rock** | The blocks under the water, along its edge, on the shaped bank and in rocks | Blocks of the biome |
| **Shore depth** | How many blocks deep the shore blocks go, 1 to 8 | 2 |
| **Allow gravity blocks** | Allows sand and gravel, which fall when nothing is under them | on |
| **Add water plant** | Grows plants on the bed, on the water or beside it | none |

Ponds have the same material and plant settings on their own tab. [Materials](/iris/studio/34-wizard-materials) explains how to choose blocks.

## Ponds and lakes

Iris fills hollows that the terrain already has, and cuts new ponds where there are few. Every pond and lake has one flat surface. A hollow of more than 65,536 square blocks, about 256 by 256, is a lake.

| **Cut new ponds**, **Density** `4` | `24` |
|---|---|
| ![A map with ponds along its rivers](https://media.volmitsoftware.com/iris-assets/studio/world/ponds-few.webp) | ![The same map with many more small ponds on the land between the rivers](https://media.volmitsoftware.com/iris-assets/studio/world/ponds-many.webp) |

The land in these pictures is almost flat and has no dry areas. Hills get far fewer of these ponds, and dry areas get none.

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Fill hollows** | Fills natural hollows | on | |
| **Keep** | Share of the hollows that are filled, 0 to 1 | 1 | Lower gives fewer natural ponds |
| **Min area**, **Max area** | Size of a natural pond in square blocks | 256, 65,536 | A higher minimum removes puddles |
| **Min depth** | Smallest depth of a hollow, 0.5 to 64 blocks. Lakes use it too | 2 | Higher removes shallow water |
| **Cut new ponds** | Digs ponds into the land | on | |
| **Density** | How many per region, 0 to 64 | 4 | Higher gives more ponds. **Water density** and the **Pond density** of the area multiply it |
| **Radius**, **Depth** | Size of those ponds in blocks | 6 to 24, 3 to 8 | Each pond takes a value between the two numbers |
| **Max slope** | Steepest ground that gets a pond, 0 to 4 | 0.6 | Higher allows ponds on hillsides, where the water stands no higher than the lowest ground around it |
| **Along channels** | Places ponds along streams, each one flowing into the next | on | |
| **Channel spacing** | Distance between those ponds | 96 to 256 | Lower gives chains of ponds |
| **Fill lakes** | Allows lakes | on | |
| **Min area**, **Max area** | Size of a lake in square blocks | 65,536, 4,194,304 | A lower minimum turns large ponds into lakes |
| **Freeboard** | How far the water lies below the edge | 1 to 3 | Higher shows more shore |
| **Dry drawdown** | How far the water sinks in dry land, 0 to 32 blocks | 6 | Higher leaves half-empty ponds in dry areas |
| **Raise dams** | Raises the lower edge of a pond so that it holds more water | off | |
| **Max raise** | Height of such an edge, 1 to 16 | 4 | |
| **Roundness** | Unevenness of the shore, 0 to 4 | 0.5 | 0 gives circles |
| **Shelf** | Width of the shallow edge, 0 to 64 | 6 | Higher gives a beach under water |
| **Taper** | Width of the slope down to the water, 0 to 64 | 14 | Lower gives steep edges |
| **Max depth** | Deepest point below the water, 1 to 64 | 8 | |
| **Fluid** | What fills ponds and lakes | water | |

**Pond** shows one pond cut in half:

| Start values | **Radius** 4 to 10 | **Max depth** `20`, **Depth** 16 to 20 |
|---|---|---|
| ![A pond with start values](https://media.volmitsoftware.com/iris-assets/studio/world/pond-start.webp) | ![A small pond](https://media.volmitsoftware.com/iris-assets/studio/world/pond-small.webp) | ![A deep pond](https://media.volmitsoftware.com/iris-assets/studio/world/pond-deep.webp) |

## Coasts and caves with water

The tab **Coasts** has two kinds of water that belong to the sea. Both need a coast in the right shape. Look for them on the map, on the layer **Rivers**, or on **Biomes** at `4` blocks per pixel or less.

**Sea inlets** are arms of the sea that wind into low land.

| Setting | What it does | Start |
|---|---|---|
| **Carve sea inlets** | Turns them on or off | on |
| **Spacing** | One inlet at most in each square of this size, 32 to 4,096 blocks. Lower gives more | 160 |
| **Length** | How far they reach inland | 64 to 256 |
| **Bank height** | Highest land they cut through, 2 to 128 blocks above the sea. Lower keeps them out of hills | 44 |
| **Mouth half width**, **Head half width** | Half of the width at the sea, 2 to 32, and at the inner end, 1 to 8 | 13 to 15, 2.5 to 3 |
| **Taper** | Where the narrowing happens, 0.5 to 4. Above 1 the inlet stays narrow for longer and opens close to the sea | 1.4 |
| **Width variation** | How much the width changes on the way, 0 to 0.5 | 0.18 |
| **Meander width** | Size of the bends, 1 to 16 | 4 |
| **Depth** | Depth at the inner end and at the sea, 2 to 16 | 2 to 5 |
| **Bank band**, **Bank style** | As for [rivers](#banks). The band is 4 to 64 blocks | 32, SMOOTH |

**Grottos** are sea caves in tall coasts, with water on the floor and a dry end.

| Setting | What it does | Start |
|---|---|---|
| **Carve grottos** | Turns them on or off | on |
| **Spacing** | One grotto at most in each square of this size, from 64 blocks | 176 |
| **Radius** | Half of the width of the passage, 2 to 16 | 4 to 7 |
| **Headroom** | Height of the roof above the water, 3 to 32 | 5 to 10 |
| **Mouth width** | Half of the width of the opening, 3 to 24 | 7 to 11 |
| **Length** | Up to 384 blocks | 96 to 320 |
| **Roughness** | 0 gives smooth tubes, 1 hanging rock and pockets | 0.6 |
| **Arms** | Most side passages, 0 to 4 | 2 |
| **Link chance** | Chance of a tunnel from the dry end into other caves, 0 to 1 | 0.7 |
| **Passages** | The cave shape those tunnels look for | none |
| **Biome** | Cave biome that paints the walls | The one around it |

The tab **Caves** has the water below the ground.

**Cave pools**, **Wall springs** and **Lava caves** need carving, the switch that lets Iris dig caves.

| Setting | What it does | Start |
|---|---|---|
| **Fill cave pools** | Turns pools on cave floors on or off | on |
| **Density** | Places tried in each chunk of 16 by 16 blocks, 0 to 8 | 0.15 |
| **Stream chance** | Chance that a place becomes a small stream, 0 to 1 | 0 |
| **Inlet chance** | Chance per chunk that a river or pond flows into a cave close to it, 0 to 1 | 0 |
| **Min area**, **Max area**, **Max depth**, **Radius** | Size of the pools | 6, 400, 4, 15 |
| **Freeboard** | How far the water lies below the edge | 0 to 1 |
| **Fluid**, **Deep fluid**, **Deep fluid Y** | What fills them, and what fills those below a height. A common choice is lava for the deep ones | water, none |
| **Generate springs** | Lets water or lava run out of cave walls | off |
| **Density**, **Fluid**, **Min cover** | How many springs per chunk, 0 to 2, what flows, and how much rock lies above | 0.05, lava, 16 |
| **Generate lava caves** | Fills deep caves with lava: lakes, streams that run into them and falls out of the walls. Switching it on adds the fluid `lava` with its crust if the dimension has none, and moves the lakes up in a world with a higher floor | off |
| **Spacing** | Size of the squares in blocks that hold at most one place with lava each, 128 to 4096 | 288 |
| **Fluid** | What fills them | lava |
| **Lake Y** | Between which heights the lakes lie. Streams and falls start up to 30 blocks higher | -244 to -204. In a world with its floor at -64 it is -52 to -12 |
| **Lake area** | How large a lake is, in square blocks | 140 to 1500 |
| **Flood chance**, **Flood area** | How often a place floods the largest cave it finds, and how large that one may be | 0.2, 5000 |
| **Streams**, **Falls** | How many run into a lake, 0 to 8 | 1 to 3 |
| **Shore**, **Crust**, **Crust cover** | The blocks beside the lava, those that float on it, and how much of it they cover | Dark stone, 0.16 |

![The settings of lava caves in a world with its floor at -64](https://media.volmitsoftware.com/iris-assets/studio/world/lava-caves.webp)

**Cave room** shows pools and crevasses, not springs or lava caves. To see [lava caves](/iris/36-rivers#undergroundlavacaves), look at the finished land in the [desktop app](/iris/studio/73-desktop-app).

## Cave pools and crevasses of one biome

**Cave pools** and **Crevasses** are tabs for looks: each cave biome can have its own pools. The preview **Cave room** shows one pool, however rare pools are in the world, and one crevasse once you have added them. **Shown in**, below it, chooses the biome of the room. If you see only a slab of stone afterwards, click **Surface**, the round arrow beside the rulers.

| Start values | **Cut into floor** `3` | **Fluid** `lava` |
|---|---|---|
| ![A mossy cave room with a small pool](https://media.volmitsoftware.com/iris-assets/studio/world/room-start.webp) | ![The same room with a large pool](https://media.volmitsoftware.com/iris-assets/studio/world/room-cut.webp) | ![The same pool filled with lava](https://media.volmitsoftware.com/iris-assets/studio/world/room-lava.webp) |

| Setting | What it does | Start |
|---|---|---|
| **Density**, **Streams** | As above, for this area | From the dimension |
| **Smallest**, **Largest**, **Radius**, **Depth**, **Freeboard** | Size of the pools | From the dimension |
| **Cut into floor** | How many blocks of floor a pool may dig away, 0 to 4. 0 only fills dips, which are small. From 1 on pools also fit into a level floor | 0 |
| **Steps** | Pools in one row that climb the slope, 1 to 8. Appears when **Cut into floor** is above 0 | 1 |
| **Fluid** | What fills them | From the dimension |
| **Bed**, **Rim**, **Rim width** | Blocks under the water and around it, and how wide the rim is, 1 to 6 | None, 1 |
| **Crust**, **Crust cover** | Blocks that cover the water, such as ice, and how much of it, 0 to 1 | None, 1 |
| **Add water plant**, **No plants** | Plants in and beside the pool | None |

A **crevasse** is a long, narrow crack in a cave floor. It can hide under a thin lid.

| **Width** 2 to 4 | **Width** 7 to 8 |
|---|---|
| ![A room with a thin crack in the floor at the back](https://media.volmitsoftware.com/iris-assets/studio/world/crevasse-start.webp) | ![The same room with a wide crack](https://media.volmitsoftware.com/iris-assets/studio/world/crevasse-wide.webp) |

Click **Add crevasses** first. **Remove crevasses** takes them away.

| Setting | What it does | Start |
|---|---|---|
| **Chance** | Chance per chunk, 0 to 1. Many tries find no room | 0.12 |
| **Length**, **Width**, **Depth** | Size in blocks, 8 to 40, 2 to 8 and 3 to 24. A fall of 23 blocks or more kills a player | 18 to 34, 2 to 4, 7 to 11 |
| **Side cracks** | Chance of a second crack, 0 to 1 | 0.25 |
| **Lid**, **Lid cover** | Blocks over the crack, and how much of it they still cover | None, 0.75 |
| **Walls**, **Floor** | Blocks of its sides and its floor | Those of the biome |
| **Fluid at the bottom** or **Fill** | Water, lava or a block such as powder snow, 1 to 6 blocks deep | None |

## Fluids

Rivers do not have to be water. The tab **Fluids** is a list of named fluids, and every tier, pond and pool chooses one by name.

| Water | Lava |
|---|---|
| ![A river of water](https://media.volmitsoftware.com/iris-assets/studio/world/channel-start.webp) | ![A river of lava](https://media.volmitsoftware.com/iris-assets/studio/world/channel-lava.webp) |

1. Click **Add lava and crust**. The list gets `lava` and `crust`.
2. Open **Channels**, **Ponds** or **Policy** and choose `lava` under **Fluid**.

To fill all rivers and ponds at once, click **Water** in the tree, open **Policy** and set **Fluid** there. The sea keeps its own fluid, and so do the mouths of rivers and the sea inlets:

| **Fluid** of the dimension: water | `lava` |
|---|---|
| ![Hills and a forest with rivers and streams of water](https://media.volmitsoftware.com/iris-assets/studio/world/water-start.webp) | ![The same land with lava in the rivers and streams](https://media.volmitsoftware.com/iris-assets/studio/world/water-lava.webp) |

**Seam** is the material that lies between two fluids that touch. Lava has `crust`, which is obsidian. Without a seam, lava and water stand side by side. **Fluid palette** holds the blocks of the fluid and accepts only fluids. **Add water** adds one more kind of water, for example to give it other plants or a seam. **Remove fluid** deletes one.

## Rules for one region or biome

A swamp should be wetter than a desert. The tab **Water** of a region or a biome gives it a **policy**, which is a short list of exceptions.

<div class="studio-demo">
<p><strong>Give a region its own water</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/water-policy-editor.webm" aria-label="The water of a region gets the policy template Wetlands, and more rivers, streams and ponds appear on the map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the **Map** on the layer **Rivers** and [go to](/iris/studio/50-maps#position) land with little water, here X `680` and Z `760` with `1.25` blocks per pixel. Click **Edit water**, so that the previews show this land.
2. Click **Regions** in the tree, then **Starter**, then the tab **Water**.
3. Click **Map** above the preview.
4. Click **Policy templates** and choose **Wetlands**. More rivers, streams and ponds appear on the map.
5. Look at the arrows behind the values. A corner arrow marks a value that comes from the dimension. A round arrow marks a value of this region, and a click on it gives the value back to the dimension.

![The policy of a region](https://media.volmitsoftware.com/iris-assets/studio/world/water-policy.webp)

| Before | **Wetlands** |
|---|---|
| ![Hills by the sea with a few streams](https://media.volmitsoftware.com/iris-assets/studio/world/policy-start.webp) | ![The same hills with a large river, more streams and some ponds](https://media.volmitsoftware.com/iris-assets/studio/world/policy-wetlands.webp) |

| Setting | What it does | Start |
|---|---|---|
| **Rainfall** | Multiplies the rain here, 0 to 16. More rain gives more and larger streams, also further down the river | 1 |
| **Pond density** | Multiplies the number of ponds that are dug here, 0 to 16 | 1 |
| **Climate zones** | Whether wet and dry zones count here. Off keeps the full rain everywhere | on |
| **Wetness bounds** | How wet the zones may make this area, from **Minimum** to **Maximum** | 0 to 1 |
| **Streams**, **Ponds** | **BLOCK** stops them from starting here. Rivers from outside still cross | ALLOW |
| **Fluid** | What fills the water that starts here | From the tier or pond |
| **Shore width**, **Shore biomes** | A strip of another biome along the water, up to 31 blocks. It needs both | 0, none |
| **Add water plant**, **No plants** | Plants of this area | From the tier or pond |

**Inherit all** deletes the policy of this file. A biome asks its own policy first, then its region, then the dimension. **Dimension water** above the preview goes to the page **Water** of the whole world.

| Policy template | What it does |
|---|---|
| **Wetlands** | 1.6 times the rain, 2.5 times the ponds, never dry |
| **Dry uplands** | Half the ponds. The climate zones keep it dry, with a wetness of 0.35 at most |
| **Oasis** | Three times the ponds, no streams of its own, no dry zones |
| **No local sources** | No streams and no ponds of its own |
| **Headwaters** | 1.8 times the rain, half the ponds: the place where rivers begin |

## What the sketch leaves out

**Map**, **3D** and the maps of the browser do not follow these settings. Judge them in the [desktop app](/iris/studio/73-desktop-app), in a [browser linked to it](/iris/studio/50-maps#get-exact-maps) or in the game:

| Tab | Settings |
|---|---|
| **Climate** | **Breach depth**, **Wetness thinning**, **Min head keep**, **Fill epsilon**, **Flow limit**, **Steepness** and **Bank noise** |
| **Channels** | The groups **Bars** and **Falls**, and in **Riverbed** everything except **Water**. **Bend asymmetry**, **Cover cuts** and **Clean shores** |
| **Ponds** | **Max slope** above 0.16, **Raise dams** and **Max raise**. **Roundness** and **Shelf** show in the preview **Pond** |
| **Coasts** | **Link chance**, **Passages** and **Biome** of grottos |
| **Caves** | **Wall springs** and **Lava caves** |

## Everything in the game

- [Hydrology](/iris/36-rivers) explains how Iris places water, with every value.
- [Hydrology policy](/iris/36b-river-policy) covers the rules of regions and biomes.
- [Settings of water](/iris/studio/settings/water), [water below the ground](/iris/studio/settings/water-underground) and [policies](/iris/studio/settings/water-policy) list the limits.
