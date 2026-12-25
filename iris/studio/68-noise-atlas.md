---
title: "Iris Studio: Noise atlas"
description: "See every noise style of Iris and every terrain shape and noise design of your pack as a picture, and start a new one from a style"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, iris-studio, noise, generator, styles"
editor: markdown
dateCreated: 2026-12-24T23:45:00.000Z
---

The **Noise atlas** is a wall of pictures. It shows every pattern that Iris can paint, and every [terrain shape](/iris/studio/01-concepts#generator) and noise design of your pack. You use it to find the pattern you have in mind when you do not know its name.

Open it with **Noise atlas** under **Views** in the list on the left, or press `N`. It works with an empty pack too. If you wonder what these pictures have to do with hills, read [What noise is](/iris/studio/58-noise#what-noise-is) first.

Like every view, this one never changes your pack. **New terrain shape**, **New noise design** and **Edit in Pack** take you to **Pack**, where you make and change things.

## Find a pattern

<div class="studio-demo">
<p><strong>From the whole wall to one pattern</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/atlas-find-editor.webm" aria-label="Scrolling the wall of noise pictures, choosing the family Hexagons, switching to the relief and clearing the filter with a search for smoke" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Press `N`. The terrain shapes and noise designs of your pack come first, the styles of Iris follow.
2. Scroll down. Each picture shows an area of 512 by 512 blocks, so you can compare the size of the shapes.
3. Click **Hexagons** in the list of families. Only patterns made of hexagons stay.
4. Click **3D**. The whole wall turns into small landscapes, where light places are high.
5. Click **All**, then type `smoke` in **Search noise**. The styles with that word in their name or description remain.

![The Noise atlas with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/atlas.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Search noise** | Keeps the pictures whose name or description contains your text |
| 2 | The families | **All** shows everything. **Terrain shapes** and **Noise designs** come from your pack. The others are [groups of styles](#the-families). The number says how many pictures a family has |
| 3 | **Terrain**, **Signed**, **Grayscale** | The colors of all pictures. See [Read the picture](/iris/studio/58-noise#read-the-picture) |
| 4 | **2D**, **3D** | All pictures flat from above, or all as a relief |
| 5 | **Smaller pictures**, **Larger pictures** | Five sizes, from many small pictures to a few large ones |
| 6 | The wall | Click a picture to open it |
| 7 | The large picture | The picture you opened, with its own controls |

A card that says **No picture** belongs to a noise design that only Iris can calculate, for example one that asks for the height of the land.

On a narrow screen the button **All families** stands beside the search and opens the list of families. The large picture takes the whole view, and **Back** returns to the wall.

### The families

| Family | What is in it |
|---|---|
| **Terrain shapes**, **Noise designs** | What your pack already has |
| **Utility** | `FLAT`, which is one value everywhere, and `STATIC`, which is random for every block |
| **Smooth** | Soft hills, clouds, wisps and flowing folds |
| **Ridged** | Rounded pillows with creases, and narrow crests |
| **Cells** | Patches with borders, and nets of veins |
| **Hexagons** | Tiles with six sides |
| **Patterns** | Figures that look designed, such as spirals, scales, wood and marble |
| **Land shapes** | Landforms: plateaus, mountain chains, canyons, towers, dunes of snow and more. Most of them keep level ground to build on |

[Choose a style](/iris/studio/58-noise#choose-a-style) shows the most useful ones, and the [Iris page](/iris/45-noise-atlas) has a line of text for each of the 67.

## Look at one closely

<div class="studio-demo">
<p><strong>Try the settings of a style</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/atlas-style-editor.webm" aria-label="Opening a cellular style, dragging the sliders for zoom, octaves and exponent and turning its relief" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click a style, for example **CELLULAR**. It opens large beside the wall.
2. Drag **Zoom** to the right. The cells become larger.
3. Drag **Octaves** to the right. Fine detail appears on top of them.
4. Drag **Exponent** to the right. The dark areas grow.
5. Click **3D**, hold the right mouse button on the picture and drag to turn the relief.
6. Click **Next noise**. The next style opens with its own starting values.
7. Press `Esc` to close the large picture.

Scroll on the picture to zoom, and drag with the left mouse button to move.

![A style in the large picture with its controls](https://media.volmitsoftware.com/iris-assets/studio/generators/atlas-style.webp)

### Buttons

| Name on screen | What it does |
|---|---|
| **Previous noise**, **Next noise** | Opens the neighbor on the wall. Only pictures that match your search and family count |
| **New terrain shape** | For a style. See [Use what you found](#use-what-you-found) |
| **Edit in Pack** | For a terrain shape or a noise design. Opens it under **Pack**, where you change it. `E` does the same |
| **Pop out** and the name | For a terrain shape or a noise design. Shows the large picture in a window of its own |
| **Close** | Closes the large picture. `Esc` does the same |
| **2D**, **3D** | Shows this picture flat or as a relief. The wall stays as it is |
| **Fit range** | Stretches the colors from the smallest to the largest value in view |
| **Measure area** | Drag over a part of the flat picture. The values below then count that part only. The right mouse button clears it |
| **Reset view** | Goes back to the middle of the world and to 512 blocks |
| **Save noise image** | Downloads the picture |
| **Copy name** | Copies the name, so you can paste it into a setting or a message |
| **New noise design** | For a style. See [Use what you found](#use-what-you-found) |
| **Sample with Iris** | For a noise design that needs a running world, with a [connected desktop app](/iris/studio/73-desktop-app). Iris calculates the picture |

### Settings

These settings belong to the picture. The first three exist for styles only, because a terrain shape brings its own values.

| Name on screen | What it does | Start with | What changes |
|---|---|---|---|
| **Zoom** | The size of the pattern | 1, at least 0.00001 | 2 makes every shape twice as wide |
| **Octaves** | Adds smaller copies of the pattern on top | 1, from 1 to 16 | More [octaves](/iris/studio/58-noise#octaves) make the ground rougher and pull the values toward the middle |
| **Exponent** | Bends the values | 1, from 0.01562 to 64 | Above 1 more low ground, below 1 more high ground |
| **Seed** | Another arrangement of the same pattern | 0 for a style, 1337 for your own | For a style it is the seed of the layer. For a terrain shape or a noise design it is the seed of the world |
| **Span** | The width of the picture in blocks | 512, from 4 to 65536 | Large values show more land, small values show single steps |
| **X**, **Z** | The block in the middle of the picture | 0, 0 | Moves the picture |
| **3D height** | How tall the relief is drawn | 1, from 0.01 to 1.08 | Only the drawing. It is there while **3D** is on |

### Values

The chart below the picture counts how often each value appears: bars on the left are low land, bars on the right are high land. Beside the word **Iris** you read the smallest and the largest value, the **Mean**, and how many values are *clipped* or *invalid*. [Read the picture](/iris/studio/58-noise#read-the-picture) explains them.

The pictures are exact, in the browser too: Studio draws them with the same noise code as Iris. While it says **Refining…**, a coarse picture stands in for the fine one.

## Use what you found

<div class="studio-demo">
<p><strong>Turn a style into a terrain shape</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/atlas-new-editor.webm" aria-label="Opening a style, setting its zoom to 2 and creating a terrain shape that opens in Pack" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open a style and set **Zoom**, **Octaves**, **Exponent** and **Seed** until you like the picture.
2. Click **New terrain shape**. Studio goes to **Pack** and asks for a name.
3. Type a name, or keep the name of the style, and click **Create**. The terrain shape opens on the tab **Design** with your settings.
4. Add more layers there, and click **Use in biome** to [turn the noise into land](/iris/studio/58-noise#put-it-into-the-world).

**New noise design** makes a [noise design](/iris/studio/69-noise-designer) from the style instead, in the same way. Pick it when you want to calculate with several patterns. It takes over **Zoom**, **Octaves** and **Exponent**. The seed starts at 1, and you can change it there.

To change something that is already in your pack, open its picture and click **Edit in Pack**.
