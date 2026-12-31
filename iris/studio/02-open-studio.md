---
title: "Iris Studio: Open Studio"
description: "Use Iris Studio in the browser or install the app for macOS, Windows or Linux, and move projects between computers"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, install, desktop"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

Studio runs in your browser and as an app for macOS, Windows and Linux. Both look the same and open the same projects. Start with the browser, and get the app when you want to see the finished land before you go to a server.

## In the browser

Open [iris.volmitsoftware.com](https://iris.volmitsoftware.com). There is nothing to install and no account.

Any current desktop browser works, for example Chrome, Edge or Safari. Studio uses two things that a browser can switch off:

| What | What for | Without it |
|---|---|---|
| Site data (cookies and storage) | Keeps your projects and the block pictures | You can work, and the project is gone when you close the page |
| WebGL 2 | Draws the 3D land with the graphics card | Studio draws it with the processor. The picture can get coarser while you turn the land |

Studio stores your projects in this browser, on this computer. They are not on a website. Another browser on the same computer has a list of its own.

> Clearing the site data of your browser also deletes your projects. Save a ZIP of everything you want to keep.
{.is-warning}

### Private windows

A private or incognito window deletes everything when you close it, including your projects. Some browsers also refuse to store anything there. Studio then tells you:

![The message Draft save failed and the Unsaved button in the bottom bar](https://media.volmitsoftware.com/iris-assets/studio/learn/private.webp)

| | Name | What it does |
|---|---|---|
| 1 | The message | Appears when the browser did not store the project |
| 2 | **Unsaved** | Opens **Unsaved draft**, with **Retry save** and **Save recovery ZIP** |

Click **Unsaved**, then **Save recovery ZIP**, and open that file later with **Open ZIP** in a normal window.

## As an app

The app contains Iris itself. It shows the finished land instead of a sketch, and it can generate a whole area as a trial. The downloads are on the [releases page](https://github.com/VolmitSoftware/iris-studio/releases) of Iris Studio. Open the top entry and look under **Assets**. If the page has no download for you, use Studio in the browser.

| Computer | File |
|---|---|
| Mac with an Apple chip, macOS 12 or later | `iris-studio-macos.dmg` |
| Windows, 64-bit | `iris-studio-windows.zip` |
| Linux, 64-bit, with GTK 3 | `iris-studio-linux.tar.gz` |
| Any browser, without the internet | `iris-studio-web.zip` |

### macOS

1. Open `iris-studio-macos.dmg`.
2. Drag **Iris Studio** onto **Applications**.
3. Eject the disk image and open **Iris Studio** from Applications.

macOS does not know the app and may stop the first start. If it does, open **System Settings**, choose **Privacy & Security**, scroll down to the message about Iris Studio and click **Open Anyway**. You do this once for each version.

### Windows

1. Right-click `iris-studio-windows.zip` and choose **Extract All**. Do not start the app from inside the ZIP.
2. Open the folder `iris-studio`.
3. Double-click `iris_studio_desktop.exe`.

Windows may show a blue window that says it protected your PC, because it does not know the app. Click **More info**, then **Run anyway**.

Keep the whole folder together. The app needs the folder `engine` beside it.

### Linux

1. Unpack `iris-studio-linux.tar.gz`.
2. Start `iris_studio_desktop` in the folder `iris-studio`.

```bash
tar -xzf iris-studio-linux.tar.gz
./iris-studio/iris_studio_desktop
```

### The browser version without the internet

`iris-studio-web.zip` holds the browser version for a computer without a connection. Unpack it, keep all files together and open `index.html`. Block pictures need the internet once. Until they are there, blocks have plain colors.

## Updates

The browser version updates itself when you open the page. If the website changes while you work and Studio cannot load a part of itself, it shows **Reload**. Click it and go on. Your projects stay.

The app does not update itself. Download the newer version from the [releases page](https://github.com/VolmitSoftware/iris-studio/releases) and replace the old one. Your projects are kept in another place, so replacing the app does not touch them.

The start page shows your version at the bottom left. Use the Iris version with the same number on your server.

![Iris Studio 5.0.0 / Minecraft 26.4.1](https://media.volmitsoftware.com/iris-assets/studio/learn/version.webp)

## Browser or app

| | Browser | App |
|---|---|---|
| Every design step, page and setting | Yes | Yes |
| Map and 3D land | The land where Iris puts it, with sketched rivers, trees and plants | The finished land, made by Iris |
| Templates, history, undo | Yes | Yes |
| Save and open ZIP files | Yes | Yes |
| Open a pack folder | As a copy | As a [linked folder](/iris/studio/73b-linked-folder) that stays the same as the project |
| Save the pack as a folder | No | **Export pack folder** |
| Compile the pack into one `.iris` file | No | **Compile .iris** |
| Save as a Minecraft datapack | No | **Minecraft datapack** |
| Let Iris check the whole pack | No | **Validate with Iris** |
| Generate a whole area as a trial | No | [**Iris checks**](/iris/studio/65-pregeneration) |
| [Pair a server](/iris/studio/70-connect-server) | Yes | Yes |
| Let other programs edit a project | No | **Agent access (MCP)** |
| Put a picture into a window of its own | Yes | On macOS |

You can also use both together. The browser shows the finished land while the app runs on the same computer with the same project open. [Desktop app](/iris/studio/73-desktop-app) explains how to pair them.

## Block pictures

Studio does not contain the pictures of Minecraft's blocks. It loads them from Mojang the first time and keeps them on your computer. Until then blocks have plain colors.

If the bottom bar shows **Textures offline**, Studio could not load them. Studio tries again by itself, first after five seconds and later every five minutes. To try at once, click it and choose **Retry**. In the app you can also click **Choose resource pack** and pick a resource pack ZIP from your computer.

## Move a project to another computer

Studio does not send your projects anywhere. You carry them over as a ZIP. This also works between the browser and the app.

<div class="studio-demo">
<p><strong>Take a project along</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/learn/move-editor.webm" aria-label="Saving the project as a ZIP on one computer and opening it with Open ZIP on another" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open the project and click **Export**, the last row of the tree.
2. Click **Save ZIP**. The file has the name of your dimension, for example `amber-hills.zip`.
3. Copy the file to the other computer.
4. Open Studio there and click **Open ZIP** on the start page.
5. Choose the file. The project opens, and Studio keeps it on that computer too.

The two copies do not know about each other. A change on one computer does not reach the other until you carry a ZIP over again. The [history](/iris/studio/43-search-history) of a project stays on the first computer and is not in the ZIP.

A pack that was not made in Studio opens in the same way. **Open ZIP** takes any Iris pack as a ZIP or as a compiled `.iris` file, and **Open folder** takes the folder of a pack. The app keeps that folder [linked](/iris/studio/73b-linked-folder) to the project, the browser copies it.
