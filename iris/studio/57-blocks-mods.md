---
title: "Iris Studio: Blocks and mods"
description: "Give a block a name of its own, choose a replacement for servers that don't have it, and use blocks from mods and plugins"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, iris-studio, blocks, mods, plugins, backup"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Pack → Blocks** is the place for blocks that need more than a click in the [block picker](/iris/studio/53-palettes#choose-a-block): a block you use in many places, a block with a replacement for other Minecraft versions, or a block that comes from a mod or a plugin. **Pack → Mods** below it holds changes to a pack. The tab **Design** of an entry is its editor.

A project from a template can do without them. **Blocks** and **Mods** appear in **Pack** as soon as you have made the first one.

| You want to | Go to |
|---|---|
| Look at a block and its states | [Look at a block](#look-at-a-block) |
| Change a block in twenty places at once | [Give a block a name of its own](#give-a-block-a-name-of-its-own) |
| Use a block that some servers don't have | [A block with a backup](#a-block-with-a-backup) |
| Use blocks of a mod or a plugin | [Blocks of mods and plugins](#blocks-of-mods-and-plugins) |
| Know what **Mods** in the pack are | [Pack mods](#pack-mods) |

## Look at a block

A block is one cube of the Minecraft world, or something that takes its place, such as a stair or a flower. Its id says which one it is: `minecraft:oak_log`. The part before the colon tells you where it comes from, and you can leave out `minecraft:`.

Many blocks come in several forms, for example a log that stands or lies. These are its [states](/iris/studio/01-concepts#block-state). The id with states looks like this: `minecraft:oak_log[axis=x]`.

To look at a block, open the block picker in any [palette](/iris/studio/53-palettes#choose-a-block) and click the block. You see its picture, its id and all states it has. **Back** leaves without a change. In an object, click a block in the list and then **Inspect block**.

Studio lists the blocks of the Minecraft version that stands at the top of the picker. While you are [connected to a server](/iris/studio/70-connect-server), it lists the blocks of that server, with those of its mods and plugins.

## Give a block a name of its own

An entry in **Pack → Blocks** holds one block with its states under a name you choose. Everywhere else you use the name. When you want another block, you change this one entry.

![A block of the pack with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/blocks-view.webp)

| | Name | What it does |
|---|---|---|
| 1 | **New block** | The plus at the top of the list adds an entry |
| 2 | **Edit block and states** | Opens the block picker |
| 3 | Picture | The block with the states you chose |
| 4 | **Block states** | Each state in a line of its own. **Default** leaves it to Minecraft |
| 5 | **Weight** | How often the block is chosen in a list of blocks |
| 6 | **Backup** | [The replacement](#a-block-with-a-backup) |
| 7 | **Add tile data** | What a block with contents holds, such as a sign or a spawner |

**Used by** below the states lists every setting that uses the name. Click a line to open it there. **All references** appears when there are more than twelve, and opens the tab [Uses](/iris/studio/64-pack-references).

| Name on screen | What it does | Starts with | What changes |
|---|---|---|---|
| **Weight** | The shares of this block in a mix | `1`, from 1 to 1000 | The palette that uses the block has a [weight of its own](/iris/studio/53-palettes#mix-blocks-in-a-layer), and that one counts. Leave this at 1 |
| **Debug** | Writes a line to the server console when the block is used | **False** | For finding out why a palette places nothing. It also needs the debug option in the [settings of Iris](/iris/03-configuration) |
| **Choose backup**, **Clear backup** | Sets or removes the replacement | none | See below |
| **Add tile data**, **Tile data** | Opens the contents of the block as a list of settings | none | It does not come along when you use the block by its name. Set it on the block in the palette, with the pencil beside it |
| **Save as template** | Keeps the block for your [other projects](/iris/studio/44-projects-templates) | | |
| **New block** | Adds another entry | | |

To use the name, open the block picker and click **Pack blocks**, which is there as soon as the pack has a block of its own. The picker shows only the blocks of your pack. Choose yours and click **Use block**. It says **Inherits** and the block behind the name. States you set here are for this one place, and it keeps them when you change the entry.

One name can stand for another name, as long as they don't go round in a circle. Studio tells you when they do: **Circular reference. Choose a different base block.**

## A block with a backup

Minecraft gets blocks with almost every version, and mods bring their own. A server that doesn't have a block can't place it. The backup says what Iris places instead.

<div class="studio-demo">
<p><strong>A block of a mod with a replacement</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/blocks-backup-editor.webm" aria-label="The block Amber floor gets a block of a mod and orange terracotta as its backup, and is then added to the ground of a biome" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack**, click **New**, the plus beside the search, and choose **Block**.
2. Type `Amber floor` in **Name** and click **Create**. Click the tab **Design**.
3. Click **Edit block and states**. Type the full id of the block, here `amberworks:amber_tiles`, and click **Select amberworks:amber_tiles**. Then click **Use block**.
4. Click **Choose backup**, search for `orange_terracotta` and click **Use block**.
5. Open a biome in **Pack → Biomes** and click **Design**, then **Materials**. Click **Add material**, then **Pack blocks**.
6. Choose **Amber floor** and click **Use block**.

On a server with that mod, the ground has amber tiles. On all other servers it has orange terracotta. Without a connection to a server, Studio draws the mod block as a plain light cube, never as its backup.

This is the order in which Iris looks for a block:

1. The block itself, in the list of the running server.
2. The same block under its later name, when Minecraft has renamed it.
3. The setting [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) of your dimension. It replaces a block in the whole pack. Use it when many files use the same block.
4. The backup.

> When all of them fail, Iris leaves out what needs the block: the ore, the plant, the object, or the whole biome when the block is in its ground. The rest of the world is made as usual. The command `/iris pack compat` lists what is missing on your server.
{.is-warning}

Choose a backup of the same shape and a similar color. Stairs replaced by stairs keep the roof a roof. A backup can have its own backup: open it with the pencil and add one.

## Blocks of mods and plugins

Iris can place blocks that do not belong to Minecraft. They come from two sources:

| Source | Which servers | Example of an id |
|---|---|---|
| A mod with blocks | Fabric, Forge and NeoForge. Players need the mod as well | `amberworks:amber_tiles` |
| A plugin with blocks, such as ItemsAdder, CraftEngine, Nexo or Oraxen | Paper and other plugin servers | `itemsadder:forest/amber_ore` |

[Integrations](/iris/28-integrations#use-a-custom-block-in-a-pack) lists the plugins, their versions and how their ids are written.

There are two ways to choose such a block:

- **With a connection.** [Connect Studio to the server](/iris/studio/70-connect-server). The picker then has all blocks of the server, and you search for them by name.
- **Without one.** Type the full id into **Find a block**, with its colon. **No block matches this search.** appears, and below it the button **Select** with your id.

Without a connection, Studio has no picture for the block. The picker and the editor show a small cube icon, and cross-sections and the land draw a plain light cube. The word **Unknown** stands beside the name. The pack works all the same. Compare the id with the one in the mod, because a typing error looks exactly like this. [Project issues](/iris/studio/45-check-export#project-issues) can't tell you either: without a connection, Studio does not know which blocks the mod has. With one, it reports an id that the server does not have.

If the block has states that Studio doesn't know, click **Set state** in the picker. Type the name under **State name**, such as `facing`, and the value under **State value**, such as `north`. **Reset states** removes them all.

> Give every block of a mod or plugin a backup. The pack then also works on a server without it, for example when you share it.
{.is-success}

## Pack mods

**Pack → Mods** has nothing to do with the mods of Minecraft. An entry describes changes to a pack, for example another block in place of oak leaves, or one more biome in a region, and leaves the files of the pack as they are.

> Iris loads the files in the folder `mods` but does not apply them when it makes a world. A pack mod changes neither the world nor the previews. To change a world, edit the biome, region or object itself.
{.is-warning}

You can still open one, for example to read what a pack of somebody else contains.

![A pack mod with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/blocks-mod.webp)

| | Name | What it holds |
|---|---|---|
| 1 | **Biome replacers**, **Region replacers**, **Object replacers**, **Style replacers** | One biome, region, object or [noise style](/iris/studio/58-noise) in place of another. The plus asks for the one to find, then for its replacement. **Replace type only** keeps the zoom and the other settings of a noise style |
| 2 | **Replace blocks** | A rule for blocks: **Match blocks**, **Replacement palette**, **Match block states exactly** (**False**) and **Chance** (`1`) |
| 3 | **Name**, **Dimension**, **Sea level** | What the file is called, the dimension it is meant for (empty means any), and another sea level from -1 to 512. `-1` keeps the level of the dimension |
| 4 | **Inject regions**, **Remove biomes**, **Remove regions**, **Remove objects** | Regions to add, and parts to leave out |

Below the block rules, **Injections** has **Inject biome**, **Place object in biome** and **Place object in region**. **All mod settings** opens the tab **Settings**.

These ways reach the same goals in a world:

| You want to | Do this |
|---|---|
| Use another block in the whole pack | Give the block [a name](#give-a-block-a-name-of-its-own), or set `blockFallbacks` for a block that the server doesn't have |
| Use other blocks in one object | [Swap blocks of an object](/iris/studio/54-objects#swap-blocks-of-an-object) in its placement |
| Add a biome to a region | [Geography](/iris/studio/52-geography) |
| Place an object | [Place an object in a biome](/iris/studio/54-objects#place-an-object-in-a-biome) |
| Move the sea level | The setting `fluidHeight` of the [dimension](/iris/11-dimensions) |
