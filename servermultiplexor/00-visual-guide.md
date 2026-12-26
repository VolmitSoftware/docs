---
title: "Multiplexor: Visual guide"
description: "Download Multiplexor, create a server, connect a panel, and keep the app updated"
published: true
date: 2026-12-26T00:00:00.000Z
tags: servermultiplexor, getting-started
editor: markdown
dateCreated: 2026-09-22T00:00:00.000Z
---

Multiplexor opens as a terminal dashboard. These screenshots show the actual application with example instances; release numbers and available actions can change between versions.

## 1. Download and open

Open the [latest release](https://github.com/VolmitSoftware/ServerMultiplexor/releases/latest) and expand **Assets**. Choose the archive for your system:

| System | Archive label |
|---|---|
| Apple Silicon Mac | `macos-arm64` |
| Intel Mac | `macos-x64` |
| Windows on Intel/AMD | `windows-x64` |
| Linux on Intel/AMD | `linux-x64` |
| Linux on ARM64 | `linux-arm64` |

![Release page with the macOS, Linux, and Windows archives under Assets](/servermultiplexor-assets/downloads.png)

Extract the archive into a writable workspace folder. In a terminal opened there, run `./multiplexor` on macOS/Linux or `.\multiplexor.exe` in Windows PowerShell. Compiled downloads do not need Dart. See [installation steps](/servermultiplexor/01-installation-and-updates#download-and-first-launch) for commands, Linux requirements, and source builds.

## 2. Read the dashboard

![Local tab with seven servers, and the readings, CPU graph, and console of the selected one](/servermultiplexor-assets/dashboard.png)

The **Local** tab lists every Plugin, Fabric, Forge, and NeoForge server with its type, state, port, and version. The panel below shows the readings and the console of the selected server. Move with the arrows and press **Enter**, or click the selected row, to open its actions. **Tab** switches between Local, Remote, and Projects. See the [dashboard layout and controls](/servermultiplexor/02-dashboard).

## 3. Create a server

Choose **New server** or press **n**, then pick the type, Minecraft version, name, sharing or isolation, and addons.

![New server menu with ten platforms and the age of each cached build](/servermultiplexor-assets/create-server.png)

The picker shows cached-build availability.

![New server form for Paper with the Minecraft version, name, and shared drop-ins setting](/servermultiplexor-assets/create-server-version.png)

**Isolated** keeps shared drop-ins, Iris packs, and operator data out of the new instance. After setup, select the server and choose **Start**. Its output appears in the console panel. **Esc** backs out of setup without submitting it.

## 4. Manage a server

![Card of a stopped server with its Run, Configure, Files, and Danger actions](/servermultiplexor-assets/server-actions.png)

Open a server card with **Enter** or a click on the selected row. Right-click a row for the same actions as a menu. Use **Runtime** for Java/heap settings, **Backups** for snapshots, and **Addons** for plugins or mods. Stop the server before changing addons or creating a backup. Dimmed actions are unavailable in its current state.

The card's **Update** updates that Minecraft server. **Check for updates** in the **Workspace** menu updates Multiplexor itself. See [local server commands](/servermultiplexor/03-local-servers) for the complete reference.

## 5. Connect Pterodactyl

Switch to **Remote** with **Tab**, then press **c** to open the connection manager. Select **Add connection** and enter an account label, the panel's HTTPS address, and an API key when prompted. Multiplexor verifies the account before loading its servers.

![Remote tab with the servers of an example panel, and the readings and console of the selected one](/servermultiplexor-assets/remote.png)

See [remote account setup](/servermultiplexor/05-remote-servers#accounts) for API permissions and credential storage. Remote profiling also needs [SSH access to the Wings host with Docker permissions](/servermultiplexor/06-remote-profiling); connecting the panel alone does not enable profiling.

## 6. Keep Multiplexor updated

Downloaded releases enable automatic updates by default. Opening the dashboard checks when due, installs a verified newer stable release, and reopens the dashboard. Successful checks are spaced six hours apart; failed checks can retry after fifteen minutes.

Press **u** to check immediately. When a release is available, the button shows **UPDATE** and its version; select it to review and confirm installation.

![Bottom of the dashboard with the button UPDATE v1.0.80](/servermultiplexor-assets/update-check.png)

Use `./multiplexor update auto off` to disable automatic updates, `update auto on` to enable them, or `update status` to inspect the setting. On Windows, use `.\multiplexor.exe`. Updates replace the application executable; worlds and workspace files stay in place. Source builds show **DEVELOPMENT BUILD** and rebuild through their launcher instead. See [all update controls](/servermultiplexor/01-installation-and-updates#executable-updates).

[All Multiplexor documentation](/servermultiplexor)
