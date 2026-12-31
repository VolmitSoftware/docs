---
title: "Iris Studio: The workspace"
description: "How the tree, the pages, the tabs and the panels of a project fit together"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris, iris-studio, workspace, tree, tabs"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The workspace is the screen you see while a project is open. This page explains its parts, how to find and change everything in your [pack](/iris/studio/01-concepts#pack), and how to keep several things open at the same time.

## The parts of the screen

![The workspace with its five areas numbered](https://media.volmitsoftware.com/iris-assets/studio/workspace/layout.webp)

| | Name | What it does |
|---|---|---|
| 1 | Toolbar | Undo, redo and other buttons for the whole project |
| 2 | The tree | Everything your project has, from the map to the export. Click a line to open it |
| 3 | The page | What you opened: the map, a list, the thing you are working on |
| 4 | Details | More about what you see. Its content depends on the page |
| 5 | Status bar | What Studio is doing, and whether your work is saved |

You can drag the line between two areas to make one of them wider. In a narrow window the tree slides over the page, and **Toggle sidebar** opens and closes it.

## The toolbar

![The left end of the toolbar with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/toolbar-left.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Toggle sidebar** | Hides or shows the tree |
| 2 | **Projects** | Saves and goes back to the [start page](/iris/studio/44-projects-templates) |
| 3 | The name | The project you have open |

![The right end of the toolbar with four numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/workspace/toolbar-right.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Project issues** | Opens the list of [mistakes and warnings](/iris/studio/45-check-export#project-issues). Red means there is an error, yellow means there are only warnings. Without any of them the button is not there |
| 2 | **Undo** | Takes the last change back |
| 3 | **Redo** | Makes the change again |
| 4 | **Theme** | Dark, light, or the same as your computer |

The buttons that belong to the map are on its page. [Maps](/iris/studio/50-maps) explains them.

## The tree

![The tree with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/tree.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Search** | Finds anything in the tree by its name, and [every setting](/iris/studio/43-search-history#search-everywhere). The cross clears it |
| 2 | A heading | The lines below it belong together. Click it to fold them away |
| 3 | A line | Click it to open its page. The number says how many there are. A line with an arrow has a list below it, and the arrow opens and closes the list |
| 4 | The plus | Makes a new one |

Studio sorts the files of your pack by what they are for, so you do not have to know the folders. Every list is there from the start, also when it is still empty.

**World**

| Line | What it holds | Folder in the exported pack |
|---|---|---|
| **Map** | [Your world from above](/iris/studio/50-maps), with a layer for biomes, height, rivers and more | |
| **3D world** | [The land in 3D](/iris/studio/51-world-3d), and the caves under it | |
| **Dimension** | The world itself: height, sea level, regions and rules for everything | `dimensions` |
| **Regions** | Groups of biomes that belong together | `regions` |
| **Biomes** | Landscapes such as a forest or a beach | `biomes` |

**Land**

| Line | What it holds | Folder in the exported pack |
|---|---|---|
| **Terrain shapes** | The pattern of high and low ground, also called generators | `generators` |
| **Noise designs** | Patterns of your own, made from formulas | `expressions` |
| **Noise styles** | [All patterns that Iris has](/iris/studio/68-noise-atlas), to look at and to choose from | |
| **Image maps** | Pictures that shape the land, and the rules for reading them | `image-maps`, `images` |
| **Water** | The [rivers, lakes and coasts](/iris/studio/60-hydrology) of the dimension | `hydrology` in the dimension |
| **Caves** | Cave systems | `caves` |

**Nature**

| Line | What it holds | Folder in the exported pack |
|---|---|---|
| **Trees**, **Plants and rocks** | What grows and lies on the land | `objects`, `procedural` |

**Builds**

| Line | What it holds | Folder in the exported pack |
|---|---|---|
| **Objects** | Other things that stand in the land. A saved object is always the same, a [procedural object](/iris/studio/56-procedural) looks different every time | `objects`, `procedural` |
| **Towns**, **Castles**, **Dungeons**, **Structures** | Large places that Iris puts together from many parts | `structures` |
| **Building parts** | The houses, towers and other models these places are made of. Studio puts an object here when structures use it | `objects`, `procedural` |
| **Doors** | [Doorways](/iris/studio/54b-doors) whose saved room or house is missing from the pack. All others belong to their object and are set there | `doors` |

**Life**

| Line | What it holds | Folder in the exported pack |
|---|---|---|
| **Creatures**, **Spawns** | Animals and monsters, and where and when they appear | `entities`, `spawners` |
| **Loot** | What chests and creatures give | `loot` |
| **Markers** | Named places inside a build, for example where a creature stands | `markers` |

**Shared**

| Line | What it holds | Folder in the exported pack |
|---|---|---|
| **Shared settings** | Parts that several files share, such as a list of blocks | `snippet` |
| **Blocks** | Blocks under a name of their own | `blocks` |
| **Mods and datapacks** | The [mods and datapacks](/iris/studio/57-blocks-mods) that you use in this project | Not in the pack |
| **Other files** | What the other lists have no place for | |

**Iris**

| Line | What it does |
|---|---|
| **Iris checks** | [Builds real chunks with Iris](/iris/studio/66-iris-checks) |
| **Speed test** | [Measures how fast your world generates](/iris/studio/45-check-export#speed-test). Desktop app only |
| **Connection** | Connects a [server](/iris/studio/70-connect-server), or a browser with the desktop app. The line names what is connected: the server of the project, **This computer** for the Iris in the app, or **Studio desktop** |
| **Server changes** | Shows what is [different on the server](/iris/studio/71-server-changes) and sends your work there |
| **Monitor** | Shows [how the server is doing](/iris/studio/72-server-monitor) |
| **Agent access (MCP)** | Lets [other programs](/iris/studio/74-mcp) work on your project. Desktop app only |

**Project**

| Line | What it does |
|---|---|
| **Overview** | Lists [mistakes, warnings and hints](#overview). The line shows how many errors and warnings there are |
| **History** | Goes back to [earlier versions](/iris/studio/43-search-history#look-at-an-older-version) |
| **Linked folder** | Keeps the project and a [folder on your computer](/iris/studio/73b-linked-folder) the same. Desktop app only |
| **Export** | [Saves the pack](/iris/studio/45-check-export#export) for your server |

Files that Iris does not read, such as a license or the settings of another editor, stay out of the tree. They are still in the ZIP when you export.

Some files are a part of one other entry, and the tree shows only that entry:

- the doors of a saved object
- an image that one image map uses
- a building that only one structure has, when both have the same name
- a shared setting that places one thing in a layout, when both have the same name

You find and change such a part in the entry it belongs to. When you delete the entry, its parts go with it.

### Find your way

<div class="studio-demo">
<p><strong>Open a biome from the map and from the search</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/files-editor.webm" aria-label="Clicking a cherry forest on the map, opening it by its name, searching for another biome and changing between tabs" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Map** in the tree and choose the layer **Biomes**. Click any color. The biome that grows there appears on the right.
2. Click its name. The biome opens, and the tree shows it among the other biomes.
3. Type `oak` into **Search**, above the tree. The tree shows everything with `oak` in its name.
4. Click **Temperate Oak Beach**. It opens too, and each of the two has a tab above the page.
5. Click the tab of your first biome to go back.
6. Click the cross on the other tab to close it.
7. Press `Escape` while the cursor is in **Search**, or click its cross. The whole tree comes back.

### Names

Studio shows names, not files. A biome in the file `biomes/hot/beach.json` is called **Beach**. If the pack has a second beach, both names get an addition that tells them apart, such as **Beach · Hot**. The key, which is the path of the file without its ending, is only in the tab **Source**, in the exported pack and in the few settings that show their raw value. You can still paste a key into **Search**, and the entry comes first. The key of a part leads to the entry it belongs to.

### An open list

Click a line such as **Trees** and its list opens in the tree. The page beside it shows the same things as pictures.

![The list of trees with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/kind-list.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Sort and filter** | **By name** sorts by name, **By use** puts first what most other things use. Lists with several types can also show one of them, such as **Procedural** |
| 2 | **New** and what the list holds, for example **New tree** | Adds one |
| 3 | An entry | Click it to open it. The three dots at its end, or a right click, have a [menu](#rename-copy-and-delete) |
| 4 | The page of the list | All entries with their pictures. Click one to open it. Trees, plants and rocks, objects and building parts have the [object grid](/iris/studio/54-objects#the-object-grid) here |

Only one list is open at a time. While you scroll through a long one, its line stays at the top. Click the line again, or its arrow, to close it.

## Add something

<div class="studio-demo">
<p><strong>Add a biome to the pack</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/new-file-editor.webm" aria-label="Creating the biome Pine Coast with the plus beside Biomes" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click the plus beside **Biomes**.
2. Type `Pine Coast` into **Name**. Studio makes the key from it.
3. Choose **Forest** beside **Start with**. The picture shows what you will get.
4. Click **Create**. The biome opens.
5. Click **Uses**. The heading **Used by** names the region **Starter**: Studio has put the biome there, so it grows in the world. [Regions and biomes](/iris/studio/52-geography#regions-and-their-shares) explains how to give it more or less room.

Most things have a smaller panel:

![The panel New tree with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/new-resource.webp)

| | Name | What it does |
|---|---|---|
| 1 | The type | Only where there are several. **Procedural** makes an object that looks different every time, **Import** takes one from a file. A shared setting has the field **Setting** instead, which lists [everything you can share](/iris/studio/41-edit-settings#shared-settings) |
| 2 | **Name** | What you call it. Capital letters and spaces are fine |
| 3 | **Start with** | What it begins with. **Blank** has only what Iris cannot do without. The other choices are finished examples that you can change |
| 4 | **Create** | Makes it and opens it |
| 5 | **My templates** | Copies something you [saved earlier](/iris/studio/44-projects-templates#my-templates) |

A dimension needs a region, a region needs a biome, and a biome needs a terrain shape. If the pack has none yet, Studio makes it too and says so, for example **Also creates the terrain shape Terrain**.

Objects and images can also come from files on your computer. Choose **Import** for an object, a tree, or a plant or rock, and Studio opens [Import objects](/iris/studio/54-objects#import-your-own-object). Doors have no plus: you [set them on the object](/iris/studio/54b-doors#set-a-door).

## Open an entry

![The tabs of three open entries and the name of one of them](https://media.volmitsoftware.com/iris-assets/studio/workspace/editor-tabs.webp)

| | Name | What it does |
|---|---|---|
| 1 | A tab | One open entry. **Water** has a tab of its own beside the one of the dimension. The tabs appear as soon as you have two entries open. There can be up to 15. After that the one you used longest ago closes |
| 2 | The cross | Closes the tab |
| 3 | **Back** | Goes to what you looked at before |
| 4 | The name | What you have open. Point at it to see its kind too |

![The right side of the page of an entry with numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/workspace/editor-tools.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Design** | A large picture of what the entry makes, with the editor made for this kind, such as [Geography](/iris/studio/52-geography) for a biome or the [noise and its controls](/iris/studio/58-noise) for a terrain shape |
| 2 | **Settings** | Every setting as a [list](/iris/studio/41-edit-settings) |
| 3 | **Source** | The text of the file, for reading |
| 4 | **Uses** | What uses this entry, and what this entry uses |
| 5 | **Pop out Preview** | Puts the picture into [a window of its own](#a-preview-in-its-own-window) |
| 6 | **More** | [Rename, duplicate, save, download or delete](#rename-copy-and-delete) |

If the tabs do not fit, **Open editors** at their right end lists all open entries.

**Design** can have tabs of its own. A dimension has **Geography** and **Materials**, and a biome has **Water** too. Studio remembers the one you chose last.

Closing a tab never loses a change. Open the entry again and everything is there.

Right-click a tab for **Close tab**, **Close other tabs**, **Close tabs to the left** and **Close tabs to the right**. A click with the middle mouse button closes a tab too.

![The menu of a tab](https://media.volmitsoftware.com/iris-assets/studio/workspace/tab-menu.webp)

## Rename, copy and delete

The menu of an entry has all of this. It opens with a right click in the tree, with the three dots beside the name, and with **More** at the top right of the open entry.

![The menu of a biome with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/manage.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Rename** | Changes the name and the key together. Every place that uses the entry follows |
| 2 | **Duplicate** | Asks for a name and makes a copy. Other entries keep using the original |
| 3 | **Save as template** | Keeps the entry and all it needs for [other projects](/iris/studio/44-projects-templates#save-a-template) |
| 4 | **Download** | Saves this one file to your computer |
| 5 | **Delete** | [Takes the entry out of the project](#delete-an-entry) |

<div class="studio-demo">
<p><strong>Rename a biome</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/rename-editor.webm" aria-label="Renaming the biome Rolling hills to Quiet Hills in the tree and looking at the region that uses it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** in the tree, right-click **Rolling hills** and choose **Rename**.
2. Type `Quiet Hills` and click **Rename**. The file of the biome is now `biomes/quiet-hills.json`.
3. Click **Quiet Hills** to open it, then **Uses**.
4. Click the region under **Used by**. Its list of land biomes already names the biome by its new name.

A pack can hold a second dimension. **Use as world** in its menu makes it the main one, which the map and all other pictures show.

> Renaming the main dimension changes the identifier of the project. Worlds and server settings that use the old identifier do not follow.
{.is-warning}

### Delete an entry

1. Right-click the entry in the tree and choose **Delete**. For an open entry, `Delete` or `Backspace` does the same.
2. The panel names the files that go. If something uses them, it says how many references will break and lists them under **Used by**. Click one to look at it first.
3. Click **Delete** or press `Enter`. **Cancel** or `Escape` leaves everything as it is.

The next entry of the list opens. What used the deleted entry shows up in [Project issues](/iris/studio/45-check-export#repair-a-missing-file), where you can choose a replacement. **Undo** brings the entry back with all its parts. The main dimension of a project can't be deleted.

To delete several objects at once, [select them in the grid](/iris/studio/54-objects#the-object-grid).

## See what points where

The tab **Uses** of an open entry has two lists.

![The uses of a biome](https://media.volmitsoftware.com/iris-assets/studio/workspace/references.webp)

**Used by** names everything that points at this entry, with the setting that does it. Click a line to go to that setting. **Uses** names everything this entry points at. Click a line to open it, or the button at its end to go to the setting. An entry that does not exist is marked **Missing**, and **Repair** lets you choose another one. [Uses](/iris/studio/64-pack-references) explains how to follow these links through a pack.

## Overview

**Overview**, under **Project** in the tree, lists what is wrong and what could be better.

![The overview of a project with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/overview.webp)

| | Name | What it shows |
|---|---|---|
| 1 | **Issues** | Mistakes and warnings. Mistakes have to be fixed before you can export |
| 2 | **Design observations** | Hints about the design, such as a biome that is hard to find |
| 3 | **Block compatibility** | Blocks that Minecraft does not have, or that a mod has to bring. It is there when the pack uses such a block |
| 4 | **Unused files** | Files that nothing in the pack uses |

**Unlisted keys** joins them when a file has settings that Iris does not know. A project from an [official pack](/iris/studio/44-projects-templates#official-packs) also shows its state from GitHub here, such as **Overworld 7a4c9b4**.

[Check and export](/iris/studio/45-check-export) explains every message.

## Go back and forward

- **Back** at the top left of an open entry goes to what you looked at before.
- `Escape` leaves things one by one: an open panel, a search, then the inner levels of the settings.
- The back and forward buttons of a mouse walk through the last 200 places you visited. This does not change your pack. **Undo** does that.
- **Projects** leaves the project. When you open it again, your page, your open tabs and your place on the map come back.

## A preview in its own window

A second screen is useful for a preview that stays visible while you edit.

![The buttons of a small preview with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/popout-button.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Fit preview** | Brings the whole picture back into view |
| 2 | **Expand preview** | Opens the large picture on **Design** |
| 3 | **Pop out Preview** | Opens the preview in a window of its own |

The window carries the name of the thing it shows and follows every change you make. While it is open, the button reads **Dock Preview**. Click it, or close the window, to put the preview back. The caves of **3D world** have the same button, and **Dock** brings their picture back.

> A browser may stop the window from opening. Studio then says **Check window permissions.** Allow pop-up windows for the page and try again.
{.is-info}

## The status bar

The line at the bottom starts with what Studio is doing.

![The left part of the status bar with two numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/status-bar-left.webp)

| | Name | What it does |
|---|---|---|
| 1 | The project | Its identifier and the number of files |
| 2 | Under the pointer | On a map: the biome or height at this place, and its position |

While Studio works on something, it shows what that is, how long it has taken and a **Cancel** button here.

![The right part of the status bar with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/status-bar.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Draft saved** | Your work is stored on this device. While Studio is writing it reads **Saving draft…**. With a linked folder it reads **Saved** and **Saving…** |
| 2 | The position | The middle of the map, in blocks. It is only there while you look at a map |
| 3 | **Shortcuts** | Lists the [keys](/iris/studio/46-shortcuts) |

More buttons can appear in this line:

| Button | When it is there |
|---|---|
| **Unsaved** | Studio could not store your work. Click it and see [Recover a draft](/iris/studio/43-search-history#recover-a-draft) |
| **… not reachable**, **… conflicts with …** and others | The [server](/iris/studio/70-connect-server#when-the-server-does-not-answer) of the project needs you, or Studio is reading from it. The button opens the page with the details |
| **Folder not saved**, **… conflicts** and others | The [linked folder](/iris/studio/73b-linked-folder#is-everything-saved) needs you |
| **Update Overworld to 7a4c9b4** and similar | GitHub has a [later state](/iris/studio/44-projects-templates#update-an-official-pack) of the official pack that your project comes from |
| **Textures offline** | Studio could not load the pictures of blocks and items, and tries again by itself. To try at once, click it, then **Retry** |
