---
title: "Settings: Blocks"
description: "A block with a name of your own"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, blocks"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A block file gives a block with all its states a short name, so that palettes in many files can use it. Change the file, and all of them change. In Studio you change it under **Blocks**, see [Blocks and mods](/iris/studio/57-blocks-mods).

The [Settings](/iris/studio/41-edit-settings) tab of its page in Studio lists all of them. How it works in the world is on [Concepts and pack layout](/iris/05-concepts-pack-layout).

## Example {#example}

The file `blocks/fallen-birch.json`:

```json
{
  "block": "minecraft:birch_log",
  "data": {"axis": "x"},
  "weight": 2,
  "backup": {"block": "minecraft:oak_log"}
}
```

| Line | What it says |
|---|---|
| [`block`](#block) | A birch log. |
| [`data`](#data) | It lies on its side. |
| [`weight`](#weight) | It is picked twice as often as others in a palette. |
| [`backup`](#backup) | On a Minecraft version without this block an oak log takes its place. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Block**<br>`block`{#block} | The block, such as `minecraft:oak_log`. | [Block](/iris/studio/80-settings#block) or name of a file in [`blocks`](#settings) | **Required.** Starts as `air` |
| **Debug**<br>`debug`{#debug} | Prints the block to the server console whenever it is used. Debug has to be on in the settings of Iris. | `true` or `false` | `false` |
| **Weight**<br>`weight`{#weight} | How often this block is picked from its list. 2 counts as if it stood in the list twice. | Whole number, 1 to 1000 | `1` |
| **Backup**<br>`backup`{#backup} | The block to use instead on a Minecraft version that does not have this one. | [Block](#settings) | Not set |
| **Data**<br>`data`{#data} | The states of the block, such as `"waterlogged": true`. | Names and values of the block state | Empty |
| **Tile data**<br>`tileData`{#tileData} | Data for blocks that hold something, such as the text of a sign. | Pairs of a name and any value | Empty |
