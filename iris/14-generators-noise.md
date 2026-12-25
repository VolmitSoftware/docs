---
title: "Generators, Noise & Expressions"
description: "Iris documentation: Generators, Noise & Expressions"
published: true
date: 2026-12-25T03:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Generators combine noise layers into one value for each terrain column, normally between 0 and 1. Biomes reference generators by key and map their values into height ranges. A generator also controls cliffs, cell fractures, and blending across biome borders. Noise can come from styles, expressions, or PNG image maps.

Iris Studio draws a [generator](/iris/studio/58-noise) while you change it, and its [noise atlas](/iris/studio/68-noise-atlas) shows every style as a picture and as land. The settings lists for [generators](/iris/studio/settings/generators) and [noise](/iris/studio/settings/noise) have every key and every style.

## Where files live

| Path | Role |
|---|---|
| `generators/<key>.json` | Height generators referenced by biomes |
| `expressions/<key>.json` | Math expressions usable in generator styles |
| `images/<key>.png` | PNGs used by image maps |
| `snippet/style/<key>.json` | Reusable style definitions |

Generators are never embedded in biome JSON. A biome links them:

```json
{ "generators": [{ "generator": "plain", "min": 4, "max": 14 }] }
```

## Preview a generator in Studio

Open an Iris world from the pack on a graphical server host. Run `/iris studio ui`, then choose **Generators → Noise** or press `N`. To preview a specific generator, choose `plain`, enter `1337` and click **Apply**.

The source list includes pack generators and built-in styles. Select a terrain, signed or grayscale palette and switch between **2D** and **3D**. Drag the 2D preview to pan and scroll to zoom. In 3D, drag to orbit, right-drag to pan and press `R` to reset the camera. The height control changes the displayed terrain scale.

The selected source and its seed control this preview. Use **3D world** to inspect the terrain after the pack combines biome height bands and other generation settings. Accepted Studio hotloads refresh the available pack sources and previews. All Noise views use an active Iris world's generation context, including built-in styles.

## How a noise number becomes a block height

Understand this mapping before changing any field. The named generator alone does not determine the final shape.

### Step 1: a generator produces a value for a column

Each `composite` entry is sampled at the column, then combined:

- **Additive** (default): sum the layer outputs, then divide by the sum of their `opacity` values.
- **Multiplicative** (`"multiplicitive": true`): start at 1 and multiply by each layer output.

Iris then raises the result to the generator `exponent` and multiplies it by the generator `opacity`. With the default values the result stays between 0 and 1.

An empty `composite` produces flat terrain at the bottom of the biome band.

Then two optional post-passes:

- **Cliffs** run when `cliffHeightMax > 0`. The value is quantized to steps of a per-column cliff height drawn between `cliffHeightMin` and `cliffHeightMax`. That turns smooth slopes into terraces and mesa walls.
- **Cell fracture** runs when `cellFractureHeight` is non-zero. Iris divides the land into cells. In the middle of each cell the value is multiplied by `cellFractureHeight`, and the bands between the cells keep their height. Below 1 this sinks basins between ridges, above 1 it raises plateaus between low bands.

Noise and expression fields are bound to the current world seed and generation context. Reusing a generator or expression in another world does not carry the first world's pattern into it; keep the seed, pack, and Iris build unchanged when reproducing a world.

### Step 2: every generator keeps its own height range

Iris collects every generator that the biomes of the dimension link. At each column it takes them one at a time:

1. It reads the `min` and `max` that the biomes around the column give this generator. A biome that does not link the generator counts as `0` to `0`.
2. The `interpolator` of the generator blends those numbers into one low and one high for the column.
3. The noise of the generator picks a height between that low and high. When both are equal, the height is that number and Iris skips the noise.

Iris then adds the heights of all generators together:

```text
height = fluidHeight + overlayNoise + the sum over all generators of (low + (high - low) * noise)
```

The result is clamped to the usable range of the dimension.

What this means for your pack:

- **A generator changes only the biomes that link it, and the borders around them.** `temperate/plains` links only `plain` at 7 to 23, so its ground has the shape of `plain` and uses that whole range.
- **Links to different generators in one biome add up.** `temperate/oak-forest` links `woodland` at 7 to 29 and `rare-hills` at 0 to 44, so its ground lies 7 to 73 blocks above the water line.
- **Two neighbors that link the same generator share its hills.** The noise stays the same across the border and only the height range changes.
- **Two neighbors that link different generators swap shapes at the border.** One range fades to 0 while the other fades in. Give both generators the same interpolator when their ranges lie far from 0. If one fades over 52 blocks and the other over 12, the ground sinks on one side of the border and swells on the other.
- **Land ends low at the coast when the shore biome asks for a low range.** Most shores of the bundled Overworld link `plain` at -5 to 1. The hills of the biomes behind them fade to 0 there.

Generators with the same `function` and the same `horizontalScale` share the biome lookups around a column. That saves time and does not mix their shapes, so use few different interpolators where the look allows it.

### Step 3: the biome maps it into blocks

