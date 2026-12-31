---
title: "Iris Studio: 3D world"
description: "Turn, cut and walk through a piece of your dimension as blocks, and compare it before and after a change"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris, iris-studio, 3d, preview, terrain"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**3D world** builds a real piece of your dimension out of blocks: hills, water, trees and the caves below. Use it to see whether a setting looks right, after the [map](/iris/studio/50-maps) told you where to look. Open it with **3D world** at the top of the tree, or press `5`.

Each piece is one region file of a Minecraft world, 512 by 512 blocks, from the bottom of the world to the top. The row at the top calls it **Region**. This has nothing to do with the regions of your dimension, which are groups of biomes.

## The parts of the page

![The 3D world with sixteen numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/3d-screen.webp)

| | Name | What it does |
|---|---|---|
| 1 | **World**, **Caves** | The land, or [the caves of the region](/iris/studio/62-cave-explorer#the-caves-of-a-region) without the rock around them |
| 2 | **Pop out 3D world** | Moves the page into its own window, so that you can keep it on a second screen. **Dock** brings it back |
| 3 | **X**, **Z**, **Seed** | Which region you see, and the seed of the world. Region 0, 0 holds the blocks 0 to 511. Region 1, 0 begins at block 512. In a world of the End, region 0, 0 has X 0, Z 0 in its middle |
| 4 | **West region**, **North region**, **South region**, **East region** | Go to the region next door |
| 5 | **Rivers in this region** | Opens the [layer Rivers](/iris/studio/50-maps#rivers) of this square on the map |
| 6 | **Refresh region** | Builds the region again |
| 7 | **Live region** | Keeps the land open beside your settings. [More below](#see-a-change-while-you-make-it) |
| 8 | Z ruler | Cuts the land from the north and the south |
| 9 | Y ruler | Cuts the land from the top and from below |
| 10 | X ruler | Cuts the land from the west and the east |
| 11 | **Walk around**, **Pick starting block** | Puts you on the ground, near the middle or on a block you click. [More below](#walk-through-the-land) |
| 12 | **Frame selection**, **Perspective**, **Surface** | The first centers what the rulers left over and brings it close. The second draws near blocks [larger than far ones](#turn-move-and-zoom). The third takes all cuts away |
| 13 | **Fit view** | Shows the whole region again |
| 14 | Bottom line | The region, and how much of it is built |
| 15 | **Slice at Y** | The top height that is left. Type a number for an exact cut. After you move another ruler, it belongs to X or Z |
| 16 | **Download** | Saves a picture, or the blocks themselves. [More below](#save-a-piece-of-land) |

In the browser, the bottom line says **Estimate**: the ground and the shape of the caves are from Iris, and Studio adds rivers and plants of its own. **1,024 chunks** is the finished land with everything in it. [What a sketch leaves out](#what-a-sketch-leaves-out) explains the difference.

## Turn, move and zoom

<div class="studio-demo">
<p><strong>Look at the land from all sides</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/3d-camera-editor.webm" aria-label="Turning a region with the right mouse button, zooming in, moving it and fitting the view" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

| To do this | Do that |
|---|---|
| Turn the land | Hold the right mouse button and drag |
| Come closer or go away | Scroll |
| Move the land | Hold the left mouse button and drag |
| Start over | **Fit view** |
| See near blocks larger than far ones | **Perspective**, the button beside **Frame selection** |

A 3D picture starts without perspective: everything has the same size, near or far, so you can compare heights and lengths. With **Perspective** it looks more like a photo. While it is on, the button is called **Isometric**, and a second click goes back. The choice counts for every 3D picture in Studio and for the pictures you save, and Studio remembers it.

The picture stays sharp while you turn, cut and walk. When your computer can't keep up, it gets coarser during the movement and sharp again when you stop.

The angle, the zoom and the cuts are still there when you open another page and come back. Another region keeps the angle only.

## Go to another place

<div class="studio-demo">
<p><strong>Regions and seeds</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/3d-regions-editor.webm" aria-label="Stepping one region east, typing region coordinates and changing the seed" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **East region**. X goes from `0` to `1`.
2. Type `-3` in **X** and in **Z** and press `Enter` each time.
3. Type `2024` in **Seed** and press `Enter`. The place is the same, the world is another one.

X and Z go from -58,594 to 58,593. To turn block coordinates into a region number, divide by 512 and round down: block X 1,100 lies in region 2, block X -100 in region -1.

You can also come from the [map](/iris/studio/50-maps). Click a place there and then **View in 3D** in the panel on the right. It opens the region that this place is in.

## From a hill to its settings

Click a block. A panel on the right shows its coordinates and lists what is there: the biome, the region, the cave biome below, and the trees, objects and buildings that they place. Click a row to open it. The button beside **Pop out 3D world** has the name of the biome at this place and opens it, too. **Clear place** closes the panel.

Press `5` to come back. The land has the same angle and shows your change.

## Cut the land open

The three rulers hide everything outside their two numbers. This is how you look into caves, check the soil layers and measure depths.

<div class="studio-demo">
<p><strong>Cut from above and from the side</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/3d-cut-editor.webm" aria-label="Lowering the top of the Y ruler to show the caves, removing the cut and cutting along X" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Drag the number at the top of the **Y** ruler down. Everything above that height disappears.
2. Click **Surface** to take the cut away.
3. Drag the right number of the **X** ruler to the left. You look at the cut from the east.
4. Click **Frame selection** to center what is left.

| No cut | Y lowered | X from the east |
|---|---|---|
| ![A region without a cut](https://media.volmitsoftware.com/iris-assets/studio/world/3d-cut-none.webp) | ![The same region cut level, with the caves of several biomes open](https://media.volmitsoftware.com/iris-assets/studio/world/3d-cut-y.webp) | ![The same region cut from the side, with soil layers and caves](https://media.volmitsoftware.com/iris-assets/studio/world/3d-cut-x.webp) |

Both ends of a ruler move. Drag the bottom number of **Y** up and the top number down until only a few blocks lie between them, and you hold a thin slice. Drag with the middle mouse button to slide that slice through the land without changing its thickness.

| Key on a ruler | What it does |
|---|---|
| Arrow keys | Move the end by 1 block |
| `Shift` + arrow keys | Move it by 8 blocks |
| `Space` | Switch between the two ends |
| `Home`, `End` | Go to the limits |

## Walk through the land

From above, everything looks small. Walk through your land before you decide on tree heights and slopes.

<div class="studio-demo">
<p><strong>Pick a block and walk</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/3d-walk-editor.webm" aria-label="Picking a starting block, walking forward, looking around, running and leaving the walk" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Pick starting block**, then click the ground where you want to stand. **Walk around** starts near the middle of the region instead.
2. Walk with the keys below. Drag with the mouse to look around.
3. Press `Escape` or click **Exit walk** to get back.

| Key | What it does |
|---|---|
| `W`, `S` or arrow up, arrow down | Walk forward and back, 4.3 blocks per second |
| `A`, `D` | Step to the side |
| Arrow left, arrow right | Turn |
| `Shift` | Run, 6.6 blocks per second |
| `Space` | Jump |
| `Escape` | Leave |

![Walking through a region](https://media.volmitsoftware.com/iris-assets/studio/world/3d-walk.webp)

You walk like a player: steps of one block are climbed without a jump, walls stop you, and you fall off cliffs. You see about 50 blocks far. **X Y Z** shows where you are, which you can type into the game later. **Field of view** goes from 40 to 115 degrees and starts at 75. A larger value shows more to the sides. **Download** saves the picture. Walking never changes a block.

If Studio says **Click a visible block**, you clicked into the empty space around the land. If it says **No floor here · Pick another block**, there is no room to stand on that block.

## See a change while you make it

A setting is a number until you see what it does. **Live region** keeps the land in a panel on the right while you work on other pages.

![The water settings with the live region beside them](https://media.volmitsoftware.com/iris-assets/studio/world/3d-live.webp)

<div class="studio-demo">
<p><strong>Change a setting and watch the land</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/3d-live-editor.webm" aria-label="Setting Water density to 0 in Water while the rivers disappear from the live region, then undoing it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. In the **3D world**, go to a place that shows what you want to change, turn it and zoom in.
2. Click **Live region**.
3. Open **Water**, a biome or anything else in the tree and change one value. The land in the panel is built again and keeps its place, its angle and its cuts. Where your change moves the ground, the new outline shows at once. The rest keeps its picture until the new one is ready.
4. Click **Undo** at the top right to see the land as it was, and **Redo** to bring the change back. The keys are `Ctrl` + `Z` and `Ctrl` + `Shift` + `Z`, with `Command` on a Mac. In a text field they undo your typing instead, so press `Enter` and click an empty place first.
5. **Close live region** in the panel ends it.

| **Water density** `0.5` | `0` |
|---|---|
| ![The panel with rivers on the land](https://media.volmitsoftware.com/iris-assets/studio/world/3d-live-before.webp) | ![The same land without rivers, only the sea is left](https://media.volmitsoftware.com/iris-assets/studio/world/3d-live-after.webp) |

Undo and redo are the quickest way to compare two versions, because the camera does not move. To keep both, save a **Picture** from **Download** before and after the change. Change one value at a time, so that you know what caused the difference.

The panel has its own **Refresh live region** and a button that moves it into its own window.

## Save a piece of land

**Download** at the bottom right saves what you see. **Picture** makes an image. **Schematic** and **Iris object** save the blocks, so that you can open the land in WorldEdit or bring it back into a pack.

1. Go to the region that you want and wait until the land is complete. The button is off until then.
2. Drag the ends of the X, Z and Y rulers until only the part that you want is left.
3. Click **Frame selection** to see that part up close.
4. Open **Download** and read the size, width by height by depth. Choose **Schematic** or **Iris object**.

The cut goes straight through hills, lakes and caves. Make it a little larger than you need, so that you can shape the edges yourself. [Download blocks](/iris/studio/47-download-blocks) explains the files, their limits and how to load them.

## What a sketch leaves out

The browser builds the land in a few seconds. The ground comes from the same noise code as in Iris, so hills, coasts, biomes, soil layers and [terrain in three dimensions](/iris/47-volumetric-terrain) stand where the finished world has them. Objects with a fixed place in the dimension stand there too. The caves are carved by the same code too. The rest is drawn from your settings and differs from the finished land:

- Single trees, plants and rocks stand in other places. Their kind and their number follow your settings.
- Caves have their shape and their place, but in steps of 4 blocks, and as if the ground above them were flat. Near the surface, under hills and valleys, the finished caves differ.
- Rivers, falls, [sea inlets and grottos](/iris/studio/60-hydrology#coasts-and-caves-with-water) have the right size and kind, but take another course. Ponds lie in other hollows. [A few water settings](/iris/studio/60-hydrology#what-the-sketch-leaves-out) have no effect.
- [Structures](/iris/studio/38-wizard-structures), such as villages and dungeons, are missing. So are creatures and the ores below the ground.
- The terrain transform of a dimension is missing. If the pack uses one, the bottom line says **no terrain transform**.
- When the caves of a region have more objects than the browser can draw, it leaves some out. The bottom line then says **sampled objects**.

In the [desktop app](/iris/studio/73-desktop-app), or in a browser [connected](/iris/studio/50-maps#get-exact-maps) with it, Iris builds the same region with everything in it. It goes in this order, and the line at the bottom says where it is:

| Bottom line | What you see |
|---|---|
| **Estimate · Loading terrain** | The picture that the browser draws alone, while Iris reads the pack |
| **Terrain · … / 1,024 chunks** | Iris replaces the picture with the bare ground, from the middle outward |
| **Details · … / 1,024 chunks** | Objects, structures, plants and ores appear on the ground, chunk by chunk |
| **1,024 chunks** | The finished land |

**Estimate** stands at the front of the line as long as any part is still the first picture. A chunk is a column of 16 by 16 blocks.
