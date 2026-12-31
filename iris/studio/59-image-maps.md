---
title: "Iris Studio: Image maps"
description: "Put your own drawing into the world as height, biomes, regions, surface blocks or a mask"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, image map, heightmap, png"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

An image map puts a picture you drew into the world. You paint an island in any drawing program, and the island appears at the place you choose, with the height you choose. Use one when a certain shape has to be in a certain place: a coast for your spawn, a map of a known world, or an arena.

Click **Image maps** in the tree, or press `I`. The list has every map together with its picture. A picture has a line of its own when no map or more than one map uses it. Click a map to open it. Its tab **Design** is the editor.

## The three parts

| Part | File | What it holds |
|---|---|---|
| The picture | `images/coast.png` | Only pixels |
| The image map | `image-maps/coast.json` | What the pixels mean, how large one pixel is and where the picture lies |
| The binding | in the dimension | What the map is used for: height, biomes, regions, blocks or a mask |

A picture alone changes nothing. The map gives it a meaning, and the binding switches it on. Because they are separate, one picture can serve several maps, and one map can serve several dimensions.

## Prepare the picture

- Save it as PNG. Other formats have to be converted first. Renaming a JPEG to `.png` does not work.
- For height and masks use grayscale. For a color map use flat colors and switch *antialiasing* off in the drawing program. It softens edges with mixed colors, and each of them would count as a color of its own.
- 16-bit grayscale has 65,536 steps between black and white, 8-bit has 256. On a map that spans 384 blocks, one 8-bit step is 1.5 blocks tall and can leave visible terraces.
- A side can have up to 16,384 pixels, and the whole picture up to 67,108,864 pixels. That is 8192 by 8192.

One pixel covers one block unless you change it. A picture of 1000 by 1000 pixels covers 1000 by 1000 blocks.

## Make an image map

<div class="studio-demo">
<p><strong>Turn a drawing into a map of heights</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/image-create-editor.webm" aria-label="Importing a grayscale PNG, creating an image map from it and setting the lowest and highest point" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Image maps** in the tree.
2. Type a name in **Name**, for example `Coast`.
3. Click **Import image** and choose the PNG on your computer. To use a picture that is in the pack already, choose it in the row **Image**.
4. Under **Interpretation** choose what the pixels mean. `GRAYSCALE_HEIGHT` reads black as low land and white as high land. Studio shows only the choices that fit your picture.
5. Click **Create**. The map opens with your picture on the left and the result on the right.
6. Type `40` in **Minimum height** and `130` in **Maximum height**, and press `Enter` after each.
7. Click a place in **World sampling**. Studio writes the position and the height at that place.

**Image only** under **Interpretation** adds the picture without a map. **Create image map** on the page of the picture makes one later.

You can also make a map without a drawing: **Create heightmap** in the editor of a [terrain shape](/iris/studio/58-noise) saves the noise on screen as a picture and a map, ready to be painted over.

<div class="studio-demo">
<p><strong>Make a picture from noise</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/heightmap-editor.webm" aria-label="Creating a heightmap from the noise on screen" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open a terrain shape from the tree. Click **View** and set **Span in blocks** to the width you need.
2. Click **Create heightmap**, type a name in **Name** and click **Create**.
3. The map covers the same blocks as the picture did, with 16-bit steps.

## The editor

![The Design tab of an image map with numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/image-map.webp)

