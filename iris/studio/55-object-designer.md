---
title: "Iris Studio: Recipe editor"
description: "Design a tree, a rock or a house from parts, and compare two models side by side"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris, iris-studio, objects, procedural, designer, compare"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The recipe editor is the workbench for [recipes](/iris/studio/56-procedural): you put an object together from parts such as stems, clumps and boxes, and see it grow while you type.

It is the tab **Design** of a recipe. You find recipes in **Pack** by what they grow: **Trees**, **Recipes** and **Building parts**. From the picture of a recipe in **Views → Objects**, **Edit in Pack** or `E` leads there.

You work with parts here, not with single blocks. To build something block by block, build it in Minecraft, save it with WorldEdit or the [Iris wand](/iris/19-objects#2-building-and-selecting-in-game) and [import the file](/iris/studio/54-objects#import-your-own-object).

This page explains the editor. [Recipes](/iris/studio/56-procedural) shows with pictures what each part and each setting looks like.

## The editor at a glance

![The recipe editor with a red mushroom open and eleven numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/designer.webp)

| | Name | What it does |
|---|---|---|
| 1 | **New template** | Starts another recipe from one of 13 [templates](/iris/studio/56-procedural#the-templates) |
| 2 | **Vary seed** | Writes a random seed into the recipe, so all variants change |
| 3 | Preview | The chosen variant. Hold the right mouse button to turn it, drag with the left one to move it, scroll to come closer |
| 4 | **Decay** | Shows the object as a ruin, from 0% to 100%. Only the picture changes. **Reset decay** goes back to the value of the recipe |
| 5 | **Sketch · … variants** | Small pictures of the variants, four at a time. Click one to see it large |
| 6 | **Add root**, **Add child** | Put another part on the ground, or onto the selected part |
| 7 | **Whole model**, **Subtree** | Show everything, or only the selected part and what grows from it |
| 8 | **Hierarchy** | All parts. A part that is indented grows from the one above it |
| 9 | Tools for the selected part | **Move part**, **Move part up**, **Move part down**, **Duplicate part**, **Save part**, **Remove part** |
| 10 | Tabs | **Parts** has the settings of the selected part. **Materials** has the blocks, **Params** and **Themes** the values that parts share, **Variants** the seed, and **Placement** the places in the world |
| 11 | Settings | Every setting of the selected part. Names with a small arrow fold open |

## Build a mushroom from nothing

The [templates](/iris/studio/56-procedural#grow-your-first-tree) are the quick way to a tree. This is the way to an object of your own.

<div class="studio-demo">
<p><strong>A giant mushroom from two parts</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/designer-build-editor.webm" aria-label="An empty recipe gets a stem and a flat half ball on top of it, the shape of a giant mushroom" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack**, click **New**, the plus beside the search, and choose **Recipe**.
2. Type `Red cap` in **Name**.
3. Click **Start with**, choose **Required fields only** and click **Create**. The recipe is empty, and the preview says **Add at least one root part.**
4. Click **Add root**, the plus beside **Hierarchy**, and choose **Stem**. It becomes the stalk. Type `7` under **Length**.
5. The stem is selected, so a child grows from its tip. Click **Add child**, the bent arrow, and choose **Blob**.
6. Type `4` under **Radius** and `0` under **Depth**. The ball becomes half a ball that is flat below.

The shape is there, all in gray stone. Each part takes its blocks from a role, a name such as `stalk` or `cap`.

<div class="studio-demo">
<p><strong>Blocks for stalk and cap</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/designer-materials-editor.webm" aria-label="The gray mushroom gets a pale stalk, then a second role with a red block for the cap" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

7. Open the **Materials** tab and click the block of **main**. Search for `mushroom_stem` and click **Use block**. Stalk and cap both use it.
8. Click **Add role**, type `cap` and click **Add role** below it. Click its block and choose `red_mushroom_block`.
9. Click the blob in the **Hierarchy**, click **Role** and choose `cap`.

Studio saves the recipe in your project after every step. It has no **Save** button, and nothing is lost when you open another file. [Put it in a biome](/iris/studio/56-procedural#put-it-in-a-biome) to see it in the world.

## Add, move and remove parts

**Add root** and **Add child** open the same panel.

![The Add part panel with the shapes, from Stem to Snippet](https://media.volmitsoftware.com/iris-assets/studio/blocks/designer-add.webp)

[How a recipe is built](/iris/studio/56-procedural#how-a-recipe-is-built) says what each shape makes. A part arrives with values that already look like something, and the preview shows it at once. A **Group** arrives empty. The preview then says **add a shape or a child.** and draws nothing until you give the group a child or remove it.

**Add child** adds the part to the selected one. For four shapes the panel asks where, at the top:

| Choice | Appears for | What it means |
|---|---|---|
| **Child** | Every part | It grows from the end or the top of the selected part |
| **Option** | **Alternatives** | It is one more thing the variants choose from |
| **Limb tips** | **Colony** | It grows at the end of every branch |
| **Fingertips** | **Hand** | It grows at the tip of every finger |

These are the tools below the hierarchy. They change the selected part together with everything that grows from it.

| Name | What it does | Good to know |
|---|---|---|
| **Move part** | Attaches it to another part. A list shows every place it fits, and **Root** puts it on the ground | Its settings stay. Its size can still change when it depends on its parent, as with **Length scale** |
| **Move part up**, **Move part down** | Change its place among its neighbors | Parts further down are placed later and replace the blocks of earlier ones, unless their **Mode** is `FILL` |
| **Duplicate part** | Makes a copy beside it | Change one number in the copy, or give it another **Offset** |
| **Save part** | Keeps it in your [library](#use-a-part-again) | |
| **Remove part** | Deletes it | `Ctrl` + `Z` brings it back |

A gray button does not apply. The part that **Branches** copies cannot be moved or removed, for example, because branches need one.

Give a part a **Role** early on. Parts with the same role are made of the same blocks, so two parts that should differ need two roles. The hierarchy shows the role behind the shape, such as **1 Stem · stalk**, and that is easier to read than a list of ten stems.

## Look at it from every side

| Control | What it does |
|---|---|
| Right mouse button | Turns the object |
| Left mouse button | Moves the picture |
| Mouse wheel | Comes closer or goes away |
| **Object layer**, the ruler on the right (**Y**) | Cuts off the top or the bottom, so you can look into a crown or a room |
| **Z range**, **X range** | Cut off slices from the sides |
| **Frame selection** | Centers the picture on what the rulers leave |
| **Perspective** | Draws near blocks [larger than far ones](/iris/studio/51-world-3d#turn-move-and-zoom) |
| **Surface** | Clears all three cuts |
| **Fit object** | Puts the camera back to where it started and shows the whole object |
| **Download** | [Saves the variant](/iris/studio/47-download-blocks) as a picture, a schematic or an object, with the cuts you made |

Drag the end of a ruler to cut. Drag with the middle mouse button to move both ends together, which walks a slice through the object. With the ruler selected, the arrow keys move an end by one block, `Shift` makes it eight, and `Space` switches between the two ends.

**Subtree** hides all parts but the selected one and its children. Use it to work on a single branch of a dense tree, and click **Whole model** to see everything again. The line below the preview shows how many blocks you see and which part is selected.

A part with a **Chance** or a **When** is missing from some variants. Click the small pictures until you find one that has it.

> The preview is a sketch that Studio draws itself, and it says **Sketch** beside the number of variants. With the [desktop app](/iris/studio/73-desktop-app), **Generate variants** builds them with Iris and the word changes to **Iris**. Those are the blocks you get in the world. The sketch also stops at a very large number of blocks and then says **Only part of this large recipe is drawn.** A lower **Count** or **Depth** of the branches makes it fit.
{.is-info}

## Numbers, ranges and curves

A length does not have to be one number. The pencil beside a value opens the other ways to write it.

<div class="studio-demo">
<p><strong>Five needles, no two alike</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/designer-number-editor.webm" aria-label="Five equal rock needles in a row get lengths between 6 and 22 blocks and run to a point at the top" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Select a stem and click the pencil beside **Length**. In the clip, a [cluster](/iris/studio/56-procedural#cluster) copies this stem five times.
2. Click **Range**. Type `6` under **Minimum value** and `22` under **Maximum value**.
3. Click **Apply Length**. Every copy gets a length of its own.
4. Click the pencil beside **Taper** and click **Keyframes**. The left edge of the graph is the foot of the stem, the right edge its tip.
5. Drag the point at the right edge down to 0. A click into the graph adds a point between the two.
6. Click **Apply Taper**. The needles run to a point.

| Name | What it does | Use it for |
|---|---|---|
| **Constant** | One number | Anything that is always the same |
| **Range** | A number between **Minimum value** and **Maximum value**. The value of a part is drawn again for every copy of it | Lengths, sizes and angles, so no two objects are alike |
| **Min and max** | The same, and both ends can be a curve or a param | A range that gets narrower toward the tip |
| **Keyframes** | A line through points. **Position 1** is where the first point is, from 0 to 1, and **Value 1** how high it is | A thick foot, a bulging cap |
| **Curve** | A ready shape between **from** and **to** | A soft change without placing points |
| **Param** | Follows a [param](/iris/studio/56-procedural#params) of the recipe. **Times** multiplies it, **Plus** adds to it | Sizes that have to grow together. It appears once the recipe has a param |

Keyframes and curves run along the part, from its foot (0) to its tip (1). In a part that **Branches** copies, they run along the trunk instead: the left end is for the lowest branch, the right end for the highest.

**Keyframes** has three helpers. **Add midpoint** puts a point into the widest gap, the cross beside a point removes it, and **Reset points** starts again with a straight line from 1 down to 0.

These are the shapes of **Curve**:

| Shape | What it does | Its own values |
|---|---|---|
| **linear** | A straight line | |
| **smooth** | Starts and ends gently | |
| **power** | Starts slowly and gets steep, or the other way round below 1 | **exponent**, 2 |
| **sigmoid** | Flat at both ends with a step between them | **steepness**, 10, and **mid**, 0.5, where the step is |
| **bell** | A bump: from **from** up to **to** and back | **mid**, 0.5, and **width**, 0.15 |
| **periodic** | Several bumps with narrow tops | **periods**, 4, and **sharpness**, 8 |
| **sine** | Even waves | **periods**, 1 |

**Cancel** closes the panel without a change. The cross beside a value takes the setting out of the recipe, and Iris uses its default again. **Apply** stays gray while the maximum is lower than the minimum.

## Use a part again

A cap you like fits on more than one mushroom. **Save part** keeps the selected part, with everything that grows from it, in a library on this device.

<div class="studio-demo">
<p><strong>From one recipe into another</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/designer-library-editor.webm" aria-label="A mushroom is saved to the library and added to a boulder in another recipe" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Select the part and click **Save part**, the disk below the hierarchy.
2. Type a name under **Part name** and click **Save to library**. Every name can be used once.
3. Open another recipe. It can belong to another project.
4. Select the part it should grow on and click **Add child**. Scroll the panel down to **Saved parts** and click its name.

The part brings its materials and params with it. When the recipe already has a role of that name with other blocks, the copy gets another name, so nothing that is there changes. The cross beside a saved part removes it from the library and leaves all recipes as they are.

There are three more ways to use something twice:

| You want to | Use |
|---|---|
| Copy a whole recipe of this pack into this one | **Insert another recipe** at the bottom of the **Add part** panel |
| Place another recipe or a saved object inside this one, and follow its changes | The part [**Object**](/iris/studio/56-procedural#object) |
| Share one part between recipes, so a change reaches all of them | A [snippet](/iris/studio/41-edit-settings#snippets). **Snippet** appears in the panel when the pack has one for parts |

## Undo

Every click and every number is one step. `Ctrl` + `Z` takes the last one back, and `Ctrl` + `Shift` + `Z` brings it back again. On a Mac use `Cmd`. [History](/iris/studio/43-search-history) lists the older versions of the project.

## Compare objects

**Compare** in **Views → Objects** shows two models beside each other and counts their blocks. Use it to see what a change did, to pick the better of two trees, or to check how much larger one is.

<div class="studio-demo">
<p><strong>Two poplars side by side</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/compare-two-editor.webm" aria-label="Two poplars are chosen, the right one is turned, and the sides are swapped" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Press `O` for **Views → Objects**, click a tree in the grid and then **Compare** below its picture. The tree is on the left.
2. Click the name on the right and choose a model. The list has every saved object and every recipe of the pack, and the search field narrows it.
3. Turn and cut each side as you like. They move separately.
4. Read the table below. **Change** is the number on the right minus the number on the left.
5. Click a block in the table to see it alone, with its [states](/iris/studio/01-concepts#block-state).

![Two trees side by side with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/compare.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Left model** | Chooses the model on the left |
| 2 | **Swap sides** | Exchanges left and right |
| 3 | **Right model** | Chooses the model on the right |
| 4 | **Open Right model** | Opens the editor of the model. Both sides have this button |
| 5 | Size | Width, height and depth, the number of blocks, and where the model comes from: **IOB** is a saved object, **Sketch** a recipe that Studio drew, **Iris** a recipe that Iris built |
| 6 | **… block states** | How many different blocks both models have together |
| 7 | **Left**, **Right**, **Change** | How often each block appears |

For a recipe, two arrows below the preview change the variant. **#0** is the first one. Drag the line between the two sides to give one more room, and the line above the table to make the pictures taller.

To compare two versions of the same recipe, copy it before you change it: **Manage resource**, the three dots at the top right of the open recipe, then **Duplicate**. Click **Compare** again, or another object in the grid, to see one model alone.
