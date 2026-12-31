---
title: "Iris Studio: Caves"
description: "Look at the caves of a whole region, design rooms, tunnels and pillars, fill them with water or lava and decide where they appear"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris, iris-studio, caves, carving, pillars"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Studio shows what lies below your land and lets you change its shape. It does that in two places:

| Place | What you do there |
|---|---|
| **3D world → Caves** | Look at all caves below one region of 512 by 512 blocks, without the rock around them |
| **Caves** in the tree, key `C` | Shape one kind of cave. The arrow beside **Caves** shows every cave of the pack, and each has a page with its picture and its settings |

Two things make a cave. The **cave** is the shape: rooms, tunnels, pillars, depth and fluids. The [cave biome](/iris/studio/01-concepts#cave) is the look: the blocks of the walls, the plants, the pools and the creatures. Every shape can appear with every look.

## The caves of a region

<div class="studio-demo">
<p><strong>Look at the caves below a region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/cave-region-editor.webm" aria-label="Turning the caves of a region, cutting them open from above and switching to a flat section" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Press `5` for the 3D world and click **Caves** above the land. Hold the right mouse button and drag to turn the picture. Scroll to zoom. Hold the left button and drag to move.
2. Rock is invisible here. What you see is the empty space: mint is air, blue is water, orange is lava.
3. Drag the top number of the **Y** ruler down. The caves above that height disappear and you look into the ones below.
4. Click **Section** for a flat cut that is one block thick. **X**, **Y** and **Z** below it choose the direction, and the ruler on the right moves the cut. **3D** brings the caves back.
5. Click **All** to remove the cuts.

![The caves of a region with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/cave-region-screen.webp)

| | Name | What it does |
|---|---|---|
| 1 | **World**, **Caves** | The land with its rock, or only the caves in it |
| 2 | **X**, **Z**, **Seed** | Which region you see, and the seed of the world |
| 3 | **West region**, **North region**, **South region**, **East region**, **Rivers in this region**, **Refresh region** | The same buttons as [above the land](/iris/studio/51-world-3d#the-parts-of-the-page), and so are **Live region** and **Pop out 3D world** beside them |
| 4 | Rulers **X**, **Y** and **Z** | Cut the picture from any side. Drag one of the two numbers of a ruler |
| 5 | **Fit view**, **3D**, **Section** | Brings all caves into view, and switches between the caves and a flat cut |
| 6 | **Frame selection**, **Perspective**, **All** | Zooms to the part that is left after cutting, draws near caves [larger than far ones](/iris/studio/51-world-3d#turn-move-and-zoom), and removes the cuts |
| 7 | **Opening**, **Water**, **Lava** | The colors |
| 8 | **Save picture** | Saves what you see as an image. The field **Slice at Y** beside it cuts at an exact height |

**No enclosed air or fluid in the loaded terrain.** means that this region has no caves.

The picture also shows the [water settings](/iris/studio/60-hydrology) at work: [grottos](/iris/studio/60-hydrology#coasts-and-caves-with-water), which exist without a cave in the pack, and the pools and streams on cave floors. For the pictures on this page **Enable hydrology** is off, so only the caves of the pack show.

| Cut from above | **Section** |
|---|---|
| ![Caves of a region with the upper part cut away](https://media.volmitsoftware.com/iris-assets/studio/world/cave-region-cut.webp) | ![A flat cut through rock and caves](https://media.volmitsoftware.com/iris-assets/studio/world/cave-section.webp) |

Use this picture to answer the questions a single cave cannot answer: Are there too many? Do they connect? Is there a layer without any? To walk through a cave, go back to **World**, cut the land open and use [**Pick starting block**](/iris/studio/51-world-3d#walk-through-the-land) on its floor.

## Cave design

Click a cave under **Caves** in the tree. Its page opens on **Design**.

![The page of a cave with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/world/cave-design-screen.webp)

| | Name | What it does |
|---|---|---|
| 1 | List | Every cave of the pack, with a picture from above of 128 by 128 blocks, cut open at its height. Some of them are [noise caves](#noise-caves), which have other settings |
| 2 | **New cave** (plus) | Makes a [new cave](#make-a-cave) |
| 3 | **Across X**, **Across Z**, **From above**, **3D cutaway** | How the sample is cut: along the X axis, along the Z axis, level like a floor plan, or as a block you can turn |
| 4 | **Blocks**, **Geometry**, **Biome** | What the sample is painted with |
| 5 | **Shown in** | The biome whose blocks, plants and pools dress the cave |
| 6 | Slider with **Previous slice** and **Next slice** | Moves the cut through the sample, one block at a time |
| 7 | **Shape**, **Limits**, **Fluids**, **Position** | Groups of settings |
| 8 | Settings | The values of the open group |

**Download** below the 3D cutaway saves the sample as a picture or as blocks. The three flat cuts have **Save cave image** at the top left instead.

The sample is a cube of 64 blocks. When it is solid rock, the line **No openings in this sample.** appears. Move the sample under [Position](#position-of-the-sample), or give the cave another depth.

<div class="studio-demo">
<p><strong>Look at one cave from all sides</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/cave-design-editor.webm" aria-label="Turning a cave, showing it across X, moving the cut, switching to plain colors, showing it from above and moving the level" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. **3D cutaway** opens first. Turn it with the right mouse button.
2. Click **Across X**. You see one wall of the cut, which is the best view for heights.
3. Drag the slider to move the cut through the rock.
4. Click **Geometry**. Rock, openings, pillars and fluids now have plain colors, and the line below counts their blocks.
5. Click **From above** for the floor plan. It shows how pillars stand and where tunnels leave. The slider now sets the height of the cut.

| **Across X**, **Blocks** | **Across X**, **Geometry** | **From above**, **Geometry** |
|---|---|---|
| ![A wall of the cave with its blocks](https://media.volmitsoftware.com/iris-assets/studio/world/cave-across.webp) | ![The same wall in plain colors](https://media.volmitsoftware.com/iris-assets/studio/world/cave-geometry.webp) | ![The floor plan of the cave](https://media.volmitsoftware.com/iris-assets/studio/world/cave-above.webp) |

**Biome** paints the biomes of the sample. That helps with caves that have a biome of their own.

### See the cave with its plants and pools

**Shown in** starts with a biome that uses this cave, or with **Cave map** when the whole dimension uses it. Choose another biome to see the same shape with other walls, plants, objects and pools. The look itself belongs to the biome: open the cave biome under **Biomes** in the tree and change its blocks on [Materials](/iris/studio/53-palettes), its plants on [Geography](/iris/studio/52-geography#a-biome) and its pools on [Water](/iris/studio/60-hydrology#cave-pools-and-crevasses-of-one-biome).

## Make a cave

<div class="studio-demo">
<p><strong>Give a dimension its first caves</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/world/cave-new-editor.webm" aria-label="Clicking the plus beside Caves, naming the cave, choosing the start Pillar halls, adding it to the dimension and looking at it below the land" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Caves** in the tree.
2. Type `Amber halls` in **Name**. Click **Start with** and choose **Pillar halls**.
3. Click **Create**. The page of the cave opens. The cave exists now, and nothing uses it yet.
4. Click **Dimension** in the tree and scroll down to **Caves** on the tab **Geography**. Click the plus beside it and choose **Amber halls**. **Cave mode** below it stays on **ADD**.
5. Press `5` and click **Caves** above the land. The halls lie below it.

**Start with** has eleven templates, from wide halls with pillars to a net of tunnels. [The eleven layouts](/iris/studio/36-wizard-underground#the-eleven-layouts) shows a picture of each with its size and depth. **Blank** has no room and no tunnel yet. In place of the picture you see the buttons **Add cavern** and **Add tunnel**, and a click on one of them makes the first. After creating a cave you can change everything.

### Decide where it appears

A cave belongs to the dimension, to a region or to a biome. The dimension puts it everywhere. A region or a biome puts it only below its own land. Each of them has the list **Caves** on its tab [Geography](/iris/studio/52-geography), where the plus adds a cave. **Cave mode** below the list says what happens to the caves from above:

| **Cave mode** | What it does |
|---|---|
| **ADD** | Keeps the caves from above and adds this one. A biome in a region then has the caves of the dimension, of the region and its own |
| **REPLACE** | Removes the caves from above and uses only the list of this file |
| **DISABLE** | Removes the caves from above and leaves out this list, too. [Noise caves](#noise-caves) stay |

[**Uses**](/iris/studio/64-pack-references) on the page of the cave names everything that uses it. **Decorate** and **Carving enabled** for the whole world are in [Geography](/iris/studio/52-geography#the-switches): with **Carving enabled** off there are no caves at all.

## Rooms

**Shape** begins with **Cavern**, the rooms. The two pairs below show the caves of one region from the side, so that you see their number and size.

| **Size** `80` | **Size** `36` |
|---|---|
| ![Wide halls](https://media.volmitsoftware.com/iris-assets/studio/world/region-halls.webp) | ![Many small rooms](https://media.volmitsoftware.com/iris-assets/studio/world/region-halls-size.webp) |

| **Height** `80` instead of 38 | **Coverage** `0.4` instead of 0.12 |
|---|---|
| ![Tall halls](https://media.volmitsoftware.com/iris-assets/studio/world/region-halls-height.webp) | ![Wide halls close together](https://media.volmitsoftware.com/iris-assets/studio/world/region-halls-coverage.webp) |

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Size** | Width of a room in blocks, 16 to 512 | 56 | Higher gives fewer and wider rooms |
| **Height** | Height of a room, 8 to 256 | 22 | Higher gives halls. They need enough depth, see [Limits](#depth-and-entrances) |
| **Coverage** | Share of the underground that is room, 0 to 0.6 | 0.1 | 0.1 gives single rooms, 0.3 joins them into halls |
| **Roughness** | Unevenness of the walls, 0 to 1 | 0.3 | 0 gives smooth bubbles |
| **Terraces** | Height of level steps in the floor, 0 to 32 blocks | 0 | Flat ground for lakes and buildings. 0 leaves the floor sloped |
| **Room** | The [noise](/iris/studio/01-concepts#noise) that shapes the rooms | Smooth noise | Another style gives cells, cracks or layers. **Roughness** then has no effect |

The next three pictures are cut **Across X** and painted with **Geometry**. Dark is rock, mint is the room.

| Start values | **Roughness** `1` | **Terraces** `8` |
|---|---|---|
| ![A hall seen from the side](https://media.volmitsoftware.com/iris-assets/studio/world/wall-start.webp) | ![The same hall with rough walls](https://media.volmitsoftware.com/iris-assets/studio/world/wall-roughness.webp) | ![The same hall with level steps in the floor](https://media.volmitsoftware.com/iris-assets/studio/world/wall-terraces.webp) |

> The pictures of single caves on this page show a cave made from **Pillar halls**. Its start values differ from the ones in the table, which belong to an empty cave.
{.is-info}

### A number or a range

The button with two sliders at the end of a row (**Vary**) turns a number into a range. **Min** and **Max** appear, and the value changes from place to place between them. The same button (**Fix**) makes it one number again. The style below the two numbers decides where the value is low and where it is high.

Use ranges for **Height**, **Coverage** and **Thickness**. A coverage from 0 to 0.3 leaves some areas without rooms and joins them in others.

## Pillars

**Pillars** leaves columns of rock standing in the rooms. **Add pillars** starts them and **Remove pillars** takes them away.

| **Spacing** `23` | **Spacing** `12` |
|---|---|
| ![A hall with some pillars](https://media.volmitsoftware.com/iris-assets/studio/world/halls-start.webp) | ![A hall full of pillars](https://media.volmitsoftware.com/iris-assets/studio/world/halls-spacing.webp) |

| **Thickness** 2 to 3 | No pillars |
|---|---|
| ![A hall with thin pillars](https://media.volmitsoftware.com/iris-assets/studio/world/halls-thin.webp) | ![An open hall](https://media.volmitsoftware.com/iris-assets/studio/world/halls-no-pillars.webp) |

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Spacing** | Distance between pillars in blocks, 6 to 256 | 22 | Lower gives a forest of pillars |
| **Thickness** | Thickness in the middle, 1 to 64 | 4 | Higher gives massive columns |
| **Flare** | How much wider they get at floor and ceiling, 1 to 16 | 4 | 1 gives straight columns |
| **Break pillars vertically** | Lets pillars lean, pinch and break off. **Continuous pillars** takes it back | off, then 32 | Lower than 32 breaks them more often |
| **Pillars** | The noise that places them | Smooth noise | |
| **Pillar forms** | Shapes with a character of their own | none | Replaces **Flare**, **Break pillars vertically** and the noise |

### Pillar forms

**Add pillar form** (plus) shows all shapes with pictures. A cave can mix several, and the share behind each form comes from its **Weight**.

![The list of pillar forms with a picture of each](https://media.volmitsoftware.com/iris-assets/studio/world/cave-forms.webp)

| Kind | Shapes |
|---|---|
| Full columns | `COLUMN`, `HEXAGONS` (like cooled basalt), `CONE`, `HOURGLASS`, `TWISTED`, `ROOTED`, `UMBRELLA`, `TIERED`, `BEADED`, `SPIRAL`, `CLUSTER` |
| Spikes | `STALAGMITE` stands, `STALACTITE` hangs, `JAWS` has both |
| Free shapes | `HOODOO` (a stem with a wide cap), `CHIMNEY` (a hollow vent), `BLADE`, `ARCH`, `BROKEN`, `CURTAIN`, `SHARDS` |

Click the picture of a form to choose another shape. Click its name to open its settings.

![The settings of a pillar form](https://media.volmitsoftware.com/iris-assets/studio/world/cave-form-settings.webp)

| Setting | What it does | Start |
|---|---|---|
| **Weight** | How often this form is chosen, compared with the others, 1 to 1,000 | 1 |
| Arrows, copy, remove | Move the form in the list, duplicate it or delete it | |
| **Thickness** | A thickness for this form alone. The arrow says that it comes from the pillars | From **Pillars** |
| **Foot**, **Head** | Width at floor and ceiling, compared with the middle, 0.2 to 8 | 1.6, 1.5 |
| **Lean** | How far the pillar leans, 0 to 1 | 0 |
| **Roughness** | Unevenness of its surface, 0 to 1 | 0.25 |
| **Room height** | In which rooms the form stands, from **Min** to **Max** blocks | 4 to 512 |
| **Chance** | Share of the places that get a pillar, 0 to 1. Below 1 leaves clearings | 1 |
| **Skin** | A cave biome that paints the pillars in other blocks | none |
| **Ring** | How many blocks of floor and ceiling around a pillar take that skin, 0 to 16 | 2 |

**Room height** keeps shapes where they look right: give `ARCH` a minimum of 12 and small rooms get another form.

## Tunnels

A cave can have rooms, tunnels or both. **Add tunnel** starts them.

| Template **Winding passages** | **Horizontal gap** `110` |
|---|---|
| ![A dense net of tunnels](https://media.volmitsoftware.com/iris-assets/studio/world/region-passages.webp) | ![Fewer tunnels with gaps between them](https://media.volmitsoftware.com/iris-assets/studio/world/region-passages-gap.webp) |

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Width** | Width in blocks, 1 to 64 | 4 to 7 | |
| **Set tunnel height** | Gives tunnels a height of their own, 1 to 64. **Round tunnel** takes it back | round | A height below the width gives low, wide passages |
| **Horizontal gap** | Distance between tunnels side by side, 16 to 512 | 96 | Lower gives a denser net |
| **Vertical gap** | Distance between tunnels above each other, 8 to 512 | 69 | Lower gives more levels |
| **Vertical warp** | How much tunnels rise and fall, 0 to 1 | 0.5 | 0 keeps them level |
| **Warp** | The noise that bends them | Gentle bends | Its zoom decides how often they turn |
| **Coverage** | Share of the underground that has tunnels, 0 to 1 | 1 | Lower leaves areas without any |
| **Shape coverage** | Adds **Softness** (0.3) and a style to **Coverage** | off | Softness decides whether tunnels end at once or thin out |

## Depth and entrances

**Limits** decides at which height a cave may lie. The numbers are heights in the world, as in the game, with the sea at 63.

![The settings under Limits](https://media.volmitsoftware.com/iris-assets/studio/world/cave-limits.webp)

| Setting | What it does | Start | What changes |
|---|---|---|---|
| **Limit depth** | Keeps the cave between **Bottom** and **Top**. **All heights** removes the limit | off, then -48 to 30 | Give every kind of cave its own band, so that players find other caves further down |
| **Fade** | How many blocks the cave needs to narrow at both ends, 0 to 128 | 12 | 0 cuts rooms off flat |
| **Opens to surface** | Lets the cave break through the ground | off | On makes entrances wherever the cave reaches the top |
| **Cover** | Rock that stays between cave and surface, 0 to 128 blocks | 8 | Has no effect with **Opens to surface** |
| **Ceiling fade** | How many blocks the cave needs to close below that rock, 0 to 128 | 8 | 0 gives flat ceilings |
| **Priority** | Which cave wins where two cross, for biome and fluids | 0 | The higher number wins |
| **Set explicit seed** | Fixes the pattern of this cave | off | Without it the pattern follows the name of the cave, so renaming the cave moves the rooms |
| **Biome** | A cave biome for the walls of this cave, wherever it is | none | Without one the cave takes the biome of the place |

## Water and lava in caves

**Fluids** fills the lowest part of a cave.

![The settings under Fluids](https://media.volmitsoftware.com/iris-assets/studio/world/cave-fluids.webp)

| **Allow fluid** off | **Allow fluid** on, **Fluid level** `0`, **Fluid requires floor** off |
|---|---|
| ![A hall with pillars and some small pools of its biome](https://media.volmitsoftware.com/iris-assets/studio/world/halls-start.webp) | ![The same hall with a lake between the pillars](https://media.volmitsoftware.com/iris-assets/studio/world/halls-water.webp) |

| Setting | What it does | Start |
|---|---|---|
| **Allow fluid** | Fills the cave up to **Fluid level** | off |
| **Fluid** | **DIMENSION** uses the fluid of the sea, **WATER** and **LAVA** are always the same | **DIMENSION** |
| **Fluid level** | Highest height of the fluid | Sea level |
| **Min cover** | Blocks of rock above a pool, 0 to 64 | 12 |
| **Fluid requires floor** | Fills only closed hollows of up to 16 blocks with solid ground, so large halls stay dry. Off floods everything below the level | on |
| **Allow lava** | Fills everything below **Lava level** with lava | on |
| **Lava level** | Height of that lava | From the dimension |
| **Inherit fluid levels** | Takes both heights from the dimension again | |

Lava wins below its level, also over water. When a deep cave is full of lava, lower **Lava level** or switch **Allow lava** off.

Pools with plants, rims and lids are another setting. They belong to the cave biome, on its tab [Water](/iris/studio/60-hydrology#cave-pools-and-crevasses-of-one-biome).

## Position of the sample

**Position** moves the cube that you see. It changes nothing in the world.

A cave opens at X 0, Z 0, in the middle of the heights where it can lie. If there is almost no opening there, or almost no rock, Studio opens it at another place that shows more of its shape. With another seed or **Seed offset** Studio looks for a place again, unless you have chosen one yourself.

| Name | What it does |
|---|---|
| **X**, **Y**, **Z** | The middle of the sample in block coordinates |
| **Seed offset**, **Next sample** | Shows the same cave with another pattern |
| **Map center** | Goes to the place where your maps are |
| **Origin** | Goes back to 0, 0, 0 |

## Noise caves

Some caves have the groups **Profile**, **Modules** and **Position** instead. They carve wherever a [noise](/iris/studio/01-concepts#noise) is strong enough, which gives irregular holes and pockets without clear rooms. The template **Noise network** makes one. A place has at most one noise cave and any number of shaped ones.

| Setting | What it does | What changes |
|---|---|---|
| **Height above floor** | From which to which height they occur. It counts from the floor of the world, so 64 is Y 0 in a world that starts at -64 | |
| **Surface clearance** | Rock that stays below the surface | Higher keeps the ground closed |
| **Allow surface break** | Lets caves open to the sky | |
| **Base**, **Detail** | The two noises, each with a weight | **Base** makes the large shapes, **Detail** the small ones |
| **Warp**, **Warp strength** | Bends both | Higher gives twisted shapes |
| **Threshold bias** | How much stronger the noise has to be before rock is carved | Higher leaves more rock |
| **Sample step**, **Adaptive sampling** | How finely Iris calculates | Speed against detail |
| **Profile settings** | Opens every other value on **Settings** | |

A **module** adds one more noise in a band of heights. **Add module** asks for its style, and then **Weight**, **Threshold**, **Invert**, **Bottom offset** and **Top offset** say how strong it is and where it applies. [Noise profiles](/iris/15-caves-carving#configure-an-inline-noise-profile) explains each value.

## Sketch and Iris

The code of Iris carves every cave you see here, with the settings of the file, in the browser and in the desktop app. The line below the sample says what it shows, for example **Iris · Pillar halls · flat ground at Y 77 · seed 1337**.

| Part of the line | What it means |
|---|---|
| **Iris** | Shape, pillars and fluids are the ones of the game |
| **Iris shape, sketched blocks** | The sample is painted with **Blocks**. Iris makes the shape, and Studio lays the blocks, plants and pools on it |
| **flat ground at Y …** | The cave lies alone below level ground, 14 blocks above the sea level of the dimension. In the game, hills and valleys change it near the surface |
| **world terrain** | The cave lies below the land of your dimension. **Sample design** and **Combined carving** show it like this |
| **seed …** | The seed of the world |

The picture of a whole region is below flat ground too when the browser draws it alone, and it is cut from columns of 4 by 4 blocks. Rivers, plants and rocks in it are a sketch.

The [desktop app](/iris/studio/73-desktop-app) and a [browser linked to it](/iris/studio/50-maps#get-exact-maps) have more buttons:

| Name | What it does |
|---|---|
| **Sample design** | Shows this cave alone below the land of your dimension |
| **Combined carving** | Shows all caves that exist at this place |
| **Design**, **Combined** | Switches between the two |
| **Difference** | There after both buttons. Compares the two: mint is in both, gold only in this design, pink only in the combined caves |

**Difference** answers why a cave looks different in the game: pink areas come from another cave.

[Noise caves](#noise-caves) also have **Density** beside **Blocks**, **Geometry** and **Biome**, in the browser as well. It shows how close the rock is to being carved. Blue is low, red is high.

## In the game

New shapes appear in chunks that did not exist before. Explored land keeps its caves. On a server, `/iris goto cave amber-halls` takes you to a cave with the name **Amber halls**. The command takes the name of the file, which Studio makes from it.

- [Caves and carving](/iris/15-caves-carving) explains how Iris combines cave files.
- [Subterrain features](/iris/15b-subterrain-features) covers finished rooms such as **Frozen wave**, which are not made of these caves. The [project wizard](/iris/studio/36-wizard-underground#underground-landmarks) adds them.
- [Settings of caves](/iris/studio/settings/caves) lists every value with its limits.