| | Name | What it does |
|---|---|---|
| 1 | The list | Every map of the pack, and the pictures that do not belong to a single map |
| 2 | **Replace image** | Puts another picture in place of the open one. Everything that uses it stays connected |
| 3 | **Save source**, and the arrow **Save interpretation** next to it | Downloads the picture as it is, or the picture as the map reads it |
| 4 | **Source pixels** | Your picture. Click a pixel to read its color and value |
| 5 | **World sampling** | The same picture in the world, after size, rotation and curve. The dark part on the left is cut out by a [mask](#masks). Click a place to read its result |
| 6 | **2D**, **3D** | A height map from above, or as a relief. Drag to turn the relief. **Save interpretation** then saves it as you see it |
| 7 | **Chunks**, **Regions grid**, **World boundary** | Lines for chunks of 16 blocks, for region files of 512 blocks and for the world border |
| 8 | **Map**, **Position**, **Legend**, **Bindings** | The settings. **Legend** appears only for color maps |

To make another map from the same picture, click the plus beside **Image maps** and choose the picture in the row **Image**.

With **Chunks** and **World boundary** switched on, **World sampling** looks like this. The yellow frame is the world border:

![A map with chunk lines and a yellow frame](https://media.volmitsoftware.com/iris-assets/studio/generators/map-overlays.webp)

Scroll in a picture to zoom and drag to move it. **Reset view** brings all of it back. If the two pictures stand on top of each other, click **Toggle sidebar** at the top to make room.

## What black and white mean

The **Map type** decides how a pixel is read.

| Map type | What a pixel means | Use it for |
|---|---|---|
| `GRAYSCALE_HEIGHT` | A height. Black is **Minimum height**, white is **Maximum height** | Land |
| `RGB_HEIGHT` | A height made of three color channels, with 16.7 million steps | Height data from other programs that write exactly this format |
| `COLOR_MAP` | A name. Each color stands for a biome, a region or a block | Biomes, regions, surface blocks |
| `BINARY_MASK` | Yes or no | A sharp area |
| `GRAYSCALE_MASK` | A share between 0 and 1 | An area with a soft edge |
| `ALPHA_MASK` | The transparency of the pixel | A cutout from a drawing program |

### Height settings

These are in the **Map** tab. A switch shows **True** when it is on and **False** when it is off.

![The Map tab of a height map](https://media.volmitsoftware.com/iris-assets/studio/generators/image-map-tab.webp)

| Name on screen | What it does | Start with and limits | What changes |
|---|---|---|---|
| **Minimum height** | The height of black | The floor of your world, or -64 | A real Y coordinate, not blocks above sea level |
| **Maximum height** | The height of white | The top of your world, or 320 | The distance between the two numbers decides how steep the land is |
| **Vertical offset** | Moves everything up or down | 0 | 10 lifts the whole island by 10 blocks |
| **Clamp** | Keeps the result between minimum and maximum | on | With an offset, the part that would go over the top becomes flat. Off lets it go over |
| **Inverted** | Swaps black and white | off | An island becomes a lake |
| **Curve exponent** | Bends the grays | 1, above 0 | Above 1 the middle grays sink: flat land with a steep peak. Below 1 they rise: a high plain with steep sides |
| **Smoothing radius** | Blurs the picture | 0, from 0 to 32 pixels | Removes noise and terraces, and rounds off corners |
| **Fallback value** | The value outside the picture | 0, from 0 to 1 | Used when **Out of bounds** is `FALLBACK`. 0 is the minimum height |

The same island each time, with one setting changed. **World sampling** paints low ground dark blue, middle heights green and high ground yellow to white:

| Start | **Inverted** | **Vertical offset** 30 | **Curve exponent** 3 | **Curve exponent** 0.4 |
|---|---|---|---|---|
| ![An island, green at the edge and yellow on top](https://media.volmitsoftware.com/iris-assets/studio/generators/map-base.webp) | ![A dark middle with bright surroundings](https://media.volmitsoftware.com/iris-assets/studio/generators/map-inverted.webp) | ![The same island in brighter colors, with a flat white top](https://media.volmitsoftware.com/iris-assets/studio/generators/map-offset.webp) | ![A small bright peak](https://media.volmitsoftware.com/iris-assets/studio/generators/map-curve.webp) | ![A wide bright area](https://media.volmitsoftware.com/iris-assets/studio/generators/map-lift.webp) |

| A rough picture | **Smoothing radius** 6 |
|---|---|
| ![An island with grain](https://media.volmitsoftware.com/iris-assets/studio/generators/map-noisy.webp) | ![The same island without grain](https://media.volmitsoftware.com/iris-assets/studio/generators/map-smooth.webp) |

All heights have to fit into the world. If the minimum or the maximum lies outside [the height of your dimension](/iris/studio/31-wizard-world), Studio reports a problem.

### Sampling

**Sampling** decides what happens between two pixels. It matters as soon as one pixel is larger than one block. The picture here has only 12 by 12 pixels:

| `NEAREST` | `BILINEAR` | `BICUBIC` |
|---|---|---|
| ![Large square steps](https://media.volmitsoftware.com/iris-assets/studio/generators/map-nearest.webp) | ![Soft slopes with visible diamonds](https://media.volmitsoftware.com/iris-assets/studio/generators/map-bilinear.webp) | ![Round soft slopes](https://media.volmitsoftware.com/iris-assets/studio/generators/map-bicubic.webp) |
| Every pixel is a square with a hard edge. Needed for color maps and sharp masks | Straight slopes from pixel to pixel. The usual choice for land | Rounder slopes |

### Mask settings

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Threshold** | From which gray a pixel counts as yes | 0.5, from 0 to 1 | A lower number makes the area larger |
| **Falloff** | The width of a soft edge above the threshold | 0, from 0 to 1 | 0 gives a hard edge |

| Threshold 0.5 | Threshold 0.2 | Threshold 0.2, falloff 0.5 |
|---|---|---|
| ![A white shape with a hard edge](https://media.volmitsoftware.com/iris-assets/studio/generators/map-hard.webp) | ![A larger white shape](https://media.volmitsoftware.com/iris-assets/studio/generators/map-later.webp) | ![A white shape with a soft edge](https://media.volmitsoftware.com/iris-assets/studio/generators/map-soft.webp) |

### Transparent pixels

**Alpha** decides what a transparent pixel does.

| Value | What it does |
|---|---|
| `IGNORE` | Reads the color under the transparency. This is the default |
| `MASK` | Transparent pixels pull the value toward 0. In a color map they use the **Fallback target** |
| `TRANSPARENT_IS_FALLBACK` | Fully transparent pixels use the fallback |
| `ERROR` | Transparency is reported as a problem |

## Place the picture

<div class="studio-demo">
<p><strong>Size, rotate and move the picture</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/image-place-editor.webm" aria-label="Setting two blocks per pixel, turning the picture by 90 degrees and moving it 100 blocks to the east" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the **Position** tab.
2. Type `2` in **Blocks per pixel** and press `Enter`. The island is twice as wide. **World sampling** always shows the whole picture, so you see the change on the yellow frame: it is the world border, and it looks smaller.
3. Choose `DEG_90` in **Rotation**. The picture turns clockwise.
4. Type `100` in **X** under **World origin** and press `Enter`. The island lies 100 blocks farther east.

![The Position tab](https://media.volmitsoftware.com/iris-assets/studio/generators/image-position.webp)

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Blocks per pixel** | How many blocks one pixel covers | 1, above 0 | 4 turns a picture of 512 pixels into an area of 2048 blocks. The height stays the same, so the slopes get gentler |
| **Rotation** | A quarter turn, clockwise | `DEG_0` | Turns around the source pixel |
| **Mirror X**, **Mirror Z** | Flips the picture sideways, or top to bottom | off | Happens before the rotation |
| **World origin** X, Z | The block on which the source pixel lies | 0, 0 | X grows to the east, Z grows to the south |
| **Source pixel** X, Z | The point of the picture you hold it by | The middle in a map that you make in Studio, else 0, 0, the top left corner | The picture turns around this point |
| **Center source** | Puts the source pixel into the middle of the picture | | With the origin 0, 0 the middle of your picture is the middle of the world |

The yellow frame is the same square of 192 by 192 blocks in each picture:

| Start | **Blocks per pixel** 2 | `DEG_90` | **Mirror X** | **World origin** X 60 |
|---|---|---|---|---|
| ![An arrow that points up](https://media.volmitsoftware.com/iris-assets/studio/generators/map-arrow.webp) | ![The arrow twice as large](https://media.volmitsoftware.com/iris-assets/studio/generators/map-large.webp) | ![The arrow points to the right](https://media.volmitsoftware.com/iris-assets/studio/generators/map-turned.webp) | ![The arrow with its hook on the other side](https://media.volmitsoftware.com/iris-assets/studio/generators/map-mirrored.webp) | ![The arrow farther right](https://media.volmitsoftware.com/iris-assets/studio/generators/map-moved.webp) |

### Outside the picture

A world is larger than a picture. **Out of bounds** in the **Map** tab decides what lies around it. A new map starts with `CLAMP`. Scroll out in **World sampling** to see it. Studio draws everything outside the picture darker.

| `FALLBACK` | `CLAMP` | `REPEAT` | `MIRROR` |
|---|---|---|---|
| ![One arrow on an even ground](https://media.volmitsoftware.com/iris-assets/studio/generators/map-fallback.webp) | ![One arrow with the edge color around it](https://media.volmitsoftware.com/iris-assets/studio/generators/map-clamp.webp) | ![Many arrows side by side](https://media.volmitsoftware.com/iris-assets/studio/generators/map-repeat.webp) | ![Many arrows, every second one flipped](https://media.volmitsoftware.com/iris-assets/studio/generators/map-mirror.webp) |
| The fallback value | The last pixel at the edge goes on forever | The picture repeats like tiles | The picture repeats and flips, so the edges fit together |

`ERROR` allows no block outside the picture. It needs a **World boundary** in the dimension that lies inside the picture. The boundary only stops players. The land behind it still follows your choice here.

## Connect it to the dimension

<div class="studio-demo">
<p><strong>Use a map as the height of the land</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/image-bind-editor.webm" aria-label="Binding a map to the dimension as terrain height and limiting it with a mask" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the **Bindings** tab. If your pack has several dimensions, pick one with **Choose dimension**.
2. Click **Bind to dimension**.
3. Type a name in **Name**, or keep the one Studio suggests.
4. Click what the map is for, for example `TERRAIN_HEIGHT`, and then **Add binding**.
5. To limit the map to an area, click **Add mask** and choose a mask of this dimension. **World sampling** is dark where the mask is black. The noise makes the land there again.
6. To see the land, open **3D world** in the [desktop app](/iris/studio/73-desktop-app), or in a browser [connected](/iris/studio/50-maps#get-exact-maps) with it.

| Binding | What the map decides | Map types |
|---|---|---|
| `TERRAIN_HEIGHT` | The height of the ground, in place of the noise | heights |
| `BIOME` | Which biome a place gets | `COLOR_MAP` |
| `REGION` | Which region a place gets. Iris chooses the biome inside it | `COLOR_MAP` |
| `SURFACE_BLOCK` | The top block | `COLOR_MAP` |
| `MASK` | Nothing alone. Other bindings of this dimension can use it | masks |
| `CUSTOM` | Nothing alone. Plugins can read it | all |

The same land with one map each. The island and its colors come from two pictures of the same size:

| No map | `TERRAIN_HEIGHT` | `BIOME` |
|---|---|---|
| ![Green and brown hills](https://media.volmitsoftware.com/iris-assets/studio/generators/bound-none.webp) | ![A hilly island in a flat sea](https://media.volmitsoftware.com/iris-assets/studio/generators/bound-height.webp) | ![The hills with a drawn sand ring and gravel around it](https://media.volmitsoftware.com/iris-assets/studio/generators/bound-biome.webp) |

| Both together | `SURFACE_BLOCK` |
|---|---|
| ![The island with the drawn biomes on it](https://media.volmitsoftware.com/iris-assets/studio/generators/bound-both.webp) | ![The hills with a white arrow on the ground](https://media.volmitsoftware.com/iris-assets/studio/generators/bound-block.webp) |

A dimension can have one binding each for height, biome, region and surface block, and any number of masks. **All binding settings** opens the binding in the settings of the dimension. **Remove binding** disconnects the map and keeps its file.

A height map does not choose biomes. If your drawing raises an island where the noise planned a sea, the island has the sea biome on it. Add a color map for the biomes too.

### Masks

![The Bindings tab with a height map that is limited by a mask](https://media.volmitsoftware.com/iris-assets/studio/generators/image-bindings.webp)

Without a mask, a map covers the whole world. With one, white means *use the map*, black means *use the normal land*, and gray blends both. This is how a drawn island fades into generated land.

| The island without a mask | With a round mask |
|---|---|
| ![An island in a flat sea](https://media.volmitsoftware.com/iris-assets/studio/generators/bound-height.webp) | ![The island with a ring of water in the middle of hills](https://media.volmitsoftware.com/iris-assets/studio/generators/bound-mask.webp) |

| Name on screen | What it does | Default and limits |
|---|---|---|
| **Add mask** | Adds a mask binding of the same dimension | |
| **Operation** | How several masks come together. `MULTIPLY` and `MINIMUM` keep what is white in both, `MAXIMUM` and `ADD` keep what is white in one of them, `SUBTRACT` cuts the mask out | `MULTIPLY` |
| **Invert mask** | Swaps black and white of this mask | off |
| **Threshold** | Grays below this number count as black | 0, from 0 to 1 |
| **Falloff** | A soft edge above the threshold | 0, from 0 to 1 |
| **Move mask up**, **Move mask down** | The order. It matters when you mix operations | |

> The browser alone cannot draw a dimension that uses a map for `TERRAIN_HEIGHT`, `BIOME` or `REGION`. **Map** and **3D world** say **No preview** there and name the setting. The pack is fine all the same. The same is true for [landmarks](/iris/37-image-maps#place-a-coastal-landmark), which are maps that Iris puts in several places. The [desktop app](/iris/studio/73-desktop-app) draws them all. `SURFACE_BLOCK` works in the browser too, and shows only in the 3D world.
{.is-info}

## Paint biomes, regions or blocks

<div class="studio-demo">
<p><strong>Give every color a biome</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/image-legend-editor.webm" aria-label="Assigning biomes to the green and yellow areas of a color map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Choose `COLOR_MAP` when you create the map and open the **Legend** tab.
2. Choose `BIOME` in **Legend targets**.
3. Click a color with no target, for example `#2D6A4F`.
4. Choose the biome. Studio connects every pixel of this color to it.
5. Do the same for the other colors.
6. Click a place in **World sampling** to read which biome it gets.

![A color map with its legend](https://media.volmitsoftware.com/iris-assets/studio/generators/image-legend.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Legend targets** | Whether the colors stand for biomes (`BIOME`), regions (`REGION`) or blocks (`SURFACE_BLOCK`) |
| 2 | **Add color** | Adds a color by its number. Studio lists the first 64 colors of the picture by itself |
| 3 | A color | Shows its target. Click it to choose another one. The button behind it opens the target, or shows the block in 3D |

| Name on screen | What it does | Default and limits | What changes |
|---|---|---|---|
| **Color tolerance** | How far a pixel may be from the color in the legend | 0, up to 441.67 | 0 needs exactly the same color. Raise it for pictures with slightly different shades. If two legend colors fit one pixel, Studio reports a problem |
| **Unknown color** | What a color without a target does | `ERROR` | `ERROR` reports a problem, `FALLBACK` uses the **Fallback target**, `IGNORE` lets Iris choose as if there were no map |
| **Fallback target** | The biome, region or block for unknown and transparent pixels | none | |

A biome in the legend also has to be in a [region](/iris/studio/01-concepts#region) of the dimension, in exactly one of its land, sea or shore lists. Color maps need `NEAREST` sampling, because a mix of two colors is not in the legend.

## Use a picture as noise

A layer of a [terrain shape](/iris/studio/58-noise) can read an image map in place of a noise style. Black is then the minimum of the terrain band and white is the maximum. You can mix the picture with other layers, for example with a little noise that makes the slopes look natural.

1. Open a terrain shape from the tree and select a layer.
2. Set **Style zoom** to 1. Your picture then keeps the size it has in **Position**.
3. Click **Image map** and choose your map.
4. Open **3D world** in the [desktop app](/iris/studio/73-desktop-app). The browser alone draws neither the noise nor the land of a layer that reads a picture.

| The map | The land |
|---|---|
| ![An island in World sampling](https://media.volmitsoftware.com/iris-assets/studio/generators/map-base.webp) | ![The island as green land in a sea](https://media.volmitsoftware.com/iris-assets/studio/generators/map-land.webp) |

**Style zoom** and the other settings of the layer work on the picture too. **Minimum height** and **Maximum height** of the map do not count here, because the terrain band of the biome gives the heights. Use every value of **Out of bounds** except `ERROR`.

The Iris pages have every field and formula: [image maps](/iris/37-image-maps), [encodings](/iris/38-image-map-encodings), [placement and masks](/iris/43-image-map-config-coordinates).
