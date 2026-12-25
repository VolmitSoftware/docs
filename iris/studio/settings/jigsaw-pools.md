---
title: "Settings: Jigsaw pools"
description: "A list of pieces to choose from while a structure is built"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, jigsaw-pools"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A pool is a list of pieces. While a structure is built, every open connector names a pool, and one piece is drawn from it. In Studio you find it under **Pack → Building parts**, see [Structures](/iris/studio/63-jigsaw).

Studio shows it in [Structures](/iris/studio/63-jigsaw) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Jigsaw resources](/iris/21b-jigsaw-resources).

## Example {#example}

The file `jigsaw-pools/huts.json`:

```json
{
  "pieces": [{"piece": "hut", "weight": 1}]
}
```

| Line | What it says |
|---|---|
| [`pieces`](#pieces) | The only piece here is the hut. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Pieces**<br>`pieces`{#pieces} | The pieces of this pool with their weights. | List. Each entry: [piece in a pool](#jigsawpieceentry) | Empty |
| **Fallback**<br>`fallback`{#fallback} | The pool that is tried when no piece of this one fits, and the only one that is used at the largest depth. Its own fallback does not count here. Without a fallback the structure stops growing at the largest depth. | Name of a file in [`jigsaw-pools`](#settings) | Empty |
| **Mandatory fallback**<br>`mandatoryFallback`{#mandatoryFallback} | Whether a piece of the fallback has to close the branch when no piece of this pool fits, even if the structure does not ask for closed ends. | `true` or `false` | `false` |

## Piece in a pool {#jigsawpieceentry}

A piece and how often it is picked.

Used by [Pieces](#pieces).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Piece**<br>`piece`{#jigsawpieceentry-piece} | The piece, by its file name. Leave it out when empty is on. | Name of a file in [`jigsaw-pieces`](/iris/studio/settings/jigsaw-pieces) | Not set |
| **Weight**<br>`weight`{#jigsawpieceentry-weight} | How often the piece is drawn compared with the others in the pool. A higher number is more often. | Whole number, 1 or more | `1` |
| **Chance**<br>`chance`{#jigsawpieceentry-chance} | How likely the entry is to take part in the draw at all. 0 is never and 1 is always. | Number, 0 to 1 | `1` |
| **Empty**<br>`empty`{#jigsawpieceentry-empty} | Whether this entry ends the branch without a piece. | `true` or `false` | `false` |
