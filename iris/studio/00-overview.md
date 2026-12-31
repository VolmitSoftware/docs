---
title: "Iris Studio: Overview"
description: "What Iris Studio is for, how it works together with Iris and your server, and which pages to read"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, beginner"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Iris Studio is a program for designing Minecraft worlds. You decide how the land rises, what grows on it, where the water runs and what hides below. A picture beside your settings shows the result while you work.

![Four landscapes made with Studio's templates: a coast with pink cherry trees, sandy islands, floating meadows and an underworld with lava](https://media.volmitsoftware.com/iris-assets/studio/learn/worlds.webp)

A world like this is called a [dimension](/iris/studio/01-concepts#dimension). Minecraft has three of its own: the Overworld, the Nether and the End. With Studio you add yours.

## What it feels like

You change a value and look at the land. That is most of the work.

<div class="studio-demo">
<p><strong>Two values, another world</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/learn/idea-editor.webm" aria-label="Raising the high offset of a blank dimension to 200 and changing its surface from grass to snow" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. The clip starts with a **Blank** dimension in the design step **Geography**, with the **3D** picture open. It is one flat field.
2. **High offset** goes up to `200`. It sets how far above the sea the land may rise, so mountains grow out of the field. A design with ready-made regions does not have this field, because those regions bring their own heights.
3. In **Materials**, the button **Starter surface · grass block** opens the block list. With `snow_block` and **Use block** the ground turns white.

[Your first dimension](/iris/studio/10-first-dimension) shows every click from the start.

## Studio, the pack and Iris

Three things work together:

![Studio on the left, the files of a pack in the middle and the finished world on the right](https://media.volmitsoftware.com/iris-assets/studio/learn/together.webp)

| | What it is | Where it runs |
|---|---|---|
| **Iris Studio** | The editor. You design the dimension and look at previews | In your browser or as an app on your computer |
| **The pack** | A folder with all the files of your design. Studio writes them, Iris reads them | You save it as a ZIP and copy it to the server |
| **Iris** | The plugin or mod that builds the world from the pack, piece by piece as players explore | On your Minecraft server |

Studio does not need Iris or a server while you design. You need both when you want to walk through the world in Minecraft. [Play and improve](/iris/studio/21-course-play) shows that part, and [Iris installation](/iris/01-installation-platforms) lists the servers and mod loaders that Iris runs on.

## What Studio can do

- Start a dimension from a finished landscape, from an empty field or from one of the packs of Iris.
- Shape hills, coasts, rivers and caves with numbers, noise pictures or image maps.
- Choose the blocks of the ground, down to the ores in the rock.
- Place trees, rocks and buildings, import what you built in Minecraft and assemble towns from it.
- Add mobs and the treasure in chests.
- Check the whole pack for mistakes and save it as a ZIP.
- Keep a pack folder on your computer up to date while you work in the app.
- Open the packs of a running server and send your changes to it.

## What Studio is not for

- It does not run Minecraft. You see the land in Studio, and you play on a server.
- It does not change land that players have already explored. Iris uses the pack when a piece of the world is made for the first time.
- It is not a building tool for a single house in an existing world. Use a tool such as WorldEdit for that.

## Which pages you need

| You want to | Read |
|---|---|
| See what this is about, with no knowledge at all | [Your first dimension](/iris/studio/10-first-dimension), then the course from [A blank project](/iris/studio/11-course-blank) on |
| Look up a word | [The words](/iris/studio/01-concepts) |
| Install the app or move a project to another computer | [Open Studio](/iris/studio/02-open-studio) |
| Find a button | [Screen tour](/iris/studio/03-screen-tour), or [Controls](/iris/studio/90-controls) for the complete list |
| Understand one design step | The pages from [Project and Foundation](/iris/studio/30-wizard-project) to [Review](/iris/studio/39-wizard-review) |
| Change a dimension that exists | [Workspace](/iris/studio/40-workspace) and [Change settings](/iris/studio/41-edit-settings) |
| Change the Overworld, the Underworld or the End of Iris | [Official packs](/iris/studio/44-projects-templates#official-packs) |
| Know what one setting does | [Settings](/iris/studio/80-settings) |
| Use something you built in Minecraft | [Objects](/iris/studio/54-objects#import-your-own-object), and [Structures from your own pieces](/iris/studio/63c-own-pieces) for whole buildings and dungeons |
| Edit the files in VSCode, Zed or another program | [Linked folder](/iris/studio/73b-linked-folder) |
| Open and change the packs of your server | [Pair a server](/iris/studio/70-connect-server) |

You do not have to read the pages in order. Only the course from 10 to 21 builds on the page before it.

## What you need

- A computer with a current browser, or the [desktop app](/iris/studio/73-desktop-app).
- A mouse with a scroll wheel makes the 3D pictures easier to use. A trackpad works too.
- An internet connection the first time, so Studio can load the Minecraft block pictures. Studio keeps them for later.
- For playing: a Minecraft server with Iris.

You need no account and no programming.

## Where help is

- Rest the pointer on a button without text and its name appears.
- **Shortcuts** at the bottom right of the workspace lists all keys. The `/` key opens it too.
- **Search** over the tree finds things, pages and settings by name. `Ctrl` + `K` puts the cursor there.
- **Project issues** appears at the top right when a file has a mistake or something worth a second look. [Check and export](/iris/studio/45-check-export) explains it.
- People who use Iris answer questions on the [Volmit Software Discord](https://volmitsoftware.com/discord).
