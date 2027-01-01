---
title: "Settings: Doors"
description: "The doorways and markers of an object, where structures join it to others"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, doors"
editor: markdown
dateCreated: 2026-12-25T00:00:00.000Z
---

A door file lists the doorways of one object, and the markers on its blocks. It has the key of the object: `doors/cellar/room.json` belongs to `objects/cellar/room.iob`. Assemblies and dungeons join objects at these doors, and in towns, compounds and sites the path to a building leads to the one in its front. In Studio you set doors and markers on the picture of the object, and **Doors** lists the files, see [Doors](/iris/studio/54b-doors).

The [Settings](/iris/studio/41-edit-settings) tab of its page in Studio lists all of them. How it works in the world is on [Object doors](/iris/21c-generated-structures#object-doors).

## Example {#example}

The file `doors/cellar/room.json`:

```json
{
  "doors": [
    {
      "side": "SOUTH",
      "position": {"x": 2, "y": 1, "z": 4},
      "width": 1,
      "height": 2
    }
  ]
}
```

| Line | What it says |
|---|---|
| [`doors`](#doors) | One doorway in the front, one block wide and two high. The object is 5 blocks deep, so its front has the z 4. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Doors**<br>`doors`{#doors} | Every doorway of the object. In a dungeon or an assembly, a side without one stays closed. | List. Each entry: [door of an object](/iris/studio/settings/structure-layouts#objectdoor) | Empty |
| **Markers**<br>`markers`{#markers} | Markers on blocks of the object, for the creatures that belong to it. | List. Each entry: [marker on a block of an object](/iris/studio/settings/object-placement#blockmarker) | Empty |