A generator value of 0 puts the ground at the `min` of the biome link, 1 puts it at `max`, and values between them land in proportion. Both numbers are blocks relative to the dimension `fluidHeight`. Nothing cuts the value off: a generator `opacity` or `cellFractureHeight` above 1 can lift the ground above `max`, and a layer with a negative `offsetY` can drop it below `min`. Negative bands put the surface under water. See [13 - Biomes](/iris/13-biomes). A land biome whose links' `min` values add up to less than `0` keeps its own biome under that shallow water; see [12 - Regions](/iris/12-regions#land-biomes-below-the-water-line).

The generator decides the shape and the smoothing radius. The biome decides the height range. Share one generator across many biomes, then vary `min` and `max` per biome to create continuous terrain across height bands.

### Volumetric shaping after height generation

Biome `terrain3D` uses the blended generator height as its base, then evaluates solid volume around it, producing overhangs, covered ledges and fissures that a single height per column cannot represent. Its two style fields control the shape: `densityStyle` displaces density above and below the base height, and `crackStyle`'s zero crossings become tall narrow fissures. Generator cliffs and cell fracture remain height-map operations. Full reference: [47 - Volumetric Terrain](/iris/47-volumetric-terrain).

## Reduce block-scale surface detail

Set `surfaceDetail: 0.5` on a generator to halve its deviation from a surface interpolated between the original six-block grid heights. `1` preserves the original noise, and `0` uses the interpolated surface alone. The setting accepts finite values from `0` to `1`.

The grid heights and even slopes stay exact. This control leaves the generator seed, feature scale, biome height range, and 3D density settings intact.

The bundled packs set `0` on the generators of flat and gentle land, such as `plain`, `woodland` and `steppe`. Their shelves then have no bumps of one or two blocks, which makes them easy to build on. Rocky generators such as `mountain`, `mesa` and `cliffs` use `1`, because `0` would round off their edges. A few wetland and island generators use `0.5`.

## Walkthrough: add a generator

Prerequisites: a validating pack, one biome you can `focus`, and a fixed seed.

1. Save this as `generators/tutorial-hills.json`:

```json
{
  "interpolator": { "function": "NONE", "horizontalScale": 1 },
  "seed": 310,
  "composite": [
    { "seed": 310, "style": { "style": "FLAT" } }
  ]
}
```

2. Point the focused biome at it. This is a field in the biome file, not a new file:

```json
{ "generators": [{ "generator": "tutorial-hills", "min": 16, "max": 48 }] }
```

3. Validate. Open Studio on seed `1337`. Fly into new chunks.

Observable result: a dead-flat surface at exactly 48 blocks above `fluidHeight`. `FLAT` returns 1.0 for every coordinate, so the link maps to `max`.

4. Change only `style.style` from `FLAT` to `CLOUDS`. Then generate a fresh area. Keep the seeds and the band fixed so any change in relief is attributable to the style.

Observable result: rolling hills between 16 and 48 blocks above `fluidHeight`. Change the style to `PLATEAU` with a `zoom` of `3` and the same band turns into broad level shelves with ramps between them.

5. Tune the generator `zoom` for feature size. Higher `zoom` divides the sample coordinates, so features get wider and smoother. Lower `zoom` packs more detail into the same space. Do not change the band in the same comparison.
6. Add a second biome using the same generator with a different band. Look at the border. Only after both biomes look right on their own should you change `interpolator` to `ROUND` and raise `horizontalScale`.
7. Add composite layers, `fracture`, expressions or image maps one at a time.

## Walkthrough: make the mountains taller

Do not touch the generator. Raise the band on the biome:

```json
{ "generators": [{ "generator": "mountain", "min": 8, "max": 260 }] }
```

Observable result: the same mountain shape, stretched vertically, with the valley floors near 8 and the highest peaks near 260.

To make peaks sharper rather than taller, change the shape instead. Add `"exponent": 2` to the composite layer. That pushes mid values down and leaves the highs alone. Or raise `interpolator.horizontalScale` so the height band blends over a wider radius and gives long approach slopes.

To make the mountains rarer without shrinking them, split them into a second link with a low-probability shape and a wide band. `temperate/oak-forest` does this with `rare-hills` at `0..44`.

## Walkthrough: flatten an area

Three different jobs, three different tools:

