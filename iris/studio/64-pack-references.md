---
title: "Iris Studio: Uses"
description: "See which file of a pack uses which, find missing files and check what a change will touch"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, references, pack, missing files"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A pack is a net. The dimension names its regions, a region names its biomes, a biome names its trees, and a tree names its blocks. Each of these names is a *reference*. The tab **Uses** shows the references of one entry in both directions. Look there before you change, rename or delete something, and to find a name that leads nowhere.

Every entry has this tab at the top right, beside **Design**, **Settings** and **Source**.

## Find a link

<div class="studio-demo">
<p><strong>Who uses this biome?</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/generators/refs-find-editor.webm" aria-label="Opening the tab Uses of a biome, filtering it and opening the setting that makes a link" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

1. Click **Biomes** in the tree, then a biome. Click the tab **Uses**.
2. Read the first list, **Used by**. Each line names something that needs this biome, and the setting that says so.
3. Click a line. The other entry opens, and the setting is marked in its place.
4. Click **Back** at the top left. You see the tab **Uses** of the biome again.
5. Read the second list, which is also called **Uses**. It names everything that the biome itself needs, such as its trees and its terrain shapes.

![The tab Uses with numbered places](https://media.volmitsoftware.com/iris-assets/studio/generators/references.webp)

| | Name | What it does |
|---|---|---|
| 1 | **Filter uses** | Shortens both lists. It searches the names, the file paths and the names of the settings, so `loot` or `land biomes` works too |
| 2 | **Used by** | What needs this entry. A click opens the setting that names it |
| 3 | **Uses** | What this entry needs. A click opens it. The button at the end of a line, **Edit** with the name of the setting, goes to the setting in the open entry |

The number behind each heading counts the links. A dimension names a few regions, and a biome with many plants and trees names dozens of things.

A building part has one more list, **Also in structures**. It names the towns, castles and dungeons that contain this part through another part or a list of parts.

## Before you change a file

One entry can serve many others. A tree may stand in twelve biomes, and a terrain shape may form half of your world. Everything under **Used by** changes with it.

| What you want | What to look for |
|---|---|
| Change something for one place only | Two or more lines under **Used by** mean that others use it. Make a [copy](/iris/studio/40-workspace#rename-copy-and-delete) and use the copy in the one place |
| Delete something | **Used by** shows `0`. Then nothing misses it |
| Know what a biome needs | The list **Uses**: terrain shapes, objects, loot, creatures and the biomes inside it |

To see at a glance what matters most, open a list in the tree, click **Sort and filter** beside its name and choose **By use**. The entries that most others need come first.

## Missing files

When an entry names something that is not in the pack, its line under **Uses** is red. Iris reports such a pack as broken, and Studio does not export it.

![Two links to something that is missing](https://media.volmitsoftware.com/iris-assets/studio/generators/references-missing.webp)

Usually one of these is the reason:

- A typing mistake in the name, or in the folder before it.
- The file was deleted or moved.
- A file was copied from another pack without the files it needs.

To repair it, click **Repair** at the end of the line. You can choose another file or make the missing one, for all places at once. The red sign at the top right (**Project issues**) opens **Overview**, which lists all missing files of the pack under **Issues**, with the same button. [Check and export](/iris/studio/45-check-export#repair-a-missing-file) shows each step.

## Files that nothing uses

An entry with `0` under **Used by** is not wrong, only unused. Iris does not load it into the world. Click **Overview** in the tree, then **Unused files**, to see all of them. The [tab](/iris/studio/40-workspace#overview) is there only when the pack has some. An object of fixed blocks or a picture is in the list when no file that Iris reads names it.

An unused entry is often a forgotten step. If you made a biome and it never appears, look here first: some region has to name it.

> An entry can have links and still be out of use, when the only one that uses it is unused itself. The list **Unused files** starts at the dimension and follows the links from there, so it finds these too.
{.is-info}

## Loops

A loop is a chain of links that leads back to its beginning. Two biomes may do this: a forest lists the birch forest as a child, and the birch forest lists the forest. Iris follows children four times at most, so the chain ends. With weights in one of the lists such a loop is an error, and Iris does not load the pack. [Children](/iris/13-biomes#children) shows both kinds of lists.

A block of your own is different. When it is based on another block and that one on the first, Iris finds no real block at the end. **Project issues** then says that the file **creates a circular block reference**.

To repair it, click the message and choose another base block.
