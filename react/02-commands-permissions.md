---
title: "Commands & Permissions"
description: "React command syntax, aliases, and permission requirements"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "react"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
The root command is `/react` (alias `/re`). Use `/react help [page]` or `/react ? [page]` for help.

## Permissions

| Permission | Default | Description |
|------------|---------|-------------|
| `react.use` | op | In-game monitor, maps, help, and the native React client's viewer role |
| `react.admin` | op | Administer React from the command system, including configuration, actions, and web pairings |
| `react.debugdump` | op | Save and optionally upload diagnostic reports |
| `react.update` | op | Receive React update notices and see React in `/volmit plugins updates`. See [Update notifications](/volmlib/api/github-releases) |
| `react.language.self` | true | Choose or reset your React language; also requires `volmit.language.self` |
| `volmit.language.self` | true | Shared requirement for personal language selection |
| `react.*` | op | All React commands. Includes `react.use`, `react.admin`, and `react.shorthands.*` |
| `react.shorthands.*` | op | All shorthand commands when tweak enabled |
| `react.shorthands.gms` | op | `/gms` |
| `react.shorthands.gmsp` | op | `/gmsp` |
| `react.shorthands.gmc` | op | `/gmc` |
| `react.shorthands.give` | op | React `/give` shorthand |
| `react.shorthands.more` | op | `/more` |
| `react.shorthands.rl` | op | `/rl` → server reload |
| `react.shorthands.custom` | op | Operator-configured custom shorthands |

Additional permission:

| Permission | Role |
|------------|------|
| `react.configurator` | Required (or op) for `/react config gui` |

Administrative commands require `react.admin`, `react.*`, or operator status. Diagnostic reports can also be delegated with `react.debugdump`. Personal language selection requires both `react.language.self` and `volmit.language.self`, each granted by default (`true`). Denying either permission blocks the personal picker, direct locale selection, and `self reset`. Server language selection and `language update` accept React administrative permission or `volmit.language.admin`.

When upgrading to 2.3.0, grant `react.admin` to staff who used `react.use` for administration. Keep `react.use` for the native React client. Mods with a permission provider expose the admin permission as `react:admin`.

Feature and tweak bypass nodes appear in config. Examples: `react.bypass.projectile-limit`, `react.secret.adapt.bypass`, `react.secret.iris.bypass`.

## Root: `/react`

| Subcommand | Aliases | Origin | Description |
|------------|---------|--------|-------------|
| `language` | `languages` | both | Open the clickable language picker |
| `language self <locale\|reset>` | | player | Select or reset your personal React language |
| `language server <locale>` | | both | Change the React server default |
| `language server edit [locale]` | | player | Edit a locale's messages. Requires React administrative permission or `volmit.language.admin` |
| `language update` | | both | Merge updated translation catalogs. Requires React administrative permission or `volmit.language.admin` |
| `debugdump [upload=true]` | | both | Save a diagnostic report, uploading by default |
| `monitor` | `m`, `mon` | player | Toggle action-bar monitor |
| `monitoring-only` | `monitor-only`, `monitoring-mode`, `mo` | both | Toggle runtime-only suppression of gameplay features and every tweak while leaving monitoring, statistics, maps, actions, and commands available |
| `distance server view <distance>` | setting: `vd`, `view-distance` | both | Set the view distance across every loaded world |
| `distance server simulation <distance>` | setting: `sd`, `simulation-distance` | both | Set the simulation distance across every loaded world |
| `distance server send <distance>` | setting: `svd`, `send-view-distance` | both | Set the chunk send distance across every loaded world; `-1` inherits the server default |
| `distance world view <distance> [world=<world>]` | setting: `vd`, `view-distance` | both | Set only the selected world's view distance |
| `distance world simulation <distance> [world=<world>]` | setting: `sd`, `simulation-distance` | both | Set only the selected world's simulation distance |
| `distance world send <distance> [world=<world>]` | setting: `svd`, `send-view-distance` | both | Set only the selected world's chunk send distance; `-1` inherits the server default |
| `distance player view <distance> [player=<player>]` | setting: `vd`, `view-distance` | both | Set only the selected player's view distance; `-1` inherits the world value |
| `distance player simulation <distance> [player=<player>]` | setting: `sd`, `simulation-distance` | both | Set only the selected player's simulation distance; `-1` inherits the world value |
| `distance player send <distance> [player=<player>]` | setting: `svd`, `send-view-distance` | both | Set only the selected player's chunk send distance; `-1` inherits the world value |
| `map [renderer=unknown]` | | player | Open the map selector, or give the selected React renderer map |

Every `/react language ...` form also accepts `/react languages ...`, including personal selection, server selection, message editing, and tab completion.

Configuration and language changes apply automatically after their files are saved. See [Installation & Configuration](/react/01-installation-configuration) for live settings and the JVM instrumentation restart requirement.

Distance values are `2` to `32`. Player and send-distance settings also accept `-1` to inherit
their parent. The server scope changes every loaded world; worlds loaded later use the server
configuration. Players may omit the world or player argument to mean themselves; console must name
a target. An enabled `dynamic-view-distance` can later govern world view and simulation values, and
`afk-view-shedding` can govern player send distance.

