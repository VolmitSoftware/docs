---
title: "Multiplexor: Dashboard and wizard"
description: "Monitor local and remote fleets, select servers, and use guided actions"
published: true
date: 2026-12-26T00:00:00.000Z
tags: servermultiplexor, dashboard
editor: markdown
dateCreated: 2026-09-21T00:00:00.000Z
---

Run `./start.sh` or `./start.sh runtime watch` to open the dashboard. The tabs at the top are **Local**, **Remote** (the saved Pterodactyl fleet), and **Projects**. Switch with `1`, `2`, `3`, `Tab`, or a click.

Downloaded builds use `./multiplexor` or `.\multiplexor.exe` with the same arguments. See the [visual guide](/servermultiplexor/00-visual-guide) for the first-server walkthrough.

![Local tab with seven servers, and the readings, CPU graph, and console of the selected one](/servermultiplexor-assets/dashboard.png)

## Read the dashboard

The header holds the tabs, the state of the current build, and the **View**, **Workspace**, and **New server** buttons.

Plugin, Fabric, Forge, and NeoForge servers share one list. Each row shows its type, state, port, and version, with players, CPU, and other readings when space permits. Each type keeps its own **Primary** server, marked in the right-hand column. Click a column title to sort by it and again to reverse the order.

Up/Down and the mouse wheel over the list move the selection. The panel below shows the selected server's readings and its console. The controls under the console act on that server, or on the checked servers when any are checked. A control that cannot act right now is dimmed.

Local metrics refresh every two seconds. macOS uses `nettop` for actual per-Java-process packets and bytes; other platforms leave network metrics unavailable when reliable per-process counters are absent. Remote uses Pterodactyl resource counters at intervals of at least twenty seconds, slowing for larger fleets. Local packet rates use `PPS`; Remote throughput uses `B/s` rather than estimated packets.

The first rate sample is `n/a`. Later samples use measured counter and time differences, rejecting counter resets and restarts. Local and Remote history survives monitor restarts: full-resolution samples last 24 hours, five-minute averages last seven days.

Servers on [other machines](/servermultiplexor/14-machines) share this list, under a heading for each computer.

A failed Local group refresh retains that group’s previous servers and readings while other groups continue refreshing; the line above the key list names the affected group after **METRICS STALE**. With no successful sample, the label is **METRICS UNAVAILABLE**. A successful empty result clears the fleet. `runtime watch --once` exits nonzero on capture failure.

## Navigation

Click a server row to select it, and click it again or press Enter to open its card. Right-click a row for its menu, or press `m`. Right-click a column title or the console for theirs.

Menus and cards take arrows, Enter, the letter printed beside an action, and the mouse. Esc or a click outside closes them. An action that cannot run now is dimmed, and its menu row shows why. Buttons activate on mouse release only if the pointer is still on the pressed button.

`Ctrl+K` searches every command, setting, and server by name. `?` lists the keys of the current screen.

| Key | Action |
|---|---|
| `1`, `2`, `3`, `Tab`, `Shift+Tab` | Switch tabs |
| `↑`, `↓`, `Home`, `End`, wheel | Move through the list |
| `Enter` | Open the server card |
| `m`, right-click | Open the server menu |
| `s`, `S`, `R`, `X`, `Del` | Start, stop, restart, force-stop, delete |
| `d` | Open the charts |
| `Space` | Make the Local server the primary of its type; check a Remote server |
| `v`, `Shift+↑`, `Shift+↓` | Check servers while moving |
| `a`, `i`, `x` | Check or clear all, invert the checks, clear the checks |
| `b` | Open the menu of the checked servers; without checks, Build & tuning |
| `f`, `o`, `h` | Filter, sort, or hide the list |
| `n` | Create a server |
| `w` | Open the workspace menu |
| `V` | Show server software versions |
| `!`, `z` | Show build issues; resume builds |
| `g` | Open all consoles: native terminal grid on Windows, tmux grid on macOS/Linux |
| `c` | Manage the Remote connection |
| `r` | Cycle the chart range: `15m`, `1h`, `6h`, `24h`, `7d` |
| `e` | Show recent activity |
| `u` | Check for a Multiplexor update |
| `Ctrl+L` | Redraw the screen |
| `Esc`, `q` | Go back one level, quit |

**View** holds the list, console, sort, chart range, and background settings. **Workspace** holds the actions on all servers.

The **Space** button picks the background scene. **Animated** off keeps the scene as a still picture. **Transparent** shows the terminal's own background behind the pages; menus and dialogs stay solid. Local, Remote, and Projects share these settings, and Multiplexor remembers them.

![Black hole scene behind the panel of a stopped server](/servermultiplexor-assets/space.png)

