---
title: "Projection Modes and Settings"
description: "Projection ON/OFF, PanOptic vs Venticular, budgets, render, and ClientView"
published: true
date: 2026-12-21T00:53:31.000Z
tags: "wormholes"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

Through-portal projection changes what one player's client sees inside a portal
aperture. It can show destination blocks, supported entities, and optional
lighting without moving the player. Traversal is a separate system.

Per-portal mode and render mode combine with global `[projection]` and
`[render]` keys in `wormholes.toml` (schema 3), under `plugins/Wormholes/` on Bukkit or `config/wormholes/` on native loaders.

Projection is one player's client view through the aperture. It does not move blocks or players. A destination change retires the current view. Player reflections use the skin the server has, and a local mirror refreshes when that skin changes.

On Bukkit, [FAWE edits](/wormholes/15-integrations#fastasyncworldedit), including undo and redo, refresh active destination views after changes are applied. Local block, chunk, block-entity, biome, and light updates reapply active projections. When a projection closes, its cells show the current real terrain. Failed projection and restoration sends retry on subsequent projection passes.

On Fabric, Forge, and NeoForge, applied destination chunk, section, biome, and block-entity edits refresh resident portal views even outside simulation distance. Changes that were applied before an edit fails still refresh these views, and subsequent edits continue to update them. Loading a destination for projection does not make its chunks tick.

Players running the Wormholes client mod can receive [ClientView](#clientview) instead, where their client computes the projection from its own camera.

## ProjectionMode (ON / OFF)

<div class="wormholes-demo" data-demo="projection-toggle">
<p><strong>Projection on and off</strong> Toggle standard projection; native client views remain active.</p>
<div class="wormholes-demo-variant" data-client="standard">
<p>No client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/projection-toggle-standard-pov.webm" aria-label="Projection controls, no client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
<div class="wormholes-demo-variant" data-client="clientview">
<p>Client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/projection-toggle-clientview-pov.webm" aria-label="Projection controls, client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
</div>

| Value | Meaning |
|-------|---------|
| `ON` | Portal may project for interested observers (default for new portals). |
| `OFF` | Projection is disabled for that portal. |

Toggle this from the portal home menu.

## ProjectionRenderMode

<div class="wormholes-demo" data-demo="render-panoptic">
<p><strong>PanOptic: full volume</strong> Standard projection is frozen for the rear comparison. ClientView remains clipped to the aperture and does not expose the block volume.</p>
<div class="wormholes-demo-variant" data-client="standard">
<p>No client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-panoptic-standard-pov.webm" aria-label="Panoptic projection, no client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-panoptic-standard-observer.webm" aria-label="Panoptic projection, no client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
<div class="wormholes-demo-variant" data-client="clientview">
<p>Client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-panoptic-clientview-pov.webm" aria-label="Panoptic projection, client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-panoptic-clientview-observer.webm" aria-label="Panoptic projection, client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
</div>

<div class="wormholes-demo" data-demo="render-venticular">
<p><strong>Venticular: culled surfaces</strong> Standard projection is frozen for the rear comparison. ClientView remains clipped to the aperture and does not expose the block volume.</p>
<div class="wormholes-demo-variant" data-client="standard">
<p>No client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-venticular-standard-pov.webm" aria-label="Venticular projection, no client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-venticular-standard-observer.webm" aria-label="Venticular projection, no client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
<div class="wormholes-demo-variant" data-client="clientview">
<p>Client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-venticular-clientview-pov.webm" aria-label="Venticular projection, client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/render-venticular-clientview-observer.webm" aria-label="Venticular projection, client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
</div>

Default for new portals: **VENTICULAR**.

| Mode | Display | Buried cell culling | Observer occlusion | Notes |
|------|---------|---------------------|--------------------|-------|
| `VENTICULAR` | Venticular | Yes | Yes | Default. Removes buried solids and destination cells hidden from the observer. |
| `PANOPTIC` | PanOptic | No | No | Fuller capture of the destination volume. More cells and cost. |

Stored as `renderMode` on the portal JSON. Toggled from the portal settings
menu.

`occlusion-reveal-margin-degrees` sets how early Venticular reveals geometry around edges.

To inspect the difference, view a destination with hills or overlapping structures, then run `/wh admin freeze seconds=120`. Standard projection retains the blocks already shown to that viewer while the camera moves around to inspect their rear. PanOptic retains the fuller projected volume; Venticular omits geometry hidden from the original viewing position. Run `/wh admin freeze seconds=0` to resume updates. Freezing pauses server projection updates for all viewers; ClientView continues rendering from the moving local camera and clipping the view to the aperture, so it does not become a frozen volume of local blocks.

## Held cells

With `hold-invisible-claims = true` (default), a projected cell the observer can no longer see stays on the client instead of reverting. This covers cells that leave the projection cone behind a local wall and cells that become hidden behind nearer destination blocks. Held cells cost no packets. They revert to the real blocks when the portal closes, the local wall changes, the destination or RTP route changes, another portal's projection displaces the cells in front of them, or the observer crosses the portal plane.

`max-held-cells-per-portal` (default `65536`) caps held cells per portal and observer; the oldest revert first. `0` disables holding. Held cells apply on Bukkit and native loaders.

## Interest and view AABB

The view AABB is the portal area expanded by its activation range. A player must be inside it to receive a projection.

When `foveated-unrendering` is false, everyone inside the view AABB is interested. When true, the player must also meet these checks:

- stable portal-side facing with absolute normal dot ≥ `side-grace-dot`
  (default `0.12`)
- look direction toward the portal center with direction dot ≥
  `observer-interest-dot` (default `-0.2`)

`interest-grace-ticks` keeps an existing view open briefly after interest is lost.

## Budgets

Budgets from `[projection]`:

| Key | Default | Clamp | Role |
|-----|---------|-------|------|
| `max-projectors-per-tick` | `24` | 1–512 | Total block-update projector slots per tick across all observers. |
| `max-portals-per-observer-tick` | `4` | 1–64 | Cap on portals one observer may block-update in one frame. |
| `max-frame-micros` | `30000` | 0–1000000 | Soft rendering time budget per execution thread and manager tick, including observer-frame claim flushing. `0` disables the time limit. |
| `max-new-observer-scans-per-tick` | `64` | 1–4096 | Shared cap on player-owner reconciliation frames per tick across normal projection and surface skins. |
| `max-projected-cells` | `250000` | 0–50000000 | Candidate block positions scanned for one portal pass. `0` disables the ceiling. |

If a view exceeds `max-projected-cells`, Wormholes reduces side padding first and then depth. A view that still cannot fit remains empty. A nearer portal can temporarily hide a fully covered portal behind it.

A geometry scan that runs out of time resumes on a later tick. Under load, that view's block updates arrive less often. With `finish-in-slot = true` (default), a scan that completes while frame budget remains also filters occlusion and sends its blocks in the same tick.

### Gaze priority

Each observer's portals are ranked by where the player looks before they take block-update slots.

| Portal position | Refresh |
|-----------------|---------|
| Inside `gaze-fov-degrees` (default `110`), or entering it within `gaze-lookahead-ticks` (default `3`) at the current turn speed | Every block tick while the observer changes position, budget permitting. Larger on-screen portals go first |
| In view, observer standing where the portal was last scanned | Less often |
| Up to 35 degrees outside the view | Less often |
| Behind the camera | Less often, with refreshes bounded by `gaze-max-starve-ticks` and the available budget |

A portal that has gone `gaze-max-starve-ticks` (default `20`) without a refresh refreshes next, wherever the observer looks. Closing views take priority, and unfinished scans stay eligible wherever the observer looks. Destination resample intervals and custom network-view heartbeats count elapsed server ticks, including ticks when gaze priority does not select the portal; the next selected pass refreshes content once its interval has elapsed.

### Tick headroom governor

`tick-headroom-target-millis` (default `0`, off) sets how much server tick time, in milliseconds, projection work tries to leave free. While it is off, `max-frame-micros` alone limits projection work each tick. When it is set above `0` on Paper or Purpur, the per-tick projection budget shrinks while the previous tick left less free time than the target and grows back toward `max-frame-micros` while it left more. `tick-headroom-min-frame-micros` (default `5000`) is the smallest budget it may shrink to. The governor stays off on Folia, Fabric, Forge, and NeoForge, and when `max-frame-micros` is `0`. A chunk load triggered by a projection pass cannot be interrupted, so a single tick can still exceed the budget.

## Blackout background

| Setting | Default | Notes |
|---------|---------|-------|
| `blackoutBackground` | `false` | Per-portal. Seals transparent cells at the far boundary; side, top, and bottom blocks stay outside the visible portal opening. |
| `blackoutColor` | `BLACK` | One of 16 concrete colors: `WHITE`, `ORANGE`, `MAGENTA`, `LIGHT_BLUE`, `YELLOW`, `LIME`, `PINK`, `GRAY`, `LIGHT_GRAY`, `CYAN`, `PURPLE`, `BLUE`, `BROWN`, `GREEN`, `RED`, `BLACK`. |

Each color maps to the matching concrete block. Shell cells are ordinary projected blocks: they arrive with the block updates of the same pass, work for Bedrock viewers, and are resampled as soon as a cell stops being part of the boundary. Opaque destination blocks on the boundary are never replaced. In `full` atmosphere mode with `[atmosphere] fog-plate = true`, the shell uses the destination dimension's fog block instead of the concrete color.

Side, top, and bottom shell blocks use the padded outer edge of the projection. A block is omitted if any part of its projected footprint overlaps the opening from the current viewing position. Clearance follows portal size and viewing angle without a fixed two-block cutoff. Irregular portals conservatively protect the full opening bounds. Tight render limits, zero aperture padding, or steep viewing angles can leave local scenery visible around the sides; the far background remains sealed.

## Entity spoofing (`[render]`)

| Key | Default | Clamp | Role |
|-----|---------|-------|------|
| `entity-spoofing` | `true` | Boolean | Show destination-side entities in projections. |
| `entity-spoof-range` | `48.0` | 1–256 | Range for spoofed entities. |
| `entity-update-interval-ticks` | `1` | 1–20 | Entity refresh cadence. |
| `entity-candidate-cache-ticks` | `3` | 1–40 | Candidate cache lifetime. |
| `max-spoofed-entities` | `24` | 0–256 | Hard cap of spoofed entities per context. |
| `capture-zone-radius` | `8.0` | 1–64 | Capture zone radius used by render capture logic. Applies on reload. |

Venticular hides a projected entity only when it is fully blocked. PanOptic keeps the full-volume behavior.

Standard projection hides the viewing player in linked views and shows their reflection in mirrors. ClientView can also show the viewing player in recursive linked views when the virtual viewpoint is more than one block from their eyes; copies at the viewpoint stay hidden. Projected entity copies use reserved negative entity IDs, so a copy never shares an ID with a real entity, including the viewing player. The client mod keeps these copies out of pushing, collision, and targeting, so a projected copy cannot push a player who has the mod.

## Visual quality profiles

Top-level `quality` in `wormholes.toml`: `auto`, `performance`, `balanced`, or
`cinematic` (`VisualQualityProfile`). Defaults to `auto`. Profiles apply after
the raw config values on Bukkit, Fabric, Forge, and NeoForge. Saving another setting preserves the configured values; switching back to `auto` restores them.

| Profile | Effect |
|---------|--------|
| `AUTO` | No extra clamps. Raw config values remain. |
| `PERFORMANCE` | Forces `lighting-fidelity` and `entity-spoofing` off. `range` ≤ 32. `depth-blocks` ≤ 48. `max-projectors-per-tick` ≤ 12. `max-portals-per-observer-tick` ≤ 2. `max-new-observer-scans-per-tick` ≤ 32. |
| `BALANCED` | `lighting-refresh-interval-ticks` ≥ 6. `entity-update-interval-ticks` ≥ 2. `max-spoofed-entities` ≤ 16. `max-projectors-per-tick` ≤ 20. `max-new-observer-scans-per-tick` ≤ 64. |
| `CINEMATIC` | `range` ≥ 64. `depth-blocks` ≥ 96. `max-projectors-per-tick` ≥ 32. `max-new-observer-scans-per-tick` ≥ 128. `lighting-refresh-interval-ticks` ≤ 2. `lighting-max-sections-per-pass` ≥ 4. `entity-spoof-range` ≥ 64. `max-spoofed-entities` ≥ 48. |

## Global `[projection]` keys

| Key | Default | Notes |
|-----|---------|-------|
| `range` | `48.0` | Global projection / effective activation range when per-portal range is `0`. Clamped 1–256 on load. |
| `refresh-interval-ticks` | `1` | Block projection refresh interval. |
| `near-plane-padding` | `2.0` | Near-plane padding. |
| `aperture-padding-blocks` | `0.75` | How far the projected image extends past aperture edges. |
| `frustum-culling-ratio` | `0.2` | Frustum cull ratio. |
| `occlusion-reveal-margin-degrees` | `1.0` | Hot-reloadable Venticular guard angle. Higher values reveal blocks and entities earlier around occluder edges to absorb observer movement and packet latency, at the cost of retaining more geometry. Clamped 0–15; `0` uses exact silhouettes. |
| `depth-blocks` | `64` | Search distance used to find recursive portal candidates beyond the current view, not the primary portal's block depth. |
| `recursive-portal-depth` | `3` | Recursive portal depth (minimum clamp 3). |
| `stable-cell-resample-interval-ticks` | `4` | Ticks between resamples of already-projected cells after a destination block change near the area the view reads. |
| `client-view-distance-cap` | `true` | Cap scans to client view distance. |
| `foveated-unrendering` | `false` | Look/side interest filter (`observer-interest-dot` and `side-grace-dot`). |
| `observer-interest-dot` | `-0.2` | Look-at-portal threshold when foveated. |
| `side-grace-dot` | `0.12` | Minimum absolute side-of-portal normal dot when foveated. |
| `max-projectors-per-tick` | `24` | See budgets. |
| `max-portals-per-observer-tick` | `4` | See budgets. |
| `max-frame-micros` | `30000` | See budgets. |
| `max-new-observer-scans-per-tick` | `64` | See budgets. |
| `interest-grace-ticks` | `5` | Interest grace after losing live interest. |
| `initial-resend-passes` | `1` | Full startup projection sends after a view is created. |
| `max-projected-cells` | `250000` | See budgets. |
| `hold-invisible-claims` | `true` | See held cells. |
| `max-held-cells-per-portal` | `65536` | See held cells. Clamped 0–50000000. |
| `gaze-fov-degrees` | `110.0` | Horizontal field of view whose portals refresh first; the vertical extent follows a 16:9 screen. Clamped 30–170. See gaze priority. |
| `gaze-lookahead-ticks` | `3` | Head-turn prediction window. Clamped 0–20. |
| `gaze-max-starve-ticks` | `20` | Longest a portal goes without a refresh. Clamped 1–200. |
| `finish-in-slot` | `true` | Finish occlusion filtering and send blocks in the tick a scan completes when frame budget remains. |
| `shared-plate` | `true` | Build destination sampling, block-state transforms, and buried-cell culling once per portal and share them between observers. Off samples per observer. |
| `plate-max-bytes` | `33554432` | Memory shared view plates may hold; the oldest plate is evicted first. A plate predicted or measured larger than this limit is not cached and is retried after the portal's projection settings change, the portal is invalidated, the RTP route changes, or settings reload. Clamped 1048576–1073741824. |
| `plate-workers` | `2` | Worker threads that build shared view plates. Clamped 1–16. |
| `rtp-plates` | `true` | Build shared view plates for RTP portals, keyed by destination route. Requires `shared-plate`. Off samples RTP destinations per observer. |
| `plate-lateral-clamp-blocks` | `40` | Widest a shared plate extends past the aperture sideways, capped by the portal's own lateral pad. Cells outside the plate are sampled per observer. Clamped 0–64. |
| `plate-capture-chunks-per-tick` | `8` | Destination chunks copied per tick for plates built off the main thread. Clamped 1–256. |
| `plate-urgent-capture-chunks-per-tick` | `32` | Destination chunks copied per tick for plates a ClientView player is waiting on to show a portal for the first time. Uses its own budget, so it never slows the captures `plate-capture-chunks-per-tick` paces. Clamped 1–256. |
| `section-cache` | `true` | Section cache on Paper, Purpur, and native loaders. See primary, recursive, and remote views. |
| `section-cache-max-mb` | `64` | Section cache memory; the least recently read sections are evicted first. Clamped 1–4096. |
| `section-cache-chunks-per-tick` | `16` | Chunks the section cache may capture per tick. Sections over budget are read from the live world until a later tick captures them. Clamped 1–1024. |
| `section-cache-ttl-ticks` | `200` | Ticks before a cached section is captured again on its next read. Clamped 20–72000. |
| `tick-headroom-target-millis` | `0` | See tick headroom governor. `0` is off. Clamped 0–50. |
| `tick-headroom-min-frame-micros` | `5000` | Governor floor. Clamped 1000–`max-frame-micros`. |

## Global `[render]` keys

| Key | Default | Notes |
|-----|---------|-------|
| `lighting-fidelity` | `false` | Send destination lighting with standard projected blocks. Native ClientView always receives destination block and sky light. |
| `entity-spoofing` | `true` | See entity spoofing. |
| `lighting-refresh-interval-ticks` | `4` | Lighting refresh cadence. |
| `lighting-max-sections-per-pass` | `2` | Lighting sections per pass. |
| `adaptive-lighting` | `true` | Adaptive lighting behavior. |
| `entity-update-interval-ticks` | `1` | Entity update cadence. |
| `entity-spoof-range` | `48.0` | Entity spoof range. |
| `entity-candidate-cache-ticks` | `3` | Candidate cache ticks. |
| `max-spoofed-entities` | `24` | Entity cap. |
| `capture-zone-radius` | `8.0` | Capture zone radius. Applies on reload. |
| `rtp-rim-interval-ticks` | `5` | Ticks between RTP rim particle refreshes while the rim color is unchanged. Color and phase changes refresh at once. Clamped 1–100. |
| `entity-velocity-epsilon` | `0.005` | Smallest per-axis velocity change that sends a projected entity a new velocity packet. Stopping always sends. Clamped 0–1. |
| `ambient-particle-interval-ticks` | `1` | Ticks between `SPARKS` ambient bursts. Each burst is one particle packet carrying the sparks of every skipped tick, so average density is unchanged. Clamped 1–40. |

## Optional destination colors and lighting

<div class="wormholes-demo" data-demo="atmosphere">
<p><strong>Destination atmosphere</strong> Compare atmosphere modes with different destination colors, lighting, and weather.</p>
<div class="wormholes-demo-variant" data-client="standard">
<p>No client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/atmosphere-standard-pov.webm" aria-label="Destination atmosphere, no client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
<div class="wormholes-demo-variant" data-client="clientview">
<p>Client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/atmosphere-clientview-pov.webm" aria-label="Destination atmosphere, client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
</div>

Standard projection leaves the viewer's biome colors and lighting unchanged by default. `[atmosphere]` defaults to `mode-default = "off"`, `biome-tint = false`, and `sky-light = false`; `[render] lighting-fidelity` also defaults to `false`.

To enable destination biome colors, set `[atmosphere] biome-tint = true` and select `tint`, `tint_light`, or `full` atmosphere mode. To enable destination sky lighting through atmosphere mode, set `sky-light = true` and select `tint_light` or `full`. `[render] lighting-fidelity = true` enables projected lighting independently. Existing explicit settings remain in effect.

Choose the mode for one portal in **Settings → More settings → Fidelity → Atmosphere**. Shift-left-click restores the server's `mode-default`.

| Mode | Atmosphere channels |
|------|---------------------|
| `off` | No atmosphere colors, sky lighting, fog, or weather. Independently enabled projected lighting still applies. |
| `tint` | Destination biome colors when `biome-tint` is enabled. |
| `tint_light` | Biome colors plus destination sky lighting when `sky-light` is enabled. |
| `full` | Adds fog when `fog-plate` is enabled and destination weather when `weather` is enabled. |

Standard projection presents relayed weather within the projected view. With the client mod using `renderer = "block-packets"`, full atmosphere can also change the nearby viewer's sky and, for overworld destinations, its time; see [ClientView](/wormholes/05-projection-modes-settings#clientview). The Fidelity menu also controls relayed sounds and block-entity contents, described in [Fidelity menu](/wormholes/04-portal-types-menus-settings#fidelity-menu).

## Per-portal activation range

| Field | Default | Behavior |
|-------|---------|----------|
| `activationRange` | `0` | `0` means use global `Settings.PROJECTION_RANGE` (from `[projection].range`, default **48** after load). Positive values are clamped to **8–256** blocks. |

Effective range drives the view AABB. The portal menu shows “global (N)” when
unset, or the explicit block value when set. Menu steps: ±8, shift ±32.
Dropping below 8 clears back to global (`0`).

## Primary, recursive, and remote views

<div class="wormholes-demo" data-demo="nested-views">
<p><strong>Nested portal views</strong> Look through a second portal at the destination, then cross both portals.</p>
<div class="wormholes-demo-variant" data-client="standard">
<p>No client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/nested-views-standard-pov.webm" aria-label="Nested portal views, no client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/nested-views-standard-observer.webm" aria-label="Nested portal views, no client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
<div class="wormholes-demo-variant" data-client="clientview">
<p>Client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/nested-views-clientview-pov.webm" aria-label="Nested portal views, client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/nested-views-clientview-observer.webm" aria-label="Nested portal views, client mod, third person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
</div>

For standard projection, primary block and entity
depth comes from the portal's `networkViewDepth` setting (default 64), including
settings replicated from the linked gateway. [ClientView](/wormholes/05-projection-modes-settings#clientview)
streamed views use the player's Minecraft render distance, clamped to 2–32 chunks; entity
range and count remain limited by `[render]`.
The global `depth-blocks` value extends the search bound for recursive portal
candidates. `recursive-portal-depth` limits how many nested portal steps may be
sampled. Recursive sampling follows portals that are open and projecting. It
masks cycles and non-traversable hits, and it does not turn a closed or
unlinked portal into a view.

On Paper, Purpur, Fabric, Forge, and NeoForge, local tunnels read destination blocks
from a shared cache of 16×16×16 sections (`section-cache`). On Paper and Purpur, block
changes from players, pistons, explosions, fluids, and growth, and players toggling
doors, trapdoors, fence gates, levers, and buttons, refresh the affected section at
once. Changes that raise no block event, such as redstone power or edits by other
plugins, can appear later. On Fabric, Forge, and NeoForge, every block change the
server sends to players refreshes the affected section at once. Other changes appear
when a cached section is captured again on its first read after `section-cache-ttl-ticks`.
Unloaded destination chunks load asynchronously, and their cells show nothing until
the chunk arrives. With `section-cache = false`, local tunnels sample the destination
world directly. RTP portals share one view plate per destination route (`rtp-plates`).
Folia captures immutable chunk snapshots on the owning region. Active snapshots update entity
motion at a 250 ms cadence and refresh metadata, equipment, and map contents
every 500 ms. Block snapshots are reused until a tracked chunk change or a
60-second safety refresh. Motion captures do not postpone either content
refresh. Each block scan shares local chunk readiness and requests across all
cells in that chunk, then checks them again on the next scan.

Cross-server gateways use
the replicated remote block and entity stream. Cells not yet present in that
stream use the portal's configured `networkViewFallbackBlock` (air by default).
Remote subscriptions, heartbeat, grace, and compression are in
[10 - Cross-Server Networking](/wormholes/10-cross-server-networking).

## Surface and entity rendering

<div class="wormholes-demo" data-demo="live-views" data-observer-label="Destination view">
<p><strong>Live destination views</strong> A player at the destination lures a sheep with wheat while the other watches through the portal.</p>
<div class="wormholes-demo-variant" data-client="standard">
<p>No client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/live-views-standard-pov.webm" aria-label="Live destination views, no client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/live-views-standard-observer.webm" aria-label="Live destination views, no client mod, destination view demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
<div class="wormholes-demo-variant" data-client="clientview">
<p>Client mod</p>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/live-views-clientview-pov.webm" aria-label="Live destination views, client mod, first person demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
<video src="https://media.volmitsoftware.com/wormholes-assets/demos/live-views-clientview-observer.webm" aria-label="Live destination views, client mod, destination view demonstration" autoplay muted loop playsinline controls preload="metadata"></video>
</div>
</div>

A configured surface skin is rendered even when the portal itself is closed or
projection is off. Water and lava use client block claims. Other skins use
client-side display panes. Opaque skins suppress through-projection.
Transparent skins can remain in front of it.

Entity projection covers players, living entities, and supported non-living
entities, including dropped items and world-backed ItemDisplay, BlockDisplay, and TextDisplay entities. Native ClientView shows their contents, transforms, and billboard orientation even when the destination lies outside locally loaded chunks. Enhanced dropped-item visuals from Gloss use these display entities and retain their configured viewer visibility. Gloss measures their viewing range from the destination viewpoint of an active portal, including scaled and nested views; audience conditions and display budgets still apply. Projection carries position, pose, velocity, metadata, equipment, passengers,
leash relationships, animations, hurt state, item-frame contents, and map data
where the platform supports them. Range, refresh cadence, and the entity cap come from `[render]`. Partially exposed entities remain visible. Entities also remain visible during world entry and spawning. Local entities behind a standard projection are hidden only when their full bounds are covered by the aperture view; gaps and holes in irregular openings keep them visible. Each resident world keeps its own entities, and singleplayer entities continue to simulate normally while projections are active.

Player reflections and projected living entities show main-hand and off-hand swings and hurt animations on Minecraft 26.1.2, 26.2, and 26.3.

Standard projection also shows entities through nested local portal views. Their position and motion follow each linked frame, and visibility is restricted by the apertures along the view. Nested views share the primary view's entity cap and follow `recursive-portal-depth`.

## ClientView

ClientView gives players with the Wormholes client mod native portal views: the destination is drawn with the client's own block models, textures, and lighting, clipped to the portal's exact opening, including irregular apertures. Players without the mod keep the standard projection described above. Installation and client settings: [Client mod](/wormholes/01-installation-configuration#client-mod). Server keys: [`[client-view]`](/wormholes/01-installation-configuration#client-view). The F3 screen shows the connection, server, and portal state; see [F3 debug screen](#f3-debug-screen).

ClientView draws each portal view in one of two ways:

- **World views** draw the destination from a world the client has loaded, using the game's own world renderer, Sodium, and Iris Shaders exactly as for the main view. On Fabric, Forge, and NeoForge servers and in singleplayer, every frame portal and dimensional door the player may travel through is a world view while the server streams its destination for [travel](#travel-with-the-client-mod), so the view shows the same world the player arrives in, with its own lighting, fog, sky, entities, and block entities. Right after a crossing, the portal behind the player shows the world they left at once. Mirrors the client draws itself are world views of the current world on every server; see [Mirrors](#mirrors). World views nest inside one another up to each portal's recursion depth while `client-recursion` is on in the client file, and an entity standing in an opening is drawn on both sides of it.
- **Streamed views** are built from destination sections and entities the server sends for that view. Paper, Purpur, and Folia servers use them for every linked portal. On every server they show random teleport portals, cross-server gateways, portals the player may not travel through, destinations beyond the `remote-view-routes` limit, and every portal while `[client-view] seamless-travel = false` or while the game does not render with OpenGL. [Streamed views](#streamed-views) describes how they load and update.

Opaque blocks between the camera and an opening obscure its portal view or mirror reflection. A partially covered opening shows only its exposed area; a fully covered opening shows no destination view.

Portal views stay with the world containing their source opening. After travel, only openings in the arrival world appear there. The return view belongs to the exact portal crossed, including adjacent openings on the same plane. Native portal views rebuild when you rejoin a world or reload game resources.

Floor and ceiling portals visible through a linked portal or mirror show their own destinations. Each nested opening follows its destination viewpoint and the recursion limits of its enclosing portals. A nested destination without a resident world uses its available streamed view inside the parent opening.

World views meet the destination floor and surrounding frame at the portal plane. Walking around an opening switches the view and travel route to the approached face. This also applies close to the plane. Crossing the plane outside the opening does not transport the player. A ready seamless horizontal opening lets a player pass through intact source floor or ceiling blocks inside its selected cells. Surrounding blocks and closed cells remain solid, and destination obstacles still constrain movement.

Sky horizon shading follows the viewpoint inside the destination, including its height and whether that viewpoint is underwater. Streamed views use destination sky, fog, weather, and lighting on Minecraft 26.1.2, 26.2, and 26.3 Bukkit servers.

The fixed vanilla portal terrain and composition shaders prepare during game resource loading. Reflections and both RGSS filtering states use prepared variants. Moving, crossing, revisiting, and scene resets retain these programs. A successful resource reload replaces them. Content-dependent reflected shaders can still compile on first use.

With an Iris shader pack enabled, world views use the destination dimension's sky, lighting, and postprocessing. Streamed views select the destination's shader programs, including views nested inside a different dimension. Shader-pack dimension mappings also apply to streamed destinations. A streamed view draws with shaders once its first destination sections arrive; until then the opening shows the surrounding scene. Cameras drawn in the same frame keep separate shader pipelines and temporal histories for TAA and motion blur. This includes multiple mirrors or portals in the same dimension. Returning from a nested view restores the enclosing camera's shader state, and returning to the main view restores its own state and history.

Dimension warmup prepares the main shader pipelines while the world loads, including the Wormholes pocket dimension, and links two spare sets of the current dimension's shader programs. This adds roughly 1.5 to 3 seconds to the loading screen, depending on the Minecraft version and shader pack. Preparing another dimension preserves the active camera’s lighting and shader state. A world view into another dimension draws with that dimension's main pipeline while the camera is elsewhere, so the first view through a newly lit Nether portal or a pocket door, the opposite side of a portal, and the crossing and return cameras of a cross-dimension portal prepare no additional pipeline. One view per dimension uses that pipeline in a frame. A view that takes it over from another view starts from that view's history, a portal or door that switches to the side the player faces keeps the previous side's pipeline and history, and crossing into the dimension continues the history in the main view.

Views into the camera's own dimension, mirrors, nested cameras, and additional simultaneous views into one dimension use their own pipelines and require additional graphics memory. A new camera pipeline takes its programs from a spare set, so creating it costs a fraction of a frame, and the client then relinks replacement programs one per frame in the background. For roughly one to two seconds per set, some frames can take a few tens of milliseconds longer. The spare sets include the Sodium terrain programs on every supported Minecraft version, so the first frame of a new view takes a few tens of milliseconds.

The client creates at most one camera pipeline per frame: visible views first, then nested views by depth, then travel cameras. A view whose pipeline is not ready shows the opening with the surrounding scene for that frame and draws once the pipeline exists, usually on the next frame. When several new cameras appear at once, such as nested views three deep, and the spare sets run out, later views can take one to two seconds to appear while programs relink, without pausing the frame. Shader reload and pack changes rebuild the spare sets the same way, and a released camera pipeline relinks its programs when it is needed again. The spare sets belong to the dimension the world loaded in; after crossing into another dimension, the first same-dimension view there links its programs one per frame before it appears, and that dimension then keeps one spare set.

Identical compiled shader stages can serve separate camera pipelines. Each camera still links separate programs and owns separate render targets and history.

A same-dimension portal or door whose destination lies in a separately loaded area prepares one return camera, after its own view, while the player is within 16 blocks in front of it. The outbound crossing continues the view's own history, and the reverse crossing and the return view share one history. If a crossing starts before the return camera is ready, the view behind the player shows the surrounding scene until it is. Cross-dimension portals need no travel cameras. Nearby native cameras can prepare one per frame before they become visible. Prepared travel cameras remain available while a nearby return route is usable. Matching native cameras retain their histories during outbound and return travel, including nested views while the return route arrives. ClientView retains its session while pipelines are created.

Camera movement and brief revisits reuse these pipelines. Native mirrors retain their own shader and distant-terrain histories as nested views arrive or projections reopen. Closing a view retains its pipeline until 60 seconds without use or earlier capacity eviction for a new visible camera. Preparation for possible travel uses available cache space without evicting cached views. Leaving the world or reloading shaders releases all cached view pipelines. Overlapping portals respect the nearer aperture and opaque scenery in front of it. Geometry in front of the destination aperture is clipped from every view.

A streamed view uses the enclosing dimension's shader programs, block ids, and terrain lighting, without a shadow pass of its own. Each streamed camera keeps a separate pipeline, render targets, and temporal history. A streamed view inside a native portal restores the parent camera's shader state after drawing. Native and streamed cameras share the 12-view cache budget.

With Distant Horizons installed on Fabric or NeoForge for Minecraft 26.1.2, 26.2, or 26.3, world views render distant terrain from the destination world's camera. Distant source terrain preserves the composed portal opening. This applies across dimensions and through nested portals and mirrors. A camera that crosses before the player also renders distant terrain from the destination world. Each camera prepares its distant terrain from the data available to Distant Horizons. First views can take time to populate, and brief revisits reuse the prepared terrain.

Distant Horizons native antialiasing uses separate histories on Minecraft 26.1.2, 26.2, and 26.3. The main view and each portal, mirror, and nested camera keep their own history. Camera motion and brief revisits retain these histories. Nested views restore their enclosing camera's state and render targets. Returning to the main view restores its camera, world, and history.

Unused histories expire after 60 seconds or earlier capacity eviction. Leaving the world, closing a destination world, or reloading shaders releases the affected histories.

Terrain on the near side of the destination aperture is clipped with shaders on or off. Iris shader packs must explicitly support Distant Horizons. Streamed views do not render destination LODs.

`/wormholes clientview` lists sessions and switches ClientView at runtime; see [ClientView commands](/wormholes/09-commands-permissions#clientview-commands).

### F3 debug screen

The client mod adds a Wormholes block to the F3 screen on every server. Without a Wormholes server, the block is the single line `Wormholes: Disconnected`.

| Line | Shows |
|------|-------|
| `Wormholes: <status> \| <version> <platform>` | `Connected` while ClientView is active, `Mismatch` for an incompatible ClientView protocol or Minecraft version, and `Disconnected` otherwise, followed by the server's Wormholes version and platform, for example `3.1.0 fabric 26.1.2` or `3.1.0 Paper 26.1.2`. `server unknown` means the server did not report its version. |
| `Protocols: view v<n>, travel <on\|off>, menus v<n> <native\|chest>` | The negotiated ClientView protocol, whether [travel with the client mod](#travel-with-the-client-mod) is available, and the native menu protocol with whether the server opens its menus as native screens or chest menus. `view off` and `menus off` mean the feature was not negotiated. Paper, Purpur, and Folia servers show `travel off`. |
| `Portals: armed <n>, drawn <n>, streams <n>` | Nearby portals and doors ready for travel, portal views drawn in the last frame, and streamed views. |
| `Travel: <state>, residents <n>` | `idle`, `armed` while a portal is ready for travel, `awaiting server` while the server confirms a crossing, or `crossing`, followed by the number of destination worlds the client keeps loaded. |
| `Mismatch: ...` | Appears in yellow, one line per difference, when the client and server Wormholes versions, ClientView protocols, or menu protocols differ, for example `Mismatch: version client 3.1.0, server 3.0.4`. `Mismatch: Minecraft data version` means the client and server run different Minecraft versions. |

With `show-debug-overlay = true` in the client file, detail lines follow, with long values continued on indented lines. `ClientView:` shows the session state, plate memory, and queued outbound messages. `Stream:` shows received frames and bytes, sweep and apply times, unknown block states, projected entities, and effect emitters. `Render:` shows streamed mesh and GPU memory figures. The last entry is `stencil=<state> views=<count> skipped=<count> backends=<terrain>/<shaders> residentMiB=<n>`. The stencil state is `on` while world views draw, `deferred` while they draw through an Iris shader pack, and `off` otherwise; `views` is the number of world views drawn in that frame. The terrain backend is `vanilla` or `sodium`, and the shader backend is `vanilla` without Iris, `iris` with a shader pack, or `iris-off` with Iris installed and no pack, for example `backends=sodium/iris`. `residentMiB` is the memory held by loaded destination worlds.

### Shaped apertures

A portal with an [aperture shape](/wormholes/04-portal-types-menus-settings#aperture-shape) is drawn clipped to the shape itself, with a smooth edge. The view includes edge slivers narrower than half a cell, including on shapes stretched to wide or tall frames. These slivers show the destination but do not admit crossing.

`portal-shape-subdivisions` in the client file (default `8`, 1–16) sets how finely the edge is subdivided per block; very large shaped portals use fewer subdivisions so the mesh stays within its budget, and the client log notes the reduction.

`portal-edge-feather` (default `0`, up to `2`) tints a band of that width inside the edge of a streamed view with the destination's fog colour; world views keep a sharp edge.

Standard projection and players without the mod see the opening stepped to whole cells, where a cell is open when at least half of it lies inside the shape. Crossing is judged against the exact shape on every platform.

With a [Traveller scale](/wormholes/04-portal-types-menus-settings#transit-menu) rule of `motion` or `ratio`, the client mod draws the destination at the inverse size ratio. A 3×3 entrance into a 9×9 exit shows terrain and character models at one third of their size. The reverse direction shows them at three times their size. The view scales around the portal center, and the source opening clips it to its outline. Walking bob follows the same camera transform for the opening and destination contents, including while approaching a larger or smaller exit. Nested views use the same scale for their camera and destination environment. Standard projection keeps a 1:1 window onto the destination.

Players and other living entities that span a scaled or quarter-turn opening appear on both sides of the plane. Their models and equipment retain their size and gravity orientation. The model portion drawn across a scaled opening or a change of floor plane omits its terrain shadow.

### Travel with the client mod

On Fabric, Forge, and NeoForge servers and in singleplayer, a player with the client mod crosses frame portals and open-state dimensional doors without a teleport, respawn, or loading screen. Door routes involving a `CLOSED` contact pad use the ordinary transition.

While the player is near an open portal, the server keeps a route to its destination armed and streams the destination's terrain and entities to the client, and the client keeps that destination loaded beside the current world within `resident-level-memory-mb` and shows it as a [world view](#clientview). The streamed area around the destination portal follows the player's render distance, limited by the server's view distance and 16 chunks, while the player is within 6 blocks of the source portal. Farther away it shrinks in proportion to the distance: half at 12 blocks, and a quarter from 24 blocks on. Same-world and cross-dimension destinations both cross this way.

The client predicts the crossing as the player passes through the opening. Through a floor or ceiling opening, the crossing happens when the player's eye passes the portal plane, or as soon as the player comes to rest inside an open floor or ceiling opening against the block behind it; see [Wand box construction](/wormholes/03-building-portals#wand-box-construction) for portals set in solid floors and ceilings and for clients with Lithium. Movement, view direction, and momentum continue through the linked frames, and the view back through the portal is already present on arrival. The full look carries through, yaw, pitch, and body and head facing, including through floor and ceiling exits, following the portal's [Orientation](/wormholes/04-portal-types-menus-settings#transit-menu) rule. A pair whose frames are twisted relative to each other leaves a camera tilt that eases back to level over `camera-roll-ease-seconds` in the [client file](/wormholes/01-installation-configuration#client-mod). Routes stay armed across crossings, so immediate return crossings and repeated loops, such as falling between a floor portal and a ceiling portal, cross the same way. When the server detects a crossing before the client reports it, the server swaps the client into the destination without a respawn or position correction and ignores the movement the client sent from the source world before the swap reached it, so the player arrives where the server placed them.

The server checks each crossing against the portal: the player must pass through the opening from the front, or rest inside an open floor or ceiling opening against the block behind it, close to their position on the server. Travel direction, access, costs, rules, and the destination chosen by Nexus routing or the traversal API apply as for any other crossing; a rejected crossing returns the player to the source side. If the arrival area has not reached the client when the player enters the opening, the player stays on the near side, without being pulled back, until it arrives. A seamless crossing through a frame portal starts no teleport cooldown and leaves the arrival portal open for an immediate return. A dimensional door crossing, seamless or not, starts a one-second wait before the player can cross another door. Players riding or carrying a passenger, random teleport portals, and gateways to other servers use the ordinary transition. `[client-view] seamless-travel = false` turns seamless crossing off: players cross with the ordinary teleport and see streamed views. `remote-view-routes` limits how many destinations in other worlds or beyond the player's view distance stream ahead for each player; same-world destinations already within the player's view distance do not count against it. `remote-view-chunks-per-tick` and `remote-view-bytes-per-tick` limit how fast destinations stream. See [`[client-view]`](/wormholes/01-installation-configuration#client-view).

Every world the client keeps loaded has its own world renderer, light map, fog, sky, and retained terrain, so a crossing switches the client into that destination and the world left behind stays available for return travel. Portal views retain each world's directional lighting across nested views and return crossings. With Minecraft's vanilla renderer, portal views prepare available nearby terrain before drawing. Terrain still depends on destination chunks reaching the client. Inventory lighting stays independent of these views.

With Sodium, each loaded world keeps its own renderer. Nearby armed destinations prepare terrain before travel, including the surrounding arrival area beyond the portal opening. Crossing reuses completed terrain; unfinished sections complete before the first destination frame, without fading in, including behind a player who walks through backwards. New destination chunks or terrain changes can still require preparation.

With Iris Shaders, each dimension keeps the main view's shader pipeline. A shader pack that cannot compile an optional destination dimension leaves the current dimension’s shaders active. A portal view into another dimension uses that dimension's pipeline and history, so crossing continues the view's history; other portal views keep separate temporal histories.

View bobbing fades between 2.5 and 0.75 blocks from the plane of an armed opening or the arrival portal and stops closer than that. It stays off during immediate return crossings and returns within a moment of walking away. Scaled and rotated openings use the same world-space distances.

A camera that passes through the opening before the player does shows the destination side. In third person, a camera that ends up behind the portal the player just walked out of, or one the player is about to enter, shows the world on the other side, with the player visible through the far portal. The portal the player came out of keeps showing the world they left while they stay within 16 blocks of it; a portal that only receives travelers, such as an End arrival area with `[main] two-way-end-portals = false` or the destination of a one-way link, shows no view of the departed world. Sounds keep playing through the crossing.

On these servers, players with the client mod also see other entities cross. When a mob, dropped item, armor stand, or other entity crosses a frame portal within the same world, it passes through the opening with its motion intact for every player with the client mod who sees it, directly or through a portal view. Entities that cross into another dimension or through a dimensional door use the ordinary transition.

A traveling group that contains no player, such as a mob, a dropped item, or a minecart with its passengers, starts no teleport cooldown after a frame-portal crossing while `[transit] object-transit-continuous = true` (the default), in any dimension; it still cannot re-enter the portal it arrived at until it has left that portal's area. A group that contains a player, and a player whose crossing was not seamless, waits `[main] teleport-cooldown-millis` (default `1000`) before crossing another portal and cannot re-enter the arrival portal until leaving it. On Paper, Purpur, and Folia, `object-transit-continuous` exempts only projectiles and dropped items from the cooldown.

With `[main] replace-nether-and-end-portals = true`, lighting a Nether portal converts it into a managed Wormholes portal pair, as described in [Vanilla nether and end portals](/wormholes/03-building-portals#vanilla-nether-and-end-portals), and crossings through it are seamless once the conversion finishes. Completing an End portal converts it the same way, and entering the converted portal sends the player on contact with the portal cells. With `[main] two-way-end-portals = true` (the default), the End arrival portal shows the Overworld, and rising up through it from below crosses back seamlessly onto the Overworld End portal’s frame. Conversion requires the player who lit the portal to hold `wormholes.portals.portal`, be within their portal ownership limit, and be allowed to place blocks at the portal and its counterpart. Using an item on the portal's obsidian frame retries the conversion for that player. Until the conversion finishes, or when it is refused, the portal keeps the vanilla Nether transition.

Successful seamless crossings are logged at DEBUG level on both the server and client, so they do not appear in the default console output. The server continues to log ordinary teleports and held, rejected, or abandoned crossings at INFO level. `<from>` and `<to>` are dimension IDs.

| Line | Path |
|------|------|
| `Crossing seamless <player> <from> -> <to>` | Seamless crossing; DEBUG level |
| `Crossing held <player>: the arrival column has not reached the client yet` | The player entered the opening before the arrival area reached the client and stays on the near side until it does |
| `Crossing teleport <player> <from> -> <to>: <reason>` | Ordinary teleport, for the reason shown |
| `Crossing rejected <player>: <reason>` | The server refused a crossing the client predicted and returned the player to the source side; the reason names the failed check |
| `Crossing abandoned <player>: the server crossing could not land` | A crossing the server detected for a seamless player did not complete |

| Teleport reason | Meaning |
|-----------------|---------|
| `no ClientView session` | The player has no client mod, or ClientView is off for them |
| `seamless travel not negotiated` | `seamless-travel = false`, or the player's client uses `renderer = "block-packets"` or does not support seamless travel |
| `no seamless route armed for this portal` | The player had no armed route to this portal's destination |
| `not predicted` | The client did not predict the crossing, and no other reason applies |

At DEBUG level, the client log records `Crossing seamless <from> -> <to>` for each seamless crossing, followed by `by the server` when the server detected it first and `(resident N)` when the dimension changed. At INFO level, `Crossing declined` marks a crossing the client left to the server because its arrival was not yet loaded, and `Crossing rolled back` marks a predicted crossing the server refused or replaced with another.

On Paper, Purpur, and Folia, every player crosses with the ordinary teleport, with or without the client mod; the mod changes only how portal views are drawn. Managed Nether portal openings suppress the vanilla purple overlay and distortion for players with the client mod on every server; ordinary Nether portals keep their effects.

### Singleplayer

Singleplayer worlds use ClientView by default and read `[client-view]` from `config/wormholes/wormholes.toml` in the game folder. Portal views and crossings follow the same rules as on a Fabric, Forge, or NeoForge server: portals and doors the player can travel through are world views and cross seamlessly, and streamed views receive progressive sections from the integrated server, as modded LAN guests do from the host.

### Mirrors

A mirror the client draws itself, with `client-mirror` on in both the client file and the server's `[client-view]` settings, is a world view of the current world. It reflects the blocks, lighting, block entities, and entities exactly as the client shows them, and the player unless `self-reflection = false`, with the same render distance and shaders as the main view, and changes with every local update.

Blackout has no effect on mirrors. Reflections do not intercept local clicks or block breaking and do not physically collide with players or other entities. Mirrors leave water and other terrain outside the opening unchanged while chunks load or update. Mirrors, linked portals, and active dimensional doors visible in a mirror show their own destinations up to each portal's recursion depth while `client-recursion` is on in the client file.

Otherwise mirrors are streamed views built from the current client world. Unavailable contents arrive from the server; matching native peers avoid resending contents supplied locally. Local block, lighting, and block-entity updates refresh the reflection, and placed and removed blocks take priority over neighboring section refreshes, including during busy frames. Directional block models, including mushroom cap and stem faces, follow the mirror rotation; sloped water surfaces retain their reflected shading with shaders enabled. Entities and the player's own reflection follow the mirror's full rotation, and the player sees their own reflection unless `self-reflection = false`.

With `client-recursion` enabled at both ends, mirrors, linked portals, and active dimensional doors visible inside a streamed view show their own destinations across worlds, including repeated reflections. Each nested aperture retains its own viewpoint and recursion depth. A streamed mirror chain stops after four reflections, including the first mirror. Linked portals follow each portal's recursion depth up to three nested steps. Each primary view has at most 16 nested views.

### Coating

Every portal and mirror has a coating: a color laid over the view through the opening, which tints a portal like a window or dims a mirror's reflection. Edit it from the **Coating** control in the portal's [Settings menu](/wormholes/04-portal-types-menus-settings#settings-menu). A mirror's coating menu shows Reflectance, Sheen, and Color; every other portal shows Opacity, Sheen, and Color.

| Value | Default | Effect |
|-------|---------|--------|
| Opacity | `0`% | Portals other than mirrors. 0–100. How strongly the color covers the view. `0` leaves the view clear, and `100` shows only the color. |
| Reflectance | `100`% | Mirrors. 0–100. Share of the reflection the surface shows; the rest is the color. `100` is a full mirror. |
| Sheen | `0`% | 0–100. Changes the coating at shallow viewing angles. On a mirror, the reflection returns toward full strength. On other portals, the color thickens toward solid. `0` looks the same from every angle. |
| Color | `#000000` | Color laid over the view. |

The defaults leave the view unchanged. The coating draws for players with the client mod on Minecraft 26.1.2 to 26.4.1, including while a shader pack is active. Players without the mod, clients using `renderer = "block-packets"`, and the client mod for Minecraft 1.20.1 see the plain portal.

### Styles

A style changes how the view through a portal or mirror is drawn. Edit it from the **Style** control in the portal's [Settings menu](/wormholes/04-portal-types-menus-settings#settings-menu). The view can be shown as a grid of cells, refreshed less often than every frame, frozen with Hold, or blended over time with Trail. Between refreshes the last picture stays fixed to the portal surface and keeps its place as the player moves. Lower refresh rates also reduce rendering work for that portal.

| Value | Default | Effect |
|-------|---------|--------|
| Grid columns, Grid rows | Off (`0`) | 0–512 each. Shows the view as a grid with this many cells across and down. The grid applies only when both are set. |
| Filter | Nearest | Nearest draws each cell as one solid color. Smooth blends between neighboring cells. Filter changes nothing on its own. |
| Frame ratio | `100`% | 1–100. Share of rendered frames that refresh the view. |
| Hz cap | Off (`0`) | 1–240. Most refreshes per second. With a Frame ratio below `100`%, the view refreshes only when both allow it. |
| Hold | Off | Freezes the view on its current picture until Hold is turned off. |
| Trail | Off (`0`) | 0–30 seconds. Each refresh blends over the previous picture instead of replacing it. The value is the time a new picture takes to cover half of the old one. |

The default style leaves the view unchanged. Styles draw for players with the client mod on Minecraft 26.1.2 to 26.4.1. A styled portal shows its normal live view while a shader pack is active, while the player is within two blocks of it or crossing it, and while the portal animates by moving, turning, or changing size. Players without the mod, clients using `renderer = "block-packets"`, and the client mod for Minecraft 1.20.1 see the plain portal.

### Streamed views

For a streamed view:

- The view follows the camera every frame. Its target depth follows the player's Minecraft render distance, clamped to 2–32 chunks, independently of the portal's standard projection depth and lateral plate limit.
- Visible destination sections arrive progressively across the full requested distance. Nearby sections arrive first, including a neighborhood around the aperture. Changing the viewing angle or side retains unchanged destination sections while newly visible sections load. During the same connection, retained destination contents can also be reused when revisiting a dimension. Both server and client must support cached-content reuse to avoid downloading retained sections again. Cached contents may appear immediately while the server validates them; changed contents replace them. When a view reaches its section limit, incoming server sections can displace temporary previews while confirmed destination sections remain available. Changes to nearby downloaded sections take priority while new and more distant sections continue loading. The client retains them within `max-plate-memory-mb`, shared across attended portals. Sections that have not arrived remain unavailable; validated unchanged section contents are not downloaded again while retained. Overlapping views reuse unchanged destination snapshots; block, lighting, biome, and block-entity changes refresh the affected contents, including changes received while another dimension is active.
- The renderer clips models at the aperture without replacing blocks in the local world. Blocks intersecting the portal plane retain the visible part of their model. Frame rotations turn destination models, fluids, entities, and block entities in three dimensions, including sideways slabs and stairs. Standard projection budgets, held cells, `max-projected-cells`, and Venticular buried-block omission do not limit the dedicated destination mesh.
- Destination entities arrive through `entity-frames`, with range and cap from `[render]`. Dropped items interpolate their destination motion, and living entities retain independent body and head rotation. Living copies advance their animations once per client tick, including when destination chunks are not locally loaded. Main-hand and off-hand swings and hurt animations follow destination events; mirror reflections follow the player’s eating, blocking, charging, hurt, and death poses and return to idle after a swing. Recursive linked views include the viewing player when their virtual viewpoint is more than one block from the player's eyes, allowing repeated player images in a hallway of portals. Copies at the viewpoint remain hidden. Other players retain their destination appearance and motion. Projected copies are visual and do not collide with or push local players, including player copies from multiple open views. Entity visibility follows each portal’s viewpoint. Partially visible models, extended display bounds, leashes, names, scores, and glowing outlines remain supported; the configured projection range is unchanged. Native portal sections include destination block light, sky light, and biome colors, including custom-biome water, grass, and foliage colors when the destination biome is absent from the client registry. Projected entities read block and sky light from their destination sections on Fabric, Forge, and NeoForge, including with Iris installed. These use the destination even when standard projection lighting options are disabled; local world lighting remains unchanged.
- The portal view uses the destination dimension's sky, time, weather, fog, clouds, and lighting, sampled from the saved destination biome at the mapped camera position. Rotated portals and mirrors transform the clouds with the destination view. This does not require replacing the viewer's local sky. Portal animations, particles, RTP rims, and relayed destination sounds play on the client. Visual effects suspend while the game is paused or unfocused and resume without replaying accumulated bursts. Portal effect displays and wand previews are temporary and are not saved with the world. Native world and streamed mesh views keep the active world's time and weather authoritative, including during portal crossings. With `renderer = "block-packets"`, `full` atmosphere mode and `[atmosphere] weather = true`, `atmosphere-dominance-blocks` controls nearby local-sky takeover; set it to `0` to keep the local sky.

Direct and nested streamed views remain open while destination sections wait for the server's capture budget. Sections arrive as capacity becomes available. Time spent waiting for that budget does not count toward the capture timeout. If cached section contents are unavailable, the server sends those contents again while the view remains open.

Native mode retains native rendering when a destination capture, memory allocation, or render attempt fails. Other views remain active. Invalid destination content is retried after that content changes; temporary render failures can retry without switching to projected world blocks. Increasing render distance increases the requested view. The memory budget bounds retained data and does not silently shorten the native view distance. Select `renderer = "block-packets"` explicitly to use standard projection with the mod installed.

## Arrival warmer vs chunk pre-send

These are separate systems:

Destination chunks remain held while a view needs them and release after the idle period when unused.

| System | Config keys (`[main]`) | Default | Behavior |
|--------|------------------------|---------|----------|
| **Arrival warmer** | `arrival-prewarm-on-interest`, `arrival-warm-radius-chunks`, `arrival-warm-max-radius-chunks`, `arrival-warm-hold-millis`, `arrival-warm-throttle-millis` | prewarm **true**. Radius **4**. Max radius **10**. Hold **5000** ms. Throttle **1000** ms | When an observer is live-interested in a linked local destination, holds destination chunks via chunk leases so arrival geometry is warmer. Also used for imminent warm with view-distance-aware radius. |
| **Chunk pre-send** | `chunk-pre-send-enabled`, `chunk-pre-send-radius-chunks`, `chunk-pre-send-max-chunks`, `chunk-pre-send-budget-micros` | **enabled true**. Radius **3**. Per-tick max **32** on Bukkit. Budget **2000** µs | Prepares loaded destination chunks for local, RTP, and dimensional-door travel. Bukkit servers keep the source view until travel succeeds, then prioritize the destination center and continue outward across ticks, including travel between worlds. Cancellation discards the preparation. Modded servers use a same-world pre-teleport burst. Cross-server travel and seamless modded-server crossings use their separate transfer paths. |

On Bukkit servers, a matching Wormholes client can prepare destination terrain before the ordinary teleport while `chunk-pre-send-enabled` is true. This works with either client renderer while ClientView is enabled. Server chunk preparation remains active with ClientView off. For linked frame portals, preparation starts as the player approaches while `arrival-prewarm-on-interest` is true. When portals are close together, client terrain preparation prefers the nearest linked frame portal. Crossing a frame portal proceeds without waiting for the client to finish preparation. Changed or incomplete preparations use ordinary chunk delivery. Dimensional-door and RTP transitions can wait up to 10 server ticks for preparation after their destination is selected.

The client uses completed terrain only for the matching destination and closes the terrain loading screen when that arrival is ready. Same-world travel retains loaded chunks that overlap the destination view, including on return trips between nearby portals. With Sodium, overlapping terrain remains available to render beyond the prepared landing area. Prepared terrain shares `resident-level-memory-mb` with resident worlds. Server anti-xray, packet-transforming integrations, an incompatible Minecraft protocol, or differing shader terrain settings can disable preparation. Ordinary chunk delivery remains available. With an active Iris shader pack, prepared terrain requires the current dimension's shaders to finish loading and a destination in that same Iris dimension. A different shader dimension uses ordinary chunk delivery.

Related transition mask: `arrival-transition-mask` default **true**,
`arrival-transition-mask-ticks` default **25**. Chunk send rate tuner
(`chunk-send-rate-tuner`, targets) is a separate startup raise of Paper chunk
send/load rates. It is not projection rendering.
`chunk-send-rate-target` / `chunk-load-rate-target` of `<=0` or `>10000` is
unlimited.

## Operator controls

| Command | Permission | Effect |
|---------|------------|--------|
| `/wh admin freeze [seconds=30]` | `wormholes.admin.projection` | Pause server projection updates for all viewers for 5–300 s (default 30), retaining standard projection blocks. `seconds=0` resumes. ClientView camera rendering continues. |
| `/wh admin flush` | `wormholes.admin.projection` | Revert every observer’s projected blocks to ground truth and rebuild. |

Pre-send also skips when the packet bridge is unsupported, the player is offline, the destination region is not owned, or the destination centre chunk is not loaded.
