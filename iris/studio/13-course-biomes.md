---
title: "Course 3: Biomes"
description: "Divide the land into pine forest, meadow, highlands, beach and sea, and choose how large they are"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, course, biomes, regions"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Pine Coast has hills and water, and everything on it is the same grass. In this lesson you divide it into two regions and five biomes. At the end you have a coast with a forest, a meadow, mountains, a beach and a real sea.

![Finished land: a wide bay, green hills, a flat meadow and high mountains](https://media.volmitsoftware.com/iris-assets/studio/course/biomes-done.webp)

Iris built the land in this picture. The preview in the browser shows the same hills and coasts in the same places. Only trees, plants and rivers are a [sketch](/iris/studio/01-concepts#sketch) there.

This is the longest lesson of the course. The numbered steps are what you do. The tables explain the settings, and you can come back to them later. Studio saves by itself, so you can stop after any part.

## The words you need

- **Biome**: one landscape, such as a forest or a beach. It decides how high the ground is, what it is made of and what grows there.
- **Region**: a large area of the world with a list of biomes. Biomes that belong together share a region, so a snow field does not begin in the middle of a desert.
- **Role**: what a biome is used for. A region has four lists: **Land biomes**, **Sea biomes**, **Shore biomes** and **Cave biomes**. The list a biome stands in is its role.
- **Rarity**: how seldom something is chosen from a list. A biome with rarity 2 gets half as much land as one with rarity 1.

This is the plan:

| Region | Land | Sea | Shore |
|---|---|---|---|
| **Lowlands** | Pine Forest, Meadow | Sea | Beach |
| **Uplands** | Pine Forest, Highlands | Sea | Beach |

A biome may stand in several regions. The pine forest is in both, so it grows from the coast up to the mountains, and there is only one biome to change when you change the forest.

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
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/names-editor.webm" aria-label="Renaming the region Starter to Lowlands and the biome Starter Plains to Pine Forest with the three dots of their lines" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Regions** in the tree and then **Starter**.
2. Click the three dots in its line and then **Rename**. Type `Lowlands` in **Name** and click **Rename**. The dimension, which refers to this region, learns the new name by itself.
3. Click **Biomes**, then **Starter Plains**, and rename it to `Pine Forest` in the same way.

A name is for you. Studio makes the file name from it, with small letters and hyphens: this biome is now the file `pine-forest.json`. Commands on the server use the file name.

## Pine forest

<div class="studio-demo">
<p><strong>A cold forest above the water</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/forest-editor.webm" aria-label="Setting the Minecraft biome taiga and the heights 3 to 46 of the pine forest" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Stay on the page of **Pine Forest**. **Design** is open with its tab **Geography**. The land of the forest is in the middle, and its settings are on the right.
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

A new biome is quickest when you start with a finished landscape. It fills in every setting, and you change what does not fit.

<div class="studio-demo">
<p><strong>Create the meadow</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/meadow-editor.webm" aria-label="Opening the window New biome with the plus beside Biomes, naming the biome, starting with Meadow and leaving out the plants" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Biomes** in the tree. The window **New biome** opens.
2. Type `Meadow` in **Name**.
3. Click the choice behind **Start with** and take **Meadow**. The form fills in and the preview shows low, flat land.
4. Look at **Land region**. It says **Lowlands**, so this region gets the meadow.
5. Choose **None** behind **Ground cover**. Plants get [a lesson of their own](/iris/studio/17-course-plants).
6. Click **Create**. The page of the meadow opens. Its ground is still brown in places. [Lesson 4](/iris/studio/14-course-materials) turns it green.

![The New biome window with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/create-biome.webp)

| | Name | What it does | Value for the meadow |
|---|---|---|---|
| 1 | **Name** | What the biome is called | `Meadow` |
| 2 | **Start with** | A landscape that fills in the whole form | **Meadow** |
| 3 | **Land region** | The region that gets the biome | **Lowlands** |
| 4 | **Terrain** | The shape and height of the ground. Studio makes a terrain shape for it | **Low meadow**, 2 to 6 blocks above the sea |
| 5 | **Climate** | How much rain falls, for the rivers of [lesson 5](/iris/studio/15-course-water) | **Temperate** |
| 6 | **In region** | Shows the biome between its neighbors. **Biome only** shows it alone | |

**Low meadow** is almost flat. That is on purpose: after hilly forest an open plain feels wide, and it is the best place to build.

## Sea and beach

The forest still stands in the lists **Sea biomes** and **Shore biomes** of the region, because the blank project used one biome for everything.

<div class="studio-demo">
<p><strong>A biome for the sea</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/sea-editor.webm" aria-label="Adding a sea biome to the lowlands, removing the forest from the list Sea biomes and setting heights below zero" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Regions** in the tree and then **Lowlands**. The lists of its biomes are on the right. Click the plus beside **Sea biomes** and then **Create biome** at the bottom of the list.
2. Type `Sea` in **Name** and click **Create**.
3. The list **Sea biomes** has two entries. Click the X at the end of the line **Pine Forest**, so that only **Sea** is left. Otherwise forest also grows on the bottom of the sea. The small cross before the number is not a button. It means "times".
4. Click **Sea** in the list. Its own page opens.
5. Choose **minecraft:cold_ocean** in **Biome** and in **Vanilla biome**.
6. Type `-36` in **Min** and `-6` in **Max**.

Now open **Lowlands** again and do the same for the beach. Use the plus beside **Shore biomes**, the name `Beach`, the biome **minecraft:beach**, and the heights `0` and `3`. Take **Pine Forest** out of the list **Shore biomes**.

![The region Lowlands with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/region-panel.webp)

| | Name | What it does |
|---|---|---|
| 1 | The plus of **Land biomes** | Adds a biome for dry ground |
| 2 | The plus of **Sea biomes** | Adds a biome for the ground below the water line |
| 3 | The plus of **Shore biomes** | Adds a biome for the strip between the two |
| 4 | The X at the end of a line | Takes the biome out of the list. The biome stays in the pack, and `Ctrl` + `Z` puts the entry back |

| Biome | **Min** | **Max** | Why |
|---|---|---|---|
| Sea | `-36` | `-6` | Two negative numbers, so all of it is under water. The bottom goes from 6 to 36 blocks deep. `-80` would make a deep ocean, dark at the bottom |
| Beach | `0` | `3` | The beach covers ground that is already there. Its place is decided by the height of the coast, and these two numbers do not change the land |

## Highlands

The mountains get a region of their own. That way they stand together in some parts of the world, and other parts stay low.

<div class="studio-demo">
<p><strong>A second region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/region-editor.webm" aria-label="Making the region Uplands with the plus beside Regions and the pine forest as its first biome" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Regions** in the tree. The window **New region** opens.
2. Type `Uplands` in **Name**. **First land biome** is already **Pine Forest**.
3. Click **Create**.

<div class="studio-demo">
<p><strong>Mountains for the uplands</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/highlands-editor.webm" aria-label="Creating the biome Highlands with the terrain Mountain range in the uplands, then adding the sea and the beach to the region" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. The new region is open. Click the plus beside **Biomes**.
2. Type `Highlands` in **Name** and take **Forest** behind **Start with**. **Land region** says **Uplands**, because this region is open. If it names another one, choose **Uplands** there.
3. Choose **Mountain range** in **Terrain**, **Polar** in **Climate** and `minecraft:windswept_hills` in **Minecraft biome**.
4. Choose **None** in **Object** and **Ground cover**. Click **Create**.
5. Open the region **Uplands** again. Click the plus beside **Sea biomes** and choose **Sea**. Click the plus beside **Shore biomes** and choose **Beach**.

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
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/colors-editor.webm" aria-label="Adding the setting color to the pine forest, typing a hex color and looking at the map" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** in the tree, then **Pine Forest**, then the tab **Settings**. It lists every setting of the biome.
2. Type `color` in **Find a setting** and click the line **color**. The window **Color** opens.
3. Type `#2F6B46` in **Hex color** and press Enter. Click **Use color**.
4. Click **Meadow** in the tree, then **Settings**, and do steps 2 and 3 again. Then do the other three.

| Biome | Color |
|---|---|
| Pine Forest | `#2F6B46` |
| Meadow | `#8DBB5A` |
| Highlands | `#8F9284` |
| Beach | `#E4C88D` |
| Sea | `#3A6EA5` |

## How large everything is

Click **Map** in the tree. All five biomes are there, in small patches: a walk of one minute leads through a forest, a meadow and across a bay. That can be fun. Pine Coast should feel wide, so it gets larger numbers.

A biome that is missing here stands in no list. Open its region in the tree and add it with the plus beside **Land biomes**, **Sea biomes** or **Shore biomes**.

<div class="studio-demo">
<p><strong>From patches to a coast</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/sizes-editor.webm" aria-label="Setting Land chance to 0.8, Continent zoom to 4, Region zoom to 8 and Biome zoom to 4 while the map changes, and Shore width to 5 in both regions" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Dimension** in the tree. The group **Geography** is on the right, below **World settings**. Click **Biome map**, the small tree above the picture. Now the picture shows the biomes, and it follows every number you type.
2. Type `0.8` in **Land chance** and press Enter. More of the world is land.
3. Type `4` in **Continent zoom**. Land and sea become larger.
4. Type `8` in **Region zoom**. The lowlands and the uplands reach further.
5. Type `4` in **Biome zoom**. Forests and meadows become larger inside their regions.
6. Open the region **Lowlands**, scroll down on the right to **Biome scale** and type `5` in **Shore width**. Do the same in **Uplands**.
7. Click **Map** in the tree to see the result: wide land, long coasts and a few large biomes.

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
| ![A wide sea with a little land](https://media.volmitsoftware.com/iris-assets/studio/course/chance-35.webp) | ![Land and sea](https://media.volmitsoftware.com/iris-assets/studio/course/chance-62.webp) | ![Much land with bays](https://media.volmitsoftware.com/iris-assets/studio/course/chance-80.webp) |

| **Shore width** `0` | `5` | `20` |
|---|---|---|
| ![A bay with a beach that is thin where the land is steep](https://media.volmitsoftware.com/iris-assets/studio/course/shore-0.webp) | ![The same bay with a narrow beach all around](https://media.volmitsoftware.com/iris-assets/studio/course/shore-5.webp) | ![The same bay with a very wide beach](https://media.volmitsoftware.com/iris-assets/studio/course/shore-20.webp) |

## Check your work

![The map of biomes with its legend](https://media.volmitsoftware.com/iris-assets/studio/course/biomes-map.webp)

- **Map** shows five colors, and the list on the right names all five biomes.
- **3D world** shows hills and high mountains. Click the arrows beside **Seed** until you come to a bay. The beach is still green and gets its sand in the next lesson.
- There is no **Project issues** sign at the top right. The tab **Design observations** in **Overview** lists the three land biomes, because they have no vegetation yet.

Save a ZIP and rename it to `pine-coast-3.zip`.

## Next

The shape is right, and the beach and the cliffs are still green. Go on with [materials](/iris/studio/14-course-materials).