`/react monitoring-only` does not rewrite any feature or tweak TOML. The state remains active through automatic configuration updates in the current server process and resets on a full restart. Running the command again restores every feature and tweak currently allowed by its configuration and capability gates; config edits made while the mode is active take effect during that reconciliation.

See [Languages](/languages).

## Diagnostic reports

`/react debug dump` saves a report under `plugins/React/debug/` and uploads it to mclo.gs by default. Add `upload=false` for a local-only report. See [Shared diagnostic reports](/volmlib/api/diagnostics).

## `/react config` (`cfg`)

Use `/react config` or `/react cfg` for configuration. `/react c` opens the chunk commands.

| Subcommand | Aliases | Origin | Description |
|------------|---------|--------|-------------|
| `gui` | `menu`, `editor` | player | Opens TOML config editor GUI (`react.configurator` or op) |
| `monitor` | `m`, `mon` | player | Opens action-bar monitor configuration GUI |

## `/react action` (`act`, `a`)

| Subcommand | Aliases | Description |
|------------|---------|-------------|
| `purge-chunks` | `pc` | Unload chunks in selected world/area |
| `purge-entities` | `pe` | Purge matching entities |
| `collect-garbage` | `gc` | Request JVM GC |
| `capture-profile` | | Save a local JFR profile; optional `seconds` defaults to 30 |
| `quarantine-hot-chunks` | `aqhc` | Isolate hottest sampled chunks |
| `trim-entities-by-age-priority` | `ateap` | Trim old low-priority entities |
| `hopper-network-normalize` | `ahnn` | Normalize hopper hotspots |
| `prewarm-critical-chunks` | `apcc` | Preload critical chunks |
| `incident-playbook` | `aip` | Run staged mitigation selected from current pressure |
| `audit` | `list`, `ls` | List actions and enabled state |

Parameters vary by action (world, radius, max entities/chunks, ages). Execution defaults are listed in the action catalog; each action’s TOML controls its persistent settings. See [09 - Actions Catalog](/react/09-actions-catalog).

## `/react chunk` (`c`)

| Subcommand | Aliases | Origin | Description |
|------------|---------|--------|-------------|
| `sample` | | player | Print sampler values for the current chunk |
| `worst` | `w` | player | Teleport to and inspect the worst sampled chunk |

## `/react environment` (`env`)

| Subcommand | Aliases | Description |
|------------|---------|-------------|
| `info` | `i` | Print platform, CPU, memory, storage, network-interface, display, sensor, GPU, and power information. Upload a smaller server, platform, storage, memory, and CPU summary to mclo.gs and return a clickable link |

Environment uploads use the same shared publisher as `/react debug dump`, with a 5-second connection timeout and a 10-second request timeout. Uploads run asynchronously and return the link on the player's scheduler. Upload failure does not interrupt the printed environment details; React reports a localized error and records the full exception stack trace in the server console.

## `/react benchmark` (`bench`)

| Subcommand | Aliases | Description |
|------------|---------|-------------|
| `cpu-benchmark` | `cpu`, `processor` | CPU benchmark |
| `drive-benchmark` | `drive` | Storage benchmark |
| `memory-benchmark` | `mem`, `memory`, `ram` | Memory benchmark |
| `all-benchmark` | `all`, `full` | CPU, memory, and drive |

Only one benchmark run is accepted at a time. CPU and memory tests execute synthetic workloads. The drive test reads and writes under `plugins/React/benchmark/`. Scores are relative diagnostics, not absolute hardware ratings.

## `/react debug`

| Subcommand | Aliases | Origin | Description |
|------------|---------|--------|-------------|
| `entity-data` | `ed` | player | Raycast entity. Print priority and crowding diagnostics |

## `/react integration` (`int`)

| Subcommand | Aliases | Description |
|------------|---------|-------------|
| `status` | `s` | Peer-plugin health, heartbeats, optional correlation |

## `/react bridge` (`br`, `bridges`)

| Subcommand | Aliases | Description |
|------------|---------|-------------|
| `status` | `s`, `list` | List registered NMS bridges and resolution status |

Example: `/react bridge status`.

## `/react plugin-api` (`packs`)

| Subcommand | Aliases | Description |
|------------|---------|-------------|
| `status` | `list` | List active community metric packs, target state, metric count, and file validation errors |
| `reload` | `rl` | Queue a rescan of `plugins/React/plugin-apis/` |

The pack folder is also scanned every three seconds. Invalid changed files retain the last valid runtime until corrected; deleted files retire their dynamic samplers. See [20 - API - Plugin API Packs](/react/20-api-plugin-api-packs).

## `/react web` (`w`)

