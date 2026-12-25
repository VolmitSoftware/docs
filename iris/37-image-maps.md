---
title: "Image Maps"
description: "Drive Iris generation from PNG data: the resource model, accepted source images, and the Image Map Studio workflow"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-24T00:00:00.000Z
---
Image maps let a pack author supply spatial generation data as pixels. Set the map type, height or color rules, coordinates, sampling, and masks in the pack configuration.

- **This page** — the model, what PNG files Iris accepts, and the Studio workflow.
- [38 - Image Map Encodings](/iris/38-image-map-encodings) — how each map type decodes its pixels.
- [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates) — every field, the coordinate contract, and `worldBoundary`.

The [image map editor](/iris/studio/59-image-maps) of Iris Studio does the same without a server. The settings list for [image maps](/iris/studio/settings/image-maps) has every key with its default and its limits.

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

Each binding names the image-map resource in `map`; the binding `key` is the stable name shown in Studio previews and used by mask references and custom lookups.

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

Run `/iris pack validate pack=coast` with your pack key in place of `coast`. Open the Studio world and hover over a landmark on the biome or region map. Hold Shift to see its origin and rotation. Check the roots in the world. The saved object origin sits at world Y 76 and turns with the cliff. A cell can stay empty if no location passes the probes or a neighboring landmark wins the space.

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

JPEG, WebP, TIFF, BMP, and other formats are not image-map inputs. Convert them to PNG before import — renaming another format to `.png` does not convert it and fails validation.

### Size limits

| Limit | Accepted value |
|---|---|
| Width | 1 through 16,384 pixels |
| Height | 1 through 16,384 pixels |
| Total pixels | At most 16,777,216 |
| Shape | Square or rectangular |

Both the per-axis and total-pixel limits apply. A `4096 x 4096` or `16384 x 1024` image has exactly 16,777,216 pixels and is valid; `4097 x 4096` exceeds the total even though each axis is individually legal. Keep the image only as detailed as the world requires, and raise `blocksPerPixel` when one source pixel should cover several blocks.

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

> An image editor that performs color-profile conversion, dithering, palette quantization, antialiasing, or lossy export can change data pixels even when the picture looks the same. **Export data maps with all of those disabled**, and do not resize an encoded heightmap with ordinary color-image filters — use `blocksPerPixel` and `sampling` instead.
{.is-warning}

## Image Map Studio

The **Image maps** view in desktop Studio writes canonical PNG assets, `image-maps` resources, and dimension bindings as one project update.

Use a graphical server host with `gui.useServerLaunchedGuis` enabled and an active Iris world. Run `/iris studio ui` and select **Image maps**. On Bukkit, `world=<world>` selects the Iris world explicitly. Exports use that world's active pack. For authoring, open a Studio world from the pack you want to edit. On a headless server, edit the JSON described in [Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates).

1. Import the PNG to a key under `images/`.
2. Inspect its dimensions, bit depth, channels, and alpha data.
3. Choose the map type, dimension binding key, and application.
4. Set `origin`, `sourceOrigin`, `blocksPerPixel`, rotation, mirroring, sampling, and out-of-bounds behavior.
5. Configure the height range, color legend, or mask threshold for the selected type.
6. Add any named mask bindings and set their composition order.
7. Preview the interpreted heights, resource keys, or mask weights.
8. Resolve the reported invalid pixels, ambiguous colors, and uncovered coordinates.
9. Export the PNG, image-map resource, and dimension binding to the authoring pack.
10. Switch to **Biomes**, **Height** or **3D world** in the same Studio window, and generate fresh chunks to view the result. Reopen Studio for a fresh world if you need to replace previously generated terrain.

Export requires valid image maps and pack references. A failed export leaves the previous project intact.

### Preview modes

| Map type | Interpreted preview |
|---|---|
| Grayscale or RGB height | Minecraft Y palette, hover Y, and an exact clipped-source-pixel count |
| Color map | Resolved biome, region, or block colors; unknown pixels are counted and ambiguous matches block preview |
| Binary mask | Threshold footprint, falloff, and configured smoothing |
| Grayscale or alpha mask | Continuous zero-through-one weight; composed threshold and falloff are visible on the target preview |

Previews show the map's effect on generation. Biome, region, and surface-block targets use the mapped value at a final mask weight of at least `0.5` and normal generation below it. Terrain-height masks blend from normal terrain at weight `0` to the mapped height at weight `1`.

### Match an image to the map

In **Image maps** under `/iris studio ui`, load the source PNG and preview its settings. Hover over the interpreted terrain to read world X and Z and the corresponding source pixel. Outside the original image, the readout says **outside source** even when a boundary rule supplies a value.

Double-click the PNG or the interpreted terrain to pin a world block. The gold marker shows that block on both previews when it falls inside the image. Select **Locate** to see it on the biome map. The terrain readout uses the active pack, so a draft image can differ until you export and reload it. The marker follows the selected block when you change scale, origin, rotation or mirroring.

### Grid and coverage overlays

- Source pixel grid shows authored cells when the source view is zoomed far enough; the interpreted view shows the transformed coverage perimeter.
- Block coordinates show the world X/Z under the pointer.
- Chunk grid follows 16x16 Minecraft chunk boundaries.
- Region grid follows 32x32 chunks, or 512x512 blocks.
- Boundary overlay uses the dimension's native world-border center and full diameter.
- Coverage shading distinguishes valid source samples from coordinates handled by `FALLBACK`, `CLAMP`, `REPEAT`, `MIRROR`, or `ERROR`.

Studio warns when the image covers only part of the configured boundary, extends far beyond it, is substantially smaller than it, or is offset unexpectedly. A source whose sampling footprint exactly reaches every boundary edge is a fit and does not warn. **A warning does not replace the configured out-of-bounds rule.**

### Presets and Replace Image

A **preset** saves reusable type, transform, decoding, legend, alpha, sampling, out-of-bounds, and mask settings. Save one after the transform and decoding are accepted, then apply it to another compatible PNG. A preset never turns a source into an implicitly different type.

**Replace Image** changes the source asset while retaining the image-map resource, dimension binding, legend, masks, and preset association. The replacement must match the retained type, bit depth, dimensions, legend, and alpha settings. The previous source and configuration stay active after a failed replacement.

### Exported pack shape

```none
images/maps/terrain.png
image-maps/terrain.json
dimensions/example.json
```

Pack archives include referenced PNG files and image-map resources. Validate the pack before packaging it.

See [Studio & VSCode Schemas](/iris/10-studio-vscode-schemas) for opening, saving, and closing a Studio session.
