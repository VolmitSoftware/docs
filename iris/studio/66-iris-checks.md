---
title: "Iris Studio: Iris checks"
description: "Generate one chunk or one region of your dimension with Iris and look inside"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, chunks, region, desktop"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

**Iris checks** generates a piece of your dimension with Iris, the same program that makes the land on a server, and shows it block by block. You find it on the side **Iris** of the sidebar. Use it when you want to know what really comes out at one place: which blocks lie on top of each other, whether a cave opens there, or whether Iris can use your files at all.

The page has two checks. Both work in a temporary world, so nothing of your project changes.

| Check | What it makes | Use it for |
|---|---|---|
| **Generate chunk** | One chunk, a square of 16 by 16 blocks from the bottom of the world to the top | Layers of the ground, ores, the blocks at one spot |
| **Generate region 32 × 32** | One region of 1,024 chunks, 512 by 512 blocks | Shapes of the land, coasts, rivers, how biomes meet |

## Where it runs

The checks need Iris. There are three cases:

- **Desktop app:** Iris is part of the app. The checks run on your computer without any setup.
- **Browser on the same computer as the desktop app:** the browser asks the app to generate. The page then asks for a **Preview code**. [Share the preview with the browser](/iris/studio/73-desktop-app#share-the-preview-with-the-browser) shows where it comes from. The first line of the side **Iris** says **Iris on Studio desktop** when it works.
- **Browser alone:** the checks need the app. The [map](/iris/studio/50-maps) and the [3D world](/iris/studio/51-world-3d) work without it. They draw the land as Iris makes it, with rivers and plants as a sketch and without ores and structures.

## Check one chunk

<div class="studio-demo">
<p><strong>Generate a chunk and look inside</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/checks-editor.webm" aria-label="Opening Iris checks, generating one chunk, reading the list of its blocks and cutting it at height 20 to show a cave" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Iris** in the sidebar, then **Iris checks**.
2. Enter the place. The film uses `28` in **Chunk X** and `31` in **Chunk Z**. Both are block positions divided by 16.
3. Click **Generate chunk**. The first time takes several seconds, because Iris loads your pack.
4. Turn the chunk with the right mouse button.
5. Scroll down to the list of blocks. Click one to read about it.
6. Type `20` in **Slice at Y**. Everything above that height disappears and you look into the ground. In the film a cave opens there.

![A generated chunk with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/checks.webp)

| | Name | What it does |
|---|---|---|
| 1 | **World seed**, **Chunk X**, **Chunk Z** | Which chunk of which landscape |
| 2 | **Generate chunk** | Makes this chunk again. Click it after a change |
| 3 | The slider **Y** | Cuts the picture from above and from below. The sliders **X** and **Z** cut it from the sides |
| 4 | **Slice at Y** | Cuts at an exact height |
| 5 | The line with the numbers | Position, seed, height of the world in blocks and the number of different blocks. The blocks themselves follow below |

The button with the arrow at the bottom right of the picture, **Download**, saves the chunk as a picture, a schematic or an object. [Download blocks](/iris/studio/47-download-blocks) explains the files.

## Check a region

<div class="studio-demo">
<p><strong>Generate a region</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/region-editor.webm" aria-label="Generating a region of 32 by 32 chunks with Iris and turning it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Generate region 32 × 32**. Studio takes the region that contains your chunk.
2. Watch the region fill in from the middle outward: first the bare ground, then trees, structures, plants and ores. The line next to **Cancel** counts the finished chunks. Depending on your computer, the whole region takes between ten seconds and a minute. The chunks of a region that you have just seen in the [3D world](/iris/studio/51-world-3d) are there at once.
   **Cancel** stops the rest. What is finished stays, and a line below the picture says how many chunks that is.
3. Click **Show chunk** to go back to the single chunk, and **Show region** to see the region again.

A region is numbered like the chunks: region 0, 0 holds the chunks 0 to 31, region -1, 0 the chunks -32 to -1 in X direction. In a world of the End, region 0, 0 holds the chunks -16 to 15.

## The fields

| Field | Start with | What changes |
|---|---|---|
| **World seed** | `1337` | Another number gives another landscape from the same settings. Test two or three seeds before you publish a dimension |
| **Chunk X**, **Chunk Z** | `0` | Another place. Allowed are -1,875,000 to 1,875,000. The place is shared with the maps and the 3D world |
| **Slice at Y** | the top of the world | Lower numbers cut deeper. It changes only the picture, never the project |

## Read the result

- **You see land.** Iris can load and use your files at this place.
- **The page says Iris cannot use this pack.** Iris stopped. Each line below names a problem, and a click on it opens the setting. Fix it, come back and click the button again. Until then the problem is also in [**Project issues**](/iris/studio/45-check-export#when-iris-refuses-the-pack) in the top bar.
- **The page says Preview failed.** Iris stopped for a reason that has no place in the pack. The text says what happened.
- **The rivers differ from the map.** The map in the browser sketches them. What you see here is what a server generates with the same version of Iris, the same pack and the same seed.

One chunk tells you about one place. A dimension can still have trouble somewhere else, for example in a biome that is rare. To check a pack as a whole, use [Validate with Iris](/iris/studio/73-desktop-app#check-and-build-with-iris). To try many chunks in a row, use [Pregeneration](/iris/studio/65-pregeneration).