| Subcommand | Description |
|------------|-------------|
| `pair [label=] [role=] [scopes=a,b] [expires=7d]` | Make a pairing link for one browser. It works once and lasts 10 minutes. See [React Web pairing](/react/01-installation-configuration#pairing). The listener must be running; otherwise no link is made and the reply says why |
| `status` | State, listener address, [relay](/react/01-installation-configuration#the-relay), how many tokens and open links, open sockets, then the server fingerprint. In game, click the fingerprint to copy it |
| `tokens` | Each token's id, label, role or scopes, expiry, last use, the browser it paired from and its open sockets |
| `revoke <id>` | Revoke a token, or `all`. Its sockets close at once and its next request is refused. A link not opened yet is cancelled the same way. **Forget server** in React Web ends the pairing of that browser too |

All `/react web` subcommands require React administrative permission. Pairing options use names such as `label=laptop` and `role=viewer`.

| Option | Default | Meaning |
|--------|---------|---------|
| `label=` | none | A name shown in `/react web tokens`, at most 64 characters |
| `role=` | `operator` | `viewer`, `operator` or `admin`; a short way to pick scopes |
| `scopes=` | `read,op:execute` | What the token may do, instead of a role; must include `read` |
| `expires=` | `tokenDays` in `web.toml` (7 days) | How long the pairing lasts without use, as a number with `d`, `h` or `m`, such as `12h`. Each use starts it again |

| Role | Scopes |
|------|--------|
| `viewer` | `read` |
| `operator` | `read`, `op:execute` |
| `admin` | `read`, `op:execute`, `admin`, `console:read`, `console:execute` |

| Scope | Allows |
|-------|--------|
| `read` | Metrics, history, features, tweaks, worlds, incidents, actions and settings, read only |
| `op:execute` | Switching features and tweaks, world settings, actions that are not destructive, the profiler and snapshots |
| `admin` | Editing `react.toml`, presets, destructive actions, plugin API packs, and the player list with teleport |
| `console:read` | Reading the server console |
| `console:execute` | Running console commands |

Only `admin` and the console scopes reach the console, run a console command, or teleport a player; treat an admin pairing like console access. Viewer and operator sessions can select a map cell and copy its position, but get no player list, and their **Teleport** button is disabled. Every accepted change is written to `plugins/React/web/audit.log` and announced to online operators with the token label, role, and what changed.

## `/react profiler` (`prof`)

| Subcommand | Description |
|------------|-------------|
| `start [interval=] [threads=server\|all] [seconds=]` | Start sampling. `interval` is 1–1000 ms and `seconds` 1–3600; both default to `web.toml` |
| `stop` | Stop sampling and keep the samples |
| `status` | State, sample count and the five busiest plugins |

See [Profiler](/react/10-samplers-metrics#profiler).

## `/react snapshot` (`snap`)

| Subcommand | Aliases | Description |
|------------|---------|-------------|
| `profile [label=]` | | Save the current profile on the server; the label has at most 64 characters |
| `list` | `ls` | List the newest ten saved profiles and heatmaps |

## `/react network`

| Subcommand | Description |
|------------|-------------|
| `status` | The servers behind this proxy, or this server's link to its proxy |
| `list` | Every server behind the proxy |
| `join` | Print what a backend puts in `web.toml` to join this proxy. Console only |

## Validation and load testing

`/react test run` runs the read-only validation checks on Bukkit servers. `react test run full=true` adds live lifecycle, action, and map checks from the console on an empty non-Folia server. Run full validation on a staging instance.

`react test loadtest confirm=true players=20 duration=5` compares two runs in a disposable world. It requires the console on an empty non-Folia server. Use 1–1,000 synthetic players and 1–600 seconds per pass. React cleans up the temporary world at the end. Each report is written to `plugins/React/test-reports/`.

## Shorthand commands (tweak `shorthands`)

The `shorthands` tweak is off by default. When enabled, its built-in labels replace matching bare commands until the tweak is disabled. Custom entries skip occupied labels unless `overrideExisting = true`.

| Command | Permission | Behavior |
|---------|------------|----------|
| `/gms` | `react.shorthands.gms` | Survival |
| `/gmsp` | `react.shorthands.gmsp` | Spectator |
| `/gmc` | `react.shorthands.gmc` | Creative |
| `/give` | `react.shorthands.give` | Item give with tab completion (may own bare `/give` while enabled) |
| `/more` | `react.shorthands.more` | Max stack of held item |
| `/rl` | `react.shorthands.rl` | Invokes server `/reload` |
| custom map keys | `react.shorthands.custom` or per-entry permission | Operator-defined shortcuts |

Configure in `plugins/React/tweak/shorthands.toml`. See [08 - Tweaks Catalog](/react/08-tweaks-catalog).

## Shared update checks

On Bukkit-family servers, `/volmit plugins updates` checks registered Volmit plugins and displays one Director-formatted report with versions, status, and release links. Operators and holders of `volmit.update` see all registered plugins; `react.update` (default `op`) grants access to this plugin. The same permissions control the combined join notice.

Update checks default to enabled. Set `updateNotifications` in `react.toml` to `false` to stop this plugin's checks and clear pending notices. Accepted configuration reloads apply the change. Checks read stable GitHub release metadata; they do not download or install plugin JARs. The shared report uses English. See [Shared GitHub release checks](/volmlib/api/github-releases).
