---
title: "Pregeneration"
description: "Iris documentation: Pregeneration"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Pregeneration creates chunks before players explore them. Each job covers a square around a center coordinate, with the radius measured in blocks. Iris runs one pregeneration job at a time per server.

Iris limits concurrent chunk requests and retained generation data according to the Java heap and any visible Linux container memory limit. Container budgets reserve 25% of the limit for memory outside the heap. When memory is under pressure, it pauses new requests while active work finishes and saved data is released. On Docker and other Linux containers, new requests also pause at 90% container working-memory usage and resume after it falls to 80%. Clean inactive file cache and Java heap the JVM has reserved but is not using do not count toward that pressure. A larger requested area increases the work and disk space needed, rather than reserving memory for the whole area.

Asynchronous jobs can start chunks in the next MCA region while requests from the previous region are still finishing. Chunk concurrency and memory limits apply to the whole job across these regions.

Iris Studio can [show and pause the job](/iris/studio/72-server-monitor) of a connected server.

## Start

On Bukkit, Paper, Purpur, Leaf, or Folia:

```none
/iris pregen start radius=2000 world=myworld center=0,0 gui=false
```

This selects the chunks that intersect the square from block −2,000 through 2,000 on both axes, including both endpoints. For example, a radius of 1,000 around `0,0` selects chunks −63 through 62 on each axis, for 15,876 chunks. The radius does not set a world border.

| Parameter | Default | Use |
|---|---|---|
| `radius` | Required | Radius in blocks; must be greater than zero |
| `world` | Your current world | Target world to pregenerate. Players can select another loaded world. Specify it from the console |
| `center` | `0,0` | Block X/Z coordinates; players can use `me` to center on their position |
| `gui` | `true` | Open Studio on **Pregeneration** for this Iris world. Set `false` to leave the current view alone. |
| `serial` | `false` | Generate one chunk at a time; requires a Paper-compatible server |

Keep every edge of the requested area within ±29,999,984 blocks. Chunk boundaries can make the generated area slightly larger than the requested square.

The command root also accepts `/iris pregenerate`.

## Check progress

```none
/iris pregen status
```

Status reports the world, completed and total chunks, progress, generation rate, elapsed time, estimated time remaining, and pause state. Failed chunks are reported separately when present. Check the final console summary for the completed and failed counts.

On the server desktop, `gui=true` selects **Generation → Pregeneration** in the target world's Studio window. To see a running job at any time, including one started with `gui=false`, run `/iris std ui` in the same Iris world and press `F9`. The graphical display and `gui.useServerLaunchedGuis` must be available. Worlds generated without Iris have a standalone progress window.

Leave **Blocks** on to see the top non-air blocks of chunks generated while the map is active. The overview shows average surface colors. Zoom in to see individual blocks and their [Studio textures](/iris/10-studio-vscode-schemas) in recently generated chunks. Existing chunks and chunks without a captured surface keep their progress colors. Turn **Blocks** off to read the status colors across the whole map.

The progress page shows chunk coverage beside the job statistics. It includes generated and already-present chunks as the job reaches them, including starting-area chunks processed while the window opens. Hover over the map to read chunk coordinates. The sidebar shows the current generation rate, estimated time remaining, longer-term rates, elapsed time, and memory use. Failure details appear at the top of the sidebar and can be selected and copied.

Drag the map or use the arrow keys to pan. Scroll to zoom around the pointer, or use **+** and **−**. **Reset view**, **R**, or **Backslash** fits the generation area beside the sidebar. **G** toggles the chunk and region grid; **/** opens shortcut help and **Escape** dismisses it. Use **Theme** to choose **Match system**, **Light**, or **Dark**. Switching views or closing Studio leaves the job running. Press `P` on the active progress map to pause or resume.

Slow generation tasks produce a warning and continue waiting for their required terrain data. Pregeneration prepares the water plans of the current region and the next one ahead of the chunks it generates. Chunks wait for complete water plans; exceeding a warning interval does not discard a chunk or omit its water, caves, or objects.

A chunk generation error on a Paper-family server halts the server's chunk system, so the job aborts at once, reports the failing chunk, and counts its outstanding requests as failed instead of waiting for them. When the job is stopped or the server shuts down, requests that have not completed within 60 seconds are counted as failed and regenerate on the next run. Fix the reported error, then rerun the job.

## Pause, resume, or stop

```none
/iris pregen pause
/iris pregen resume
/iris pregen stop
```

`pause` and `resume` are aliases for the same toggle. Either command pauses a running job or resumes a paused job; the reply confirms the resulting state.

In the desktop window, use **Pause** or **Resume**, or press **P**. Tab to the button and press **Enter** or **Space** to activate it. Controls are disabled while the job is preparing, stopping, complete, or failed.

On Bukkit, `/iris pregen status` shows progress, chunk counts, generation rates and elapsed time. The ETA displays a dash while paused or when no estimate is available. Check the failure count before treating the area as complete.

`stop` cancels the job after active chunk work finishes. Wait for `/iris pregen status` to report no active job before starting another. Closing the desktop progress window leaves generation running.

## Fabric, Forge, and NeoForge

Use the dimension identifier after the radius:

```none
/iris pregen start 2000 irisworldgen:myworld at 0 0
```

The radius accepts values from `1` to `100000`. Add `gui` for the desktop window, `sync` for one chunk at a time, or `nocache` to disable pregeneration caching. These flags can be combined in any order after the coordinates.

Use `/iris pregen status`, `/iris pregen pause`, `/iris pregen resume`, and `/iris pregen stop` to manage the job.

After Iris submits the last chunk, the job waits for pending chunk requests before its final save. Check the final console summary for completed and failed counts.

See [Configuration](/iris/03-configuration) for pregeneration settings and [Commands & Permissions](/iris/04-commands-permissions) for command access.
