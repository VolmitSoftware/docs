---
title: "Iris Studio: Materials"
description: "Choose the blocks your land is made of, layer by layer"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, palettes, blocks, biomes"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A palette is a short list of blocks that Iris picks from, like the colors on a painter's board. Palettes decide what the ground of a [biome](/iris/studio/01-concepts#biome) is made of: the grass you walk on, the dirt below it and the stone below that.

To change them, open the arrow beside **Biomes** in the tree on the left, click a biome, and then **Design** and **Materials**. The [**Dimension**](#rock-and-water-of-the-whole-dimension) has the same tab. A palette in the list [**Shared settings**](#share-a-palette-between-biomes) shows the same editor on its tab **Design**.

## The editor

![The Materials tab of a biome with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes.webp)

| | Name | What it does |
|---|---|---|
| 1 | Tree | The biomes of your pack are below **Biomes** |
| 2 | **Surface**, **Sea water**, **Cave ceiling**, **Walls**, **Slabs** | The places in a biome that have blocks of their own. [Each one is explained below](#the-other-places-in-a-biome) |
| 3 | Cross-section | A piece of ground, 22 by 14 blocks wide and up to 30 deep, cut out so that you see every layer |
| 4 | **Only this layer**, **Resample** | Hides the other layers, and rolls the picture again |
| 5 | **Add layer**, **Material templates** | Puts another layer at the bottom, or takes a finished stack |
| 6 | Layers | The stack from top to bottom, with its blocks and its thickness. Click a layer to change it |
| 7 | Layer | How thick the chosen layer is and how its blocks are spread |
| 8 | **Blocks** | The blocks of the chosen layer, with the share each one gets |

Hold the right mouse button on the cross-section to turn it, and scroll to come closer. The three sliders **X**, **Y** and **Z** cut slices off, so you can look inside. **Frame selection** and **Surface** bring the camera back, **Perspective** draws near blocks [larger than far ones](/iris/studio/51-world-3d#turn-move-and-zoom), and **Download** saves the picture or [the blocks](/iris/studio/47-download-blocks).

Every change is made in your project at once and can be undone with `Ctrl` + `Z`.

## Build the ground from layers

Iris covers the land from the top down. The first layer is the block under your feet. The second begins where the first one ends, and so on. Below the last layer comes the [base rock](#rock-and-water-of-the-whole-dimension) of the dimension, which is stone unless you change it.

<div class="studio-demo">
<p><strong>Grass, dirt and andesite</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-layers-editor.webm" aria-label="Adding a layer of dirt and a layer of andesite below the grass of a biome, setting their thickness and changing their order" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the arrow beside **Biomes**, click **Rolling hills**, and then **Design** and **Materials**. This biome of the **Rolling hills** template has one layer: `grass_block`, one block thick.
2. Click **Add layer**. The block picker opens. Type `dirt` in **Find a block**, click `dirt` and then **Use block**.
3. Type `4` in **Max thickness** and `2` in **Min thickness**. Iris chooses a thickness between the two for every column. It changes slowly across the land, so a cut this small often looks even.
4. Click **Add layer** again and choose `andesite`. Type `3` in both fields. A layer with the same number twice is equally thick everywhere.
5. Hold the right mouse button on the cross-section and drag to look at the cut from the side.
6. Click a layer and use the arrows above **Min thickness** to move it up or down.

| Name on screen | What it does | Starts with | What changes |
|---|---|---|---|
| **Min thickness** | The thinnest the layer can be, in blocks | `1`, from 0 to 2032 | At `0` the layer is missing in some columns, and the layer below shows. If you type more than the maximum, the maximum moves up with it |
| **Max thickness** | The thickest it can be | `1`, from 1 to 2032 | A larger gap to the minimum gives a more uneven lower edge. If you type less than the minimum, the minimum moves down with it |
| **Move layer up**, **Move layer down** | Change the order | | The top layer is what you see on the land. Grass with another layer above it is buried |
| **Duplicate layer** | Copies the layer below itself | | The copy has the same blocks and settings, ready to change |
| **Remove layer** | Takes the layer out | | The layers below move up. The last **Surface** layer cannot be removed |

These are the three layers of the forest floor below, with another thickness for the dirt each time. **Layer zoom** of the dirt is `0.5` here, so that its lower edge changes within a few blocks.

| 2 to 4 blocks | 2 to 10 blocks | 10 blocks |
|---|---|---|
| ![Dirt layer from two to four blocks thick](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-thin.webp) | ![Dirt layer from two to ten blocks thick with an uneven lower edge](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-uneven.webp) | ![Dirt layer of ten blocks everywhere](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-thick.webp) |

> Two to four blocks of dirt look natural. Thick soil hides the stone on cliffs and river banks, and players dig longer before they reach it. A single layer of grass shows stone at every step in the ground.
{.is-info}

## Mix blocks in a layer

A layer can hold several blocks. **Weight** says how many shares each one gets.

<div class="studio-demo">
<p><strong>Grass with podzol and coarse dirt</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-mix-editor.webm" aria-label="Adding podzol and coarse dirt to the grass layer and giving the grass a weight of four" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the layer, then **Add block**, the plus beside **Blocks**. Choose `podzol` in the picker. Both blocks have weight `1`, so each covers half of the ground.
2. Type `4` in **Weight** below `grass_block`. There are five shares: grass gets four of them, 80%. Podzol gets one, 20%.
3. Click **Add block** once more and choose `coarse_dirt`. The six shares are 66.7%, 16.7% and 16.7%.
4. Click **Resample**, the icon with two arrows, to see another throw of the dice. It changes this picture only.

![The same two blocks three times: moss with weight 1, 3 and 9 against terracotta with weight 1](https://media.volmitsoftware.com/iris-assets/studio/blocks/recipe-palette-weight.webp)

*Moss with a weight of 1, 3 and 9, orange terracotta always with 1.*

| Name on screen | What it does | Starts with | What changes |
|---|---|---|---|
| **Add block**, the plus beside **Blocks** | Adds a block to the layer | | The block starts with weight 1 and takes its share from all the others |
| **Weight** | The shares of this block | `1`, from 1 to 1000 | Only the ratio counts: 2 and 1 is the same as 20 and 10. The percentage above it shows the result |
| The block itself | Opens the picker to swap it | | The weight stays |
| **Inspect block**, the magnifier | Shows the block in 3D with its id and states | | |
| **Block settings**, the pencil | Opens the entry on the tab **Settings**, with the [states, the backup and the rest](/iris/studio/57-blocks-mods#a-block-with-a-backup) | | |
| **Remove block**, the cross | Takes the block out | | Its share goes to the others. The last block of a layer stays |

> Choose blocks of similar brightness for a calm surface, such as grass with moss, or stone with andesite and tuff. A bright block in a dark mix stands out as dots from far away.
{.is-info}

## Patches or speckles

Weights say how much of each block there is. **Layer noise** and **Layer zoom** say where it goes. Noise is a pattern of numbers that Iris computes for every place, see [the word noise](/iris/studio/01-concepts#noise).

| Name on screen | What it does | Starts with | What changes |
|---|---|---|---|
| **Layer noise** | The pattern that chooses between the blocks | `STATIC` | `STATIC` rolls a die for every spot. `SIMPLEX` and `PATCHES` give soft patches, `CELLULAR` gives fields with clear borders |
| **Layer zoom** | How large the pattern is | `5` | Higher values give larger patches of one block, lower values finer grain. The thickness follows it too: a layer of 2 to 10 blocks gains or loses one about every 40 blocks at `5`, and every 5 blocks at `0.5` |

To change the pattern, click **Layer noise**. The tab **Settings** opens at the `style` of the layer. Click `STATIC` in the line `style`, type `SIMPLEX` in the search field and choose it. The 67 styles have pictures of their patterns. [Terrain shapes](/iris/studio/58-noise) explains them, and the [noise atlas](/iris/studio/68-noise-atlas) shows them side by side.

![The list of noise styles, each with a small picture of its pattern](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-noise.webp)

These three pieces of land have the same two blocks on top, grass and coarse dirt with weight 1 each.

| `STATIC` | `SIMPLEX`, **Layer zoom** 1 | `SIMPLEX`, **Layer zoom** 2 |
|---|---|---|
| ![Hills in an even mix of grass and coarse dirt](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-pattern-static.webp) | ![Hills with many patches of grass and coarse dirt](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-pattern-patches.webp) | ![Hills with a few wide fields of grass and coarse dirt](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-pattern-fields.webp) |

> Patches are often wider than the cross-section, and then it shows one block only. Look at them in [3D world](/iris/studio/51-world-3d).
{.is-info}

## Choose a block

The same picker opens everywhere in Studio when a block is asked for.

<div class="studio-demo">
<p><strong>Find a block and set its state</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-block-editor.webm" aria-label="Searching for oak log in the block picker, choosing the axis x and using the block" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

![The block picker with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-picker.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Find a block** | Type part of a name. All blocks of the Minecraft version beside **Back** are listed, 48 on a page. **Previous** and **Next** turn the pages |
| 2 | A block | Click it to see it on the right |
| 3 | Name and id | The id is what the pack stores, with the states you chose |
| 4 | **Use block** | Takes the block and closes the picker. **Back** closes it without a change |
| 5 | **Block states** | The forms this block comes in, such as the `axis` of a log or the `facing` of a stair. **Default** leaves it to Minecraft |
| 6 | **Set state** | Sets a state by hand, for blocks whose states are not listed |

1. Click the plus beside **Blocks**.
2. Type `oak_log` and click `oak_log`.
3. Click `x` beside **axis**. The log in the picture lies down.
4. Click **Use block**.

**Pack blocks** appears beside the number of blocks when your pack has [blocks of its own](/iris/studio/57-blocks-mods). It hides the blocks of Minecraft. The blocks of the [mods in your project](/iris/studio/57-blocks-mods#add-a-mod-or-a-datapack) are in the list with their pictures. For any other block of a mod or plugin, type its full id, such as `forest:amber_ore`, and click **Select forest:amber_ore**. The picker has no picture for it, and the cross-section draws it as a plain light cube. The pack stores the id you typed.

## Start from a finished stack

<div class="studio-demo">
<p><strong>Turn green hills into sand</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-template-editor.webm" aria-label="Replacing the layers of a biome with the Sandstone template and looking at the sand in the 3D world" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Material templates**.
2. Click **Replace with Sandstone**. **Append Sandstone** would keep your layers and put the sand below them.
3. Press `5` for the [3D world](/iris/studio/51-world-3d) to see the biome in the land. Most of the first piece of land belongs to it. Hold the right mouse button and drag to look at it from all sides.

The layers are an ordinary copy. Change them like your own.

| Template | From top to bottom |
|---|---|
| **Forest floor** | 1 block of grass with podzol and coarse dirt, 2 to 4 of dirt with rooted dirt, 2 to 3 of stone with andesite |
| **Sedimentary rock** | 1 to 2 blocks of gravel with clay, 1 to 2 of calcite with diorite, 3 to 6 of tuff with stone |
| **Sandstone** | 2 to 3 blocks of sand with some suspicious sand, 3 to 5 of sandstone, 1 to 3 of smooth sandstone |
| **Volcanic stone** | 1 to 2 blocks of blackstone with basalt and magma, 2 to 5 of smooth basalt with tuff, 1 to 3 of deepslate |
| **Glacial shelf** | 1 to 2 blocks of snow with packed ice, 2 to 6 of packed ice with blue ice, 2 to 4 of stone with gravel |
| **Reef bed** | 1 to 2 blocks of sand with gravel and clay, 2 to 4 of sandstone with stone |

The land in the browser shows the same thing: one biome, seen from the same place, with grass and with the **Glacial shelf**.

| Grass | **Glacial shelf** |
|---|---|
| ![Green hills with rivers, and a small forest by the sea](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-land-grass.webp) | ![The same hills covered in snow and ice](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-land-ice.webp) |

Only the ground changes. Trees and flowers keep growing on it, because they are set in [the plants of the biome](/iris/studio/17-course-plants). The color of grass and leaves and the weather come from the Minecraft biome it is based on, see [Biomes](/iris/13-biomes).

> Sand and gravel fall when nothing is below them. Put a firm layer such as sandstone under them, as the template does.
{.is-warning}

## Bare rock on steep slopes

A layer can be limited to flat or to steep ground.

1. Click the grass layer, then **Layer settings**. The layer opens on the tab **Settings**.
2. Click **Add** beside `slopeCondition`, and open it.
3. Set `maximumSlope` to `2`.

Where the ground is steeper than that, Iris skips the layer and the next one comes to the top. With stone below the grass you get green meadows and gray cliffs. Slope is the height the ground gains over a few blocks: `0` is flat, and the preset range from 0 to 10 lets every slope through. The cross-section leaves slopes out, so look at the result in **3D world**. [Surfaces](/iris/16-surfaces-decorators-deposits#palette-layer) describes the exact rule.

| Grass on every slope | `maximumSlope` 2, stone below |
|---|---|
| ![Hills covered in grass](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-slope-any.webp) | ![The same hills with gray rock on the steep sides](https://media.volmitsoftware.com/iris-assets/studio/blocks/palettes-slope-flat.webp) |

## The other places in a biome

**Surface**, **Sea water** and **Cave ceiling** hold a stack of layers. **Walls** and **Slabs** hold one. All except **Surface** are empty at first, and an empty one does nothing.

| Tab | What it covers | What to use it for |
|---|---|---|
| **Surface** | The ground of the biome, from the top down. In a sea biome this is the bottom of the sea, and in a cave biome the cave floor | Grass, sand, snow, gravel |
| **Sea water** | The water of a sea biome, from its surface down. The bottom of the sea is in **Surface** | One layer of `ice` or `packed_ice` freezes the sea over |
| **Cave ceiling** | The roof of caves and the underside of overhangs | Dripstone, moss, basalt. It ignores slope conditions |
| **Walls** | Upright faces where the ground beside is three or more blocks lower, and cave walls | Stone or terracotta, so that cliffs do not show dirt |
| **Slabs** | The step where the next column is one block higher | A slab of the surface material makes hills smooth to walk on |

Click a tab, then **Choose first block**. The cross-section appears with the first layer. **Remove layer** empties the place again.

> **Walls** and **Slabs** also need the settings `postProcessingWalls` and `postProcessingSlabs` of the dimension, which are on unless you turn them off. Beaches keep their own material and get no cliff walls.
{.is-info}

## Rock and water of the whole dimension

Click **Dimension** in the tree, then **Design** and **Materials**. There are two tabs. **Choose first block** starts a palette.

| Tab | What it covers | Without a palette |
|---|---|---|
| **Base rock** | Everything below the layers of all biomes, down to the bottom of the world | Stone |
| **Fluid** | The sea, and the water in caves | Water |

A mix such as stone, andesite and tuff in **Base rock** with a wide pattern changes every cave and cliff of the world at once. Lava in **Fluid** turns the oceans into lava. Rivers, ponds and lakes have [their own fluid settings](/iris/studio/60-hydrology).

## Share a palette between biomes

A palette in the list **Shared settings** can be used by many biomes. Change it once, and all of them follow. To make one, click the plus beside **Shared settings** and choose its kind under **Setting**.

- A **Biome palette** holds one layer with a thickness. Biomes use it. The files are in `snippet/biome-palette`.
- A **Palette** holds blocks and a pattern without a thickness. Dimensions, procedural objects and structures use it. The files are in `snippet/palette`.

A layer that comes from such a file shows its name instead of the thickness fields. **Open shared setting** goes to the shared palette. **Inline layer** replaces the link with a copy, which you can then change for this biome alone. If the palette does not exist, **Unresolved material references** stands below the cross-section, and [the check of the pack](/iris/studio/45-check-export) names it. [Blocks and references](/iris/studio/42-blocks-references) shows how to link a palette, and its tab [Uses](/iris/studio/64-pack-references) lists everything that uses it.

## Where else palettes are used

The same list of blocks with weights and a pattern appears in many settings:

| Place | What it chooses | Page |
|---|---|---|
| Ground cover | Which flower or grass stands on a spot | [Plants](/iris/studio/17-course-plants) |
| Ores and other deposits | Which ore a clump is made of | [Surfaces](/iris/16-surfaces-decorators-deposits#deposits) |
| Procedural objects | The blocks of a tree, rock or house | [Procedural objects](/iris/studio/56-procedural#blocks-and-materials) |
| Placed objects | What a block of the object is replaced with | [Objects](/iris/studio/54-objects#swap-blocks-of-an-object) |
| Rivers and lakes | Their bed and their fluid | [Water](/iris/studio/60-hydrology) |
| Structures | Roads, walls and floors | [Structures](/iris/studio/18-course-structures) |
