---
title: "Iris Studio: The workspace"
description: "How the views, the files, the tabs and the panels of a project fit together"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, workspace, files, tabs"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The workspace is the screen you see while a project is open. This page explains its parts, how to find and change the files of your [pack](/iris/studio/01-concepts#pack), and how to keep several things open at the same time.

## The parts of the screen

![The workspace with its five areas numbered](https://media.volmitsoftware.com/iris-assets/studio/workspace/layout.webp)

| | Name | What it does |
|---|---|---|
| 1 | Toolbar | Buttons for the whole project. On a map it also holds the map buttons |
| 2 | Sidebar | Two lists: **Views** (ways to look at your world) and **Pack** (the files) |
| 3 | Work area | The map, the 3D land or the file you are working on |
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
| 9 | **Overview** | Lists everything in the project |
| 10 | **History** | Shows [earlier versions](/iris/studio/43-search-history#look-at-an-older-version) |

Buttons 3 to 8 are there while you look at a map, and **Water** belongs to the **Biomes** map only. [Maps](/iris/studio/50-maps) explains them.

![The right half of the toolbar with five numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/workspace/toolbar-right.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Project issues** | Opens the list of [mistakes and warnings](/iris/studio/45-check-export#project-issues). Red means there is an error, yellow means there are only warnings. Without any of them the button is not there |
| 2 | **Search everywhere** | Finds [files, settings and actions](/iris/studio/43-search-history#search-everywhere) |
| 3 | **Undo** | Takes the last change back |
| 4 | **Redo** | Makes the change again |
| 5 | **Theme** | Dark, light, or the same as your computer |

## Views and Pack

The sidebar has two sides, and both show the same project.

- **Views** shows your world: maps, 3D land, blocks, caves, noise and the checks. The small key at the right end of a line opens that view from the [keyboard](/iris/studio/46-shortcuts).
- **Pack** shows the files your world is made of. Every change you make in a view ends up in one of these files.

Studio remembers your place on each side. Click **Pack** and the file you had open comes back. Click **Views** and you are back at the view you left.

<div class="studio-demo">
<p><strong>Find your way through the files</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/files-editor.webm" aria-label="Switching from Views to Pack, opening a biome file, searching for another one and changing between tabs" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Height** in **Views**. The map shows how high the land is.
2. Click **Pack**.
3. Click the folder `biomes`, then `temperate`. Folders open and close with a click.
4. Click `meadows.json`. Its settings open in the work area.
5. Type `oak` into **Search pack**. The list shows every file with `oak` in its path.
6. Click `biomes/temperate/shore/oak-beach.json`.
7. Each open file has a tab above the settings. Click `meadows.json` to go back to that file.
8. Click the cross on a tab to close it.

## The file tree

![The file tree with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/tree.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Views** | The other side of the sidebar |
| 2 | **Pack** | The side with the files |
| 3 | **Search pack** | Shows the files whose path contains your text, in one flat list. The cross clears it |
| 4 | **Collapse folders** | Closes every folder |
| 5 | **New resource** | Adds a file |
| 6 | A folder | The number counts the files and folders directly inside |
| 7 | A file | Click it to open it. The symbol tells you the type |

Iris calls each of these files a resource. The folder decides what a file is: everything in `biomes` is a biome, everything in `loot` is a loot table. This is what the folders hold:

| Folder | What is inside |
|---|---|
| `dimensions` | The world itself: height, sea level, regions and rules for everything |
| `regions` | Groups of biomes that belong together |
| `biomes` | Landscapes such as a forest or a beach |
| `generators` | Shapes of the land, made from noise |
| `caves` | Cave systems |
| `objects` | Small builds such as a tree or a rock, saved block by block |
| `procedural` | Recipes that build trees, rocks and houses in many variants |
| `structures`, `jigsaw-pieces`, `jigsaw-pools` | Larger buildings and the pieces they are put together from |
| `entities`, `spawners` | Animals and monsters, and where they appear |
| `loot` | What chests and creatures give |
| `markers` | Named places inside a build, for example where a creature stands |
| `expressions` | Formulas that make numbers |
| `images`, `image-maps` | Pictures that shape the land |
| `blocks` | Blocks under a name of their own |
| `mods` | Changes for a whole pack. Iris [does not apply them](/iris/studio/42-blocks-references#pack-mods) to a world |
| `snippet` | Parts of a file that several files share |

A folder only shows up when there is something in it. Files that Iris does not read, such as a license or the settings of another editor, stay out of the tree. They are still in the ZIP when you export.

## Add a file

<div class="studio-demo">
<p><strong>Add a biome to the pack</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/new-file-editor.webm" aria-label="Creating the biome amber/pine-coast with New resource" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **New resource**, the plus sign above the files.
2. Choose the type, here **biomes**.
3. Type `amber/pine-coast` into **Resource key**. The key is the name other files use. The part before the slash becomes a folder.
4. Leave **Starter settings** on.
5. Click **Create biome**. The file opens.
6. Click **References**. The text **0 incoming** means that nothing points at the biome yet, so it does not appear in the world. Add it to a [region](/iris/studio/42-blocks-references#choose-another-file) to use it.

![The New resource panel with eight numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/new-resource.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Resource type** | What the file will be |
| 2 | **Choose snippet type** | Lists the parts you can keep in a file of their own. [Snippets](/iris/studio/41-edit-settings#snippets) explains them |
| 3 | **Resource key** | Small letters, digits, `_` and `-`, with `/` between folders |
| 4 | The path | Where the file will be |
| 5 | **Starter settings** | Fills in values that work right away |
| 6 | **Required fields only** | Fills in only what Iris cannot do without |
| 7 | **Create biome** | Makes the file. The last word follows the type |
| 8 | **My templates** | Copies something you [saved earlier](/iris/studio/44-projects-templates#my-templates) |

A dimension needs a region, a biome and a generator. When you create a dimension, Studio makes the missing ones too and lists them under the path before you click.

For **objects** and **images** the button reads **Import .iob** or **Import PNG**, because these files are not made of settings. You choose a file from your computer.

## Open a file

![The tabs of three open files and the path of one of them](https://media.volmitsoftware.com/iris-assets/studio/workspace/editor-tabs.webp)

| | Name | What it does |
|---|---|---|
| 1 | A tab | One open file. There can be up to 15. After that the one you used longest ago closes |
| 2 | The cross | Closes the tab |
| 3 | **Back** | Up one level inside the file, then to the file before |
| 4 | The path | The folder and the name of the file you see |

![The right side of the same bar with nine numbered buttons](https://media.volmitsoftware.com/iris-assets/studio/workspace/editor-tools.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Settings** | Every setting as a [list](/iris/studio/41-edit-settings) |
| 2 | **Preview** | A large picture of what the file makes |
| 3 | **Design** | The editor made for this type, such as the [noise editor](/iris/studio/58-noise) or the [object designer](/iris/studio/55-object-designer) |
| 4 | **Source** | The text of the file, for reading |
| 5 | **References** | Which files point here and where this file points |
| 6 | **Find nested settings** | Searches the whole file, also deep inside |
| 7 | **Duplicate resource** | Makes a copy under another key |
| 8 | **Manage resource** | Rename, copy, save or delete |
| 9 | **Open editors** | Lists all open files, for when the tabs do not fit |

Closing a tab never loses a change. Open the file again and everything is there.

Right-click a tab for **Close tab**, **Close other tabs**, **Close tabs to the left** and **Close tabs to the right**. A click with the middle mouse button closes a tab too.

![The menu of a tab](https://media.volmitsoftware.com/iris-assets/studio/workspace/tab-menu.webp)

## Rename, move, copy and delete

All of this is in **Manage resource**, the three dots at the top right of an open file.

![The Manage resource panel with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/manage.webp)

| | Name | What it does |
|---|---|---|
| 1 | **New key** | The name for **Rename** or **Duplicate** |
| 2 | **Rename** | Gives the file the new key. Every file that points at it is changed too |
| 3 | **Duplicate** | Makes a copy with the new key. Other files keep pointing at the original |
| 4 | **Save as template** | Keeps the file and all it needs for [other projects](/iris/studio/44-projects-templates#save-a-template) |
| 5 | **Save file** | Downloads this one file |
| 6 | **Delete** | Takes the file out of the project |
| 7 | **Used by** | The files that point here, each with the setting that does it. Click one to go to that setting |

<div class="studio-demo">
<p><strong>Rename a biome and move it into a folder</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/rename-editor.webm" aria-label="Renaming the biome starter to amber/rolling-hills and looking at the region that uses it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open `biomes/starter.json` and click **Manage resource**.
2. Type `amber/rolling-hills` into **New key**. The text below says **Rename updates 3 references in this draft.** These are the places in other files that name the biome.
3. Click **Rename**. The file becomes `biomes/amber/rolling-hills.json`.
4. Open `regions/starter.json`. Its **landBiomes** already names the biome by its new key.

To move a file, rename it with another folder in front. A file cannot change its type this way: a biome stays in `biomes`.

When you delete a file, Studio first asks **Delete from the draft?** and tells you how many references would break. Click **Delete resource** to go on. The files that pointed at it show up in [Project issues](/iris/studio/45-check-export#repair-a-missing-file), where you can choose a replacement. **Undo** brings the file back. The main dimension of a project has no **Delete**.

> Renaming the main dimension file changes the identifier of the project. Worlds and server settings that use the old identifier do not follow.
{.is-warning}

## See what points where

**References** in an open file lists every link of that file.

![The references of a biome](https://media.volmitsoftware.com/iris-assets/studio/workspace/references.webp)

Each line is one link. On the left is the file and the setting that holds the link, on the right the file it points at. Click the left side to open that setting, or the right side to open the other file. A file that does not exist is red. [Pack references](/iris/studio/64-pack-references) shows the same for the whole project.

## Overview

**Overview** counts everything in the project and says whether it is healthy.

![The overview of a project with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/overview.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Geography** | Opens the [map of regions and continents](/iris/studio/52-geography) |
| 2 | **My templates** | Adds something you or Iris made before |
| 3 | **Pack references** | Opens the list of all links |
| 4 | **Resources** | One line for each type, with the number of files. Click a line to see these files in the tree |

Further down, **Project health** lists what has to be fixed before you can export. [Check and export](/iris/studio/45-check-export) explains every message.

## Go back and forward

- **Back** in an open file goes up one level inside the file, then to the file you came from.
- The back and forward buttons of a mouse walk through the last 200 places you visited, views and files alike. This does not change your files. **Undo** does that.
- **Projects** leaves the project. When you open it again, your tabs, your view and your place on the map come back.

## A preview in its own window

A second screen is useful for a preview that stays visible while you edit.

![The three buttons at the top of a small preview](https://media.volmitsoftware.com/iris-assets/studio/workspace/popout-button.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Fit preview** | Brings the whole picture back into view |
| 2 | **Expand preview** | Fills the work area with the preview |
| 3 | **Pop out Preview** | Opens the preview in a window of its own |

The window follows every change you make. While it is open, the button reads **Dock Preview**. Click it, or close the window, to put the preview back.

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
| 1 | **Draft saved** | Your work is stored on this device. While Studio is writing it reads **Saving draft…** |
| 2 | The position | The middle of the map, in blocks. It is only there while you look at a map |
| 3 | **Export dimension** | [Checks the pack and saves it](/iris/studio/45-check-export#export) |
| 4 | **Shortcuts** | Lists the [keys](/iris/studio/46-shortcuts) |

More buttons can appear in this line:

| Button | When it is there |
|---|---|
| **Unsaved** | Studio could not store your work. Click it and see [Recover a draft](/iris/studio/43-search-history#recover-a-draft) |
| **End preview link** | The browser and the [desktop app](/iris/studio/73-desktop-app) are linked. Click it to end the link |
| **Server snapshot** | The project comes from a [connected server](/iris/studio/70-connect-server). Click it to see the server |
| **Agent access (MCP)** | Always, in the desktop app. It lets [other programs](/iris/studio/74-mcp) work on your project |
| **Textures offline** | Studio could not load the pictures of the blocks. Click it, then **Retry** |
