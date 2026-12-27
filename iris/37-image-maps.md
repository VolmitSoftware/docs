---
title: "Image Maps"
description: "Drive Iris generation from PNG data: the resource model, accepted source images, and where to edit them"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-24T00:00:00.000Z
---
Image maps let a pack author supply spatial generation data as pixels. Set the map type, height or color rules, coordinates, sampling, and masks in the pack configuration.

- **This page**: the model and the PNG files Iris accepts.
- [38 - Image Map Encodings](/iris/38-image-map-encodings): how each map type decodes its pixels.
- [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates): every field, the coordinate contract, and `worldBoundary`.

The [image map editor](/iris/studio/59-image-maps) of Iris Studio writes all of these files for you and shows the result. The settings list for [image maps](/iris/studio/settings/image-maps) has every key with its default and its limits.

## Resource model

An image-driven pack has three separate layers:

```none
images/<source>.png
        ↓ source
image-maps/<map>.json
        ↓ map
dimensions/<dimension>.json imageMaps[]
        ↓ application
terrain height, biome, region, surface block, mask, or custom lookup
```

- `images/<source>.png` contains canonical source pixels.
- `image-maps/<map>.json` is a reusable typed resource declaring how to decode and place the source.
- A dimension `imageMaps` entry gives one map a unique binding `key`, selects its generation `application`, and composes optional masks.
- A generator style can reference a scalar `image-maps` resource key directly through `imageMap`. Because style and caller transforms can sample an unbounded domain, these direct references must use `FALLBACK`, `CLAMP`, `REPEAT`, or `MIRROR`, not `ERROR`.

Definitions are reusable: two dimensions may bind the same image-map resource to different applications, and multiple bindings may reference one named mask. Binding keys must be unique within a dimension.

## Map types

| Type | Pixel meaning | Typical application |
|---|---|---|
| `GRAYSCALE_HEIGHT` | One 8-bit or 16-bit grayscale scalar | `TERRAIN_HEIGHT` or generator noise |
| `RGB_HEIGHT` | One 24-bit unsigned scalar encoded red, green, blue | `TERRAIN_HEIGHT` or generator noise |
| `COLOR_MAP` | Exact or tolerance-matched `#RRGGBB` legend entry | `BIOME`, `REGION`, or `SURFACE_BLOCK` |
| `BINARY_MASK` | On or off after thresholding | `MASK` |
| `GRAYSCALE_MASK` | Continuous grayscale weight | `MASK` |
| `ALPHA_MASK` | Continuous alpha weight | `MASK` |

**The map type is never inferred from its filename or appearance.** Select it explicitly. Iris rejects a source whose channel layout or bit depth cannot represent the declared type.

## Applications

| Application | Meaning |
|---|---|
| `TERRAIN_HEIGHT` | Supplies the dimension's mapped terrain height input |
| `BIOME` | Resolves color targets as Iris biome keys |
| `REGION` | Resolves color targets as Iris region keys |
| `SURFACE_BLOCK` | Resolves color targets as Minecraft or Iris block keys |
| `MASK` | Makes the binding available to other bindings as a named mask |
| `CUSTOM` | Exposes the compiled map by binding key without assigning a built-in generation role |

Each binding names the image-map resource in `map`; the binding `key` is the stable name used by mask references and custom lookups.

## Place a coastal landmark

Use a host dimension with dry land and sea. Prepare two 65 × 65 grayscale PNGs, `images/cliff.png` for height and `images/edge.png` for blending. Paint the sea side toward the top of the image and dry ground toward the bottom. In the mask, use white over the cliff and fade to black along the rim. Save a small root object at `objects/roots.iob`.

In `image-maps/cliff.json`, put pixel 32,32 at the center of the landmark.

```json
{
  "source": "cliff",
  "type": "GRAYSCALE_HEIGHT",
  "sourceOrigin": {"x": 32, "z": 32},
  "minimumHeight": 50,
  "maximumHeight": 90
}
```

Give `image-maps/edge.json` the same anchor.

```json
{
  "source": "edge",
  "type": "GRAYSCALE_MASK",
  "sourceOrigin": {"x": 32, "z": 32}
}
```

Add this list to the dimension. With sea level at Y 63, the back probe requires dry ground and prefers Y 70. The front probe requires at least six blocks of water.

```json
{
  "landmarks": [
    {
      "id": "chalk-cliff",
      "spacing": 32,
      "radius": 32,
      "attempts": 16,
      "rotations": ["DEG_0", "DEG_90", "DEG_180", "DEG_270"],
      "probes": [
        {"z": 28, "maxDepth": 0, "targetY": 70},
        {"z": -28, "minDepth": 6}
      ],
      "variants": [
        {
          "weight": 1,
          "imageMaps": [
            {"key": "edge", "map": "edge", "application": "MASK"},
            {"key": "cliff", "map": "cliff", "application": "TERRAIN_HEIGHT",
             "masks": [{"map": "edge", "falloff": 1}]}
          ],
          "objects": [
            {"object": "roots", "position": {"x": 4, "y": 76, "z": -2}}
          ]
        }
      ]
    }
  ]
}
```

