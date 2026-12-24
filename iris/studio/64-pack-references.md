---
title: "Iris Studio: Pack references"
description: "See which file of a pack uses which, find missing files and check what a change will touch"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, references, pack, missing files"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A pack is a net of files. The dimension names its regions, a region names its biomes, a biome names its trees, and a tree is a file with blocks. Each of these names is a *reference*. The **Pack references** view lists all of them. Use it before you change, rename or delete something, and to find a name that leads nowhere.

Open it with **Pack references** in the list on the left, or press `F5`.

## Find a link

<div class="studio-demo">
<p><strong>Who uses this biome?</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/refs-find-editor.webm" aria-label="Filtering the references of a pack by the name meadows and opening the setting that makes a link" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Open **Pack references**.
2. Type a part of a file name in **Filter references**, for example `meadows`. The list keeps every link that has this word on one of its two sides.
3. Read a line from left to right: *this file* uses *that file*. The small text on the left names the setting that makes the link. `layers › #3` is the third entry of the list `layers`.
4. Click the left side. The file opens, and the setting is marked in its place.

![The Pack references view with numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/references.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Filter references** | Shortens the list. It searches the paths on both sides, so a folder such as `loot/` or `biomes/ocean` works too |
| 2 | Left side | The file that needs something, and the setting inside it. A click opens the file and marks this setting |
| 3 | Right side | The file that is needed. A click opens it |

The line above the list counts the links. A small dimension has a few, a pack with several regions has a thousand or more.

## Before you change a file

One file can serve many others. A tree may stand in twelve biomes, and a generator may shape half of your world. Filter for its name and look at the lines that have it on the *right*: every file on their left changes with it.

| What you want | What to look for |
|---|---|
| Change a file for one place only | Two or more lines with it on the right mean that others use it. Make a [copy](/iris/studio/40-workspace) and use the copy in the one place |
| Delete a file | No line has it on the right. Then nothing misses it |
| Know what a biome needs | The lines with the biome on the *left*: generators, objects, loot, creatures and the biomes inside it |

To see the links of a single file, open it and click **References** above its settings. It lists the same lines for this file only, with the number of incoming and outgoing links. [The workspace page](/iris/studio/40-workspace#see-what-points-where) shows where the button is.

## Missing files

A link whose right side does not exist has a red name that you cannot click. Iris reports such a pack as broken, and Studio does not export it.

![Two links with a missing file on the right](https://media.volmitsoftware.com/iris-assets/studio/generators/references-missing.webp)

Usually one of these is the reason:

- A typing mistake in the name, or in the folder before it.
- The file was deleted or moved.
- A file was copied from another pack without the files it needs.

To repair it, click the red sign at the top right (**Project issues**). Each missing file has a line there with the button **Repair**. You can choose another file for it or make the missing one, for all places at once. [Check and export](/iris/studio/45-check-export#repair-a-missing-file) shows each step.

## Files that nothing uses

A file without a line on the right side is not wrong, only unused. Iris does not load it into the world. The overview of the dimension counts these files under **Outside the dimension graph**, and [the export page](/iris/studio/45-check-export#project-health) lists them.

An unused file is often a forgotten step. If you made a biome and it never appears, look here first: some region has to name it.

> A file can have links and still be out of use, when the only file that uses it is unused itself. The overview starts at the dimension and follows the links from there, so it finds these too.
{.is-info}

## Loops

A loop is a chain of links that leads back to its beginning. A loop between jigsaw files is allowed and useful: a [pool](/iris/studio/63-jigsaw#change-what-is-drawn) names a corridor, and the corridor names the same pool. The corridor then continues until the structure reaches its greatest depth.

Two kinds are errors, because they have no end:

| Loop | Where you see it |
|---|---|
| A block of your own is based on another one, and that one on the first | **Project issues** says that the file **creates a circular block reference** |
| A jigsaw pool has a fallback, and the chain of fallbacks leads back to the pool | **Matches** in [Jigsaw connections](/iris/studio/63-jigsaw#connect-two-pieces) says **Fallback loop at …** |

To end a loop, click the setting named in the message and choose another file.
