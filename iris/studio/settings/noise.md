---
title: "Settings: Noise and blending"
description: "Noise styles, ranges with noise, and how heights are blended"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, noise"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Noise decides everything that changes from place to place: hills, borders of biomes, patches of flowers. Here are the settings of a noise style, all the styles you can choose, and the ways to blend heights.

How it works in the world is on [Noise Atlas](/iris/45-noise-atlas).

## Noise style {#generatorstyle}

A kind of noise with its size and shape. It is used wherever something in the pack should vary from place to place. The name of the style alone works too, such as `"SIMPLEX"`.

Used on the pages [Biomes](/iris/studio/settings/biomes), [Dimensions](/iris/studio/settings/dimensions), [Caves](/iris/studio/settings/caves), [Ground, plants and ores](/iris/studio/settings/surface), [Rivers, ponds and lakes](/iris/studio/settings/water), [Expressions](/iris/studio/settings/expressions), [Noise and blending](/iris/studio/settings/noise), [Generators](/iris/studio/settings/generators), [Parts of a procedural object](/iris/studio/settings/procedural-parts), [Generated structures](/iris/studio/settings/structure-layouts), [Placing objects](/iris/studio/settings/object-placement).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Style**<br>`style`{#generatorstyle-style} | The kind of noise. It is used when neither expression nor [`imageMap`](#generatorstyle-imageMap) is set. | [Noise style](#values-noisestyle) | `FLAT` |
| **Cellular frequency**<br>`cellularFrequency`{#generatorstyle-cellularFrequency} | Breaks the noise up into cells when it is above 0. A higher number makes smaller cells. | Number, 0 or more | `0` |
| **Cellular zoom**<br>`cellularZoom`{#generatorstyle-cellularZoom} | How wide those cells are. | Number | `1` |
| **Zoom**<br>`zoom`{#generatorstyle-zoom} | How wide the shapes are. 2 makes them twice as wide. | Number, 0.00001 or more | `1` |
| **Expression**<br>`expression`{#generatorstyle-expression} | A formula from the expressions folder instead of a noise style. | Name of a file in [`expressions`](/iris/studio/settings/expressions) | Not set |
| **Image map**<br>`imageMap`{#generatorstyle-imageMap} | A picture from the image-maps folder instead of a noise style. | Name of a file in [`image-maps`](/iris/studio/settings/image-maps) | Not set |
| **Multiplier**<br>`multiplier`{#generatorstyle-multiplier} | How many blocks this noise pushes the noise that it bends. It only counts inside fracture. | Number, 0.00001 or more | `1` |
| **Fracture**<br>`fracture`{#generatorstyle-fracture} | Another noise that bends this one, for swirls and rough edges. | [Noise style](#generatorstyle) | Not set |
| **Exponent**<br>`exponent`{#generatorstyle-exponent} | Bends the values. Above 1 low values get lower and the high ones stand out, below 1 the other way around. | Number, 0.01562 to 64 | `1` |
| **Octaves**<br>`octaves`{#generatorstyle-octaves} | Layers of detail. Every octave adds the same noise at half the size and half the strength, and costs about as much as the first. Multiplies the octaves a style already has, up to 16. `FLAT`, `STATIC`, expressions and image maps have no octaves. | Whole number, 1 to 16 | `1` |
| **Cache size**<br>`cacheSize`{#generatorstyle-cacheSize} | Keeps values of the noise in memory when it is above 0. | Whole number, 0 to 8192 | `0` |
| **Seed**<br>`seed`{#generatorstyle-seed} | A number of your own for this noise. Styles with the same seed have the same shapes in the same places. In child biomes, palettes and decorators only zoom sets the size of a style with a seed. | Whole number | Not set |

## Blending {#interpolator}

How different heights are blended into each other.

Used by [Generators: Interpolator](/iris/studio/settings/generators#interpolator).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Function**<br>`function`{#interpolator-function} | How the height range of the generator is blended between biomes. A biome that does not use the generator counts as a range of 0 to 0. | One of [28 values](#values-interpolationmethod) | **Required.** Starts as `BILINEAR_STARCAST_6` |
| **Horizontal scale**<br>`horizontalScale`{#interpolator-horizontalScale} | How many blocks around each spot are blended. A small number keeps more detail, a large one is smoother. | Number, 1 to 8192 | **Required.** Starts as `7` |

## Noise between two heights {#shapedgeneratorstyle}

Noise with a lowest and a highest value in blocks.

Used by [Dimensions: Overlay noise](/iris/studio/settings/dimensions#overlayNoise).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Generator**<br>`generator`{#shapedgeneratorstyle-generator} | The generator, by its file name. | [Noise style](#generatorstyle) | **Required.** Starts as `{"style": "IRIS"}` |
| **Min**<br>`min`{#shapedgeneratorstyle-min} | The lowest value, in blocks. | Whole number, -2032 to 2032 | **Required.** Starts as `0` |
| **Max**<br>`max`{#shapedgeneratorstyle-max} | The highest value, in blocks. | Whole number, -2032 to 2032 | **Required.** Starts as `0` |

## Range with noise {#styledrange}

Two numbers and the noise that picks a value between them.

Used by [Noise cave: Density threshold](/iris/studio/settings/caves#caveprofile-densityThreshold), [Object placement: Density style](/iris/studio/settings/object-placement#objectplacement-densityStyle).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#styledrange-min} | The lowest value. | Number | `16` |
| **Max**<br>`max`{#styledrange-max} | The highest value. | Number | `32` |
| **Style**<br>`style`{#styledrange-style} | The noise that picks a value between min and max. | [Noise style](#generatorstyle) | `{"style": "STATIC"}` |

## Values to choose from {#choices}

### Noise style, Style {#values-noisestyle}

Used by [Noise style: Style](#generatorstyle-style).

The [Noise Atlas](/iris/45-noise-atlas) has a picture of each style, and so does the list in Studio.

#### Utility

| Value | What it does |
|---|---|
| `FLAT` | Always 1. |
| `STATIC` | A new random value for every block, like TV static. For scattering blocks, not for terrain. |

#### Smooth

| Value | What it does |
|---|---|
| `SIMPLEX` | Smooth, round hills and hollows of one size. The cheapest smooth noise. |
| `CLOUDS` | Soft shapes with finer and finer detail on top: `SIMPLEX` with 4 octaves. |
| `CLOVER` | Flat patches of random height that melt into each other. |
| `IRIS` | `SIMPLEX` pulled into wisps and folds. The signature noise of Iris. |
| `NOWHERE` | Broad flowing folds, calmer and wider than `IRIS`. |
| `FRACTAL_WATER` | Long flowing lines, like ripples on water. |
| `FRACTAL_SMOKE` | Dense curls and swirls, like smoke. Rough as terrain. |
| `SIMPLEX_VASCULAR` | Bundles of curved streaks that turn around cell borders. |
| `SIMPLEX_CELLS` | `SIMPLEX` broken along cell borders, like shifted glass. |

#### Ridged

| Value | What it does |
|---|---|
| `FRACTAL_BILLOW_SIMPLEX` | Rounded pillows with narrow creases between them. |
| `BILLOWS` | Puffed bumps with sharp creases and fine detail: `FRACTAL_BILLOW_SIMPLEX` with 4 octaves. |
| `FRACTAL_BILLOW_IRIS` | `FRACTAL_BILLOW_SIMPLEX` with creases bent like `IRIS`. |
| `FRACTAL_RM_SIMPLEX` | Narrow connected ridges around rounded hollows. |
| `NOWHERE_SUPERFRACTAL` | Ridge lines drawn out into long flowing curves. |

#### Cells

| Value | What it does |
|---|---|
| `CELLULAR` | Straight-edged cells, each with its own level height. |
| `CELLULAR_IRIS` | Level cells with ragged, wavy borders. |
| `NOWHERE_CELLULAR` | Level cells melted into long curved patches, like camouflage. |
| `CELLULAR_HEIGHT` | A peak in the middle of every cell that falls to 0 at its border. |
| `CELLULAR_HEIGHT_IRIS` | Cell peaks with folded, wavy slopes. |
| `VASCULAR` | A net of ridges along the cell borders, with a hollow in every cell. |
| `VASCULAR_IRIS` | The border net of `VASCULAR` with folded, wavy lines. |
| `NOWHERE_VASCULAR` | The border net of `VASCULAR` drawn out into long flowing curves. |
| `SHARDS` | Large overlapping blocks like tinted glass, with straight edges in every direction. |
| `GLOB` | Round pits that press against each other, with walls between them. |

#### Hexagons

| Value | What it does |
|---|---|
| `HEXAGON` | Regular hexagons, each with one level height. Neighbors are close in height. |
| `HEX_RANDOM_SIZE` | Large whole hexagons next to hexagons divided into many small ones. |
| `HEX_JAMES` | Hexagons filled with smaller hexagons, over and over, on a soft height field. |

#### Patterns

| Value | What it does |
|---|---|
| `SIERPINSKI_TRIANGLE` | Triangles made of smaller triangles, in rows. |
| `GYROID` | Warped gyroid sheets form rounded mazes in 2D and interconnected labyrinths in 3D. |
| `QUASICRYSTAL` | Fivefold wave interference forms non-repeating stars, rosettes, and crystalline contours. |
| `TRUCHET` | Connected quarter-circle ribbons form tiled loops that twist continuously through height. |
| `CRATER` | Scattered bowls with raised rims form crater fields in 2D and hollow shells in 3D. |
| `VORTEX` | Seeded spiral arms form swirling eddies in 2D and winding funnels in 3D. |
| `DUNE` | Seeded crescent dunes with asymmetric slopes and smooth height-dependent drift. |
| `STRATA` | Folded sedimentary bands with varying thickness through the volume. |
| `WOOD` | Distorted growth rings and knot-like forms with variation through height. |
| `GABOR` | Seeded oriented wave packets form a sparse directional ripple texture. |
| `MARBLE` | Turbulent stone veins separate broad smooth regions. |
| `SCALES` | Overlapping scalloped scales form a seeded tiled surface. |
| `CHLADNI` | Standing-wave nodes form plate-like figures that change through height. |
| `KALEIDOSCOPE` | Mirrored wedge motifs repeat at a local scale with seeded variation. |
| `MENGER_SPONGE` | Recursive cubic voids form a three-dimensional sponge with square-hole slices. |
| `CIRCUIT` | Orthogonal tracks and ring pads form connected circuits that shift through height. |

#### Land shapes

| Value | What it does |
|---|---|
| `PLATEAU` | Broad level shelves at six heights, joined by gentle ramps. About 60% of the area is truly level. |
| `TERRACE` | Mesa steps: level treads with steep risers and ragged outlines. |
| `LEDGES` | Stacked slabs with cut-out edges: level tops and sudden drops. Overhanging shelves in 3D. |
| `FAULTS` | Level blocks shifted up and down along long straight breaks. |
| `COLUMNS` | Six-sided basalt columns whose flat tops climb in steps along a slow slope. |
| `BASIN` | Wide bowls with level floors at different heights and broad soft rims. |
| `SINKHOLES` | Level ground broken by round pits with steep walls. The opposite of `KARST`. |
| `RAVINE` | A level top cut by winding channels that branch into shallower side channels. |
| `BRAIDED` | A level plain with shallow channels that split and join again around islands. |
| `POLYGONS` | Level cells walled in by low rims, like dried mud or salt pans. |
| `KARST` | Groups of steep towers and cones with open level ground between them. |
| `MOUNDS` | Soft, rounded domes of mixed size with level gaps. |
| `DRUMLINS` | Low stretched hills lined up like a school of fish, with level ground between them. |
| `CUESTA` | One-sided hills that all face the same way: a long gentle back slope and a steep front. |
| `PLATES` | Broken plates tilted against each other, with pressure ridges along the seams. |
| `RANGES` | Long connected mountain chains with passes, and level ground between them. |
| `ALPINE` | Rough, ridged peaks above calm, nearly flat valley floors. |
| `ERODED` | Ridges and slopes cut by gullies that run downhill. |
| `ATOLLS` | Broken ring islands around calm shallow lagoons. |
| `SASTRUGI` | Fine wind-cut ridges that all run the same way. |
| `PATCHES` | A soft mask, 0 or 1 almost everywhere. Use it to mix two other noises. |
| `VEINS` | Winding threads that thicken, thin out and end. Round tubes in 3D. |

### Blending, Function {#values-interpolationmethod}

Used by [Blending: Function](#interpolator-function).

| Value | What it does |
|---|---|
| `NONE` | No blending. Every spot takes the height of the closest measured point, which leaves steps. |
| `BILINEAR` | Blends 4 points around each spot in a straight line. Fast, but squares can show. |
| `STARCAST_3` | Looks for the closest border in 3 directions and breaks up steep cliffs. It is mostly used together with another method, such as `BILINEAR_STARCAST_9`. |
| `STARCAST_6` | Looks for the closest border in 6 directions and breaks up steep cliffs. It is mostly used together with another method, such as `BILINEAR_STARCAST_9`. |
| `STARCAST_9` | Looks for the closest border in 9 directions and breaks up steep cliffs. It is mostly used together with another method, such as `BILINEAR_STARCAST_9`. |
| `STARCAST_12` | Looks for the closest border in 12 directions and breaks up steep cliffs. It is mostly used together with another method, such as `BILINEAR_STARCAST_9`. |
| `BILINEAR_STARCAST_3` | First breaks up steep cliffs like STARCAST, then smooths the rest like `BILINEAR`. The number at the end is the count of directions. |
| `BILINEAR_STARCAST_6` | First breaks up steep cliffs like STARCAST, then smooths the rest like `BILINEAR`. The number at the end is the count of directions. |
| `BILINEAR_STARCAST_9` | First breaks up steep cliffs like STARCAST, then smooths the rest like `BILINEAR`. The number at the end is the count of directions. |
| `BILINEAR_STARCAST_12` | First breaks up steep cliffs like STARCAST, then smooths the rest like `BILINEAR`. The number at the end is the count of directions. |
| `HERMITE_STARCAST_3` | First breaks up steep cliffs like STARCAST, then smooths the rest like `HERMITE`. The number at the end is the count of directions. |
| `HERMITE_STARCAST_6` | First breaks up steep cliffs like STARCAST, then smooths the rest like `HERMITE`. The number at the end is the count of directions. |
| `HERMITE_STARCAST_9` | First breaks up steep cliffs like STARCAST, then smooths the rest like `HERMITE`. The number at the end is the count of directions. |
| `HERMITE_STARCAST_12` | First breaks up steep cliffs like STARCAST, then smooths the rest like `HERMITE`. The number at the end is the count of directions. |
| `BILINEAR_BEZIER` | Like `BILINEAR`, but along a Bezier curve, so that slopes start and end gently. |
| `BILINEAR_PARAMETRIC_2` | Like `BILINEAR`, but slopes start and end gently, with a curve of strength 2. |
| `BILINEAR_PARAMETRIC_4` | Like `BILINEAR`, but slopes start and end gently, with a curve of strength 4. |
| `BILINEAR_PARAMETRIC_1_5` | Like `BILINEAR`, but slopes start and end gently, with a curve of strength 1.5. |
| `ROUND` | Averages everything within a circle, with less weight toward the edge. The slopes are soft and look the same in every direction. As wide as `BILINEAR_STARCAST_9` at the same scale. |
| `BICUBIC` | Blends 16 points around each spot. It is smooth, but the ground can go a little too high or too low next to a large step. |
| `HERMITE` | Smooth like `BICUBIC`, but faster. |
| `CATMULL_ROM_SPLINE` | Like `BICUBIC` without tension, so that slopes are looser. |
| `HERMITE_TENSE` | Like `BICUBIC` with the most tension, so that slopes are tighter. |
| `HERMITE_LOOSE` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_HALF_POSITIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_HALF_NEGATIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_FULL_POSITIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_FULL_NEGATIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
