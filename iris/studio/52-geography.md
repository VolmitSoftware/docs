---
title: "Iris Studio: Geography"
description: "Decide how large continents, regions and biomes are, which biomes a region has, how high the land rises and where the world ends"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, geography, regions, biomes, terrain, world height"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Geography** is the editor for the layout of your world: how much of it is land, how large the regions and biomes are, which biomes live next to each other and how high they rise. It edits the same values as the [project wizard](/iris/studio/32-wizard-geography) and many more.

It is a tab below **Design** of three kinds of files: the dimension, a region and a biome. Click **Pack** at the top of the list on the left, open **Dimension**, **Regions** or **Biomes**, choose an entry and click **Design**, then **Geography**. A click on a place in the [map](/iris/studio/50-maps#from-the-map-to-the-settings) followed by **Edit in Pack** leads there, too.

## The parts of the editor

![The Geography tab of a dimension with eleven numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/geo-screen.webp)

| | Name | What it does |
|---|---|---|
| 1 | List | Everything in the pack, sorted by kind. What you choose here decides what the editor shows |
| 2 | **Geography**, **Materials**, **Water** | The three editors of a dimension. [Materials](/iris/studio/53-palettes) has the blocks of the ground, [Water](/iris/studio/60-hydrology) the rivers and ponds |
| 3 | **Create region** | Makes a [new region](#add-a-region). A region has **Create biome** in this place |
| 4 | **Fit map** | Goes back to the start position of the small map |
| 5 | **Save as template** | Keeps this file as a [template](/iris/studio/44-projects-templates) for other projects |
| 6 | Map | A piece of 3,072 by 3,072 blocks. Scroll to zoom, hold the middle mouse button and drag to move |
| 7 | **Name** | The name people read, here and in the game. The file keeps its own name |
| 8 | Legend | The regions or biomes in view and their share. Click one to open it |
| 9 | **Regions** | Which regions the world has, and how much of each |
| 10 | **World settings**, **Geography** | Build limits, switches and the size of everything |
| 11 | **Show in Views** | Opens the large [map](/iris/studio/50-maps). For a biome it opens its [materials](/iris/studio/53-palettes) |

The dimension, a region and a biome each have their own settings. This page takes them in that order.

## Land and sea

<div class="studio-demo">
<p><strong>Turn a continent into islands</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/geo-land-editor.webm" aria-label="Typing a smaller land chance in Geography, looking at the Biomes map and undoing the change" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack → Dimension** and click **Design**, then **Geography**.
2. Scroll down in the panel on the right to the group **Geography**.
3. Type `0.35` in **Land chance** and press `Enter`.
4. Click **Show in Views** and choose the layer **Biomes**. The seas have joined and the land has broken into islands.
5. Press `Ctrl` + `Z` to take it back.

| **Land chance** `0.35` | `0.68` | `0.95` |
|---|---|---|
| ![Islands in a wide sea](https://media.volmitsoftware.com/iris-assets/studio/world/geo-land-chance.webp) | ![Land with several seas](https://media.volmitsoftware.com/iris-assets/studio/world/geo-dim-start.webp) | ![Almost only land](https://media.volmitsoftware.com/iris-assets/studio/world/geo-land-chance-high.webp) |

**Land chance** decides how much sea there is. **Continent zoom** decides whether that sea is one ocean or a hundred bays.

| **Continent zoom** `6` | `18` |
|---|---|
| ![Seas of a medium size](https://media.volmitsoftware.com/iris-assets/studio/world/geo-dim-start.webp) | ![Fewer and larger pieces of land and sea](https://media.volmitsoftware.com/iris-assets/studio/world/geo-continent-zoom.webp) |

**Continental style** is the pattern that draws the coast. The start value gives long, broken coasts with bays and straits. `SIMPLEX` gives round shapes, so with the same amount of land you get many round seas:

| **Continental style** `NOWHERE_CELLULAR` | `SIMPLEX` |
|---|---|
| ![Bays and straits](https://media.volmitsoftware.com/iris-assets/studio/world/geo-dim-start.webp) | ![Many round seas in one large piece of land](https://media.volmitsoftware.com/iris-assets/studio/world/geo-coast-style.webp) |

> A sea needs sea biomes. A region without any keeps its land biomes under the water line, so look at its **Sea biomes** when an ocean looks wrong.
{.is-info}

## The size of regions and biomes

A **zoom** makes a pattern larger. At 2 every patch is twice as wide as at 1, at 0.5 half as wide. The share of each region or biome stays about the same. In a world made from a template, a region is a few hundred blocks wide and a land biome about a hundred.

| **Region zoom** `8` | `2.5` | `8` with **Region style** `SIMPLEX` |
|---|---|---|
| ![Large regions with frayed borders](https://media.volmitsoftware.com/iris-assets/studio/world/geo-dim-start-regions.webp) | ![Many small regions](https://media.volmitsoftware.com/iris-assets/studio/world/geo-region-zoom.webp) | ![Smooth islands of two regions inside a third](https://media.volmitsoftware.com/iris-assets/studio/world/geo-region-style.webp) |

The style decides who meets whom, too. `SIMPLEX` moves gently from low to high values, so the region in the middle of the list surrounds the others. The start value jumps from one value to another, and every region can touch every other.

| **Biome zoom** `0.4` | `1` | **Land zoom** `3` |
|---|---|---|
| ![Many small biomes](https://media.volmitsoftware.com/iris-assets/studio/world/geo-biome-zoom.webp) | ![Biomes of a medium size](https://media.volmitsoftware.com/iris-assets/studio/world/geo-dim-start.webp) | ![Large biomes, with the same coast](https://media.volmitsoftware.com/iris-assets/studio/world/geo-land-zoom.webp) |

A player walks about 4 blocks in a second. A biome that is 100 blocks wide is behind them in half a minute, so small zooms make a busy world and large ones a calm world. Keep regions several times larger than their biomes, or the biomes of one region never get to stand next to each other.

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Land chance** | Share of the world that is land, 0 to 1 | 0.68 | Lower gives islands, higher gives one continent. 1 leaves out the sea |
| **Continent zoom** | Size of land and sea | 6 | Higher makes continents and oceans larger. Regions and biomes keep their size |
| **Region zoom** | Size of the regions | 8 | Higher keeps one climate for longer |
| **Biome zoom** | Size of all biomes | 1 | Multiplies the next two and the zooms of each region |
| **Land zoom** | Size of the land biomes only | 1 | Forests and plains grow, the sea stays |
| **Sea zoom** | Size of the sea biomes only | 1 | Oceans of one kind get larger |
| **Region style** | The [noise](/iris/studio/01-concepts#noise) that draws the regions | CELLULAR_IRIS | Changes the shape of their borders and which regions meet |
| **Continental style** | The noise that draws the coast | NOWHERE_CELLULAR | Changes the shape of continents |
| **Cave biomes** | The noise that spreads the cave biomes | CELLULAR_IRIS | Changes the shape of cave areas |

The start values are those of the templates. **Terrain scale** in the [project wizard](/iris/studio/32-wizard-geography) multiplies the first one. **Blank** starts with 1 in every zoom. All zooms go from 0.0001 to 512. The [noise atlas](/iris/studio/68-noise-atlas) shows what each style looks like.

## Regions and their shares

The list **Regions** decides which regions exist. A region that is not in this list never appears in the world, even when its file is in the project.

| Name | What it does |
|---|---|
| **Add regions** (plus) | Adds a region of the project to the list |
| **Edit regions list** (pencil) | Opens the list on the tab **Settings** |
| Name of a region | Opens the region |
| Number after **×** | The [weight](/iris/studio/01-concepts#rarity-and-weight) of the region, 1 to 1,000 |
| **Use rarity for regions 1** (arrow) | Removes the weight again. Appears once an entry has one |
| **Move up** | Moves the entry up in the list |
| **Remove** | Takes the region out of the world. Its file stays in the project |

A list works in one of two ways, and the line below it says which one:

- **By rarity.** Every region brings its own **Rarity**. This is how a list starts. A rarity of 2 gives half as much land as a rarity of 1.
- **By weight.** As soon as one entry has a number, all of them count by weight and rarity is ignored. Entries without a number count as 1.

| All three regions equal | **Starter** with a weight of 4 |
|---|---|
| ![Three regions of about the same share](https://media.volmitsoftware.com/iris-assets/studio/world/share-start.webp) | ![One region covers most of the map](https://media.volmitsoftware.com/iris-assets/studio/world/share-weight.webp) |

With the weights 4, 1 and 1, **Starter** gets four of six parts, about 67 % of the land. The legend shows the share in the visible piece, which differs a little from place to place.

**The order matters too.** The noise that draws the regions gives each place a number from low to high, and the list is spread over these numbers from the first entry to the last. With the start style the borders stay the same and the regions trade places:

| **Starter**, **Golden orchards**, **Redwood foothills** | **Redwood foothills** first |
|---|---|
| ![Three regions](https://media.volmitsoftware.com/iris-assets/studio/world/share-start.webp) | ![The same borders with the regions in other places](https://media.volmitsoftware.com/iris-assets/studio/world/share-order.webp) |

With a smooth **Region style** such as `SIMPLEX`, entries that stand next to each other in the list are neighbors in the world. Put a cold region beside a mild one there and keep it away from the desert.

### Add a region

<div class="studio-demo">
<p><strong>Create a region and give it more land</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/geo-region-editor.webm" aria-label="Creating the region Pine Coast with a taiga biome and a cold climate and raising its weight" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Geography** of the dimension and click **Create region**.
2. Type `Pine Coast` in **Name**.
3. Click **First land biome** and choose **Tundra Taiga**. The region needs at least one land biome.
4. Choose **Polar** under **Rainfall and ponds**.
5. Click **Create region**. Its own page opens.
6. Go back to the dimension and type `3` in the number behind the region.

The biome is shared, not copied. When you change **Tundra Taiga** later, it changes in every region that uses it.

## A region

![The settings of a region](https://media.volmitsoftware.com/iris-assets/studio/world/geo-region-screen.webp)

Open it with **Pack → Regions → the region → Design → Geography**. **Land**, **Sea** and **Cave** above the map choose which of its biomes the map shows. **Create biome** makes a [new biome](#create-a-biome) for this region.

The four lists hold the biomes. They have the same buttons, weights and order as the list of regions. The plus of a list adds a biome the project already has. **Create biome** at the bottom of that list makes an empty one: give it a name, choose what it starts with, and it joins the list.

| List | Where these biomes appear | If it is empty |
|---|---|---|
| **Land biomes** | On dry ground | Not possible, a region keeps at least one |
| **Sea biomes** | Below the sea level | Land biomes continue under the water |
| **Shore biomes** | On the strip between land and sea | The coast has no beach |
| **Cave biomes** | On walls, floors and ceilings below the ground | Caves are bare rock |

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Rarity** | How seldom the region is, 1 to 128 | 1 | 2 gives half as much land. Has no effect when the list in the dimension uses weights |
| **Land biome zoom** | Size of its land biomes | 3 to 4.5 in a template, 1 in a region you create here | Multiplies **Biome zoom** and **Land zoom** of the dimension |
| **Sea biome zoom** | Size of its sea biomes | 3 to 6 in a template, 1 in a region you create here | As above, with **Sea zoom** |
| **Shore biome zoom** | Size of its shore biomes | 1 | Higher gives long stretches of one kind of beach |
| **Cave biome zoom** | Size of its cave biomes | 1 | Higher gives larger caves of one kind |
| **Shore width** | Smallest width of the beach in blocks, 0 to 64 | 0 | Higher keeps a beach on steep coasts, too |

| **Land biome zoom** `1` | `3` | `9` |
|---|---|---|
| ![Small patches of four biomes](https://media.volmitsoftware.com/iris-assets/studio/world/region-land-small.webp) | ![Patches of a medium size](https://media.volmitsoftware.com/iris-assets/studio/world/region-start.webp) | ![Large areas of one biome](https://media.volmitsoftware.com/iris-assets/studio/world/region-land-large.webp) |

| **Shore width** `0` | `24` |
|---|---|
| ![A coast with narrow beaches](https://media.volmitsoftware.com/iris-assets/studio/world/shore-start.webp) | ![The same coast with wide beaches](https://media.volmitsoftware.com/iris-assets/studio/world/shore-wide.webp) |

With a width of 0 the height of the land decides alone: the shore begins one block below the sea and ends a few blocks above it. Where the coast is steep, that strip is a block or two wide.

### Local climate

**Temperate**, **Tropical**, **Polar**, **Arid** and **Volcanic** set the two numbers below them. They work on water, not on the temperature of the Minecraft biome.

| Button | **Rainfall** | **Pond density** |
|---|---|---|
| **Temperate** | 1 | 1 |
| **Tropical** | 1.65 | 2.3 |
| **Polar** | 0.4 | 0.25 |
| **Arid** | 0.11 | 0.16 |
| **Volcanic** | 0.05 | 0 |

More rain gives more and larger streams, and a higher pond density gives more ponds. Both work only when the dimension has water switched on. The tab [Water](/iris/studio/60-hydrology#rules-for-one-region-or-biome) has the other water rules of a region.

### Land from another dimension

The field **Land** below **Rarity** says where the land of a region comes from. **Iris** means your biomes. Every other entry is a dimension, and the region becomes a piece of it: with its hills, water, caves and biomes.

<div class="studio-demo">
<p><strong>Give a region the land of the Overworld</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/land-dimension-editor.webm" aria-label="Choosing the Overworld as the land of the region Golden orchards, moving Bend and widening Border" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open a region and click **Land**.
2. Choose **Overworld**.
3. Move **Bend** to the left when the Iris side should give way, to the right when this land should.
4. Type in **Border** over how many blocks both sides bend.

The biome lists, their sizes and the climate go away, because this land brings its own. Undo brings them back, and so does choosing **Iris** again.

![The settings Land, Bend and Border of a region with Overworld land](https://media.volmitsoftware.com/iris-assets/studio/world/land-dimension.webp)

| | Name | What it does | Start |
|---|---|---|---|
| 1 | **Land** | The dimension the land comes from | Iris |
| 2 | **Bend** | Which side takes the height difference at the border, 0 to 1 | 0.5 |
| 3 | **Border** | How many blocks from the border each side bends, 16 to 512 | 96 |

In a project from a [paired server](/iris/studio/70-connect-server) the list shows the dimensions of that server with all its datapacks and mods. In other projects it shows those of Minecraft and of the [mods in the project](/iris/studio/57-blocks-mods). **Incomplete** behind a dimension means that the mods named there keep parts of its ground in their code. Iris refuses such a dimension.

The map and the 3D view show the terrain, the water, the caves and the biomes of that land. Trees, plants, ores and villages are placed by the game, so you see them on a server and not here. In the browser, 3D is an estimate: heights and biomes are right, the ground has the blocks that its biome usually has, and the caves of that land are missing.

Studio never saves this land in your project. Exports and folders hold only the name of the dimension, and [48b - Datapack Land](/iris/48b-datapack-land) says what the server needs.

## A biome

![The settings of a biome with its terrain on the left](https://media.volmitsoftware.com/iris-assets/studio/world/geo-biome-screen.webp)

Open it with **Pack → Biomes → the biome → Design → Geography**. The preview on the left builds the biome on its own. A biome of islands opens at the nearest region with land. **Preview Layers**, **Preview Height map**, **Preview Rivers map** and **Preview 3D terrain** switch it, **Next sample** shows another piece of land, **Fit preview** shows the whole piece again and **Save preview PNG** saves the picture. The camera works as in [3D world](/iris/studio/51-world-3d).

### Terrain offsets

A biome says how high its land is. It names a [generator](/iris/studio/01-concepts#generator), which has the shape of the hills, and two numbers: the lowest and the highest ground, counted from the sea level.

| **Min** 3, **Max** 32 | **Min** 3, **Max** 90 | **Min** 28, **Max** 32 |
|---|---|---|
| ![Rolling hills](https://media.volmitsoftware.com/iris-assets/studio/world/offset-start.webp) | ![Higher and steeper hills in the same places](https://media.volmitsoftware.com/iris-assets/studio/world/offset-max.webp) | ![A high plateau, almost flat](https://media.volmitsoftware.com/iris-assets/studio/world/offset-min.webp) |

| Setting | What it does | What changes |
|---|---|---|
| **Generator** | Which shape the ground follows | Another generator gives other hills |
| **Min** | Lowest ground in blocks above the sea. A negative number lies under water | Raise it to lift the valleys |
| **Max** | Highest ground | Raise it for mountains. The same number as **Min** gives a flat plain |
| **Edit noise 1** | Opens the [terrain shape](/iris/studio/58-noise) | Width and roughness of the hills. Other biomes with this generator change, too |
| **Add generator** | Adds a second shape on top, from 2 to 8 blocks | The numbers add up. Use a small one for bumps on a wide hill |

The shape uses the whole range: its lowest places reach **Min** and its highest places **Max**. Where two biomes meet, Iris blends their heights, so there is no wall between a plain and a mountain. A large difference needs a wide blend, which you set in the [generator](/iris/studio/58-noise). [Biomes](/iris/13-biomes#height-generators) in the Iris guide has the details.

Overhanging rock and arches are the setting `terrain3D` of a biome, on its tab **Settings**. [Volumetric terrain](/iris/47-volumetric-terrain) explains the values.

### The other settings of a biome

| Setting | What it does | Start |
|---|---|---|
| **Vegetation and objects** | Plants, trees and rocks of this biome. **Add ground cover** offers **Wildflowers**, **Forest ferns**, **Mushrooms**, **Desert scrub**, **Meadow grass** and **Crimson roots**. Each tree or rock has a row with its chance; click it to change where it stands. [Vegetation](/iris/studio/37-wizard-vegetation) explains the plants, [Objects](/iris/studio/54-objects#place-an-object-in-a-biome) the placements | none |
| **Rarity** | How seldom it is in the lists of its regions, 1 to 512 | 1 |
| **Biome** | The Minecraft biome players are in: weather, color of grass and water, and which animals the game adds | `the_void` |
| **Vanilla biome** | The biome that structures of Minecraft check before they appear, such as a desert temple | Same as **Biome** |
| **Caves** | Caves that only this biome has | none |
| **Children** | Biomes that appear as islands inside this one, such as a clearing in a forest. In a cave biome the list is called **Rooms** | none |
| **Shrink** | Size of the children, compared with this biome. Higher gives smaller patches. Appears with the first child | 1.5 |
| **Child** | The noise that places the children | CELLULAR_IRIS |
| **Local climate** | As for a [region](#local-climate). The biome wins over its region | |

### Create a biome

<div class="studio-demo">
<p><strong>Create a biome in a region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/geo-biome-editor.webm" aria-label="Creating the biome Amber Mesa from the Badlands start and looking at it in its region" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Geography** of a region and click **Create biome**.
2. Click **Badlands**. The form fills in and the preview shows a sandstone mesa.
3. Type `Amber Mesa` in **Name**.
4. Click **In region** to see it between the other biomes of the region.
5. Click **Create biome**. Studio writes the biome with its generator and plants, and adds it to the region.

![The Create biome dialog](https://media.volmitsoftware.com/iris-assets/studio/world/geo-new-biome.webp)

| Field | What it does |
|---|---|
| **Forest**, **Meadow**, **Swamp**, **Jungle**, **Tundra**, **Badlands**, **Ash fields** | Fill in the whole form. Change what you like afterwards |
| **Biome only**, **In region** | Shows the biome alone or mixed with the others |
| **Name** | Its name. Studio makes the name of the file from it |
| **Land region** | The region that gets it |
| **Terrain** | The shape, see the table below |
| **Elevation shift** | Moves the whole biome up or down. **Align height** matches the middle of its heights to its neighbor. That can push the low parts of a tall biome below the sea, so look at the preview. The button beside it goes back to 0 |
| **Surface layers** | Blocks of the ground |
| **Climate** | Rain and ponds, as in [Local climate](#local-climate) |
| **Minecraft biome** | Weather and colors |
| **Object** | A tree, bush or rock that Studio builds for it |
| **Ground cover** | Small plants |
| **Underground** | Caves below this biome |
| **Water policy**, **Fluid profile**, **Water plants** | Rules for [rivers and ponds](/iris/studio/60-hydrology#rules-for-one-region-or-biome) here |

| **Terrain** | Blocks above the sea |
|---|---|
| **Low meadow** | 2 to 6 |
| **Dunes** | 4 to 24 |
| **Rolling hills** | 3 to 32 |
| **Mesa** | 12 to 68 |
| **Mountain range** | 18 to 136 |
| **River valley** | -5 to 22 |
| **Coastal cliffs** | -7 to 56 |

The line under **Elevation shift** compares the heights, for example **Terrain Y 75–131 · Rolling hills Y 66–95**. A difference of more than about 60 blocks makes a steep edge between two biomes.

## World settings

### Build limits

**Build limits** sets the lowest and the highest block of the world and the height of the sea. Click the line in the dimension to open the dialog.

![The Build limits dialog](https://media.volmitsoftware.com/iris-assets/studio/world/geo-limits.webp)

| Setting | What it does | Start |
|---|---|---|
| **Standard**, **Classic**, **Deep**, **Tall** | Floor and ceiling at once: -64 to 320, 0 to 256, -256 to 320, -64 to 512 | **Standard** |
| **Floor** | The lowest height. A lower floor gives room for deep caves | -64 |
| **Ceiling** | The first height above the world. With 320 the highest block is at Y 319 | 320 |
| **Sea level** | The height of the water surface | 63 |
| **Use full height for teleportation** | Lets portals and chorus fruit use the whole height | on |
| **Logical height** | The same as a number of blocks from the floor, for a lower limit | 384 |

**Floor** and **Ceiling** go in steps of 16. When the sea level lies outside the new limits, **Fit sea level** brings it back in. Click **Apply limits** to save the values.

> Iris reads the floor, the ceiling, the logical height and **Environment** when it creates a world. Decide on them before you make the world for your players. A world that already exists keeps what it has.
{.is-warning}

A taller world has more blocks to generate, store and send to players. Use the height you need for your highest mountains plus the trees on top of them.

Every biome counts its height from the sea level. When you raise the sea by 10 blocks, all land rises by 10 blocks with it, and the coasts stay where they are. To put land under water, lower the **min** and **max** of a [biome](#terrain-offsets) or the **Land chance** of the dimension. A lower sea leaves more room for mountains below the ceiling, and a higher sea more room for caves.

### The switches

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Choose environment** | **NORMAL**, **NETHER**, **THE_END** or **CUSTOM** | **NORMAL** | Sky, light, beds and raids follow that Minecraft dimension. The terrain stays the same |
| **Decorate** | Whether plants grow | on | Off removes grass, flowers and water plants. Trees and other objects stay |
| **Carving enabled** | Whether Iris digs caves | on | Off fills every cave, also those of single biomes. See [Caves](/iris/studio/62-cave-explorer) |

## How exact the small map is

The line below the map begins with **Exact** and ends with the seed. **Exact** means that every border lies where Iris puts it in the game. The map shows regions and biomes only, without rivers. [Sketch or exact](/iris/studio/50-maps#sketch-or-exact) explains the maps that Studio has to sketch.

## Everything in the game

- [Dimensions](/iris/11-dimensions), [Regions](/iris/12-regions) and [Biomes](/iris/13-biomes) in the Iris guide explain what the game does with these values.
- Settings with all their limits: [dimensions](/iris/studio/settings/dimensions), [regions](/iris/studio/settings/regions), [biomes](/iris/studio/settings/biomes).
