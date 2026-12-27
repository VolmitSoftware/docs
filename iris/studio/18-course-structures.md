---
title: "Course 8: Buildings and Structures"
description: "Bring in a building of your own, put it at an exact spot and spread stone circles and dungeons over the land"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris, iris-studio, course, structures, objects, dungeon"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---
Something to find makes people explore. In this lesson Pine Coast gets a wooden lookout in the highlands, one more lookout at a spot you choose, stone circles in the meadow and crypts in the rock.

![Finished land: a circle of standing stones in a meadow with patches of flowers, near the beach](https://media.volmitsoftware.com/iris-assets/studio/course2/structures-done.webp)

## The words you need

- **Object**: a build saved as one piece, in a file ending in `.iob`. The lookout of this lesson is one.
- **Structure**: a place made of several objects that Iris arranges, such as a stone circle or a dungeon. No two of them look the same.
- **Placement**: the rule that says where and how often something appears.
- **Candidate**: a spot where a structure may stand. Iris still looks at the ground there and moves on to another spot close by if it is too steep or under water.

| You want | Use |
|---|---|
| The same build again and again, scattered | An object with a placement in a biome |
| One build at one exact spot | A fixed object in the dimension |
| A village, a ruin, a dungeon that is different every time | A structure |

## Bring in a building of your own

Studio takes `.schem` files, `.nbt` files of a structure block, and Iris' own format `.iob`. To make one, build something in Minecraft, select it with WorldEdit and save it with `//copy` and `//schem save lookout`. The Iris wand saves `.iob` files, as [Objects](/iris/19-objects#capture-and-save-an-object) shows.

No build at hand? Take the lookout from this lesson. Choose **Overview**, **My templates**, **Browse Iris templates**, **Objects**, type `tower` and click **Tower**. Type `Lookout` in **Name** and click **Add to project**. Then go on with [the next section](#spread-the-lookout-over-the-highlands).

<div class="studio-demo">
<p><strong>Import an object</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-import-editor.webm" aria-label="Choosing the file of a lookout tower, importing it and turning the tower" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Pack**, then **New**, the plus beside **Search pack**, and then **Object**. Choose the file on your computer, here `lookout.schem`.
2. The panel **Import objects** shows the size of the build. Click **Import 1 object**. The tower opens on its tab **Design** and has the name of the file, **Lookout**.
3. Hold the right mouse button on the picture and drag to look at every side.

The object is in your pack now, but no part of the world uses it yet. [Objects](/iris/studio/54-objects#import-your-own-object) explains the panel, and how to import many files at once.

## Spread the lookout over the highlands

<div class="studio-demo">
<p><strong>A rare building that fits the slope</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-place-editor.webm" aria-label="Placing the lookout in the highlands with a chance of 0.005, a spacing of 128 and the mode VACUUM" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Lookout** in **Pack** if it is not open: click **Search pack** and type its name. Click **Design**, then **Place object**, and choose **Highlands**.
2. Type `0.005` in **Chance per chunk** and press Enter. That is one chunk in two hundred.
3. Type `128` in **Spacing** and press Enter. Two lookouts now keep at least 128 blocks between them.
4. Click the small target at the top right of the picture, **Focus changed blocks**. Studio compares the land with and without the towers, and the picture jumps to one of them. This one stands on a steep slope.
5. Hold the right mouse button and drag to the left and a little up, until you see the tower from the side. Its posts on the upper side sink into the slope. If the lower part of the tower is cut off, click **Focus changed blocks** again.
6. Scroll down in the list under **Placement mode** and click **VACUUM**, the name without anything after it. Then click **Add placement**.

### How a building meets a slope

Trees stand on one trunk, so a slope does not matter much. A building has corners. **Placement mode** decides what happens under them. This is the same spot in the finished land with three modes:

| `CENTER_HEIGHT` | `STILT` | `VACUUM` |
|---|---|---|
| ![The tower stands half in the slope, and two of its posts hang in the air](https://media.volmitsoftware.com/iris-assets/studio/course2/fit-center.webp) | ![The tower stands higher. Its trunk reaches down to the slope, and its posts hang in the air](https://media.volmitsoftware.com/iris-assets/studio/course2/fit-stilt.webp) | ![The tower stands on a level step cut into the slope](https://media.volmitsoftware.com/iris-assets/studio/course2/fit-vacuum.webp) |
| Takes the height in the middle. One side can hang in the air and the other can sink in | Stands on the highest point and repeats the lowest blocks down to the ground. This works with full blocks, not with fences | Shapes the land around the building until it fits |
| Trees, bushes, boulders | Towers and houses with solid walls or posts of logs | Buildings with thin posts, houses, walls |

The picture in **Object placement** is a sketch and leaves the shaping of the land out. You see it in Minecraft.

[Object placement](/iris/20-object-placement#mode-values) describes the other modes.

## Put one lookout at an exact spot

A **fixed object** stands at the coordinates you type, on every world made with this dimension. Use it for a spawn building or a landmark.

You need the coordinates of the spot and the height of its ground. Studio shows both:

1. Click **Views**, then **Map**, and choose the layer **Height**, or press `3`.
2. Point at the land. The bar at the bottom shows the biome, **X**, **Z** and, behind **Y**, the height of the ground.
3. Look for a level spot: move the pointer a few blocks to every side, and **Y** should hardly change. A headland above the sea is a good place. Write the three numbers down.

These are the numbers of the finished world with the same seed. Two things are not in them: the rivers, which cut into the land, and the overhangs of a pack with a 3D terrain layer. The browser can only sketch where a river runs, so look at the spot in Minecraft before you rely on it. `F3` shows the coordinates there. The [desktop app](/iris/studio/73-desktop-app) shows the finished land too.

The steps below use X `567` and Z `288` with the ground at Y `95`. Type your own numbers instead.

<div class="studio-demo">
<p><strong>One object, one place</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-fixed-editor.webm" aria-label="Opening the dimension settings, adding an item to staticObjects and typing its position" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Pack**, then **Dimension**, then the tab **Settings**.
2. Type `static` in **Find a setting**. Click **Add** in the row **staticObjects**, then **Add item**.
3. The new entry opens. Studio has filled in the first recipe of your pack as **object**. Click it and choose **Lookout**.
4. Open **position**. Click **Add** in the rows **x**, **y** and **z** and type `567`, `102` and `288`.

> The position is the **middle** of the object, not its foot. The lookout is 15 blocks high, so its middle is 7 blocks above its lowest block. Add 7 to the height of the ground: `95` gives **y** `102`.
{.is-info}

![Finished land: the fixed lookout rises between the pines, with the sea behind it](https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-done.webp)

| Name | What it does | Start with |
|---|---|---|
| **object** | Which object | **Lookout** |
| **position** | Where its middle is. All three are whole numbers | `567`, `102`, `288` |
| **rotation** | Turns it, in degrees. **y** turns it like a door | `0`. `90` is a quarter turn |

A fixed object asks for nothing: no biome, no slope, no water. It replaces whatever is in its way, which is why the height matters. Studio does not draw fixed objects in **3D world**. You see this lookout in Minecraft.

## Stone circles in the meadow

Structures come with many parts, and Studio brings finished ones.

<div class="studio-demo">
<p><strong>A ready-made structure</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/henge-editor.webm" aria-label="Finding the henge in the Iris templates and adding it to the meadow" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Overview**, **My templates**, **Browse Iris templates** and **Structures**.
2. Type `henge` and click **Northern henge**. The list below the picture names everything it brings with it.
3. Click **Leave unassigned** beside **Place in** and choose **Meadow**.
4. Click **Add to project**. The structure opens in **Pack**.

### Decide how many there are

<div class="studio-demo">
<p><strong>Where the stone circles may stand</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/henge-map-editor.webm" aria-label="Opening the placement of the henge, changing the spacing and looking at the land in 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Design** and then **Placement** on the right. If you left the henge, it is under **Pack → Structures**.
2. The map shows your biomes from above, without rivers and lakes. Every orange dot is a candidate, and the line below the map counts them: there are two. Every 32 by 32 chunks hold one candidate at most, and most of them do not lie in a meadow.
3. Type `12` in **Spacing in chunks** and press Enter. Now there are 24 dots, all of them in meadows. Your map may show another piece of land than the picture, and another number of dots.
4. Click a dot, then **View in 3D**. Studio opens the piece of land the dot lies in, 512 by 512 blocks. The dot itself is not marked there.

Use the map to judge how many there are and how far apart they lie. The meadows lie where the finished world has them, but Iris picks its own spots in them, so do not note the coordinates of a dot.

![The placement of a structure with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/structure-panel.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | The map | The candidates in your world | | |
| 2 | **Add placement** | Uses the same structure in one more biome, region or the whole dimension | | |
| 3 | **Spacing in chunks** | Iris divides the world into squares of this size and builds one structure in each | `32`, which is 512 blocks | Smaller gives more structures. Half the number gives about four times as many. When the spacing is larger than the biome, there may be none |
| 4 | **Separation** | The smallest distance between two of them, in chunks. It has to be smaller than the spacing | `8` | Close to the spacing gives an even grid. `0` lets two of them stand side by side |
| 5 | **Anchor** | `SURFACE` starts on the ground, `HEIGHT_BAND` below it, somewhere between **Min height** and **Max height** | `SURFACE` | |
| 6 | **Remove from Meadow** | Takes the structure out of this biome. Its files stay in the pack | | |

| Spacing `32` | Spacing `12` |
|---|---|
| ![The map with two candidates](https://media.volmitsoftware.com/iris-assets/studio/course2/henge-32.webp) | ![24 candidates in the meadows of the map](https://media.volmitsoftware.com/iris-assets/studio/course2/henge-12.webp) |

A stone circle needs fairly level ground. It looks for some near its candidate, and where there is none Iris tries other spots of the square. So a circle can stand up to 10 chunks away from its dot, and a dot without a circle is rare. For the same reason **3D world** in the browser shows the land and not the structure. The [desktop app](/iris/studio/73-desktop-app) shows the finished place with everything on it.

![Finished land: the stone circle at eye level, with broken stones covered in vines between grass and flowers](https://media.volmitsoftware.com/iris-assets/studio/course2/henge-done.webp)

Other structures for a northern coast: **Northern hamlet** (a small village), **Lost outposts** (ruins), **Northern castle** and **Stone gates**. Give big ones a spacing of `40` or more. People stop looking at something they see every minute.

Minecraft adds structures of its own: mineshafts and trial chambers in the rock, shipwrecks at the coast, and villages. The **Vanilla biome** of each biome decides which ones. The pine forest is a `minecraft:taiga` to Minecraft, so a taiga village may stand in it. [Native structures](/iris/22-native-structures-datapacks) shows how to leave some of them out.

## A dungeon under the ground

You can also start a structure of your own from a template. The crypt has stairs that lead down to a few rooms, with chests and a skeleton spawner in the last one.

<div class="studio-demo">
<p><strong>A crypt from a template</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/dungeon-editor.webm" aria-label="Creating a crypt from the template, looking at its rooms and placing it in the whole dimension" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Pack**. If a list of structures is open there, click **Back to Pack** at its top. Click **New**, the plus beside **Search pack**, and then **Dungeon**.
2. Type `Old crypt` in **Name**. Click **Start with**, choose **Crypt** and click **Create**.
3. The crypt opens on its tab **Design**. The two pictures show its kinds of rooms, a rectangle and a cross. **Count** on the right says how many rooms each crypt gets, here 6 to 8.
4. Click the tab **Placement** and then **Add placement**. Choose **Pine Coast**, the dimension. The crypt can now be anywhere on the land.
5. Type `24` in **Spacing in chunks** and press Enter. The line below the map counts the new dots.

**Anchor** stays on `SURFACE`: the way in stands on the ground, and Iris digs the rooms below it. They keep away from the caves of lesson 6.

The browser shows the rooms one by one. In the [desktop app](/iris/studio/73-desktop-app) you see the whole crypt under **Views → Structures**, with the ground cut open above its rooms. [Look into a dungeon](/iris/studio/63-structures#look-into-a-dungeon) shows it, and [Dungeons](/iris/studio/63b-generated-structures#dungeons) explains the settings, such as more floors or a room you built yourself.

## Check your work

- Search for **Lookout** in **Pack** and open it. Its tab **Uses** names **Highlands** under **Used by**.
- **Pack → Structures** lists **Northern henge**, and **Pack → Dungeons** lists **Old crypt**. Both have dots on the map under **Design → Placement**.
- There is no **Project issues** sign at the top right.

Save a ZIP and rename it to `pine-coast-8.zip`.

## Next

The land has things to find. Now it needs life: [creatures and loot](/iris/studio/19-course-creatures).
