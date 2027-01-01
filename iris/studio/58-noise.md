---
title: "Iris Studio: Terrain shapes"
description: "Shape hills, ridges, cliffs and plains with the noise editor: styles, layers, every setting and terrain bands"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, noise, generator, terrain"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A terrain shape is the form of the ground: how wide its hills are, how steep, and what lies between them. The noise editor is where you set it, and where you see what every number does before you look at the finished land. The Iris pages and the files of a pack call a terrain shape a [generator](/iris/studio/01-concepts#generator).

Click **Terrain shapes** in the tree. Its list unfolds, and a picture of every terrain shape of your pack stands beside it. Click a name or a picture. The terrain shape opens on the tab **Design**, which is the noise editor.

## What noise is

Imagine a gray picture that goes on forever in every direction. Each dot in it lies above one block of your world. A black dot has the value 0, a white dot has the value 1, and every gray is a number in between.

Noise is such a picture, painted by a formula. It looks random, and still neighboring dots have similar values, so light and dark run into each other softly. The formula uses a [seed](/iris/studio/01-concepts#seed), so the same seed paints the same picture every time.

Now lift the light dots and leave the dark ones down. The gray picture turns into hills:

| The numbers | The same numbers as height | The same numbers as land |
|---|---|---|
| ![Soft gray noise with light and dark areas](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-big.webp) | ![The noise drawn as a relief with yellow hills and blue hollows](https://media.volmitsoftware.com/iris-assets/studio/generators/relief-hills.webp) | ![Green hills with small lakes between them](https://media.volmitsoftware.com/iris-assets/studio/generators/land-hills.webp) |

Three things decide what your land looks like:

1. **The pattern**: round hills, veins, cells, waves. This is the *style*.
2. **The settings**: how large the pattern is, how sharp, and what it is mixed with. This is the *terrain shape*.
3. **The height**: how many blocks lie between black and white. You set this for each biome, in its [terrain band](#put-it-into-the-world).

<div class="studio-demo">
<p><strong>From gray dots to hills</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/noise-look-editor.webm" aria-label="Opening a terrain shape, reading a light and a dark value and turning the picture into a relief" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Terrain shapes** in the tree, then the name of one.
2. Click **Grayscale**. You see the plain numbers: black is 0, white is 1.
3. Click a light place in the picture. The line below the picture shows its position and its value.
4. Click a dark place. The value is smaller.
5. Click **3D**. The light places rise.
6. Hold the right mouse button and drag to turn the relief. Scroll to come closer.
7. Click **Terrain**, then **2D**, for the same picture in land colors.

## The screen

![The noise editor with eleven numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/noise.webp)

| | Name | What it does |
|---|---|---|
| 1 | The list | The terrain shapes of your pack, below their row in the tree. Click one to open it |
| 2 | **Terrain**, **Signed**, **Grayscale** | The colors of the picture. They change only what you see, never the world |
| 3 | **2D**, **3D** | A flat picture from above, or a relief you can turn |
| 4 | **Fit range**, **Measure area**, **Reset view** | Tools for looking. See [Read the picture](#read-the-picture) |
| 5 | **Create heightmap**, **Save noise image** | Keep the picture as a file. **Pop out Preview** in the header opens it in its own window |
| 6 | The picture | The noise around the middle of the world |
| 7 | The values | How often each value appears, the smallest, the largest and the mean value |
| 8 | **Replace layers** | Five finished mixes to begin with. See [Start from a mix](#start-from-a-mix) |
| 9 | **Layer**, **Output**, **View** | The settings: one layer, the mix of all layers, and the camera |
| 10 | **Add layer** | Adds another pattern to the mix |
| 11 | The layers | Everything that is in the mix. Click one to edit it |

To make a new one, click the plus beside **Terrain shapes**. Type a name, choose what it starts with and click **Create**.

| **Start with** | What you get |
|---|---|
| **Starter settings** | One layer of `SIMPLEX`: even, round hills |
| **Blank** | No layer at all. The land is level until you click **Add layer** |
| **Continents**, **Ridges**, **Valleys**, **Dunes**, **Eroded cliffs** | One of the [five mixes](#start-from-a-mix) |

A [style from the noise atlas](/iris/studio/68-noise-atlas#use-what-you-found) or a [noise design](/iris/studio/69-noise-designer) can become a terrain shape too.

## Read the picture

| Name on screen | What it does |
|---|---|
| **Terrain** | Colors from deep blue (0) over green to cream (1) |
| **Signed** | Colors for values below and above zero. Good for formulas that go below 0 |
| **Grayscale** | Black is 0, white is 1 |
| **Fit range** | Stretches the colors from the smallest to the largest value in view. A pale picture becomes easy to read. The world stays the same |
| **Measure area** | Drag with the left mouse button over a part of the picture. The values below then belong to that part only. The right mouse button clears it |
| **Reset view** | Goes back to the middle of the world |
| **Create heightmap** | Writes what you see as a PNG and an [image map](/iris/studio/59-image-maps), so you can use the picture as fixed land |
| **Save noise image** | Downloads the picture |
| **Pop out Preview** | Opens the picture in its own window |

Below the picture stands a small chart. Each bar counts how often a value appears: bars on the left are low land, bars on the right are high land. Next to it you read the range, the **Mean**, and two warnings when they apply. *Clipped* counts values below 0 or above 1. The picture has no color for them. In the world they lie outside the [terrain band](#put-it-into-the-world): the ground gets lower than its minimum or higher than its maximum. *Invalid* counts places where a formula has no answer, such as a division by zero.

![Measuring a part of the picture](https://media.volmitsoftware.com/iris-assets/studio/generators/noise-measure.webp)

The word **Exact** beside the numbers means that the picture shows the exact values. Studio uses the same noise code as Iris, in the browser too. While it still says **Refining…**, a coarse picture stands in. With **Solo** on, the word is **Layer**.

The browser has no picture of a layer that reads an [image map](/iris/studio/59-image-maps). With a [connected desktop app](/iris/studio/73-desktop-app) the button **Sample with Iris** asks Iris for it. A noise design that asks for something from the running world, such as the height of the land, has no picture in Studio at all. The page says **No preview** and names what is missing. The pack is fine all the same.

### The View tab

![The View tab](https://media.volmitsoftware.com/iris-assets/studio/generators/noise-view.webp)

| Name on screen | What it does | Start with | What changes |
|---|---|---|---|
| **Preview seed** | The world seed for this picture | 1337 | Another number shows the same terrain shape in another world. **Next sample** beside it picks a number for you. Use it to check that your hills look good everywhere and not only here |
| **Center X**, **Center Z** | The block in the middle of the picture | 0, 0 | Moves the picture |
| **Span in blocks** | The width of the picture | 512, from 4 to 65536 | Large values show whole continents, small values show single steps |
| **3D height** | How tall the relief is drawn | 1, from 0.01 to 1.08 | Only the drawing. The height in the world comes from the biome |

You can also scroll to zoom and pan with the arrow keys or with the left mouse button.

## Choose a style

The style is the pattern a layer starts with. There are 67 of them in seven families: **Utility**, **Smooth**, **Ridged**, **Cells**, **Hexagons**, **Patterns** and **Land shapes**.

<div class="studio-demo">
<p><strong>Change the pattern of a layer</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/noise-style-editor.webm" aria-label="Opening the list of noise styles, searching for vascular, choosing it and setting the style zoom to 2" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the style button in the **Layer** tab. The list **Noise styles** opens with a picture for each style.
2. Scroll through it, or type a part of a name in **Search choices**. Type `vascular`.
3. Click **VASCULAR**. The picture shows bright veins around dark cells.
4. Type `2` in **Style zoom** and press `Enter`. The veins are twice as far apart.
5. Click **Undo** at the top right to go back.

The [noise atlas](/iris/studio/68-noise-atlas) shows all styles beside each other and lets you try them. The list on the Iris side, with a hint for each style, is in [Noise Atlas](/iris/45-noise-atlas).

### Smooth land

Start here for simple hills. These styles have soft slopes, no visible grid and no level ground.

| `SIMPLEX` | `CLOUDS` | `IRIS` | `NOWHERE` |
|---|---|---|---|
| ![Even, round light and dark spots](https://media.volmitsoftware.com/iris-assets/studio/generators/style-simplex.webp) | ![Soft light and dark areas with finer and finer detail](https://media.volmitsoftware.com/iris-assets/studio/generators/style-clouds.webp) | ![Wispy, swirled noise](https://media.volmitsoftware.com/iris-assets/studio/generators/style-iris.webp) | ![Flowing bands that swirl around each other](https://media.volmitsoftware.com/iris-assets/studio/generators/style-nowhere.webp) |
| Even, round hills. Easy to understand, good for learning | The same hills with smaller hills on them. A good choice for natural ground | Pulled into wisps and folds. The style that Iris uses when you choose none | Broad flowing folds. Also good for [bending another style](#bend-a-pattern) |

### Land shapes

Each of these 22 styles draws one landform. Most of them keep a large part of the land level, so players can build there. With a **Style zoom** from 2 to 5 they have the size of real land.

| `PLATEAU` | `MOUNDS` | `RANGES` | `ALPINE` |
|---|---|---|---|
| ![Broad flat areas in six grays with soft edges](https://media.volmitsoftware.com/iris-assets/studio/generators/style-plateau.webp) | ![Soft bright domes on dark ground](https://media.volmitsoftware.com/iris-assets/studio/generators/style-mounds.webp) | ![Long bright chains with dark areas between them](https://media.volmitsoftware.com/iris-assets/studio/generators/style-ranges.webp) | ![Rough bright ridges above dark, calm areas](https://media.volmitsoftware.com/iris-assets/studio/generators/style-alpine.webp) |
| Broad level shelves at six heights, joined by gentle ramps. For plains and quiet land | Soft, rounded domes with level gaps between them | Long mountain chains with passes, and level valleys between them | Rough peaks above calm, nearly flat valley floors |

| `TERRACE` | `KARST` | `RAVINE` | `ERODED` |
|---|---|---|---|
| ![Flat steps with ragged outlines](https://media.volmitsoftware.com/iris-assets/studio/generators/style-terrace.webp) | ![Groups of small bright towers on dark ground](https://media.volmitsoftware.com/iris-assets/studio/generators/style-karst.webp) | ![A light plain cut by dark, branching channels](https://media.volmitsoftware.com/iris-assets/studio/generators/style-ravine.webp) | ![Ridges cut by many fine gullies](https://media.volmitsoftware.com/iris-assets/studio/generators/style-eroded.webp) |
| Mesas: level steps with steep edges | Groups of steep towers with open ground between them | A level top cut by winding channels | Slopes cut by gullies that run downhill. No level ground |

The others are `LEDGES`, `FAULTS`, `COLUMNS`, `BASIN`, `SINKHOLES`, `BRAIDED`, `POLYGONS`, `DRUMLINS`, `CUESTA`, `PLATES`, `ATOLLS`, `SASTRUGI`, `PATCHES` and `VEINS`. [Land styles](/iris/45-noise-atlas#land-styles) lists how large their shapes are and which zoom suits them.

Look at the picture before you set the height. In `KARST`, `MOUNDS` and `RANGES` most of the picture is dark, so most of the land lies at the minimum height and the shapes stand on it. In `RAVINE` most of it is light: the land lies at the maximum height and the shapes are cut into it.

### Billows, ridges and flowing lines

| `FRACTAL_BILLOW_SIMPLEX` | `FRACTAL_RM_SIMPLEX` | `FRACTAL_SMOKE` | `FRACTAL_WATER` |
|---|---|---|---|
| ![Light pillows with dark creases between them](https://media.volmitsoftware.com/iris-assets/studio/generators/style-fractal-billow-simplex.webp) | ![Bright crests over dark basins](https://media.volmitsoftware.com/iris-assets/studio/generators/style-fractal-rm-simplex.webp) | ![Dense curling smoke](https://media.volmitsoftware.com/iris-assets/studio/generators/style-fractal-smoke.webp) | ![Dense flowing streaks](https://media.volmitsoftware.com/iris-assets/studio/generators/style-fractal-water.webp) |
| Rounded domes with narrow creases, like old rock | Narrow connected ridges around rounded hollows | Very detailed curls. Use a large **Horizontal scale** with it | Very detailed streaks |

### Cells, veins and tiles

| `CELLULAR` | `CELLULAR_IRIS` | `CELLULAR_HEIGHT` | `VASCULAR` |
|---|---|---|---|
| ![Flat patches in different grays](https://media.volmitsoftware.com/iris-assets/studio/generators/style-cellular.webp) | ![Flat patches with uneven edges](https://media.volmitsoftware.com/iris-assets/studio/generators/style-cellular-iris.webp) | ![Bright middles and dark edges](https://media.volmitsoftware.com/iris-assets/studio/generators/style-cellular-height.webp) | ![Dark cells with bright veins](https://media.volmitsoftware.com/iris-assets/studio/generators/style-vascular.webp) |
| Flat patches with straight edges: plateaus of different heights | The same patches with natural, uneven edges | High in the middle, low at the edge: many separate mountains | Low in the middle, high at the edge: basins behind ridges |

| `HEXAGON` | `HEX_JAMES` | `CLOVER` | `GLOB` |
|---|---|---|---|
| ![Even hexagons](https://media.volmitsoftware.com/iris-assets/studio/generators/style-hexagon.webp) | ![Large and small hexagons](https://media.volmitsoftware.com/iris-assets/studio/generators/style-hex-james.webp) | ![Soft patches that melt into each other](https://media.volmitsoftware.com/iris-assets/studio/generators/style-clover.webp) | ![Dark bowls with bright rims](https://media.volmitsoftware.com/iris-assets/studio/generators/style-glob.webp) |
| Even hexagons | Hexagons filled with smaller hexagons | Soft, overlapping patches | Round pits with walls between them |

### Figures

These make land that looks designed, for example an alien planet or a desert.

| `DUNE` | `CRATER` | `VORTEX` | `STRATA` |
|---|---|---|---|
| ![Crescents that all face the same way](https://media.volmitsoftware.com/iris-assets/studio/generators/style-dune.webp) | ![Rings of different sizes](https://media.volmitsoftware.com/iris-assets/studio/generators/style-crater.webp) | ![Many small spirals](https://media.volmitsoftware.com/iris-assets/studio/generators/style-vortex.webp) | ![Folded parallel bands](https://media.volmitsoftware.com/iris-assets/studio/generators/style-strata.webp) |
| Crescent dunes with a gentle and a steep side | Bowls with raised rims | Spirals | Folded bands |

| `GYROID` | `TRUCHET` | `SCALES` | `SIERPINSKI_TRIANGLE` |
|---|---|---|---|
| ![Thin loops and curved lines](https://media.volmitsoftware.com/iris-assets/studio/generators/style-gyroid.webp) | ![Thin circles and arcs](https://media.volmitsoftware.com/iris-assets/studio/generators/style-truchet.webp) | ![Rows of overlapping scales](https://media.volmitsoftware.com/iris-assets/studio/generators/style-scales.webp) | ![A lace pattern of triangles](https://media.volmitsoftware.com/iris-assets/studio/generators/style-sierpinski-triangle.webp) |
| A maze of rounded walls | Loops and arcs of equal width | Overlapping scales | A strict pattern of triangles |

### One value, or a new one for every block

| `FLAT` | `STATIC` |
|---|---|
| ![A plain white picture](https://media.volmitsoftware.com/iris-assets/studio/generators/style-flat.webp) | ![A picture of random dots](https://media.volmitsoftware.com/iris-assets/studio/generators/style-static.webp) |
| Always 1. For land that is completely level | Gives every block its own random number. It is meant for mixing blocks in a [palette](/iris/studio/53-palettes). As land it would be a field of needles |

## Start from a mix

Under **Replace layers** stand five finished mixes. Each one replaces all layers of the open terrain shape. Click one, look, and change it from there. **Undo** brings your own layers back. A new terrain shape can begin with the same five.

<div class="studio-demo">
<p><strong>Try the five templates</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/noise-templates-editor.webm" aria-label="Clicking Continents, Ridges, Valleys, Dunes and Eroded cliffs one after the other" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

| **Continents** | **Ridges** | **Valleys** | **Dunes** | **Eroded cliffs** |
|---|---|---|---|---|
| ![Very wide soft shapes](https://media.volmitsoftware.com/iris-assets/studio/generators/template-continents.webp) | ![Broad bright crests between dark basins](https://media.volmitsoftware.com/iris-assets/studio/generators/template-ridges.webp) | ![Dark ground with lighter rises](https://media.volmitsoftware.com/iris-assets/studio/generators/template-valleys.webp) | ![Many small bright waves](https://media.volmitsoftware.com/iris-assets/studio/generators/template-dunes.webp) | ![Bright middles with dark gaps](https://media.volmitsoftware.com/iris-assets/studio/generators/template-cliffs.webp) |
| Two layers: very wide forms and a little roughness | One layer folded into crests | Low ground with rounded rises | Small, close waves | Raised middles that fall off at their edges, with a little roughness |

## Mix several layers

A terrain shape can hold as many layers as you like. A common mix has one large layer for the hills and one small, faint layer for the bumps on them.

<div class="studio-demo">
<p><strong>Put small bumps on wide hills</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/noise-layers-editor.webm" aria-label="Adding a second layer, making it small and faint, and looking at the result in 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Add layer**. Type `clouds` and click **CLOUDS**. The new layer is selected.
2. Type `0.4` in **Style zoom** and press `Enter`. The bumps become small. Both layers count the same, so the wide hills disappear among them.
3. Type `0.2` in **Opacity** of the layer and press `Enter`. The hills are back, with a rough surface.
4. Click **Solo** to see the selected layer alone. Click it again to see the mix.
5. Click **3D** to look at the result.

| Large layer | Small layer | Both at opacity 1 | Small layer at 0.2 |
|---|---|---|---|
| ![Wide soft hills](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-big.webp) | ![Many small spots](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-small.webp) | ![The small spots cover the wide hills](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-half.webp) | ![Wide hills with slight roughness](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-light.webp) |

For fine detail an **Opacity** from 0.1 to 0.25 is a good start.

The **Layer** tab lists the layers from top to bottom. The buttons around the list work on the selected layer:

| Name on screen | What it does |
|---|---|
| **Add layer** | Adds a pattern to the mix |
| **Add fracture** | Adds a layer *below* the selected one that shifts its picture. The shift is at most half a block, so you rarely see it. To bend a pattern use [style warp](#bend-a-pattern) |
| **Move branch…** | Puts the layer, with everything below it, in another place of the list |
| Arrow up, arrow down | Changes the order. The order of layers does not change the result, only the list |
| **Duplicate noise** | Copies the layer. Give the copy another **Seed**, or it paints the same picture |
| **Remove noise** | Deletes the layer |
| **Solo** | Shows only this layer in the picture. The world still uses the whole mix |

### Average or multiply

**Combine** in the **Output** tab decides how the layers come together.

| | **Average** | **Multiply** |
|---|---|---|
| Numbers | ![A mix with mean gray values](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-light.webp) | ![A dark mix with few bright spots](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-multiply.webp) |
| Land | ![Hills with bumps and a few lakes](https://media.volmitsoftware.com/iris-assets/studio/generators/land-average.webp) | ![A sea with small islands](https://media.volmitsoftware.com/iris-assets/studio/generators/land-multiply.webp) |
| What it does | Adds the layers and divides by the sum of their opacities. A layer with opacity 0.2 has a fifth of the weight of a layer with 1 | Multiplies the values. A place is high only where *every* layer is high |
| Use it for | Hills with detail. This is the normal choice | Rare peaks, scattered islands, or one layer that switches another one off |

With **Multiply** the result gets darker with every layer, because two numbers below 1 give a smaller number. A low opacity makes it darker still.

## Layer settings

Click a layer in the list to see these. All of them belong to the selected layer only.

| | |
|---|---|
| ![The upper half of the Layer tab](https://media.volmitsoftware.com/iris-assets/studio/generators/noise-layer.webp) | ![The lower half of the Layer tab](https://media.volmitsoftware.com/iris-assets/studio/generators/noise-layer-2.webp) |

### Style zoom

How large the pattern is. Start with 1. The smallest value is 0.00001.

| 0.5 | 1 | 3 |
|---|---|---|
| ![Many small spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-small.webp) | ![Medium spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-base.webp) | ![Wide soft areas](https://media.volmitsoftware.com/iris-assets/studio/generators/value-zoom.webp) |

At 1, most styles repeat their basic shape about every 64 blocks. At 3 the same shape is about 192 blocks wide. The height stays the same, so a small zoom makes steep land and a large zoom makes gentle land:

| Style zoom 0.7 | Style zoom 2 | Style zoom 5 |
|---|---|---|
| ![Land full of small steep bumps](https://media.volmitsoftware.com/iris-assets/studio/generators/land-small.webp) | ![Hills with lakes between them](https://media.volmitsoftware.com/iris-assets/studio/generators/land-hills.webp) | ![Two wide hills and a few lakes](https://media.volmitsoftware.com/iris-assets/studio/generators/land-big.webp) |

`STATIC`, noise designs and image maps have their own measure and do not use the 64 blocks. The sizes of the [land shapes](#land-shapes) are on the [Iris page](/iris/45-noise-atlas#land-styles).

### Exponent

Bends the values. Start with 1. Values between 0 and 1 stay between 0 and 1: black stays black and white stays white, only the grays move.

| 0.35 | 1 | 3 |
|---|---|---|
| ![Mostly light, with a few gray holes](https://media.volmitsoftware.com/iris-assets/studio/generators/value-lift.webp) | ![Even light and dark](https://media.volmitsoftware.com/iris-assets/studio/generators/value-base.webp) | ![Mostly black, with a few bright spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-exponent.webp) |
| ![High ground with a few hollows](https://media.volmitsoftware.com/iris-assets/studio/generators/relief-lift.webp) | ![Hills and hollows](https://media.volmitsoftware.com/iris-assets/studio/generators/relief-hills.webp) | ![Low ground with a few rises](https://media.volmitsoftware.com/iris-assets/studio/generators/relief-exponent.webp) |

Above 1 you get wide low ground with few peaks. Below 1 you get high plains with narrow valleys. In a pack with sea, the exponent decides how much land there is:

| Exponent 0.4 | Exponent 1 | Exponent 2.5 |
|---|---|---|
| ![Land without water](https://media.volmitsoftware.com/iris-assets/studio/generators/land-lift.webp) | ![Land with lakes](https://media.volmitsoftware.com/iris-assets/studio/generators/land-hills.webp) | ![Sea with islands](https://media.volmitsoftware.com/iris-assets/studio/generators/land-exponent.webp) |

There is a **Style exponent** (0.01562 to 64) and an **Exponent** of the layer. The style exponent works first, on the raw pattern. In a layer with opacity 1 both do the same.

### Seed

| Seed 279 | Seed 291 |
|---|---|
| ![One arrangement of spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-base.webp) | ![Another arrangement of the same kind of spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-seed.webp) |

Another number gives another arrangement of the same pattern. Two layers with the same style need different seeds, or their hills lie exactly on top of each other. **Set style seed** gives the style a fixed number of its own. Use the same style seed in two places to line their patterns up, for example hills and the plants on them. **Inherit seed** removes it again.

### Negative, Parametric, Bezier and Sin centered

Four switches that change the curve from low to high. A switch shows **True** when it is on and **False** when it is off. All four start switched off.

| Off | **Negative** | **Parametric** | **Bezier** | **Sin centered** |
|---|---|---|---|---|
| ![Even light and dark](https://media.volmitsoftware.com/iris-assets/studio/generators/value-base.webp) | ![The same picture with light and dark swapped](https://media.volmitsoftware.com/iris-assets/studio/generators/value-negative.webp) | ![The same picture with strong contrast](https://media.volmitsoftware.com/iris-assets/studio/generators/value-parametric.webp) | ![The same picture with more contrast](https://media.volmitsoftware.com/iris-assets/studio/generators/value-bezier.webp) | ![Bright lines around dark spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-sine.webp) |
| The plain pattern | Turns it upside down. Hills become hollows | Flat tops and flat floors with steep slopes between them | The same with softer slopes | The middle becomes the top. Every slope turns into a ridge |

**Negative** and **Sin centered** together with an **Exponent** of 3 give mountain ridges:

| Plain | **Negative** | **Sin centered**, exponent 3 |
|---|---|---|
| ![Hills with lakes](https://media.volmitsoftware.com/iris-assets/studio/generators/land-hills.webp) | ![The hills where the lakes were](https://media.volmitsoftware.com/iris-assets/studio/generators/land-negative.webp) | ![High narrow crests above deep lakes](https://media.volmitsoftware.com/iris-assets/studio/generators/land-ridges.webp) |

### Octaves

| 1 | 4 |
|---|---|
| ![Large smooth spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-octave.webp) | ![The same large shapes with fine detail](https://media.volmitsoftware.com/iris-assets/studio/generators/value-octaves.webp) |

Paints smaller copies of the pattern on top of the large one. Each copy has half the size and half the strength of the one before. Start with 1, up to 16. More octaves make the ground rougher, and they also pull the values toward the middle, so peaks become lower.

| Octaves | Use it for |
|---|---|
| 1 | Clean, simple forms. Right for most [land shapes](#land-shapes), because more octaves put bumps on their level ground |
| 2 to 3 | Some detail on the slopes. Enough for most hills |
| 4 to 6 | Rough ground with many small bumps |

There are two of these settings. **Style octaves** belongs to the style, **Octaves** to the layer. Iris multiplies them, so 2 and 3 make 6. Set one of them and leave the other at 1. `CLOUDS` already has 4 of its own. The highest total is 16.

Each octave is another picture that Iris has to calculate, so take only as many as you can see. `FLAT`, `STATIC`, noise designs and image maps have no octaves.

### Offset

| 0 | **Offset X** 40 |
|---|---|
| ![One arrangement](https://media.volmitsoftware.com/iris-assets/studio/generators/value-base.webp) | ![The same arrangement moved to the left](https://media.volmitsoftware.com/iris-assets/studio/generators/value-offset.webp) |

**Offset X** and **Offset Z** move the pattern. Use them when a mountain stands in the wrong place. The number counts after the **Zoom** of the layer, so with **Zoom** 2 an offset of 40 moves the pattern by 80 blocks. The offsets in the **Output** tab have [another effect](#output-settings).

**Offset Y** adds a number to the value instead. At 0.2 everything is a fifth of the band higher, and the peaks rise above its maximum. For height it is better to change the [terrain band](#put-it-into-the-world).

### Cells from any pattern

**Cell frequency** cuts a pattern into flat patches. 0 switches it off. As soon as it is above 0, **Cell zoom** appears.

| `STATIC`, off | Cell frequency 3 | Cell frequency 3, cell zoom 2 |
|---|---|---|
| ![Random dots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-static.webp) | ![Flat patches](https://media.volmitsoftware.com/iris-assets/studio/generators/value-cells.webp) | ![Flat patches twice as large](https://media.volmitsoftware.com/iris-assets/studio/generators/value-cells-big.webp) |

A patch is about 100 divided by the frequency blocks wide, so 3 makes patches of about 33 blocks. **Cell zoom** multiplies that. A higher frequency makes smaller patches.

### Bend a pattern

Veins, cells and hexagons have straight edges. A *warp* pushes every dot a little to the side, and the push comes from a second pattern.

<div class="studio-demo">
<p><strong>Bend straight veins</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/noise-warp-editor.webm" aria-label="Adding a NOWHERE warp to a vascular pattern and changing its strength and zoom" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Select the layer and click **Add style warp**.
2. Type `nowhere` and click **NOWHERE**. The edges begin to bend.
3. Type `60` in **Strength** under **Warp 1** and press `Enter`. The bends reach farther.
4. Type `1.5` in **Zoom** under **Warp 1** and press `Enter`. Each bend is wider.

| No warp | `NOWHERE`, zoom 0.2, strength 18 |
|---|---|
| ![Straight veins](https://media.volmitsoftware.com/iris-assets/studio/generators/value-veins.webp) | ![Veins with curled edges](https://media.volmitsoftware.com/iris-assets/studio/generators/value-veins-warp.webp) |

| Name on screen | What it does | Start with | What changes |
|---|---|---|---|
| **Zoom** | How wide one bend is, compared with the pattern | 0.35 | Small values fray the edges, large values make broad curves |
| **Strength** | How far a dot can move, in blocks. It moves half of that to either side | 18 | 0 changes nothing. Around 18 the edges look natural. Above 50 the first pattern is hard to recognize |
| **Exponent** | Bends the values of the warp | 1 | Above 1 the push goes mostly to one side |

| No warp | Strength 18 | Strength 60 | Zoom 0.1 |
|---|---|---|---|
| ![Round spots](https://media.volmitsoftware.com/iris-assets/studio/generators/value-base.webp) | ![Spots with cloudy edges](https://media.volmitsoftware.com/iris-assets/studio/generators/value-warp.webp) | ![Many curled streaks](https://media.volmitsoftware.com/iris-assets/studio/generators/value-warp-strong.webp) | ![Spots with a grainy edge](https://media.volmitsoftware.com/iris-assets/studio/generators/value-warp-fine.webp) |

### The other settings of a layer

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Enabled** | Switches the layer on and off | on | Off keeps the settings and adds nothing to the mix. With **Average** the empty layer still counts in the division, so the land gets lower. Set **Opacity** to 0 to leave a layer out completely |
| **Zoom** | The size of the layer, together with its fractures | 1, at least 0.0001 | Works like **Style zoom**. Both are multiplied |
| **Opacity** | How strong the layer is in the mix | 1, from 0 to 1 | See [Mix several layers](#mix-several-layers). A single averaged layer with **Exponent** 1 looks the same at every opacity, because the average divides by it again |
| **Noise design** | Takes the values from a [noise design](/iris/studio/69-noise-designer) instead of a style | none | The style is ignored. **Edit noise design** opens it |
| **Image map** | Takes the values from [a picture of yours](/iris/studio/59-image-maps) | none | The style is ignored. **Edit image map** opens it |

Iris applies the settings of a layer in a fixed order: the style first, then **Opacity**, **Negative**, **Exponent**, **Offset Y**, **Parametric**, **Bezier** and **Sin centered**.

## Output settings

The **Output** tab works on the finished mix.

| | |
|---|---|
| ![The upper half of the Output tab](https://media.volmitsoftware.com/iris-assets/studio/generators/noise-output.webp) | ![The lower half of the Output tab](https://media.volmitsoftware.com/iris-assets/studio/generators/noise-output-2.webp) |

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Combine** | **Average** or **Multiply** | **Average** | See [Average or multiply](#average-or-multiply) |
| **Seed** | The seed of the whole terrain shape | 1 | Another number rearranges all layers at once |
| **Zoom** | The size of the whole mix | 1, at least 0.001 | 2 makes everything twice as wide, with the same height |
| **Opacity** | The strength of the whole mix | 1, at least 0 | 0.5 cuts every height in half. Above 1 the peaks rise above the maximum of the terrain band |
| **Exponent** | Bends the finished values | 1, at least 0.001 | Above 1 more low ground, below 1 more high ground |
| **Surface detail** | How much of the finest detail stays | 1, from 0 to 1 | 0 draws straight slopes between points six blocks apart, which removes single-block steps. Large forms stay |
| **Offset X**, **Offset Z** | Moves the whole mix and counts into its seed | 0 | You get another arrangement of the same kind of hills. To move a pattern, use the [offsets of its layer](#offset) |

| **Opacity** 1 | **Opacity** 0.5 | **Exponent** 2.5 |
|---|---|---|
| ![The plain mix](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-big.webp) | ![The mix at half brightness](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-opacity.webp) | ![The mix with larger dark areas](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-exponent.webp) |

| **Surface detail** 1 | **Surface detail** 0 |
|---|---|
| ![Grainy noise](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-detail.webp) | ![The same noise with larger, softer grain](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-smooth.webp) |

### Soft borders between biomes

Where a mountain biome meets a plain, the ground has to get from one height to the other. *Interpolation* does this: for every column of blocks Iris looks at the biomes around it and blends their heights.

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Interpolation** | The method of blending | `BILINEAR_STARCAST_6` | `ROUND` gives soft slopes that look the same in every direction. For the names with a number at the end, a higher number looks in more directions and gives rounder transitions. `NONE` gives a hard step at the border |
| **Horizontal scale** | How far Iris looks, in blocks | 7, from 1 to 8192 | Small values make steep borders. 50 lets a mountain rise slowly from the plain. Large values also flatten small biomes |

Every terrain shape keeps its own form and height range. If a biome uses two of them, Iris adds them on top of each other, whatever settings they have here. Where two neighboring biomes use different terrain shapes, one fades out while the other fades in. Give both the same method and scale if you see a dip or a swell along such a border. [The Iris page about generators](/iris/14-generators-noise#step-2-every-generator-keeps-its-own-height-range) explains this with an example.

### Cliffs

Cliffs cut a slope into steps.

| **Cliff height max** 0 | Min and max 20 | Min and max 48 | Min 8, max 60 with a `CELLULAR` source |
|---|---|---|---|
| ![A soft slope](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-big.webp) | ![Several flat steps](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-cliffs.webp) | ![Few large steps](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-cliffs-tall.webp) | ![Steps that differ from patch to patch](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-cliffs-mixed.webp) |
| ![Hills](https://media.volmitsoftware.com/iris-assets/studio/generators/relief-hills.webp) | ![Hills cut into terraces](https://media.volmitsoftware.com/iris-assets/studio/generators/relief-cliffs.webp) | ![A few high tables](https://media.volmitsoftware.com/iris-assets/studio/generators/relief-cliffs-tall.webp) | |

Both cliff heights count into the seed, so a new number also arranges the hills anew. The layers in these pictures have matching seeds, which keeps the hills in place and lets you compare the steps.

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Cliff height max** | The tallest step. Cliffs are on when this is above 0 | 0, from 0 to 8192 | The scale goes from 0 to 255 for the whole range of the noise. 20 gives about 13 steps, 64 gives four |
| **Cliff height min** | The smallest step | 0, from 0 to 8192 | With the same number in both, all steps are equal. With different numbers the cliff source chooses for each place |
| **Choose cliff source** | The noise that chooses the height of a step | a plain layer | `CELLULAR` gives each patch of land its own steps |
| **Cliff zoom** | The size of the cliff source | 1 | Larger patches with the same steps |
| **Reset cliff source** | Removes the source | | |

A step in blocks depends on the terrain band. In a band 60 blocks tall, a step of 20 is 20 ÷ 255 × 60, so about 5 blocks.

### Cells and cracks

These settings lay a net of cells over the land and lower the inside of each cell. Raised bands stay between the cells.

| **Cell fracture height** 0 | 0.3, cell percent size 0.3 | Cell percent size 0.6 | **Cell fracture zoom** 0.5 | **Cell fracture shuffle** 0 |
|---|---|---|---|---|
| ![A soft slope](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-big.webp) | ![Large dark cells with light bands](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-cracks.webp) | ![Smaller dark cells with wide bands](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-cracks-less.webp) | ![Twice as many small cells](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-cracks-zoom.webp) | ![Cells with straight edges](https://media.volmitsoftware.com/iris-assets/studio/generators/mix-cracks-even.webp) |

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Cell fracture height** | What the inside of a cell is multiplied by | 0, which means off | 0.3 lowers it to a third. Values near 1 leave almost no edge. Above 1 the cells rise instead |
| **Cell fracture zoom** | The size of the cells | 1, at least 0.001 | Smaller values make more and smaller cells |
| **Cell fracture shuffle** | How uneven the edges are | 12, at least 0 | 0 gives straight edges |
| **Cell percent size** | How much land stays at full height | 0.75, from 0 to 1 | A lower value makes the sunken part larger and the bands narrower |

| Without | With cells, height 0.3 and percent size 0.3 |
|---|---|
| ![Hills with lakes](https://media.volmitsoftware.com/iris-assets/studio/generators/land-hills.webp) | ![Hills with steep basins filled with water](https://media.volmitsoftware.com/iris-assets/studio/generators/land-cracks.webp) |

## Put it into the world

A terrain shape becomes land when a [biome](/iris/studio/01-concepts#biome) uses it. The biome says how many blocks lie between black and white, and this range is called a *terrain band*.

<div class="studio-demo">
<p><strong>Give a biome its hills</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/noise-terrain-editor.webm" aria-label="Opening a flat biome, adding a terrain shape with a band from minus 6 to 70 and turning the land in 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** in the tree, then the biome. It opens on **Design → Geography**, with its land in 3D.
2. Click **Add terrain shape** below **Terrain offsets** and choose your terrain shape.
3. Type `-6` in **Min** and press `Enter`. This is the lowest ground.
4. Type `70` in **Max** and press `Enter`. This is the highest ground.
5. Read the line below. It tells you the finished heights, here `Y 57 to 133 at sea level 63`.
6. Hold the right mouse button and drag to turn the land.

| Name on screen | What it does | Start with and limits | What changes |
|---|---|---|---|
| **Terrain shape** | The pattern of this band. The button behind it opens the terrain shape | | Another shape with the same heights |
| **Min** | The height of black, in blocks above or below sea level | 2, from -2032 to 2032 | Below 0 the lowest ground is under water |
| **Max** | The height of white | 8, from -2032 to 2032 | Raises the peaks. The distance to the minimum decides how steep the land is. With the same number in both the land is level |

A new band goes only from 2 to 8, so the land looks almost flat until you raise **Max**.

| 4 to 16 | 4 to 54 | 4 to 150 | -50 to 40 |
|---|---|---|---|
| ![Almost flat land](https://media.volmitsoftware.com/iris-assets/studio/generators/land-low.webp) | ![Hills](https://media.volmitsoftware.com/iris-assets/studio/generators/land-mid.webp) | ![High steep mountains](https://media.volmitsoftware.com/iris-assets/studio/generators/land-high.webp) | ![Islands in a sea](https://media.volmitsoftware.com/iris-assets/studio/generators/land-sea.webp) |
| Plains | Hills | Mountains | Islands and bays |

The page of the biome shows this biome alone. Click **3D world** in the tree, or press `5`, to see it among its neighbors. [Geography](/iris/studio/52-geography#a-biome) explains the other settings of a biome.

In Minecraft, land that is already made keeps its blocks. Look at a part of the world where nobody has been, or make a fresh world.

The tab [**Uses**](/iris/studio/64-pack-references) of a terrain shape names every biome that uses it. Click a line to go to that setting. A terrain shape can serve many biomes, and each biome has its own band. Changing the terrain shape changes all of them.

A biome can use more than one terrain shape. Click **Add terrain shape** again for the next one. Their heights add up: two bands of 4 to 40 make land from 8 to 80. To take one away, open **Settings** and remove it from the list `generators`.

### What else uses noise

Styles do more than make hills. The same list opens wherever Iris has to decide *where* something goes:

| Where | What the noise decides |
|---|---|
| [Dimension](/iris/14-generators-noise#dimension-level-noise) | Where land and sea are, where regions and biomes lie and how their borders swirl |
| [Materials](/iris/studio/53-palettes) | Which block of a palette lies where |
| [Biome layers](/iris/13-biomes) | How thick a layer of dirt or sand is |
| [Volumetric terrain](/iris/47-volumetric-terrain) | Overhangs and holes in the ground |
| [Caves](/iris/studio/62-cave-explorer) | Where the rock is hollow |

In 3D, noise is a cloud of numbers instead of a flat picture: every block has a value, also below the ground. Palettes and caves use it that way. The **3D** button in the noise editor shows a flat picture as a relief, which is the way hills use it.

## Write a formula

When no style and no mix of layers gives the form you want, build your own pattern. A *noise design* takes the place of a style in a layer. You put it together from patterns and operations, or write it as a formula, for example for one round island in the middle of the world. The [noise designer](/iris/studio/69-noise-designer) has its own page.

To use a finished one, click **Noise design** under the style button in the **Layer** tab and choose it.
