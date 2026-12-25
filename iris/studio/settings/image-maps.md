---
title: "Settings: Image maps"
description: "A picture that decides heights, biomes or regions"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, image-maps"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

An image map turns a PNG into a part of the world: a height map, a drawing of biomes, or a mask. The file says which picture it is, how many blocks a pixel covers, and what the colors mean. In Studio you change it under **Pack → Image maps**, see [Image maps](/iris/studio/59-image-maps).

Studio shows it in [Image maps](/iris/studio/59-image-maps) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Image maps](/iris/37-image-maps).

## Example {#example}

The file `image-maps/bay.json`:

```json
{
  "source": "bay",
  "type": "COLOR_MAP",
  "blocksPerPixel": 8,
  "origin": {"x": 0, "z": 0},
  "outOfBounds": "FALLBACK",
  "unknownColor": "IGNORE",
  "colors": {"#2f6fb0": "sea", "#6fae45": "meadow"}
}
```

| Line | What it says |
|---|---|
| [`source`](#source) | The picture `images/bay.png`. |
| [`type`](#image-maps-type) | Its colors stand for biomes. |
| [`blocksPerPixel`](#blocksPerPixel) | One pixel covers 8 blocks. |
| [`origin`](#origin) | The upper left corner lies at X 0, Z 0. |
| [`outOfBounds`](#outOfBounds) | Outside the picture the world goes on as usual. |
| [`unknownColor`](#unknownColor) | Colors without an entry change nothing. |
| [`colors`](#colors) | Blue is the bay and green the meadow. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Source**<br>`source`{#source} | The PNG in the images folder, without the `.png` at the end. | Name of a PNG in `images` | Empty |
| **Type**<br>`type`{#image-maps-type} | What the pixels of the picture mean, such as heights or biomes. | `GRAYSCALE_HEIGHT`, `RGB_HEIGHT`, `COLOR_MAP`, `BINARY_MASK`, `GRAYSCALE_MASK` or `ALPHA_MASK`, see [what they do](#values-imagemaptype) | `GRAYSCALE_HEIGHT` |
| **Blocks per pixel**<br>`blocksPerPixel`{#blocksPerPixel} | How many blocks one pixel covers. | Number, 0.000001 or more | `1` |
| **Origin**<br>`origin`{#origin} | The place in the world where the pixel of [`sourceOrigin`](#sourceOrigin) lands. | [Point on an image map](#imagemaporigin) | The defaults of [Point on an image map](#imagemaporigin) |
| **Source origin**<br>`sourceOrigin`{#sourceOrigin} | The pixel of the picture that is placed at origin. | [Point on an image map](#imagemaporigin) | The defaults of [Point on an image map](#imagemaporigin) |
| **Rotation**<br>`rotation`{#rotation} | Turns the picture clockwise around the pixel of [`sourceOrigin`](#sourceOrigin). | `DEG_0`, `DEG_90`, `DEG_180` or `DEG_270`, see [what they do](#values-imagemaprotation) | `DEG_0` |
| **Mirror X**<br>`mirrorX`{#mirrorX} | Flips the picture left to right before it is turned. | `true` or `false` | `false` |
| **Mirror Z**<br>`mirrorZ`{#mirrorZ} | Flips the picture top to bottom before it is turned. | `true` or `false` | `false` |
| **Sampling**<br>`sampling`{#sampling} | How values between two pixels are found. Color maps and black and white maps need `NEAREST`. | `NEAREST`, `BILINEAR` or `BICUBIC`, see [what they do](#values-imagemapsampling) | `NEAREST` |
| **Out of bounds**<br>`outOfBounds`{#outOfBounds} | What happens outside the picture. | `FALLBACK`, `CLAMP`, `REPEAT`, `MIRROR` or `ERROR`, see [what they do](#values-imagemapoutofbounds) | `FALLBACK` |
| **Fallback value**<br>`fallbackValue`{#fallbackValue} | The value outside the picture, from 0 to 1, when [`outOfBounds`](#outOfBounds) is `FALLBACK`. | Number, 0 to 1 | `0` |
| **Fallback target**<br>`fallbackTarget`{#fallbackTarget} | The biome, region or block outside the picture and for colors that the list does not know. | Name of a file in [`biomes`](/iris/studio/settings/biomes) or name of a file in [`regions`](/iris/studio/settings/regions) or [block](/iris/studio/80-settings#block) | Empty |
| **Alpha**<br>`alpha`{#alpha} | What transparent pixels do. | `IGNORE`, `MASK`, `TRANSPARENT_IS_FALLBACK` or `ERROR`, see [what they do](#values-imagemapalpha) | `IGNORE` |
| **Minimum height**<br>`minimumHeight`{#minimumHeight} | The world height of the darkest pixel of a height map. | Number | `-64` |
| **Maximum height**<br>`maximumHeight`{#maximumHeight} | The world height of the brightest pixel of a height map. | Number | `320` |
| **Vertical offset**<br>`verticalOffset`{#verticalOffset} | Moves the whole height map up or down by this many blocks. | Number | `0` |
| **Clamp**<br>`clamp`{#clamp} | Keeps the heights between [`minimumHeight`](#minimumHeight) and [`maximumHeight`](#maximumHeight) after [`verticalOffset`](#verticalOffset). | `true` or `false` | `true` |
| **Inverted**<br>`inverted`{#inverted} | Swaps dark and bright. | `true` or `false` | `false` |
| **Curve exponent**<br>`curveExponent`{#curveExponent} | Bends the values. 1 leaves them as they are, above 1 the low values get flatter. | Number, 0.000001 or more | `1` |
| **Smoothing radius**<br>`smoothingRadius`{#smoothingRadius} | How many pixels around each one are averaged when the picture is loaded. | Whole number, 0 to 32 | `0` |
| **Threshold**<br>`threshold`{#threshold} | How bright a pixel has to be to count in a mask. | Number, 0 to 1 | `0.5` |
| **Falloff**<br>`falloff`{#falloff} | How wide the soft edge of a mask is above threshold. | Number, 0 to 1 | `0` |
| **Color tolerance**<br>`colorTolerance`{#colorTolerance} | How far a color can be from the one in the list and still count. 0 needs the exact color. | Number, 0 to 441.672956 | `0` |
| **Unknown color**<br>`unknownColor`{#unknownColor} | What happens with a color that is not in colors. | `ERROR`, `FALLBACK` or `IGNORE`, see [what they do](#values-imagemapunknowncolor) | `ERROR` |
| **Colors**<br>`colors`{#colors} | The colors of the picture as `#RRGGBB`, each with the biome, region or block that it stands for. | Pairs of color, such as `#d08c3a` and name of a file in [`biomes`](/iris/studio/settings/biomes) or name of a file in [`regions`](/iris/studio/settings/regions) or [block](/iris/studio/80-settings#block) | Empty |

## Point on an image map {#imagemaporigin}

A point with an X and a Z coordinate.

Used by [Origin](#origin), [Source origin](#sourceOrigin).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **X**<br>`x`{#imagemaporigin-x} | The X coordinate: blocks of the world for origin, pixels of the picture for `sourceOrigin`. | Number | `0` |
| **Z**<br>`z`{#imagemaporigin-z} | The Z coordinate: blocks of the world for origin, pixels from the top of the picture for `sourceOrigin`. | Number | `0` |

## Use of an image map {#imagemapbinding}

Connects an image map with what it decides in the dimension, such as the height of the ground.

Used by [Dimensions: Image maps](/iris/studio/settings/dimensions#imageMaps), [Version of a landmark: Image maps](#landmark-variant-imageMaps).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Key**<br>`key`{#imagemapbinding-key} | A name of your own for this use of the map. Previews and masks refer to it. | Text | Empty |
| **Map**<br>`map`{#imagemapbinding-map} | The image map, by its file name. | Name of a file in [`image-maps`](#settings) | Empty |
| **Application**<br>`application`{#imagemapbinding-application} | What the map decides in the world. | `TERRAIN_HEIGHT`, `BIOME`, `REGION`, `SURFACE_BLOCK`, `MASK` or `CUSTOM`, see [what they do](#values-imagemapapplication) | `CUSTOM` |
| **Masks**<br>`masks`{#imagemapbinding-masks} | Masks that limit where the map counts. They are applied from the first to the last. | List. Each entry: [mask](#imagemapmask) | Empty |

## Mask {#imagemapmask}

An image map that limits another one to a part of the world.

Used by [Use of an image map: Masks](#imagemapbinding-masks).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Map**<br>`map`{#imagemapmask-map} | The name of an entry in the `imageMaps` of the dimension that is used as `MASK`. | A name from `imageMaps.key` | Empty |
| **Operation**<br>`operation`{#imagemapmask-operation} | How this mask is combined with the ones before it. | `MULTIPLY`, `MINIMUM`, `MAXIMUM`, `ADD` or `SUBTRACT`, see [what they do](#values-imagemapmaskoperation) | `MULTIPLY` |
| **Inverted**<br>`inverted`{#imagemapmask-inverted} | Turns the mask around: bright becomes dark. | `true` or `false` | `false` |
| **Threshold**<br>`threshold`{#imagemapmask-threshold} | Values below this number count as 0. | Number, 0 to 1 | `0` |
| **Falloff**<br>`falloff`{#imagemapmask-falloff} | How wide the soft step above threshold is. 0 makes a hard edge. | Number, 0 to 1 | `0` |

## Landmark {#landmark}

A group of image maps and objects that repeats across the world. The seed decides where.

Used by [Dimensions: Landmarks](/iris/studio/settings/dimensions#landmarks).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Id**<br>`id`{#landmark-id} | A name for this landmark that no other one in the dimension has. Another name moves it to other places. | Text | **Required** |
| **Variants**<br>`variants`{#landmark-variants} | The versions of the landmark with their weights. One is drawn for each square of the grid. | List. Each entry: [version of a landmark](#landmark-variant) | **Required** |
| **Spacing**<br>`spacing`{#landmark-spacing} | How large the squares of the grid are, in chunks. Each square has one landmark at most. | Whole number, 1 to 4096 | `32` |
| **Radius**<br>`radius`{#landmark-radius} | How far the landmark reaches from its center, in blocks. It can be half as large as a square of the grid at most. | Whole number, 1 or more | `32` |
| **Attempts**<br>`attempts`{#landmark-attempts} | How many places are tried in each square of the grid. | Whole number, 1 to 64 | `4` |
| **Rotations**<br>`rotations`{#landmark-rotations} | The quarter turns that are allowed. With an empty list all four are. | List. Each entry: `DEG_0`, `DEG_90`, `DEG_180` or `DEG_270`, see [what they do](#values-imagemaprotation) | Empty |
| **Probes**<br>`probes`{#landmark-probes} | Conditions for the ground. A place counts only when it meets all of them. | List. Each entry: [check of the ground](#landmark-probe) | Empty |

## Version of a landmark {#landmark-variant}

One version of a landmark, with its own image maps and objects.

Used by [Landmark: Variants](#landmark-variants).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Image maps**<br>`imageMaps`{#landmark-variant-imageMaps} | Bindings use local X/Z. Mask keys belong to this variant. | List. Each entry: [use of an image map](#imagemapbinding) | **Required** |
| **Weight**<br>`weight`{#landmark-variant-weight} | Relative chance of choosing this variant. | Whole number, 1 to 1000 | `1` |
| **Objects**<br>`objects`{#landmark-variant-objects} | Object positions use local X/Z and world Y. The group rotates each position and object together. | List. Each entry: [object at a fixed place](/iris/studio/settings/object-placement#staticobject) | Empty |

## Check of the ground {#landmark-probe}

A check of the ground at one point of a landmark. All of them have to pass.

Used by [Landmark: Probes](#landmark-probes).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **X**<br>`x`{#landmark-probe-x} | Local X offset in blocks. | Whole number | `0` |
| **Z**<br>`z`{#landmark-probe-z} | Local Z offset in blocks. | Whole number | `0` |
| **Min Y**<br>`minY`{#landmark-probe-minY} | Lowest allowed ground elevation in world blocks. | Whole number | `-2147483648` |
| **Max Y**<br>`maxY`{#landmark-probe-maxY} | Highest allowed ground elevation in world blocks. | Whole number | `2147483647` |
| **Target Y**<br>`targetY`{#landmark-probe-targetY} | Preferred ground elevation in world blocks. | Whole number | Not set |
| **Min depth**<br>`minDepth`{#landmark-probe-minDepth} | Minimum depth below the dimension water line in blocks. | Whole number, 0 or more | `0` |
| **Max depth**<br>`maxDepth`{#landmark-probe-maxDepth} | Maximum water depth in blocks. Zero requires exposed ground. | Whole number, 0 or more | `2147483647` |
| **Min slope**<br>`minSlope`{#landmark-probe-minSlope} | Minimum rise per horizontal block. | Number, 0 or more | `0` |
| **Max slope**<br>`maxSlope`{#landmark-probe-maxSlope} | Maximum rise per horizontal block. | Number, 0 or more | `9223372036854775807` |
| **Biomes**<br>`biomes`{#landmark-probe-biomes} | Allowed underlying biome keys. Empty accepts any biome. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |

## Values to choose from {#choices}

### Alpha {#values-imagemapalpha}

Used by [Alpha](#alpha).

| Value | What it does |
|---|---|
| `IGNORE` | Ignore opacity. |
| `MASK` | Multiply values by opacity. On a color map, fully transparent pixels use `fallbackTarget` and partly transparent pixels are rejected. |
| `TRANSPARENT_IS_FALLBACK` | Fully transparent pixels use `fallbackValue`, or `fallbackTarget` on a color map. |
| `ERROR` | Reject an image with any pixel that is not fully opaque. |

### Use of an image map, Application {#values-imagemapapplication}

Used by [Use of an image map: Application](#imagemapbinding-application).

| Value | What it does |
|---|---|
| `TERRAIN_HEIGHT` | Set the terrain height from a height map. |
| `BIOME` | Choose the biome from the targets of a color map. |
| `REGION` | Choose the region from the targets of a color map. |
| `SURFACE_BLOCK` | Choose the surface block from the targets of a color map. |
| `MASK` | Provide a mask that other bindings can use by its key. |
| `CUSTOM` | Make the map available by its key without changing generation. |

### Mask, Operation {#values-imagemapmaskoperation}

Used by [Mask: Operation](#imagemapmask-operation).

| Value | What it does |
|---|---|
| `MULTIPLY` | Multiply the combined weight by this mask. |
| `MINIMUM` | Keep the lower of the combined weight and this mask. |
| `MAXIMUM` | Keep the higher of the combined weight and this mask. |
| `ADD` | Add this mask to the combined weight, up to 1. |
| `SUBTRACT` | Subtract this mask from the combined weight, down to 0. |

### Out of bounds {#values-imagemapoutofbounds}

Used by [Out of bounds](#outOfBounds).

| Value | What it does |
|---|---|
| `FALLBACK` | Use `fallbackValue`, or `fallbackTarget` on a color map. |
| `CLAMP` | Use the closest edge pixel. |
| `REPEAT` | Tile the image. |
| `MIRROR` | Tile the image and flip every other copy. |
| `ERROR` | Fail when a position outside the image is read. |

### Rotation {#values-imagemaprotation}

Used by [Rotation](#rotation), [Landmark: Rotations](#landmark-rotations).

| Value | What it does |
|---|---|
| `DEG_0` | No rotation. |
| `DEG_90` | A quarter turn clockwise. |
| `DEG_180` | A half turn. |
| `DEG_270` | Three quarter turns clockwise. |

### Sampling {#values-imagemapsampling}

Used by [Sampling](#sampling).

| Value | What it does |
|---|---|
| `NEAREST` | Use the pixel under the position without blending. Color maps and binary masks require it. |
| `BILINEAR` | Blend the four surrounding pixels. |
| `BICUBIC` | Blend the sixteen surrounding pixels along a smooth curve. |

### Type {#values-imagemaptype}

Used by [Type](#image-maps-type).

| Value | What it does |
|---|---|
| `GRAYSCALE_HEIGHT` | Brightness is the height, from black at `minimumHeight` to white at `maximumHeight`. Needs a grayscale PNG with 8 or 16 bits. |
| `RGB_HEIGHT` | Red, green and blue form one 24-bit height with red as the highest byte. Needs an RGB or RGBA PNG with 8 bits per channel. |
| `COLOR_MAP` | Each color selects its target from colors. Needs an RGB or RGBA PNG with 8 bits per channel. |
| `BINARY_MASK` | Brightness becomes 0 or 1 at threshold, or a ramp when falloff is above 0. Needs a grayscale PNG with 8 or 16 bits. |
| `GRAYSCALE_MASK` | Brightness is the weight, from 0 for black to 1 for white. Needs a grayscale PNG with 8 or 16 bits. |
| `ALPHA_MASK` | Opacity is the weight, from 0 for transparent to 1 for opaque. Needs an RGBA PNG with 8 bits per channel and alpha set to `IGNORE`. |

### Unknown color {#values-imagemapunknowncolor}

Used by [Unknown color](#unknownColor).

| Value | What it does |
|---|---|
| `ERROR` | Reject the image. |
| `FALLBACK` | Use `fallbackTarget`. |
| `IGNORE` | Give the pixel no target. |
