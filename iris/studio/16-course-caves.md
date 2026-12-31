---
title: "Course 6: Caves"
description: "Carve halls and tunnels below Pine Coast, open them to the surface and cover them in moss"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, course, caves, underground"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Below Pine Coast there is solid rock with ores in it. In this lesson you carve halls and tunnels into it, give them entrances and turn them into a place with a character of its own: moss, clay and small streams.

![Finished land cut open at Y -14: a wide hall with pillars, a floor of moss and small streams](https://media.volmitsoftware.com/iris-assets/studio/course/caves-done.webp)

The picture shows one hall from above. Iris built it, and everything above Y -14 is cut away so that you can look in.

## The words you need

- **Carving**: Iris removes rock to make a cave. It happens after the land has its shape.
- **Cave file**: the shape of one kind of cave, such as wide halls or long tunnels. You add it to the whole dimension, to one region or to one biome.
- **Cave biome**: what a cave looks like. It has blocks for the floor, the walls and the ceiling, and it can have plants and creatures.

Shape and look are two things on purpose. The same halls can be mossy below a forest and icy below a snow field.

## Halls

<div class="studio-demo">
<p><strong>Wide halls with pillars</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/halls-editor.webm" aria-label="Making a cave named Halls with the plus beside Caves, starting with Pillar halls and adding it to the dimension" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Caves** in the tree. The window **New cave** opens.
2. Type `Halls` in **Name**. Click the choice behind **Start with** and take **Pillar halls**. Click **Create**.
3. The page of the cave opens. It shows a cube of rock with a hall in it.
4. Nothing uses this shape yet. Click **Dimension** in the tree, then **Design** and **Geography**.
5. Scroll down on the right to **Caves**. Click the plus beside it and choose **Halls**. Leave **ADD** behind **Cave mode**.

![The page of a cave with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/cave-design.webp)

| | Name | What it does |
|---|---|---|
| 1 | The line of the cave | Opens it. The plus beside **Caves** makes another one |
| 2 | **Across X**, **Across Z**, **From above**, **3D cutaway** | How you look at the cube of rock |
| 3 | **Shape**, **Limits**, **Fluids**, **Position** | Groups of settings. **Position** only moves the cube you look at |
| 4 | **Size**, **Height**, **Coverage** | How large the halls are and how many there are |

| Name | What it does | Value here | Another value |
|---|---|---|---|
| **Size** | How wide a hall is, in blocks | `80` | `40` gives rooms the size of a house, and more of them |
| **Height** | How high it is | `38` | `15` feels tight. Between **Bottom** and **Top** there are 78 blocks, so much more than `60` does not fit |
| **Coverage** | How much of the rock is hollow | `0.12` | `0.3` joins the halls into one huge space |
| **Spacing** under **Pillars** | The distance between two pillars | `23` | `12` gives a forest of pillars |
| **Bottom**, **Top** on the tab **Limits** | Between which heights the halls lie | `-48` to `30` | A higher top brings halls closer to the surface. **Cover** on the same tab keeps 14 blocks of rock above them |

## Tunnels

Halls alone are islands in the rock. Tunnels lead from one to the next.

<div class="studio-demo">
<p><strong>Tunnels between the halls</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/passages-editor.webm" aria-label="Making the cave Passages from Winding passages, setting the gaps to 160 and 70 and adding it to the dimension" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Caves** again. Type `Passages` in **Name**, take **Winding passages** behind **Start with** and click **Create**.
2. On the tab **Shape**, go to **Round tunnel**. Type `160` in **Horizontal gap** and `70` in **Vertical gap**. The cube is only 64 blocks wide, so hardly a tunnel is left in it. The pictures below show more of the land.
3. Click **Dimension** in the tree, scroll down to **Caves**, click the plus and choose **Passages**. The dimension has both shapes.

| Finished land cut open: halls alone | With tunnels, gaps `42` and `34` | With tunnels, gaps `160` and `70` |
|---|---|---|
| ![Separate halls in the rock](https://media.volmitsoftware.com/iris-assets/studio/course/caves-halls.webp) | ![Rock full of short tunnels](https://media.volmitsoftware.com/iris-assets/studio/course/passages-42.webp) | ![A few long tunnels that lead to the halls](https://media.volmitsoftware.com/iris-assets/studio/course/passages-160.webp) |

| Name | What it does | The template has | Why another value |
|---|---|---|---|
| **Horizontal gap** | The distance between two tunnels side by side | `42` | With so many tunnels a player falls from one into the next, and finding a hall is nothing special. `160` leaves long walks through rock |
| **Vertical gap** | The distance between two tunnels above each other | `34` | `70` leaves about two levels below the sea |
| **Width** | How wide a tunnel is, from the narrowest to the widest place | `4` to `9` | In a tunnel of `1` or `2` blocks players get stuck. `16` is as wide as a road |

### A way in

So far the caves are closed. Iris keeps some rock between a cave and the ground above it.

<div class="studio-demo">
<p><strong>Entrances in the hills</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/mouths-editor.webm" aria-label="Opening the tab Limits of the passages and turning on Opens to surface" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Caves** in the tree, then **Passages**, then the tab **Limits**.
2. Turn on **Opens to surface**. Where a tunnel meets the ground, it breaks through. The cube has no surface, so nothing changes in it.

![Finished land: a gray cliff with the mossy mouth of a tunnel](https://media.volmitsoftware.com/iris-assets/studio/course/cave-mouth.webp)

Leave the switch off for **Halls**. They reach up to Y 30, and the sea floor goes down to Y 27, so a hall could open below the sea. That is one reason to use two caves: each of them has its own rules.

## A biome for the caves

Without a cave biome, a cave takes the blocks of the land above it.

| Finished land without a cave biome | With the biome of this lesson |
|---|---|
| ![A hall with a floor of sand and gravel, because the sea lies above it](https://media.volmitsoftware.com/iris-assets/studio/course/caves-plain.webp) | ![The same hall with a floor of moss and clay](https://media.volmitsoftware.com/iris-assets/studio/course/caves-done.webp) |

<div class="studio-demo">
<p><strong>Create the moss cave</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/moss-editor.webm" aria-label="Adding a cave biome to the lowlands, naming it Moss Cave, choosing lush caves and adding it to the uplands" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Regions** in the tree and then **Lowlands**. On the tab **Geography**, click the plus beside **Cave biomes** and then **Create biome** at the bottom of the list.
2. Type `Moss Cave` in **Name** and click **Create**.
3. Click **Moss Cave** in the list **Cave biomes**. Its own page opens and shows a cave with its blocks.
4. Choose **minecraft:lush_caves** in **Biome** and in **Vanilla biome**. In Minecraft, axolotls and glow squids live there.
5. Open the region **Uplands**. Click the plus beside **Cave biomes** and choose **Moss Cave**.

> The biome has to stand in the list **Cave biomes** of every region. If you forget the uplands, the caves below the mountains look like the land above them.
{.is-warning}

### Floor and ceiling

<div class="studio-demo">
<p><strong>Moss on the floor and on the ceiling</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/mossblocks-editor.webm" aria-label="Changing grass to moss and clay in the materials of the biome and adding a layer to the cave ceiling" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** in the tree, then **Moss Cave**, then the tab **Materials**.
2. The floor is one layer of grass. Click the picture of `grass_block`, choose `moss_block` and click **Use block**. Type `5` in **Weight**.
3. Click the plus beside **Blocks** and choose `clay`. Five of six blocks are moss, and the sixth is clay. Axolotls appear in water above clay.
4. Click **Cave ceiling** above the picture, then **Choose first block**. Take `moss_block`.
5. Click the plus beside **Blocks** and choose `stone`. Half of the ceiling stays bare.

A ceiling needs blocks that hold by themselves. Sand and gravel fall as soon as a block next to them changes.

## Water below the ground

<div class="studio-demo">
<p><strong>Streams on the cave floor</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/pools-editor.webm" aria-label="Choosing Underground river in Water templates" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Water** in the tree.
2. Click **Water templates** and choose **Underground river**. The tab **Caves** opens.
3. Stay on this tab. In the group **Cave pools**, **Fill cave pools** is on, **Density** is `0.6` and **Stream chance** is `0.65`: most pools become small streams that run over the floor.

With `0` in **Stream chance** the water stands still in pools. A higher **Density** gives more of both.

## Look at all of it

<div class="studio-demo">
<p><strong>All caves below one region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/explore-editor.webm" aria-label="Opening the tab Caves of the 3D world, turning the caves, cutting off the top and switching to Section" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **3D world** in the tree and then the tab **Caves** above the land. The rock is invisible, and the caves are solid: mint is air, called **Opening** below the picture, and blue is water.
2. Hold the right mouse button and drag to turn them.
3. Drag the top number of the **Y** ruler down. The upper caves disappear, and you see the halls below.
4. Click **Section** for a flat cut through rock and caves.

![The caves of one region: wide halls in mint with long tunnels between them](https://media.volmitsoftware.com/iris-assets/studio/course/region-caves.webp)

The page [Caves](/iris/studio/62-cave-explorer) explains every setting. [The eleven layouts](/iris/studio/36-wizard-underground#the-eleven-layouts) shows the other shapes you can start with.

> The halls and tunnels have the shape and the place that Iris gives them. Only close to the surface they differ, because this picture leaves out the hills above them. The [desktop app](/iris/studio/73-desktop-app) shows everything as Iris builds it.
{.is-info}

## Check your work

- **3D world** with the tab **Caves** shows wide halls and long tunnels between them.
- **Caves** in the tree lists **Halls** and **Passages**. The tab **Uses** of each names **Pine Coast**.
- Click **Dimension** in the tree and scroll down on the tab **Geography**: **Carving enabled** is on.
- Both regions have **Moss Cave** in **Cave biomes**.
- There is no **Project issues** sign at the top right.

Save a ZIP and rename it to `pine-coast-6.zip`. The land of Pine Coast is complete:

![Pine Coast after six lessons: forest, highlands, a river, streams and the sea](https://media.volmitsoftware.com/iris-assets/studio/course/hero.webp)

## Next

Rock, water and caves are done, and nothing grows yet. Go on with [plants and trees](/iris/studio/17-course-plants).
