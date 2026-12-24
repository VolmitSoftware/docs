---
title: "Iris Studio: Watch a server"
description: "See what Iris is doing on a connected server and control a running pregeneration"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, server, pregeneration, diagnostics"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

While Studio is [connected to a server](/iris/studio/70-connect-server), it can show you what Iris is doing there. Look here before you [apply changes](/iris/studio/71-server-changes), or to follow a long [pregeneration](/iris/studio/01-concepts#pregeneration) without opening the server console.

## Open the diagnostics

<div class="studio-demo">
<p><strong>Follow and pause a pregeneration</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/server/monitor-editor.webm" aria-label="The Server diagnostics panel with a running pregeneration that is paused and resumed" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Server snapshot** at the bottom of the workspace.
2. Click **Server diagnostics**.

The panel asks the server again every three seconds while it is open. The line at the top shows the time of the last answer. If the server does not answer, the panel shows the reason and a **Retry** button.

![The Server diagnostics panel with seven numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/diagnostics.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Authoring pack** | Whether the pack on the server is free. See the next table |
| 2 | **Last server validation** | How many errors and warnings Iris found when it last checked the pack, and when that was |
| 3 | State and progress | **Running**, **Paused** or **Cancelling**, and how much is done |
| 4 | Speed | Chunks per second. A chunk is a square of 16 by 16 blocks, from the bottom of the world to the top |
| 5 | **Time remaining** | An estimate from the present speed. It changes with the load on the server and is missing while the job is paused |
| 6 | **Pause** | Holds the job. The button then reads **Resume** |
| 7 | **Cancel pregeneration** | Ends the job. Land that is finished stays in the world |

## Is the pack free?

Applying changes needs all three lines under **Authoring pack** to say no:

| Line | Free | Not free |
|---|---|---|
| Worlds | **No active engine using this pack** | **In use by a running engine**. A world generates directly from this folder. Worlds with a copy of their own do not count |
| In-game Studio | **In-game Studio closed** | **In-game Studio open**. Somebody has a Studio world open. Close it in the game with `/iris studio close` |
| Server work | **No pending server operations** | **Server operation in progress**. Iris is making, updating or removing a world or a pack. Wait until it has finished |

## Read the pregeneration

Pregeneration makes the land of a world before players get there. Studio shows the job that is running on the server, whatever world it belongs to. Start it on the server, for example with

```none
/iris pregen start radius=2000 world=myworld center=0,0 gui=false
```

[Pregeneration](/iris/07-pregeneration) in the Iris manual explains every option. In Studio you read it like this:

- **1013 of 35532 chunks** is what is done and what the job has to do in total. Chunks that existed before count as done.
- **in flight** is the number of chunks that Iris is working on at this moment.
- **failed** should be 0. Anything else means that a chunk could not be made. The server console tells you which one and why.

**No active pregeneration job.** means that no job is running or that it is finished.

## Pause, resume and cancel

The buttons and the name of the world appear only if the code was made with `pregen=true`:

```none
/iris studio editor pack=pine-coast pregen=true
```

Without it you see the numbers and the line **Connect with pregen=true to pause or cancel this job.**

- **Pause** stops new chunks. The chunks in flight are finished first.
- **Resume** goes on where the job stopped.
- **Cancel pregeneration** ends the job after the chunks in flight. There is no question in between, so click it only when you mean it. To go on later, start the same command again. Iris skips the chunks that exist.

![A paused job with the Resume button](https://media.volmitsoftware.com/iris-assets/studio/server/diagnostics-paused.webp)

The buttons act on the job that you see. If it ends and another one starts while you click, Studio answers **That pregeneration job is no longer running.** and shows the next job a moment later.
