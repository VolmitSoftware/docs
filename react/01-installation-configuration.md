---
title: "Installation & Configuration"
description: "Install React, configure automatic reloads, connect React Web, and uninstall React"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "react"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

| Platform | Minecraft | Java | Jar |
|---|---|---|---|
| Paper, Purpur, Leaf, Folia, Canvas, Spigot | 26.1.2, 26.2, 26.3, 26.4.1 | 25 | CraftBukkit |
| Velocity, BungeeCord | Proxy with separate backend installations | 25 | CraftBukkit |
| Fabric, Forge, NeoForge | 1.20.1 | 17 | Matching loader. NeoForge uses the Forge jar at this version |
| Fabric, Forge, NeoForge | 1.21.1 | 21 | Matching loader |
| Fabric, Forge, NeoForge | 26.1.2, 26.2, 26.3, 26.4.1 | 25 | Matching loader |

Spigot has [reduced feature support](/react/14-nms-bridges-platform-notes#spigot-servers). Download the jar for your Minecraft version and loader from the [React distribution workflow](https://github.com/VolmitSoftware/React/actions/workflows/react-distributions.yml).

## Install

Install the selected distribution jar as the only React jar. Each build automatically selects the smaller ordinary or XZ package. If it selects XZ, startup verifies and extracts the bundled runtime to `plugins/React/cache/runtime/`, which must be writable. Later starts reuse the verified cache. Extraction needs no network access. Downloads for other libraries and language files still apply.

1. Put the CraftBukkit jar in `plugins/` for a Bukkit server or proxy. Put a loader-specific jar in `mods/` for a modded server or client.
2. Start the server once. React initializes its command system and creates the default configuration files.
3. Grant `react.use` for monitoring or `react.admin` for delegated administration. Server operators and the console already have administrative access.
4. To connect [React Web](https://react.volmitsoftware.com/), run `/react web pair` and [open the link](#pairing). No port has to be opened: the page reaches the server through [the relay](#the-relay) or its [own address](#the-direct-way).

PlaceholderAPI and the other Volmit plugins are optional.

To update React, stop the server, replace its jar, and restart. Keep `plugins/React/` in place. Saved metric history carries over.

Starting with React 2.3.0, staff who previously administered React through `react.use` need `react.admin` for those commands. Keep `react.use` on accounts that use the native React client. On a fresh install, React Web listens on loopback and the entity trimmer starts disabled. Existing `listenAddress` and entity trimmer settings are preserved.

If you previously delegated `react.use`, review existing pairings with `/react web tokens` and revoke any grants you did not authorize.

## Files

| Path | Purpose |
|---|---|
| `react.toml` | Global settings |
| `web.toml` | React Web connection and security |
| `core/*.toml` | Controllers such as history, maps, and hot reload |
| `feature/*.toml` | Feature settings |
| `tweak/*.toml` | Tweak settings |
| `action/*.toml` | Action settings |
| `sampler/*.toml` | Metric settings |
| `plugin-apis/*.toml` | Third-party metric packs |
| `languages/en_US.toml` | Complete editable English catalog, created on startup if missing and merged with new messages after a React update |
| `languages/<locale>.toml` | Editable repository catalog, downloaded when selected if missing, or a custom language |
| `languages/.upstream/` | Pristine repository copies and check state React uses to merge translation updates; managed by React, not for editing |
| `languages/language-preferences.properties` | Per-player locale choices |
| `history/` | Saved metric history |
| `snapshots/` | Saved profiles and heatmaps |

## Global settings

| Key | Default | Purpose |
|---|---:|---|
| `language` | `en_US` | Message language |
| `metrics` | `true` | Enable anonymous bStats metrics; changes apply automatically |
| `updateNotifications` | `true` | Check React's stable GitHub releases for shared update notices and `/volmit plugins updates`; changes apply automatically. See [Update notifications](/volmlib/api/github-releases) |
| `integrationSnapshotMaxMetrics` | `65536` | Maximum distinct metrics retained for snapshot consumers, clamped to 1–65536. A changed limit clears the snapshot cache on the next collection cycle |
| `verbose` | `false` | Additional operator logs |
| `debug` | `false` | Debug diagnostics |
| `slowTickLogMode` | `BLAME` | `OFF`, `BLAME`, `SHORT`, or `DETAILED` slow-tick reports |
| `customColors` | `true` | Colors in monitors |
| `integrationSecretsEnabled` | `false` | Activate secret Iris and Adapt integrations; changes apply automatically |
| `unsafeBytecode` | `false` | Allow live bytecode instrumentation attachment; detaching requires a server JVM restart |

React watches configuration and language files whenever the plugin is enabled. Save changes to apply them automatically, including feature, tweak, action, sampler, global, and web settings. Invalid configuration files leave the previous working settings active. React's own translation updates and the `languages/.upstream/` directory are not treated as file edits. Language catalogs use the per-message and file-level fallback rules in [Localization](/react/13-localization).

Changing `metrics` starts or stops anonymous bStats reporting without a restart. Setting `unsafeBytecode = true` can attach React's general ByteBuddy agent while the server is running. Attached instrumentation remains until the server JVM restarts. Set `unsafeBytecode = false` before restarting to prevent the general agent from attaching again; versioned NMS features can still attach their own instrumentation when activated.

If React reports that a task or ticker did not stop during a reload, restart the server.

## Metric history

`core/history.toml` controls saved graphs.

| Key | Default | Purpose |
|---|---:|---|
| `enabled` | `true` | Record history |
| `liveCaptureIntervalMs` | `500` | Live sample interval |
| `rawRetentionHours` | `48` | One-second history |
| `tenSecondRetentionDays` | `14` | Ten-second history |
| `minuteRetentionDays` | `180` | One-minute history |
| `fifteenMinuteRetentionDays` | `730` | Fifteen-minute history |
| `maxQuerySeries` | `16` | Metrics allowed in one query |
| `maxQueryPoints` | `4096` | Points allowed per metric |

Set a retention value to `0` or lower to keep that tier indefinitely. One-hour history is always retained.

Each one-second history point aggregates every available live capture in that second, including its minimum and maximum. Sources can refresh more slowly than live capture. Source timestamps show when the underlying reading changed. Saved readings without source timestamps or measurement metadata retain unknown values for those fields.

## Runtime telemetry

`core/runtime-telemetry.toml` controls Folia regional readings and selective JFR event summaries. Changes apply automatically.

| Key | Default | Purpose |
|---|---:|---|
| `regionalEnabled` | `true` | Sample Folia region TPS at cached player locations |
| `playerAnchorsPerRefresh` | `64` | Player locations sampled each second; clamped to 1–512. Observations expire after five seconds |
| `jfrEnabled` | `false` | Enable bounded JFR event summaries |
| `jfrSlowThresholdMs` | `10` | Minimum JVM file IO, monitor entry, monitor wait, and thread park duration; clamped to 1–1000 ms. Generation stages have no duration threshold |

The JFR recording uses 30-second and 64-MiB retention limits. It records selected event types without stack traces. Published summaries contain no file paths or peer addresses. Reducing the slow-event threshold produces more events. Unsupported event types remain unavailable. See [Samplers & Metrics](/react/10-samplers-metrics#jfr-event-summaries) for units and coverage.

## Event instrumentation

`core/event.toml` controls how React measures event-handler time. While instrumentation is installed, React wraps every registered Bukkit listener and feeds `event-time`, `events-listeners`, `event-handles-per-tick`, the `plugin-<name>` cost samplers, and the plugin event impact maps.

| Key | Default | Purpose |
|---|---:|---|
| `instrumentation` | `ON_DEMAND` | `ON_DEMAND` installs the wrappers only while something reads event data; `ALWAYS` keeps them installed for continuous plugin-cost history; `DUTY_CYCLE` behaves like `ON_DEMAND` and additionally opens a measurement window every period |
| `samplerActivityWindowMS` | `15000` | Time after the last event-data read before `ON_DEMAND` and `DUTY_CYCLE` remove the wrappers |
| `dutyCycleOnMS` | `5000` | Length of each periodic measurement window in `DUTY_CYCLE`; limited to the period |
| `dutyCyclePeriodMS` | `60000` | Time between the starts of periodic measurement windows in `DUTY_CYCLE`; at least 1000 ms |

Monitors that display an event sampler, visible map graphs, and visible plugin impact maps read event data. Other readers include PlaceholderAPI and Gloss placeholder lookups, connected React Web sessions, and the live snapshot endpoint. Stored metric history does not count as a reader.

In `ON_DEMAND`, React installs wrappers at the next read and removes them after `samplerActivityWindowMS` passes without a read. React also removes wrappers when it disables or reloads. While nothing reads event data, `ON_DEMAND` adds no event cost. History records gaps for event and plugin-cost samplers during that time.

Set `instrumentation = "ALWAYS"` to record continuous plugin-cost history, including lag spikes while nobody watches the metrics. This adds a small per-handler timing cost to every event.

## React Web

[React Web](https://react.volmitsoftware.com/) shows and controls your servers from a browser. It opens on **Pair a server** while no server is saved, on **Now** with one server, and on the **Servers** table with several. The paired servers, their names and tags, the alert limits and the settings stay in the browser.

### Pairing

Pairing gives one browser a token for one server. Run on the server, in game or from the console:

```none
/react web pair [label=] [role=viewer|operator|admin] [scopes=a,b] [expires=7d]
```

In game the reply is one line, "Link ready. Open it within 10 minutes", with **[Open React Web]**, which opens the link, **[Copy]**, which copies it, and **[Revoke]**, which puts the revoke command in your chat box; revoking before the link is opened cancels it. The console prints the link itself and a second line with the scopes, lifetime and token id. Open the link within 10 minutes; it works once. React Web's own console never shows the link's code. If a browser cannot use the link (its address is not in `allowedOrigins`, or the link expired), the player who made the link gets a chat line saying so and the server log says it once.

The link opens **Pair** with the name of the server (`serverName` in `web.toml`, else the first line of the MOTD, else the server folder name):

| Field | Meaning |
|---|---|
| **Allows** | What React Web may do on this server with the link |
| **Link** | Until when the link works |
| **Remember this browser** | On by default: every tab of this browser stays paired. Turn it off on a shared computer; the pairing then ends with the tab |
| **Details** | The **Fingerprint**, which must match `/react web status`, the **Direct** and **Relay** addresses, the **Browser name**, which `/react web tokens` shows, and the **Link name** |

**Pair** exchanges the link for a token and opens the server's **Now** page. **Cancel** returns to the link field. React Web removes the link's code from the address bar once it has read it.

To use a link that you copied, select **+** beside **Servers** and paste the whole link into **Pairing link** on **Pair a server**.

A pairing lasts as long as it is used: it ends after `tokenDays` (7 days) without use, or the `expires=` time without use. Each request and each open live view counts as use. Tokens, the server identity and its fingerprint survive restarts; a link not opened yet does not.

When pairing fails, the form says what happened and what to do next:

| Message | Next step |
|---|---|
| "This link was already used.", "This link expired.", "This link was revoked." or "The server does not know this link." | Run `/react web pair` again and use the new link |
| "This is not a pairing link." | Copy the whole link from the console or chat |
| "A different server answered." | Run `/react web pair` on the server you want and use that link |
| "The server does not accept this page's address." | Add the address that the form shows to `allowedOrigins` in `plugins/React/web.toml`, then select **Pair** |
| "The server did not answer." | Check that the server and React are running, then select **Pair** |
| "The browser blocked the connection to your server." | Allow local network access if the browser asks. If the link has only a plain `http://` address, turn on [the relay](#the-relay) or set up an [HTTPS address](#the-direct-way), then make a new link |
| "The server is busy." | Wait a few seconds, then select **Pair** |

When three days or less remain and the server is not connected, a line under the toolbar says when the pairing ends. A server whose pairing ended has a lock in the side column, and each of its pages shows the pairing form with the command to run, which has the role that the pairing had. The new link pairs the same entry and keeps its name and tags. Pairing a server that is already listed works the same way: each server is listed once.

| Option | Default | Meaning |
|---|---|---|
| `label=` | None | A name shown in `/react web tokens` |
| `role=` | `operator` | `viewer` reads, `operator` also switches features, tweaks and safe actions, `admin` can do everything including the console |
| `scopes=` | `read,op:execute` | What the token may do, instead of a role; list `read` and any of `op:execute`, `admin`, `console:read`, `console:execute` |
| `expires=` | `tokenDays` from `web.toml` (7 days) | How long the pairing lasts without use, as a number with `d`, `h` or `m`, such as `12h`. Each use starts it again |

Treat an admin pairing like console access. See [commands](/react/02-commands-permissions#react-web-w) for what each scope allows.

### Managing tokens

| Command | Effect |
|---|---|
| `/react web status` | State, listener address, relay, tokens, open links and sockets, then the fingerprint. `relay waits for the first pairing` means that the server has not contacted the relay |
| `/react web tokens` | Each token's id, label, role or scopes, expiry, last use, the browser it paired from and its open sockets |
| `/react web revoke <token>` | Revoke a token, or `all`. Its live views close at once and its next request is refused. A link not opened yet is cancelled the same way |

To remove a server from this browser, select **Edit** beside it in the side column, then **Forget server**. React Web removes the server and its token at once and shows a notice with **Undo** for ten seconds. Forgetting a proxy also forgets the servers behind it.

When the notice has gone, the pairing ends on the server too. If the server does not answer then, or if you close the page while the notice shows, the server keeps the pairing until it ends by itself without use. To end it sooner, run `/react web tokens` and `/react web revoke <token>`.

### Connecting the server

React Web reaches a server in two ways: through the relay, which is on by default, and at an address of the server's own. A pairing link carries the ways that are set up. React Web tries them at the same time and uses the first one that proves to be the paired server. When a connection drops, it takes the other one. When the server or the relay restarts, an open page connects again by itself.

A browser keeps the addresses from the link it paired with. After you change `advertisedUrl` or the relay's `url`, pair it again.

#### The relay

The server connects out to the relay, and the page connects to the same relay. This works behind NAT and on hosts that allow no inbound ports. The server first contacts the relay at the first `/react web pair`, then at every start while a browser is paired. A server that nobody pairs never contacts it.

```toml
[relay]
enabled = true
url = "wss://gloss-relay-437930007071.us-central1.run.app/react"
```

VolmitSoftware runs this relay on Google Cloud, for React Web and for the editors of Gloss, Animus and Iris.

- **What it can read.** The encrypted connection ends at the relay, so whoever runs it can read what passes through: metrics, console lines, settings, commands and the token of the browser.
- **What it keeps.** The relay stores no messages and no tokens, and its own log holds only counts and reasons. Google Cloud logs the addresses that connect.
- **What it cannot do.** It cannot pose as a server that is not connected to it. Before React Web sends the link's code or a token through the relay, the server signs a random challenge with its key, and React Web checks the signature against the key in the link.
- **Limits.** An open page uses one connection for each paired server that it reaches through the relay. The relay accepts 256 of them from one internet address.

To keep the traffic away from this relay, set `enabled = false` and use the direct way, or run the relay yourself. Its program and instructions are in [`editor-relay` in the VolmLib repository](https://github.com/VolmitSoftware/VolmLib/tree/master/editor-relay). Set `url` to its `wss://` address with `/react` at the end, such as `wss://relay.example.net/react`.

#### The direct way

The server listens on `127.0.0.1:9696`, which only a browser on the same computer reaches. For other browsers, put a reverse proxy with HTTPS in front of the listener and set `advertisedUrl` to its public `https://` address. If the proxy runs on another host, set `listenAddress` to a private address that it can reach.

While the relay is on, a link carries the direct address in two cases: `advertisedUrl` is set, or the player who runs the command plays on the server's own computer. With the relay off, every link carries it.

Only pages from `allowedOrigins` may use the listener. The hosted React Web is allowed by default. A page from another origin is refused, and React Web names the setting to change. Requests through the relay do not need an entry; the relay has its own list of pages.

#### Servers behind a proxy

Pair React Web with a Velocity or BungeeCord proxy that runs React, and the servers behind it appear under it without a pairing of their own. Run `/react network join` in the proxy's console and copy the `networkProxyUrl` and `networkSecret` it prints into `web.toml` on each backend. The proxy must reach each backend's listener.

### Web settings

`web.toml` applies when it is saved. Existing live connections close during reconfiguration and clients reconnect; tokens and the server identity are kept. Invalid input or a failed reconfiguration restores the previous working configuration and reports the failure in the server console.

| Key | Default | Purpose |
|---|---:|---|
| `listenerEnabled` | `true` | Run the web listener. Pairing and the relay need it too |
| `listenAddress` | `127.0.0.1` | Interface for the HTTP listener. Use a specific private address when a trusted peer on another host needs access |
| `port` | `9696` | Preferred port |
| `advertisedUrl` | empty | Public direct address a pairing link carries |
| `allowedOrigins` | the hosted React Web | Browser origins that may use the listener: `scheme://host[:port]`, plain `http` only on loopback |
| `appUrl` | `https://react.volmitsoftware.com` | The React Web that pairing links open |
| `serverName` | empty | Name React Web shows; empty uses the MOTD, else the server folder name |
| `tokenDays` | `7` | Days a pairing lasts without use |
| `requireTokenForReads` | `true` | Require authentication for read endpoints |
| `networkProxyUrl` | empty | On a backend: the React address of its proxy |
| `networkSecret` | empty | The key shared by the proxy and its backends. React on the proxy writes one at its first start |
| `networkServerName` | empty | On a backend: its name in the proxy's server list; empty finds it by its game port |
| `profilerIntervalMs` | `10` | Time between [profiler](/react/10-samplers-metrics#profiler) samples when a start names none; 1–1000 ms |
| `profilerMaxSeconds` | `600` | Seconds before the profiler stops itself when a start names no limit; 1–3600 |
| `snapshotRetention` | `50` | Profile and heatmap snapshots kept, 1–1000. A new one past the limit deletes the oldest |

The table `[relay]` in the same file:

| Key | Default | Purpose |
|---|---|---|
| `enabled` | `true` | Connect to [the relay](#the-relay) and name it in pairing links |
| `url` | the relay of VolmitSoftware, shown above | Address of the relay: `wss://`, without `/agent` at the end |

React's direct listener is HTTP only.

### Finding your way

The side column lists the paired servers. Each row shows the server's state, its last minutes of tick time and its TPS; a proxy shows its players and has the servers behind it below. Below the list are the pages of the selected server:

| Group | Pages |
|---|---|
| **Monitor** | [Now](#now), [Metrics](/react/10-samplers-metrics#metrics-in-react-web), [Map](/react/05-features-maps-overlays#map-in-react-web), [Profiler](/react/10-samplers-metrics#profiler) |
| **Operate** | [Console](/react/09-actions-catalog#console-and-actions-in-react-web), [Plugins](/react/10-samplers-metrics#plugin-cost) (**Mods** on a mod server), [Tuning](#tuning) |

**Map**, **Plugins** and **Tuning** are disabled on a proxy. On a phone the side column opens with the button at the start of the toolbar.

**Search** in the toolbar (`Ctrl+K`; on a Mac, use `Cmd` for `Ctrl` in every shortcut) finds servers, pages, metrics, features, tweaks, actions, plugins and settings. Type two block coordinates, such as `120 -340`, to open that place on the map. `F1` lists all keyboard shortcuts.

The panel on the right shows the details of what you select. `Ctrl+J` or the last button of the page header hides it.

A line under the toolbar reports critical alerts, servers that do not answer, ended pairings and unsaved changes, each with a button that leads to it.

A control that your role does not allow is disabled and names the role it needs. The footer shows your role on the server and the connection. **In use** in the server's details says whether it is direct or goes through the relay.

| Connection | Meaning |
|---|---|
| **Online** | The server answers |
| **Checking** | React Web waits for an answer |
| **Not reachable** | The server does not answer. Its last values stay, dimmed. **Try now** asks at once |
| **Pairing ended** | The token expired or was revoked. Pair again |
| **Another server answered** | A different server uses the saved address. It gets no token |

### Now

**Now** says whether the server runs well and what to do if it does not. Its header reads **Healthy**, or **Warning** or **Critical** with the time it has lasted. The next row has TPS, tick time, players and heap in use; select one to open it in **Metrics**.

- **Problems** lists the values past their [alert limit](#settings) and the server's open [incidents](/react/12-incident-mode-playbooks#structured-incident-history), critical ones first.
- **Tick time** draws the chart with P50, P95, P99 and its limit, and marks each incident.
- **Earlier** lists resolved incidents and acknowledged alerts.

Select a problem to see its last hour, **Cause**, **Where**, **What to do**, **What React did** and **Evidence** in the panel, as far as the server knows them. **Show on map** opens the chunk. The actions under **What to do** fit the problem; one marked **Destructive** needs the Admin role and asks before it runs.

**Acknowledge** (`A`) takes an alert off the list. It returns when the value recovers and goes past its limit again. While no problem is selected, the panel shows the incident score with its contributing factors. **Copy a report** in the **...** menu copies the state, the values and the problems as text.

On a proxy, **Now** lists the servers behind it with their state, version, address, loader, platform, last contact, players, latency, TPS, tick time and heap in use.

### Tuning

**Tuning** changes React on the selected server.

- **Features and tweaks** lists every feature and tweak by category. **On** and **Off** act at once and can be undone. The filter shows only features, tweaks, governors, what is on, what is off, or what you changed in this visit, and the **...** menu turns everything shown on or off. Open a row to edit its settings.
- **Preset** applies **Off**, **Light**, **Balanced** or **High**. It lists the features that change and asks first, because it cannot be undone. It needs the Admin role.
- **Worlds** shows the state of each world and its **Budget**, **Panic** and **Release** limits for [per-world tick budgets](/react/06-features-governors-mechanics#per-world-tick-budget).
- **Configuration** edits `react.toml`. Changes need the Admin role.

React Web sends changed settings, limits and configuration together when you select **Save** (`Ctrl+S`). **Discard** drops them.

### Servers and alerts

**All servers** in the side column opens two tabs.

**Servers** has a row for each server, those with a problem first. The counts in the header, such as "1 critical" or "1 not reachable", narrow the table to those servers. **Compare** ranks the servers by one metric, best first; for tick time, memory, incident score, GC time and ping the lowest value ranks first, and servers that read the same share a rank. **Tag** narrows the table once a server has tags. Select a row to open the server.

**Edit** in a row opens the **Details**, where you change the name and the tags and see the address, the path in use, the role, when the pairing ends unless you use it, and the fingerprint. **Pair again** and **Forget server** are there too.

The table also has the role and the path of each server. The **...** menu has **Import connections**, which replaces the saved servers, **Export connections** and a command to forget all servers. The exported file contains access tokens: keep it private.

**Alerts** lists the open alerts of every server, with filters for severity and server. Select one to open it on that server's **Now**. **Acknowledge** moves it to **Acknowledged**, where **Open again** brings it back. The **...** menu acknowledges every alert that the filters show.

### Settings

The gear in the toolbar opens **Settings**. They apply to this browser and to every server in it.

| Setting | Default | Meaning |
|---|---|---|
| **Theme** | Match system | Match system, Light or Dark |
| **Language** | The browser's | See [Localization](/react/13-localization#react-web-locale-selection) |

**Alert limits** decide when a value counts as a problem on every page:

| Limit | Default |
|---|---:|
| TPS, warning below | `18` |
| TPS, critical below | `10` |
| Tick time, warning above | `50` ms |
| Incident score, warning above | `50`; critical from `70` |
| GC time, warning above | `15` % |
| Ping p95, warning above | `200` ms |
| Heap in use, warning above | `90` % |

A limit is saved with Enter or when you leave the field. The arrow beside a changed limit restores its default.

## Language

Use `/react language` (alias `/react languages`) for a personal choice or `/react language server` for the default in `react.toml`. Edit messages directly in `languages/<locale>.toml`; React creates English on startup and preserves existing catalogs. Generated English and repository catalogs include formatting instructions and a comment reference explaining each variable in the catalog's language. Run `/react language update` to merge the latest repository translations into installed catalogs. See [Localization](/react/13-localization).

## Uninstalling

React keeps its configuration, metric history, React Web pairings, and per-player settings in `plugins/React/`. Mob stacks leave state on entities in your worlds, so let React expand them before you remove it. React restores the AI and awareness it disabled before entities unload and during normal shutdown, preserving states that were already disabled.

> Deleting `plugins/React/` erases saved metric history, incident records, and React Web pairings. Copy `history/` and `diagnostics/profiles/` first if you want to keep them.
{.is-warning}

### Before removing the jar

1. Set `enabled = false` in these files under `plugins/React/feature/`. Each change applies on save.

| File | Effect |
|---|---|
| `mob-stacking.toml` | Splits loaded stacks back into separate mobs |
| `adaptive-entity-sleep.toml` | Wakes the mobs this feature paused or put to sleep |
| `dynamic-activation-range.toml` | Wakes the mobs this feature paused |
| `random-tick-governor.toml` | Restores each world's random tick speed |

2. Keep React running while players visit the areas they use. React does not force chunks to load. Stacks in unloaded chunks expand when their chunk next loads with React installed. Saved pause and sleep markers from an interrupted shutdown are also cleared as their entities load.
3. Run `/react web revoke all`, then in every browser that paired with this server select **Edit** beside the server and **Forget server**. React Web keeps server profiles and tokens in the browser.

### Remove React

1. Stop the server and delete `React v<version> [CraftBukkit] 26.1.2-26.4.1.jar` from `plugins/`. React has no proxy plugin or client mod.
2. Delete `plugins/React/`. It holds the configuration, language files and per-player language choices, metric history, incident records, per-player settings, the React Web server identity and tokens in `web/`, captured profiles, benchmark results, diagnostic reports, the runtime cache, and downloaded libraries.
3. Remove `%react_…%` placeholders from other plugins' configuration. Without React, PlaceholderAPI leaves them unreplaced.
4. Leave `plugins/bStats/` in place unless no remaining plugin on the server uses bStats. That folder is shared.

### What remains

| Leftover | Without React |
|---|---|
| Mob stacks (`react:react-stack-count`) | Each stack is one mob, and the rest of its count is gone. A stack label React applied stays as the mob's name |
| Pause markers (`react:react-paused`) saved during an interrupted shutdown | AI remains disabled if React cannot restore the entity before removal. Use the first command below |
| Sleep markers (`react:react-dozing`) saved during an interrupted shutdown | Awareness remains disabled if React cannot restore the entity before removal. Use the second command below |
| Purge countdown names (`react:react-killer-countdown`) | The countdown stays as the mob's name. Use the third command below |
| React map items, including copies in item frames | Ordinary filled maps. They do not show React data. Discard them |
| Dropped-item bundles with the lore `REACT SUPER STACK` | Ordinary bundles that hold the merged items. Pick them up and empty them like any bundle |
| `minecraft:random_tick_speed` game rule | React restores it when the governor turns off or the server stops normally. If the server stopped abnormally while the governor was engaged, the reduced value stays saved in that world; set it back to your value. The vanilla default is `3` |
| Other data under the `react` namespace on entities, such as entity protection claims | Inert. The server keeps it, but nothing reads it |

These commands repair mobs that are loaded when you run them:

```none
/execute as @e[nbt={BukkitValues:{"react:react-paused":1b}}] run data merge entity @s {NoAI:0b}
/execute as @e[nbt={BukkitValues:{"react:react-dozing":1b}}] run data merge entity @s {"Bukkit.Aware":1b}
/execute as @e[nbt={BukkitValues:{"react:react-killer-countdown":0b}}] run data remove entity @s CustomName
```

### Starting fresh

1. Stop the server.
2. Delete `plugins/React/`.
3. Start the server with the React jar in `plugins/`. React creates default configuration and a new React Web server identity.
4. In React Web, select **Edit** beside the old server and **Forget server**, then pair again with `/react web pair`.

Entity leftovers listed under What remains stay in the world. A reinstalled React reads stored stack counts again and, with `mob-stacking` disabled, splits those stacks as their chunks load.
