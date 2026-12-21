---
title: "Shaped Portals: Installation and configuration"
description: "Install the plugin, use the in-game editor, find every setting, and uninstall"
published: true
date: 2026-12-21T00:53:31.000Z
tags: "shapedportals, installation, configuration, hot-reload"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

<nav class="doc-breadcrumb" aria-label="Breadcrumb"><a href="/shapedportals">Shaped Portals</a><span aria-hidden="true">/</span><span aria-current="page">Installation and configuration</span></nav>

Install the plugin, open its in-game editor, or edit the TOML file directly. Every setting is available in-game, and file changes reload automatically by default.

- [Install](#install)
- [In-game editor](#in-game-editor)
- [Settings](#settings)
- [Languages](#language-files)
- [Uninstall](#uninstalling)
{.grid-list}

## Install

Download the CraftBukkit jar from the [latest stable release](https://github.com/VolmitSoftware/ShapedPortals/releases/latest), or choose the [current beta](https://github.com/VolmitSoftware/ShapedPortals/releases/tag/beta). Stable releases use `v<version>` tags. The beta is a rolling prerelease whose jar is replaced with each beta; both release channels publish CraftBukkit builds.

Install one ShapedPortals distribution jar. The build selects the smaller ordinary or XZ package. XZ packages verify and extract their bundled runtime into the writable `plugins/ShapedPortals/cache/runtime/` directory, then reuse that cache on later starts. Extraction works offline; dependency and language downloads are separate.

1. Stop the server and make a backup.
2. Place the selected ShapedPortals distribution jar in `plugins/`, replacing the previous jar.
3. Start the server and check that Shaped Portals enables without errors.
4. Run `/sp status`, then `/sp config` in-game to review the settings.
5. [Build your first portal](/shapedportals/00-overview#build-your-first-portal).

Shaped Portals supports Bukkit-compatible Minecraft 26.1 through 26.4.1 servers on Java 25. See [Compatibility](/shapedportals/03-compatibility-operations) for Java and Folia requirements.

The first start downloads Gson, TOML, and Adventure before enabling the plugin. SlimJar relocates and caches them in `plugins/ShapedPortals/.libs/`. Keep this directory when moving the installation to an offline server.

### Where files live

All paths below are inside `plugins/ShapedPortals/`.

| Path | Purpose |
|---|---|
| `shapedportals.toml` | All plugin settings |
| `.libs/` | Downloaded libraries and their relocated copies |
| `cache/runtime/` | Verified runtime extracted by an XZ distribution |
| `languages/language-preferences.properties` | Persistent per-player language choices, created after the first selection |
| `languages/en_US.toml` | Editable English messages, created on first start |
| `languages/<locale>.toml` | Installed translations and custom languages |
| `languages/.upstream/` | Pristine repository copies and check state the plugin uses to merge translation updates; managed by the plugin, not for editing |
| `portals.json` | Managed portal records, created after the first saved portal |
| `debug/` | Locally saved diagnostic reports |

Do not edit `portals.json` while the server is running. Keep it with your world backups.

## In-game editor

Run `/sp config` with `shapedportals.config`. Choose General, Portal Rules, Effects, Hot Reload, Integrity, Presentation, Diagnostics, or Languages.

| Control | Action |
|---|---|
| Boolean | Click to toggle |
| Number | Left-click to increase; right-click to decrease |
| Larger adjustment | Hold Shift for 10 times the normal step |
| Exact number | Press the drop key, normally Q, then type the value in chat |
| Text or list | Click, then enter the new value in chat |
| List input | Separate entries with commas; use `none` to clear the list |
| Cancel chat entry | Type `cancel`, or wait 60 seconds without saving |

Changes are validated and saved to the same files used by the server. Valid changes apply immediately. Invalid values leave the previous setting active and show an error.

## Live configuration behavior

By default, changes to `shapedportals.toml` and installed `languages/*.toml` files load automatically. Personal language files refresh independently of the server default. The plugin's own translation updates and the `languages/.upstream/` directory are not treated as file edits.

- Invalid edits keep the last working settings and log the error. A rejected file is reported once and is not tried again until it changes or another watched file loads successfully.
- Changes from `/sp config` apply immediately.
- `/sp config` refuses to save while `shapedportals.toml` holds changes that have not been applied, so an in-game edit never overwrites a file edit. Fix the file or wait for it to reload, then edit again.
- Watcher timing changes preserve pending edits to the same files.
- If hot reload is disabled, restart the server after editing files on disk. Until then, `/sp config` refuses to save over the edited file.
- If `shapedportals.toml` cannot be read at startup, the file is left unchanged, portal creation is paused, and existing portals are maintained with default settings until the file is fixed.

## Settings

The keys below use `section.setting` notation: `portal.maximumWidth` is `maximumWidth` under `[portal]` in TOML.

Changes apply when the configuration loads. Turning off creation does not remove existing portals. Nether frame-material changes affect new portals; existing records stay active and keep a per-coordinate material snapshot for status reporting.

### General

| Setting | Default | What it changes |
|---|---|---|
| `general.enabled` | `true` | Allows new shaped portal creation; existing records remain maintained |
| `general.language` | `"en_US"` | Selects the directly editable `languages/<locale>.toml`; path characters are rejected |
| `general.requireCreatePermission` | `true` | Requires `shapedportals.create` from players creating Nether or End portals |
| `general.failureFeedback` | `true` | Explains recognized rejected candidates; unrelated fires and incomplete End frames are ignored silently |
| `general.updateNotifications` | `true` | Checks GitHub releases and notifies eligible players on join; false disables the checks |

{.dense}

Set `updateNotifications = false` under `[general]`, or use the General menu toggle, to stop checks and clear pending notices. Enabling it starts a check. The notifier never installs updates. See [Update notifications](/shapedportals/03-compatibility-operations#update-notifications).

### Portal rules

| Setting | Default | What it changes |
|---|---|---|
| `portal.minimumInteriorBlocks` | `2` | Smallest connected interior; range 1 to 4,096 |
| `portal.maximumInteriorBlocks` | `256` | Largest connected interior; at least the minimum and no more than 4,096 |
| `portal.maximumWidth` | `64` | Largest horizontal interior span; range 1 to 512 blocks |
| `portal.maximumHeight` | `64` | Largest vertical interior span; range 1 to 512 blocks |
| `portal.frameMaterials` | `OBSIDIAN`, `CRYING_OBSIDIAN` | Complete boundary materials accepted for new Nether portals |
| `portal.interiorMaterials` | air variants, `FIRE`, `SOUL_FIRE` | Replaceable Nether creation and repair cells |
| `portal.ignitionCauses` | `FLINT_AND_STEEL`, `FIREBALL`, `PLACED_FIRE` | Accepted Bukkit ignition causes. `PLACED_FIRE` covers direct fire placement and `DISPENSER` covers dispensed fire charges and flint and steel |
| `portal.allowedWorlds` | empty | Optional case-insensitive allow-list |
| `portal.deniedWorlds` | empty | Case-insensitive deny-list; takes priority |
| `portal.deduplicationMillis` | `1500` | Ignores repeat ignitions at one block for this long; range 0 to 60,000 ms |
| `portal.endPortalCreation` | `true` | Enables managed non-vanilla End portal creation from a completed eyed frame |
| `portal.endMinimumInteriorBlocks` | `1` | Smallest connected horizontal End interior; range 1 to 4,096 |
| `portal.endMaximumInteriorBlocks` | `256` | Largest connected horizontal End interior; range 1 to 4,096 |
| `portal.endMaximumWidth` | `64` | Largest X span; range 1 to 512 blocks |
| `portal.endMaximumLength` | `64` | Largest Z span; range 1 to 512 blocks |
| `portal.endInteriorMaterials` | air variants | Replaceable End creation and repair cells; `END_PORTAL` is recognized automatically |

{.dense}

Material lists must contain block materials. Nether frame and interior lists must not overlap, and `NETHER_PORTAL` is not replaceable. End interiors cannot include `END_PORTAL`, `END_PORTAL_FRAME`, or `NETHER_PORTAL`. Both dimensions and total area must fit the configured limits. Denied worlds take priority over allowed worlds; an empty allow-list permits any world not denied.
End frame material is fixed to `END_PORTAL_FRAME`, and every boundary block must contain an eye. The End settings govern managed custom creation. Vanilla End portals retain Minecraft's rules.

Removing a material from `portal.frameMaterials` does not disable existing portals. Their entries in `/sp portals` identify recorded materials no longer allowed for new frames.

### Effects

| Setting | Default | What it changes |
|---|---|---|
| `effects.creationSound` | `true` | Plays the Nether sound only after successful commit |
| `effects.creationSoundType` | `minecraft:block.portal.trigger` | Nether Bukkit sound identifier or namespaced key |
| `effects.creationSoundVolume` | `0.6` | Nether volume; range 0.0–4.0 |
| `effects.creationSoundPitch` | `0.67` | Nether pitch; range 0.5–2.0 |
| `effects.endCreationSound` | `true` | Plays the End sound only after successful custom creation |
| `effects.endCreationSoundType` | `minecraft:block.end_portal.spawn` | End Bukkit sound identifier or namespaced key |
| `effects.endCreationSoundVolume` | `0.8` | End volume; range 0.0–4.0 |
| `effects.endCreationSoundPitch` | `1.0` | End pitch; range 0.5–2.0 |

{.dense}

### Hot reload

| Setting | Default | What it changes |
|---|---|---|
| `hotReload.enabled` | `true` | Watches the config and installed language files |
| `hotReload.pollIntervalMillis` | `1000` | Watch poll interval; range 250–60,000 ms |
| `hotReload.cooldownMillis` | `1500` | How long a changed file must stay unchanged before it loads; range 250–60,000 ms |
| `hotReload.notifyOperators` | `true` | Tells online players with `shapedportals.config` the result of an automatic reload, on the action bar |

{.dense}

### Integrity

| Setting | Default | What it changes |
|---|---|---|
| `integrity.enabled` | `true` | Repairs or deactivates managed portal records |
| `integrity.checkIntervalTicks` | `200` | Periodic sweep interval; range 20–72,000 ticks |
| `integrity.maximumChecksPerCycle` | `32` | Most portals checked each cycle; range 1–1,024 |

{.dense}

Integrity checks skip unloaded portal chunks. See [Repair-based integrity](/shapedportals/02-portal-behavior-events#repair-based-integrity) before changing these options.

### Presentation

| Setting | Default | What it changes |
|---|---|---|
| `presentation.splashScreen` | `true` | Shows the console banner during startup |
| `presentation.commandSounds` | `true` | Plays themed success or failure sounds for player commands |
| `presentation.commandOverlays` | `ACTION_BAR` | Optional command overlays: `ACTION_BAR`, `TITLE`, `BOSS_BAR`; chat always remains enabled |
| `presentation.portalNotices` | `ACTION_BAR` | Portal rejection channels: `CHAT`, `ACTION_BAR`, `TITLE`, `BOSS_BAR`; empty disables notices |
| `presentation.netherCreationNotices` | `ACTION_BAR` | Successful Nether creation channels; empty disables the message |
| `presentation.endCreationNotices` | `ACTION_BAR` | Successful End creation channels; empty disables the message |
| `presentation.overlayDurationTicks` | `50` | How long action bar and boss bar messages stay up; range 10–600 ticks |
| `presentation.titleFadeInTicks` | `5` | Title fade in; range 0–200 ticks |
| `presentation.titleStayTicks` | `30` | Title visible time; range 1–600 ticks |
| `presentation.titleFadeOutTicks` | `10` | Title fade out; range 0–200 ticks |

{.dense}

Command results stay in chat even when an extra overlay is enabled. Creation notice text and the type-specific title heading are edited under Languages in the GUI. Action bars and titles cooperate with other VolmLib plugins; boss bars are short-lived and cleaned up automatically.

### Anonymous metrics

| Setting | Default | What it changes |
|---|---|---|
| `metrics.enabled` | `true` | Enables anonymous bStats metrics for plugin ID `33267`; changes apply immediately and the global bStats opt-out remains authoritative |

{.dense}

The global opt-out in `plugins/bStats/config.yml` takes priority. [React integration](/shapedportals/03-compatibility-operations#react-plugin-api-pack) is separate.

### Diagnostic reports

| Setting | Default | What it changes |
|---|---|---|
| `debug.uploadEnabled` | `true` | Allow `/sp debug dump` to upload its locally saved report to public mclo.gs; `upload=false` suppresses upload for one invocation |

{.dense}

Uploads are public and enabled by default. Run `/sp debug dump upload=false` for a local-only report, or disable this setting to suppress all report uploads. Explicit `upload=true` still respects a disabled setting. See [Diagnostic command](/shapedportals/00-overview#create-a-diagnostic-report).

Reports contain server, plugin, configuration, portal, performance, and system details. A local copy is saved atomically before upload and retained if upload fails.

## Language files

`general.language` selects the server default. Players can keep a personal language. English is built in; the 17 other repository locales install on demand from the `main` branch of the ShapedPortals repository. Missing or invalid entries use English.

Installed translations merge repository changes at startup and whenever an operator runs `/sp language update`. New and changed messages arrive, keys you edited by hand stay as you wrote them, and retired keys you never touched are removed. The pristine copies used for that comparison live in `languages/.upstream/`; leave that directory alone. Checks run at most once every five minutes; a restart or a repeated command inside that window skips the request and the command reports the remaining wait. A check that fails, including one blocked by the GitHub rate limit, leaves the installed files and the selected language as they were, and the console logs one line per updated locale with its counts.

Any other `languages/<name>.toml` is a custom language. It appears in the pickers, the message editor, and the Languages tile of `/sp config`, and updates never change it. An optional `[meta]` table sets the display name and a locale to use before English for keys the file leaves out:

```toml
[meta]
name = "Pirate Speak"
base = "de_DE"
```

Without `[meta]`, the file name is shown and missing keys use English directly.

Edit `runtime.prefix` to change the displayed plugin name and formatting, or remove `{prefix}` from an individual message to hide its label. See [Languages](/languages) for selection, editing, and reload behavior.

## Uninstalling

Shaped Portals keeps its settings, languages, and portal records in `plugins/ShapedPortals/`. The portal blocks it placed stay in the world after removal.

> Deleting `plugins/ShapedPortals/` permanently erases the portal records and settings. Back up the folder and your worlds with the server stopped first.
{.is-warning}

While Shaped Portals is still installed, remove any shaped portals you do not want to keep:

1. Run `/sp portals` to list them, and `/sp teleport <UUID>` to visit one.
2. Break one block of the portal's frame. Shaped Portals clears the portal surface and deletes its record. End Portal Frames can only be broken in Creative mode.

This needs `integrity.enabled = true`, the default, and the portal's chunks loaded.

Then remove it:

1. Stop the server and delete the ShapedPortals jar from `plugins/`.
2. Delete `plugins/ShapedPortals/`, including `portals.json`, the downloaded libraries in `.libs/`, and the runtime cache.
3. If you installed the [React pack](/shapedportals/03-compatibility-operations#react-plugin-api-pack), delete `plugins/React/plugin-apis/shapedportals-runtime.toml` and run `/react plugin-api reload`.
4. Leave `plugins/bStats/` in place unless no remaining plugin on the server uses bStats; that folder is shared.

Shaped Portals stores no data on players, items, or entities. These remain in the world:

| Leftover | After removal | Clean up |
|---|---|---|
| Shaped Nether and End portal surfaces | Ordinary Nether portal and End portal blocks that still send players to the Nether or the End. Nothing repairs them | Replace them with air, for example `/fill <from> <to> minecraft:air replace minecraft:nether_portal`, or `minecraft:end_portal` for an End surface |
| Nether shapes that Wormholes accepted | Wormholes portals. Shaped Portals keeps no record of them | Manage them in [Wormholes](/wormholes/03-building-portals#vanilla-nether-and-end-portals) |
| Frames and destination portals | Ordinary blocks and vanilla portals | Inert |

To start fresh, stop the server, delete `plugins/ShapedPortals/`, keep the jar in `plugins/`, and start the server. Shaped Portals writes a default `shapedportals.toml` and `languages/en_US.toml` and downloads its libraries again. It does not register portal surfaces that are already in the world.

## Related pages

- [Build and command *Portal creation, commands, and permissions*](/shapedportals/00-overview)
- [Portal behavior *Integrity, protection plugins, and troubleshooting*](/shapedportals/02-portal-behavior-events)
- [Developer reference *Geometry, persistence, and build details*](/shapedportals/04-architecture-limits)
{.links-list}
