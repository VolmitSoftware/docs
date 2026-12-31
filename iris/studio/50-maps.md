---
title: "Iris Studio: Maps"
description: "Read the map of Iris Studio, switch its layers, measure land and get from a place to the settings that made it"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris, iris-studio, maps, biomes, regions, height, rivers, objects"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The map shows your dimension from straight above, thousands of blocks at a time. Use it to check where land and sea lie, how large the biomes are and where the rivers run, before you look at single hills in the [3D world](/iris/studio/51-world-3d).

Open it with **Map**, the first row of the tree, or press `M`. The tabs above it are its layers. All of them show the same place, each in a different way.

| Layer | Key | What it shows | Open it to answer |
|---|---|---|---|
| **Biomes** | `1` | The [biome](/iris/studio/01-concepts#biome) at each spot, in the color of the biome, with the water on top | What does a player walk through here? Are my forests too big? |
| **Regions** | `2` | The [region](/iris/studio/01-concepts#region) each spot belongs to | Which list of biomes is in charge here? |
| **Height** | `3` | How high the ground is, from dark blue deep water over green lowland to brown hills and white peaks | Where are the mountains? How deep is the sea? |
| **Rivers** | `4` | The water: streams, rivers, falls, ponds, lakes, and water in caves | Why is there no river here? What feeds this lake? |
| **Land** | `6` | The land biome each spot would get, also where the sea is | Would my desert be here if the sea were gone? |
| **Sea** | `7` | The sea biome each spot would get, also where the land is | Which ocean is this coast going to touch? |
| **Caves** | `8` | The cave biome under each spot | Which caves are below this forest? |

Three more layers follow after a line: **Object load**, **Decorator load** and **Layer load**. They show how much your pack asks Iris to place where, and have [their own page](/iris/studio/67-load-views). In a narrow window the tabs are behind one button with the name of the open layer.

The keys work while you are not typing in a field. Press `/` or click **Shortcuts** at the bottom right for the list of all keys.

## One place in six layers

<div class="studio-demo">
<p><strong>Switch between the layers</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-layers-editor.webm" aria-label="Going through the layers Regions, Height, Land, Sea and Caves at the same position" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** above the map. You see what a player sees from above.
2. Click **Regions**. The patches are larger. Each region has its own lists of land, sea, shore and cave biomes, and the biomes on the first layer come from those lists.
3. Click **Height**. Compare the brown areas with the biomes to see which ones make mountains.
4. Click **Land**, then **Sea**. Neither knows about the coast. The dimension first decides whether a spot is land or sea, and then takes the biome from one of these two layers. The patches of [child biomes](/iris/studio/52-geography#a-biome) do not show in these two layers, only in **Biomes**.
5. Click **Caves** for the biomes that paint the caves.

| **Biomes** | **Regions** |
|---|---|
| ![Biomes with coasts, rivers and ponds](https://media.volmitsoftware.com/iris-assets/studio/world/layer-biomes.webp) | ![The same place in the layer Regions](https://media.volmitsoftware.com/iris-assets/studio/world/layer-regions.webp) |

| **Height** | **Land** |
|---|---|
| ![The same place in the layer Height](https://media.volmitsoftware.com/iris-assets/studio/world/layer-height.webp) | ![The same place in the layer Land](https://media.volmitsoftware.com/iris-assets/studio/world/layer-land-biomes.webp) |

| **Sea** | **Caves** |
|---|---|
| ![The same place in the layer Sea](https://media.volmitsoftware.com/iris-assets/studio/world/layer-sea-biomes.webp) | ![The same place in the layer Caves](https://media.volmitsoftware.com/iris-assets/studio/world/layer-cave-land.webp) |

## The parts of a map

![The map with nine numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/map-screen.webp)

| | Name | What it does |
|---|---|---|
| 1 | Layers | The tabs from **Biomes** to **Layer load** |
| 2 | The name of the thing you clicked | Opens its page, ready to be changed. It is there after a click on the map or in the legend. [More below](#from-the-map-to-the-settings) |
| 3 | **Grid**, **Shading**, **Borders**, **Water** | Switch lines, shading and water. [More below](#the-toolbar) |
| 4 | **Estimate  ·  sketched rivers** | Says what the map is missing. An exact map has nothing here. [More below](#sketch-or-exact) |
| 5 | Bar at the bottom left | Zooms, jumps to coordinates, and shows the legend or the [objects of the area](#objects-of-the-area) on the right. [More below](#the-toolbar) |
| 6 | Readout | The name, X and Z of the spot under the pointer. On the layer **Height** also Y, the height of the ground |
| 7 | Map center | X and Z of the middle of the map |
| 8 | The place you clicked | What is there, and what belongs to it. [More below](#from-the-map-to-the-settings) |
| 9 | Legend | Every biome or region on the visible map and its share of the area |

## Move, zoom and jump

<div class="studio-demo">
<p><strong>Move around on a map</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-move-editor.webm" aria-label="Reading a position, zooming, dragging the map with the middle mouse button and jumping to coordinates" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Rest the pointer on the map. The line at the bottom names the biome and its coordinates.
2. Scroll down to see more land. Scroll up to come closer. **Zoom in** and **Zoom out** halve and double the scale.
3. Hold the middle mouse button and drag to move the map, or press the arrow keys, with `Shift` for larger steps. The left button is for [measuring](#measure-an-area).
4. Click **Position**, type `1100` in **Block X**, `200` in **Block Z** and `4` in **Blocks per pixel**, and click **Go to position**.

**Blocks per pixel** is the scale. The larger the number, the more land you see:

| Scale | The map shows, from side to side | Good for |
|---|---|---|
| `0.25` | About 80 blocks, the closest view | One hill or one pond |
| `1` | About 330 blocks. A map opens with this | One biome and its neighbors |
| `4` | About 1,300 blocks | Regions and their biomes |
| `16` | About 5,300 blocks | Continents and seas |
| `64` | About 21,000 blocks, the widest view | The share of each biome |

**Rivers** goes from `0.25` to `16` and shows 512 blocks at `1`.

### Position

![The panel Map position with its numbered fields](https://media.volmitsoftware.com/iris-assets/studio/world/map-position.webp)

| | Name | What it does | Start with |
|---|---|---|---|
| 1 | **World seed** | The number the world grows from. The same seed always gives the same world | `1337` |
| 2 | **Block X** | East and west. Larger numbers are further east. From -30,000,000 to 30,000,000 | The place that the project wizard showed |
| 3 | **Block Z** | North and south. Larger numbers are further south. Same limits | As above |
| 4 | **Blocks per pixel** | The scale, from `0.25` (close) to `64` (far) | `1` |
| 5 | **Go to position** | Draws the map at these values. If you close the panel without it, the map stays where it is | |

### Try another seed

Your settings are rules. The seed decides where these rules put things. A coast that looks good with one seed can be a wide ocean with another, so look at three or four seeds before you change a setting.

<div class="studio-demo">
<p><strong>The same dimension with other seeds</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-seed-editor.webm" aria-label="Changing the world seed in Position twice and seeing two other worlds from the same settings" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Position**.
2. Type `2024` in **World seed** and click **Go to position**.
3. Do it again with `77`.

| **World seed** `1337` | **World seed** `2024` |
|---|---|
| ![Biomes with seed 1337](https://media.volmitsoftware.com/iris-assets/studio/world/map-all.webp) | ![Biomes at the same coordinates with seed 2024](https://media.volmitsoftware.com/iris-assets/studio/world/map-seed-2024.webp) |

The seed belongs to your preview. It is not saved in the pack. A server uses the seed of its own world. Type that seed here to see the land of your server.

## The toolbar

![The four switches above a map](https://media.volmitsoftware.com/iris-assets/studio/world/map-toolbar.webp)

| | Name | Key | What it does |
|---|---|---|---|
| 1 | **Grid** | `G` | Lines at fixed coordinates. The lines are 512 blocks apart, 16 blocks when you are very close and 2,048 when you are far out |
| 2 | **Shading** | `S` | Light from the northwest, so that slopes stand out. Flat ground keeps its color |
| 3 | **Borders** | `B` | Dark lines where one region ends and the next begins |
| 4 | **Water** | `W` | Paints seas, rivers and ponds over the biome colors. Only on the layer **Biomes** |

![The bar at the bottom left of a map with its numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/world/map-tools.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Zoom in** | Halves the [scale](#move-zoom-and-jump) |
| 2 | **Zoom out** | Doubles it |
| 3 | **Reset zoom** | Goes to X 0, Z 0 at scale `4`. On the layer **Rivers** it centers the square you are in |
| 4 | **Position** | Jumps to [coordinates or to another seed](#position) |
| 5 | **Legend** | Shows or hides the [legend](#the-legend) |
| 6 | **Objects in view** | Lists the [objects of the area](#objects-of-the-area) |
| 7 | **Refresh** | Draws the map again, like the key `R`. Changes to your files redraw it by themselves, so you need this only when a drawing was stopped |
| 8 | **Download** | Saves the map as a PNG picture |

The number behind the buttons is the scale. The desktop app has one more button here, [**Exact map**](#get-exact-maps).

The switches above the map change the picture only. They do not touch your pack.

| All on | **Shading** off |
|---|---|
| ![The map with everything on](https://media.volmitsoftware.com/iris-assets/studio/world/map-all.webp) | ![The map without shading, all colors flat](https://media.volmitsoftware.com/iris-assets/studio/world/map-no-shading.webp) |

| **Borders** off | **Water** off |
|---|---|
| ![The map without region borders](https://media.volmitsoftware.com/iris-assets/studio/world/map-no-borders.webp) | ![The map without water, sea biomes show in their own colors](https://media.volmitsoftware.com/iris-assets/studio/world/map-no-water.webp) |

With **Water** off you see the color of the sea biomes, which is how you check that the ocean has the right one.

## From the map to the settings

This is the shortest way from "I do not like this hill" to the setting that made it.

<div class="studio-demo">
<p><strong>Click a place and change what is there</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-place-editor.webm" aria-label="Clicking a hill on the map, reading the panel of that place, opening its biome and coming back to the map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the hill. A small frame marks the place, and a panel on the right shows its coordinates.
2. Read the list in the panel. It names the dimension, the region and the biome of this place, the cave biome below it, and the trees, objects and buildings that they place there.
3. Click the row that you want to change. It opens on **Design**, with its picture beside it.
4. Change something, then press `M`. The map shows the same place again.

The button at the top right does the same with one click. It has the name of what the layer shows at this place: the biome on **Biomes**, the region on **Regions**, the cave biome on **Caves**. On **Rivers** it is called **Edit water** and opens [the water](/iris/studio/60-hydrology) of the dimension, with its map at this place.

**View in 3D** at the top of the panel shows the square of land around the place in the [3D world](/iris/studio/51-world-3d). **Clear place** beside it closes the panel, and so does `Escape`.

## The legend

The legend names every biome on the visible map with its share of the area. Zoom out first: a map that covers 5,000 blocks tells you more about the shares than one that covers 500.

<div class="studio-demo">
<p><strong>Find a biome on the map</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-highlight-editor.webm" aria-label="Highlighting one biome on the map, opening it, coming back and clearing the highlight" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Golden Poplar Grove** in the list. All other biomes fade.
2. Click the button at the top right, which now says **Golden Poplar Grove**. The page of this biome opens.
3. Press `M` to come back. Click the name in the list again, or press `Escape`, to bring the colors back.

![One biome highlighted on the map](https://media.volmitsoftware.com/iris-assets/studio/world/map-highlight.webp)

How a region takes its place on the map, and how rarity and weight share out the area, is on [Geography](/iris/studio/52-geography#regions-and-their-shares).

### Look at one region alone

On the layer **Regions**, click **Whole dimension** above the list and choose a region. The map then shows the biomes as if the whole world were made of that region. Use it to judge the size and mix of its biomes without searching for a place where the region is large enough.

| All regions | Only **Golden orchards** |
|---|---|
| ![The layer Regions](https://media.volmitsoftware.com/iris-assets/studio/world/map-region-all.webp) | ![The biomes of the region Golden orchards on the whole map](https://media.volmitsoftware.com/iris-assets/studio/world/map-region-one.webp) |

To go back, click the button again, which now has the name of the region, and choose **Whole dimension**. Opening another layer also ends it.

## Objects of the area

Click the tree at the bottom left of the map to see what can stand on the land you are looking at. The list names every object that the biomes on the map place, together with those of their regions and of the caves below. Use it when you see a tree that does not belong there and want to know who puts it there.

<div class="studio-demo">
<p><strong>Find an object and its placement</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-objects-editor.webm" aria-label="Opening the list of objects beside the map, sorting it by chance, searching it for fallen trees and opening the placement of one" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Objects in view**. The list takes the place of the legend.
2. Click **Chance** above the list. The most frequent objects come first. Click it again to turn the order around.
3. Type `fallen` in **Search objects**. Only rows with that word in the name of the object, or in the name of the biome or region that places it, remain.
4. Click a row to open the [object](/iris/studio/54-objects).
5. Click the sliders at the end of a row to open the placement in its biome or region, where you change it.

The list follows the map. It is read again when you move or zoom the map, take another seed or change the pack, and counts only the frame while you [measure an area](#measure-an-area). An object that several biomes place has a row for each of them.

| Column | What it says |
|---|---|
| **Object** | The name and picture of the object. A procedural object that one placement reduces to a single variant has the number of that variant behind its name |
| **Placed by** | The second line of a row: the biome or region, and which of its placements it is |
| **Size** | Width, height and depth in blocks. `≈` marks a procedural object with several variants, and gives the size of the first. **Missing** means that the pack has no such file |
| **Chance** | How likely the placement is in a chunk |
| **Density** | How many of the object Iris tries to place in a chunk that passes the chance |
| **Share** | How much of the area the biome or region covers |

**Save list** saves the rows you see, in their order, as a CSV file that opens in any spreadsheet. The file also has the path of each object and the number of its variants. Procedural objects have no size before Studio has grown them, so this takes a moment for a long list. **Cancel** stops it.

In a narrow window the list opens over the map. A narrow list leaves out **Share**, and has the size in the second line instead of the placement. Beside the map you can drag its left edge to make it wider.

The structures of a biome are not in the list, and neither are the objects that a dimension puts at fixed coordinates. The [place you clicked](#from-the-map-to-the-settings) names the structures.

## Measure an area

<div class="studio-demo">
<p><strong>Measure a piece of the map</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-measure-editor.webm" aria-label="Dragging a frame on the layers Biomes and Height and reading the numbers" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Hold the left mouse button and drag a frame over the map.
2. Read the panel. It shows the size of the frame in blocks and counts only what lies inside: **13 in view** at the top of the list turns into **6 in selection**, and the shares change.
3. Click **Height** and drag a frame there. The panel lists the lowest and highest ground, the mean, and how much of the land lies in each band of heights.
4. Right-click the map, or click **Clear selection**, to remove the frame.

![A frame on the layer Height with the measured heights on the right](https://media.volmitsoftware.com/iris-assets/studio/world/map-measure.webp)

A useful check: the highest number in **Height** should stay well below the top of your world, so that trees and buildings have room. The top of the world is set in [Build limits](/iris/studio/52-geography#build-limits).

## Rivers

The layer **Rivers** is different from the others. At one block per pixel it shows a square of 512 by 512 blocks, the same square that the [3D world](/iris/studio/51-world-3d) builds. Zoom out to see more of the land. The land is dark so that the water stands out.

![The layer Rivers with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/map-rivers.webp)

| | Name | What it does |
|---|---|---|
| 1 | Map | The planned water of this square. The large, darker blue area is the sea |
| 2 | **Water features** | The kinds of water with their colors and shares. Click one to fade everything else |
| 3 | **Surface materials** | The blocks the water is made of, such as water or lava. The palette button beside it paints the map in the colors of those blocks |
| 4 | **Edit water** | Opens [the water settings](/iris/studio/60-hydrology) of the dimension |

**Refresh** below the map plans the water again.

<div class="studio-demo">
<p><strong>From the water map to the land</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-rivers-editor.webm" aria-label="Highlighting the ponds on the layer Rivers, clicking one and opening the same square in the 3D world" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Rivers**, then **Position**. Type `256` in **Block X** and `1280` in **Block Z** and click **Go to position**.
2. Click **Pond** in the list. Only the ponds stay bright. Click it again to clear.
3. Click a pond on the map, then **View in 3D** at the top of the panel. The same square opens as blocks. **Rivers in this region** in the 3D world takes you back.

A dimension without water settings has an empty layer **Rivers**. [Water](/iris/studio/60-hydrology) shows how to switch it on.

## Sketch or exact

The browser draws the map with the same noise code as Iris. With the same seed, regions, biomes, coasts and heights lie where the finished world has them. You can note coordinates on the map and go there in the game.

Three things need Iris itself, and the map in the browser leaves them out or sketches them:

- **Rivers, ponds and lakes.** They have the amount, width and kind that you set, run through the valleys and join each other, but the finished world has other courses. Do not take the place for a bridge from them.
- **Terrain in three dimensions**, such as overhangs that a biome asks for with [`terrain3D`](/iris/47-volumetric-terrain). The map shows the ground without them. The [3D world](/iris/studio/51-world-3d) has them.
- **The terrain transform** of a dimension, with which [another program](/iris/11-dimensions#external-terrain-transforms) changes the land once more.

### What the map is missing

The label at the top left of the map tells you what is missing. Without a label, everything on this layer is what the game generates.

| Label | What it means |
|---|---|
| **Estimate  ·  sketched rivers** | The land is exact. The water, and the valleys it cuts, are a sketch |
| **Estimate  ·  no 3D terrain**, **no terrain transform** | On the layer **Height**: the pack uses one of the two and the browser leaves it out |
| **Estimate  ·  no bend at borders** | The map is zoomed out and shows [land from another dimension](/iris/studio/52-geography#land-from-another-dimension). Where it meets other ground, the map leaves out the slope between the two. Zoom in to see it |
| **Refining…** | You see a quick map, and the exact one is on its way |
| **Planning water…** | Iris is still working out where the water runs |
| **Partial coverage** | The layer **Rivers** was stopped before it was finished |
| **Some rivers are missing** | An exact map shows so much land that Iris leaves out rivers it has not planned yet. Zoom in, or open **Rivers** for this place first |

When the desktop app draws **Biomes** or **Regions** with its own Iris, the panel on the right has a second part with three buttons. The first shows the finished map, **Noise** the pattern that chooses, and **Both** puts one over the other. The charts below them compare the share that each entry should have (**Weight**) with the share it has in view (**In view**).

The layer **Biomes** leaves out water that would be too small to see:

| Water | Shows up to |
|---|---|
| Rivers, ponds, lakes and mouths | `16` blocks per pixel |
| Sea inlets, deltas and grottos | `4` blocks per pixel |
| Cascades and waterfalls | `2` blocks per pixel |

### Get exact maps

The [desktop app](/iris/studio/73-desktop-app) has Iris built in and needs no server. **Rivers** is exact there from the start. For the other layers, click **Exact map** at the bottom left of the map.

A browser can borrow the Iris of a desktop app that runs on the same computer:

1. Save your project as a ZIP in the browser and open that ZIP in the desktop app. Both sides need the same files.
2. In the desktop app, open **Connection** in the group **Iris** of the tree and click **Share preview**. A code appears. It works once, for ten minutes.
3. In the browser, open **Connection**, too. Paste the code into **Preview code** and click **Connect preview**.

The rivers on the map are now the ones of the finished world, and the label disappears. Editing the project on either side ends the link, because the two no longer hold the same files. **End preview link** on the page **Connection** ends it by hand.
