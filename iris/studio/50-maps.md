---
title: "Iris Studio: Maps"
description: "Read the map views of Iris Studio, move around in them, measure land and get from a place to the file that made it"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, maps, biomes, regions, height, rivers"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The maps show your dimension from straight above, thousands of blocks at a time. Use them to check where land and sea lie, how large the biomes are and where the rivers run, before you look at single hills in [3D world](/iris/studio/51-world-3d).

Seven views are maps. They share one position, so you can switch between them and look at the same place in a different way.

| View | Key | What it shows | Open it to answer |
|---|---|---|---|
| **Biomes** | `1` | The [biome](/iris/studio/01-concepts#biome) at each spot, in the color of the biome, with the water on top | What does a player walk through here? Are my forests too big? |
| **Regions** | `2` | The [region](/iris/studio/01-concepts#region) each spot belongs to | Which list of biomes is in charge here? |
| **Height** | `3` | How high the ground is, from dark blue deep water over green lowland to brown hills and white peaks | Where are the mountains? How deep is the sea? |
| **Rivers** | `4` | The water of one square of 512 by 512 blocks: streams, rivers, falls, ponds, lakes, and water in caves | Why is there no river here? What feeds this lake? |
| **Land biomes** | `6` | The land biome each spot would get, also where the sea is | Would my desert be here if the sea were gone? |
| **Sea biomes** | `7` | The sea biome each spot would get, also where the land is | Which ocean is this coast going to touch? |
| **Cave land** | `8` | The cave biome under each spot | Which caves are below this forest? |

The keys work while you are not typing in a field or working in the settings of a file. Press `/` or click **Shortcuts** at the bottom right for the list of all keys.

## One place in six maps

<div class="studio-demo">
<p><strong>Switch between the maps</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-layers-editor.webm" aria-label="Going through Regions, Height, Land biomes, Sea biomes and Cave land at the same position" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Biomes**. You see what a player sees from above.
2. Open **Regions**. The patches are larger. Each region has its own lists of land, sea, shore and cave biomes, and the biomes on the first map come from those lists.
3. Open **Height**. Compare the brown areas with the biomes to see which ones make mountains.
4. Open **Land biomes**, then **Sea biomes**. Neither knows about the coast. The dimension first decides whether a spot is land or sea, and then takes the biome from one of these two maps. The patches of [child biomes](/iris/studio/52-geography#a-biome) do not show in these two maps, only in **Biomes**.
5. Open **Cave land** for the biomes that paint the caves.

| **Biomes** | **Regions** |
|---|---|
| ![Biomes with coasts, rivers and ponds](https://media.volmitsoftware.com/iris-assets/studio/world/layer-biomes.webp) | ![The same place in the Regions map](https://media.volmitsoftware.com/iris-assets/studio/world/layer-regions.webp) |

| **Height** | **Land biomes** |
|---|---|
| ![The same place in the Height map](https://media.volmitsoftware.com/iris-assets/studio/world/layer-height.webp) | ![The same place in the Land biomes map](https://media.volmitsoftware.com/iris-assets/studio/world/layer-land-biomes.webp) |

| **Sea biomes** | **Cave land** |
|---|---|
| ![The same place in the Sea biomes map](https://media.volmitsoftware.com/iris-assets/studio/world/layer-sea-biomes.webp) | ![The same place in the Cave land map](https://media.volmitsoftware.com/iris-assets/studio/world/layer-cave-land.webp) |

## The parts of a map

![The Biomes map with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/map-screen.webp)

| | Name | What it does |
|---|---|---|
| 1 | Toolbar | Refreshes the map and switches lines, shading and water. [More below](#the-toolbar) |
| 2 | **Local sketch** | Says who calculated the map. [More below](#sketch-or-exact) |
| 3 | **Zoom in**, **Zoom out**, **Position**, **Legend** | Zooms, jumps to coordinates and shows or hides the panel on the right. The number is the [scale](#move-zoom-and-jump) |
| 4 | Readout | The name, X and Z of the spot under the pointer. **Height** adds Y, the height of the ground |
| 5 | Map center | X and Z of the middle of the map |
| 6 | **Edit assignments** | Opens the lists that decide what grows where. [More below](#the-panel-on-the-right) |
| 7 | List of what is in view | Every biome or region on the visible map and its share of the area |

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

![The Map position dialog with eight numbered fields](https://media.volmitsoftware.com/iris-assets/studio/world/map-position.webp)

| | Name | What it does | Start with |
|---|---|---|---|
| 1 | **World seed** | The number the world grows from. The same seed always gives the same world | `1337` |
| 2 | **Block X** | East and west. Larger numbers are further east. From -30,000,000 to 30,000,000 | The place that the project wizard showed |
| 3 | **Block Z** | North and south. Larger numbers are further south. Same limits | As above |
| 4 | **Blocks per pixel** | The scale, from `0.25` (close) to `64` (far) | `1` |
| 5 | **Grid**, **Shading**, **Borders**, **Water** | The same switches as in the toolbar | On |
| 6 | **Go to position** | Draws the map at these values. **Reset zoom** beside it goes to X 0, Z 0 at scale `4` | |
| 7 | **Save map** | Saves the map as a PNG picture | |
| 8 | **Pair desktop preview** | Lets the browser use the Iris of a desktop app on the same computer. [More below](#sketch-or-exact) | |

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

![The toolbar above a map with seven numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/world/map-toolbar.webp)

| | Name | Key | What it does |
|---|---|---|---|
| 1 | **Refresh** | `R` | Draws the map again. Changes to your files redraw it by themselves, so you need this only when a drawing was stopped |
| 2 | **Reset zoom** | | Goes to X 0, Z 0 at scale `4`. In **Rivers** it centers the square you are in |
| 3 | **Grid** | `G` | Lines at fixed coordinates. The lines are 512 blocks apart, 16 blocks when you are very close and 2,048 when you are far out |
| 4 | **Shading** | `S` | Light from the northwest, so that slopes stand out. Flat ground keeps its color |
| 5 | **Borders** | `B` | Dark lines where one region ends and the next begins |
| 6 | **Water** | `W` | Paints seas, rivers and ponds over the biome colors. Only in **Biomes** |
| 7 | **Overview** | | Leaves the map for the summary of the project |

The switches change the picture only. They do not touch your files.

| All on | **Shading** off |
|---|---|
| ![The map with everything on](https://media.volmitsoftware.com/iris-assets/studio/world/map-all.webp) | ![The map without shading, all colors flat](https://media.volmitsoftware.com/iris-assets/studio/world/map-no-shading.webp) |

| **Borders** off | **Water** off |
|---|---|
| ![The map without region borders](https://media.volmitsoftware.com/iris-assets/studio/world/map-no-borders.webp) | ![The map without water, sea biomes show in their own colors](https://media.volmitsoftware.com/iris-assets/studio/world/map-no-water.webp) |

With **Water** off you see the color of the sea biomes, which is how you check that the ocean has the right one.

## The panel on the right

### What is in view

The lower list names every biome on the visible map with its share of the area. Zoom out first: a map that covers 5,000 blocks tells you more about the shares than one that covers 500.

<div class="studio-demo">
<p><strong>Find a biome and open its file</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-highlight-editor.webm" aria-label="Highlighting one biome on the map, clearing the highlight and opening the file of a biome" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Golden Poplar Grove** in the list. All other biomes fade.
2. Click **Clear highlight**, or press `Escape`, to bring the colors back. Clicking the name again does the same.
3. Click the pencil beside a name. Its file opens in the editor, with all settings and a preview.
4. Go back to **Biomes** and click a spot on the map itself. The file of that biome opens.

![One biome highlighted on the map](https://media.volmitsoftware.com/iris-assets/studio/world/map-highlight.webp)

This is the shortest way from "I do not like this hill" to the setting that made it: click the hill, and [change its settings](/iris/studio/41-edit-settings).

### Edit assignments

**Biomes** and **Regions** have a second list above the first. It opens the lists that put biomes and regions on the map.

| Name | What it opens |
|---|---|
| **Dimension regions** | The list of regions in the dimension file |
| The names below it | One region each, with its lists of land, sea, shore and cave biomes |

How a region takes its place on the map, and how rarity and weight share out the area, is on [Geography](/iris/studio/52-geography#regions-and-their-shares).

### Look at one region alone

In **Regions**, click **Preview region** and choose a region. The map then shows the biomes as if the whole world were made of that region. Use it to judge the size and mix of its biomes without searching for a place where the region is large enough.

| All regions | Only `wild/orchards` |
|---|---|
| ![The Regions map](https://media.volmitsoftware.com/iris-assets/studio/world/map-region-all.webp) | ![The biomes of the region wild/orchards on the whole map](https://media.volmitsoftware.com/iris-assets/studio/world/map-region-one.webp) |

To go back, click **Preview region** again and choose **Whole dimension**. Opening another map also ends it.

## Measure an area

<div class="studio-demo">
<p><strong>Measure a piece of the map</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-measure-editor.webm" aria-label="Dragging a frame on the Biomes map and on the Height map and reading the numbers" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Hold the left mouse button and drag a frame over the map.
2. Read the panel. It shows the size of the frame in blocks and counts only what lies inside: **13 in view** at the top of the list turns into **12 in selection**, and the shares change.
3. Open **Height** and drag a frame there. The panel lists the lowest and highest ground, the mean, and how much of the land lies in each band of heights.
4. Right-click the map to remove the frame.

![A frame on the Height map with the measured heights on the right](https://media.volmitsoftware.com/iris-assets/studio/world/map-measure.webp)

A useful check: the highest number in **Height** should stay well below the top of your world, so that trees and buildings have room. The top of the world is set in [Build limits](/iris/studio/52-geography#build-limits).

## Rivers

The **Rivers** map is different from the others. It always shows one square of 512 by 512 blocks, the same square that [3D world](/iris/studio/51-world-3d) builds. The land is dark so that the water stands out.

![The Rivers map with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/map-rivers.webp)

| | Name | What it does |
|---|---|---|
| 1 | Map | The planned water of this square. The large, darker blue area is the sea |
| 2 | **Water features** | The kinds of water with their colors and shares. Click one to fade everything else |
| 3 | **Surface materials** | The blocks the water is made of, such as water or lava. The palette button beside it paints the map in the colors of those blocks |
| 4 | **View in 3D** | Opens this square in **3D world** |
| 5 | **Edit hydrology** | Opens [Hydrology](/iris/studio/60-hydrology), where all water settings are |
| 6 | **Refresh water** | Plans the water again |

<div class="studio-demo">
<p><strong>From the water map to the land</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/map-rivers-editor.webm" aria-label="Highlighting the ponds on the Rivers map and opening the same square in 3D world" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Rivers**, then **Position**. Type `1280` in **Block X** and `256` in **Block Z** and click **Go to position**.
2. Click **Pond** in the list. Only the ponds stay bright. Click it again to clear.
3. Click **View in 3D**. The same square opens as blocks. **Rivers in this region** in the 3D view takes you back.

A dimension without water settings has an empty Rivers map. [Hydrology](/iris/studio/60-hydrology) shows how to switch water on.

## Sketch or exact

The label at the top left of a map tells you where the picture comes from.

| Label | What it means |
|---|---|
| **Local sketch** | Studio drew the map in your browser from the settings. Regions, biomes, coasts and heights have their real size, share and character, but lie in other places than in the finished world. Take coordinates for `/tp` or a fixed building from an exact map or from the game |
| **Draft sketch** | The desktop app drew the same kind of sketch first. While it says **Loading Iris…**, the exact map is on its way |
| **Iris · Desktop** | Iris itself calculated the map. This is what the game generates |
| **Planning water…**, **Partial coverage** | The Rivers map is not finished yet, or was stopped |

The line **Offline assignment sketch** in the panel says the same about the lists: the shares come from the sketch. With an exact map the line is **Noise by rarity or list weight**, and three buttons appear. **Picks** shows the finished map, **Noise** the pattern that chooses, and **Both** puts one over the other. Charts below them compare the share each entry should have (**Weight**) with the share it has in view (**In view**).

Water follows the same rule. Rivers run through the valleys of the sketch and join each other, ponds and lakes lie in its hollows, and amount, width and kind are the ones you set. The finished world has other courses. **Biomes** leaves out what would be too small to see:

| Water | Shows up to |
|---|---|
| Rivers, ponds, lakes and mouths | `16` blocks per pixel |
| Sea inlets, deltas, grottos and sinking rivers | `4` blocks per pixel |
| Cascades and waterfalls | `2` blocks per pixel |

### Get exact maps

The [desktop app](/iris/studio/73-desktop-app) has Iris built in and needs no server. **Rivers** is exact there from the start. For the other maps, click **Use bundled Iris** at the bottom left of the map.

A browser can borrow the Iris of a desktop app that runs on the same computer:

1. Save your project as a ZIP in the browser and open that ZIP in the desktop app. Both sides need the same files.
2. In the desktop app, open **Position** on a map and click **Share preview**. A code appears. It works once, for ten minutes.
3. In the browser, open **Position** and click **Pair desktop preview**. Paste the code into **Preview code** and click **Connect preview**.

The label changes to **Iris · Desktop**. Editing the project on either side ends the link, because the two no longer hold the same files. **End preview link** in **Position** ends it by hand.
