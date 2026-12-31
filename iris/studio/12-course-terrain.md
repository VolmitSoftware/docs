---
title: "Course 2: Terrain"
description: "Turn flat grass into hills, valleys and water with one terrain shape and two heights"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, course, terrain, noise, generator"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Pine Coast is a flat field so far. In this lesson you give the ground a shape: wide hills, low valleys and water in the lowest places. You change two things, the terrain shape and the biome, and you see the land follow every number.

![Green hills with bays and lakes between them](https://media.volmitsoftware.com/iris-assets/studio/course/terrain-done.webp)

## The words you need

- **Noise**: a picture of light and dark spots that looks like clouds. Iris reads light as high ground and dark as low ground.
- **Terrain shape**, or generator: the file that makes this picture. It gives every place in the world a number, usually from 0 (dark) to 1 (light).
- **Style**: the kind of pattern, for example soft clouds or sharp cells.
- **Offset**: a height counted from the sea. An offset of 10 is 10 blocks above the water, and -10 is 10 blocks below it.

The terrain shape does not know how high your hills are. It only says "low here, high there". The biome turns 0 into its lowest height and 1 into its highest one. So one terrain shape can make a gentle meadow in one biome and a mountain in another.

## Choose a pattern

<div class="studio-demo">
<p><strong>From a flat field to a cloud pattern</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/noise-editor.webm" aria-label="Opening the terrain shape Flat, choosing the style SIMPLEX and setting the style zoom to 3" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Terrain shapes** in the tree on the left and then **Flat**. It opens on the tab **Design**. The picture is one plain color, because the style is `FLAT`: the same value everywhere.
2. The name **FLAT** stands twice on the right. The upper one, in the blue row, is only the layer. Click the lower one, with the larger picture and a small arrow. The list of styles opens.
3. Type `SIMPLEX` and click the entry **SIMPLEX**. Soft spots appear.
4. Type `3` in **Style zoom** and press Enter. Studio takes a number when you press Enter or click somewhere else. The spots get three times as wide.

![The terrain shape with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/noise-view.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | The picture | The noise from above, 512 blocks wide | | Light is high, dark is low |
| 2 | The style | The kind of pattern | `FLAT` | `SIMPLEX` makes round, even hills. The [Noise atlas](/iris/studio/68-noise-atlas) shows all others side by side |
| 3 | **Style zoom** | How wide the pattern is | `1` | `2` doubles the width of every hill. Below `1` the hills crowd together |
| 4 | **Output** | Opens the second page of the controls | | |

The same land with three zooms:

| **Style zoom** `1` | `3` | `8` |
|---|---|---|
| ![Many small steep hills](https://media.volmitsoftware.com/iris-assets/studio/course/zoom-1.webp) | ![Wide hills with bays](https://media.volmitsoftware.com/iris-assets/studio/course/zoom-3.webp) | ![Long soft slopes around one lake](https://media.volmitsoftware.com/iris-assets/studio/course/zoom-8.webp) |

The height is the same in all three pictures. A small zoom has to climb it in a few steps, which makes the hills steep. With a large zoom you walk for minutes before you notice that you are going up. `3` gives hills that you can see over from the top and still have to walk around.

## Shape the hills

<div class="studio-demo">
<p><strong>Flat valleys, high peaks</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/output-editor.webm" aria-label="Opening Output, setting the exponent to 2, choosing an interpolation, setting its horizontal scale to 24 and renaming the terrain shape to Hills in the tree" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Output**.
2. Type `2` in **Exponent** and press Enter. Much of the picture gets darker, and only the lightest spots stay light.
3. Click the choice behind **Interpolation**, type `ROUND` and click it.
4. Type `24` in **Horizontal scale** and press Enter.
5. Click the three dots in the line **Flat** in the tree and then **Rename**. Type `Hills` in **Name** and click **Rename**. It makes hills now, so its name should say so. The biome that uses it learns the new name by itself.

| Name | What it does | Starts with | Another value |
|---|---|---|---|
| **Exponent** | Bends the values. Above 1 the low ground spreads out and the peaks stand alone | `1` | `1` has as much high ground as low ground. `3` leaves a few lonely peaks. Below `1` you get high plains with narrow valleys |
| **Interpolation** | How Iris smooths the ground where two biomes meet | `NONE` | With `NONE` a meadow next to a mountain ends at a wall. `ROUND` gives soft slopes that look the same from every side. [Terrain shapes](/iris/studio/58-noise) explains the other kinds |
| **Horizontal scale** | How many blocks wide this smoothing is | `1` | `4` gives steep steps between biomes. `24` gives soft slopes. The larger the number, the softer the hills themselves get too |

You see the effect of **Exponent** at once:

| **Exponent** `1` | `2` | `4` |
|---|---|---|
| ![Hills everywhere and no water](https://media.volmitsoftware.com/iris-assets/studio/course/exponent-1.webp) | ![Hills with lower ground between them](https://media.volmitsoftware.com/iris-assets/studio/course/exponent-2.webp) | ![A wide sea with a few hills above it](https://media.volmitsoftware.com/iris-assets/studio/course/exponent-4.webp) |

**Interpolation** changes nothing yet, because there is only one biome. You set it here because the next lesson puts a mountain beside a meadow.

## Set the height

<div class="studio-demo">
<p><strong>Give the pattern a height</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/heights-editor.webm" aria-label="Opening the biome Starter Plains and typing -14 and 70 as its terrain offsets while the land changes" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** in the tree and then **Starter Plains**. The tab **Design** of a biome has three tabs of its own. **Geography** is in front, and it is the one you need. The picture shows the land of this biome.
2. Look at **Terrain offsets** on the right. The biome uses the terrain shape **Hills**, and **Min** and **Max** are both `96`. That is why the field was flat and so high: the same number in both gives flat land with every pattern.
3. Type `-14` in **Min** and press Enter. The dark places of the noise sink below the sea and fill with water.
4. Type `70` in **Max** and press Enter. The picture follows both numbers.

![Terrain offsets of the starter biome with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/offsets.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | **Terrain shape** | Which terrain shape this biome uses | **Hills**, the only one | A biome can use several. Iris adds their heights |
| 2 | **Min** | The height of the darkest places, in blocks above the sea | `96` | Below 0 is under water. `-14` gives shallow bays. `-40` gives deep ones and more water |
| 3 | **Max** | The height of the lightest places | `96` | Higher gives higher and steeper hills, because their width stays the same. Below 0 all of the land is under water |

The line below the numbers reads **Y 49 to 133 at sea level 63**. This ground can lie anywhere between these two heights. The noise seldom reaches 0 or 1. That is why **Height** reads about Y 51 to Y 111 for this land in the next step.

| **Min** `3`, **Max** `20` | **Min** `-14`, **Max** `70` | **Min** `-40`, **Max** `70` |
|---|---|---|
| ![Low green land without water](https://media.volmitsoftware.com/iris-assets/studio/course/range-low.webp) | ![Hills with bays](https://media.volmitsoftware.com/iris-assets/studio/course/range-mid.webp) | ![Small hills in a wide sea](https://media.volmitsoftware.com/iris-assets/studio/course/range-deep.webp) |

## Look at the result

<div class="studio-demo">
<p><strong>The height map and the land</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/relief-editor.webm" aria-label="Opening the Height map, then the 3D world, turning the land and coming closer" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Map** in the tree and choose the layer **Height** above it. The key `3` does both at once. Blue is under water, green is low and brown is higher. The numbers at the top right count how much of the land lies at which height. Point at the map to read the height of one place in the line below it.
2. Click **3D world** in the tree, or press `5`. Hold the right mouse button and drag to turn the land.
3. Click the arrows beside **Seed** to see the land next door. The pattern goes on forever and never repeats itself. Leave **Seed** at `1337`, the number behind the pictures here. Another seed gives other hills.

Now play with it. Change **Style zoom**, **Exponent**, **Min** and **Max**, and look at **3D world** after each change. `5` opens the 3D world, and the tabs **Hills** and **Starter Plains** above the page lead back. Nothing can break. Go back to the values of this lesson at the end, so that your land fits the pictures of the next one.

| What you want | What to change |
|---|---|
| A flat country | **Max** close to **Min**, for example `2` and `8` |
| More water | A lower **Min** |
| No water | **Min** above 0 |
| Wide and calm hills | A higher **Style zoom**, or a lower **Max** |
| Single mountains in low land | A higher **Exponent** and a higher **Max** |

## Check your work

- **3D world** shows green hills with water between them.
- **Terrain shapes** in the tree lists **Hills**, and no **Flat**.
- There is no **Project issues** sign at the top right.

Save a ZIP and rename it to `pine-coast-2.zip`.

## Next

One biome cannot be a forest, a meadow and a mountain. Give each its own in [biomes](/iris/studio/13-course-biomes).
