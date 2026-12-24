---
title: "Course 8: Buildings and Structures"
description: "Bring in a building of your own, put it at an exact spot and spread stone circles and dungeons over the land"
published: true
date: 2026-12-24T19:10:00.000Z
tags: "iris, iris-studio, course, structures, objects, jigsaw"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---
Something to find makes people explore. In this lesson Pine Coast gets a wooden lookout in the highlands, one more lookout at a spot you choose, stone circles in the meadow and small dungeons in the rock.

![Finished land: a circle of standing stones in a meadow with flowers, beside a stream](https://media.volmitsoftware.com/iris-assets/studio/course2/structures-done.webp)

## The words you need

- **Object**: a build saved as one piece, in a file ending in `.iob`. The boulder from the last lesson is one.
- **Structure**: a place made of several objects that Iris arranges, such as a stone circle or a dungeon. No two of them look the same.
- **Placement**: the rule that says where and how often something appears.
- **Candidate**: a spot where a structure may stand. Iris still looks at the ground there and leaves the spot out if it is too steep or under water.

| You want | Use |
|---|---|
| The same build again and again, scattered | An object with a placement in a biome |
| One build at one exact spot | A fixed object in the dimension |
| A village, a ruin, a dungeon that is different every time | A structure |

## Bring in a building of your own

Studio reads builds in Iris' own format, `.iob`. You can make one from anything you have built in Minecraft: select it with the Iris wand and save it, as [Objects](/iris/19-objects#capture-and-save-an-object) shows. A `.schem` file from another building tool becomes an `.iob` on a server with the command [`/iris object convert`](/iris/19-objects). Studio itself does not open `.schem`, `.litematic` or `.nbt` files.

No build at hand? Take the lookout from this lesson. Choose **Overview**, **My templates**, **Browse Iris templates**, **Objects**, type `watchtowers/tower` and click **Tower**. Type `landmarks/lookout` in **New resource key** and click **Add to project**. Studio opens the file in the tab **Pack**. Then go on with [the next section](#spread-the-lookout-over-the-highlands).

<div class="studio-demo">
<p><strong>Import an object</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-import-editor.webm" aria-label="Opening Objects, naming the object landmarks/lookout, choosing the file and turning the tower" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Objects** in **Views**, or press `O`. Click **Import .iob**.
2. Type `landmarks/lookout` in **Resource key**.
3. Click **Import .iob** and choose the file on your computer. The tower appears with its size and a list of its blocks.
4. Hold the right mouse button on the picture and drag to look at every side.

The file is in your pack now, but no part of the world uses it yet.

## Spread the lookout over the highlands

<div class="studio-demo">
<p><strong>A rare building that fits the slope</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-place-editor.webm" aria-label="Placing the lookout in the highlands with a chance of 0.005, a spacing of 128 and the mode VACUUM" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Views** and **Objects**, then `landmarks/lookout` in the list. Click **Place object** and choose `biomes/highlands.json`.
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

You need the coordinates of a spot in the finished land. The land in the browser is a sketch: it follows your rules, but Iris decides where each hill and each bay lies. So take the numbers from Minecraft, where `F3` shows them, or from the [desktop app](/iris/studio/73-desktop-app).

For Pine Coast you can use a spot that is known already. With the values of this course and the seed `1337` there is a level spot on a headland above the sea, at X `200` and Z `332`. The ground is at Y `84`.

<div class="studio-demo">
<p><strong>One object, one place</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-fixed-editor.webm" aria-label="Opening the dimension settings, adding an item to staticObjects and typing its position" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Pack**, then `pine-coast.json` in the folder `dimensions`.
2. Type `static` in **Find a setting**. Click **Add** in the row **staticObjects**, then **Add item**.
3. Scroll down to the end of **staticObjects**. Studio has filled in your boulder, `clutter/boulder1`, as **object**. Click it and choose `landmarks/lookout`.
4. Open **position**. Click **Add** in the rows **x**, **y** and **z** and type `200`, `91` and `332`.

> The position is the **middle** of the object, not its foot. The lookout is 15 blocks high, so its middle is 7 blocks above its lowest block. Add 7 to the height of the ground: `84` gives **y** `91`.
{.is-info}

![Finished land: the fixed lookout rises between the pines, with the sea behind it](https://media.volmitsoftware.com/iris-assets/studio/course2/lookout-done.webp)

| Name | What it does | Start with |
|---|---|---|
| **object** | Which object | `landmarks/lookout` |
| **position** | Where its middle is. All three are whole numbers | `200`, `91`, `332` |
| **rotation** | Turns it, in degrees. **y** turns it like a door | `0`. `90` is a quarter turn |

A fixed object asks for nothing: no biome, no slope, no water. It replaces whatever is in its way, which is why the height matters. Studio does not draw fixed objects in **3D world**. You see this lookout in Minecraft.

## Stone circles in the meadow

Structures come with many parts, and Studio brings finished ones.

<div class="studio-demo">
<p><strong>A ready-made structure</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/henge-editor.webm" aria-label="Finding the henge in the Iris templates and adding it to the meadow" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Overview**, **My templates**, **Browse Iris templates** and **Structures**.
2. Type `henge` and click **Henge · North**. The list below the picture names the files it brings with it.
3. Click **Leave unassigned** beside **Place in** and choose `biomes/meadow.json`.
4. Click **Add to project**.

### Decide how many there are

<div class="studio-demo">
<p><strong>Where the stone circles may stand</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/henge-map-editor.webm" aria-label="Opening the placement of the henge in Jigsaw replay, changing the spacing and looking at the land in 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Views** and **Jigsaw replay**, or press `J`. Click **Placement** on the right.
2. The map shows a sketch of your biomes from above. It leaves out rivers and lakes. Every orange dot is a candidate, and the line below the map counts them: there is one. Iris tries only one spot in every 32 by 32 chunks, and most of these spots do not lie in a meadow.
3. Type `12` in **Spacing in chunks** and press Enter. Now there are 16 dots, all of them in meadows. Your map may show another piece of land than the picture, and another number of dots.
4. Click a dot, then **View in 3D**. Studio opens the piece of land the dot lies in, 512 by 512 blocks. The dot itself is not marked there.

Use the map to judge how many there are and how far apart they lie. Their places in the finished world are different, because Iris decides where each meadow lies.

![The placement of a structure with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course2/structure-panel.webp)

| | Name | What it does | Starts with | Another value |
|---|---|---|---|---|
| 1 | The map | The candidates in your world | | |
| 2 | **Add placement** | Uses the same structure in one more biome, region or the whole dimension | | |
| 3 | **Spacing in chunks** | Iris divides the world into squares of this size and tries one spot in each | `32`, which is 512 blocks | Smaller gives more structures. Half the number gives about four times as many. When the spacing is larger than the biome, there may be none |
| 4 | **Separation** | The smallest distance between two of them, in chunks. It has to be smaller than the spacing | `8` | Close to the spacing gives an even grid. `0` lets two of them stand side by side |
| 5 | **Anchor** | `SURFACE` stands on the ground, `HEIGHT_BAND` somewhere between **Min height** and **Max height**, the cave choices inside caves | `SURFACE` | |
| 6 | **Remove from meadow** | Takes the structure out of this biome. Its files stay in the pack | | |

| Spacing `32` | Spacing `12` |
|---|---|
| ![The map with one candidate](https://media.volmitsoftware.com/iris-assets/studio/course2/henge-32.webp) | ![Sixteen candidates in the meadows of the map](https://media.volmitsoftware.com/iris-assets/studio/course2/henge-12.webp) |

A stone circle needs fairly level ground. It looks for some near its candidate and stays away if there is none. That is why you will find fewer circles than dots. For the same reason **3D world** in the browser shows the land and not the structure. The [desktop app](/iris/studio/73-desktop-app) shows the finished place with everything on it.

![Finished land: the stone circle at eye level, behind a stream](https://media.volmitsoftware.com/iris-assets/studio/course2/henge-done.webp)

Other structures for a northern coast: `generated/hamlet/northern-hamlet` (a small village), `wild/lost-outposts` (ruins), `generated/castle/northern-castle` and `wild/stone-gates`. Give big ones a spacing of `40` or more. People stop looking at something they see every minute.

Minecraft adds structures of its own: mineshafts and trial chambers in the rock, shipwrecks at the coast, and villages. The **Vanilla biome** of each biome decides which ones. The pine forest is a `minecraft:taiga` to Minecraft, so a taiga village may stand in it. [Native structures](/iris/22-native-structures-datapacks) shows how to leave some of them out.

## A dungeon under the ground

You can also start a structure that you want to change yourself.

<div class="studio-demo">
<p><strong>Rooms that fit together</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course2/dungeon-editor.webm" aria-label="Creating the Basic dungeon from the structure templates and trying another assembly seed" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Views** and **Jigsaw replay**. Click the tab **Structure** at the top right, then **Structure templates**. Choose **Basic dungeon**.
2. Leave `dungeon` in **Structure key** and **Place below ground** on **True**. Click **Create structure**.
3. Click **Textured model** to see the blocks, then **Cutaway**. The upper half goes away, and you look into the rooms.
4. Click **Next seed** (the +). Iris puts the rooms together in another way. The roof is back, so click **Cutaway** again to look inside.

The dungeon belongs to the whole dimension and lies between the heights in **Min height** and **Max height** on its **Placement** tab. This kind of structure is called a **jigsaw**: every room has doors, and only doors that match are joined. [The structure designer](/iris/studio/63-jigsaw) shows how to add your own rooms.

## Check your work

- **Objects** lists `landmarks/lookout`, and **Used by** names `biomes/highlands.json`.
- **Jigsaw replay** lists `generated/henge/northern-henge` and `dungeon`. Both have dots on their **Placement** map.
- There is no **Project issues** sign at the top right.

Save a ZIP and rename it to `pine-coast-8.zip`.

## Next

The land has things to find. Now it needs life: [creatures and loot](/iris/studio/19-course-creatures).