The charts view fills the screen with TPS, CPU, memory, players, and RX/TX above the log. Esc returns to the list. Terminals below 56×18 show a compact list with a log preview.

![Charts of one server for TPS, CPU, memory, players, and network, above its console](/servermultiplexor-assets/charts.png)

Mouse input requires SGR events, supported by Terminal.app, iTerm2, kitty, WezTerm, tmux, and VS Code terminals.

For a colorless frame with no terminal escape bytes or TTY requirement:

```bash
./start.sh runtime watch --once >> monitor.log
```

## Console

Press `→` or click the console to type into it. Enter sends the line to the selected server, or to every checked server that is running. **Log**, **Warnings**, and **Errors** show the log file and its filtered lines.

| Key | Action |
|---|---|
| `Page Up`, `Page Down`, wheel | Scroll |
| `End` | Return to the newest line |
| `Tab` | Switch between Console, Log, Warnings, and Errors |
| `Alt+↑`, `Alt+↓` | Switch servers without leaving the console |
| `Ctrl+F` | Find; `↑` and `↓` step through the matches |
| `Ctrl+O` | Full size |
| Drag | Copy lines |
| `O` | Open the server's own terminal |
| `Esc` | Return to the list |

Type `/` for dashboard commands such as `/start running`, `/stop paper*`, `/send say hello`, or `/sort cpu`. A command that takes servers accepts names, patterns with `*`, server types, `all`, `running`, `stopped`, and `checked`. Without any it uses the checked servers, or the selected one.

## Batch actions

Check servers with `v`, the left checkbox, or `a`. The buttons, `s`, `S`, `R`, `X`, `Del`, and the `b` menu then act on all of them. The menu shows how many of the checked servers can take each action.

Start applies to stopped servers, restart to running servers, and stop to any server that is not stopped. A Local backup needs a stopped server, and deletion skips locked instances. Delete, and force-stop on more than one server, list the servers first and ask for confirmation. Remote also checks permissions, and deleting or reinstalling there needs a typed token.

Checks follow server identities across refreshes and sorting. Removed servers are dropped and new servers stay unchecked.

Batch starts stay headless. Local uses `instance bulk`; Remote uses the same fleet engine as its CLI with the checked IDs. Both default to four concurrent servers; CLI commands accept `--concurrency 1-8`. Each restart stops its server before starting it.

## Guided actions

Wizard forms suspend the monitor and return when complete or cancelled. Esc works from menus, text fields, masked key/PIN fields, confirmations, checklists, and result pauses. Cancelling leaves unsubmitted settings unchanged, including after validation errors.

