---
title: "Settings: Noise and blending"
description: "Noise styles, ranges with noise, and how heights are blended"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, noise"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Noise decides everything that changes from place to place: hills, borders of biomes, patches of flowers. Here are the settings of a noise style, all the styles you can choose, and the ways to blend heights.

How it works in the world is on [Noise Atlas](/iris/45-noise-atlas).

## Noise style {#generatorstyle}

A kind of noise with its size and shape. It is used wherever something in the pack should vary from place to place. The name of the style alone works too, such as `"SIMPLEX"`.

Used on the pages [Biomes](/iris/studio/settings/biomes), [Dimensions](/iris/studio/settings/dimensions), [Caves](/iris/studio/settings/caves), [Ground, plants and ores](/iris/studio/settings/surface), [Rivers, ponds and lakes](/iris/studio/settings/water), [Expressions](/iris/studio/settings/expressions), [Noise and blending](/iris/studio/settings/noise), [Generators](/iris/studio/settings/generators), [Mods](/iris/studio/settings/mods), [Placing objects](/iris/studio/settings/object-placement).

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
| **Cache size**<br>`cacheSize`{#generatorstyle-cacheSize} | Keeps values of the noise in memory when it is above 0. | Whole number, 0 to 8192 | `0` |
| **Seed**<br>`seed`{#generatorstyle-seed} | A number of your own for this noise. Styles with the same seed have the same shapes in the same places. In child biomes, palettes and decorators only zoom sets the size of a style with a seed. | Whole number | Not set |

## Blending {#interpolator}

How different heights are blended into each other.

Used by [Generators: Interpolator](/iris/studio/settings/generators#interpolator).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Function**<br>`function`{#interpolator-function} | The way in which the heights are blended. | One of [27 values](#values-interpolationmethod) | **Required.** Starts as `BILINEAR_STARCAST_6` |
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

Used by [Noise style: Style](#generatorstyle-style), [Noise styles to swap: Find](/iris/studio/settings/mods#modnoisestylereplacer-find).

The [Noise Atlas](/iris/45-noise-atlas) has a picture of each style, and so does the list in Studio.

| Style | What it looks like | Variants |
|---|---|---|
| `STATIC` | Every block gets its own value, like the snow on an old television. Good for scattering blocks, not for ground. | `STATIC_BILINEAR`, `STATIC_BICUBIC`, `STATIC_HERMITE` |
| `IRIS` | Soft, wispy bends made from simplex noise. A good start for most ground. |  |
| `CLOVER` | Rounded patches that touch each other. | `CLOVER_STARCAST_3`, `CLOVER_STARCAST_6`, `CLOVER_STARCAST_9`, `CLOVER_STARCAST_12`, `CLOVER_BILINEAR_STARCAST_3`, `CLOVER_BILINEAR_STARCAST_6`, `CLOVER_BILINEAR_STARCAST_9`, `CLOVER_BILINEAR_STARCAST_12`, `CLOVER_HERMITE_STARCAST_3`, `CLOVER_HERMITE_STARCAST_6`, `CLOVER_HERMITE_STARCAST_9`, `CLOVER_HERMITE_STARCAST_12`, `CLOVER_BILINEAR`, `CLOVER_BICUBIC`, `CLOVER_HERMITE`, `NOWHERE_CLOVER` |
| `VASCULAR` | Veins: the value rises toward the borders between cells. | `NOWHERE_VASCULAR`, `VASCULAR_IRIS`, `VASCULAR_IRIS_DOUBLE`, `VASCULAR_IRIS_THICK`, `VASCULAR_IRIS_HALF` |
| `FLAT` | The same value everywhere, 1. |  |
| `CELLULAR` | Cells with hard borders. Each cell has one value. | `CELLULAR_STARCAST_3`, `CELLULAR_STARCAST_6`, `CELLULAR_STARCAST_9`, `CELLULAR_STARCAST_12`, `CELLULAR_BILINEAR_STARCAST_3`, `CELLULAR_BILINEAR_STARCAST_6`, `CELLULAR_BILINEAR_STARCAST_9`, `CELLULAR_BILINEAR_STARCAST_12`, `CELLULAR_HERMITE_STARCAST_3`, `CELLULAR_HERMITE_STARCAST_6`, `CELLULAR_HERMITE_STARCAST_9`, `CELLULAR_HERMITE_STARCAST_12`, `CELLULAR_BILINEAR`, `CELLULAR_BICUBIC`, `CELLULAR_HERMITE`, `NOWHERE_CELLULAR`, `CELLULAR_IRIS`, `CELLULAR_IRIS_THICK`, `CELLULAR_IRIS_DOUBLE`, `CELLULAR_IRIS_HALF` |
| `HEXAGON` | Regular hexagons, each with one value. | `NOWHERE_HEXAGON`, `HEXAGON_IRIS`, `HEXAGON_IRIS_DOUBLE`, `HEXAGON_IRIS_THICK`, `HEXAGON_IRIS_HALF` |
| `HEX_JAMES` | Hexagons that are filled with smaller hexagons. | `NOWHERE_HEX_JAMES`, `HEX_JAMES_IRIS`, `HEX_JAMES_IRIS_DOUBLE`, `HEX_JAMES_IRIS_THICK`, `HEX_JAMES_IRIS_HALF` |
| `HEX_SIMPLEX` | Regular hexagons, much like `HEXAGON` but with other values. | `NOWHERE_HEX_SIMPLEX`, `HEX_SIMPLEX_IRIS`, `HEX_SIMPLEX_IRIS_DOUBLE`, `HEX_SIMPLEX_IRIS_THICK`, `HEX_SIMPLEX_IRIS_HALF` |
| `HEX_RANDOM_SIZE` | Hexagons of different sizes. | `NOWHERE_HEX_RANDOM_SIZE`, `HEX_RANDOM_SIZE_IRIS`, `HEX_RANDOM_SIZE_IRIS_DOUBLE`, `HEX_RANDOM_SIZE_IRIS_THICK`, `HEX_RANDOM_SIZE_IRIS_HALF` |
| `SIERPINSKI_TRIANGLE` | Triangles made of smaller triangles. | `NOWHERE_SIERPINSKI_TRIANGLE` |
| `NOWHERE` | Broad, flowing waves made from Perlin noise. |  |
| `SIMPLEX` | Smooth round hills and dips. The simplest noise for ground. | `NOWHERE_SIMPLEX`, `BIOCTAVE_SIMPLEX`, `TRIOCTAVE_SIMPLEX`, `QUADOCTAVE_SIMPLEX`, `QUINTOCTAVE_SIMPLEX`, `SEXOCTAVE_SIMPLEX`, `SEPTOCTAVE_SIMPLEX`, `OCTOCTAVE_SIMPLEX`, `NONOCTAVE_SIMPLEX`, `VIGOCTAVE_SIMPLEX` |
| `GLOB` | Veins like those of `VASCULAR`, around rounder cells. | `NOWHERE_GLOB`, `GLOB_IRIS`, `GLOB_IRIS_HALF`, `GLOB_IRIS_DOUBLE`, `GLOB_IRIS_THICK` |
| `CUBIC` | Very large, soft shapes. | `NOWHERE_CUBIC`, `CUBIC_IRIS`, `CUBIC_IRIS_HALF`, `CUBIC_IRIS_DOUBLE`, `CUBIC_IRIS_THICK` |
| `NOWHERE_SUPERFRACTAL` | Narrow ridges in long, winding curves. |  |
| `NOWHERE_FRACTAL` | Round hills between narrow, winding valleys. |  |
| `IRIS_DOUBLE` | `IRIS` bent a second time, for more swirls. |  |
| `IRIS_THICK` | `IRIS` with wider and calmer bends. |  |
| `IRIS_HALF` | `IRIS` with bends about half as far. |  |
| `FRACTAL_SMOKE` | Detailed shapes like smoke. |  |
| `VASCULAR_THIN` | `VASCULAR` with thinner veins. |  |
| `SIMPLEX_CELLS` | Simplex noise that is broken along the borders of cells. |  |
| `SIMPLEX_VASCULAR` | Simplex noise with ripples along veins. |  |
| `FRACTAL_WATER` | Detailed shapes like flowing water. |  |
| `PERLIN` | Smooth hills and dips, larger than those of `SIMPLEX` at the same zoom. | `PERLIN_IRIS`, `PERLIN_IRIS_HALF`, `PERLIN_IRIS_DOUBLE`, `PERLIN_IRIS_THICK` |
| `FRACTAL_BILLOW_PERLIN` | Large round hills with narrow valleys between them. | `BIOCTAVE_FRACTAL_BILLOW_PERLIN` |
| `FRACTAL_BILLOW_SIMPLEX` | Round hills with narrow valleys between them. | `BIOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `TRIOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `QUADOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `QUINTOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `SEXOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `SEPTOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `OCTOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `NONOCTAVE_FRACTAL_BILLOW_SIMPLEX`, `VIGOCTAVE_FRACTAL_BILLOW_SIMPLEX` |
| `FRACTAL_FBM_SIMPLEX` | The same as `SIMPLEX` with one layer. Its variants with more layers have smaller hills on the large ones. | `BIOCTAVE_FRACTAL_FBM_SIMPLEX`, `TRIOCTAVE_FRACTAL_FBM_SIMPLEX`, `QUADOCTAVE_FRACTAL_FBM_SIMPLEX`, `QUINTOCTAVE_FRACTAL_FBM_SIMPLEX`, `SEXOCTAVE_FRACTAL_FBM_SIMPLEX`, `SEPTOCTAVE_FRACTAL_FBM_SIMPLEX`, `OCTOCTAVE_FRACTAL_FBM_SIMPLEX`, `NONOCTAVE_FRACTAL_FBM_SIMPLEX`, `VIGOCTAVE_FRACTAL_FBM_SIMPLEX` |
| `FRACTAL_BILLOW_IRIS` | `FRACTAL_BILLOW_SIMPLEX`, bent like `IRIS`. |  |
| `FRACTAL_FBM_IRIS` | `FRACTAL_FBM_SIMPLEX`, bent like `IRIS`. |  |
| `FRACTAL_BILLOW_IRIS_HALF` | `FRACTAL_BILLOW_SIMPLEX`, bent like `IRIS_HALF`. |  |
| `FRACTAL_FBM_IRIS_HALF` | `FRACTAL_FBM_SIMPLEX`, bent like `IRIS_HALF`. |  |
| `FRACTAL_BILLOW_IRIS_THICK` | `FRACTAL_BILLOW_SIMPLEX`, bent like `IRIS_THICK`. |  |
| `FRACTAL_FBM_IRIS_THICK` | `FRACTAL_FBM_SIMPLEX`, bent like `IRIS_THICK`. |  |
| `FRACTAL_HEXAGON` | Regular hexagons whose values lie closer together. |  |
| `FRACTAL_HEX_JAMES` | `HEX_JAMES` with values that lie closer together. |  |
| `FRACTAL_HEX_SIMPLEX` | `HEX_SIMPLEX` with values that lie closer together. |  |
| `FRACTAL_HEX_RANDOM_SIZE` | Hexagons of different sizes, most of them small. |  |
| `FRACTAL_SIERPINSKI_TRIANGLE` | `SIERPINSKI_TRIANGLE` with finer differences between its values. |  |
| `FRACTAL_RM_SIMPLEX` | Narrow ridges with round dips between them. | `BIOCTAVE_FRACTAL_RM_SIMPLEX`, `TRIOCTAVE_FRACTAL_RM_SIMPLEX`, `QUADOCTAVE_FRACTAL_RM_SIMPLEX`, `QUINTOCTAVE_FRACTAL_RM_SIMPLEX`, `SEXOCTAVE_FRACTAL_RM_SIMPLEX`, `SEPTOCTAVE_FRACTAL_RM_SIMPLEX`, `OCTOCTAVE_FRACTAL_RM_SIMPLEX`, `NONOCTAVE_FRACTAL_RM_SIMPLEX`, `VIGOCTAVE_FRACTAL_RM_SIMPLEX` |
| `FRACTAL_CUBIC` | Very large round hills with narrow valleys between them. | `FRACTAL_CUBIC_IRIS`, `FRACTAL_CUBIC_IRIS_THICK`, `FRACTAL_CUBIC_IRIS_HALF`, `FRACTAL_CUBIC_IRIS_DOUBLE`, `BIOCTAVE_FRACTAL_CUBIC`, `TRIOCTAVE_FRACTAL_CUBIC`, `QUADOCTAVE_FRACTAL_CUBIC` |
| `CELLULAR_HEIGHT` | Cells whose value rises toward their middle. | `CELLULAR_HEIGHT_IRIS`, `CELLULAR_HEIGHT_IRIS_DOUBLE`, `CELLULAR_HEIGHT_IRIS_THICK`, `CELLULAR_HEIGHT_IRIS_HALF` |
| `GYROID` | Rounded mazes. In caves they become tunnels that all connect. |  |
| `QUASICRYSTAL` | Stars and rosettes that never repeat. |  |
| `TRUCHET` | Ribbons of quarter circles that form loops. |  |
| `CRATER` | Scattered bowls with a raised rim. |  |
| `VORTEX` | Spiral arms like those of a whirlpool. |  |
| `DUNE` | Crescent dunes with one steep and one gentle side. |  |
| `STRATA` | Folded bands like layers of rock. |  |
| `WOOD` | Growth rings and knots. |  |
| `GABOR` | Ripples that run in different directions. |  |
| `MARBLE` | Thin veins between broad, smooth areas. |  |
| `SCALES` | Overlapping scales like those of a fish. |  |
| `CHLADNI` | Figures like those of sand on a vibrating plate. |  |
| `KALEIDOSCOPE` | Mirrored wedges like the view through a kaleidoscope. |  |
| `MENGER_SPONGE` | Square holes in many sizes, like a sponge. |  |
| `CIRCUIT` | Straight tracks and rings like those of a circuit board. |  |

The start and the end of a name say how a variant differs:

| Part of the name | What it does |
|---|---|
| `NOWHERE_…` | Bends the shapes far, with broad, flowing waves. |
| `BIOCTAVE_…` | Two layers of the noise, each finer than the one before. More layers mean more detail: `TRIOCTAVE` has 3, `QUADOCTAVE` 4, `QUINTOCTAVE` 5, `SEXOCTAVE` 6, `SEPTOCTAVE` 7, `OCTOCTAVE` 8, `NONOCTAVE` 9 and `VIGOCTAVE` 10. |
| `…_IRIS` | Bends the shapes with the wisps of `IRIS`, so that borders look natural. |
| `…_IRIS_HALF` | Bends them about half as far. |
| `…_IRIS_THICK` | Bends them in wider and calmer curves. |
| `…_IRIS_DOUBLE` | Bends them twice, for the most swirls. |
| `…_BILINEAR` | Smooths the shapes in straight steps, see [blending](#values-interpolationmethod). |
| `…_BICUBIC` | Smooths the shapes along a curve. |
| `…_HERMITE` | Smooths the shapes along a curve, faster than `BICUBIC`. |
| `…_STARCAST_3` | Smooths the shapes in 3 directions. With 6, 9 or 12 at the end there are more directions. |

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
| `BICUBIC` | Blends 16 points around each spot. It is smooth, but the ground can go a little too high or too low next to a large step. |
| `HERMITE` | Smooth like `BICUBIC`, but faster. |
| `CATMULL_ROM_SPLINE` | Like `BICUBIC` without tension, so that slopes are looser. |
| `HERMITE_TENSE` | Like `BICUBIC` with the most tension, so that slopes are tighter. |
| `HERMITE_LOOSE` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_HALF_POSITIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_HALF_NEGATIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_FULL_POSITIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
| `HERMITE_LOOSE_FULL_NEGATIVE_BIAS` | Smooth like `BICUBIC`, with fewer dents next to large steps. |
