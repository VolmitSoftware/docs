---
title: "Iris Studio: The workspace"
description: "How Views, Pack, Iris, the tabs and the panels of a project fit together"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris, iris-studio, workspace, pack, tabs"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The workspace is the screen you see while a project is open. This page explains its parts, how to find and change everything in your [pack](/iris/studio/01-concepts#pack), and how to keep several things open at the same time.

## The parts of the screen

![The workspace with its five areas numbered](https://media.volmitsoftware.com/iris-assets/studio/workspace/layout.webp)

| | Name | What it does |
|---|---|---|
| 1 | Toolbar | Buttons for the whole project. On a map it also holds the map buttons |
| 2 | Sidebar | Three sides: **Views** (pictures of your world), **Pack** (everything it is made of) and **Iris** (what needs Iris to run, or a server) |
| 3 | Work area | The map, the 3D land or the thing you are working on |
| 4 | Details | More about what you see. Its content depends on the view |
| 5 | Status bar | What Studio is doing, whether your work is saved, and the way to **Export dimension** |

You can drag the line between two areas to make one of them wider. In a narrow window the sidebar slides over the work area, and **Toggle sidebar** opens and closes it.

## The toolbar

![The left half of the toolbar with ten numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/workspace/toolbar-left.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Toggle sidebar** | Hides or shows the sidebar |
| 2 | **Projects** | Saves and goes back to the [start page](/iris/studio/44-projects-templates) |
| 3 | **Refresh** | Draws the map again |
| 4 | **Reset zoom** | Puts the map back to its first zoom, with position 0, 0 in the middle |
| 5 | **Grid** | Shows or hides lines on the map |
| 6 | **Shading** | Shows hills and valleys as light and shadow |
| 7 | **Borders** | Draws a line where one biome or region ends and the next begins |
| 8 | **Water** | Shows water over the biome colors |
| 9 | **Overview** | Says whether the project is healthy, and starts new things |
| 10 | **History** | Shows [earlier versions](/iris/studio/43-search-history#look-at-an-older-version). The desktop app has **Linked folder** beside it, which keeps the project and a [folder on your computer](/iris/studio/73b-linked-folder) the same |

Buttons 3 to 8 are there while you look at the map, and **Water** belongs to its layer **Biomes** only. [Maps](/iris/studio/50-maps) explains them.

![The right half of the toolbar with five numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/workspace/toolbar-right.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Project issues** | Opens the list of [mistakes and warnings](/iris/studio/45-check-export#project-issues). Red means there is an error, yellow means there are only warnings. Without any of them the button is not there |
| 2 | **Search everywhere** | Finds [anything in the pack, every setting and every action](/iris/studio/43-search-history#search-everywhere) |
| 3 | **Undo** | Takes the last change back |
| 4 | **Redo** | Makes the change again |
| 5 | **Theme** | Dark, light, or the same as your computer |

## Views, Pack and Iris

The sidebar has three sides, and all of them show the same project.

- **Views** shows your world: the map, the 3D land, caves, noise, images, blocks, objects and buildings. Nothing you do there changes the dimension. The small key at the right end of a line opens that view from the [keyboard](/iris/studio/46-shortcuts).
- **Pack** has everything your world is made of, and an editor for each thing. This is where you change it.
- **Iris** builds real chunks with Iris and holds the connection to a server. [Iris checks](/iris/studio/66-iris-checks) and [Connect to a server](/iris/studio/70-connect-server) explain its pages.

Two buttons lead from one side to the other:

| Button | Where | What it does |
|---|---|---|
| **Edit in Pack** (`E`) | At the top right of every view | Opens the editor of the thing you see. On the map and in **3D world** it is the thing under your last click, or the dimension if you have not clicked yet |
| **Show in Views** (`V`) | At the top of an entry in **Pack** | Shows the entry in the view that belongs to it: a region on the **Map**, a biome in **Materials**, a terrain shape in the **Noise atlas**. Creatures, spawns, loot, markers, blocks and mods have no view, so the button is not there |

Studio remembers your place on each side. Click **Pack** and the entry you had open comes back. Click **Views** and you are back at the picture you left.

<div class="studio-demo">
<p><strong>Find your way through the pack</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/files-editor.webm" aria-label="Clicking a cherry forest on the map, opening it with Edit in Pack, searching for another biome and changing between tabs" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Map** in **Views** and choose the layer **Biomes**. Click any color. The biome that grows there stands at the top right.
2. Click **Edit in Pack**. The biome opens in **Pack**, and the list on the left shows it among the other biomes.
3. Click **Back to Pack** above the list. You see all the kinds of things a pack can hold.
4. Type `oak` into **Search pack**. The list shows everything with `oak` in its name.
5. Click a result. It opens beside the list.
6. Each open entry has a tab above its settings. Click the first tab to go back to your biome.
7. Click the cross on a tab to close it.

## What is in a pack

![The kinds of a pack with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/tree.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Views**, **Pack**, **Iris** | The three sides of the sidebar |
| 2 | **Search pack** | Finds anything by its name, or by what it is: `beach`, `loot table`. The cross clears it |
| 3 | **New** | Adds something to the pack |
| 4 | A heading | The kinds below it belong together |
| 5 | A kind | The number says how many there are. Click it to open the list |

A pack is a folder of files. Studio sorts them by what they are for, so you do not have to know the folders. A kind only shows up when the pack has something of it. **Water** and **Mods and datapacks** are always there.

In the desktop app, the gauge between the search and **New** opens the [speed test](/iris/studio/45-check-export#speed-test).

| Kind | What it holds | Folder in the exported pack |
|---|---|---|
| **Dimension** | The world itself: height, sea level, regions and rules for everything. It opens at once, because there is only one | `dimensions` |
| **Regions** | Groups of biomes that belong together | `regions` |
| **Biomes** | Landscapes such as a forest or a beach | `biomes` |
| **Terrain shapes** | The pattern of high and low ground, also called generators | `generators` |
| **Noise designs** | Patterns of your own, made from formulas | `expressions` |
| **Image maps** | Pictures that shape the land, and the rules for reading them | `image-maps`, `images` |
| **Water** | The rivers, lakes and coasts of the dimension | `hydrology` in the dimension |
| **Caves** | Cave systems | `caves` |
| **Trees**, **Plants and rocks**, **Objects**, **Recipes** | Small things that stand in the land. A saved object is always the same, a recipe builds a new one each time | `objects`, `procedural` |
| **Castles**, **Dungeons**, **Towns**, **Structures** | Large places that Iris puts together from many parts | `structures` |
| **Building parts** | The houses, towers and other models these places are made of. Studio puts an object or a recipe here when structures use it | `objects`, `procedural` |
| **Doors** | [Doorways](/iris/studio/54b-doors) whose saved room or house is missing from the pack. All others belong to their object and are set there | `doors` |
| **Creatures**, **Spawns** | Animals and monsters, and where and when they appear | `entities`, `spawners` |
| **Loot** | What chests and creatures give | `loot` |
| **Markers** | Named places inside a build, for example where a creature stands | `markers` |
| **Shared settings** | Parts that several files share, such as a list of blocks | `snippet` |
| **Blocks** | Blocks under a name of their own | `blocks` |
| **Mods and datapacks** | The [mods and datapacks](/iris/studio/57-blocks-mods) that you use in this project | Not in the pack |
| **Other files** | What the other kinds have no place for | |

Files that Iris does not read, such as a license or the settings of another editor, stay out of these lists. They are still in the ZIP when you export.

Some files are a part of one other entry, and the lists show only that entry:

- the doors of a saved object
- an image that one image map uses
- a building that only one structure has, when both have the same name
- a shared setting that places one thing in a layout, when both have the same name

You find and change such a part in the entry it belongs to. When you delete the entry, its parts go with it.

### Names

Studio shows names, not files. A biome in the file `biomes/hot/beach.json` is called **Beach**. If the pack has a second beach, both names get an addition that tells them apart, such as **Beach · Hot**. The key, which is the path of the file without its ending, is only in the tab **Source**, in the exported pack and in the few settings that show their raw value. You can still paste a key into **Search pack**, and the entry comes first. The key of a part leads to the entry it belongs to.

### The list of a kind

![The list of one kind with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/kind-list.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Back to Pack** | Goes back to all kinds |
| 2 | **New** and the kind, for example **New biome** | Adds one of this kind |
| 3 | **Search** and the kind | Searches in this list only |
| 4 | **By name**, **By use** | Sorts by name, or puts first what most other things use. With **By use**, every line shows how many places use it |
| 5 | **All** | Limits the list to one type. It is there where a kind has several, such as objects and recipes |
| 6 | An entry | Its picture and its name. Click it to open it. Right-click it for **Duplicate**, **Manage** and **Delete** |

The lists of trees, plants, objects, recipes and building parts have one more button beside **New**: **Object grid** shows [all of them as pictures](/iris/studio/54-objects#the-object-grid).

## Add something

<div class="studio-demo">
<p><strong>Add a biome to the pack</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/new-file-editor.webm" aria-label="Creating the biome Pine Coast with New" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **New**, the plus beside **Search pack**.
2. Choose what it should be, here **Biome**. If you start from the list of a kind, this step falls away.
3. Type `Pine Coast` into **Name**. Studio makes the key from it.
4. Leave **Starter settings** beside **Start with**.
5. Click **Create**. The biome opens.
6. Click **Uses**. The heading **Used by** shows `0`: nothing points at the biome yet, so it does not appear in the world. Add it to a [region](/iris/studio/52-geography#regions-and-their-shares) to use it.

![The panel New tree with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/new-resource.webp)

| | Name | What it does |
|---|---|---|
| 1 | The type | Only for kinds with several: **Recipe** or **Object** for a tree, **Image map** or **Image**. A shared setting has the field **Setting** instead, which lists [everything you can share](/iris/studio/41-edit-settings#snippets) |
| 2 | **Name** | What you call it. Capital letters and spaces are fine |
| 3 | **Start with** | What it begins with. **Starter settings** works right away, **Required fields only** fills in what Iris cannot do without. Caves, recipes, noise designs, terrain shapes and buildings offer templates here |
| 4 | **Create** | Makes it and opens it |
| 5 | **My templates** | Copies something you [saved earlier](/iris/studio/44-projects-templates#my-templates) |

A dimension needs a region, a region needs a biome, and a biome needs a terrain shape. If the pack has none yet, Studio makes it too and says so, for example **Also creates the terrain shape Terrain**.

Objects and images are not made of settings, so they come from files on your computer. **Object** and **Plant or rock** ask for the files at once and then open [Import objects](/iris/studio/54-objects#import-your-own-object). For a tree of the type **Object** and for an image, the button in the panel does it. Doors are not in **New**: you [set them on the object](/iris/studio/54b-doors#set-a-door).

## Open an entry

![The tabs of three open entries and the name of one of them](https://media.volmitsoftware.com/iris-assets/studio/workspace/editor-tabs.webp)

| | Name | What it does |
|---|---|---|
| 1 | A tab | One open entry. There can be up to 15. After that the one you used longest ago closes |
| 2 | The cross | Closes the tab |
| 3 | **Back** | Up one level inside the entry, then to the entry before |
| 4 | The name | What you have open. Point at it to see its kind too |

![The right side of the same bar with numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/workspace/editor-tools.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Settings** | Every setting as a [list](/iris/studio/41-edit-settings) |
| 2 | **Preview** | A large picture of what the entry makes |
| 3 | **Design** | The editor made for this kind, such as [Geography](/iris/studio/52-geography) for a biome or the [noise and its controls](/iris/studio/58-noise) for a terrain shape |
| 4 | **Source** | The text of the file, for reading |
| 5 | **Uses** | What uses this entry, and what this entry uses |
| 6 | **Show in Views** | Shows the entry in its view |
| 7 | **Pop out Preview** | On **Preview** and **Design**: puts the picture into [a window of its own](#a-preview-in-its-own-window) |
| 8 | **Find nested settings** | Searches all settings, also deep inside |
| 9 | **Duplicate resource** | Makes a copy under another name |
| 10 | **Delete resource** | Asks whether to [take the entry out of the pack](#delete-an-entry) |
| 11 | **Manage resource** | Rename, copy, save or delete |
| 12 | **Open editors** | Lists all open entries, for when the tabs do not fit |

**Design** can have tabs of its own. A dimension and a biome have **Geography**, **Materials** and **Water**, and a region has **Geography** and **Water**. Studio remembers the one you chose last.

Closing a tab never loses a change. Open the entry again and everything is there.

Right-click a tab for **Close tab**, **Close other tabs**, **Close tabs to the left** and **Close tabs to the right**. A click with the middle mouse button closes a tab too.

![The menu of a tab](https://media.volmitsoftware.com/iris-assets/studio/workspace/tab-menu.webp)

## Rename, copy and delete

**Manage resource**, the three dots at the top right of an open entry, has all of this in one panel.

![The Manage resource panel with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/manage.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Name** | The name now. Type another one for **Rename** |
| 2 | **Rename** | Changes the name and the key together. Every place that uses the entry follows |
| 3 | **Duplicate** | Asks for a name and makes a copy. Other entries keep using the original |
| 4 | **Save as template** | Keeps the entry and all it needs for [other projects](/iris/studio/44-projects-templates#save-a-template) |
| 5 | **Save file** | Downloads this one file |
| 6 | **Delete** | [Takes the entry out of the project](#delete-an-entry) |
| 7 | **Used by** | What uses this entry, each with the setting that does it. Click one to go to that setting |

<div class="studio-demo">
<p><strong>Rename a biome</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/rename-editor.webm" aria-label="Renaming the biome Rolling hills to Quiet Hills and looking at the region that uses it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack → Biomes → Rolling hills** and click **Manage resource**.
2. Type `Quiet Hills` into **Name** and click **Rename**. The file of the biome is now `biomes/quiet-hills.json`.
3. Click the region under **Uses**. Its list of land biomes already names the biome by its new name.

A pack can hold a second dimension. **Use for preview** in its panel **Manage resource** makes it the main one, which all views show.

> Renaming the main dimension changes the identifier of the project. Worlds and server settings that use the old identifier do not follow.
{.is-warning}

### Delete an entry

1. Click **Delete resource**, the bin at the top right of an open entry. `Delete` or `Backspace` does the same. In a list, right-click the entry and choose **Delete**.
2. The panel names the files that go. If something uses them, it says how many references will break and lists them under **Used by**. Click one to look at it first.
3. Click **Delete** or press `Enter`. **Cancel** or `Escape` leaves everything as it is.

The next entry of the list opens. What used the deleted entry shows up in [Project issues](/iris/studio/45-check-export#repair-a-missing-file), where you can choose a replacement. **Undo** brings the entry back with all its parts. The main dimension of a project can't be deleted.

To delete several objects at once, [select them in the grid](/iris/studio/54-objects#the-object-grid).

## See what points where

The tab **Uses** of an open entry has two lists.

![The uses of a biome](https://media.volmitsoftware.com/iris-assets/studio/workspace/references.webp)

**Used by** names everything that points at this entry, with the setting that does it. Click a line to go to that setting. **Uses** names everything this entry points at. Click a line to open it, or the button at its end to go to the setting. An entry that does not exist is marked **Missing**, and **Repair** lets you choose another one. [Uses](/iris/studio/64-pack-references) explains how to follow these links through a pack.

## Overview

**Overview** says whether the project is healthy and has the buttons you need between two steps of work.

![The overview of a project with numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/overview.webp)

| | Name | What it does |
|---|---|---|
| 1 | **New resource**, **New noise design** | Add something to the pack |
| 2 | **Geography** | Opens the [regions and continents](/iris/studio/52-geography) of the dimension |
| 3 | **My templates** | Adds something you or Iris made before |
| 4 | **History**, **Export dimension** | The [earlier versions](/iris/studio/43-search-history#look-at-an-older-version), and [saving the pack](/iris/studio/45-check-export#export) |
| 5 | **Project health** | What has to be fixed before you can export, and hints about the design |

A project from an [official pack](/iris/studio/44-projects-templates#official-packs) also shows its state from GitHub among the buttons, such as **Overworld 7a4c9b4**.

[Check and export](/iris/studio/45-check-export) explains every message.

## Go back and forward

- **Back** in an open entry goes up one level inside it, then to the entry you came from.
- The back and forward buttons of a mouse walk through the last 200 places you visited, in **Views**, **Pack** and **Iris** alike. This does not change your pack. **Undo** does that.
- **Projects** leaves the project. When you open it again, the side of the sidebar, your view, your open tabs and your place on the map come back.

## A preview in its own window

A second screen is useful for a preview that stays visible while you edit.

![The three buttons at the top of a small preview](https://media.volmitsoftware.com/iris-assets/studio/workspace/popout-button.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Fit preview** | Brings the whole picture back into view |
| 2 | **Expand preview** | Fills the work area with the preview |
| 3 | **Pop out Preview** | Opens the preview in a window of its own |

The window carries the name of the thing it shows and follows every change you make. While it is open, the button reads **Dock Preview**. Click it, or close the window, to put the preview back. Most views have the same button beside **Edit in Pack**, and **Dock** brings their picture back.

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

![The right part of the status bar with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/status-bar.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Draft saved** | Your work is stored on this device. While Studio is writing it reads **Saving draft…**. With a linked folder it reads **Saved** and **Saving…** |
| 2 | The position | The middle of the map, in blocks. It is only there while you look at a map |
| 3 | **Export dimension** | [Checks the pack and saves it](/iris/studio/45-check-export#export) |
| 4 | **Shortcuts** | Lists the [keys](/iris/studio/46-shortcuts) |

More buttons can appear in this line:

| Button | When it is there |
|---|---|
| **Unsaved** | Studio could not store your work. Click it and see [Recover a draft](/iris/studio/43-search-history#recover-a-draft) |
| **Folder not saved**, **… conflicts** and others | The [linked folder](/iris/studio/73b-linked-folder#is-everything-saved) needs you |
| **Overworld 7a4c9b4** and similar | The project is an official pack. Click the button to ask GitHub for a [later state](/iris/studio/44-projects-templates#update-an-official-pack) |
| **Agent access (MCP)** | Always, in the desktop app. It lets [other programs](/iris/studio/74-mcp) work on your project |
| **Textures offline** | Studio could not load the pictures of blocks and items, and tries again by itself. To try at once, click it, then **Retry** |

What a connection to a server or to the desktop app does right now stands on the side **Iris**, not in this line.
