---
title: "Iris Studio: Desktop app"
description: "See the finished land instead of a sketch, let Iris check and build your pack, and lend Iris to the browser"
published: true
date: 2026-12-29T21:48:47.000Z
tags: "iris, iris-studio, desktop, engine, datapack"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

The desktop app is Studio with Iris built in. The browser draws the ground, the biomes, the coasts and the shape of the caves as Iris makes them, and sketches the rest. The app runs the whole generator on your computer, so you see the land that a server would make, with ores, structures and the exact course of every river. You need no server and no Java for it.

[Open Studio](/iris/studio/02-open-studio#as-an-app) has the downloads and the first start on macOS, Windows and Linux. The app can also keep a project and a [folder on your computer](/iris/studio/73b-linked-folder) the same, for example to edit the files in VSCode. Everything else in this guide works the same in the app and in the browser.

## See the finished land

<div class="studio-demo">
<p><strong>Iris builds a region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/world-editor.webm" aria-label="Opening 3D world in the desktop app, watching Iris generate 1,024 chunks and turning the finished region" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open a project and click **3D world** under **Views**, or press `5`.
2. An estimate of the land appears first. Iris then builds the real one over it, from the middle outward: the bare ground, and in a second round trees, structures, plants and ores. The line at the bottom counts the chunks of each round, such as **Terrain · 310 / 1,024 chunks** and **Details · 96 / 1,024 chunks**. A chunk is a column of 16 by 16 blocks.
3. When the line says **1,024 chunks**, the land is complete. As long as it begins with **Estimate**, a part of the picture is not from Iris yet.
4. Turn it with the right mouse button. [3D world](/iris/studio/51-world-3d) explains the other controls.

The desktop engine can use Metal on Apple Silicon or OpenCL on Windows and Linux to check block surfaces and interpolate volumetric terrain in built-in and custom packs. Terrain interpolation on OpenCL requires double precision. The CPU evaluates custom expressions, so edits to a biome or style carry through to the preview. Metal and double-precision OpenCL can also calculate which blocks to carve for simplex tunnels. Both Metal and OpenCL can calculate the shape of cavern rooms with fixed coverage and supported simplex noise. The CPU checks uncertain cells and applies pillars, terraces and local restrictions. Metal on Apple Silicon and OpenCL on Windows and Linux can search river banks and channels in the preview. On Windows and Linux, double-precision OpenCL can also evaluate supported simplex cave density and warp samples. OpenCL supports drainage on all three platforms. The preview works on the CPU when a compatible GPU is unavailable. See [GPU acceleration](/iris/03-configuration#gpu-acceleration) for the calculations each device handles.

The first region after you open or change a project takes the longest, because Iris reads the pack and plans the water first. Depending on your computer, that is between ten seconds and a minute. You can keep working in the meantime.

On a Mac, the graphics card draws the 3D views, and they stay sharp while you turn, cut and walk. On Windows and Linux the processor draws them. The picture can then get coarser while it moves, and it is sharp again when you stop.

### Exact maps

The layer **Rivers** always comes from Iris in the app. The other layers of the [map](/iris/studio/50-maps) start with Studio's own drawing, which has the rivers as a sketch. Click **Exact map** at the bottom left of the map, and Iris calculates them. On the layer **Biomes**, the water appears once Iris has planned it, so open **Rivers** for the same place first.

![The layer Biomes calculated by Iris with three numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/map.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Exact map** | Switches between Iris and Studio's own drawing. The button stays bright while Iris draws the map |
| 2 | The scale | How many blocks one point of the map stands for. It stays the same when you switch |
| 3 | The lists | The share of every biome in view. With Iris they also show the share that each biome should have |

[Maps](/iris/studio/50-maps#sketch-or-exact) lists what Studio's own drawing leaves out.

## Watch the land while you edit

**Live region** keeps the region beside the editor and builds it again after every change.

<div class="studio-demo">
<p><strong>Change the share of land and watch</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/live-editor.webm" aria-label="Opening the live region, lowering landChance from 0.68 to 0.35 and watching Iris build the region again with more sea" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. In **3D world**, click **Live region**. The region moves into a panel on the right.
2. Press `E`, or click **Edit in Pack** above the picture. Your dimension opens. Click its tab **Settings**.
3. Change [`landChance`](/iris/studio/settings/dimensions#landChance), the share of land, from `0.68` to `0.35` and press `Enter`.
4. The land that changes shows its new outline at once, and the rest keeps its picture. The line below counts the chunks while Iris builds them. The finished region has more sea.
5. Click **Undo** at the top right to get the old land back.

![The dimension settings with the live region beside them](https://media.volmitsoftware.com/iris-assets/studio/server/live.webp)

| | Name | What it does |
|---|---|---|
| 1 | The setting | Any change in the project counts, in every view |
| 2 | **Refresh live region** | Builds the region again without a change |
| 3 | **Close live region** | Takes the panel away |
| 4 | The line at the bottom | Says what Iris is doing. **1,024 chunks** without anything before it means that you see your latest change |

If you change something while Iris is still building, it starts over with the newest version.

## Test the speed of a pack

**Speed test** in Pack measures how long Iris works on one chunk, and which biomes, objects and structures take the time. [Check and export](/iris/studio/45-check-export#speed-test) explains the numbers.

## Check and build with Iris

The page **Export dimension** has a group that the browser does not have: **Build with Iris**. Iris works with a copy, so none of these buttons changes your project.

<div class="studio-demo">
<p><strong>Check the pack and compile it</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/build-editor.webm" aria-label="Validating a pack with Iris, compiling it into an .iris file and reading the report" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Export dimension** at the bottom right.
2. Click **Validate with Iris** and wait for the report. **Iris validation passed** means that a server can load the pack.
3. Click **Close**, then **Compile .iris**.
4. Leave **Minify JSON** on **True** and click **Build and review**.
5. Read the report, then click **Save amber-hills.iris** and choose a folder.

![The export page of the desktop app with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/build.webp)

| | Name | What you get |
|---|---|---|
| 1 | **Export pack folder** | The pack as a folder at a place you choose. You can copy it straight into `plugins/Iris/packs` on a server |
| 2 | **Validate with Iris** | A report and no file |
| 3 | **Compile .iris** | The pack in one small file |
| 4 | **Minecraft datapack** | A ZIP that brings your land to Minecraft without Iris |

The two switches above **Build with Iris** apply to the ZIP and the folder. [Check and export](/iris/studio/45-check-export#export) explains them and compares all kinds of export.

### Build a datapack

A datapack is a file that Minecraft itself can load, so your land also works in a single-player world.

![The Minecraft datapack panel with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/datapack.webp)

| | Name | Start with | What changes |
|---|---|---|---|
| 1 | **Target version** | the newest | The Minecraft version of the world. A datapack for one version does not fit another |
| 2 | **World type** | **Overworld** | **Overworld** replaces the normal land of a new world. **Dimension** adds a second world beside it. **Preset** adds a world type that you choose when you create a world |
| 3 | **Namespace** | `iris_export` | The first part of all names in the datapack. Change it if you want to load two datapacks from Studio at the same time |
| 4 | **Include objects** | **True** | **False** leaves out trees and other builds |
| 5 | **Remove unused files** | **False** | Leaves out [files that the pack does not use](/iris/studio/45-check-export#leave-out-unused-files). A datapack holds only what its world uses in either case |
| 6 | **Different from Iris** | | What will not be the same in Minecraft, [see below](#different-from-iris) |
| 7 | **Build and review** | | Builds the file and opens the report. This can take a minute or more. The bottom bar counts the time and has **Cancel** |

To use the file, put the ZIP into the folder `datapacks` of a world before that world starts for the first time. [Datapack export](/iris/49-datapack-export) goes through it step by step.

### Different from Iris

Minecraft cannot do everything that Iris does. A few seconds after you open the panel, it lists what will be different for your pack, sorted by topic such as **Terrain**, **Caves**, **Rivers** or **Structures**. Change an option, and Studio checks again.

Every line is one difference, for example **Tunnels and caverns are left out, noise caves stay**. When Iris says more about a line, it ends with a button such as **3 files**, or **3 files  ·  8 messages** when a file has several. Click it to see each file with its messages below. Click a file to open it. **Show … more** loads the rest of a long list. Messages without a file, for example about a structure of Minecraft, are in the same list.

You do not have to fix these lines. Read them once, so that you know what will look different. If one of them matters to you, change it in a copy of the project, or use the pack with Iris on a server.

Objects and loot are checked during the build, so their lines appear only in the report. If the check itself fails, the panel shows the reason. **Check again** repeats it.

### Read the report

![The report of a datapack](https://media.volmitsoftware.com/iris-assets/studio/server/datapack-report.webp)

| Line | Meaning |
|---|---|
| **errors** | Iris could not build the file. The title says **Build stopped**, and there is nothing to save. The messages in red name the file and the setting |
| **warnings** | The pack works, and something in it looks wrong to Iris |
| **Different from Iris** | Only for datapacks. The [same list](#different-from-iris) as in the panel, together with the objects and the loot |

The buttons at the bottom stay in place while you scroll. The blue one saves the datapack, **Save report** keeps the list as a file, and **Close** takes you back to the export page. **Show more messages** loads the rest of a long list.

## Pair a server

The app opens the packs of a running server just like the browser does. [Pair a server](/iris/studio/70-connect-server) explains all of it. There are two ways to bring the link into the app:

- Click **Pair a server** on the start page and paste the link into **Pairing link**.
- On a Mac, open the link in the browser and click **Open Studio desktop**. The browser does not use the link up, so it works in the app.

The app and the browser keep their own pairings. To use a server in both, make two links.

## Share the preview with the browser

Do you like to work in the browser and still want to see the finished land? The app can lend its Iris to a browser on the same computer. Maps, the 3D world and the pictures of trees and other resources are then made by Iris.

<div class="studio-demo">
<p><strong>Pair the browser with the app</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/share-editor.webm" aria-label="Entering the code of the desktop app in the browser, after which the map and the 3D world come from Iris" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. In the browser, click **Export dimension**, then **Save ZIP**.
2. In the app, open that file with **Open ZIP**. Both sides need exactly the same project.
3. In the app, click **Iris** in the sidebar, then **Connection**, and click **Share preview**. A code appears.
4. In the browser, click **Iris**, then **Connection**.
5. Paste the code into **Preview code** and click **Connect preview**.
6. The first line of the side **Iris** says **Iris on Studio desktop**. Go back to **Views**: Iris now makes the map and the 3D world. To see the finished rivers, open the layer **Rivers**.

![The page Connection in the browser with two numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/share.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Preview code** | Takes the code from the app. It works once and for ten minutes. You see dots instead of letters |
| 2 | **Connect preview** | Links the two |

The link stays inside your computer. It lasts for one hour and ends earlier in these cases:

- You change the project, in the app or in the browser. Share it again after your changes, with a new ZIP.
- You click **Stop sharing** in the app or **End preview link** in the browser. Both are on the page **Connection**.
- You close the project or the app.

| Message in the browser | What to do |
|---|---|
| **The projects differ. Open the same authoring ZIP on desktop and in this browser.** | Save a ZIP in the browser and open that one in the app |
| **Cannot reach Studio desktop. Check the preview link and local network access.** | Make sure that the app is open and still shows the code. If your browser asks whether the page may reach devices in your local network, allow it |
| **Desktop is generating a preview. Try again when it finishes.** | Wait a moment |
| **Preview unavailable. Start a new link in Studio desktop.** | The code is used or too old. Click **Share preview** again |

## Where the app keeps your work

Studio saves while you work. The app has one folder for everything:

| System | Folder |
|---|---|
| macOS | `~/Library/Containers/com.volmitsoftware.irisStudioDesktop/Data/Library/Application Support/com.volmitsoftware.irisStudioDesktop` |
| Windows | `%APPDATA%\com.volmitsoftware\Iris Studio` |
| Linux | `~/.local/share/com.volmitsoftware.iris_studio_desktop` |

| Inside it | What it holds |
|---|---|
| `drafts` | Your projects with their history, one folder each |
| `iris-servers.json` | Your paired servers and the keys to them. On macOS and Linux, only your user account can read it. Do not give this file to anybody |
| `textures` | The pictures of Minecraft's blocks. You may delete this folder while the app is closed, and Studio loads them again |

The files in `drafts` are in a format of Studio's own, so do not edit them. To keep a copy of a project or to give it to somebody, use **Save ZIP** or **Export pack folder**. To work on the files of a pack with other programs, use a [linked folder](/iris/studio/73b-linked-folder).

The app and the browser do not see each other's projects. [Move a project](/iris/studio/02-open-studio#move-a-project-to-another-computer) with a ZIP.

## Block pictures and updates

- **Without the internet:** the app loads the pictures of Minecraft's blocks and items from Mojang and keeps them. If that fails, the bottom bar shows **Textures offline**. Studio tries again by itself, first after five seconds and later every five minutes. If you have a resource pack, click it, then **Choose resource pack**, and pick a resource pack as a ZIP under 256 MiB. Studio uses it whenever Mojang cannot be reached.
- **Updates:** the app does not update itself. [Download the newer version](/iris/studio/02-open-studio#updates) and replace the old one. Your projects stay, because they are in the folder above.
- **Version:** the start page shows it at the bottom left. Use the same version of Iris on your server, so that the app and the server make the same land.

## How long Iris takes

The first region takes longest, because Iris reads the whole pack before it starts. The line at the bottom counts while it works.

A map stops after five minutes, and a region when no new part of it has come for five minutes. Studio then says that it took longer than five minutes, and to try a smaller view or to look at the pack. A single chunk in [Iris checks](/iris/studio/66-iris-checks) is the smallest view there is. An error names the file it comes from, and **Undo** takes back your last change.

Validating, compiling and building a datapack have no time limit. **Cancel** in the bottom bar stops them.

The app can also make a [trial of many chunks](/iris/studio/65-pregeneration) and open a project to an [assistant](/iris/studio/74-mcp).
