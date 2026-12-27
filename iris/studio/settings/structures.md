---
title: "Settings: Structures"
description: "A village, a castle, a dungeon or a group of objects, built from rules"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, structures"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A structure file holds a layout: the rules by which Iris builds a town, a walled compound, a dungeon, a single site or an assembly of your own pieces from objects and recipes. Biomes, regions and the dimension place it. In Studio you find it under **Pack → Castles**, **Dungeons**, **Towns** or **Structures**, depending on its layout, see [Structures](/iris/studio/63-structures) and [Generated structures](/iris/studio/63b-generated-structures).

Studio shows it in [Structures](/iris/studio/63-structures) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Structures overview](/iris/18-structures-overview).

## Example {#example}

The file `structures/hamlet.json`:

```json
{
  "maxSizeChunks": 4,
  "layout": {"town": {"count": [5, 8], "buildings": [{"place": ["procedural/hut"]}]}}
}
```

| Line | What it says |
|---|---|
| [`layout`](#layout) | A town with 5 to 8 buildings. Each of them is built from the recipe `procedural/hut.json`. |
| [`maxSizeChunks`](#maxSizeChunks) | It reaches at most 4 chunks from its middle. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Layout**<br>`layout`{#layout} | The rules that the structure is built from. A structure cannot do without it. | [Layout](/iris/studio/settings/structure-layouts#structurelayout) | **Required** |
| **Max size chunks**<br>`maxSizeChunks`{#maxSizeChunks} | How far the structure can reach from its middle, in chunks. | Whole number, 1 to 32 | `8` |
| **Family**<br>`family`{#family} | What this structure looks like at a glance, such as ruin or hamlet. A start takes a structure whose family has none near, on whatever grid, in whatever region or biome. Unset is the name of the folder the file lies in, so this is only for a structure that looks like those of another folder. | Text | Empty |
| **Edit**<br>`edit`{#edit} | Blocks that are swapped in everything this structure places, for example stone bricks for obsidian. It works like edit of an object. | List. Each entry: [swapped blocks](/iris/studio/settings/object-placement#objectreplace) | Empty |
| **Loot**<br>`loot`{#loot} | The loot tables for the chests in this structure. | List. Each entry: name of a file in [`loot`](/iris/studio/settings/loot) | Empty |
| **Stands in for**<br>`standsInFor`{#standsInFor} | The structures of Minecraft or of a datapack that this one stands in for. An eye of ender, an explorer map and `/locate structure` lead here when they look for one of them. A placement in the dimension with `nativeSuppression` `REPLACE_SOURCE` also turns them off. | List. Each entry: [minecraft structure](/iris/studio/80-settings#worldgen-structure) | Empty |
