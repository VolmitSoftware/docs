---
title: "Course 4: Materials"
description: "Cover Pine Coast with forest floor, sand and bare cliffs, and put rock and ores below"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, course, palettes, layers, ores"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The shape of Pine Coast is done, and the ground still needs its blocks. In this lesson you give the forest a dark floor and the beach its sand, let bare stone show on the cliffs, and fill the rock below with ores.

![Finished land: gray mountains above a forest floor with dark patches, and a sandy bay](https://media.volmitsoftware.com/iris-assets/studio/course/materials-done.webp)

This is the finished land, as Iris builds it. **3D world** in the browser shows the same blocks on its own hills. Only the ores are missing there. You see them in the [desktop app](/iris/studio/73-desktop-app) and in the game. Pictures of the finished land say so in this lesson.

## The words you need

- **Palette**: a list of blocks that Iris picks from.
- **Weight**: how many shares a block gets. Grass with weight 3 and stone with weight 1 make three grass blocks for every stone.
- **Layer**: a palette with a thickness. The layers of a biome lie on top of each other, from the surface down.
- **Base rock**: what lies below the last layer, everywhere in the dimension.
- **Deposit**: a pocket of another block inside the rock, such as coal.

## The forest floor

<div class="studio-demo">
<p><strong>Three layers for the pine forest</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/floor-editor.webm" aria-label="Opening the materials of the pine forest, taking the Forest floor template and giving podzol the weight 5" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** in the tree and then **Pine Forest**. Click the tab **Design**, then **Materials** below it. The picture is a piece of ground, cut open. It is a thin plate, because the only layer is one block of grass.
2. Click **Material templates**, then **Replace with Forest floor**. The ground gets three layers. They read from the top: grass stands above dirt, and dirt above stone.
3. **Layer 1** is open on the right. Type `5` in **Weight** under `podzol` and press Enter.

![The materials of the pine forest with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/course/palettes.webp)

| | Name | What it does |
|---|---|---|
| 1 | The cross-section | The ground from the grass down. Hold the right mouse button and drag to turn it |
| 2 | **Material templates** | Finished stacks of layers. **Replace with** takes yours away, **Append** puts the template below them |
| 3 | The layers | Click one to change it. The arrows above **Min thickness** move it up or down |
| 4 | **Min thickness**, **Max thickness** | How thick the layer is. Iris chooses a number between the two for every place |
| 5 | **Layer zoom**, **Layer noise** | Where the blocks of the layer go: mixed like salt and pepper, or in patches |
| 6 | **Weight** | The shares of each block. Only their ratio counts, and the percentage beside the block is the result |

| Layer | Thickness | Blocks | Why |
|---|---|---|---|
| 1 | 1 | 7 grass, 5 podzol, 1 coarse dirt | What you walk on. Podzol is the dark soil below pines |
| 2 | 2 to 4 | 8 dirt, 2 rooted dirt | Soil. Without it players hit stone with the second block, and trees look planted into rock |
| 3 | 2 to 3 | 5 stone, 1 andesite | The first rock |

Now make the meadow lighter. Click **Meadow** in the tree, then **Design** and **Materials**. Remove `coarse_dirt` and `podzol` from **Layer 1** with the X at the end of their lines. Only grass is left on top. The soil below stays.

### Patches

Podzol and grass are mixed evenly, like salt and pepper. In a real forest the dark soil lies in patches.

<div class="studio-demo">
<p><strong>Podzol in patches</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/patches-editor.webm" aria-label="Setting the layer zoom to 0.5 and the layer noise to SIMPLEX" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Go back to the materials of **Pine Forest**. The rows below the picture are the layers. Click row 1, and **Layer 1** opens on the right.
2. Type `0.5` in **Layer zoom** and press Enter.
3. Click **Layer noise**. Studio opens this setting on the tab **Settings**. There are two lines named `style`. Click **STATIC** in the lower one, which has a small arrow at its end. Type `SIMPLEX` and click it.
4. Click **Design** to go back. The picture shows the patches, and so does **3D world**.

| Finished land with `STATIC` | `SIMPLEX`, **Layer zoom** `5` | `SIMPLEX`, **Layer zoom** `0.5` |
|---|---|---|
| ![Grass and podzol mixed block by block](https://media.volmitsoftware.com/iris-assets/studio/course/patch-static.webp) | ![The edge between a very large field of grass and one of podzol](https://media.volmitsoftware.com/iris-assets/studio/course/patch-5.webp) | ![Patches of podzol as wide as a tree](https://media.volmitsoftware.com/iris-assets/studio/course/patch-05.webp) |

| Name | What it does | Starts with | Another value |
|---|---|---|---|
| **Layer noise** | The pattern that chooses the block | `STATIC` | `STATIC` rolls the dice for every block. `SIMPLEX` makes soft patches |
| **Layer zoom** | The size of the pattern | `5` | `5` gives fields of several hundred blocks. `0.5` gives patches of ten to thirty blocks |

## Sand on the beach

<div class="studio-demo">
<p><strong>A beach of sand and gravel</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/sand-editor.webm" aria-label="Replacing the layers of the beach with the Sandstone template and changing suspicious sand to gravel" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Beach** in the tree, then **Design** and **Materials**. Click **Material templates** and then **Replace with Sandstone**.
2. The second block is `suspicious_sand`, which players brush to find treasure. Click its picture, the small cube before the name. The window **Blocks** opens. Type `gravel` in **Find a block**, click **gravel** and then **Use block**. The pencil in the same line is for other settings of the block.
3. Type `3` in **Weight** under `gravel`.
4. Open the materials of **Sea** in the same way. Click **Material templates** and then **Replace with Reef bed**. The sea floor gets sand, gravel and clay.

Look at the layers of the beach: two to three blocks of sand, and sandstone below. The sandstone has a job. Sand falls when there is nothing below it, and a cave under the beach would swallow it.

## Bare cliffs

Grass does not hold on a cliff. For the highlands you set a limit: where the ground is too steep, Iris leaves the layer out, and the next layer shows.

<div class="studio-demo">
<p><strong>No grass on steep ground</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/slopes-editor.webm" aria-label="Opening the layer settings of the highlands and adding a slope condition with a maximum slope of 3" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the materials of **Highlands**. In **Layer 1**, click the picture of the second block and change it to `stone`. Change the third to `gravel`. Set the three weights to `4`, `3` and `1`.
2. Give this layer patches too: **Layer zoom** `0.5` and **Layer noise** `SIMPLEX`.
3. Click row 1 below the picture and then **Layer settings** at the top right. The layer opens on the tab **Settings**.
4. Type `slopeCondition` in **Find a setting** and click the line. Type `maximumSlope` in **Find a setting** and click that line too. Type `3` in its field and press Enter.
5. Click **Design** and do steps 3 and 4 again for row 2, the soil.
6. Leave row 3 as it is. It is stone, and it covers the ground where the other two are missing. The cliffs are gray in **3D world** too.

| Name | What it does | Starts with | Another value |
|---|---|---|---|
| `maximumSlope` | The steepest ground that still gets this layer: how many blocks the ground rises within three blocks | `10`, which lets every slope through | `1` keeps grass only on nearly flat ground. `3` is 45 degrees. `6` leaves only the steepest walls bare |
| `minimumSlope` | The flattest ground that gets this layer | `0` | `3` makes a layer that appears only on cliffs |

| Finished land without a limit | `maximumSlope` `3` in layers 1 and 2 |
|---|---|
| ![A mountain with grass and stone in patches, also on the steepest walls](https://media.volmitsoftware.com/iris-assets/studio/course/slope-none.webp) | ![The same mountain with gray cliffs and grass on the flat places](https://media.volmitsoftware.com/iris-assets/studio/course/slope-3.webp) |

> Set the limit in both upper layers. With a limit in layer 1 only, the cliffs turn brown, because the dirt of layer 2 shows.
{.is-warning}

## The rock below

Under the last layer of every biome lies the **base rock** of the dimension. It goes down to the bottom of the world, and you see it on cliffs, in caves and whenever you dig. Click **Dimension** in the tree, then **Materials**, to see its two tabs:

| Tab | What it is | Pine Coast |
|---|---|---|
| **Base rock** | The rock between the layers and the bottom of the world | Empty, which means stone |
| **Fluid** | What the sea is made of | Empty, which means water |

Leave both as they are. It is tempting to mix some andesite into the base rock, and it does not look good: Iris chooses one block for each column and uses it from the top to the bottom. Mix rock with deposits instead.

| Finished land with stone, andesite and tuff in **Base rock** | Stone, with andesite as a deposit |
|---|---|
| ![Rock with stripes from top to bottom](https://media.volmitsoftware.com/iris-assets/studio/course/rock-stripes.webp) | ![Gray rock with small patches of light andesite and ores](https://media.volmitsoftware.com/iris-assets/studio/course/rock-pockets.webp) |

## Ores

Iris puts ores into the ground only when you ask for them, so you decide where each one lies.

<div class="studio-demo">
<p><strong>Coal in the hills</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/course/ores-editor.webm" aria-label="Adding a deposit to the dimension, setting its heights and sizes and choosing coal ore" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Dimension** in the tree and then the tab **Settings**.
2. Type `deposits` in **Find a setting** and click the line `deposits`. The list gets a first entry, **Item 1**. Click it.
3. Scroll down and fill in the values for coal from the table below.
4. Click `palette` and then its **Item 1**. Scroll down to the line `block` and click **air** in it. Type `coal_ore` in **Find a block**, click **coal ore** and then **Use block**. Do not skip this: a deposit that keeps `air` cuts holes into the rock.
5. Click **Root** above the list. It closes everything you opened. Click `deposits` again.
6. Click **Duplicate #1**, the two sheets in the line **Item 1**. Open **Item 2**, fill in the values for iron and change the block.
7. Do steps 5 and 6 for diamond and andesite, and duplicate the last entry each time.

| Setting | What it does | Starts with | Coal | Iron | Diamond | Andesite |
|---|---|---|---|---|---|---|
| `minHeight` | The lowest place, counted from the bottom of the world | `1` | `64` | `32` | `1` | `1` |
| `maxHeight` | The highest place | `75` | `192` | `136` | `48` | `192` |
| `minSize` | The fewest blocks in one pocket | `0` | `6` | `3` | `2` | `40` |
| `maxSize` | The most blocks in one pocket | `128` | `16` | `9` | `6` | `100` |
| `maxPerChunk` | The most pockets in one chunk (16 by 16 blocks) | `3` | `12` | `8` | `2` | `5` |
| `minPerChunk` | The fewest pockets in one chunk | `0` | `6` | `4` | `0` | `2` |
| `palette` | The block | `air` | `coal_ore` | `iron_ore` | `diamond_ore` | `andesite` |
| In the game | | | Y 0 to 128 | Y -32 to 72 | Y -63 to -16 | Y -63 to 128 |

> These heights are not the Y of the game. They count from the floor of the world, which is Y -64 here. Add 64 to the Y you want: Y 0 is `64`, Y 128 is `192`.
{.is-warning}

Why these numbers: coal is common and lies high, so players find it in the first hill. Diamonds are rare and deep, so there is a reason to go into the caves. A higher `maxPerChunk` puts more pockets into every chunk. A higher `maxSize` makes each pocket worth more. Ten small pockets are found by many players, and one large pocket makes one player rich.

![Finished land cut open: coal at the top, a little iron, andesite further down and diamonds at the bottom](https://media.volmitsoftware.com/iris-assets/studio/course/ores.webp)

This piece of rock is about 50 blocks wide and lies around Y -10. The black dots are coal, the orange ones iron, the light blue ones diamonds, and the light patches are andesite.

## Check your work

- The tab **Materials** of **Sea** has two layers, and that of each of the other four biomes has three.
- **3D world** shows gray cliffs in the highlands. Click the arrows beside **Seed** until you come to a bay: its beach has sand and gravel.
- In the settings of the dimension, the line `deposits` says **4 entries**. Open each **Item** and its `palette`: the blocks are coal ore, iron ore, diamond ore and andesite, and none is `air`.
- There is no **Project issues** sign at the top right.

Save a ZIP and rename it to `pine-coast-4.zip`.

## Next

The coast is dry above the beach. Bring rivers and lakes to it in [water](/iris/studio/15-course-water).
