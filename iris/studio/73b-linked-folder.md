---
title: "Iris Studio: Linked folder"
description: "Keep a project and a pack folder on your computer the same, and edit the files in VSCode, Zed or another program"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, desktop, folder, vscode, zed, json"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

In the [desktop app](/iris/studio/73-desktop-app), a project can be linked to a folder on your computer. Every change in Studio is written to the folder, and every change in the folder appears in Studio.

You need it when you want to:

- edit the JSON files in VSCode, Zed or another text editor while the maps in Studio follow
- keep the pack in a Git repository
- work in the pack folder of a test server on the same computer, where an open [studio world](/iris/25-pack-management#studio-worlds) takes over every saved file

The browser version has no linked folder. There, **Open folder** makes a copy and **Save ZIP** saves it.

## Link a folder

To start from a folder, click **Open folder** on the start page and choose the folder that has `dimensions` in it. Studio opens the pack and links it. A folder that is linked to one of your projects opens that project.

To link a project that is open:

1. Click **Linked folder** in the tree, under **Project**.
2. Click **Choose folder**.
3. Choose an empty folder, or one that holds the same pack.

<video src="https://media.volmitsoftware.com/iris-assets/studio/server/folder-editor.webm" aria-label="Opening Linked folder in the tree, choosing an empty folder that then gets the whole pack, and writing the files for VSCode and Zed" autoplay muted loop playsinline controls preload="metadata"></video>

An empty folder gets the whole pack. If the folder holds the same pack, files that only one side has are copied to the other. For files that are different, Studio [asks you which version to keep](#when-both-sides-changed) and changes none of them before that. It refuses a folder with another pack.

The page **Linked folder** then shows the path, the state and these buttons:

| Button | What it does |
|---|---|
| **Refresh** | Looks through the whole folder for changes. Studio also finds them by itself |
| **Choose folder** | Links another folder, or the same one in its new place |
| **Unlink** | Ends the link. The project and the folder both keep their files |
| **Open in VSCode**, **Open in Zed** | Opens the pack in [that editor](#edit-the-files-in-vscode-or-zed). There is a button for each one on your computer, also for VSCode Insiders, VSCodium and Zed Preview |
| **VSCode and Zed files** | Prepares the folder for these editors without opening one |

The link stays when you close Studio. What another program changed in the meantime comes in when you open the project again.

## Is everything saved?

Studio writes to the folder a moment after your last change. The bottom bar shows **Saving…** and then **Saved**. When something needs you, a button appears there and opens the page **Linked folder**.

| Button | What it means | What to do |
|---|---|---|
| **Folder not saved** | Writing failed. The page shows the reason | Fix the reason, then click **Refresh** |
| **Folder not found** | The folder was moved, renamed or is on a drive that is not connected | Put it back, or click **Choose folder** and show Studio where it is |
| **No dimensions/….json** | The folder is there and the file of the dimension is missing | Bring the file back. Until then Studio neither reads nor writes, so a half-finished copy cannot empty your project |
| **… conflicts** | A file changed in both places | [Choose a version](#when-both-sides-changed) |
| **… files not saved** | Some files could not be written | Look under **Not saved**, where every file has its reason, such as **No write permission** |
| **… files not read** | Studio cannot use some files as they are | Look under **Not read**. A typing mistake in a JSON file shows its line, for example **Not valid JSON, line 14** |

While a file cannot be read, Studio goes on with the last version that was fine. A file you are still typing in does no harm.

Changes from the folder wait while a panel is open in Studio, and come in when you close it. **Undo** leaves files alone that only another program changed. If you have changed the same file in Studio as well, the change from the folder is a step of its own, and **Undo** takes it back.

## When both sides changed

A conflict is one file that you changed in Studio and that another program changed in the folder before the two were the same again. All other files go on as usual.

![The page Linked folder with two conflicts and five numbered places](https://media.volmitsoftware.com/iris-assets/studio/server/folder-conflicts.webp)

1. Click **… conflicts** in the bottom bar. The page lists the files (1) under **Changed in Studio and in the folder**.
2. Click the button **Compare** (3) at the end of a line to see below what is different (4), Studio first and the folder second.
3. Click the files whose version in the folder you want. They show **Folder** (2), the others **Studio**.
4. Click the button below the list (5). It says what will happen: **Keep Studio versions**, **Import selected** or, for a mix, **Import 2, keep 3**.

**Deleted in the folder** and **Deleted in Studio** mark files that exist on one side only. Choosing the side without the file deletes it on the other one too.

## Files Studio leaves alone

Files and folders whose name starts with a dot, such as `.git` and `.vscode`, files that end in `.code-workspace` and backup files that end in `~` are not part of the pack. Studio does not show them, and only changes the ones it made itself [for VSCode and Zed](#edit-the-files-in-vscode-or-zed).

Shortcuts to files elsewhere (symbolic links) are not supported and appear under **Not read**. Two files whose names differ only in capital letters cannot both be used either.

## Edit the files in VSCode or Zed

You can write a whole pack in a text editor and keep Studio beside it for the maps. Apart from objects and pictures, every file of a pack is plain text, and Studio adds files that tell VSCode and Zed which settings Iris has.

1. Click **Linked folder** in the tree.
2. Click **Open in VSCode** or **Open in Zed**. If the project has no folder yet, Studio asks for one first. An empty folder is fine.
3. When Zed asks whether you trust the project, say yes. Without that it suggests nothing.
4. Open `biomes/temperate/meadows.json` and start a line with `"`. The list shows the settings of a biome.
5. Save the file. The map in Studio follows.

While you type, the editor

- suggests the settings that fit in this place, and their values: blocks, items, noise styles, and the biomes, objects, loot tables and other files of your pack
- shows what a setting does and its default when the pointer rests on it
- marks what Iris cannot use: a setting that does not exist here, a number outside its range, a block state that the block does not have, a file that is not in the pack, or a block, item or biome that Minecraft does not have

Names with the prefix of a plugin or mod, such as `nexo:ruby_ore`, are not marked, because only the server knows them. In a project from a [paired server](/iris/studio/70-connect-server) you get them as suggestions too.

After the first time, Studio keeps the suggestions up to date by itself. A biome that you add, in Studio or in the editor, is on the list as soon as Studio has read it. Keep Studio open for that. If you delete the folder `.iris`, Studio stops.

If there is no button for your editor, click **VSCode and Zed files**. Then choose **File → Open Workspace from File** in VSCode and open the file that ends in `.code-workspace`, for example `amber-hills.code-workspace`. In Zed, open the folder.

| File | For |
|---|---|
| `<key>.code-workspace` | The settings for VSCode |
| `.zed/settings.json` | The settings for Zed |
| `.iris/schema/` | The description of every kind of file and [shared setting](/iris/studio/41-edit-settings#shared-settings), used by both |

If you have a `.code-workspace` file or Zed settings of your own there, Studio adds its lines and keeps the rest. A settings file with comments or mistakes in it stays as it is, and the message says so.

In the browser version, switch on **VSCode and Zed files** on the page [Export](/iris/studio/45-check-export#export) to get the same files with the pack. They know the files that the pack has at that moment.
