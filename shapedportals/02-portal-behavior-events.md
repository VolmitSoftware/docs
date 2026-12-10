---
title: "Shaped Portals: Portal behavior and troubleshooting"
description: "How portals are created, saved, repaired, and protected"
published: true
date: 2026-11-26T00:00:00.000Z
tags: "shapedportals, portals, events, persistence"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

<nav class="doc-breadcrumb" aria-label="Breadcrumb"><a href="/shapedportals">Shaped Portals</a><span aria-hidden="true">/</span><span aria-current="page">Portal behavior and troubleshooting</span></nav>

Shaped Portals saves and repairs managed portal surfaces. Minecraft handles travel and destinations unless Wormholes accepts a Nether shape.

- [Portal changes](#repair-based-integrity)
- [Saved data](#persistent-ownership)
- [Protection plugins](#ignition-and-protection-plugins)
- [Troubleshooting](#troubleshooting)
{.grid-list}

## Wormholes integration

With Wormholes installed and `replace-nether-and-end-portals` enabled, Shaped Portals submits the exact Nether interior positions and axis to Wormholes. Accepted shapes use Wormholes projections and bidirectional Nether links. Shaped Portals does not place, save, or repair native portal blocks for those shapes. Use Wormholes to list and manage them.

Wormholes then applies its own creation permissions and placement policy, and a denial there stops creation. Without the integration, the standalone rules below apply.

## Repair-based integrity

| What changes | What the plugin does |
|---|---|
| A portal block disappears | Refills it if the frame is intact and the missing cell is still replaceable |
| The frame is opened or broken | Removes the managed portal surface and its record |
| A nonreplaceable block occupies the interior | Deactivates the portal rather than removing that block |
| An intact boundary changes material | Refreshes the recorded material at that position |
| A material is removed from the creation whitelist | Keeps existing portals; adds a note to their portal-list entries |
| A portal's chunks are unloaded | Waits for them to load; integrity checks do not load chunks |
| Blocks change through an API or WorldEdit | A periodic check catches changes not covered by normal events |
{.dense}

Integrity must be enabled for repair and cleanup, and it only ever touches portal blocks belonging to the affected record. A managed End frame stays valid only while every recorded End Portal Frame is present and eyed.

Block changes, physics, pistons, explosions, entities, fire, fluids, buckets, and chunk loads all trigger a check of nearby portals, and a periodic sweep catches anything else. See [Integrity settings](/shapedportals/01-installation-configuration#integrity) for timing and limits.

## Persistent ownership

The registry at `plugins/ShapedPortals/portals.json` stores each portal's UUID, world, axis, anchor, interior and frame coordinates, frame-material snapshot, creation time, and creator. Axis `Y` identifies horizontal End portals.

> Back up `portals.json` alongside your worlds, and do not edit it while the server is running. An invalid or unsupported store stops the plugin from enabling and is preserved for recovery rather than overwritten. Individual records that cannot be read, such as one with a frame material the server no longer has, and records that duplicate or overlap an earlier record, are skipped with a console error. The original file is copied to `portals.json.skipped-<time>.bak` first, and the next save leaves the skipped records out of `portals.json`.
{.is-warning}

## Portal listing and navigation

Use [the portal commands](/shapedportals/00-overview#find-and-visit-a-portal) to find or visit a managed portal.

Portal entries show the type, world, location, axis, size, creator, and creation time. Nether landing checks look beside the surface. End landing checks stand above the frame so the command does not send the player straight through the portal.

Teleportation fails if the portal or world is unavailable, no safe landing exists, or another plugin cancels it. An [unsafe landing override](/shapedportals/00-overview#find-and-visit-a-portal) requires separate permission and confirmation.

## Ignition and protection plugins

Cancelled ignition events are ignored, and a Nether attempt stops if the ignition fire is gone by the time the frame is checked, as happens when a protection plugin cancels the fire placement. For a player, each proposed interior block is then checked through `BlockCanBuildEvent` and a `BlockPlaceEvent` for that block before Wormholes is offered the shape, so a claim covers every portal block even when the fire and the player are outside it. For standalone creation, before a shaped Nether surface is placed, the plugin fires a cancellable `PortalCreateEvent` with reason `FIRE` and rechecks the frame. A denied block, a cancelled event, or a changed frame stops creation.

Fire charges and flint and steel fired from dispensers have no player, so they use the separate `DISPENSER` ignition cause. It is off by default; add it to `portal.ignitionCauses` to let dispensers light portals without a `shapedportals.create` check.

Shaped End creation starts only after the final Eye of Ender placement is accepted. Vanilla 3×3 portals are left alone. Custom surfaces check each proposed cell through `BlockCanBuildEvent` and a `BlockPlaceEvent` before the frame is checked again and filled. A protection plugin can stop creation through the eye-placement or build events.

Bukkit has no `PortalCreateEvent` reason for End-frame activation, so none is emitted; watch the placement and build events instead. On Folia, either portal type must be created inside one owned region.

## Creation failure messages

Recognized failed attempts use a complete `portal.failure.*` message in the player's language. The 15 reasons cover shape limits, ambiguous axes, blocked or open frames, Folia ownership, Wormholes rejection, protection denial, changed frames, overlaps, and failed block changes. `general.failureFeedback` enables these notices; `presentation.portalNotices` selects their channels. Unrelated fires and incomplete End frames remain silent.

Edit these messages under `[portal.failure]` in `languages/<locale>.toml` or in the Portal language-editor group. The optional `{prefix}` token is their only placeholder. Missing entries use built-in English, and a translation update from the repository keeps every entry you edited locally while bringing in new or changed ones.

## Troubleshooting

| Symptom | What to check |
|---|---|
| Lighting the frame does nothing | Run `/sp status`. Check creation is enabled, the world and ignition cause are allowed, and the player has creation permission |
| A frame is rejected | Close every edge, remove blocked interior cells, check the size limits, and keep it in one vertical plane |
| A shaped End frame does not activate | Make the boundary horizontal, use only End Portal Frames, insert every eye, keep the interior replaceable, and check the End-specific limits |
| A valid Nether frame is blocked in a protected area | Check the protection plugin's ignition and `PortalCreateEvent` rules |
| A valid End frame is blocked in a protected area | Check `BlockPlaceEvent`, `BlockMultiPlaceEvent`, and `BlockCanBuildEvent` handling |
| A frame fails on Folia | Keep the full shape inside one currently owned region |
| Missing portal blocks come back | This is normal repair behavior while the frame is valid and the cells are replaceable |
| A portal disappears | Check for a broken frame or occupied interior, then inspect the console for persistence or region errors |
| Changes are not being repaired | Check integrity is enabled. `/sp status` counts portals waiting for unloaded chunks or, on Folia, spanning more than one region |
| Teleport refuses to move you | Check the portal still exists, its world is available, a safe landing exists, and no plugin cancelled the move |
| The destination portal is a rectangle | This is normal: vanilla creates destination portals and decides where they go |
{.dense}

Standalone Shaped Portals does not pair portals or choose custom destinations. Wormholes owns pairing and travel for Nether shapes it accepts.

## Related pages

- [Configuration *Creation, integrity, presentation, and diagnostics settings*](/shapedportals/01-installation-configuration)
- [Compatibility and operations *Platforms, Folia, debug reports, and React*](/shapedportals/03-compatibility-operations)
- [Developer reference *Geometry, persistence, and event contracts*](/shapedportals/04-architecture-limits)
{.links-list}