| Location | Actions |
|---|---|
| Local server card | Start and stop, console, **Backups**, **Runtime**, **Update**, **Addons**, port, isolation, and locks |
| **New server** (`n`) | Type, Minecraft version, name, and port |
| **Workspace** menu (`w`) | Build & tuning, Pull builds, Add to catalog, Review updates, Create many, Start all, Stop all, Networks, Diagnostics, Wipe |
| **Workspace** menu, **Add machine** | [Manage the servers of another computer](/servermultiplexor/14-machines) |
| Local server card, **Copy to machine** | [Copy a stopped server to another computer](/servermultiplexor/14-machines#copy-a-server-to-another-machine) |
| **Workspace** menu, **Networks** | [Velocity networks](/servermultiplexor/09-proxy-networks) |
| Isolated server **Copy drop-ins** | One-time per-artifact copy without subscribing to future syncs |
| Isolated server **Runtime** | [Bot swarms and persistent player sessions](/servermultiplexor/08-swarms-and-sessions) |
| Remote server **Profile** (`j`) | [SSH setup, readiness, startup/attach capture, status, downloads, recovery, and live tunnels](/servermultiplexor/06-remote-profiling) |
| Remote server **Open folder** | Start or repair Multiplexor Drive, then open the exact folder in Finder |
| Remote **Pull to Local** / Local **Push to Remote** | [Linked copies, file previews, and transfers](/servermultiplexor/05-remote-servers) |

**Networks** manages plugin servers. **Backups** creates, verifies, and restores snapshots; **Runtime** selects per-instance Java, heap, presets, and compatibility checks. Build & tuning also sets console line wrap and log format. Port selection accepts 1 through 65535, offers an available port, and identifies ports configured across consumers.

**Update** prepares a jar or Forge/NeoForge installer candidate, backs up the server, starts an isolated loopback staging copy, and promotes the exact artifact after a Minecraft status response. Custom jars need an explicit Minecraft version. Promotion checks the original server, restores its prior running/stopped state, and rolls back on startup failure. A status response does not verify plugin loading or gameplay.

**Create many** accepts an optional common Minecraft version. Local batches run up to four builds/installers and reserve distinct ports before dispatch. Remote batches reserve distinct allocations, default to four requests, and expose `--concurrency 1-8` in the CLI.

Destructive wipe, delete, and factory-reset prompts default to no, shown in red. Remote mirror push, kill, reinstall, and delete also require typed confirmation. Suspended, installing, maintenance, unavailable, and other non-runnable Remote servers remain visible with mutation actions disabled. Remote bulk selection includes all/selected/running/stopped presets, per-server toggles, progress, and an outcome for each target.

## Builds and addons

Version pickers offer cached versions, manual entry, and Retry if upstream metadata is unavailable. Cached choices work without refresh; fallback choices are never labeled latest. Platform/version entries show fetch age, and the `builds` footer summarizes freshness.

Ordinary creates and updates reuse cached builds younger than 24 hours; older or missing builds are fetched. Spigot reuses existing BuildTools jars regardless of age; force a rebuild with `build spigot --force`. Pull latest builds refreshes every platform owned by the consumer, including Spigot, but runs BuildTools only for a newer upstream Jenkins build. Failures are named in the summary.

Local setup offers an **Addons** checklist before first launch. For an existing server, stop it and open **Addons**. Space, Enter, or click toggles entries; Done downloads and applies the saved per-instance selection. Minecraft versions come from metadata or recognized jar filenames, including Leaf; unknown custom-jar versions are requested inline. ViaBackwards selects ViaVersion automatically. Cancellation or failed installation leaves a new server stopped.

Mohist creation offers persistent Mods/Plugins source subscriptions. Other isolated servers offer one-time artifact copies. See [Builds and content](/servermultiplexor/04-builds-and-content) for sync behavior and catalog configuration.

## Project builds

Open the **Projects** tab with `3` or `p`, or run `./start.sh projects dashboard`. A project with one target is one row. Projects with several targets start collapsed; expand one to see its targets, with Fabric, Forge, and NeoForge versions grouped under their loader.

Library-only projects such as VolmLib are omitted from the list; mixed projects keep all their targets. Required source dependencies are included automatically, and standalone library builds remain available through the CLI.

Checkboxes show `[ ]` for none, `[-]` for some, and `[X]` for all checked. Checking a project or loader checks everything below it, including collapsed rows. Checks affect only what the next build includes.

While a run is active, the top of the screen shows its progress, each running target with its current task, and one line of scheduler state: how many targets are open, how many cores they hold, and what the others wait for. The log of the selected target is below the list.

![Projects tab during a build, with running targets at the top and the targets of Iris expanded in the list](/servermultiplexor-assets/projects.png)

The run timer counts from submission, including queuing and preparation. It freezes when the run succeeds, fails, or is cancelled; an interrupted run stops at its last recorded heartbeat.

| Key | Action |
|---|---|
| `↑`, `↓`, wheel, `Home`, `End` | Move through the list |
| `←`, `→` | Collapse or expand; Left on a target moves to its parent |
| `Enter` | Expand or collapse a project or loader; open the menu of a target |
| `m`, **More**, right-click | Open the build menu |
| `Space`, `v`, left checkbox | Check a target, or everything under a project or loader |
| `a`, `x` | Check or uncheck every target |
| `e`, `z` | Expand or collapse all |
| `b`, **Build** | Build the checked targets, or the selected row when none are checked |
| `B` | Open the build options |
| `r` | Rebuild failed or cancelled targets |
| `c` | Cancel the build |
| `k` | Kill the build and trash its files |
| `d`, **Deliver** | Deliver built jars |
| `u`, `T` | Turn reuse of unchanged builds, or tests, on and off |
| `p` | Set build limits |
| `t` | Show or hide the build log |
| `l`, `Page Up`, `Page Down` | Open the full log; scroll the log |
| `h` | Choose an earlier run |
| `o` | Edit destinations |
| `g`, `s`, `i` | Open the project's source settings, scan a source folder, convert a Gradle project |
| `Ctrl+K`, `?` | Search commands and targets; list the keys |
| `q`, `Esc` | Go back; active builds continue |

`B` chooses between the checked targets, one target, a project, or everything, and sets reuse, tests, and compression for that run. **Reuse unchanged builds** rebuilds only targets whose inputs or saved artifacts differ.

Multiplexor decides how many targets run at once and how much memory and how many cores each one gets. `p` sets a fixed limit when you want one; empty limits stay `automatic`. See [Build isolation and limits](/servermultiplexor/13-project-builds#build-isolation-and-limits).

**Destinations** (`o`) shows the saved location selector and destination fields together. At 96 columns or wider, saved locations also appear in a list on the left; at 48 columns, use the compact selector above the fields. Up/Down or Tab moves focus. Left/Right cycles the selected location, kind, or platform. Enter or a field click edits text inline; Enter accepts the text, and Esc cancels that field edit. Existing location names remain fixed. For an export directory, click **Browse** beside **Path**, or press `f` outside a text edit, to open the desktop folder picker. It starts at the current path or its nearest existing parent. Selecting a folder updates the draft; **Save** applies it. Cancel keeps the current path. SSH and desktop sessions without a picker support manual path entry.

**Minecraft version** filters which compatible artifacts are delivered. Export directories allow **Any version (optional)**. A blank instance value uses its server metadata; an entered version must match the instance. Shared drop-ins require an exact version, such as `26.3`. Focus the field for its kind-specific guidance.

Use `a` **New**, `s` **Save**, `r` **Remove**, `p` **Preview**, or `q` **Back**. Leaving or switching locations with unsaved changes asks whether to discard them. Removal asks for confirmation and deletes configuration only, leaving destination files unchanged. Preview requires a saved location without unsaved edits and a selected build run. While editing text, shortcut letters remain ordinary text. A saved location can name an export directory, a managed instance, or shared drop-ins. **Machine** selects the computer of an instance or drop-ins.

Press `i`, or choose **Sources**, **Convert Gradle project** from the menu. Enter the project root containing `gradlew` and `build.gradle` or `build.gradle.kts`. Conversion displays detected targets and exact file changes before asking to write the declaration and scan the project. See [Declare a Gradle project](/servermultiplexor/13-project-builds#declare-a-gradle-project) for supported source layouts and custom declarations.

Each successful target automatically delivers compatible runtime artifacts to every saved directory and drop-ins location, including when it reuses verified artifacts. Saving a location enables delivery after subsequent successful targets; it does not deliver existing runs. APIs and libraries stay in the run. Delivery failures appear in the target output and dashboard, and the run fails while other builds and destinations continue.

Press `d` to deliver an existing run, retry delivery, or deliver to a stopped, unlocked instance. Choose a saved destination, review the delivery preview, and confirm before applying it. With no destinations, choose **Add destination** or **Back**.

The worker retains run state and logs when the view closes. Open the view again or use `projects status` to follow it. See [Project builds](/servermultiplexor/13-project-builds) for source snapshots, dependency ordering, artifact reuse, and delivery rules.

## Remote accounts and console

The connection card adds, selects, renames, repairs, rotates, and removes accounts. Enter the panel HTTPS origin once and keys through masked input. Multiplexor verifies keys before selecting an account and stores them in macOS Keychain, never command arguments or profile YAML. `ptlc_` and `ptla_` select Client/Application roles. A root-admin Client key can provide both API roles when administrative routes allow it; otherwise supply a separate Application key. First-server creation requires Servers read/write and Users, Nodes, Allocations, Nests, and Eggs read access.

Remote creation can use an existing configuration or a Panel egg, including on an empty panel. Cards show all advertised and bind allocations separately, with DNS A/AAAA results for resolvable aliases. Multiplexor does not infer upstream NAT mappings or treat private binds, node FQDNs, and public endpoints as equivalent.

Remote console has a persistent resource header, severity colors, Minecraft `§` formatting, prefix/noise trimming, and batched history rendering. Tab completes common/session commands, selectors, and player names learned from join, leave, login, and `list` output; repeat to cycle matches. Esc, Ctrl-C, or `:exit` returns immediately without stopping the server.

## Network display

Velocity networks appear as a `Velocity / <network>` parent and `├─`/`└─` backends with their own ports, state, and metrics. ASCII terminals use `|-` and `` `- ``. Select any row for instance actions; the selected panel shows network and route, and the **Primary** column marks the primary server of each type. Standalone rows remain separate. Focus and checks follow identities as the tree changes.

The **Networks** creator selects compatible stopped backends, an entry server, proxy port, and local or LAN access, then downloads Velocity or uses a local jar. Each network menu shows its join address, state, and proxy player count, distinguishing unavailable counts from zero. It offers lifecycle controls, proxy console, status, and configuration checks. See [Proxy networks](/servermultiplexor/09-proxy-networks) for membership and configuration rules.

## Update Multiplexor

**Check for updates** (`u`) runs while the dashboard remains usable. It shows checking, current, available-version, or retry status; failures expose the error. **UPDATE** asks to install, then reopens the same workspace and consumer. Development builds show **DEVELOPMENT BUILD** with rebuild guidance. The shortcut is inactive inside cards and details. See [Executable updates](/servermultiplexor/01-installation-and-updates#executable-updates).

[All Multiplexor documentation](/servermultiplexor)
