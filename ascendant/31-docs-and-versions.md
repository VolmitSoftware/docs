---
title: Docs and versions
description: The /docs wiki search and /version release commands, their settings and how the wiki index refreshes
published: true
date: 2026-11-15T20:00:00.000Z
tags: ascendant, discord, commands, docs
editor: markdown
dateCreated: 2026-11-15T20:00:00.000Z
---

The **Docs and versions** module adds two server commands: `/docs` searches the wiki and links to the matching page or section, and `/version` shows each plugin's latest release, beta build and supported versions. The module and each command start turned off.

## Commands

| Command | Options | Answer |
| --- | --- | --- |
| `/docs` | `query` (required, up to 100 characters), `plugin`, `share` | The best match with a short excerpt and an **Open this section** or **Open this page** button, then up to four more matches under **Also matching**. |
| `/version` | `plugin`, `share` | Without `plugin`, one line per plugin with its release, Minecraft versions, modded release and beta build. With `plugin`, a card with the latest release and when it was sent, Minecraft and Java versions, supported server software, the latest beta and the product's download links. |

- Answers are visible only to the member who ran the command. `share: True` posts the answer in the channel instead.
- `query` and `plugin` suggest matches as you type. Choosing a `query` suggestion opens that exact page or section.
- `/docs` prefers pages from a plugin named in the query, and lists API pages lower unless the query includes "api".
- When nothing matches, `/docs` says so and links to the wiki home. Until the first index is built it asks members to try again in a few minutes.
- Both commands are registered whenever the bot starts. A turned-off command answers privately that it is turned off.

## Settings

Open **Community > Docs and versions** as an owner or administrator. Viewing needs View permission and changes need Configure permission.

| Setting | Default | Meaning |
| --- | --- | --- |
| `/docs` wiki search | Off | Turns `/docs` on or off. |
| Wiki address | `https://docs.volmitsoftware.com` | The `https://` address links point to. It cannot contain a query or `#` part. |
| GitHub repository | `VolmitSoftware/docs` | The public repository the wiki syncs with, as `owner/name`. |
| Branch | `master` | The branch the wiki publishes. |
| Refresh every | 60 minutes | How often the index is rebuilt, from 15 to 1440 minutes. |
| `/version` | Off | Turns `/version` on or off. |
| Show beta builds | On | Adds the latest beta build to `/version` answers. |

The page also shows the index's page and plugin counts, last update, last check and commit, a **Refresh index now** button, a **Try a search** box that runs the same search as `/docs`, and a preview of the `/version` data. Turning the module off in **Modules** turns off both commands.

## Wiki index

- The dashboard downloads the repository's branch archive from GitHub and indexes every Markdown page except pages with `published: false` and repository files such as `README.md` and `AGENTS.md`.
- Each page is split into sections at its headings. Section links use the wiki's own heading anchors.
- The index refreshes on the **Refresh every** interval while the module runs automatically. Pausing automation in **Modules** stops refreshes, and `/docs` keeps answering from the last index.
- Saving a new repository or branch, or turning `/docs` on, starts a refresh. **Refresh index now** starts one at any time.
- When a refresh fails, `/docs` keeps the last good index and the module health shows the error. While the saved repository or branch differs from the indexed one, a failed refresh is retried every 5 minutes.
- The archive may be up to 64 MB. The repository must be public.

## Version data

- Releases come from the release history recorded by **Release updates**. A plugin without a recorded release shows **No release announced yet**.
- Minecraft, Java and server software come from the compatibility recorded with the release.
- Beta builds appear when beta testing is on for that plugin, it has a published current build, and **Show beta builds** is on.
- Only enabled products appear, in alphabetical order, with each product's emoji from **Products**.
- Download links come from the product's store links in **Products**.
- The list without `plugin` stops when the Discord message is full and says how many products it left out.
