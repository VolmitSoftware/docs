---
title: "Iris Studio: Materials"
description: "Choose the ground, the rock and the ores of your world, and find your way in the block picker"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, reference, design steps, blocks, ores"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Materials** is the seventh of the [design steps](/iris/studio/30-wizard-project). Here you choose the block people walk on, the rock below it, and the ores they find in that rock.

![The Materials step with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/materials.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Starter surface** | The top block of the starter biome. The button shows the block you have, for example **Starter surface · grass block** |
| 2 | **Base rock** | The rock below all layers, in the whole world |
| 3 | **All deposits** | Turns every row of the list on |
| 4 | **No deposits** | Turns every row off |
| 5 | A deposit | An ore or another block that lies in the rock. Click it to turn it on or off |
| 6 | **Layers** | A small piece of ground that shows the layers from the side |
| 7 | **3D** | The land with your materials |
| 8 | The sample | Hold the right mouse button and drag to turn it |

## Try it

<div class="studio-demo">
<p><strong>Podzol on white rock</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/wizard/materials-clip-editor.webm" aria-label="Choosing podzol as the starter surface and calcite as the base rock in the block picker and seeing both in 3D" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

The film uses **Rolling hills** without its ready-made regions, so that only the starter biome is in the picture.

1. Open **Materials** and click **3D**.
2. Click **Starter surface · grass block**. The block picker opens.
3. Type `podzol` in **Find a block**, click **podzol**, then **Use block**. The land turns brown. Podzol is the ground of old pine forests.
4. Click **Base rock · stone**. Type `calcite`, click **calcite**, then **Use block**. The sides of the land turn white.

## All settings

| Name on screen | What it does | Starts with | What changes in the world | Where it is stored |
|---|---|---|---|---|
| **Starter surface** | The top block of the starter biome | From the foundation: grass block, sand, snow block, basalt, moss block, crimson nylium or end stone | The ground of the starter biome. Ready-made regions and your own biomes keep theirs | The first entry of `layers` in `biomes/starter.json` |
| **Base rock** | The block that fills everything below the layers | Stone. In **Desert** sandstone, **Volcanic** blackstone, **Cavernous** deepslate, **Fantasy** calcite, **Underworld** netherrack, **End** end stone | Cliffs, cave walls and the deep underground of the whole world, in all regions | `rockPalette` in the dimension. It is left out while the rock is stone |
| **Overworld deposits** | Which ores and rocks lie in the base rock | All on. In an untouched **Blank** all off. **End** has no deposits | A deposit that is off cannot be found anywhere | `deposits` in the dimension |

"The dimension" is the file `dimensions/<identifier>.json`.

Changing the foundation always replaces **Starter surface**. It replaces **Base rock** only if you have not chosen a rock yourself.

## Starter surface

| Grass block | Mycelium |
|---|---|
| ![Hills covered with grass](https://media.volmitsoftware.com/iris-assets/studio/wizard/surface-grass.webp) | ![The same hills covered with mycelium](https://media.volmitsoftware.com/iris-assets/studio/wizard/surface-mycelium.webp) |

Choose a block that can lie on the ground. A few things follow from the choice:

- Plants need a fitting ground. Most flowers and saplings stand on grass block, dirt or moss block, and dead bushes on sand.
- Sand and gravel fall when nothing is below them, for example above a cave.
- The color of grass comes from the Minecraft biome behind yours, not from the block. [Your own colors](/iris/studio/41-edit-settings) are a setting of the biome.

## The layers below the surface

Between the surface and the base rock there can be more layers, for example dirt. Which ones you get depends on the foundation. Click **Layers** to see them.

| Rolling hills | Standard Overworld | Desert |
|---|---|---|
| ![One layer of grass block](https://media.volmitsoftware.com/iris-assets/studio/wizard/layers-none.webp) | ![Grass and podzol, dirt, stone](https://media.volmitsoftware.com/iris-assets/studio/wizard/layers-forest.webp) | ![Sand, sandstone, smooth sandstone](https://media.volmitsoftware.com/iris-assets/studio/wizard/layers-sandstone.webp) |

| Volcanic | Frozen | Cavernous |
|---|---|---|
| ![Basalt, smooth basalt, deepslate](https://media.volmitsoftware.com/iris-assets/studio/wizard/layers-volcanic.webp) | ![Snow, packed ice, stone](https://media.volmitsoftware.com/iris-assets/studio/wizard/layers-glacial.webp) | ![Moss, calcite, tuff](https://media.volmitsoftware.com/iris-assets/studio/wizard/layers-sedimentary.webp) |

| Foundation | Name of the set | First layer | Second layer | Third layer |
|---|---|---|---|---|
| **Standard Overworld**, **Tropical** | **Forest floor** | 1 block: grass block, podzol and coarse dirt mixed | 2 to 4 blocks: dirt, rooted dirt | 2 to 3 blocks: stone, andesite |
| **Desert**, **Archipelago** | **Sandstone** | 2 to 3 blocks: sand, some suspicious sand | 3 to 5 blocks: sandstone, cut sandstone | 1 to 3 blocks: smooth sandstone |
| **Volcanic** | **Volcanic stone** | 1 to 2 blocks: basalt | 2 to 5 blocks: smooth basalt, tuff | 1 to 3 blocks: deepslate |
| **Frozen** | **Glacial shelf** | 1 to 2 blocks: snow block, packed ice | 2 to 6 blocks: packed ice, blue ice | 2 to 4 blocks: stone, gravel |
| **Cavernous** | **Sedimentary rock** | 1 to 2 blocks: moss block | 1 to 2 blocks: calcite, diorite | 3 to 6 blocks: tuff, stone |
| All others | none | 1 block: the starter surface | | |

A layer with two numbers changes its depth from place to place, in the world and in **3D**. The base rock begins below the last layer.

**Starter surface** replaces the blocks of the first layer and keeps its depth and the layers below. In **Standard Overworld** the mix of grass, podzol and coarse dirt turns into the one block you choose. Choose grass block again to get the mix back.

### Depth, more layers and cliffs

This step has no fields for the depth of a layer, for mixes of several blocks or for steep slopes. You set all of that in [Materials](/iris/studio/53-palettes) after **Create project**, and [3D world](/iris/studio/51-world-3d) shows what each one does. A *palette* is a list of blocks that Iris mixes. The layers for the ocean floor and the shore are in [Water](/iris/studio/35-wizard-water), and the Iris guide explains [layers](/iris/13-biomes#layers-block-palettes) in full.

## Base rock

| Stone | Red sandstone |
|---|---|
| ![Hills with gray stone below](https://media.volmitsoftware.com/iris-assets/studio/wizard/rock-stone.webp) | ![The same hills with red sandstone below](https://media.volmitsoftware.com/iris-assets/studio/wizard/rock-red-sandstone.webp) |

The base rock is the block people dig through most. Keep two things in mind:

- It is one block for the whole world. A ready-made region with its own layers has them on top, and your base rock below.
- A soft rock such as snow makes digging very quick. A hard one such as obsidian needs a diamond pickaxe for every step down.

## Deposits

A *deposit* is a vein of blocks inside the rock, such as coal ore. Each row names the heights where the block can lie. A block can have several bands of height, and then the row shows all of them.

With **Floor** -64 and **Ceiling** 320, the list in a normal world is this:

| Deposit | Heights |
|---|---|
| **Granite** | Y -55 to 131 |
| **Andesite** | Y -55 to 91 |
| **Diorite** | Y -55 to 91 |
| **Gravel** | Y -55 to 131 |
| **Coal ore** | Y 136 to 319, Y 0 to 192 |
| **Iron ore** | Y 80 to 319, Y -24 to 56, Y -64 to 72 |
| **Gold ore** | Y -64 to 32, Y -64 to -48 |
| **Redstone ore** | Y -64 to 15, Y -64 to -32 |
| **Diamond ore** | Y -64 to 16, Y -64 to -4 |
| **Lapis ore** | Y -32 to 32, Y -64 to 64 |

The foundation **Underworld** has **Underworld deposits** instead:

| Deposit | Heights |
|---|---|
| **Magma block** | Y -55 to 131, Y -62 to -38, Y -62 to 16 |
| **Basalt** | Y -55 to 91 |
| **Quartz block** | Y -55 to 91 |
| **Gravel** | Y -55 to 131 |
| **Nether quartz ore** | Y -59 to 315 |
| **Nether gold ore** | Y -59 to 315 |
| **Ancient debris** | Y 68 to 76, Y -60 to 316 |

The bands stretch with the world. If you lower **Floor** or raise **Ceiling** in [World settings](/iris/studio/31-wizard-world), each band keeps its place between bottom and top, and the row shows the heights that result.

> **Blank** begins without deposits, so an untouched Blank world has no ores. Your first change in any step from **Foundation** to **Structures** turns all of them on. A name, or another **World seed**, is not such a change. As soon as you click in the list yourself, your choice stays. You find the deposits later in the [workspace](/iris/studio/41-edit-settings): open the dimension and search for `deposits`.
{.is-info}

The sketch in the browser does not draw deposits. How frequent a vein is, how large it gets and which blocks it can replace are settings of each entry in `deposits`. [Surfaces, decorators and deposits](/iris/16-surfaces-decorators-deposits#deposits) lists them.

## The block picker

**Starter surface** and **Base rock** open the same block picker. You meet it everywhere in Studio where a block is needed.

![The block picker with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/wizard/blocks.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Back** | Closes the picker and keeps the block you had |
| 2 | **Find a block** | Shows the blocks with that word in their name. With an empty field you see all blocks of Minecraft |
| 3 | The blocks | Click one to look at it on the right. **Previous** and **Next** appear when there is more than one page |
| 4 | **Use block** | Takes the block you are looking at |
| 5 | **Block states** | Variants of the block, for example **snowy** for a grass block. **Default** leaves the choice to Minecraft |

**Reset states** appears beside **Use block** after you change a state, and sets all of them back to **Default**. A block without variants says **This block has no listed states.**

The picker in the design steps has the blocks of Minecraft. Blocks from your own resource pack and from mods can be used after **Create project**. [Blocks and references](/iris/studio/42-blocks-references) and [Blocks and mods](/iris/studio/57-blocks-mods) show how.
