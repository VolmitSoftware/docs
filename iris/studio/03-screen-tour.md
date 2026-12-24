---
title: "Iris Studio: Screen tour"
description: "Every part of the screen in Iris Studio: the start page, the design steps and the workspace"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, beginner"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Studio has three screens. The start page opens and creates projects, the design steps make a dimension, and the workspace is where you change it. This page names every part of them, so that you know where to look when another page says "the side panel".

Most buttons in the bars have a picture and no text. Rest the pointer on one and its name appears.

## The start page

![The start page with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/learn/start.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Project** | **Create dimension** starts the design steps from nothing. **Open folder** opens a pack folder from your computer. **Open ZIP** opens a pack as a ZIP or a compiled `.iris` file. **Connect to server** gets a pack from a [running server](/iris/studio/70-connect-server) |
| 2 | **Library** | **My templates** keeps designs you want to use again, and has parts of Iris's own packs to copy from. **Browse blocks** shows every block |
| 3 | **Recent projects** | Your projects on this computer, with the time of the last change. Click one to go on with it. The button beside it is **Duplicate** and makes a copy. Projects with the same name get a number, such as **amber-hills (2)** |
| 4 | **Start from a template** | Thirteen beginnings, from an empty field to a whole overworld. Click one to see it on the right |
| 5 | The preview | A real piece of the landscape, made by Iris. The next picture explains it |
| 6 | **Theme** | Dark or light colors |

The line at the bottom shows the version of Studio and the Minecraft version whose blocks and mobs it knows. On the right it says **Offline authoring** in the browser and **Local Iris engine** in the app.

### The preview of a template

![The preview of a template with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/learn/start-preview.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Use template** | Copies the landscape into the design steps |
| 2 | The tabs | **Iris samples** shows finished land. **Terrain** shows a cut through the ground. The colored tabs show one [region](/iris/studio/01-concepts#region) each |
| 3 | The rulers | Three blue bars, one for each direction. Drag an end to cut the land open and look inside |
| 4 | The tools | **Walk around** and **Pick starting block** put you on the ground, **Frame selection** fits the land into the picture and **Surface** removes all cuts |
| 5 | The places | **Region 32 × 32** is the whole piece, 512 by 512 blocks. The small pictures show single spots up close, such as a house or a waterfall |

Click the picture once to load the land. Then hold the right mouse button and drag to turn it. Hold the left button and drag to move it. Scroll to come closer. Every 3D picture in Studio works this way. Only the pictures of templates need the first click.

## The design steps

**Create dimension** and **Use template** both open this screen.

![The Geography step with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/learn/design.webp)

| | Name | What it does |
|---|---|---|
| 1 | The steps | Twelve steps, from **Project** to **Review**. Click any of them, in any order |
| 2 | The settings | What you can change in this step. **Step 4 of 12** at the top right shows where you are |
| 3 | **Back**, **Next**, **Review** | One step back, one step on, or straight to the end. On the last step this is **Create project** |
| 4 | The tabs | Different pictures of the same land, such as **Height** and **3D** |
| 5 | The preview | Your dimension with the settings of this moment. It changes as you type |
| 6 | **Cancel** | Leaves the design steps without a project |

Drag the line between the settings and the preview to make one side wider.

The pages from [Project and Foundation](/iris/studio/30-wizard-project) on explain every step.

## The workspace

After **Create project**, and whenever you open a project, you are here.

<div class="studio-demo">
<p><strong>Around the workspace in a minute</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/learn/tour-editor.webm" aria-label="The sidebar with its views, the 3D world, the files of the pack, the top bar and the bottom bar" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. The sidebar on the left lists **Views**. The work area in the middle shows the view you picked. At first that is the map of [biomes](/iris/studio/01-concepts#biome).
2. Click **3D world**. The work area changes and shows the land itself.
3. Click **Pack** at the top of the sidebar. The files of the dimension appear, and the dimension file opens with its settings.
4. The top bar has **Search everywhere**, **Undo** and **Redo**.
5. The bottom bar shows **Draft saved** and has the button **Export dimension**.
6. Click **Projects** at the top left to go back to the start page. The project waits under **Recent projects**.

![The workspace with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/learn/workspace.webp)

| | Name | What it does |
|---|---|---|
| 1 | The top bar, or toolbar | Buttons for the whole project and for the open map |
| 2 | The sidebar | **Views** lists ways to look at the dimension, **Pack** lists its files |
| 3 | The work area | The view or the file you opened |
| 4 | The side panel, or details | More about what is in the work area. On maps this is the list of biomes with the share of each one |
| 5 | The bottom bar, or status bar | What the pointer is over, whether your work is saved, and export |

On the map of biomes, water lies over the colors: blue for the sea, rivers and ponds, teal for narrow arms of the sea, purple for caves with water and pink for underground rivers. **Water** in the top bar (`W`) hides it.

Drag the edge of the sidebar or of a side panel to change its width.

### The top bar

![The top bar in two halves with ten numbered places](https://media.volmitsoftware.com/iris-assets/studio/learn/top-bar.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Toggle sidebar** | Hides the sidebar for more room, and shows it again |
| 2 | **Projects** | Back to the start page |
| 3 | The project | The identifier of the open dimension |
| 4 | Map buttons | Only on maps: **Refresh**, **Reset zoom**, **Grid**, **Shading**, **Borders** and, on the biome map, **Water**. [Maps](/iris/studio/50-maps) explains them |
| 5 | **Overview** | Counts the files of the pack and shows its health |
| 6 | **History** | Earlier states of the project. You can compare them and go back |
| 7 | **Project issues** | Appears only when there is something to look at. A yellow triangle is a hint, a red sign is a mistake that must be fixed before you export. [Check and export](/iris/studio/45-check-export) explains the list |
| 8 | **Search everywhere** | Finds files, settings and actions. `Ctrl` + `K` opens it too (`Command` + `K` on a Mac) |
| 9 | **Undo** and **Redo** | One change back, or forward again. `Ctrl` + `Z` and `Ctrl` + `Y` |
| 10 | **Theme** | Dark or light colors |

### Views

![The Views tab of the sidebar](https://media.volmitsoftware.com/iris-assets/studio/learn/views.webp)

The small letter or number on the right is the key that opens the view. The list goes on when you scroll:

| Group | Views | For |
|---|---|---|
| **World** | **Biomes**, **Regions**, **Height**, **Rivers**, **3D world**, **Geography** | The land as a whole. [Maps](/iris/studio/50-maps), [3D world](/iris/studio/51-world-3d), [Geography](/iris/studio/52-geography) |
| **Biome layers** | **Land biomes**, **Sea biomes**, **Cave land** | Maps of one kind of biome. [Maps](/iris/studio/50-maps) |
| **Blocks** | **Palettes**, **Objects**, **Procedural**, **Blocks and mods** | What the world is built of. [Palettes](/iris/studio/53-palettes), [Objects](/iris/studio/54-objects), [Procedural](/iris/studio/56-procedural), [Blocks and mods](/iris/studio/57-blocks-mods) |
| **Generators** | **Noise**, **Image maps**, **Hydrology**, **Entities and loot** | Shapes, water and creatures. [Noise](/iris/studio/58-noise), [Image maps](/iris/studio/59-image-maps), [Hydrology](/iris/studio/60-hydrology), [Entities and loot](/iris/studio/61-entities-loot) |
| **Inspect** | **Cave explorer**, **Compare objects**, **Object designer**, **Jigsaw replay**, **Jigsaw connections**, **Pack references** | A closer look at one thing. [Cave explorer](/iris/studio/62-cave-explorer), [Object designer](/iris/studio/55-object-designer), [Jigsaw](/iris/studio/63-jigsaw), [Pack references](/iris/studio/64-pack-references) |
| **Generation** | **Pregeneration**, **Iris checks** | Work that Iris does in the app. [Pregeneration](/iris/studio/65-pregeneration), [Iris checks](/iris/studio/66-iris-checks) |
| **Diagnostics** | **Object Load**, **Decorator Load**, **Layer Load** | Maps of how much a pack places where. [Load views](/iris/studio/67-load-views) |

### Pack and the editor

![The Pack tab and an open file with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/learn/editor.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Search pack** | Finds a file by its name. The two buttons beside it are **Collapse folders** and **New resource** |
| 2 | The files | One folder for each kind of file. The number counts the files and folders directly inside. Click a file to open it |
| 3 | The tabs of the file | **Settings** for the values, **Preview** for a picture, **Design** for an editor made for this kind of file, **Source** for the text and **References** for what uses it |
| 4 | The settings | One row for each setting. Change a value on the right. The **x** removes the setting, and Iris uses its default again |
| 5 | The preview | A small picture that follows your changes |

[Change settings](/iris/studio/41-edit-settings) explains how to change, find and add settings. When several files are open, each one has a tab above the work area. Press the mouse wheel on a tab to close it.

### The buttons on a map

![Four buttons in the corner of a map, with the scale beside them](https://media.volmitsoftware.com/iris-assets/studio/learn/map-tools.webp)

From left to right: **Zoom in**, **Zoom out**, **Position** and **Legend**. **Position** moves the map to coordinates you type and changes the [seed](/iris/studio/01-concepts#seed). **Legend** hides or shows the side panel. The text beside them is the scale. A larger number shows more land.

### The bottom bar

![The bottom bar in two halves with six numbered places](https://media.volmitsoftware.com/iris-assets/studio/learn/status-bar.webp)

| | Name | What it does |
|---|---|---|
| 1 | The project | Its identifier and the number of files |
| 2 | Under the pointer | On a map: the biome and the [coordinates](/iris/studio/01-concepts#block-coordinates) you point at. While Studio works on something, the progress and **Cancel** appear here |
| 3 | **Draft saved** | Your last change is stored on this computer. It reads **Saving draft…** for a moment after each change |
| 4 | The center | The coordinates in the middle of the map |
| 5 | **Export dimension** | Checks the pack and saves it as a ZIP. `Ctrl` + `S` opens it too |
| 6 | **Shortcuts** | The list of all keys. `/` opens it too |

More buttons appear here when they are needed:

| Button | When |
|---|---|
| **Unsaved** | Your browser or disk refused to store the project. Click it to try again or to save a ZIP |
| **Textures offline** | The block pictures could not be loaded. Click it to try again |
| **Server snapshot** | The project is connected to a server |
| **End preview link** | The browser and the app are paired |
| **Agent access (MCP)** | Only in the app. Lets [other programs](/iris/studio/74-mcp) edit the project |

## Panels and messages

Some buttons open a panel over the work area, and the rest of the screen gets darker.

![The Search everywhere panel with results for meadow](https://media.volmitsoftware.com/iris-assets/studio/learn/panel.webp)

Close a panel with the **x** in its corner, with `Escape` or with a click beside it.

A message appears at the bottom right when Studio has finished something or could not do it. The **x** takes it away.

![The message Exported amber-hills.zip](https://media.volmitsoftware.com/iris-assets/studio/learn/message.webp)

## Dark and light

**Theme** at the top right has three choices: **Match system** follows your computer, **Light** and **Dark** stay as they are. Studio starts dark and remembers what you choose.

![The same workspace in dark and in light](https://media.volmitsoftware.com/iris-assets/studio/learn/light.webp)

## On a phone or in a narrow window

Studio fits itself to a small window. The parts are the same and sit in other places.

![Four phone screens: the start page, the design steps, the workspace and the open sidebar](https://media.volmitsoftware.com/iris-assets/studio/learn/phone.webp)

| | Screen | What is different |
|---|---|---|
| 1 | Start page | One column. The preview comes after the list of templates |
| 2 | Design steps | The steps are buttons at the top, and the preview is below the settings |
| 3 | Workspace | The map fills the screen. **Legend** opens the list of biomes as a panel, and **Theme** moves to the bottom bar |
| 4 | Sidebar | Hidden until you press **Toggle sidebar** at the top left |

A phone is good for looking something up. For designing, use a computer: turning the land in 3D needs a right mouse button.
