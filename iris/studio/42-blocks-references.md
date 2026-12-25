---
title: "Iris Studio: Blocks and references"
description: "Pick blocks and their states, connect one thing with another, and make what is missing on the way"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, iris-studio, blocks, references, mods"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Two kinds of values come up all the time. One is a block, such as grass or stone. The other is a reference to something else in your pack, such as the biome that a region uses. Studio has a list to choose from for both, so you never have to type a name from memory.

## Choose a block

<div class="studio-demo">
<p><strong>Give a biome another ground</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/pick-block-editor.webm" aria-label="Replacing the grass of a biome with podzol in the block picker" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack → Biomes → Rolling hills** and click the tab **Settings**.
2. Click `layers`, then **Item 1**, then `palette`. A palette is the list of blocks a layer is made of. This one holds one block, `minecraft:grass_block`.
3. Click `minecraft:grass_block` to open the entry, then click the value of `block`. The list of all blocks opens.
4. Type `podzol` into **Find a block** and click **podzol**.
5. Click **Use block**. The preview shows the new ground.

![The block picker with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/block-picker.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Back** | Closes the list without a change |
| 2 | **Find a block** | Shortens the list. A part of the name is enough |
| 3 | The blocks | 48 on a page. **Previous** and **Next** turn the page |
| 4 | The chosen block | Its picture, its name and its key. The key, such as `minecraft:oak_log`, is what the pack stores |
| 5 | **Use block** | Takes the block |
| 6 | **Block states** | How the block stands or looks. [Block states](#block-states) explains them |
| 7 | **Set state** | For a state that is not in the list |

The same list opens wherever a block is needed. Colors, ores, trees, buildings and block rules all use it.

## Block states

Many blocks come in more than one form. A log can stand up or lie down, stairs can face four ways, grass can have snow on it. Minecraft calls these forms block states. Each state has a name and a value:

| State | Example | What it changes |
|---|---|---|
| `axis` | A log | `y` stands up, `x` and `z` lie down |
| `facing` | Stairs, a chest | The direction it looks: `north`, `east`, `south`, `west` |
| `half` | Stairs, tall plants | The upper or the lower half |
| `waterlogged` | Stairs, a fence | `true` puts water into the block |
| `snowy` | Grass, podzol | `true` gives it a white side |
| `persistent` | Leaves | `true` keeps them when there is no log nearby |

**Default** leaves the state out, and the block looks the way it does when you place it. Choose a value only if you need a certain form. **Reset states** sets all of them back to **Default**.

After you use the block, its states are in `data` below `block`. You can change them there as well.

## Look at blocks without a project

**Browse blocks** on the [start page](/iris/studio/44-projects-templates) opens the same list to look around in. It shows every block of the Minecraft version at the top, with all its states. It is a good place to find the key of a block that you know only from its looks. **Back** returns to the start page.

## Blocks of a mod

Studio knows the blocks of Minecraft. A block that comes from a mod or another plugin is not in the list, but you can still use it:

1. Type the full key into **Find a block**, for example `somemod:marble`. The part before the colon is the name of the mod.
2. Click **Select somemod:marble**.
3. If the block has states, click **Set state**, type the **State name** and the **State value**, and confirm.
4. Click **Use block**.

![A block that is not in the list](https://media.volmitsoftware.com/iris-assets/studio/workspace/block-mod.webp)

Studio cannot draw such a block or check its name, so read the key again before you go on. The server has to have the mod. Without it Iris uses the backup of the block, if there is one.

In the [wizard](/iris/studio/30-wizard-project) you can choose from the blocks of Minecraft. Change a block to one of a mod after you have created the project.

## Reuse a block under a name of your own

If you use the same roof block with the same states in twenty places, give it a name. Then you can change all twenty at once.

1. Click **New** in **Pack**, choose **Block**, type `Roof` into **Name** and click **Create**.
2. Click **Edit block and states**, choose `oak_stairs`, set `facing` and click **Use block**.
3. Wherever you choose a block, click **Pack blocks** in the list. It shows the blocks of your project only.
4. Click **Roof** and then **Use block**.

A setting that uses **Roof** takes over its states. Under **Block states** you see **Inherits**, followed by the block behind the name. Set a state to change it in this one place only.

**Choose backup** in the block names a second block for Minecraft versions that do not have the first one. [Blocks and mods](/iris/studio/57-blocks-mods) has the rest.

## Choose something else in the pack

A region lists its biomes, a biome its trees, a chest its loot table. Each of these is a reference.

<div class="studio-demo">
<p><strong>Give a region another biome and look at it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/reference-editor.webm" aria-label="Replacing the biome of a region, opening the biome from there and going back" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack → Regions → Starter**, click **Settings** and then `landBiomes`. These are the biomes that grow on land.
2. Click the name **Rolling hills** in **Item 1**. A list shows every biome of the project with its picture.
3. Type `flower` and click **Temperate Flower Forest**.
4. Click the arrow out of a box to open the biome.
5. Click **Back**. You are at the same setting again.

![The list of biomes for a reference](https://media.volmitsoftware.com/iris-assets/studio/workspace/reference-picker.webp)

The list only offers what fits. A biome setting shows biomes, a loot setting shows loot tables. For an object it offers the saved objects and the recipes.

To add an entry in place of changing one, click **Add item**. If there are two forms, Studio asks which one you want:

| Form | What it is |
|---|---|
| **Reference** | The biome, tree or table alone |
| **Weighted entry** | The same with a weight. A weight of 2 is chosen twice as often as a weight of 1 |

## Make what is missing on the way

You do not have to leave the setting when the biome, tree or table you need does not exist yet.

<div class="studio-demo">
<p><strong>Make a biome from inside a region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/create-reference-editor.webm" aria-label="Adding an entry to a region and creating the biome Pine Coast from the list" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. In the settings of the region, open `landBiomes` and click **Add item**.
2. Choose **Reference**. The list of biomes opens.
3. Click **Create biome** below the list. The panel **New biome** opens.
4. Type `Pine Coast` into **Name** and click **Create**.

The biome exists, and the region already uses it. One **Undo** takes back both.

## When a reference is broken

A reference is broken when the thing it names is not there, for example after you deleted it. The name turns red, and **Project issues** at the top right turns red too. [Repair a missing file](/iris/studio/45-check-export#repair-a-missing-file) shows how to fix it.

To find out where a biome, a tree or a table is used before you change it, open it and click [Uses](/iris/studio/40-workspace#see-what-points-where).

## Pack mods

**New** also offers the kind **Mod**. A mod describes changes for a whole pack: one block for another, a biome added to a region, another sea level. You edit it on its tab **Design**, which [Blocks and mods](/iris/studio/57-blocks-mods) explains.

> Iris reads the mods of a pack but does not apply them when it makes a world. Do not rely on them for a server.
{.is-warning}

These ways do work:

- To swap a block that has a [name of its own](#reuse-a-block-under-a-name-of-your-own), change it once under **Pack → Blocks**.
- To change a palette or a plant that several biomes share, change it once under **Pack → Shared settings**. These parts are called [snippets](/iris/studio/41-edit-settings#snippets).
- To change the pack of somebody else, [open it](/iris/studio/44-projects-templates#open-a-pack) and edit your copy.
