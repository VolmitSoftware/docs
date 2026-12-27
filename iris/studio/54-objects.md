---
title: "Iris Studio: Objects"
description: "Find, import and export trees, rocks and buildings, and decide where they stand in the world"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris, iris-studio, objects, placement, trees"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

An object is a saved model made of blocks: a tree, a rock, a camp, a whole house. It is one file that ends in `.iob`. Iris stamps it into the world as often as you like.

If you want many different trees instead of copies of one, use a [recipe](/iris/studio/56-procedural). Recipes are placed the same way, so this page counts for them too.

A project made in Studio grows most of its trees, rocks and houses from recipes and holds few saved objects. The library has more of them, such as the watchtowers on this page: open **My templates** in the **Overview**, click **Browse Iris templates** and choose **Objects**. **Add to project** puts a model into your pack. You can also [import your own](#import-your-own-object). **Pack** shows the list **Objects** as soon as there is something in it.

## The object grid

The grid shows every object and recipe of the pack as a picture. Press `O` to open it in **Views → Objects**. In **Pack**, the button **Object grid** at the top of the lists **Trees**, **Plants and rocks**, **Objects**, **Recipes** and **Building parts** opens the same grid with the buttons that change the pack.

![The object grid of a pack with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-grid.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Search objects** | Shows the objects whose name or folder has these words |
| 2 | Folders | The folders of `objects`, then those of the recipes, each with the number of objects in it. **All** shows everything |
| 3 | **Select** | Marks several objects at once |
| 4 | **Smaller pictures**, **Larger pictures** | Change the size of the pictures |
| 5 | **Show in Views** | Opens this folder in **Views → Objects**. There the button is called **Edit in Pack**, or `E`, and leads back |
| 6 | **Import** | [Adds objects from files](#import-your-own-object) |
| 7 | An object | Its picture, its name and its size: width, height and depth. Each variant of a recipe has a picture of its own, with its number after the name |

In **Pack**, a click on an object opens [its editor](#the-editor), and a right-click offers **Select**, **Duplicate**, **Manage** and **Delete**. In **Views**, the object opens beside the grid, with its blocks and [doors](/iris/studio/54b-doors), and **Compare** puts [two of them side by side](/iris/studio/55-object-designer#compare-objects).

**Fix leaves** beside **Import** looks at all objects that the grid shows and [gives their leaves the logs they need](#fix-leaves).

In a narrow window, the button **All folders** opens the list of folders, and an open object takes the whole width. **Back to Objects** leads back to the grid.

### Work on several objects

<div class="studio-demo">
<p><strong>Two watchtowers in one placement</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-several-editor.webm" aria-label="Opening a folder in the object grid, selecting two watchtowers and placing them together in a biome" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the grid in **Pack** and choose a folder.
2. Click **Select**, then the objects. **All** marks everything the grid shows, and **None** clears the marks.
3. Click what you want to do with them:

| Button | What it does |
|---|---|
| **Export** | [Saves them as files](#export-objects) |
| **Fix leaves** | [Grows branches to leaves without a log](#fix-leaves). Recipes have no such button |
| **Place** | Asks for a biome or region and adds one placement with all of them. Iris picks one of them for every copy. The placement opens in the settings |
| **Delete** | Removes them from the pack. The panel first names them and lists what uses them. The key `Delete` does the same |

**Done** or `Esc` ends the selection. In **Views**, only **Export** is there.

## The editor

The editor is the tab **Design** of an object in **Pack**. The pack sorts its objects by what they are: **Trees**, **Plants and rocks**, **Objects** and **Building parts**.

![The Design tab of a wooden watchtower with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects.webp)

| | Name | What it does |
|---|---|---|
| 1 | List | The entries of this kind, by name. **New** adds one |
| 2 | Preview | The object. Right-drag turns it, scroll zooms, left-drag moves it |
| 3 | **X**, **Y** and **Z** sliders | Cut slices off. The one on the right takes the top away, layer by layer |
| 4 | **Frame selection**, **Perspective**, **Surface**, **Fit object**, **Download** | Bring the camera to the part you left visible, draw near blocks [larger than far ones](/iris/studio/51-world-3d#turn-move-and-zoom), take the cuts back, show the whole object, or [save it](/iris/studio/47-download-blocks) as a picture, a schematic or an object |
| 5 | **Import objects**, **Replace object** | Add objects from files, or swap the blocks of this one and keep its name |
| 6 | **Place object** | Puts the object into a biome or region |
| 7 | **Used by** | The files that place this object, each with the setting that names it. Click one to open it there |
| 8 | Block states | Every kind of block in the object and how many there are |

The line under the name gives the size from west to east, bottom to top and north to south. **Tile records** are blocks with contents, such as chests and signs.

An object with leaves also has **Fix leaves**, which [grows branches to leaves without a log](#fix-leaves).

**Add door** above the preview marks a doorway of a room, so that Iris can join it to other rooms. [Doors](/iris/studio/54b-doors) shows how.

## Look inside an object

<div class="studio-demo">
<p><strong>Turn a tree and look into it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-look-editor.webm" aria-label="Choosing a tree, turning it, cutting its top off with the slider and marking one kind of block" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack → Trees → Young orange** and click **Design**. This tree belongs to the **Rolling hills** template.
2. Hold the right mouse button and drag to turn the tree.
3. Drag the slider at the right edge down. The layers above it disappear, and you see the branches between the leaves. **Surface** brings them back.
4. Click a block in the list on the right. The preview marks all places where the object uses it. **Clear highlight** ends that, and **Inspect block** shows the block with its [states](/iris/studio/57-blocks-mods).

## Fix leaves

In Minecraft, a leaf stays only while a log is close: at most six blocks away, counted from leaf to leaf. Wide crowns often have leaves that no log reaches. These fall off after a while, or, when they are saved as `persistent=true`, they float in the air after somebody cuts the tree down.

**Fix leaves** grows branches from the wood of the object to those leaves. They run through the gaps of the crown or take the place of leaves.

<div class="studio-demo">
<p><strong>Give a wide crown its branches</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-leaves-editor.webm" aria-label="Opening Fix leaves on an oak with a wide crown, hiding the leaves, comparing the new branches with the bare trunk and applying them" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the tree in **Pack**, click **Design** and then **Fix leaves**.
2. Read the numbers. **Leaves without a log** shows how many there are now, and how many will be left.
3. Click **Leaves** above the picture to hide them. **Fixed** and **Original** show the wood after and before.
4. Click **Apply**. **Cancel** or `Esc` leaves the object as it is.

| Name | What it says |
|---|---|
| **Fixed**, **Original** | Which of the two the picture shows |
| **Leaves** | Shows or hides the leaves |
| **Reach** | How many blocks a group of leaves may be away from the next log. Farther groups get no branch and never fall off. `0` has no limit |
| **Leaves without a log** | Before and after |
| **Leaves that fall off** | Leaves that Minecraft would remove from the object as it is saved now. Afterwards there are none |
| **Branches** | How many are added |
| **Wood added**, **Leaves turned into wood** | The blocks of the branches: in empty places, and where a leaf was |
| **Leaves with a new state** | Leaves whose `distance` or `persistent` changes. A leaf near a log gets its true distance and `persistent=false`. One that is still without a log gets `persistent=true` |

Branches are made of the wood that the object has most of. They stay inside the space of the object and never replace a block other than a leaf. Air that was [imported with the object](#import-your-own-object) counts as a block, too, so branches there only take the place of leaves. An object gets the same branches every time, as long as its name stays the same.

Check trees whose leaves barely touch each other. Every small group needs wood of its own there, so the crown can end up with a lot of it. A smaller **Reach** or leaving the tree out keeps its look.

### Many trees at once

![The window Fix leaves with a list of trees, two of them with changes](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-leaves-several.webp)

1. Open the [object grid](#the-object-grid) in **Pack** and choose a folder, or click **Select** and mark some objects.
2. Click **Fix leaves**. The list shows what changes in each object. Those that stay as they are come last, with the reason: how many leaves have no log in reach, **All leaves near a log**, or **No leaves**.
3. Click an object in the list to see it. The box beside it leaves the object out.
4. Click **Apply to … objects**. One **Undo** takes all of it back.

[Recipes](/iris/studio/56-procedural) have no such button. They [set the states of their leaves](/iris/17b-procedural-trees#leaf-decay) with every variant.

> The setting `preventLeafDecay` of the [Iris configuration](/iris/03-configuration#generator) is on by default and makes the leaves of saved objects persistent. Turn it off when their leaves shall fall after a tree is cut down. Recipes ignore it and use their own [`leafDecay`](/iris/17b-procedural-trees#leaf-decay).
{.is-info}

## Import your own object

Studio takes three kinds of files:

| File | Where it comes from |
|---|---|
| `.schem` | WorldEdit and most sites for schematics |
| `.nbt` | A structure block in Minecraft, or a datapack |
| `.iob` | Another Iris pack, or `/iris object save` on [your server](/iris/19-objects) |

<div class="studio-demo">
<p><strong>Add two buildings from files</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-import-editor.webm" aria-label="Choosing two schematic files, importing them into the folder outposts and seeing both in the object grid" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack**, click **New**, the plus at the top, and choose **Object**. In the list **Objects**, the plus is called **New object** and does the same. Choose one or more files. You can also drop files anywhere on the window of Studio.
2. The panel **Import objects** lists every file with its size and its number of blocks. Beside **Folder**, choose a folder of the pack or type a name for another one.
3. Click **Import 2 objects**. The grid opens at the folder with both selected, so **Place** is one click away. A single object opens in its editor.

The name of the file becomes the name of the object: `forest-house.schem` in the folder `outposts` turns into `objects/outposts/forest-house.iob`.

![The panel Import objects with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-import-panel.webp)

| | Name | What it does |
|---|---|---|
| 1 | Files | Size, number of blocks, and what is wrong with a file that Studio cannot read. The cross takes a file out |
| 2 | **Folder** | Where the objects go |
| 3 | **Keep air** | **True**: the air of the build is part of the object, and a structure clears those places, so a room stays free of rock. Placements in biomes and regions leave them as they are. **False**: air is left out, as with `/iris object save`. `.iob` files do not change |
| 4 | **Not in Minecraft …** | Blocks of mods, or of another version than the one Studio works with. They stay in the object by name |
| 5 | **Left out** | An object holds blocks only. This list counts the entities of the file, such as mobs and item frames, and its structure blocks |

When a name is taken, **Keep both** gives the added object a number at the end, and **Replace** puts it in the place of the old one. All placements then use the new blocks.

Blocks that Minecraft renamed get their current name, so an older schematic with `minecraft:grass` arrives with `minecraft:short_grass`. Chests, signs and spawners keep their contents. A `.schematic` file from before Minecraft 1.13 has to be opened in WorldEdit and saved again as `.schem`.

## Export objects

1. Open the grid, click **Select** and mark the objects. For a single one, the button **Download** below its preview is quicker.
2. Click **Export**.
3. Choose the **Format**: **Schematic** for WorldEdit, **Iris object** for another pack.
4. Click **Save ZIP**. A single object is saved as one file.

The ZIP keeps the folders of the pack. A recipe is saved once for each marked variant, with its number in the name. In the browser these files end in `-sketch`, because Studio drew them. The [desktop app](/iris/studio/73-desktop-app) saves what Iris builds.

| You want to | Do this |
|---|---|
| Work on an object in Minecraft | Export it as a schematic, load it with WorldEdit, change it and save it. Then open the object and click **Replace object**. [Download blocks](/iris/studio/47-download-blocks) has the commands |
| Swap the blocks of an object that is placed already | Open its tab **Design** and click **Replace object**. The name stays, so all placements show the other model |
| Rename or copy one object | Click the three dots, **Manage resource**, above the preview |
| Delete one object | Click the bin, **Delete resource**, beside them. Its [doors](/iris/studio/54b-doors) go with it |

## Place an object in a biome

Iris builds the world in chunks, columns of 16 by 16 blocks. For every chunk it rolls dice for each object of the biome. Studio lets you try the numbers on a piece of land before you keep them.

<div class="studio-demo">
<p><strong>Try a tree on the land and add it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-place-editor.webm" aria-label="Placing a tree in the starter biome, raising the chance to 1 and the density to 4 and adding the placement" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the object and click **Place object**.
2. Choose the biome **Rolling hills**. A [biome](/iris/studio/01-concepts#biome) puts the object into its own land. A [region](/iris/studio/01-concepts#region) puts it into all of its biomes.
3. Scroll on the picture to come closer.
4. Type `1` in **Chance per chunk**. Every chunk gets a tree.
5. Type `4` in **Density per chunk**. Every chunk gets up to four.
6. Click **Add placement**. The entry is written into the biome, and its settings open. One **Undo** takes it out again.

A biome shows its objects on **Design → Geography**, below **Vegetation and objects**. Click the row of one to change its chance, its distance and how it sits, with the biome in the picture beside it.

![The trial of a placement with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-trial.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Placed**, **Original**, **Object** | The land with the object, the land as it is in your pack, or the object alone. The line below says **Not compared with the original** until you open **Original**, and then it counts the changed blocks |
| 2 | The land | A sketch of 512 by 512 blocks of the biome. It has the seed and position you last looked at. The camera stays where it is when you change a number |
| 3 | **Fit region** | Shows the whole piece again. **Focus changed blocks** beside it compares the two lands and flies to a placed object |
| 4 | Distribution | [How many there are](#how-many) |
| 5 | **Y offset**, **Mirror** | [How it sits](#how-it-sits-on-the-ground) |
| 6 | **Surface** | [Land, water or cave](#land-water-or-cave) |
| 7 | **Placement mode** | [What happens on a slope](#slopes) |
| 8 | **Add placement** | Writes the entry. **Cancel** closes the panel without a change |

### How many

| Name on screen | What it does | Starts with | What changes |
|---|---|---|---|
| **Chance per chunk** | The chance that a chunk gets this object at all | `0.1`, from 0 to 1 | `0.1` is about every tenth chunk, `0.01` every hundredth. Use small values for landmarks and values near 1 for forests |
| **Density per chunk** | How many times Iris tries in such a chunk | `1` | Chance times density is the average number per chunk. Every try lands on a spot of its own, and a try that finds no room is lost |
| **Spacing** | The least distance between two of them, in blocks | `0`, up to 128 | Above 0 each chunk has one try, and **Density per chunk** does not count. Use it to keep houses or giant trees apart. It counts for the `objects` list and for the recipes under **proceduralObjects** |

| Chance 0.1 | Chance 1 | Chance 1, density 4 |
|---|---|---|
| ![A few trees on green hills](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-chance-low.webp) | ![A tree in every chunk](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-chance-high.webp) | ![A dense forest](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-density.webp) |

| Chance 1, spacing 12 | Chance 1, spacing 40 |
|---|---|
| ![Trees with some distance between them](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-spacing-12.webp) | ![Few trees, far apart](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-spacing-40.webp) |

> Trees shade the ground. Many plants and spawn rules need open ground, so a very dense forest has fewer flowers and other animals than a loose one.
{.is-info}

### How it sits on the ground

| Name on screen | What it does | Starts with | What changes |
|---|---|---|---|
| **Y offset** | Moves the object up or down after it found the ground | `0`, from -128 to 128 | `-1` presses it one block into the ground, which hides a flat underside. Large values bury it or let it hover |
| **Mirror** | `RANDOM` flips half of the copies, left for right | `NONE` | More variety for free. Leave it at `NONE` for objects with writing on them |

| Offset -4 | Offset 0 | Offset 6 |
|---|---|---|
| ![Huts sunk into the ground](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-offset-low.webp) | ![Huts on the ground](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-mode-center.webp) | ![Huts hovering above the ground](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-offset-high.webp) |

### Slopes

An object has a flat underside and the land does not. **Placement mode** decides who gives way. These white huts with orange roofs are 13 blocks wide and stand on steep hills.

| **CENTER_HEIGHT** | **MIN_HEIGHT** | **MAX_HEIGHT** |
|---|---|---|
| ![Huts at the height of their middle, partly in the hill](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-mode-center.webp) | ![Huts at the lowest corner, deep in the hill](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-mode-min-height.webp) | ![Huts at the highest corner, hanging over the slope](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-mode-max-height.webp) |

| **STILT** | **PAINT** |
|---|---|
| ![Huts whose walls reach down to the slope](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-mode-stilt.webp) | ![Huts whose blocks follow the slope](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-mode-paint.webp) |

| Mode | What happens | Good for |
|---|---|---|
| **CENTER_HEIGHT** | Sits at the height of the ground under its middle | Trees, small things. This is the preset |
| **MAX_HEIGHT**, **FAST_MAX_HEIGHT** | Sits at the highest ground below it. Nothing is buried, one side hangs in the air | Flat land |
| **MIN_HEIGHT**, **FAST_MIN_HEIGHT** | Sits at the lowest ground below it. Nothing hangs, the hill swallows one side | Rocks, ruins |
| **STILT**, **MIN_STILT**, **CENTER_STILT** and the `FAST_` ones | Sits like the mode of that name and gets legs down to the ground, made of its lowest blocks | Houses, bridges, towers |
| **ERODE_STILT** | Legs that get thinner and break off, like weathered rock | Rock formations |
| **ORGANIC_STILT** | Moves down to the cave floor and closes small gaps with rock | Things in caves |
| **CEILING_HANG** | Turns the object upside down and hangs it from a cave roof | Stalactites, roots |
| **VACUUM** and the other four | Pulls the land up or cuts it down until it meets the object, with a soft edge around it | Buildings that need a level place |
| **PAINT** | Each column of the object follows the ground | Paths, patches of flowers, flat decoration |
| **FLOATING** | Hangs in the air at the height you set and checks nothing | Sky islands, balloons |
| **STRUCTURE_PIECE** | Iris uses it for the buildings of a structure. Leave it alone | |

`FAST_` modes look at fewer spots of the ground, so they are a little less exact. [How does it sit on the terrain?](/iris/20-object-placement#5-how-does-it-sit-on-the-terrain) shows the details of every mode, and the settings for legs (**stiltSettings**) and for bent land (**vacuumSettings**).

### Land, water or cave

| Name on screen | What it does | What changes |
|---|---|---|
| **Ground** | Stands on land | It never lands in water. This is the preset |
| **On water** | Floats on the surface of seas, rivers and lakes | For boats, lily pads and icebergs |
| **Underwater** | Stands on the bottom, below the water | For wrecks, corals and kelp. It has to fit under the water there |
| **In caves** | Stands in the caves of this place | Adds **Stands on**, **Lowest headroom** and **Highest headroom** |
| **Fill emptied space with water** | Below the surface, what the object empties fills with water instead of air. **Underwater** always does so | `False` at first |

Stairs, slabs, fences, leaves and other blocks that can hold water do so wherever they stand in water. This needs no setting.

With **On water**, these watchtowers stand on the open sea:

![Watchtowers standing on the surface of the sea](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-water-on.webp)

| In caves | What it does | Starts with |
|---|---|---|
| **Stands on** | **FLOOR** needs rock below, **CEILING** needs rock above, **CENTER** needs neither, **ANY** takes every open spot. **PROFILE_DEFAULT** asks the [cave settings](/iris/studio/62-cave-explorer) | **PROFILE_DEFAULT** |
| **Lowest headroom** | The least open height from the floor to the ceiling | `1`, from 1 to 256 |
| **Highest headroom** | The most open height | `256`, which means any |

Set **Lowest headroom** a little above the height of the object, or it is cut off in low tunnels.

## Every setting of a placement

After **Add placement** you stand in the settings of the entry. You come back at any time: open the biome in **Pack**, click the tab **Settings**, then `objects`, then the entry.

![The settings of a placement with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-settings.webp)

| | Name | What it does |
|---|---|---|
| 1 | Path | Where you are: the first entry in the list of objects of this biome |
| 2 | **Search nested** | Searches in this entry and everything below it |
| 3 | **Add property** | Adds a setting from a list |
| 4 | **Find a setting** | Type a word such as `slope` |
| 5 | **All**, **Set** | Shows all settings, or only those with a value of your own |

The gray lines under **Available settings** are unused. **Add** gives one a value, and the cross at the end of a line takes it away again. [Edit settings](/iris/studio/41-edit-settings) explains this page.

<div class="studio-demo">
<p><strong>Keep a tree off steep hills</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-settings-editor.webm" aria-label="Searching the placement for slope, adding slopeCondition and setting maximumSlope to 2" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Type `slope` in **Find a setting**.
2. Click **Add** beside **slopeCondition**. Its own settings open below it.
3. Click **Add** beside **maximumSlope** and type `2`.

The tables below name all of them. The trial and the 3D views of the browser show the settings from the trial panel. Rotation, scale, ground rules, snow, bent land and swapped blocks appear in the [desktop app](/iris/studio/73-desktop-app) and in the world.

### Which object, how often

| Setting | What it does | Default | What changes |
|---|---|---|---|
| **place** | The list of objects. Each try picks one at random | the one you placed | Add relatives such as three oaks, and the forest has three kinds. Name one twice to see it twice as often |
| **chance**, **density**, **separation** | [See above](#how-many). **separation** is **Spacing** | `1`, `1`, `0` | |
| **chanceStyle** | A noise pattern that is multiplied with the chance | unset | Objects gather in groves with clearings between them |
| **densityStyle** | A noise pattern that gives the number of tries, with **min** and **max** | unset | Dense and thin parts of a forest flow into each other. Always set both numbers, because the presets are 16 and 32 tries |

### Turn, scale and shift

![The same house turned by 0, 90, 180 and 270 degrees](https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-turned.webp)

*One object in the four directions that a placement gives it.*

| Setting | What it does | Default | What changes |
|---|---|---|---|
| **rotation** | Turns every copy at random. **yAxis** turns it like a compass needle, **xAxis** and **zAxis** tip it over. Each has **enabled**, **min**, **max** and **interval** | Y on, in steps of 90 degrees | Set **min** and **max** of the Y axis to the same value for one fixed direction. Steps other than 90 look ragged on anything with straight walls |
| **rotateTowardsSlope** | Turns it so that its front looks downhill | `false` | Good for cabins and cave mouths |
| **mirror** | [See above](#how-it-sits-on-the-ground) | `NONE` | |
| **scale** | Makes it larger or smaller. **size** is one fixed factor. With **size** at 1, each copy gets a size between **minimumScale** and **maximumScale**, in as many steps as **variations** | the factor of the dimension | `0.8` to `1.3` makes a forest less even. From about 2 on, single blocks turn into cubes. **interpolation** rounds them |
| **translate** | Moves it by **x**, **y** and **z** blocks after turning. **yRandom** adds a random part to the height | `0` | **y** is the **Y offset** of the trial |
| **warp** | Bends the object with noise | flat | Crooked pillars and trees |
| **bottom** | In caves, structures and saplings: counts the height from the lowest block instead of the middle | `false` | |

### Where it may stand

| Setting | What it does | Default | What changes |
|---|---|---|---|
| **slopeCondition** | The steepness of the ground it accepts | 0 to 10, which is any | **maximumSlope** `2` keeps houses off the hillsides |
| **groundWhitelist** | The only blocks it may stand on | empty, any block | `minecraft:grass_block` keeps trees off the sand |
| **groundBlacklist** | Blocks it must not stand on | empty | Wins over the list above. `#minecraft:logs` stops trees on fallen trunks |
| **groundFilterFootprint** | Checks the ground below the whole object instead of its middle | `false` | Fewer places fit |
| **clamp** | The lowest and highest place it may reach | no limit | Counted from the bottom of the dimension. In a world from -64 to 320, sea level 63 is 127 |
| **requireSurfaceSupport** | Refuses a place above a hole or a cave mouth | `true` | `false` lets it bridge holes |
| **surfaceSupportBuffer**, **surfaceSupportDepth** | How far around it and how deep the ground must be whole | `2` (0 to 16), `2` (1 to 16) | Higher values keep it away from cliffs and thin roofs |
| **carvingSupport** | On land (**SURFACE_ONLY**), in caves (**CARVING_ONLY**) or both (**ANYWHERE**) | **SURFACE_ONLY** | **In caves** in the trial sets it |
| **caveAnchorMode**, **headroom** | [In caves](#land-water-or-cave): what it stands on and the height it needs | profile, 1 to 256 | |
| **underwater**, **onwater**, **waterloggable** | [Water](#land-water-or-cave) | `false` | |
| **forbiddenCollisions**, **allowedCollisions** | Objects it must not touch, and exceptions | empty | Name your house here to keep trees out of it |
| **heightmap** | Takes its height from a noise pattern instead of the land | unset | For layers of floating things |
| **fromBottom** | Counts from the bottom of the world | `false` | |
| **forcePlace** | Skips nearly all of these checks | `false` | It also lands in rivers and above caves. Use it for a single landmark at most |

### What it does to the land

| Setting | What it does | Default | What changes |
|---|---|---|---|
| **mode**, **stiltSettings**, **vacuumSettings** | [Slopes](#slopes) | **CENTER_HEIGHT** | |
| **bore** | Empties the whole box around the object first | `false` | No grass or stone inside a house, but a square hole in a hillside. **boreExtendMinY** and **boreExtendMaxY** make the box taller by up to 64 blocks |
| **smartBore** | Empties closed rooms only | `false` | The better choice for buildings |
| **meld** | Replaces solid ground only and leaves the air alone | `false` | Veins, buried ruins and fossils |
| **snow** | Lays up to this many layers of snow on top | `0` | For cold biomes |

### Swap blocks of an object

**edit** is a list of rules that replace blocks while the object is placed. The file stays as it is, so one house can be oak in the meadow and spruce in the taiga.

1. Click **Add** beside **edit**, and open the entry it makes.
2. Put the block to look for into **find**, such as `oak_planks`.
3. Put the other block into the palette in **replace**. With several blocks in it, they are [mixed by weight](/iris/studio/53-palettes#mix-blocks-in-a-layer).

| Setting | What it does | Default |
|---|---|---|
| **find** | The blocks to replace | required |
| **replace** | A [palette](/iris/studio/53-palettes) to replace them with | |
| **exact** | Also compares the states, so `oak_log` with `axis=x` leaves standing logs alone | `false` |
| **chance** | The share of blocks that is replaced | `1` |

### Contents

| Setting | What it does |
|---|---|
| **loot** | Fills chests and barrels of the object from a loot table of your pack. **filter** says which blocks |
| **vanillaLoot** | The same with a loot table of Minecraft |
| **overrideGlobalLoot** | Uses these tables only, without those of the biome, region and dimension |
| **isDolphinTarget** | With **underwater**: dolphins lead players to its chest |
| **markers** | Puts invisible [markers](/iris/23c-markers) on some of its blocks, which bring mobs or villagers |
| **trees** | Lets the object grow from a sapling that a player plants |

[Creatures and loot](/iris/studio/61-entities-loot) shows how to make a loot table. [Object placement](/iris/20-object-placement) has examples in full for each of these settings.

## Put an object at one fixed spot

A spawn house or a monument needs one exact position. That is a setting of the dimension.

<div class="studio-demo">
<p><strong>A tree at X 120, Z -40</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/objects-fixed-editor.webm" aria-label="Adding staticObjects to the dimension, choosing a tree and typing its x, y and z position" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack → Dimension** and click the tab **Settings**.
2. Type `staticObjects` in **Find a setting** and click **Add**.
3. Click **Add item** at the top. The new entry **Item 1** opens.
4. Click the name beside **object** and choose yours, for example **Young orange**.
5. Click **position**. Click **Add** beside **x** and type `120`. Do the same with `96` for **y** and `-40` for **z**. These are the coordinates you see in the game when you press `F3`. The spot is the middle of the object.

| Setting | What it does | Default |
|---|---|---|
| **object** | The object, without `.iob` | required |
| **position** | Its middle in the world | required |
| **regions** | Places it only in worlds with one of these regions at that spot | every region |
| **rotation** | Fixed degrees around **x**, **y** and **z**, from -360 to 360 | `0` |
| **scale** | A fixed size from 0.01 to 50 | the factor of the dimension |
| **scaleInterpolation** | Rounds the cubes of an enlarged object | `NONE` |
| **edit** | [Swaps blocks](#swap-blocks-of-an-object) | none |
| **bore**, **smartBore** | Empties the box around it, or its rooms only | `false` |
| **seed** | Another throw of the dice for rules with a chance | `0` |

A fixed object stands there whatever the land is like. Iris does not look for the ground, for water or for the right biome. Work out the height first: look at the spot in [3D world](/iris/studio/51-world-3d), and add half the height of the object. The browser does not draw fixed objects.

> The object must fit between the bottom and the top of the dimension. It replaces what is there, even bedrock.
{.is-warning}

## Set the crystals of the dragon

In a dimension whose **environment** is `THE_END`, players fight the dragon. You decide where the end crystals that heal it stand.

1. Open **Pack → Dimension** and click the tab **Settings**.
2. Type `dragonCrystals` in **Find a setting** and click **Add**. In a dimension without a dragon, the setting is not in the list.
3. Click **Add item** at the top. The new entry **Item 1** opens.
4. Click **position**. Click **Add** beside **x**, **y** and **z**, and type the block in which the crystal stands.

| Setting | What it does | Default |
|---|---|---|
| **position** | The block in which the crystal stands. The bedrock below it and the fire around it belong in one of your objects | required |
| **regions** | Places it only in worlds with one of these regions at that spot | every region |
| **fight** | The crystal counts in the fight and returns when players summon the dragon again. **x** and **z** must be between -144 and 159 | `true` |

Turn **fight** off for a crystal farther away. It can stand anywhere, and once destroyed it never returns. [Dragon crystals](/iris/11-dimensions#dragon-crystals) has an example of the file.

## Set the end gateways

In the same dimension, `dragonGateways` decides where the end gateways to the outer End open. Without entries, each dragon opens one of Minecraft's gateways.

1. In the tab **Settings**, type `dragonGateways` in **Find a setting** and click **Add**.
2. Click **Add item** at the top. The new entry **Item 1** opens.
3. Fill in **position** and **returnPosition** the same way as for a crystal.

| Setting | What it does | Default |
|---|---|---|
| **position** | The gateway itself. Minecraft builds bedrock around it, so keep 2 blocks above and below and 1 block to each side free. **x** and **z** must be between -512 and 511 | required |
| **returnPosition** | Where a player's feet are after coming back. It must be outside that box, on solid ground | required |
| **regions** | Opens it only in worlds with one of these regions at that spot | every region |

All of them open when the dragon dies for the first time. [Dragon gateways](/iris/11-dimensions#dragon-gateways) has an example of the file.

## Remove an object

- **From a biome:** open **Design → Geography** of the biome and click **Remove** in the row of the object. The object itself stays in the pack.
- **From the pack:** open the object and click **Delete resource**, the bin above the preview. For several at once, mark them in [the grid](#work-on-several-objects). Look at **Used by** in the panel before you click **Delete**, and remove the placements there first. A placement whose object is missing puts nothing into the world, and [the check](/iris/studio/45-check-export) lists it as an error.

Changes to a placement show in land that Iris has not made yet. Places where players have been keep what they have, see [Changes on a server](/iris/studio/71-server-changes).

## What Iris needs to place an object

Iris tries places in the biome that holds the placement, and leaves out every place that breaks one of these rules:

| Setting | The rule |
|---|---|
| **chance** | How many chunks get a try at all. At `0.002` that is one chunk in about 500. While you test, set it to 1 |
| **mode** and **slopeCondition** | The ground must be flat enough. A large house rarely fits on steep hills |
| **groundWhitelist** | The top layer of the biome must be in the list |
| **surfaceSupportBuffer** | The ground below must be solid. Caves close to the surface rule many places out |
| **headroom** | A cave must be at least this high |

To see it, look at a place where the biome is. The layer **Biomes** of the [map](/iris/studio/50-maps) shows them.