Run `/iris pack validate pack=coast` with your pack key in place of `coast`. Then look for a coast with the landmark in a [studio world](/iris/25-pack-management#studio-worlds), or in **3D world** in the [desktop app](/iris/studio/73-desktop-app) of Iris Studio. Check the roots: the saved object origin sits at world Y 76 and turns with the cliff. A cell can stay empty if no location passes the probes or a neighboring landmark wins the space.

Add `BIOME`, `REGION` or `SURFACE_BLOCK` bindings to the same variant to rotate those maps with the cliff. Reference the same mask on each layer that should fade or switch back to the surrounding terrain. See [Landmark fields](/iris/43-image-map-config-coordinates#landmark-fields).

## Source images

PNG is the only canonical source format. Place files under the pack's `images/` folder and reference them without `.png`:

```none
packs/example/images/maps/height.png
```

```json
{
  "source": "maps/height"
}
```

JPEG, WebP, TIFF, BMP, and other formats are not image-map inputs. Convert them to PNG before import. Renaming another format to `.png` does not convert it and fails validation.

### Size limits

| Limit | Accepted value |
|---|---|
| Width | 1 through 16,384 pixels |
| Height | 1 through 16,384 pixels |
| Total pixels | At most 67,108,864 |
| Shape | Square or rectangular |

Both the per-axis and total-pixel limits apply. An `8192 x 8192` or `16384 x 4096` image has exactly 67,108,864 pixels and is valid; `8193 x 8192` exceeds the total even though each axis is individually legal. Keep the image only as detailed as the world requires, and raise `blocksPerPixel` when one source pixel should cover several blocks.

### Memory

Each world holds its image maps in memory while it generates. A map is held once, no matter how many generator styles and bindings use it.

| Map | Bytes per pixel | At 4096 x 4096 | At 8192 x 8192 |
|---|---|---|---|
| Grayscale 8-bit, `ALPHA_MASK`, `COLOR_MAP` with up to 255 targets | 1 | 16 MB | 64 MB |
| Grayscale 16-bit, `COLOR_MAP` with more targets | 2 | 32 MB | 128 MB |
| `RGB_HEIGHT`, any map with `smoothingRadius` above 0 | 4 | 64 MB | 256 MB |

While a map loads, its decoded PNG takes another 1 to 4 bytes per pixel.

### Channel and bit-depth matrix

| Declared type | Accepted source data |
|---|---|
| `GRAYSCALE_HEIGHT` | Single-channel grayscale PNG, 8-bit or 16-bit |
| `RGB_HEIGHT` | RGB or RGBA PNG, exactly 8 bits per color channel |
| `COLOR_MAP` | RGB or RGBA PNG, exactly 8 bits per color channel |
| `BINARY_MASK` | Single-channel grayscale PNG, 8-bit or 16-bit |
| `GRAYSCALE_MASK` | Single-channel grayscale PNG, 8-bit or 16-bit |
| `ALPHA_MASK` | RGBA PNG with an alpha channel |

Indexed palette PNGs and layouts outside this matrix are rejected rather than silently converted into a different data model. An alpha channel is handled only by the configured `alpha` policy or by `ALPHA_MASK`; it never changes RGB values implicitly.

### Raw sample rules

- Grayscale samples retain their native 8-bit or 16-bit integer precision.
- RGB and RGBA color channels are unsigned 8-bit values in red, green, blue order.
- RGB values are interpreted as raw sRGB channel numbers. **Iris does not apply gamma expansion, ICC profile conversion, display color correction, or perceptual color-space conversion.**
- Metadata and embedded color profiles do not alter decoded numbers.
- Alpha is a separate normalized channel. It is ignored, used as a mask, treated as fallback, or rejected according to the map's `alpha` setting.

> An image editor that performs color-profile conversion, dithering, palette quantization, antialiasing, or lossy export can change data pixels even when the picture looks the same. **Export data maps with all of those disabled**, and do not resize an encoded heightmap with ordinary color-image filters. Use `blocksPerPixel` and `sampling` instead.
{.is-warning}

## Edit image maps in Iris Studio

[Iris Studio](/iris/studio/59-image-maps) imports the PNG, writes the image map and binds it to a dimension. Open **Pack → Image maps**, choose a map and click the tab **Design**. Two pictures show the map while you change it:

| Picture | What it shows |
|---|---|
| **Source pixels** | The PNG as it is. Click a pixel to read its color and value |
| **World sampling** | The map in the world, after scale, rotation, sampling and masks. Click a place to read its height, target or weight |

- For a color map, Studio counts the pixels without a legend entry and the pixels that match more than one color.
- **Chunks**, **Regions grid** and **World boundary** draw chunk lines, region file lines and the world border over the map.
- **Replace image** puts another PNG in place of the open one. The image map, its legend and its bindings stay.

**Views → Image maps** (`I`) shows the maps of a pack without changing anything. To see the land they make, open **3D world** in the [desktop app](/iris/studio/73-desktop-app).

## Write the files by hand

An image map consists of three files in the pack:

```none
images/maps/terrain.png
image-maps/terrain.json
dimensions/example.json
```

Add the PNG and the image map, then the binding in the dimension. Run `/iris pack validate` and open the pack in a [studio world](/iris/25-pack-management#studio-worlds). Saved edits apply to new chunks. [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates) lists every field.
