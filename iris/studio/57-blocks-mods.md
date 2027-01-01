---
title: "Iris Studio: Blocks and mods"
description: "Bring the ores, trees, biomes and blocks of mods and datapacks into a pack, name blocks and give them a replacement"
published: true
date: 2026-12-31T06:45:11.928Z
tags: "iris, iris-studio, blocks, mods, datapacks, plugins, backup"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Pack → Mods and datapacks** holds the mods and datapacks that you use in your project. It shows what each of them has, and brings its ores, plants, trees, biomes, structures, blocks and items into the pack.

**Pack → Blocks** is the place for blocks that need more than a click in the [block picker](/iris/studio/53-palettes#choose-a-block): a block you use in many places, or a block with a replacement for servers that don't have it. **Blocks** appears in **Pack** as soon as you have made the first one. The tab **Design** of an entry is its editor.

| You want to | Go to |
|---|---|
| Use a mod or a datapack in your pack | [Add a mod or a datapack](#add-a-mod-or-a-datapack) |
| Have its ores, plants and trees in your biomes | [Ores, plants, trees and structures](#ores-plants-trees-and-structures) |
| Have its biomes in your regions | [Biomes](#biomes) |
| Use its blocks and items | [Blocks and items](#blocks-and-items) |
| Use blocks of a plugin | [Blocks of mods and plugins](#blocks-of-mods-and-plugins) |
| Look at a block and its states | [Look at a block](#look-at-a-block) |
| Change a block in twenty places at once | [Give a block a name of its own](#give-a-block-a-name-of-its-own) |
| Use a block that some servers don't have | [A block with a backup](#a-block-with-a-backup) |

## Add a mod or a datapack

A mod is a `.jar` file. For Minecraft 1.20.1, use Fabric or Forge mods. For 1.21.1, you can also use NeoForge mods. A datapack is a `.zip` file, or a folder with a `pack.mcmeta` in it.

<div class="studio-demo">
<p><strong>An ore, a biome and two blocks of a mod</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/blocks/mods-add-editor.webm" aria-label="A mod is added from a file, Iris takes over its ore, one of its biomes goes into a region, two of its blocks are mixed into the cobblestone, and the map shows the new biome" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack** and click **Mods and datapacks**.
2. Click the plus, **Add mod or datapack**, and choose one or several files. You can also drop them anywhere on Studio.
3. The page of the mod opens. After several files, the list shows all of them.

In the desktop app, **Add datapack folder** beside the plus takes a datapack that is not packed.

**It holds nothing that Studio can use.** means that the file has no blocks, items, creatures or land. Many mods only change how the game plays.

### From a server

In a project from a [paired server](/iris/studio/70-connect-server), the list has a part **On the server** with its mods and datapacks. **Add** beside a name takes that one, and **Add all** takes everything.

Take a mod from the server when you have the choice. Some mods don't write into their files where their biomes lie and what ground they have, because their code decides that. The running server knows it, and Studio asks for it when a mod has biomes. The biome then gets its own ground instead of the one of its neighbors.

**Update** beside a name means that the server has another file than your project, or knows more about the biomes of the mod.

Plugins that bring blocks, such as ItemsAdder or Nexo, stand in the list by themselves for as long as the connection lasts.

### Where Studio keeps them

A mod stays with your project on this computer, and is there again when you open the project. It does not go into the pack, not into an exported ZIP and not to a server. To install a datapack on a server, see [Add Datapacks](/iris/48a-add-datapacks). When you duplicate a project, the copy has the same mods.

**There is no room to store the mods of this project.** appears when the browser or the disk is full. Everything works until you close Studio. Add the file again afterwards.

## The page of a mod

![The page of a mod with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/blocks/mods-view.webp)

| | Name | What it does |
|---|---|---|
| 1 | Name, version and origin | **Mod** and **Datapack** come from a file, **Mod of the server** and **Datapack of the server** from a connection |
| 2 | **Update from a file** | Takes another version of the same mod. What you chose stays |
| 3 | **Remove** | Takes the mod out of the project, with everything your pack has from it. Studio first lists the files that it deletes or changes |
| 4 | Tabs | One for each kind of thing that the mod has: **Ores**, **Plants**, **Trees**, **Other features**, **Biomes**, **Structures**, **Blocks**, **Items** |
| 5 | Search | Finds names and ids in the open tab |
| 6 | **Mod**, **Iris**, **Off** | [Who makes it](#ores-plants-trees-and-structures) |

Every choice on this page is one step for **Undo**, also **Remove**: **Undo** brings the mod and its files back.

## Ores, plants, trees and structures

Each of them has three choices:

| Choice | What happens |
|---|---|
| **Mod** or **Datapack** | The mod or the datapack places it. This is how it starts. The server needs the mod, and Studio does not show it in its previews |
| **Iris** | Studio writes files that make the same thing with Iris, and turns the original off. You see it in the previews and can change it like everything else in the pack |
| **Off** | It does not appear in the world |

After a click on **Iris**, the row opens the new file. For a tree, a structure or a large shape, Studio first builds a set of variants. The row says **Building**, and you can go on meanwhile. Another choice in the same row stops it.

Add the biomes that you want before you give their structures to **Iris**. A structure gets its height from the land that your pack has at that moment, and does not move when a biome comes later.

**About** in the row names what differs from the original, and lists the files. How often it appears can be an estimate, for example, or a block of the ground stays as it is.

Iris can't make everything. A muted **Iris** tells you the reason when you click it. Most often the shape is made by the code of the mod, which no file describes.

> With **Mod**, a feature only appears in biomes that present as one of its own biomes, see [Features of mods and datapacks](/iris/35-vanilla-passthrough#features-of-mods-and-datapacks). With **Iris**, it goes into the same biomes of your pack.
{.is-info}

When your pack has none of these biomes, Studio asks you where to put it. The panel has two parts:

- **Biomes of the mod**: the biomes that have it in the original. **Add to region** brings one into your pack, and the plant or the ore comes with it.
- **Biomes of the pack**: choose your own biomes and click **Add to** with their number.

Some datapacks contain things that nothing in their files places. These have the button **Add to biomes** instead of the three choices.

## Biomes

**Add to region** puts a biome of the mod into your world.

1. Click **Add to region** in the row of the biome.
2. Studio lists the regions, with the best one first and marked. Mark others as well if you like.
3. Below each region stands the list that the biome goes into, such as **Land biomes**, and **Land of** with the name of a biome. The new biome copies the hills, the height and the caves of that one. The mountain beside it chooses another biome of the region.
4. Click **Add to 1 region**.

The biome gets its name, its colors, its weather and its creatures from the mod, and its ground too when the files or the server tell what it is. The plants, trees and ores that you gave to **Iris** come along. All others grow by themselves when the server has the mod.

Land in the sky comes along too. The four skylands of Terralith bring their floating islands, for example, as a second biome with **Islands** at the end of its name. The feature that builds the islands in the original is off from then on, so that they do not appear twice.

Click the row to open the new biome. It is an ordinary [biome](/iris/studio/52-geography#a-biome) of your pack. The plus in its row adds it to a second region, and the cross removes it from the pack.

**About** says what differs. **Its mod lays the ground by code** means that no file says what its ground is. The biome then has the ground of the biome whose land it copies. [Add the mod from a server](#from-a-server) to get its own.

## Blocks and items

**Mix in** gives a block of the mod a share of a block that your pack has.

1. Click **Mix in** in the row of a block. For several blocks at once, click **Select** first and mark them.
2. **Into** is the block that gives up a share. Studio starts with the one that your pack uses most.
3. **Share** is the part in percent, for all new blocks together.
4. **Files** lists the biomes, objects and other files that have the block. Leave out those that should stay as they are.
5. Click **Mix into** with the number of files.

The old block becomes the [backup](#a-block-with-a-backup) of the new one, so the pack also works on a server without the mod.

**Add to loot** puts an item into [loot tables](/iris/studio/61-entities-loot#fill-a-loot-table). Choose the tables, how rare it is and how many there are.

All other places take these blocks and items as well. As soon as a mod is in the project, the block picker, the item picker and the pickers for creatures and biomes have its names, and Studio draws its blocks with their own pictures.

## On a server without the mod

A pack with content of a mod loads everywhere. A server without the mod leaves out its biomes, takes the backup of its blocks and skips its items. [Bring mod content into a pack](/iris/48-mod-worldgen#bring-mod-content-into-a-pack) has the details, and `/iris pack compat` lists what is missing.

A datapack that only uses blocks of Minecraft is different: everything that you gave to **Iris** works without the datapack.

## Look at a block

A block is one cube of the Minecraft world, or something that takes its place, such as a stair or a flower. Its id says which one it is: `minecraft:oak_log`. The part before the colon tells you where it comes from, and you can leave out `minecraft:`.

Many blocks come in several forms, for example a log that stands or lies. These are its [states](/iris/studio/01-concepts#block-state). The id with states looks like this: `minecraft:oak_log[axis=x]`.

To look at a block, open the block picker in any [palette](/iris/studio/53-palettes#choose-a-block) and click the block. You see its picture, its id and all states it has. **Back** leaves without a change. In an object, click a block in the list and then **Inspect block**.

Studio lists the blocks of the Minecraft version that stands at the top of the picker. The blocks of the [mods in your project](#add-a-mod-or-a-datapack) are there too. In a project from a [paired server](/iris/studio/70-connect-server), it lists the blocks of that server, with those of its mods and plugins.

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

On a server with that mod, the ground has amber tiles. On all other servers it has orange terracotta. Studio draws the block of a mod with its own picture when the [mod is in your project](#add-a-mod-or-a-datapack), and as a plain light cube otherwise. It never draws the backup.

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

There are three ways to choose such a block:

- **With the mod in your project.** [Add its file](#add-a-mod-or-a-datapack). The picker has its blocks with their names and pictures.
- **In a project from the server.** [Pair the server](/iris/studio/70-connect-server) and open its pack. The picker then has all blocks of the server, and you search for them by name. This is the way for plugins.
- **Without both.** Type the full id into **Find a block**, with its colon. **No block matches this search.** appears, and below it the button **Select** with your id.

Without the mod in your project, Studio has no picture for the block. The picker and the editor show a small cube icon, and cross-sections and the land draw a plain light cube. The same goes for a block whose shape is in the code of its mod, such as some machines, and for the blocks of plugins.

The word **Unknown** beside the name means that Studio has neither the mod nor a server with it. The pack works all the same. Compare the id with the one in the mod, because a typing error looks exactly like this. [Project issues](/iris/studio/45-check-export#project-issues) reports an id that the connected server does not have.

If the block has states that Studio doesn't know, click **Set state** in the picker. Type the name under **State name**, such as `facing`, and the value under **State value**, such as `north`. **Reset states** removes them all.

> Give every block of a mod or plugin a backup. The pack then also works on a server without it, for example when you share it.
{.is-success}
