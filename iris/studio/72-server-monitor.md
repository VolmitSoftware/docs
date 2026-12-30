---
title: "Iris Studio: Watch a server"
description: "See what Iris is doing on a paired server and control a running pregeneration"
published: true
date: 2026-12-30T09:37:00.000Z
tags: "iris, iris-studio, server, pregeneration, diagnostics"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

In a project from a [paired server](/iris/studio/70-connect-server), Studio can show you what Iris is doing there. Look here before you [apply changes](/iris/studio/71-server-changes), or to follow a long [pregeneration](/iris/studio/01-concepts#pregeneration) without opening the server console.

## Open a job from Minecraft

<div class="studio-demo">
<p><strong>Watch one pregeneration</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/watch-job-editor.webm" width="1280" height="800" aria-label="The watch window shows the counts and four generation rates, then a paused job and the end of the run." autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Start a [pregeneration](/iris/07-pregeneration) or run `/iris pregen status` while one runs. **Watch in Iris Studio** opens the job in your browser. The console displays the same URL.
2. Use a browser [paired with the server](/iris/studio/70-connect-server) with **Monitor the server**. If Studio asks you to pair, run `/iris editor pair scopes=read,monitor` with permission to pair. Click **Paste pairing link**, paste the private link and confirm. A pairing for the same server without a pack takes you back to the job.
3. Read the generated and total chunks above the progress bar. **In flight** counts chunks still being processed. **Failed** counts failures. Compare the 10, 30 and 60 second rates with **Overall** in chunks per second. The estimate of time remaining disappears while the job is paused or cancelling.

This window only watches. To pause or cancel a job from Studio, use **Monitor** in a server project with **Control pregeneration**. On macOS, **Open in desktop** passes the job to an installed copy of Studio, which uses its own pairing.

The watch URL identifies one server and job. It contains no pairing secret. If that job ends or a different one starts, run `/iris pregen status` for the current job. The old link cannot tell you whether a past job finished or was cancelled.

## Open the monitor

<div class="studio-demo">
<p><strong>Follow and pause a pregeneration</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/monitor-editor.webm" aria-label="The page Monitor with a running pregeneration that is paused and resumed" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Iris** in the sidebar.
2. Click **Monitor**.

The numbers follow the server by themselves. The line at the top names the server and the version of Iris on it. If the server does not answer, the page says **Not reachable** and goes on by itself when the server is back.

![The page Monitor with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/diagnostics.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Pack** | Whether you can apply changes. See the next table |
| 2 | **Last server validation** | How many errors and warnings Iris found when it last checked the pack, and when that was |
| 3 | State and progress | **Running**, **Paused** or **Cancelling**, and how much is done |
| 4 | Speed | Chunks per second. A chunk is a square of 16 by 16 blocks, from the bottom of the world to the top |
| 5 | **Time remaining** | An estimate from the present speed. It changes with the load on the server and is missing while the job is paused |
| 6 | **Pause** | Holds the job. The button then reads **Resume** |
| 7 | **Cancel pregeneration** | Ends the job. Land that is finished stays in the world |

## Can I apply now?

The lines under **Pack** tell you what is going on with the pack on the server:

| Line | What it means | Applying changes |
|---|---|---|
| **Not in use** | No world generates directly from this folder. Worlds with a copy of their own do not count | Works |
| **In use by a running world** | A world generates directly from this folder | Stop that world first |
| **No studio world open** | Nobody looks at a pack in a [studio world](/iris/25-pack-management#studio-worlds) | Works |
| **Studio world open** | Somebody has a studio world open, with this pack or another one | Works. A studio world with this pack [reloads](/iris/studio/71-server-changes#send-your-changes-to-the-server) |
| **Server operation in progress** | Iris is making, updating or removing a world or a pack. The line is there only as long as that takes | Wait until it has finished |

## Read the pregeneration

Pregeneration makes the land of a world before players get there. Studio shows the job that is running on the server, whatever world it belongs to. Start it on the server, for example with

```none
/iris pregen start radius=2000 world=myworld center=0,0
```

[Pregeneration](/iris/07-pregeneration) in the Iris manual explains every option. In Studio you read it like this:

- **1029 of 35344 chunks** is what is done and what the job has to do in total. Chunks that existed before count as done.
- **in flight** is the number of chunks that Iris is working on at this moment.
- **failed** should be 0. Anything else means that a chunk could not be made. The server console tells you which one and why.

**No job** means that no job is running or that it is finished.

## Pause, resume and cancel

The buttons and the name of the world need the right `pregen`, which a link has unless somebody left it out. Without it you see the numbers, the line **Not in this pairing: Control pregeneration** and the command for a link that has it. Without the right `monitor`, the page shows **Not in this pairing** in place of the numbers. [What a pairing may do](/iris/studio/70-connect-server#what-a-pairing-may-do) lists all rights.

- **Pause** stops new chunks. The chunks in flight are finished first.
- **Resume** goes on where the job stopped.
- **Cancel pregeneration** ends the job after the chunks in flight. There is no question in between, so click it only when you mean it. To go on later, start the same command again. Iris skips the chunks that exist.

![A paused job with the Resume button](https://media.volmitsoftware.com/iris-assets/studio/server/diagnostics-paused.webp)

The buttons act on the job that you see. If it ends and another one starts while you click, Studio answers **This pregeneration is over.** and shows the next job a moment later.
