---
title: "Iris Studio: Pregeneration"
description: "Generate a square of chunks as a trial in the desktop app, and prepare a whole world on a server"
published: true
date: 2026-12-30T09:37:00.000Z
tags: "iris, iris-studio, pregeneration, chunks, desktop"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Minecraft makes land in chunks. A chunk is a square of 16 by 16 blocks, from the bottom of the world to the top. Normally a chunk is made when the first player comes near it. Pregeneration makes the chunks before that, so players walk into land that is ready.

There are two places for it:

- **In Studio**, the page **Pregeneration** on the side **Iris** generates a small square of chunks with Iris as a trial. The chunks go into a temporary world that is thrown away afterwards. Use it to find out whether your dimension generates without errors.
- **On a server**, a command makes the land of a real world and keeps it. Studio can [show and pause that job](#pregenerate-a-world-on-a-server).

## Try it in Studio

This page needs the [desktop app](/iris/studio/73-desktop-app), because the app contains Iris itself. The browser shows **Pregeneration runs in Studio desktop.** and offers to [export the dimension](/iris/studio/45-check-export) instead.

<div class="studio-demo">
<p><strong>Generate 25 chunks as a trial</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/pregen-editor.webm" aria-label="Opening the Pregeneration page, setting the radius to 2, generating 25 chunks and cutting the middle one open" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Iris** in the sidebar, then **Pregeneration**, or press `F9`.
2. Type `2` in **Radius in chunks**. The button changes to **Generate 25 chunks**.
3. Click **Generate 25 chunks**. **Cancel** takes the place of the button, and the line beside it counts the finished chunks.
4. Wait for the message **Generated 25 chunks in …**. It tells you how many seconds it took.
5. Studio shows the chunk in the middle. Type `70` in **Slice at Y** to cut off everything above that height.

![The Pregeneration page with five numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/pregen.webp)

| | Name | What it does |
|---|---|---|
| 1 | **World seed** | The number that decides which version of the landscape is generated |
| 2 | **Chunk X**, **Chunk Z** | The chunk in the middle of the square |
| 3 | **Radius in chunks** | How many chunks to go in each direction from the middle |
| 4 | **Generate** | Starts the trial. The number says how many chunks it makes |
| 5 | The chunk | The one in the middle, as soon as the trial is finished |

### The fields

| Field | Start with | What changes |
|---|---|---|
| **World seed** | `1337` | Another number gives another landscape from the same settings. The seed is shared with the maps and the 3D world |
| **Chunk X**, **Chunk Z** | `0` | Moves the square. Divide a block position by 16 and round down to get the chunk: block 200 lies in chunk 12, block -200 in chunk -13. Allowed are -1,875,000 to 1,875,000 |
| **Radius in chunks** | `1` | `0` makes 1 chunk, `1` makes 9, `2` makes 25, `5` makes 121, `10` makes 441. Twice the radius means about four times the work |

### While it runs

The first chunk takes the longest, because Iris loads the pack and plans the water around it. The following ones come faster. That is why the seconds of a small trial do not tell you how long a big world takes.

**Cancel** stops the trial. Chunks that were finished are discarded with it. You can go on editing while Iris works. An edit does not change the running trial, since it uses a copy of your project from the moment you started.

If a chunk fails, the trial ends and Studio shows the error below the button. The text names the file or the setting that Iris could not use.

### Look at the result

The picture shows only the chunk in the middle. You turn it with the right mouse button and cut it with the three sliders, as in the [3D world](/iris/studio/51-world-3d). Below it stand its position, the seed, its height and all blocks in it. Click a block to read about it.

To look at a whole region of 1,024 chunks, use the [3D world](/iris/studio/51-world-3d) or [Iris checks](/iris/studio/66-iris-checks).

## Pregenerate a world on a server

A real pregeneration runs on the server, in a world that exists. First [put your pack on the server and make a world](/iris/studio/21-course-play). Then run this in the console or in the game:

```none
/iris pregen start radius=2000 world=myworld center=0,0
```

| Option | Default | What it does |
|---|---|---|
| `radius` | you must set it | How far to go from the center, in blocks, not in chunks |
| `world` | the world you are in | The world to fill. The console needs it |
| `center` | `0,0` | The middle, as block X and Z |

The area is a square. Its size in chunks grows quickly:

| Radius in blocks | Side of the square in blocks | Chunks |
|---|---|---|
| 500 | 1,000 | about 4,000 |
| 1,000 | 2,000 | about 16,000 |
| 2,000 | 4,000 | about 63,000 |
| 5,000 | 10,000 | about 391,000 |

### How long it takes

Divide the number of chunks by the chunks per second that your server reaches. At 100 chunks per second, a radius of 2,000 blocks takes a little more than ten minutes. The real speed depends on the computer and on your dimension, and the job tells you both the speed and the time left while it runs.

### Watch, pause and end it

Click **Watch in Iris Studio** after starting a job on the Minecraft server. Run `/iris pregen status` to get the link again. The [watch window](/iris/studio/72-server-monitor#open-a-job-from-minecraft) shows that job without opening a project. The estimate under **Try it in Studio** is a separate local test.

- In Studio: open a pack of the [paired server](/iris/studio/70-connect-server) and go to [Monitor](/iris/studio/72-server-monitor) on the side **Iris**. It shows the progress, the speed and the time left, with buttons to pause, resume and cancel.
- On the server: `/iris pregen status` shows the same numbers. `/iris pregen pause` holds the job and `/iris pregen resume` goes on. `/iris pregen stop` ends it after the chunks in progress.

Finished land stays in the world. If you start the same command again later, Iris passes over the chunks that exist. [Pregeneration](/iris/07-pregeneration) in the Iris manual has the details.

> Change your dimension first and pregenerate last. Land that exists keeps the look it was made with, even if you change the pack.
{.is-warning}
