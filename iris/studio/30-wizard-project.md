---
title: "Iris Studio: Design steps, Project and Foundation"
description: "How the twelve design steps of a dimension work, and what the first two of them set"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, reference, design steps"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Create dimension** on the start page opens twelve design steps. In them you choose what your dimension is made of, look at the result beside your settings, and let Studio write all the files at the end. This page explains how the steps work together, the picture on the right, and the first two steps: **Project** and **Foundation**.

If you have never made a dimension, follow [Your first dimension](/iris/studio/10-first-dimension) first. This page is for looking things up.

## The twelve steps

<div class="studio-demo">
<p><strong>Walk through the design steps</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/steps-editor.webm" aria-label="Opening the design steps, naming the dimension Amber Hills, choosing Rolling hills, moving between steps and ending on Review" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Create dimension** on the start page. The first step, **Project**, opens.
2. Type `Amber Hills` in **Dimension name**.
3. Click **Next**. The second step, **Foundation**, opens.
4. Click **Rolling hills**.
5. Click **Geography** in the list on the left. You can open any step at any time, in any order.
6. Click **Back** to go one step back.
7. Click **Review** to jump to the last step. **Create project** there makes the files.

![The Project step with nine numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/project.webp)

| | Name | What it does |
|---|---|---|
| 1 | The list of steps | Opens any step. The blue row is the step you are in |
| 2 | **Dimension name** | The name of your dimension. See [Project](#project) |
| 3 | **Author** | Your name for the readme file of the pack |
| 4 | **Description** | A sentence for the readme file of the pack |
| 5 | **Next** | Opens the following step. From the second step on, **Back** stands beside it |
| 6 | **Review** | Jumps to the last step from anywhere |
| 7 | **Cancel** | Closes the steps and throws the design away |
| 8 | The picture | Shows what you are designing. See [The picture on the right](#the-picture-on-the-right) |
| 9 | The facts | The foundation, the height of the world and the sea, and how many regions and biomes there are |

Only the name is something you have to fill in. Every other setting has a start value, so you can go from **Project** to **Review** and still get a complete dimension.

| Step | What you decide there |
|---|---|
| 1. **Project** | Name, author, description |
| 2. **Foundation** | The landscape you start from |
| 3. [**World settings**](/iris/studio/31-wizard-world) | Height of the world, sea level, sky |
| 4. [**Geography**](/iris/studio/32-wizard-geography) | Height of the land, size of land and sea |
| 5. [**Regions**](/iris/studio/33-wizard-regions-biomes) | The big areas of the world and their rain |
| 6. [**Biomes**](/iris/studio/33-wizard-regions-biomes#biomes) | The landscapes inside each region |
| 7. [**Materials**](/iris/studio/34-wizard-materials) | Ground, rock and ores |
| 8. [**Water**](/iris/studio/35-wizard-water) | Ocean, rivers, lakes and ponds |
| 9. [**Underground**](/iris/studio/36-wizard-underground) | Caves |
| 10. [**Vegetation**](/iris/studio/37-wizard-vegetation) | Trees and plants |
| 11. [**Structures**](/iris/studio/38-wizard-structures) | Buildings |
| 12. [**Review**](/iris/studio/39-wizard-review) | The finished land, the files, **Create project** |

With the foundation **End** there are ten steps. **Water** and **Underground** are missing, because its islands have neither.

### When a value does not fit

A field that is empty, or whose number is outside a fixed range such as 0 to 1, gets the line **Check this number** below it. For other rules, for example a mountain that is higher than the sky, a yellow sentence says what to change. The yellow sentences also name the fields to check. You see them in **World settings**, **Geography**, **Water** and **Review**. Until you solve it the picture shows a stock terrain sketch, and **Create project** waits.

The name has a message of its own, **Use at least two characters for the name.** It stands below the field in **Project** and again on **Review**. The picture works without a name, so you can look around first and choose the name at the end.

### What is kept when you leave

> Your design exists only while the steps are open. **Cancel** closes them at once, without a question, and closing or reloading the browser tab has the same effect. Click **Create project** on **Review** to keep your work. You can go on changing everything afterward.
{.is-warning}

After **Create project** the dimension is a project in the [workspace](/iris/studio/40-workspace), saved in your browser. The design steps cannot be opened again for it. Each setting then has a place in the workspace, and the tables on these pages name the file and the field it is stored in. A *field* is one named line in a file. [All settings](/iris/studio/80-settings) lists every field there is.

## The picture on the right

Each step has a picture that fits its settings. Drag the thin line between the settings and the picture to make one of them wider.

| Step | What you see |
|---|---|
| **Project**, **Foundation** | A real piece of the foundation, 512 by 512 blocks, generated by Iris. Your own changes are not in it |
| **World settings** | A cut through the world with floor, sea level and ceiling |
| **Geography** | **Height** map and **3D** land |
| **Regions** | **Regions** map and **3D** land |
| **Biomes** | **Land**, **Sea** and **Surface** maps and **3D** land |
| **Materials** | **Layers** of the ground and **3D** land |

Below the picture stand the foundation, the lowest and the highest block of the world, the height of the sea, and how many regions and biomes your design has.

### Maps

<div class="studio-demo">
<p><strong>Read, move and measure the map, then cut the land open</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/preview-editor.webm" aria-label="Pointing at the height map, zooming, moving, measuring a rectangle, opening the 3D land and cutting it with a ruler" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Geography** and point at the map. The line below it names the place: X, Z and the height Y.
2. Scroll to come closer or to see more. The map shows between 128 and 8192 blocks. It starts with 3072.
3. Hold the middle mouse button and drag to move the map.
4. Hold the left mouse button and drag a rectangle. The numbers below the map then count only that part.
5. Right-click the map to remove the rectangle.
6. Click **Fit current region**. The map shows one region file of Minecraft, which is 512 by 512 blocks.
7. Click **3D**. The same 512 blocks appear as land. Hold the right mouse button and drag to turn it.
8. Drag the upper end of the **Z** ruler down to cut the land open.
9. Click **Surface** to put everything back.

![The map with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/map-tools.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Height** | The map of this step. Other steps have other maps here |
| 2 | **3D** | Shows the region in the middle of the map, or in the middle of your rectangle, as land |
| 3 | **Grid** | Turns the lines on and off. They are 512 blocks apart, 16 when you are close and 2048 when you are far away |
| 4 | **Shading** | Gives hills a light and a dark side. Only maps that show heights have it |
| 5 | **Fit current region** | Zooms to exactly 512 by 512 blocks |
| 6 | The status | How the map was made, how many blocks wide it is, and the seed |
| 7 | The measurement | The lowest, highest and average height, and how much of the map lies in each band. On maps with regions or biomes: how much each one covers |
| 8 | The region | Which piece of land **3D** and **Review** open |

Maps and **3D** open at the place nearest to X 0, Z 0 where Studio finds enough land and several biomes. Another foundation or another **World seed** can open another place. **End** opens at X 0, Z 0, with the main island in the middle. After you have moved or zoomed the map once, it stays where you put it, in every step.

> **Exact** below a map means that the finished world with the same seed looks like this: regions, biomes, coasts and hills lie where the map shows them. **Estimate** means that one part is missing, and the words behind it say which. With **sketched rivers**, Studio drew the water itself, so a river can run somewhere else in the finished world. With **no 3D terrain**, the design has rock that hangs over or stands apart, and the map leaves it out. **3D** shows it. Rivers, ponds and lakes are in **3D** and on the maps of the step [Water](/iris/studio/35-wizard-water). The map **Height** shows only the beds they cut into the land. The [desktop app](/iris/studio/73-desktop-app) shows the finished land with its rivers.
{.is-info}

### 3D land

![The 3D land with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/view-tools.webp)

| | Name | What it does |
|---|---|---|
| 1 | The **Z** ruler | Cuts the land from the north and the south. Drag either end |
| 2 | The **Y** ruler | Cuts from above and below |
| 3 | The **X** ruler | Cuts from the west and the east |
| 4 | **Walk around** | Puts you on the ground. Walk with `W` `A` `S` `D` and drag to look around |
| 5 | **Pick starting block** | Click a block to start the walk there |
| 6 | **Frame selection** | Centers the part that the rulers leave over and shows all of it, however close you were. The button beside it, **Perspective**, draws near blocks [larger than far ones](/iris/studio/51-world-3d#turn-move-and-zoom) |
| 7 | **Surface** | Removes all three cuts |
| 8 | The status | How the picture was made, which region it shows and the seed |

Hold the left mouse button to move the land and the right one to turn it. Scroll to come closer. On a ruler, the middle mouse button moves both ends together. After a click on a ruler the arrow keys move it by one block, `Shift` and an arrow by eight, and `Space` switches to the other end.

In **Project** and **Foundation** the picture also has **Fit view**, which shows all of it again, and **Save sample PNG**, which saves the picture you see.

## Project

The first step names your dimension. Nothing here changes the land.

| Name on screen | What it does | Start value and limits | What it affects | Where it is stored |
|---|---|---|---|---|
| **Dimension name** | The name people read, for example `Amber Hills` | Empty. At least 2 characters | The title of the project in Studio, and its identifier | `name` in `dimensions/<identifier>.json` |
| **Author** | Who made it | Empty. Optional | Only the readme | `README.txt` |
| **Description** | What it is | Empty. Optional | Only the readme | `README.txt` |

`README.txt` is made only when you fill in **Author** or **Description**. Iris does not read it. It is for the people you give the pack to.

Studio makes the *identifier* from the name: `Amber Hills` becomes `amber-hills`. Files, commands and servers use it. It is the folder of the pack, the name of the ZIP and the name of the dimension file.

> Choose the name with care. A server remembers a world together with the identifier of its dimension, so a different identifier means a different dimension. After **Create project** you can still change the name that players read, and the identifier stays. See [Rename a project](/iris/studio/44-projects-templates#rename-a-project).
{.is-warning}

## Foundation

A foundation is a complete starting landscape: heights, ground, regions, plants, water and caves. It fills in the start values of all later steps. A design begins with **Blank**, or with the template you chose on the start page.

![The Foundation step with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation.webp)

| | Name | What it does |
|---|---|---|
| 1 | The summary | The chosen foundation in a few words |
| 2 | The foundations | Click one to choose it. The blue one is chosen |
| 3 | **Use an existing ZIP** | Opens a finished pack instead of making one |
| 4 | The sample | A real piece of the foundation, generated by Iris |
| 5 | The facts | Height of the world, sea level, number of regions and biomes |

### The foundations

All pictures show 512 by 512 blocks generated by Iris. *Regions* in this table are ready-made areas with their own biomes, plants and coast. [Regions and Biomes](/iris/studio/33-wizard-regions-biomes#the-ready-made-regions) shows each of them. The *starter biome* is the one biome that belongs to the foundation itself.

| Foundation | Picture | What it contains |
|---|---|---|
| **Blank** | ![Blank: a flat field of grass](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-blank.webp =300x) | "Four starter resources". A flat field of grass on stone, 96 blocks above the sea. One region, one biome, no caves, trees or water. It has no ores until you change something about the land, see [Deposits](/iris/studio/34-wizard-materials#deposits). For building everything yourself |
| **Rolling hills** | ![Rolling hills: cherry trees, an orange forest, a walled town and a winding river](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-rolling-hills.webp =300x) | "Orchards and redwood foothills". Gentle grass hills with **Golden orchards** and **Redwood foothills**, and a winding river. No caves |
| **Desert** | ![Desert: pale dunes with a walled town beside a lake](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-desert.webp =300x) | "Sand dunes over sandstone". Dunes with **Oasis country** and **Painted mesas**. Caves with pillars, very little rain |
| **Frozen** | ![Frozen: white mountains, a snowy forest and ice on the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-frozen.webp =300x) | "Glaciers and packed ice". Snow ridges with **Blue ice fields** and **Winter pines**. Caves, a mountain stream, an ocean with shores |
| **Volcanic** | ![Volcanic: dark ridges around a sea of lava](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-volcanic.webp =300x) | "Basalt ridges and lava basins". Dark ridges with overhanging rock, **Cinder highlands** and **Magnetic badlands**. The ocean is lava. Magma tubes underground |
| **Archipelago** | ![Archipelago: wooded islands with wide beaches](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-archipelago.webp =300x) | "Sandy islands and deep ocean". Mostly water, with small islands. **Coral keys**, **Bamboo headwaters** and **Willow floodplain**, tidal caves at the coast |
| **Standard Overworld** | ![Standard Overworld: a pink and an orange forest between two bays](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-standard-overworld.webp =300x) | "Five climates and carved valleys". The closest to a normal Minecraft world: **Golden orchards**, **Redwood foothills**, **Willow floodplain**, **Alpine divide**, **Bamboo headwaters**, caves, rivers, an ocean with shores and extra trees |
| **Continental** | ![Continental: a coast with tall trees and a river that passes a walled town](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-continental.webp =300x) | "Vast landmasses and coasts". Large continents and large oceans with **Alpine divide**, **Redwood foothills**, **Painted mesas** and **Willow floodplain**. Caves, river deltas |
| **Skylands** | ![Skylands: meadows floating over low hills](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-skylands.webp =300x) | "Floating meadows over low hills". Low hills with islands in the sky above them. **Windcut spires** and **Bloomspire groves**. No ocean and no caves |
| **Cavernous** | ![Cavernous: mushroom land with a field of blue and white crystals, the roof cut away](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-cavernous.webp =300x) | "Pillar halls and a vaulted roof". A world with a rock roof over the land. **Giant mushroom beds**, **Amethyst terraces** and **Magnetic badlands**, moss on deepslate, mushroom caves |
| **Tropical** | ![Tropical: jungle, beaches and a town by the sea](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-tropical.webp =300x) | "Jungle canopy and warm shores". Islands and peninsulas with **Bamboo headwaters**, **Coral keys**, **Cinder highlands** and **Willow floodplain**. High jungle trees, wide beaches, much rain, rivers and caves |
| **Fantasy** | ![Fantasy: pink trees on high land between two bays](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-fantasy.webp =300x) | "Pink trees, ledges and spires". Steep land with overhanging rock. **Bloomspire groves**, **Windcut spires**, **Magnetic badlands** and **Amethyst terraces**, cherry trees, moss on calcite, caves |
| **Underworld** | ![Underworld: crimson land around lava](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-underworld.webp =300x) | "Emberbark, soul glass and lava". A Nether of your own: lava instead of water, a rock roof, and four regions that only this foundation has. Magma tubes |
| **End** | ![End: a round island with winding arms and six dark pillars in the middle](https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-end.webp =300x) | "Spires and rings over the void". Islands over nothing, from Y -128 to 447. **Galaxy** is the main island with the six pillars for the dragon fight. Around it lie **Helix Reach**, **Violet Groves**, **Shattered Hours**, **The Orrery** and **The Organ**, and small islands of the starter biome. No sea, no caves and no ores |

The start values that differ most:

| Foundation | Land above sea level | Land chance | Terrain scale | Ground and rock | Regions / biomes |
|---|---|---|---|---|---|
| **Blank** | 96 to 96 | 0.625 | 1 | grass block, stone | 1 / 1 |
| **Rolling hills** | 3 to 32 | 0.68 | 1 | grass block, stone | 3 / 13 |
| **Desert** | 4 to 42 | 0.94 | 1 | sand, sandstone | 3 / 18 |
| **Frozen** | 10 to 78 | 0.68 | 1 | snow block, stone | 3 / 18 |
| **Volcanic** | 8 to 116 | 0.68 | 1 | basalt, blackstone | 3 / 20 |
| **Archipelago** | 1 to 27 | 0.31 | 0.48 | sand, stone | 4 / 28 |
| **Standard Overworld** | 2 to 36 | 0.68 | 1 | grass block, stone | 6 / 46 |
| **Continental** | 4 to 68 | 0.83 | 2.6 | grass block, stone | 5 / 39 |
| **Skylands** | 3 to 14 | 1 | 1 | grass block, stone | 3 / 12 |
| **Cavernous** | 6 to 31 | 1 | 1 | moss block, deepslate | 4 / 30 |
| **Tropical** | 1 to 49 | 0.57 | 0.81 | grass block, stone | 5 / 36 |
| **Fantasy** | 18 to 108 | 0.68 | 1.6 | moss block, calcite | 5 / 30 |
| **Underworld** | 1 to 43 | 0.54 | 1 | crimson nylium, netherrack | 5 / 43 |
| **End** | Islands at Y 52 to 84 | None | 1 | end stone, end stone | 7 / 7 |

The heights are those of the starter biome. The ready-made regions bring mountains, valleys and trees of their own. If you add one to **Blank**, its starter biome changes from the flat field to gentle hills, 3 to 32 blocks above the sea. [Geography](/iris/studio/32-wizard-geography) explains **Land chance** and **Terrain scale**.

### What happens to your settings when you change the foundation

<div class="studio-demo">
<p><strong>Change the foundation and keep your own sea level</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/foundation-editor.webm" aria-label="Raising the sea level to 80, choosing Tropical and then Frozen, and finding the sea level of 80 unchanged" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **World settings** and type `80` in **Sea level**.
2. Open **Foundation** and click **Tropical**, then **Frozen**. The picture changes each time.
3. Open **World settings** again. **Sea level** is still 80, because you set it yourself.
4. Look at the picture. The green land lies between Y 90 and Y 158. That is 10 and 78 blocks above your sea, and those two heights come from **Frozen**.

You can change the foundation at any time. Studio treats your settings in three ways:

| | Settings |
|---|---|
| Always replaced | **Low offset** and **High offset** in [Geography](/iris/studio/32-wizard-geography), **Starter surface**, the chosen ready-made regions and the land biomes you switched off in them |
| Replaced only if you never changed them | **Floor**, **Ceiling**, environment, **Sea level**, the heights of floating islands, **Terrain scale**, **Land chance**, **Rainfall**, **Base rock**, the fluid of the ocean, rivers and their templates, ocean and shore, caves and their type, the extra trees |
| Never touched | Everything in **Project**, **Generator seed**, **World seed**, your own regions and biomes, your choice of deposits, your structures |

Choose the foundation first and set the heights afterward, then nothing you typed gets replaced.

### Use an existing ZIP

**Use an existing ZIP** lets you choose a pack from your computer, a file that ends in `.zip` or `.iris`. Studio opens it in the workspace, closes the design steps and drops the design you were making. If you close the file window without choosing a file, nothing changes.

Use it when you already have a pack, from a friend or from an earlier export. [Projects and templates](/iris/studio/44-projects-templates) shows the other ways to open one.
