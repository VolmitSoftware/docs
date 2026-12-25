---
title: "Settings: Jigsaw pieces"
description: "One building block of a structure, with its connectors"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, jigsaw-pieces"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A piece is one part of a structure, such as a house or a stretch of road. It names the object to place and the connectors where other pieces can attach. In Studio you find it under **Pack → Building parts**, see [Structures](/iris/studio/63-jigsaw).

Studio shows it in [Structures](/iris/studio/63-jigsaw) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Jigsaw resources](/iris/21b-jigsaw-resources).

## Example {#example}

The file `jigsaw-pieces/hut.json`:

```json
{
  "object": "procedural/hut",
  "connectors": [
    {
      "name": "path",
      "targetName": "path",
      "pool": "huts",
      "position": {"x": 3, "y": 0, "z": 6},
      "direction": "SOUTH_POSITIVE_Z"
    }
  ]
}
```

| Line | What it says |
|---|---|
| [`object`](#object) | The piece is built from the recipe `procedural/hut.json`. |
| [`connectors`](#connectors) | On its south side another piece from the same pool can attach. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Object**<br>`object`{#object} | The object that this piece is made of. | Name of an object in `objects`, or of a [recipe](/iris/studio/settings/procedural) with `procedural/` before it | **Required** |
| **Display name**<br>`displayName`{#displayName} | A name for this piece in the jigsaw editor. The file name is shown when it is empty. | Text | Empty |
| **Connectors**<br>`connectors`{#connectors} | The spots where other pieces can attach. | List. Each entry: [connector](#jigsawconnector) | Empty |
| **Rotatable**<br>`rotatable`{#rotatable} | Whether the piece may be turned so that its connectors fit. Switch it off for a piece that has to keep its direction. | `true` or `false` | `true` |
| **Collidable**<br>`collidable`{#collidable} | Whether other pieces have to stay out of the box around this one. Switch it off for a piece that only carries connectors and may overlap. | `true` or `false` | `true` |
| **Themes**<br>`themes`{#themes} | The themes in which this piece can appear. With an empty list it appears in all of them. | List. Each entry: a name from `structures/themeSets.key` | Empty |
| **Rules**<br>`rules`{#rules} | How deep in the structure the piece may stand, how often it appears, and whether it ends a branch. | [Rules of a piece](#jigsawpiecerules) | The defaults of [Rules of a piece](#jigsawpiecerules) |

## Connector {#jigsawconnector}

The point where another piece can attach. Two pieces are joined when their connectors face each other and the names match.

Used by [Connectors](#connectors).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Position**<br>`position`{#jigsawconnector-position} | Where the connector is in the piece. 0, 0, 0 is the lowest corner of the object. | [Position](/iris/studio/settings/values#position) | **Required.** Starts as The defaults of [Position](/iris/studio/settings/values#position) |
| **Direction**<br>`direction`{#jigsawconnector-direction} | The side to which the connector looks. The next piece attaches there. | `UP_POSITIVE_Y`, `DOWN_NEGATIVE_Y`, `NORTH_NEGATIVE_Z`, `SOUTH_POSITIVE_Z`, `EAST_POSITIVE_X` or `WEST_NEGATIVE_X`, see [what they do](/iris/studio/settings/values#values-direction) | **Required.** Starts as `NORTH_NEGATIVE_Z` |
| **Top**<br>`top`{#jigsawconnector-top} | Which side of the connector is up. It keeps pieces upright that attach above or below. | `UP_POSITIVE_Y`, `DOWN_NEGATIVE_Y`, `NORTH_NEGATIVE_Z`, `SOUTH_POSITIVE_Z`, `EAST_POSITIVE_X` or `WEST_NEGATIVE_X`, see [what they do](/iris/studio/settings/values#values-direction) | **Required.** Starts as `UP_POSITIVE_Y` |
| **Pool**<br>`pool`{#jigsawconnector-pool} | The pool from which the next piece is drawn. | Name of a file in [`jigsaw-pools`](/iris/studio/settings/jigsaw-pools) | **Required** |
| **Final state**<br>`finalState`{#jigsawconnector-finalState} | The block that stands in this place when the structure is finished. It is used when a structure is exported or captured. | [Block](/iris/studio/80-settings#block) | **Required.** Starts as `minecraft:air` |
| **Name**<br>`name`{#jigsawconnector-name} | The name of this connector. A connector of another piece can attach here when its [`targetName`](#jigsawconnector-targetName) is the same. | Text | Empty |
| **Target name**<br>`targetName`{#jigsawconnector-targetName} | The name of the connector on the next piece that fits here. | A name from `jigsaw-pieces/connectors.name`, or another name | Empty |
| **Channel**<br>`channel`{#jigsawconnector-channel} | An extra condition of Iris: only connectors with exactly the same channel fit together. An empty one only fits another empty one. | A name from `jigsaw-pieces/connectors.channel`, or another name | Empty |
| **Joint**<br>`joint`{#jigsawconnector-joint} | How the next piece may be turned. | `ROLLABLE` or `ALIGNED`, see [what they do](#values-jigsawjoint) | `ROLLABLE` |
| **Selection priority**<br>`selectionPriority`{#jigsawconnector-selectionPriority} | Which connector of a piece is tried first. Higher numbers come first, and equal ones follow the order of the list. | Whole number | `0` |
| **Placement priority**<br>`placementPriority`{#jigsawconnector-placementPriority} | Which attached piece goes on growing first. Higher numbers come first, and equal ones follow the order in which they were attached. | Whole number | `0` |

## Rules of a piece {#jigsawpiecerules}

Where in the structure a piece can be, and how many times.

Used by [Rules](#rules).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Minimum depth**<br>`minimumDepth`{#jigsawpiecerules-minimumDepth} | How many pieces have to stand before this one at least. The first piece has depth 0. | Whole number, 0 to 30 | `0` |
| **Maximum depth**<br>`maximumDepth`{#jigsawpiecerules-maximumDepth} | How many pieces can stand before this one at most. | Whole number, 0 to 30 | `30` |
| **Minimum placements**<br>`minimumPlacements`{#jigsawpiecerules-minimumPlacements} | How often the piece has to appear in a finished structure. | Whole number, 0 to 512 | `0` |
| **Maximum placements**<br>`maximumPlacements`{#jigsawpiecerules-maximumPlacements} | How often the piece can appear in a structure. 0 sets no limit. | Whole number, 0 to 512 | `0` |
| **Terminal**<br>`terminal`{#jigsawpiecerules-terminal} | Whether the piece closes a branch. Nothing attaches to it. | `true` or `false` | `false` |

## Values to choose from {#choices}

### Cell of a flat structure, Archetype {#values-jigsawworkcellarchetype}

Used by [Cell of a flat structure: Archetype](/iris/studio/settings/structures#jigsawworkcell-archetype).

| Value | What it does |
|---|---|
| `BLANK` | No connector to the sides. Nothing attaches to it, so it only stands alone. |
| `END` | One connector: a dead end. |
| `STRAIGHT` | Two connectors on opposite sides: a straight piece. |
| `CORNER` | Two connectors on sides next to each other: a corner. |
| `TEE` | Three connectors: a junction. |
| `CROSS` | Four connectors: a crossing. |

### Connector, Joint {#values-jigsawjoint}

Used by [Connector: Joint](#jigsawconnector-joint).

| Value | What it does |
|---|---|
| `ROLLABLE` | The next piece can be turned freely around the connection. Use it for connectors that look up or down. |
| `ALIGNED` | The next piece keeps the direction of the connector. Use it for doorways and streets. |
