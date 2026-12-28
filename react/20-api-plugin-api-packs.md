---
title: "API - Plugin API Packs"
description: "Folder-backed community metric definitions for React"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "react"
editor: markdown
dateCreated: 2026-08-28T00:00:00.000Z
---

Plugin API packs add React metrics without Java code. Put each trusted `.toml` file in `plugins/React/plugin-apis/`.

## Install a pack

1. Review its target plugin, versions, sources, and `trusted` setting.
2. Copy it to `plugins/React/plugin-apis/`, or add it in React Web under **Plugins** > **API packs** (see below).
3. Run `/react plugin-api reload`.
4. Check `/react plugin-api status`.

Invalid edits leave the previous valid pack active.

## Minimal pack

```toml
schema = "react.plugin-api/v1"
id = "community.example"
version = "1.0.0"
name = "Example Metrics"
authors = ["Example Author"]
enabled = true
trusted = false
targetPlugin = "ExamplePlugin"
targetVersions = ["1.*"]

[[metrics]]
id = "players"
displayName = "Players"
kind = "gauge"
unit = "players"
source = "placeholderapi"
placeholder = "%example_players%"
```

Supported sources are:

- React integration metrics already published by the target plugin
- numeric PlaceholderAPI placeholders
- supported Oraxen queries
- public Bukkit event counters

Packs cannot call arbitrary fields or methods.

`targetVersions` patterns are matched against the `version` in the target plugin's `plugin.yml` or `paper-plugin.yml`. A pack that fails during collection is reported once in the console until it collects successfully again, and the remaining packs keep sampling.

Each metric becomes `plugin-api-<pack-id>-<metric-id>` and is available in monitors, history, React Web, and `%react_sampler.<id>%`.

Use `trusted = true` only for a pack you have reviewed. It allows source types with broader access.

## Manage packs in React Web

**Plugins** > **API packs** needs the Admin role. The table lists each pack with its target plugin, version, state and the number of metrics that report, such as "2 of 3". Packs with a problem come first; a file that failed to load has its own row with the reason. The arrow beside a pack unfolds its metrics, each with its sampler id, whether it reports or why not, its source and its samples.

- **New pack** opens an editor with a starting template. Select a row to open an installed pack in the same editor.
- **Check** has the server test the text and names the line of an error.
- **Install pack** saves a new pack to the server's pack folder, and **Save** an installed one. The server checks the text again. With a changed `id` the button reads **Install as a second pack**, or **Replace** if another pack has that id; replacing asks first.
- **...** has **Open a file**, **Save a copy**, **Discard** and **Delete**, which asks before it removes the pack from the server.
- **Copy folder path** in the **...** menu of the table copies the server's pack folder.
