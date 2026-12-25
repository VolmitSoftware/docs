---
title: "Settings: Structures"
description: "A building or village made of many pieces"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, structures"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A structure file says how a building or a village is put together, from a start pool of pieces or from the rules of a layout. Biomes, regions and the dimension place it. In Studio you find [structures](/iris/studio/63-jigsaw) under **Pack → Castles**, **Dungeons**, **Towns** or **Structures**, depending on their layout.

Studio shows it in [Structures](/iris/studio/63-jigsaw) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Structures overview](/iris/18-structures-overview).

## Example {#example}

The file `structures/hamlet.json`:

```json
{
  "startPool": "huts",
  "maxDepth": 4,
  "maxSizeChunks": 4
}
```

| Line | What it says |
|---|---|
| [`startPool`](#startPool) | The pool from which the first piece is drawn. |
| [`maxDepth`](#maxDepth) | At most 4 pieces in a row from the first one. |
| [`maxSizeChunks`](#maxSizeChunks) | It fits into 4 chunks in each direction. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Start pool**<br>`startPool`{#startPool} | The pool from which the first piece is drawn. Leave it empty when layout is set. | Name of a file in [`jigsaw-pools`](/iris/studio/settings/jigsaw-pools) | Empty |
| **Layout**<br>`layout`{#layout} | Builds the structure from rules instead of pieces from a start pool. | [Layout](/iris/studio/settings/structure-layouts#structurelayout) | Not set |
| **Max depth**<br>`maxDepth`{#maxDepth} | How many pieces can follow each other, counted from the first one. A larger number allows larger structures, such as villages, and takes longer to generate. | Whole number, 1 to 30 | `7` |
| **Max size chunks**<br>`maxSizeChunks`{#maxSizeChunks} | How far the structure can reach from its first piece, in chunks. No piece goes beyond it. | Whole number, 1 to 32 | `8` |
| **Mode**<br>`mode`{#structures-mode} | Whether the pieces connect freely in space or lie on a flat grid. | `PLANAR_JIGSAW` or `SPATIAL_JIGSAW`, see [what they do](#values-jigsawmode) | `SPATIAL_JIGSAW` |
| **Compatibility**<br>`compatibility`{#compatibility} | Whether the structure can use everything that Iris offers, or only what Minecraft's own jigsaw structures can do. | `IRIS_EXTENDED` or `VANILLA_PORTABLE`, see [what they do](#values-jigsawcompatibility) | `IRIS_EXTENDED` |
| **Branch failure policy**<br>`branchFailurePolicy`{#branchFailurePolicy} | What happens when a branch cannot be continued and nothing demands that it is. `FAIL_ASSEMBLY` drops the whole structure, `TERMINATE_BRANCH` ends only that branch, as Minecraft does. | `FAIL_ASSEMBLY` or `TERMINATE_BRANCH`, see [what they do](#values-jigsawbranchfailurepolicy) | `FAIL_ASSEMBLY` |
| **Cell size**<br>`cellSize`{#cellSize} | The size of one cell in Studio. A flat structure without [`planarWorkcells`](#planarWorkcells) uses it for every cell. | [Position](/iris/studio/settings/values#position) | `{"x": 15, "y": 15, "z": 15}` |
| **Spatial workcell display name**<br>`spatialWorkcellDisplayName`{#spatialWorkcellDisplayName} | A name for the work area of this structure in the jigsaw editor. It is called Spatial when this is empty. | Text | Empty |
| **Planar workcells**<br>`planarWorkcells`{#planarWorkcells} | The six kinds of cells of a flat structure, with their sizes. Left empty, [`cellSize`](#cellSize) counts for all of them. | List. Each entry: [cell of a flat structure](#jigsawworkcell) | Empty |
| **Theme sets**<br>`themeSets`{#themeSets} | Themes with their weights. One of them is drawn for each structure, and only its pieces are used. Without a list there are no themes. | List. Each entry: [theme of a structure](#jigsawthemeset) | Empty |
| **Require caps**<br>`requireCaps`{#requireCaps} | Whether every open connector has to be closed by an end piece from a fallback pool that is set as mandatory. | `true` or `false` | `false` |
| **Place mode**<br>`placeMode`{#placeMode} | How each piece meets the ground. A structure on the surface that has only one piece, with a mode other than `STRUCTURE_PIECE` or `FLOATING`, is always placed: rivers, ponds and the sea do not stop it. | One of [21 values](/iris/studio/settings/object-placement#values-objectplacemode) | `STRUCTURE_PIECE` |
| **Edit**<br>`edit`{#edit} | Blocks that are swapped in every piece, for example stone bricks for obsidian. It works like edit of an object. | List. Each entry: [swapped blocks](/iris/studio/settings/object-placement#objectreplace) | Empty |
| **Loot**<br>`loot`{#loot} | The loot tables for the chests in the pieces. | List. Each entry: name of a file in [`loot`](/iris/studio/settings/loot) | Empty |
| **Vanilla source**<br>`vanillaSource`{#vanillaSource} | The name of the Minecraft or datapack structure from which this one was imported. It is empty for a structure of your own. | [Minecraft structure](/iris/studio/80-settings#worldgen-structure) | Empty |

## Cell of a flat structure {#jigsawworkcell}

The space for one kind of piece in a flat structure.

Used by [Planar workcells](#planarWorkcells).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Display name**<br>`displayName`{#jigsawworkcell-displayName} | A name for this shape in the jigsaw editor. The usual name of the shape is shown when it is empty. | Text | Empty |
| **Archetype**<br>`archetype`{#jigsawworkcell-archetype} | The shape of the piece on the grid, by the sides on which it connects. | `BLANK`, `END`, `STRAIGHT`, `CORNER`, `TEE` or `CROSS`, see [what they do](/iris/studio/settings/jigsaw-pieces#values-jigsawworkcellarchetype) | `BLANK` |
| **Width**<br>`width`{#jigsawworkcell-width} | How wide a piece of this shape can be, in blocks. | Whole number, 3 to 128 | `16` |
| **Height**<br>`height`{#jigsawworkcell-height} | How high a piece of this shape can be, in blocks. | Whole number, 1 to 192 | `16` |
| **Depth**<br>`depth`{#jigsawworkcell-depth} | How deep a piece of this shape can be, in blocks. | Whole number, 3 to 128 | `16` |
| **Enabled**<br>`enabled`{#jigsawworkcell-enabled} | Whether pieces of this shape are used. | `true` or `false` | `true` |

## Theme of a structure {#jigsawthemeset}

One theme is drawn for the whole structure, and pieces can say which themes they belong to.

Used by [Theme sets](#themeSets).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Key**<br>`key`{#jigsawthemeset-key} | The name of the theme. Pieces use the same name in their list themes. | Text | **Required** |
| **Weight**<br>`weight`{#jigsawthemeset-weight} | How often the theme is drawn compared with the others. | Whole number, 1 or more | `1` |

## Values to choose from {#choices}

### Branch failure policy {#values-jigsawbranchfailurepolicy}

Used by [Branch failure policy](#branchFailurePolicy).

| Value | What it does |
|---|---|
| `FAIL_ASSEMBLY` | The whole structure is given up when a connector finds no fitting piece before the largest depth. |
| `TERMINATE_BRANCH` | Only that connector stays without a piece, as in Minecraft. |

### Compatibility {#values-jigsawcompatibility}

Used by [Compatibility](#compatibility).

| Value | What it does |
|---|---|
| `IRIS_EXTENDED` | Everything that Iris offers for connectors and pieces. |
| `VANILLA_PORTABLE` | Only what Minecraft's own jigsaw structures can do as well. |

### Mode {#values-jigsawmode}

Used by [Mode](#structures-mode).

| Value | What it does |
|---|---|
| `PLANAR_JIGSAW` | The pieces lie on a flat grid. It suits villages and paths. |
| `SPATIAL_JIGSAW` | The pieces connect freely in all directions. It suits buildings with several floors. |
