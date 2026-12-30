---
title: "Pregeneration"
description: "Iris documentation: Pregeneration"
published: true
date: 2026-12-30T09:37:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Pregeneration creates chunks before players explore them. Each job covers a square around a center coordinate, with the radius measured in blocks. Iris runs one pregeneration job at a time per server.

While a job runs, Iris raises or lowers the number of chunks it generates at the same time. It follows the measured speed and the memory left in the Java heap. A larger area needs more time and disk space, but not more memory.

Each MCA region spans 32 × 32 chunks, or 512 × 512 blocks. While earlier chunks finish, Iris can prepare structure locations, base heights, water and deep lava caves for the regions that follow. The more processors and Java heap the server has, the more regions it prepares at the same time.

Pregeneration and exploration use the same [GPU acceleration](/iris/03-configuration#gpu-acceleration). As each chunk is generated, Iris can send groups of volumetric terrain columns and block surface checks to the GPU. Metal on Apple Silicon and OpenCL on Windows and Linux can search dense river banks and channels around changes in water level. On Windows and Linux, a device with double precision can also evaluate batches of simplex noise for cave density and warping. The CPU checks the selected river segments and sets the final water levels. These calculations work with built-in and custom packs. A pack without volumetric terrain can still use the GPU for other tasks.

For eligible simplex tunnels, Metal and double-precision OpenCL can calculate which blocks to carve across a 512 × 512 block region in bands 128 blocks high. Metal and OpenCL can also check whole regions for cavern rooms that use fixed coverage and supported simplex noise. When a pack combines cave shapes and noise profiles, Iris can prepare the shapes on the GPU while the CPU processes the profiles. The CPU checks cells near the carving threshold, shapes pillars and terraces, and applies water and biome boundaries. When many chunks use the same tunnel shape at the same height, an idle GPU can prepare that band for the next neighboring region. The CPU handles any calculations a chunk needs before the GPU results are ready.

Asynchronous jobs can start chunks in the next MCA region while requests from the previous region are still finishing. The limit applies to the whole job across these regions.

[Iris Studio](/iris/studio/72-server-monitor) can show the job of a [paired server](/iris/studio/70-connect-server), pause it and cancel it.

## Start

On Bukkit, Paper, Purpur, Leaf, or Folia:

```none
/iris pregen start radius=2000 world=myworld center=0,0
```

This selects the chunks that intersect the square from block −2,000 through 2,000 on both axes, including both endpoints. For example, a radius of 1,000 around `0,0` selects chunks −63 through 62 on each axis, for 15,876 chunks. The radius does not set a world border.

| Parameter | Default | Use |
|---|---|---|
| `radius` | Required | Radius in blocks; must be greater than zero |
| `world` | Your current world | Target world to pregenerate. Players can select another loaded world. Specify it from the console |
| `center` | `0,0` | Block X/Z coordinates; players can use `me` to center on their position |
| `serial` | `false` | Generate one chunk at a time; requires a Paper-compatible server |

Keep every edge of the requested area within ±29,999,984 blocks. Chunk boundaries can make the generated area slightly larger than the requested square.

The command root also accepts `/iris pregenerate`.

## Check progress

The player who starts a job sees a boss bar on every platform. It shows the generated and total chunks, the percentage, the chunks per second, the estimated time left and the number of failed chunks if there are any. While the job is paused it says `PAUSED`. The bar closes when the job ends or is stopped. Set `general.progressBossBar` to `false` in [`iris.json`](/iris/03-configuration#general) to hide it.

Players with the Iris client mod see the job in the [pregeneration HUD](/iris/29-client-hud-protocol#pregeneration-hud) instead of the boss bar.

The console prints a progress line every 30 seconds. To ask for the numbers at any time, run

```none
/iris pregen status
```

Status reports the world, completed and total chunks, progress, generation rate, elapsed time, estimated time remaining, and pause state. Failed chunks are reported separately when present. When the job ends, the console prints a summary with the generated and failed chunks and the duration.

### Watch in Iris Studio

With the [Studio connection](/iris/03-configuration#editor) enabled, click **Watch in Iris Studio** in the start message. To get the link again while the job runs, use `/iris pregen status`. The console prints the URL. The browser opens the [live monitor](/iris/studio/72-server-monitor#open-a-job-from-minecraft) for that job. You can leave the game and keep the monitor open.

The watch link grants no access. Use a device paired with `monitor` permission. To pair for reading and monitoring, run `/iris editor pair scopes=read,monitor` and open the private pairing link on that device. Keep the pairing link private even if you share the watch link.

Slow generation tasks produce a warning and continue waiting for their required terrain data. Pregeneration prepares the water plans of the current region and the ones that follow ahead of the chunks it generates. Chunks wait for complete water plans; exceeding a warning interval does not discard a chunk or omit its water, caves, or objects.

A chunk generation error on a Paper-family server halts the server's chunk system, so the job aborts at once, reports the failing chunk, and counts its outstanding requests as failed instead of waiting for them. When a job is stopped, requests that have not completed within 60 seconds (120 seconds on mod loaders) are counted as failed and regenerate on the next run. Fix the reported error, then rerun the job.

## Pause, resume, or stop

```none
/iris pregen pause
/iris pregen resume
/iris pregen stop
```

`pause` and `resume` are aliases for the same toggle. Either command pauses a running job or resumes a paused job; the reply confirms the resulting state.

On Bukkit, `/iris pregen status` shows progress, chunk counts, generation rates and elapsed time. The ETA displays a dash while paused or when no estimate is available. Check the failure count before treating the area as complete.

`stop` cancels the job after active chunk work finishes. Wait for `/iris pregen status` to report no active job before starting another.

## Fabric, Forge, and NeoForge

Use the dimension identifier after the radius:

```none
/iris pregen start 2000 irisworldgen:myworld at 0 0
```

The radius accepts values from `1` to `100000`. Add `sync` for one chunk at a time, or `nocache` to disable pregeneration caching. These flags can be combined in any order after the coordinates.

Use `/iris pregen status`, `/iris pregen pause`, `/iris pregen resume`, and `/iris pregen stop` to manage the job.

After Iris submits the last chunk, the job waits for pending chunk requests before its final save. Check the final console summary for completed and failed counts.

See [Configuration](/iris/03-configuration) for pregeneration settings and [Commands & Permissions](/iris/04-commands-permissions) for command access.
