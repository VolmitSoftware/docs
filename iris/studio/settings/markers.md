---
title: "Settings: Markers"
description: "Spots inside objects where mobs can spawn"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, markers"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A marker is a name for certain blocks, for example the hay in a barn. An object placement sets the marker, or the object [brings it along](/iris/studio/54b-doors#set-a-marker), and this file says which spawners work there. In Studio you change it under **Markers**, see [Creatures and loot](/iris/studio/61-entities-loot).

The [Settings](/iris/studio/41-edit-settings) tab of its page in Studio lists all of them. How it works in the world is on [Markers](/iris/23c-markers).

## Example {#example}

The file `markers/fox-den.json`:

```json
{
  "spawners": ["foxes"],
  "emptyAbove": true,
  "exhaustionChance": 0.25
}
```

| Line | What it says |
|---|---|
| [`spawners`](#spawners) | The spawner for foxes works at these spots. |
| [`emptyAbove`](#emptyAbove) | Only where two blocks above are free. |
| [`exhaustionChance`](#exhaustionChance) | After each use the marker disappears with a chance of 1 in 4. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Spawners**<br>`spawners`{#spawners} | The spawners that work at every place with this marker. | List. Each entry: name of a file in [`spawners`](/iris/studio/settings/spawners) | Empty |
| **Remove on change**<br>`removeOnChange`{#removeOnChange} | Removes the marker when a player changes the block that it sits on. | `true` or `false` | `true` |
| **Empty above**<br>`emptyAbove`{#emptyAbove} | Sets a marker only where the two blocks above are free. | `true` or `false` | `true` |
| **Exhaustion chance**<br>`exhaustionChance`{#exhaustionChance} | The chance that the marker is gone after it was used once, from 0 to 1. With 0.25 a marker lasts about 4 times. -1 keeps it forever. | Number | `0` |
