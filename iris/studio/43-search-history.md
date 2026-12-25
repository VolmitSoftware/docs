---
title: "Iris Studio: Search, undo and history"
description: "Find anything in a project, take changes back, name versions and recover a draft"
published: true
date: 2026-12-24T23:45:00.000Z
tags: "iris, iris-studio, search, undo, history, versions"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A pack can hold hundreds of things. This page shows how to find the one you need, how to take a change back and how to return to the state your project had last week.

## Search everywhere

<div class="studio-demo">
<p><strong>Find a biome and a setting</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/search-editor.webm" aria-label="Opening the search with the keyboard, finding everything with flower and jumping to landChance" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Press `Ctrl` + `K` (on a Mac `Command` + `K`), or click **Search everywhere** at the top right.
2. Type `flower`. The list shows everything with this word: biomes, plants, settings.
3. Click **Settings** and type `landChance`.
4. Press `Enter` to open the marked line. The dimension opens with `landChance` marked.

![The search with four numbered places](https://media.volmitsoftware.com/iris-assets/studio/workspace/search-panel.webp)

| | Name | What it does |
|---|---|---|
| 1 | The field | A part of a word is enough. Capitals, spaces, `_`, `-`, `.` and `/` make no difference: `oak beach` finds `oak-beach` |
| 2 | **All**, **Names**, **Settings**, **Actions** | Where to look |
| 3 | The results | The name, and below it what it is, or where the setting is |
| 4 | The keys | Arrows choose, `Enter` opens, `Esc` closes |

| Tab | What it finds |
|---|---|
| **Names** | Everything in the pack by its name and its kind. With an empty field, what you opened last comes first. If you paste a key such as `hot/beach`, that entry is at the top |
| **Settings** | Every setting in the whole pack, by its name, its place or its value. Type `oak_stairs` to find each place that uses this block |
| **Actions** | Every view and every layer of the map, and actions such as **History**, **Export dimension** or **Theme** |

**Settings** finds what is set. To find a setting that a biome could have but does not, open the biome first, search under **Settings** and click **Available keys**. Studio then looks through [everything the open entry accepts](/iris/studio/41-edit-settings#find-a-setting-that-sits-inside-others).

## Undo and redo

**Undo** and **Redo** are at the top right. The keys are `Ctrl` + `Z` and `Ctrl` + `Shift` + `Z`.

- They work for every change: a number, a deleted tree, a renamed biome, a whole template that you added.
- One step is one action. If renaming a biome changed four regions, one **Undo** puts all of them back.
- They still work after you close the project and open it again.
- They only change the pack. They do not move the map or close tabs.

If you undo something and then make a different change, the steps you took back are gone. A version with a name stays, so name a version before you try something big.

## Look at an older version

Studio keeps a list of all your changes. Each one is called a revision.

<div class="studio-demo">
<p><strong>Name a version, compare it and go back</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/workspace/history-editor.webm" aria-label="Changing two settings, undoing and redoing one, naming a version and restoring the first revision" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack → Dimension** and click **Settings**. Set `landChance` to `0.3` and `fluidHeight` to `80`, each with `Enter`.
2. Click **Undo**. The sea level is 63 again. Click **Redo**. It is 80.
3. Click **History**, the clock at the top.
4. Click **Name version**, type `High sea level` and click **Save version**.
5. Click **Revision 1**. A panel shows what is different from now.
6. Click **Restore version**. Your project is back at its first state. This is a revision too, so **Undo** takes you forward again.

![The history of a project](https://media.volmitsoftware.com/iris-assets/studio/workspace/history-panel.webp)

| Name | What it does |
|---|---|
| **Name version** | Gives the current state a name |
| **Previous revision**, **Next revision** | The same as undo and redo |
| **Named versions** | The versions you named. They stay until you remove the name |
| **Revisions** | Every change, newest first, with its time and what it changed. The marked one is where you are |
| Pencil | Names this revision |
| Two arrows | Compares it with your project, the same as a click on the line |

### Compare and restore

![Comparing the first revision with the current one](https://media.volmitsoftware.com/iris-assets/studio/workspace/history-compare.webp)

The panel lists what is different, each with **Added**, **Removed** or **Changed**. Click an entry to see its settings before and after. Objects and pictures are shown as pictures. A long list has the field **Find change** above it. If one entry has many changes, **Show more changes** shows the rest.

| Name | What it does |
|---|---|
| **Restore version** | Brings the whole project back to this revision |
| **Restore** and a name, for example **Restore Meadows** | Brings back only the marked entry. Everything else stays as it is |
| **Open as copy** | Opens the revision as a project of its own, so that you can look around in it |
| **Save version ZIP** | Downloads the revision as a pack |
| **Close** | Changes nothing |

If you click the revision you are at, the panel compares it with the one before. That is how you see what your last change did.

> The history stays on this device and in this project. A ZIP, a template and a duplicate hold only the pack as it is now.
{.is-info}

## Saving

You do not have to save. Studio stores the project after each change and writes **Draft saved** at the bottom. If you leave a moment too early, it asks you to wait and offers **Keep editing**.

The project is a draft on your device. A server does not see it until you [export it](/iris/studio/45-check-export#export) or [send it to a connected server](/iris/studio/71-server-changes).

If the same project is open in two windows and you change it in both, the second one becomes a project of its own. Studio tells you: **Another window changed this draft. Your version was saved as a separate draft.** Both are under [Recent projects](/iris/studio/44-projects-templates#recent-projects).

## Recover a draft

When your browser or your disk has no space left, Studio may not be able to store your work. The bottom line then says **Unsaved**. Your changes are still there as long as the window is open.

1. Click **Unsaved**. The panel **Unsaved draft** opens.
2. Click **Save recovery ZIP** and keep the file. It holds all files of the project, even if some have mistakes.
3. Make space on your disk, or delete old website data in your browser.
4. Click **Retry save**. When the line says **Draft saved**, everything is fine.

If it does not work, look into the ZIP to be sure that it is complete, then click **Close after backup**. Later click **Open ZIP** on the start page and choose the file to go on. The ZIP does not hold the history.

When space is short, Studio gives up the history before it gives up your files. It then says **The draft was saved, but its history could not be stored.**
