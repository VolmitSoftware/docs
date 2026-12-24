---
title: "Course 3: Biomes"
description: "Divide the land into pine forest, meadow, highlands, beach and sea, and choose how large they are"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, course, biomes, regions"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Pine Coast has hills and water, and everything on it is the same grass. In this lesson you divide it into two regions and five biomes. At the end you have a coast with a forest, a meadow, mountains, a beach and a real sea.

![Finished land: a wide bay, green hills, a flat meadow and high mountains](https://media.volmitsoftware.com/iris-assets/studio/course/biomes-done.webp)

Iris built the land in this picture. The preview in the browser is a quick sketch: it shows the same kinds of land in the same sizes, and it puts them in other places. The [desktop app](/iris/studio/73-desktop-app) shows the land that Iris builds.

This is the longest lesson of the course. The numbered steps are what you do. The tables explain the settings, and you can come back to them later. Studio saves by itself, so you can stop after any part.

## The words you need

- **Biome**: one landscape, such as a forest or a beach. It decides how high the ground is, what it is made of and what grows there.
- **Region**: a large area of the world with a list of biomes. Biomes that belong together share a region, so a snow field does not begin in the middle of a desert.
- **Role**: what a biome is used for. A region has four lists: **Land**, **Sea**, **Shore** and **Caves**. The list a biome stands in is its role.
- **Rarity**: how seldom something is chosen from a list. A biome with rarity 2 gets half as much land as one with rarity 1.

This is the plan:

| Region | Land | Sea | Shore |
|---|---|---|---|
| **Lowlands** | Pine Forest, Meadow | Sea | Beach |
| **Uplands** | Pine Forest, Highlands | Sea | Beach |

A biome may stand in several regions. The pine forest is in both, so it grows from the coast up to the mountains, and there is only one file to change when you change the forest.

### How Iris picks a biome

You can skip this part and go on with the steps. For every place in the world Iris asks four questions, one after the other:

1. Which region is here?
2. Is this place land or sea?
3. Which biome of that list is here?
4. How high is the ground? If it lies close to the water line, the shore biome takes over.

So the sea is not a hole in the land that fills up. It is a biome with ground below the water line. Give it a place in every region, or the region continues under the water with its land biomes.

## Give the first biome a name

<div class="studio-demo">
<p><strong>Rename the region and the biome</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/names-editor.webm" aria-label="Renaming regions/starter to lowlands and biomes/starter to pine-forest with Manage resource" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Geography** in **Views** and then `regions/starter`.
2. Click **Manage resource**, the three dots above the picture. Type `lowlands` in **New key** and click **Rename**. Studio also changes the dimension, which refers to this file.
3. Click **Views**, then **Geography**, then `regions/lowlands`. Type `Lowlands` in **Name** and press Enter.
4. Click `biomes/starter` and rename it to `pine-forest` in the same way.

The **key** is the name of the file, and other files use it. The **Name** is for people. A key has small letters, digits and hyphens.

## Pine forest

<div class="studio-demo">
<p><strong>A cold forest above the water</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/forest-editor.webm" aria-label="Setting the name, the Minecraft biome taiga and the heights 3 to 46 of the pine forest" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Geography** and click `biomes/pine-forest`. Type `Pine Forest` in **Name**.
2. Click the choice behind **Biome**, type `taiga` and click **minecraft:taiga**.
3. Do the same behind **Vanilla biome**.
4. Type `3` in **Min** and `46` in **Max** under **Terrain offsets**.

| Name | What it does | Value here | Why, and what else you could take |
|---|---|---|---|
| **Biome** | The Minecraft biome that players are in. It decides the color of grass and leaves, rain or snow, and which animals the game adds | `minecraft:taiga` | Taiga has dark, bluish grass and cool weather. `minecraft:snowy_taiga` lets it snow. `minecraft:plains` makes the grass yellow-green |
| **Vanilla biome** | The Minecraft biome that the structures of the game look for, such as taiga villages | `minecraft:taiga` | Take the same as **Biome** unless you have a reason |
| **Min** | The lowest forest ground, in blocks above the sea | `3` | The sea becomes a biome of its own, so the forest stays dry. Below 0 it would flood again |
| **Max** | The highest forest ground | `46` | Hills you can walk over. With 100 the forest turns into mountains |

## Meadow

A new biome is quickest with **Create biome**. It fills in a whole landscape, and you change what does not fit.

<div class="studio-demo">
<p><strong>Create the meadow</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/meadow-editor.webm" aria-label="Opening Create biome in the lowlands, choosing Meadow, naming it and leaving out the plants" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click `regions/lowlands` in the list, then **Create biome** above the map.
2. Click **Meadow**. The form fills in and the preview shows low green land.
3. Type `Meadow` in **Biome name**. Studio writes `meadow` in **Biome key**.
4. Choose **None** behind **Ground cover**. Plants get [a lesson of their own](/iris/studio/17-course-plants).
5. Click **Create biome** at the bottom.

![The Create biome window with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/create-biome.webp)

| | Name | What it does | Value for the meadow |
|---|---|---|---|
| 1 | The landscapes | Fill in the whole form | **Meadow** |
| 2 | **In region** | Shows the biome between its neighbors. **Biome only** shows it alone | |
| 3 | **Biome name**, **Biome key** | The name for people and the name of the file | `Meadow`, `meadow` |
| 4 | **Land region** | The region that gets the biome | `regions/lowlands` |
| 5 | **Terrain** | The shape and height of the ground. Studio makes a generator for it | **Low meadow**, 2 to 6 blocks above the sea |
| 6 | **Climate** | How much rain falls, for the rivers of [lesson 5](/iris/studio/15-course-water) | **Temperate** |

**Low meadow** is almost flat. That is on purpose: after hilly forest an open plain feels wide, and it is the best place to build.

## Sea and beach

The forest still stands in the lists **Sea** and **Shore** of the region, because the blank project used one biome for everything.

<div class="studio-demo">
<p><strong>A biome for the sea</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/sea-editor.webm" aria-label="Adding a sea biome to the lowlands, removing the forest from the Sea list and setting heights below zero" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click `regions/lowlands`. Click the plus beside **Sea** and then **Create biome** at the bottom of the list.
2. Type `sea` in **Resource key** and click **Create biome**.
3. The list **Sea** has two entries. Click the X at the end of the line `pine-forest`, so that only `sea` is left. Otherwise forest also grows on the bottom of the sea. The small cross before the number is not a button. It means "times".
4. Click `biomes/sea` in the list on the left. Studio has made its **Name** from the key.
5. Choose **minecraft:cold_ocean** in **Biome** and in **Vanilla biome**.
6. Type `-36` in **Min** and `-6` in **Max**.

Now do the same for the beach. Use the plus beside **Shore**, the key `beach`, the biome **minecraft:beach**, and the heights `0` and `3`. Take `pine-forest` out of the list **Shore**.

![The region Lowlands with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/region-panel.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Create biome** | Makes a land biome and adds it to this region |
| 2 | **Land** | The biomes on dry ground |
| 3 | **Sea** | The biomes below the water line |
| 4 | **Shore** | The strip between the two |
| 5 | The X at the end of a line | Takes the biome out of the list. The file stays in the pack, and `Ctrl` + `Z` puts the entry back |

| Biome | **Min** | **Max** | Why |
|---|---|---|---|
| Sea | `-36` | `-6` | Two negative numbers, so all of it is under water. The bottom goes from 6 to 36 blocks deep. `-80` would make a deep ocean, dark at the bottom |
| Beach | `0` | `3` | The beach covers ground that is already there. Its place is decided by the height of the coast, and these two numbers do not change the land |

## Highlands

The mountains get a region of their own. That way they stand together in some parts of the world, and other parts stay low.

<div class="studio-demo">
<p><strong>A second region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/region-editor.webm" aria-label="Opening the dimension in Geography and creating the region Uplands with the pine forest as its first biome" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click `dimensions/pine-coast` in the list, then **Create region** above the map.
2. Type `Uplands` in **Region name**. Studio writes `uplands` in **Region key**. **First land biome** is already `pine-forest`.
3. Click **Add region**.

<div class="studio-demo">
<p><strong>Mountains for the uplands</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/highlands-editor.webm" aria-label="Creating the biome Highlands with the terrain Mountain range in the uplands, then adding the sea and the beach to the region" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click `regions/uplands`, then **Create biome**, then **Forest**.
2. Type `Highlands` in **Biome name**.
3. Choose **Mountain range** in **Terrain**, **Polar** in **Climate** and `minecraft:windswept_hills` in **Minecraft biome**.
4. Choose **None** in **Object** and **Ground cover**. Click **Create biome**.
5. Click `regions/uplands` again. Click the plus beside **Sea** and choose `sea`. Click the plus beside **Shore** and choose `beach`.

| **Terrain** | Blocks above the sea | What it looks like |
|---|---|---|
| **Low meadow** | 2 to 6 | Almost flat |
| **River valley** | -5 to 22 | Low ground with many small ponds |
| **Dunes** | 4 to 24 | Low waves |
| **Rolling hills** | 3 to 32 | Hills to walk over |
| **Coastal cliffs** | -7 to 56 | Hills with a little water between them |
| **Mesa** | 12 to 68 | High steps |
| **Mountain range** | 18 to 136 | Steep peaks, up to Y 199 |

> Step 5 is easy to forget. Without it the uplands have no sea and no beach, and the forest goes on under the water.
{.is-warning}

## Colors for the map

Studio gives every biome a color for the maps. The pine forest gets a blue, so it looks like water. Choose your own colors before you open the map of the whole dimension. They are only for maps, and players never see them.

<div class="studio-demo">
<p><strong>Give the forest a color</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/colors-editor.webm" aria-label="Adding the setting color to the pine forest, typing a hex color and looking at the Biomes map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Geography** and click `biomes/pine-forest`. Click **Settings**, the sheet with a gear to the left of the three dots above the picture. The **Pack** tab opens with every setting of the file.
2. Type `color` in **Find a setting** and click the line **color**. The window **Color** opens.
3. Type `#2F6B46` in **Hex color** and press Enter. Click **Use color**.
4. Click `meadow.json` in the list on the left and do steps 2 and 3 again. Then do the other three.

| Biome | Color |
|---|---|
| `pine-forest` | `#2F6B46` |
| `meadow` | `#8DBB5A` |
| `highlands` | `#8F9284` |
| `beach` | `#E4C88D` |
| `sea` | `#3A6EA5` |

## How large everything is

Click **Views** and then **Biomes**. All five biomes are there, in small patches: a walk of one minute leads through a forest, a meadow and across a bay. That can be fun. Pine Coast should feel wide, so it gets larger numbers.

A biome that is missing here stands in no list. Click its region in **Geography** and add it with the plus beside **Land**, **Sea** or **Shore**.

<div class="studio-demo">
<p><strong>From patches to a coast</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/sizes-editor.webm" aria-label="Setting Land chance to 0.8, Continent zoom to 4, Region zoom to 8 and Biome zoom to 4 while the map changes" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Geography** and click `dimensions/pine-coast`. The group **Geography** is on the right, below **World settings**. The map beside it shows only the two regions, so you see most of the effect in step 7.
2. Type `0.8` in **Land chance** and press Enter. More of the world is land.
3. Type `4` in **Continent zoom**. Land and sea become larger.
4. Type `8` in **Region zoom**. The lowlands and the uplands reach further, and the map shows it.
5. Type `4` in **Biome zoom**. Forests and meadows become larger inside their regions.
6. Click `regions/lowlands`, scroll down to **Biome scale** and type `5` in **Shore width**. Do the same in `regions/uplands`.
7. Click **Biomes** in **Views** to see the result: wide land, long coasts and a few large biomes.

| Name | What it does | Starts with | Pine Coast | Higher | Lower |
|---|---|---|---|---|---|
| **Land chance** | The share of the world that is land, from 0 to 1 | `0.625` | `0.8` | More land. At 1 there is no sea | More sea. At 0 there is no land |
| **Continent zoom** | The size of land and sea | `1` | `4` | Long coasts and wide oceans | Many small bays and ponds of sea |
| **Region zoom** | The size of the regions | `1` | `8` | You travel longer before the character of the land changes | Mountains and lowland change quickly |
| **Biome zoom** | The size of the biomes in a region | `1` | `4` | Large forests | A colorful patchwork |
| **Shore width** (in a region) | The smallest width of a beach, in blocks, from 0 to 64 | `0` | `5` | Wide beaches, also on steep coasts | With 0 a steep coast has a beach of one or two blocks, or none |

Keep **Region zoom** larger than **Biome zoom**. A region that is smaller than its biomes has no room to show them.

| **Continent zoom** `1` | `4` | `12` |
|---|---|---|
| ![Land and sea in small patches](https://media.volmitsoftware.com/iris-assets/studio/course/continent-1.webp) | ![A coast with bays](https://media.volmitsoftware.com/iris-assets/studio/course/continent-4.webp) | ![Land without small bays, beside a large sea](https://media.volmitsoftware.com/iris-assets/studio/course/continent-12.webp) |

| **Biome zoom** `1` | `4` |
|---|---|
| ![Small patches of forest, meadow and highlands](https://media.volmitsoftware.com/iris-assets/studio/course/biome-1.webp) | ![Large forests, meadows and highlands](https://media.volmitsoftware.com/iris-assets/studio/course/biome-4.webp) |

| **Land chance** `0.35` | `0.625` | `0.8` |
|---|---|---|
| ![Islands in the sea](https://media.volmitsoftware.com/iris-assets/studio/course/chance-35.webp) | ![Land and sea](https://media.volmitsoftware.com/iris-assets/studio/course/chance-62.webp) | ![Much land with bays](https://media.volmitsoftware.com/iris-assets/studio/course/chance-80.webp) |

| **Shore width** `0` | `5` | `20` |
|---|---|---|
| ![A coast without a beach](https://media.volmitsoftware.com/iris-assets/studio/course/shore-0.webp) | ![A coast with a narrow beach](https://media.volmitsoftware.com/iris-assets/studio/course/shore-5.webp) | ![A coast with a very wide beach](https://media.volmitsoftware.com/iris-assets/studio/course/shore-20.webp) |

## Check your work

![The Biomes map with its legend](https://media.volmitsoftware.com/iris-assets/studio/course/biomes-map.webp)

- **Biomes** in **Views** shows five colors, and the list on the right names all five biomes.
- **3D world** shows hills and high mountains. Click the arrows beside **Seed** until you come to a bay. The beach is still green and gets its sand in the next lesson.
- There is no **Project issues** sign at the top right. **Design observations** in **Overview** lists the three land biomes, because they have no vegetation yet.

Save a ZIP and rename it to `pine-coast-3.zip`.

## Next

The shape is right, and the beach and the cliffs are still green. Go on with [materials](/iris/studio/14-course-materials).