- **Flat biome, natural borders**: set the biome `min` equal to its `max`. The band collapses to one value, so the generator shape has nowhere to go. The edges still blend into neighbors across the interpolation radius.
- **Flat generator, reused anywhere**: build a generator whose composite is a single `FLAT` style. Any biome linking it gets a constant surface at its `max`.
- **Level ground with some variation**: use a style with level areas, such as `PLATEAU`, `SINKHOLES` or `RANGES`. The land stays level over most of its area and still has places to look at. See [Choosing a style](#choosing-a-style).

Prefer the first when only one biome needs to be flat. Prefer the second when you are building a flat dimension. Prefer the third for land that people build on.

## Generator file

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `surfaceDetail` | double | `1` | Fraction of the detail retained between original six-block grid heights. Range `0..1`. |
| `seed` | long | `1` | Required. Mixed with the engine height seed. Changing it re-rolls the terrain of every biome using this generator. |
| `interpolator` | interpolator object | `BILINEAR_STARCAST_6`, scale `7` | Required. How far and how smoothly the height range of this generator fades into biomes that give it another range or do not link it. See "Step 2" above. |
| `composite` | noise-layer array | `[]` | The noise layers. Empty gives 0 everywhere. |
| `zoom` | double >= 0.001 | `1` | Divides the sample coordinates before the layers see them. Higher values give larger, smoother features across the whole generator. |
| `opacity` | double >= 0 | `1` | Multiplies the combined result. Below 1 compresses the generator into the bottom of the biome band. Above 1 lets it rise past the top of the band. |
| `exponent` | double >= 0.001 | `1` | Curves the combined result of all layers before `opacity`. Above 1 lowers the middle heights, so the land is mostly low with sharp peaks. Below 1 lifts them. |
| `multiplicitive` | boolean | `false` | Multiplies the composite layers instead of averaging them. Useful for masking one shape with another (a ridge times a mask leaves ridges only inside the mask). Use this exact field spelling. |
| `offsetX` / `offsetZ` | double | `0` | Shifts where this generator samples the world. Use it to break the alignment between two generators that would otherwise peak in the same places. |
| `cliffHeightMin` | double 0..8192 | `0` | Lower bound of the per-column cliff step height. |
| `cliffHeightMax` | double 0..8192 | `0` | Upper bound. Cliffs are active whenever this is above 0. `cliffHeightMin` alone does nothing. Larger steps give taller terraces. |
| `cliffHeightGenerator` | noise-layer object | default layer | Picks the step height between min and max per column, so terrace heights can vary across the map. `CELLULAR` gives one height per cell; `CELLULAR_HEIGHT` varies smoothly toward cell interiors. |
| `cellFractureHeight` | double | `0` | `0` disables the cells. Any other value multiplies the height in the middle of each cell. `0.2` drops the middles to a fifth of their height and leaves ridges between them. |
| `cellFractureZoom` | double >= 0.001 | `1` | Size of the cells. |
| `cellFractureShuffle` | double >= 0 | `12` | Randomizes the cell centers. Low values give straight edges. High values look organic. |
| `cellPercentSize` | double 0..1 | `0.75` | Where the middle of a cell begins. Lower values make the middles larger and the bands between them narrower: `0.1` leaves thin ridges, `0.75` wide land with small basins. |

### Interpolator

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `function` | `InterpolationMethod` | `BILINEAR_STARCAST_6` | The kernel used to blend neighboring columns height bands. Required. |
| `horizontalScale` | double 1..8192 | `7` | Width, in blocks, of that blend. Small values keep detail but make biome borders abrupt. Large values give long smooth transitions and wash out small features. Required. |

Available methods: `NONE`, `ROUND`, `BILINEAR`, `STARCAST_3/6/9/12`, `BILINEAR_STARCAST_3/6/9/12`, `HERMITE_STARCAST_3/6/9/12`, `BILINEAR_BEZIER`, `BILINEAR_PARAMETRIC_1_5/2/4`, `BICUBIC`, `HERMITE`, `CATMULL_ROM_SPLINE`, `HERMITE_TENSE`, `HERMITE_LOOSE`, and the four `HERMITE_LOOSE_HALF/FULL_POSITIVE/NEGATIVE_BIAS` variants.

`ROUND` averages the ground within a circle around each column, with less weight toward the edge. The slopes between two biomes come out soft and look the same in every direction. The other methods work on a square grid, which shows as straight creases along x and z on long, gentle slopes. `ROUND` is as wide as `BILINEAR_STARCAST_9` at the same `horizontalScale`, so you can change the name and keep the number.

The bundled packs use `ROUND` everywhere, at scale `52` for land and `24` for the sea floor. `NONE` with scale `1` gives hard borders.

### Noise layer

Available as the `generator` snippet.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `style` | generator style | `IRIS` | Where the raw noise comes from. Required. |
| `seed` | long | `0` | Required. Offsets this layer noise independently of the generator seed. |
| `enabled` | boolean | `true` | When false the layer returns `offsetY` and nothing else. That is a cheap way to mute a layer while comparing. |
| `zoom` | double >= 0.0001 | `1` | Divides this layer sample coordinates. Give each octave-like layer a different zoom to build detail on top of large forms. |
| `opacity` | double 0..1 | `1` | This layer amplitude and its weight in the additive average. Two layers at `1` and `0.25` combine roughly 4:1. |
| `negative` | boolean | `false` | Turns the output into `-noise + opacity`, mirroring the shape. Ridges become valleys. |
| `offsetX` / `offsetZ` | double | `0` | Shifts the sample position after the zoom divide, so the unit is style space rather than blocks. |
| `offsetY` | double | `0` | Added to the output, not the coordinates. Avoid it in terrain generators. It pushes the layer outside 0..1 and skews the average. |
| `exponent` | double | `1` | Power curve on the output, sign-preserving. Above 1 pushes mid values down (flat basins, sharp peaks). Below 1 lifts them (plateaus with narrow valleys). |
| `octaves` | int 1..16 | `1` | Multiplies the octaves of the style, up to 16. `CLOUDS` has four octaves, so `2` here gives eight. The base feature scale stays fixed. See [Octaves](#octaves). |
| `parametric` | boolean | `false` | Symmetric S-curve remap with exponent 2. Preserves 0, 0.5, and 1; maps 0.25 to 0.1 and 0.75 to 0.9. |
| `bezier` | boolean | `false` | Softer S-curve remap. It widens the low and high ground and steepens the slope between them. `generators/woodland.json` uses it on its second layer. |
| `sinCentered` | boolean | `false` | Maps 0 and 1 to 0 and 0.5 to 1 with a sine shape, turning a gradient into a ridge. |
| `fracture` | noise-layer array | `[]` | Child layers whose output warps this layer input coordinates, producing the swirled, non-grid look. Children can nest. |

Remap order inside a layer: sample the style, multiply by `opacity`, apply `negative`, apply `exponent`, add `offsetY`, then `parametric`, `bezier`, `sinCentered` in that order.

## Generator style

Available as the `style` snippet, and accepted anywhere Iris configures noise: generator layers, decorators, deposit palettes, cave profiles, biome child shapes, dimension placement noise.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `style` | `NoiseStyle` | `FLAT` | The built-in algorithm. Used only when neither `expression` nor `imageMap` produced a usable source. |
| `zoom` | double >= 0.00001 | `1` | Feature scale for the complete style, including nested distortion and cellularisation. Larger zoom enlarges the existing pattern. |
| `octaves` | int 1..16 | `1` | Layers of detail. Every octave adds the same noise at half the size and half the strength, and costs about as much as the first. See [Octaves](#octaves). |
| `exponent` | double 0.01562..64 | `1` | Power curve on the style output. Above 1 makes low values cover more area and leaves few high spots. Below 1 does the opposite. |
| `seed` | long | `null` | Rolls this noise from the world seed and this number, so every style with the same `seed` shares one pattern. Child biomes, palettes and decorators read a seeded style with `zoom` as its only scale. |
| `multiplier` | double >= 0.00001 | `1` | Only read when this style is somebody `fracture` child. It scales the coordinate displacement applied to the parent, roughly plus or minus half this value. `18` gives noticeable swirls. `55` heavily distorts. |
| `fracture` | generator style | `null` | Warps the coordinates fed into this style. This is the main tool for making cellular and vascular styles look organic instead of geometric. |
| `cellularFrequency` | double | `0` | Above 0, post-processes the style into cells, so continuous noise becomes flat-valued patches. |
| `cellularZoom` | double | `1` | Cell size after cellularising. Ignored when `cellularFrequency` is 0. |
| `expression` | expression key | `null` | Use `expressions/<key>.json` as the noise source instead of `style`. |
| `imageMap` | image-map key | `null` | Use a typed resource under `image-maps/` as the noise source instead of `style`. |
| `cacheSize` | int 0..8192 | `0` | Above 0, enables a saved noise cache under the pack `.cache` folder, reusable after restart with unchanged generation inputs. Useful for repeatedly sampled expressions or heavily fractured styles; leave at `0` for simple styles. |

Source priority: if `expression` is set, Iris loads it and uses it. If the expression fails to load, Iris uses the `style` value; `imageMap` is not tried. `imageMap` is consulted only when `expression` is unset. A missing or invalid image-map resource is a blocking pack error before world generation.

An expression or image map remains the active source when `style` is omitted or set to `FLAT`. Styled ranges and shaped generators sample that source at the requested coordinates; equal range endpoints still produce their fixed value.

### Scale, detail, and geometry

Built-in noise uses a common 64-block base scale at `zoom: 1`. This describes the grid or tile a style is built on. The shapes you see can be larger or smaller, because every style fills that grid in its own way. A style's `zoom` multiplies the complete pattern's feature size; `zoom: 2` doubles the source, its distortion, and any cellularisation together. Fracture sources retain their own relative zooms within that pattern. `STATIC` remains unscaled per-block scatter, `FLAT` remains constant, and expressions and image maps retain their own coordinate units.

| Family | Base scale at zoom 1 |
|--------|----------------------|
| Simplex, cellular, glob, vascular, and their fractal variants | 64-block lattice spacing |
| Clover | 64 blocks per native coordinate unit |
| Pattern styles and land styles listed below | 64 blocks per native coordinate unit: carrier wavelength for wave patterns, tile or cell spacing for local patterns |
| `HEXAGON` | 64-block point-to-point hex diameter; each cell has one simplex-derived value at a fixed height |
| `HEX_JAMES`, `HEX_RANDOM_SIZE` | 64-block root hex diameter, subdivided into smaller hexagons |
| `SIERPINSKI_TRIANGLE` | 64-block equilateral root triangle, four subdivisions, 4-block smallest triangle side |

### Octaves

One octave of a style has shapes of one size. Every further octave adds the same noise at half the size and half the strength, so large forms get smaller bumps, and those get smaller bumps again. The large forms stay where they are.

| `octaves` | Result |
|---:|---|
| `1` | Clean, simple shapes. Right for most land styles, because extra octaves put bumps on their level ground. |
| `2` to `3` | Some detail on the slopes. Enough for most hills. |
| `4` to `6` | Rough ground with many small bumps. `CLOUDS` is `SIMPLEX` with 4 octaves, `BILLOWS` is `FRACTAL_BILLOW_SIMPLEX` with 4. |
| `7` and more | The added bumps are one block wide or smaller at `zoom: 1`. Use them only with a large `zoom`. |

Every octave costs about as much time as the first, so set only as many as you can see. `FLAT`, `STATIC`, expressions and image maps have no octaves. `HEXAGON`, `HEX_JAMES`, `HEX_RANDOM_SIZE` and `SIERPINSKI_TRIANGLE` apply octaves to the values of their tiles and keep the tile borders fixed.

```json
{ "style": "SIMPLEX", "zoom": 4, "octaves": 3 }
```

A noise layer has its own `octaves` field. The two numbers are multiplied.

Noise changes affect generated terrain and placement, including derived seeds. Always compare on a fixed seed in a fresh Studio world; existing chunks keep their saved blocks.

### Choosing a style

There are 67 styles. The [Noise Atlas](/iris/45-noise-atlas) describes every one with a picture, and the [noise atlas of Iris Studio](/iris/studio/68-noise-atlas) draws them live while you change zoom and octaves. Start from the land you want:

| You want | Styles | How to use them |
|---------|--------|-------|
| Plains and level ground to build on | `PLATEAU`, `FAULTS`, `SINKHOLES` | `PLATEAU` at zoom 3 gives shelves about 270 blocks wide with gentle ramps. |
| Soft hills | `SIMPLEX`, `CLOUDS`, `MOUNDS`, `DRUMLINS`, `CUESTA` | `SIMPLEX` at zoom 2 to 4 is the simplest choice. Add 2 or 3 octaves for detail. |
| Mountains | `ALPINE`, `RANGES`, `ERODED` | Zoom 3 to 6. `RANGES` leaves wide level valleys between its chains. |
| Mesas, steps and cliffs | `TERRACE`, `LEDGES`, `COLUMNS`, `RAVINE` | `TERRACE` at zoom 5 makes mesas. Mix in some `SIMPLEX` at a low `opacity` so the steps do not look too even. |
| Wetlands | `BRAIDED`, `BASIN` | Give the biome a narrow band around the water line. |
| Single towers, pits, rings | `KARST`, `SINKHOLES`, `ATOLLS`, `CRATER` | Most of the area stays at one level, so use them as a second link in a biome. |
| Ice and dried ground | `PLATES`, `POLYGONS`, `SASTRUGI` | `SASTRUGI` has ridges only 10 blocks apart. Keep its height low. |
| Regions, biomes and patches of blocks | `CELLULAR`, `NOWHERE_CELLULAR`, `CELLULAR_IRIS`, `CLOVER`, `SIMPLEX` | Cell styles give every cell one value, which makes clear areas. `NOWHERE_CELLULAR` has long curved borders. |
| Veins and nets | `VASCULAR`, `VEINS`, `MARBLE`, `FRACTAL_RM_SIMPLEX` | Good for ores, cracks and paths of another block. |
| Bending another noise, as a `fracture` child | `SIMPLEX`, `NOWHERE`, `IRIS` | `multiplier` sets how far the shapes move. |
| Mixing two noises | `PATCHES` | 0 or 1 almost everywhere. Multiply a layer by it to keep that layer in some areas only. |
| Single random blocks | `STATIC` | A new value for every block. Never use it for ground height. |

Two properties decide how a style behaves as ground:

- **Where it spends its area.** `KARST`, `MOUNDS`, `DRUMLINS`, `RANGES`, `CUESTA`, `ATOLLS` and `VEINS` lie at `min` over most of the land and rise from there. `RAVINE`, `SINKHOLES` and `BRAIDED` lie at `max` and cut down.
- **How large its shapes are.** Multiply the size in the [Noise Atlas](/iris/45-noise-atlas#land-styles) by `zoom`. A large height range on a small zoom gives walls. If the slopes are too steep, raise `zoom` before you lower the height.

### Unknown style names

Iris does not load a pack that names a noise style it does not know. The error gives the name and up to five files that use it, and the editor schemas mark the name in the file.

Choose a style with the look you want from the [Noise Atlas](/iris/45-noise-atlas) and write its name instead. Then compare the land in the [noise atlas of Iris Studio](/iris/studio/68-noise-atlas) or in a studio world, because `zoom`, `octaves` and `exponent` often need other numbers for another style.

### Pattern styles

These fifteen styles draw a recognizable pattern. They produce seeded values in 0..1, support 1..16 octaves, and use all three coordinates for volume sampling. Their 2D field is exactly their 3D field at Y=0. Start with one octave to keep each shape distinct. Additional octaves overlay finer patterns. `MENGER_SPONGE` intentionally uses sharp solid/void boundaries.

| Style | Pattern | Three-dimensional behavior |
|-------|---------|----------------------------|
| `GYROID` | Warped maze-like ridges with varying thickness and open spaces | Connected curved sheets form a labyrinth through the volume |
| `QUASICRYSTAL` | Fivefold wave interference with stars, rosettes, and nested contours | Height shifts the wave phases and changes the contour network continuously |
| `TRUCHET` | Connected quarter-circle ribbons and closed loops | The tiled ribbon field twists continuously with height |
| `CRATER` | Scattered depressions with raised circular rims | Bowl and rim profiles extend into hollow spherical shells |
| `VORTEX` | Overlapping spiral eddies with seeded centers and handedness | Spiral arms rotate with height to form winding funnels |
| `DUNE` | Crescent dunes with asymmetric slopes | Dune forms shift and change through height |
| `STRATA` | Folded sedimentary bands | Layer spacing and folds vary through the volume |
| `WOOD` | Distorted growth rings and knot-like forms | Ring shapes change along the grain |
| `GABOR` | Sparse directional wave packets | Local waves extend through the volume |
| `MARBLE` | Warped stone veins and smooth regions | Veins twist through the volume |
| `SCALES` | Overlapping scalloped scales | Scale shapes change continuously with height |
| `CHLADNI` | Standing-wave nodal figures | Height changes the balance between standing modes |
| `KALEIDOSCOPE` | Mirrored wedge motifs | Motifs change through height inside local supports |
| `MENGER_SPONGE` | Recursive square-hole slices | Three levels of cubic cutouts form a hard-edged sponge |
| `CIRCUIT` | Orthogonal traces and ring pads | The connected track field shifts continuously with height |

![Gyroid mazes, Quasicrystal rosettes, Truchet loops, Crater rims, and Vortex spirals at the same scale](/iris-assets/noise/pattern-styles.png)

![Dune, Strata, Wood, Gabor, Marble, Scales, Chladni, Kaleidoscope, Menger Sponge, and Circuit at the same scale](/iris-assets/noise/diverse-patterns.png)

These samples use style seed `1337`, `zoom: 1`, one octave, and a 384-by-384-block window. Black means 0 and white means 1. [Open the larger comparisons](/iris/45-noise-atlas#pattern-comparisons) to see how height, zoom, and octaves change each pattern.

For example, use this complete generator in `generators/vortex.json`:

```json
{
  "composite": [
    { "style": { "style": "VORTEX", "zoom": 1 }, "octaves": 1 }
  ]
}
```

Reference `vortex` from a biome's `generators` list and set its `min` and `max` height band. Replace `VORTEX` with any style in the table. `zoom: 2` doubles its feature size; set the layer's `octaves` to `3` to add finer copies. Use these same style names in palettes or cave fields for volume patterns. Validate the pack and inspect a fresh Studio world to see the configured height and material ranges.

## Expressions

An expression file is a Paralithic 0.8.1 formula that can supply the raw value anywhere an generator style is accepted. Put the file under `expressions/<key>.json`, then reference that key from a style's `expression` field.

This complete 2D example produces concentric 0..1 rings around world origin. In `expressions/tutorial/rings.json`:

```json
{
  "expression": "0.5 + sin(sqrt(x*x + y*y) / 16) * 0.5"
}
```

Reference it anywhere a style is accepted:

```json
{
  "expression": "tutorial/rings",
  "zoom": 1
}
```

In a terrain generator, place that style in a layer exactly as you would a built-in `style`. Generate fresh Studio chunks around `0,0`; the terrain band should alternate through smooth rings. The formula itself returns arbitrary doubles and Iris does not clamp it to 0..1. Keep values in the range the consuming field expects unless extrapolation is deliberate.

| Field | Type | What it does |
|-------|------|--------------|
| `expression` | string | Required. The formula. `x`, `y` and `z` are pre-declared. Do not redeclare them as variables. |
| `variables` | variable array | Optional named values bound before evaluation. Omit this field when unused; the schema requires at least one element when the array is present. |
| `functions` | function array | Optional named noise functions available inside the formula. Omit this field when unused; the schema requires at least one element when the array is present. |

### Coordinates

The inherited coordinate names depend on how the consuming style samples the expression:

| Sampling form | `x` | `y` | `z` |
|---|---|---|---|
| 1D | input X | `-1` | `-1` |
| 2D | world X | world Z | `-1` |
| 3D | world X | world Y | world Z |

Terrain-height and map-placement styles normally use 2D sampling. Write those expressions against `x` and `y`; `y` is the horizontal world-Z axis there. A 3D cave or density style receives the ordinary X/Y/Z axes. The outer style's `zoom` scales coordinates before the formula runs, and nested variable/function styles can apply their own zoom again.

### Numbers, constants, and names

Expressions are numeric only and evaluate as Java `double` values. Integer, decimal, and scientific literals such as `12`, `0.25`, and `1e-3` are accepted. Names are case-sensitive. An identifier starts with a letter and then uses letters, digits, or `_`.

Two constants are always present:

| Constant | Value |
|---|---:|
| `pi` | 3.141592653589793 |
| `euler` | 2.718281828459045 |

Expressions do not support local variable declarations or `let`. Values must come from `x`, `y`, `z`, the two constants, or the expression file's `variables` list.

### Operators

Operators bind in the following order, highest first. Operators in the same row have equal precedence. Binary chains are left-associative, including power and the two logical operators.

| Binding | Syntax | Result |
|---|---|---|
| Grouping / absolute value | `(a)`, `\|a\|` | Group a subexpression, or return its absolute value |
| Unary | `+a`, `-a` | Pass through or negate `a` |
| Power | `a ^ b`, `a ** b` | Raise `a` to `b`; `^` is the conventional Iris spelling |
| Product | `a * b`, `a / b`, `a % b` | Multiply, divide, or take the remainder |
| Sum | `a + b`, `a - b` | Add `b`, or subtract `b` from `a` |
| Comparison | `a < b`, `a <= b`, `a > b`, `a >= b`, `a = b`, `a != b` | Return 1 when true, otherwise 0 |
| Logical | `a && b`, `a \|\| b` | Numeric AND or OR; return 1 or 0 |

Zero is false. Every nonzero value, including a negative value, is true. `&&`, `||`, and `if` short-circuit, so an unused right side or branch is not evaluated.

The precedence differs from Java in several places:

- Equality is one `=`, not `==`.
- `&&` and `||` have the same precedence. `1 || 0 && 0` is read left-to-right as `(1 || 0) && 0` and returns 0. Parenthesize mixed logical tests.
- Power is left-associative. `2 ^ 3 ^ 2` returns 64, not 512.
- Unary minus binds before power. `-2 ^ 2` returns 4; write `-(2 ^ 2)` for -4.

### Built-in functions

Trigonometric inputs and inverse-function outputs are radians unless `rad` or `deg` converts them.

| Function | Arguments | Runtime behavior |
|---|---:|---|
| `floor(a)` | 1 | Greatest integer less than or equal to `a` |
| `ceil(a)` | 1 | Least integer greater than or equal to `a` |
| `round(a)` | 1 | Java nearest-integer rounding |
| `pow(a,b)` | 2 | `a` raised to `b` |
| `min(a,b)` / `max(a,b)` | 2 | Smaller / larger argument |
| `sqrt(a)` | 1 | Square root |
| `sin(a)` / `cos(a)` / `tan(a)` | 1 | Trigonometric functions |
| `sinh(a)` / `cosh(a)` / `tanh(a)` | 1 | Hyperbolic functions |
| `asin(a)` / `acos(a)` / `atan(a)` | 1 | Inverse trigonometric functions |
| `atan2(y,x)` | 2 | Signed angle from the positive X axis to `(x,y)` |
| `rad(a)` / `deg(a)` | 1 | Degrees to radians / radians to degrees |
| `abs(a)` | 1 | Absolute value; equivalent to `\|a\|` |
| `log(a)` / `ln(a)` | 1 | Base-10 / natural logarithm |
| `exp(a)` | 1 | `euler` raised to `a` |
| `sign(a)` | 1 | -1 below zero, 0 at zero, 1 above zero |
| `sigmoid(a,b)` | 2 | Exactly `1 / exp(-a*b)`, which equals `exp(a*b)`; despite the name, this is not a conventional logistic sigmoid |
| `if(test,yes,no)` | 3 | Evaluate and return only `yes` when `test` is nonzero, otherwise only `no` |

### Variable

Available as the `expression-load` snippet.

| Field | Default | What it does |
|-------|---------|--------------|
| `name` | `""` | The identifier used in the formula. Required. Must be unique and must not be `x`, `y`, `z`, `pi`, or `euler`. |
| `engineValue` | `null` | A world value from the list below. Highest priority. Requires an active engine. |
| `engineStreamValue` | `null` | A terrain value from the list below, sampled at the coordinates. Second priority. Requires an active engine. |
| `styleValue` | `null` | A nested generator style sampled at the coordinates. Third priority. |
| `staticValue` | `-1` | A constant. Used only when none of the above are set. Note the default is `-1`, not `0`. |

The engine-backed choices are:

| `engineValue` | Meaning |
|---|---|
| `ENGINE_HEIGHT` | Engine height span |
| `ENGINE_MIN_HEIGHT` | Engine minimum build Y |
| `ENGINE_MAX_HEIGHT` | Engine maximum build Y |
| `FLUID_HEIGHT` | Dimension fluid level |

| `engineStreamValue` | Sampled engine field |
|---|---|
| `SLOPE` | Terrain slope |
| `NATURAL_HEIGHT` | Terrain height before hydrology shaped it |
| `HEIGHT` | Terrain height |
| `HEIGHT_OR_FLUID` | Greater of terrain and fluid surface |
| `OVERLAY_NOISE` | Surface-overlay noise |
| `REGION_STYLE` | Region-selection style value |
| `REGION_IDENTITY` | Region identity value |
| `WATER_HEAD` | Water surface height: the river, stream or pond surface where water stands, otherwise the dimension fluid height |
| `WATER_ROLE` | What hydrology made of the column, as a stable code: `0` dry, `1` channel, `2` bank, `3` shore, `4` pond, `5` pond shore, `6` dam, `7` mouth, `8` cascade, `9` waterfall, `10` sea inlet. See [36 - Hydrology](/iris/36-rivers#engine-streams) |

An `engineStreamValue` outside this list fails the pack load, and the error names the known streams. World and terrain variables require a loaded Iris world; they are unavailable in offline tools.

### Function

Available as the `expression-function` snippet.

| Field | Default | What it does |
|-------|---------|--------------|
| `name` | none | The identifier called in the formula. Required. Keep it unique and do not reuse a built-in function name. Later duplicate registrations replace earlier ones. |
| `styleValue` | `null` | Backs the function with a noise style, so `myNoise(a, b)` samples that style at `a, b`. Two arguments sample it in 2D; three sample it in 3D. Arguments beyond the third are accepted when `args` is larger but are not consumed by the underlying style. |
| `engineStreamValue` | `null` | Backs it with an engine stream instead. Takes priority over `styleValue`. |
| `args` | `2` (minimum 2) | Argument count. Ignored when `engineStreamValue` is set, which always takes exactly 2. |

Every function needs `styleValue` or `engineStreamValue` before it can be used in a formula.

### Expression validation

A missing expression resource falls back to the configured `NoiseStyle`. A malformed formula can stop generation; correct it before using the pack in production.

`/iris pack validate` checks expression references but does not check formula syntax. Test formulas in Studio with fresh chunks wherever the expression is used.

## Image-map styles

A style references a reusable typed resource by its key under `image-maps/`:

```json
{
  "style": {
    "imageMap": "terrain/height",
    "zoom": 1,
    "exponent": 1
  }
}
```

The resource selects its PNG source, scalar map type, coordinate transform, raw decoding, sampling, height range, alpha, and out-of-bounds behavior. PNGs remain under `images/`; generator JSON does not embed those settings. `COLOR_MAP` is not a scalar source and is rejected here. Use `FALLBACK`, `CLAMP`, `REPEAT`, or `MIRROR` for out-of-bounds sampling in generator styles; `ERROR` is unsupported.

Use [37 - Image Maps](/iris/37-image-maps) for the model and source limits, [38 - Image Map Encodings](/iris/38-image-map-encodings) for per-type decoding, and [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates) for the complete reference.

## Dimension-level noise

Dimensions also use generator styles for content placement. Their behavior belongs to [11 - Dimensions](/iris/11-dimensions).

| Dimension field | Role |
|-----------------|------|
| `regionStyle` + `regionZoom` | Which region owns a column |
| `continentalStyle` + `continentZoom` + `landChance` | Land versus sea |
| `landBiomeStyle` / `seaBiomeStyle` / `shoreBiomeStyle` / `caveBiomeStyle` | Which biome within the region list for that role |
| `biomeZoom`, `landZoom`, `seaZoom` | Global biome size multipliers applied before the region own zooms |
| `overlayNoise` | An array of height offsets added on top of every column, each with its own `generator` style and `min`/`max` |
| `rockPalette` / `fluidPalette` | Fill materials below the biome layers and in water. See [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits) |

## Overworld examples

`generators/plain.json`: wide level shelves with gentle ramps, and a trace of soft bumps on top. `surfaceDetail: 0` removes every bump that is smaller than a few blocks:

```json
{
  "surfaceDetail": 0,
  "interpolator": { "function": "ROUND", "horizontalScale": 52 },
  "seed": 9101,
  "composite": [
    { "style": { "style": "PLATEAU", "zoom": 3 }, "seed": 11 },
    { "style": { "style": "SIMPLEX", "zoom": 0.9 }, "seed": 12, "opacity": 0.06 }
  ]
}
```

`generators/mountain.json`: ridged peaks above calm valley floors, mixed with broad soft hills. The first layer decides about two thirds of the height:

```json
{
  "surfaceDetail": 1,
  "interpolator": { "function": "ROUND", "horizontalScale": 52 },
  "seed": 9115,
  "composite": [
    { "style": { "style": "ALPINE", "zoom": 6 }, "seed": 151, "opacity": 0.65 },
    { "style": { "style": "SIMPLEX", "zoom": 3.5 }, "seed": 152, "opacity": 0.35, "bezier": true }
  ]
}
```

`generators/rare-hills.json`: few steep hills with ragged sides. The high `exponent` pushes nearly all land to the bottom of the range, so a biome can add these hills on top of its normal ground:

```json
{
  "surfaceDetail": 0,
  "interpolator": { "function": "ROUND", "horizontalScale": 52 },
  "seed": 377394,
  "composite": [{
    "style": {
      "style": "SIMPLEX_CELLS",
      "zoom": 3.55,
      "exponent": 5.8,
      "fracture": { "style": "NOWHERE", "zoom": 2.25, "multiplier": 60 }
    },
    "seed": 928331
  }]
}
```

`plain`, `woodland`, `steppe` and several other generators start from the same first layer: `PLATEAU` at zoom 3 with the same seeds. Biomes that use them share their shelves, so level ground runs on across the border while each biome adds its own second layer.

The generators of the bundled Overworld use neither `expression` nor `imageMap`.

Related:

- [11 - Dimensions](/iris/11-dimensions)
- [12 - Regions](/iris/12-regions)
- [13 - Biomes](/iris/13-biomes)
- [15 - Caves & Carving](/iris/15-caves-carving)
- [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits)
- [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [10 - Studio & VSCode Schemas](/iris/10-studio-vscode-schemas)
