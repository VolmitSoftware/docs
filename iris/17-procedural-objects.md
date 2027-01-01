---
title: "Procedural Objects"
description: "Write procedural objects for trees, rocks, crystals, ruins and other objects that Iris builds from parts"
published: true
date: 2026-12-30T09:37:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
A procedural object is described by its parts instead of saved block by block. Its file says which parts it has, how large they may be and which blocks they use. Iris builds a set of variants from it, so one small file gives a forest of different trees or a field of different boulders.

Each procedural object is one file in the pack's `procedural/` folder. Its path is its key: `procedural/rocks/mossy-boulder.json` is placed as `procedural/rocks/mossy-boulder`, anywhere a saved object can be placed. A path can't be used twice, so don't also keep a model at `objects/procedural/rocks/mossy-boulder.iob`.

The [guides](/iris/procedural) build one thing at a time from an empty file, with a picture of every step. This page lists everything a procedural object can do. Two kinds of procedural object have pages of their own:

- [17b - Procedural Trees](/iris/17b-procedural-trees) for crowns, roots, leaf decay and tree felling.
- [17c - Procedural Buildings](/iris/17c-procedural-buildings) for houses, towers, rooms and furniture.
{.links-list}

Iris Studio has [templates for procedural objects](/iris/studio/56-procedural) and a [procedural object editor](/iris/studio/55-object-designer) with a live preview. [Generated structures](/iris/studio/63b-generated-structures) in its guide goes from one house to a whole village. The settings list for [procedural objects](/iris/studio/settings/procedural) has every key with its default and its limits.

## Make your first procedural object

Save this as `procedural/rocks/mossy-boulder.json`.

```json
{
  "variants": 6,
  "seed": 1337,
  "materials": [
    {
      "role": "rock",
      "palette": {
        "style": {"style": "STATIC"},
        "palette": [
          {"block": "minecraft:stone", "weight": 3},
          {"block": "minecraft:andesite"}
        ]
      },
      "rules": [
        {"block": "minecraft:moss_block", "face": "UP", "chance": 0.35, "pattern": "PATCHES"}
      ]
    }
  ],
  "parts": [
    {"role": "rock", "field": {"radius": [2.5, 5], "height": [4, 7], "erosion": 0.5}}
  ],
  "decorations": [
    {"block": "minecraft:fern", "at": "GROUND", "radius": 3, "chance": 0.2}
  ],
  "sink": 0.15
}
```

- `materials` names the blocks. A material has a `role`, a name of your choice, and the parts refer to that name.
- `parts` is the shape. This one is a `field`, a rock carved out of noise, between 2.5 and 5 blocks in radius.
- `rules` swaps some blocks for others, here moss on faces that are open above.
- `decorations` puts blocks against the finished object, here ferns on the ground around it.
- `sink` buries a part of the height, here 15%.

Now place it in a biome, in the `objects` list or under `proceduralObjects.recipes`. Both take the same [object placements](/iris/20-object-placement), and every field works the same in both.

```json
{
  "proceduralObjects": {
    "recipes": [
      {
        "place": ["procedural/rocks/mossy-boulder"],
        "chance": 0.4,
        "density": 2
      }
    ]
  }
}
```

To look at one without searching for it, use `/iris object paste procedural/rocks/mossy-boulder`. It builds the first variant on the block you look at, and `/iris object undo` removes it. Add `#1` to the name for the second variant, `#2` for the third.

Two attempts in 40% of the chunks put down one of the six boulders each. To always get the same one, add its number: `procedural/rocks/mossy-boulder#2` is the third boulder, since counting starts at 0.

A placement can mix procedural objects and saved models in one `place` list. Regions, structures and other procedural objects use the same keys.

## How a procedural object grows

A procedural object is a tree of parts. Root parts stand on the ground at the middle of the object. A part in the `children` of another part grows from that part: from the tip of a stem, from the palm of a hand, or from the top of anything else.

Parts are placed in the order you write them, and a later part replaces the blocks of an earlier one. Every part may set these fields next to its shape.

| Field | Default | What it does |
|-------|---------|--------------|
| `role` | the parent's role | The material the part is made of. A root part without a role uses the first material |
| `at` | the tip, the palm or the top | Where on its parent the part sits, from the base (0) to the tip (1) |
| `offset` | none | Moves the part by `x` (east), `y` (up) and `z` (south) blocks |
| `mode` | `ADD` | `ADD` replaces earlier blocks, `FILL` only uses empty space, `CARVE` removes earlier blocks inside the shape |
| `density` | `1` | The share of the part's blocks that are placed |
| `pattern` | `RANDOM` | How `density` thins the blocks: `RANDOM` for single blocks, `PATCHES` for whole patches |
| `scale` | `3` | The size of those patches in blocks |
| `falloff` | `0` | Thins the part toward its edge. 1 thins it evenly, 2 keeps a dense core |
| `joined` | the parent's setting | `true` adds a block wherever a block of the part would meet another one only at an edge or corner. Thin leaning stems, spirals and small clusters then have no gaps. Leaves, plants, chains and pointed dripstone stay as they are, and so do buildings and placed objects. `false` marks a part that may float: `/iris pack validate` doesn't report its loose blocks |
| `enabled` | `true` | Turn off a branch without deleting it. A disabled alternative takes no share of a choice |
| `salt` | `0` | Changes the rolls of the part and its children, leaving sibling seeds alone |
| `chance` | `1` | The chance that the part grows at all, together with its children |
| `when` | none | A condition for the part, see [Params, choices and themes](#params-choices-and-themes) |
| `mirror` | `false` | Swaps left and right of a box, wall, roof, steps, building, set of blocks or drawing, before it is turned. Its children stay as they are |
| `turn` | `0` | Turns a box, wall, roof, steps, building, set of blocks or drawing clockwise, in degrees. Its children don't turn with it |
| `anchor` | none | Names the spot for whatever places the object. A structure layout leads its path to the spot named `entrance` |
| `children` | none | The parts that grow from this one |

This arch is one large rock with a tunnel cut through it by a second part. Save it as `procedural/rocks/arch.json`.

```json
{
  "materials": [
    {
      "role": "rock",
      "bands": 3,
      "palette": {
        "style": {"style": "SIMPLEX"},
        "zoom": 8,
        "palette": [
          {"block": "minecraft:sandstone"},
          {"block": "minecraft:smooth_sandstone"},
          {"block": "minecraft:red_sandstone"}
        ]
      }
    }
  ],
  "parts": [
    {
      "role": "rock",
      "field": {"radius": [5, 7], "height": [12, 16], "stretch": 2, "facing": 90, "erosion": 0.4, "ledges": 0.5}
    },
    {
      "mode": "CARVE",
      "offset": {"x": [-3, 3], "y": [3, 5], "z": -10},
      "stem": {"length": 20, "radius": [3, 4], "pitch": 0, "azimuth": 0}
    }
  ]
}
```

Directions are in degrees: 0 is south, 90 east, 180 north and 270 west. The front of an object looks south, and the placement turns the whole object.

## Numbers

Almost every number in a procedural object can be written in several ways.

| Write | Meaning |
|-------|---------|
| `7` | Always 7 |
| `[4, 9]` | A number between 4 and 9, drawn again for every copy of the part |
| `[[0, 1], [0.6, 0.5], [1, 0]]` | A curve through these points: 1 at the start, 0.5 at 60% and 0 at the end |
| `{"shape": "power", "from": 0, "to": 1}` | A named curve |
| `{"param": "size", "times": 0.5, "plus": 1}` | Half of the param `size`, plus 1 |

What a curve runs along depends on the field. Fields such as `taper` and `leanCurve` run from the base of their own stem to its tip. In `branches`, curves run along the parent, which makes low branches longer than high ones. Where a field has nothing to run along, use a number or a range.

| Named curve | Its settings and defaults | Form |
|-------------|---------------------------|------|
| `linear` | | A straight line |
| `smooth` | | Slow at both ends |
| `power` | `exponent` 2 | Slow at first, then steep |
| `sigmoid` | `steepness` 10, `mid` 0.5 | A sharp change around the middle |
| `bell` | `mid` 0.5, `width` 0.15 | A bump in one place |
| `periodic` | `periods` 4, `sharpness` 8 | Narrow bumps at even distances |
| `sine` | `periods` 1 | Waves |

`from` and `to` are 0 and 1 unless you set them.

## Parts

A part has one shape. This is what most of them look like, with examples below.

![Twelve small objects, one for each kind of part: stem, blob, field, colony, branches, cluster, box, wall, roof, steps, blocks and building](/iris-assets/procedural/part-kinds.png)

| Part | Use it for |
|------|------------|
| `stem` | Trunks, branches, spires, tusks, vines, crystal shards |
| `blob` | Leaf clumps, mushroom caps, coral heads, domes |
| `field` | Boulders, cliffs, arches, sea stacks, hollow rocks |
| `colony` | Crowns, roots, corals and vines that grow toward free space |
| `hand` | Hands on arms in any pose, from a few blocks to giants of more than 100 |
| `branches` | Copies of a part along its parent |
| `cluster` | Copies of a part around a spot, in rows, or over a surface |
| `object` | Another procedural object or a saved model inside this one |
| `box`, `wall`, `roof`, `steps` | Plinths, pyramids, rooms, gates, shrines, ruins |
| `blocks` | Single blocks where you want them: signposts, benches, stalls |
| `building` | A whole house or tower, see [17c](/iris/17c-procedural-buildings) |
| `drawing` | A house or a piece no other shape gives, drawn by hand as a floor plan for every layer, see [17c](/iris/17c-procedural-buildings#draw-a-building-by-hand) |
| `choose` | One of several parts, drawn for each variant |

### Stem

A line of blocks with a thickness.

| Field | Default | What it does |
|-------|---------|--------------|
| `length` | `8` | Length in blocks, up to 256 |
| `lengthScale` | `0` | Above 0, the length as a fraction of the parent stem instead |
| `radius` | `0.5` | Radius at the base. 0.5 is one block wide |
| `taper` | `1` | Multiplies the radius along the stem. `[[0, 1], [1, 0]]` ends in a point |
| `section` | `ROUND` | Cross-section: `ROUND`, `SQUARE`, `DIAMOND` or `HEX` |
| `pitch` | the parent's direction | Degrees above the horizon: 90 is up, 0 level, -90 down |
| `azimuth` | the parent's direction | The direction it grows toward when `pitch` is set |
| `facing` | away from the center, or random | The direction it leans and bends toward |
| `lean`, `leanCurve` | `0`, even | Degrees it leans by its tip, and how the lean builds up |
| `bend`, `bendCurve` | `0`, even | Degrees it turns by its tip. 180 makes an arch |
| `droop` | `0` | How far it sags, as a fraction of its length |
| `sway` | `0` | Blocks it wanders sideways at random |
| `wave`, `wavePeriods` | `0`, `1` | Blocks it swings from side to side, and how many times |
| `helixRadius`, `helixTurns` | `0`, `1` | Winds it like a corkscrew with this radius and number of turns |
| `roughness` | `0` | How uneven the surface is, from 0 to 1 |
| `jitter` | `0` | How many surface blocks are knocked off, from 0 to 1 |

### Blob

A rounded volume with the part's spot in its middle.

| Field | Default | What it does |
|-------|---------|--------------|
| `radius` | `2` | Horizontal radius, up to 96 |
| `height` | the radius | Blocks above the middle |
| `depth` | the height | Blocks below the middle. 0 makes a dome |
| `stretchX`, `stretchZ` | `1` | Stretches it east to west or north to south. 0.1 flattens it into a fan |
| `profile` | a ball | Multiplies the radius from bottom to top. `[[0, 1], [1, 0]]` is a cone, `[[0, 1], [1, 1]]` a cylinder |
| `section` | `ROUND` | Seen from above: `ROUND`, `SQUARE`, `DIAMOND` or `HEX` |
| `shell` | `0` | Above 0 it is hollow, with a wall this thick |
| `open` | `false` | Leaves the floor of the shell out, like a mushroom cap |
| `roughness`, `jitter` | `0` | As for a stem |

A stem with an open blob on its tip is a mushroom. Save it as `procedural/fungi/red-cap.json`.

```json
{
  "variants": 8,
  "joined": true,
  "materials": [
    {"role": "stalk", "block": "minecraft:mushroom_stem"},
    {
      "role": "cap",
      "block": "minecraft:red_mushroom_block",
      "rules": [
        {"block": "minecraft:white_concrete_powder", "face": "UP", "chance": 0.12}
      ]
    },
    {"role": "gills", "block": "minecraft:shroomlight"}
  ],
  "parts": [
    {
      "role": "stalk",
      "stem": {"length": [6, 12], "radius": 0.8, "lean": [0, 20], "sway": 0.6},
      "children": [
        {
          "role": "cap",
          "blob": {"radius": [3.5, 5.5], "height": 3, "depth": 0, "shell": 1.2, "open": true},
          "children": [
            {"role": "gills", "mode": "FILL", "density": 0.4, "at": 0.3, "blob": {"radius": 2.5, "height": 0.5}}
          ]
        }
      ]
    }
  ]
}
```

### Branches

Grows copies of `part` out of the parent. Give the part a shape, and leaves or more branches as children.

| Field | Default | What it does |
|-------|---------|--------------|
| `part` | required | What each copy is |
| `count` | `4` | How many copies |
| `chance` | none | Rolled for every block along the parent instead of `count`. A curve puts more copies in one place |
| `along` | all of it | The stretch of the parent they grow from, as `{"from": 0.5, "to": 1}` |
| `azimuth` | `RANDOM` | Where they point: `RANDOM`, `GOLDEN` (a spiral), `ALTERNATE` (left and right), `WHORL` (in rings), `EVEN` or `FAN` |
| `azimuthOffset` | `0` | Turns all of them further around the parent |
| `whorl` | `4` | Copies in each ring for `WHORL` |
| `fan` | `40` | Degrees between copies for `FAN` |
| `pitch` | `0` | Degrees above the horizon each copy grows toward |
| `relative` | `false` | Measures the directions from the parent instead of the compass, for forks and twigs |
| `depth` | `1` | How many times branching repeats, up to 6. 2 grows branches on the branches too |

Save this dead tree as `procedural/trees/dead-snag.json`.

```json
{
  "variants": 8,
  "rootRole": "wood",
  "materials": [
    {"role": "wood", "block": "minecraft:pale_oak_wood"}
  ],
  "parts": [
    {
      "role": "wood",
      "stem": {"length": [7, 13], "radius": 0.9, "taper": [[0, 1.4], [0.3, 1], [1, 0.5]], "lean": [0, 14]},
      "children": [
        {
          "branches": {
            "count": [4, 7],
            "along": {"from": 0.45, "to": 1},
            "azimuth": "GOLDEN",
            "pitch": [10, 50],
            "depth": 2,
            "part": {"stem": {"lengthScale": [0.3, 0.5], "bend": [0, 25]}}
          }
        }
      ]
    }
  ]
}
```

### Cluster

Places copies of `part` around a spot.

| Field | Default | What it does |
|-------|---------|--------------|
| `part` | required | What each copy is |
| `count` | `5` | How many copies |
| `radius` | `2` | How far from the middle they reach. `SURFACE` covers the whole role unless you set it |
| `layout` | `RANDOM` | See below |
| `facing` | any | The direction a `LINE` runs, the first copy of a `RING` sits or the rows of a `GRID` look |
| `margin` | `0` | Blocks reserved for posts or trim at each end of a `BAYS` row |
| `rows` | a square grid | Rows of a `GRID` |
| `spacing` | fills the radius | Blocks between the copies of a `GRID`, or the least distance between two for `SURFACE` |
| `on`, `face` | everything, `ANY` | For `SURFACE`: the role it covers, and which faces: `ANY`, `UP`, `DOWN` or `SIDE` |
| `tilt` | `0` | Degrees each copy tilts outward |

| Layout | Where the copies stand |
|--------|------------------------|
| `BAYS` | Fits copies side by side, all looking in the `facing` direction. Each space is at least `spacing` blocks wide, or one block if unset. This layout ignores `count` |
| `RANDOM` | Anywhere inside the radius |
| `RING` | On a circle |
| `LINE` | In a row |
| `GOLDEN` | Evenly over the whole circle |
| `GRID` | In rows and columns |
| `SURFACE` | On the open faces of a role that is already there, growing straight out of it |

Stems in a cluster lean away from the middle. Set `lean` to 0 to keep them upright, as in these basalt columns. Save them as `procedural/rocks/causeway.json`.

```json
{
  "materials": [
    {"role": "column", "block": "minecraft:polished_basalt"},
    {"role": "top", "block": "minecraft:smooth_basalt"}
  ],
  "parts": [
    {
      "role": "column",
      "cluster": {
        "layout": "GOLDEN",
        "count": [14, 20],
        "radius": 8,
        "part": {
          "stem": {"length": [2, 9], "radius": 1.4, "section": "HEX", "lean": 0},
          "children": [
            {"role": "top", "blob": {"radius": 1.4, "height": 0.4, "section": "HEX"}}
          ]
        }
      }
    }
  ]
}
```

`SURFACE` puts things on other parts, whatever shape those have. These shelf mushrooms sit on the sides of a fallen log. Save it as `procedural/deadwood/fungus-log.json`.

```json
{
  "variants": 8,
  "materials": [
    {
      "role": "log",
      "block": "minecraft:oak_log",
      "rules": [
        {"block": "minecraft:moss_block", "face": "UP", "chance": 0.35, "pattern": "PATCHES"}
      ]
    },
    {"role": "fungus", "block": "minecraft:brown_mushroom_block"}
  ],
  "parts": [
    {
      "role": "log",
      "offset": {"y": 1},
      "stem": {"length": [8, 14], "radius": 1.3, "pitch": 0, "azimuth": 90, "bend": 6}
    },
    {
      "role": "fungus",
      "cluster": {
        "layout": "SURFACE",
        "on": "log",
        "face": "SIDE",
        "count": [5, 9],
        "spacing": 3,
        "part": {"mode": "FILL", "blob": {"radius": 1.4, "height": 0.3}}
      }
    }
  ]
}
```

### Colony

Set `avoidance` and `sunlight` from 0 to 1. Both default to 0. A positive `avoidance` steers branches away from earlier parts and excludes occupied targets and new branch centers. Increasing `sunlight` favors targets open to the sky. At 1, an earlier block above a target excludes it. These tests use parts already built in this object. Thick limbs and foliage can still overlap them.

Branches that search for free space inside a crown and split where they find it. No two come out alike. Use it for tree crowns, roots, vines and coral. The crown forms are shown on [17b - Procedural Trees](/iris/17b-procedural-trees#crowns).

| Field | Default | What it does |
|-------|---------|--------------|
| `part` | none | What grows at the tip of every branch, such as a clump of leaves |
| `crown` | `ROUND` | `ROUND`, `DOME`, `CONE`, `VASE`, `COLUMN`, `UMBRELLA` or `TIERS` |
| `radius`, `height` | `6`, `8` | Size of the crown |
| `profile` | the crown's form | Your own form: the width from the near end (0) to the far end (1), as a fraction of the radius |
| `trunk` | `4` | Blocks of trunk before the crown starts |
| `trunkRadius` | `0.5` | Radius of the trunk at its base |
| `taper` | `2` | How thick branches stay as they split. Low values thin out fast, 4 keeps heavy limbs |
| `points` | `80` | How many spots the branches grow toward, up to 2000. More gives more and finer branches |
| `spacing` | `2` | How close a branch gets to a spot before it is done. More leaves wider gaps |
| `reach` | any distance | How far away a branch notices a spot. Less makes it wander |
| `hollow` | `0` | How much of the middle stays bare, from 0 to 1 |
| `flatten` | `0` | Squeezes the crown into a fan, from 0 to 1 |
| `sweep` | `0` | Blocks the crown sits off to one side, like a tree in the wind |
| `droop` | `0` | How far branches hang. Below 0 they turn up |
| `gnarl` | `0.15` | How crooked the branches are, from 0 to 1 |
| `pitch`, `azimuth` | up | The direction it grows, for roots and hanging vines |
| `facing` | random | The direction of `sweep`, and the one a fan lies along |

A flattened colony is a sea fan. `waterlogged` keeps the coral alive. Save it as `procedural/coral/fan-reef.json`, and set `underwater` to `true` on its placement.

```json
{
  "waterlogged": true,
  "materials": [
    {"role": "coral", "block": "minecraft:horn_coral_block"},
    {"role": "tips", "block": "minecraft:fire_coral_block"}
  ],
  "parts": [
    {
      "role": "coral",
      "colony": {
        "crown": "DOME", "radius": [6, 9], "height": [7, 10], "trunk": 1, "trunkRadius": 1,
        "points": 140, "flatten": 0.8, "gnarl": 0.3,
        "part": {"role": "tips", "stem": {"length": 1}}
      }
    }
  ],
  "decorations": [
    {"block": "minecraft:fire_coral_fan", "on": ["tips"], "at": "ABOVE", "chance": 0.3}
  ]
}
```

### Hand

A hand on an arm that grows from the part's spot. The pose sets every angle, and each field you write replaces one of them.

```json
{"hand": {"pose": "CLAW", "size": [40, 52]}}
```

| Field | Default | What it does |
|-------|---------|--------------|
| `pose` | `OPEN` | How the hand is held, see the table of poses |
| `into`, `blend` | none, `0` | A second pose, and how far the hand is on the way to it, from 0 to 1 |
| `side` | `EITHER` | `LEFT`, `RIGHT`, or `EITHER` for a random one |
| `size` | `12` | Blocks from the wrist to the longest fingertip, 2 to 128. Arm and fingers are measured by it. Hand and arm together may be 256 blocks long, so with the usual arm `size` ends at 102 |
| `sizeScale` | `0` | Above 0, the size as a fraction of the parent's length instead |
| `facing` | away from the center, or random | The direction the palm looks to and the elbow bends toward |
| `pitch`, `azimuth` | the parent's direction | Which way the arm grows, as on a stem |
| `fingers` | `4` | Fingers beside the thumb, 0 to 8 |
| `length`, `thickness` | `1` | Length of the fingers, and thickness of fingers and arm, as multiples of the usual one |
| `bend` | from the pose | Degrees the fingers bend at the knuckles. 90 points them out of the palm |
| `curl` | from the pose | How far they roll in, from -1 to 1.5: 0 is straight, 1 a fist, below 0 bent back |
| `spread` | from the pose | Degrees between one finger and the next |
| `thumb` | from the pose | `length`, `thickness`, `spread`, `bend`, `curl`, `missing` and `broken` of the thumb. Its `bend` moves it across the palm |
| `each` | none | Fingers that differ: `finger` is the number, 1 beside the thumb, with the same fields as `thumb`. Its `spread` is measured from the middle of the hand toward the thumb |
| `missing`, `broken` | `0` | Chance that a finger is not there, or is broken off with a stump of bone. The thumb has its own |
| `claws` | from the pose | Length of the nails, up to 4: 0 is none, 0.2 short, 1 long claws |
| `palm` | see right | `width`, `length` and `thickness` as multiples (1), and `web` (0.1), how far up skin joins the fingers, from 0 to 1 |
| `cup` | from the pose | How hollow the palm is, from 0 to 1. Above 0.25 its edge rises all around, higher and higher up to 1, so that it can hold water. The fingers stay as you set them |
| `wrist` | from the pose | Degrees the hand bends at the wrist. 90 lets it hang, -90 bends it back |
| `tilt` | from the pose | Degrees it bends sideways, toward the thumb |
| `twist` | from the pose | Degrees the forearm turns the hand. 180 shows its back where the palm was |
| `arm` | see right | `length` 1.5 (times `size`, 0 to 8), `thickness` 1, `elbows` 1 (0 to 6), `winding` 0.4 for the turns of the sinews around it, `sway` 0.3 for how crooked it grows |
| `elbow` | from the pose | Degrees the arm bends at its elbow. With several, a curve runs over them |
| `lean` | from the pose | Degrees the arm leans from its foot |
| `buried` | from the pose | How much of the arm is under the ground: 1 is all of it, 2 leaves the fingers |
| `flesh` | `0.5` | From bare bones (0) to a full arm and a thick palm (1). Below 0.15 the arm is two thin bones, without sinews, and the palm holds no water |
| `joints` | `1` | How far knuckles and elbows stand out, 0 to 2 |
| `sinews` | `0.5` | Thickness of the sinews on the arm and the back of the hand, 0 to 2 |
| `gnarl` | `0.3` | How crooked it is: every joint strays from the pose, and no two fingers are alike |
| `roughness` | `0.4` | Furrows in the surface, from 0 to 1 |
| `armRole`, `palmRole`, `fingerRole`, `jointRole`, `sinewRole`, `nailRole` | the part's `role` | Materials of single pieces, also for decorations and scattered parts |
| `poolRole` | none | Fills the hollow of a cupped palm up to the lowest place of its edge, for example with water |
| `fallRole` | none | Lets the pool run over its edge, where the least is in the way, and straight down to the ground. For water, use `minecraft:water[level=8]` |
| `part` | none | Grows at the tip of every finger. Its `at` slides it back along the finger |
| `pair` | from the pose | Two hands: `PALMS`, `EDGES`, `TIPS`, `CROSSED`, or `NONE` for one |
| `otherPose` | the same pose | The pose of the second hand |
| `gap` | `0`, or 6% of `size` and at least 1 for `TIPS` | Empty blocks between the two hands |
| `apart` | what fits | How far apart the two arms start, as a multiple of `size`, up to 8. Each arm then stands half of that from the spot, and bends until the hands meet |

A child grows out of the palm, or between the two hands of a pair. With an `at` below 1 it sits on the arm: 0 is where the arm leaves the ground, just under 1 the wrist. `branches` start along the arm in the same way. For the fingers, use `part`.

The numbers of the fingers can be curves from the finger beside the thumb (0) to the last one (1). `{"curl": [[0, 0.1], [1, 0.9]]}` rolls in the last finger the most.

How tall it gets: a raised hand is about `size` times 1 plus the length of the arm, less what the elbow takes. `"size": 52` with the usual arm stands about 130 blocks high, with an arm 13 thick and fingers 5 thick.

#### Poses

| Pose | What it looks like |
|------|--------------------|
| `OPEN` | Raised, fingers stretched and spread |
| `REACHING` | Stretched out toward something |
| `GRASPING` | Closing around something |
| `FIST` | Closed, the thumb beside the fingers |
| `POINTING` | First finger out, the others closed |
| `CLAW` | Spread, fingertips hooked, long claws |
| `BECKONING` | Palm turned back, first finger hooked |
| `LIMP` | Hanging over from the wrist |
| `CRAWLING` | Arm bent over, every fingertip on the ground |
| `DIGGING` | Only the hand out of the ground, pulling itself up |
| `BURIED` | Only the fingers out of the ground |
| `WAVING` | Open and tilted to one side |
| `WARDING` | Palm held out flat |
| `CUPPED` | Palm up, hollow, with a raised edge |
| `PRAYING` | Two flat hands, palm against palm |
| `HOLDING` | Palm up on a straight arm, fingers around what lies in it |
| `CREATING` | Two arms whose first fingers almost touch |
| `AWAKENING` | The limp one of those two: wrist hanging, first finger half raised |

#### One example for each pose

Each line is a part for `parts`. The numbers in brackets are ranges, so every variant differs.

```json
[
  {"role": "wood", "hand": {"pose": "OPEN", "size": [40, 52], "spread": [9, 16], "elbow": [8, 30]}},
  {"role": "wood", "hand": {"pose": "REACHING", "size": [40, 52], "elbow": [25, 60], "wrist": [-40, -10]}},
  {"role": "wood", "hand": {"pose": "GRASPING", "into": "FIST", "blend": [0, 0.5], "size": 30}},
  {"role": "wood", "hand": {"pose": "FIST", "size": [24, 36], "arm": {"length": 1.1}}},
  {"role": "wood", "hand": {"pose": "POINTING", "size": 40, "pitch": 35}},
  {"role": "wood", "hand": {"pose": "CLAW", "size": [34, 48], "claws": [0.6, 1.4], "missing": 0.12, "broken": 0.12}},
  {"role": "wood", "hand": {"pose": "BECKONING", "size": 26}},
  {"role": "wood", "hand": {"pose": "LIMP", "size": [36, 48], "wrist": [60, 95]}},
  {"role": "wood", "hand": {"pose": "CRAWLING", "size": 28}},
  {"role": "wood", "hand": {"pose": "DIGGING", "size": 26}},
  {"role": "wood", "hand": {"pose": "BURIED", "size": 34, "buried": [1.5, 1.9]}},
  {"role": "wood", "hand": {"pose": "WAVING", "size": 20, "tilt": [-30, 30]}},
  {"role": "wood", "hand": {"pose": "WARDING", "size": 30}},
  {"role": "wood", "hand": {"pose": "CUPPED", "size": 44, "spread": [5, 14], "poolRole": "water", "fallRole": "fall"}},
  {"role": "wood", "hand": {"pose": "PRAYING", "size": 36}},
  {"role": "wood", "hand": {"pose": "HOLDING", "size": 30}, "children": [{"at": 1, "role": "rock", "blob": {"radius": 5}}]},
  {"role": "wood", "hand": {"pose": "CREATING", "size": 40, "gap": 2, "apart": 3.5}},
  {"role": "wood", "hand": {"pose": "AWAKENING", "size": 40, "side": "LEFT"}}
]
```

#### Things that grow on a hand

Give the pieces roles of their own, and say on which of them something may grow. Here moss lies on the stone, vines hang from the fingers, small trees stand on them, and the palm holds water that falls over its edge:

```json
{
  "variants": 6,
  "materials": [
    {"role": "stone", "block": "minecraft:stone"},
    {"role": "finger", "block": "minecraft:stone"},
    {"role": "sinew", "block": "minecraft:dark_oak_wood"},
    {"role": "water", "block": "minecraft:water"},
    {"role": "fall", "block": "minecraft:water[level=8]"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "stone",
      "hand": {"pose": "CUPPED", "size": [36, 44], "fingerRole": "finger", "sinewRole": "sinew", "poolRole": "water", "fallRole": "fall"}
    },
    {
      "role": "sinew",
      "cluster": {
        "layout": "SURFACE", "on": "finger", "face": "UP", "count": [3, 6],
        "part": {"stem": {"length": [2, 4], "pitch": 90}, "children": [{"role": "leaves", "blob": {"radius": 1.6}}]}
      }
    }
  ],
  "decorations": [
    {"block": "minecraft:moss_carpet", "on": ["finger", "stone"], "at": "ABOVE", "chance": 0.5, "pattern": "PATCHES"},
    {"block": "minecraft:vine", "on": ["finger"], "at": "SIDE", "length": [2, 9], "chance": 0.1, "pattern": "PATCHES"}
  ]
}
```

### Field

A solid cut from noise. It is the part for natural rock, and nothing it leaves floats.

| Field | Default | What it does |
|-------|---------|--------------|
| `radius`, `height` | `6`, `8` | Size in blocks. A height below 0 hangs down from its spot |
| `profile` | a boulder | Its width from the base (0) to the top (1), as a fraction of the radius |
| `stretch`, `facing` | `1`, random | How many times longer than wide it is, up to 8, and in which direction |
| `lean` | `0` | Blocks its top sits off to one side |
| `erosion` | `0.4` | How ragged it is, from 0 to 1 |
| `scale` | `5` | How far apart bumps and gullies are |
| `ledges`, `layer` | `0`, `[2, 3]` | How far hard layers stick out, from 0 to 1, and how thick each layer is |
| `dip` | `0` | How steeply the layers tilt, up to 80 degrees |
| `holes`, `holeSize` | `0`, `3` | How much of the surface has round pockets, from 0 to 1, and how wide they are |
| `shell` | `0` | Above 0 it is hollow, with a wall this thick |
| `terraces` | `0` | Steps the slopes into terraces this high |
| `facets` | `0` | How many flat faces it has, up to 24, for crystals and angular boulders |
| `cracks` | `0` | How many cracks split it, up to 12 |
| `undercut` | `0` | How far its foot is cut back, from 0 to 1 |

### Object

Places another procedural object or a saved model from the same pack. Set `place` to a list of keys. `facing` turns its front to a direction, in quarter turns, and `mirror: "RANDOM"` flips half of the copies left to right. The object keeps its own blocks. Give the part a `role` when rules, decorations or a `SURFACE` cluster have to find it.

Save this group of three boulders as `procedural/rocks/boulder-group.json`.

```json
{
  "materials": [
    {"role": "rock", "block": "minecraft:stone"}
  ],
  "parts": [
    {
      "cluster": {
        "layout": "RING",
        "count": 3,
        "radius": [5, 7],
        "part": {
          "object": {"place": ["procedural/rocks/mossy-boulder"], "mirror": "RANDOM"}
        }
      }
    }
  ]
}
```

#### Give a linked procedural object its own inputs

Save this pier as `procedural/build/pier.json`. Its height is a named parameter.

```json
{
  "materials": [{"role":"stone","block":"minecraft:stone_bricks"}],
  "params": [{"name":"rise","value":6}],
  "parts": [{"role":"stone","box":{"width":3,"depth":3,"height":{"param":"rise"}}}]
}
```

In a second procedural object, give each reference a different value for `rise`. Save it as `procedural/build/terrace.json` and use `/iris object paste procedural/build/terrace` to place both piers.

```json
{
  "materials": [{"role":"stone","block":"minecraft:stone_bricks"}],
  "parts": [
    {"role":"stone","offset":{"x":-4},"object":{"place":["procedural/build/pier"],"inputs":[{"name":"rise","value":4}]}},
    {"role":"stone","offset":{"x":4},"object":{"place":["procedural/build/pier"],"inputs":[{"name":"rise","value":8}]}}
  ]
}
```

Each name must exist in the linked procedural object and appear only once per reference. A value can use a parameter of the parent. Omit an input to keep the source procedural object's own value. Keep the link chain free of cycles.

### Box, wall, roof and steps

These build with stairs, slabs and fences of their material. What you grow from a box or a building stands on top of it, and a roof without a width covers its parent.

| `box` | Default | What it does |
|-------|---------|--------------|
| `width`, `height`, `depth` | `5`, `4`, `5` | Size in blocks |
| `round` | `false` | Round instead of square |
| `taper` | `0` | Blocks each side leans in for every block up. 1 is a pyramid |
| `walls` | solid | Thickness of the walls. Setting it makes the box hollow |
| `floor`, `lid` | `true`, `false` | Whether a hollow box has a floor, of the role `floor`, and a top |
| `form` | `FULL` | What its blocks are cut to, such as `SLAB`, `FENCE` or `WALL` |

| `wall` | Default | What it does |
|--------|---------|--------------|
| `length`, `height`, `thickness` | `9`, `4`, `1` | Size in blocks |
| `openings` | none | Gates and windows, each with `count` (1), `width` (1), `height` (2), `sill` (1, or 0 for a doorway), `shape` (`SQUARE`, `ARCHED`, `POINTED` or `ROUND`, as for the [windows of a building](/iris/17c-procedural-buildings#walls-windows-and-doors)) and `filled` (with the role `window`) |
| `battlements`, `coping` | `false` | Battlements, or a ledge of the role `trim`, on top |
| `pillars`, `sloped` | none, `false` | Blocks between pillars in front of the wall, and whether they slope back like buttresses |
| `broken` | `0` | How much of the top has crumbled, from 0 to 1 |

| `roof` | Default | What it does |
|--------|---------|--------------|
| `width`, `depth` | those of its parent | Size in blocks |
| `shape` | `GABLE` | `GABLE`, `HIP`, `GAMBREL`, `MANSARD`, `SHED`, `FLAT`, `CONE`, `DOME`, `WITCH_HAT`, `ONION` or `MUSHROOM`, see the [roofs of a building](/iris/17c-procedural-buildings#roofs) |
| `round` | `false` | For a round plan. A `GABLE`, `HIP`, `GAMBREL` or `SHED` then becomes a `CONE` |
| `ridge` | `LONG` | Direction of the ridge: `LONG`, `SIDEWAYS` or `FRONT_TO_BACK` |
| `pitch` | `1` | Blocks it rises for every block inward, from 0.25 to 4 |
| `overhang` | `1` | Blocks it reaches past the walls, up to 3 |
| `flare` | `0` | Width of a flatter strip along the eaves |
| `parapet`, `battlements` | `1`, `false` | The edge of a `FLAT` roof |
| `bend`, `tilt`, `sag`, `sweep` | `0` | Leaning tips, crooked ridges and curled eaves |
| `bulge`, `spots`, `ribs`, `twist` | `2`, `0`, `0`, `0` | Onions and mushrooms, with their spots and stripes |
| `finial`, `crest`, `lanterns`, `turrets` | one block of `trim` on domes and steep roofs, `false`, `false`, `0` | Posts, railings, lights and small turrets on it |

The last three rows work as they do for the [roofs of a building](/iris/17c-procedural-buildings#roofs), which also says which shape uses what.

A `roof` closes its own gables. With a `bend`, walls that end right under the roof go on up to it, so the roof can lean without leaving a gap over them.

| `steps` | Default | What it does |
|---------|---------|--------------|
| `shape` | `STRAIGHT` | `STRAIGHT`, climbing from front to back, or `SPIRAL` |
| `height`, `width` | `5`, `2` | Blocks it climbs and blocks across. For a spiral, the width runs from the post to the outside |
| `solid` | `true` | Fills the space below straight steps |
| `railing` | `false` | Railings on both sides of straight steps, of the role `fence` |

Save this shrine as `procedural/sites/shrine.json`. The four posts are a `GRID` cluster on the plinth, and the roof covers the ring of beams it grows from.

```json
{
  "variants": 4,
  "seed": 7,
  "materials": [
    {"role": "stone", "block": "minecraft:stone_bricks"},
    {"role": "altar", "block": "minecraft:polished_andesite"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"},
    {"role": "trim", "block": "minecraft:polished_deepslate"}
  ],
  "parts": [
    {
      "role": "stone",
      "box": {"width": 11, "height": 2, "depth": 11},
      "children": [
        {
          "cluster": {
            "layout": "GRID", "count": 4, "spacing": 7, "facing": 0,
            "part": {"stem": {"length": 5, "lean": 0}}
          }
        },
        {"role": "altar", "box": {"width": 3, "height": 1, "depth": 3}}
      ]
    },
    {
      "role": "stone",
      "offset": {"y": 6},
      "box": {"width": 9, "height": 1, "depth": 9, "walls": 1, "floor": false},
      "children": [
        {"roof": {"shape": "HIP", "pitch": 1, "overhang": 1}}
      ]
    },
    {"role": "stone", "offset": {"z": 7}, "steps": {"height": 2, "width": 5}}
  ],
  "wear": {
    "decay": 0,
    "rubble": 0.4,
    "overgrowth": [
      {"block": "minecraft:vine", "at": "SIDE", "chance": 0.3, "pattern": "PATCHES"},
      {"block": "minecraft:moss_carpet", "at": "ABOVE", "chance": 0.4, "pattern": "PATCHES"}
    ]
  }
}
```

A gate in a town wall takes one `wall` part. Save it as `procedural/sites/town-gate.json`.

```json
{
  "variants": 4,
  "materials": [
    {"role": "wall", "block": "minecraft:stone_bricks"},
    {"role": "trim", "block": "minecraft:andesite"},
    {"role": "window", "block": "minecraft:iron_bars"}
  ],
  "parts": [
    {
      "role": "wall",
      "wall": {
        "length": 21, "height": 7, "thickness": 3,
        "battlements": true,
        "openings": [
          {"count": 1, "width": 3, "height": 4, "sill": 0, "shape": "ARCHED"},
          {"count": 4, "width": 1, "height": 2, "sill": 3, "filled": true}
        ]
      }
    }
  ]
}
```

### Blocks

Places single blocks around the spot. Each entry has a position seen from the front, which looks south: `right`, `up` and `out` (toward the front). It is either cut from a material or a block of its own.

| Field | Default | What it does |
|-------|---------|--------------|
| `right`, `up`, `out` | `0` | Position in blocks. Negative numbers go left, down and back |
| `role` | the part's role | The material the block is cut from |
| `form` | `FULL` | `FULL`, `WHOLE`, `STAIRS`, `SLAB`, `WALL`, `FENCE`, `FENCE_GATE`, `PANE`, `DOOR`, `TRAPDOOR`, `BUTTON`, `PRESSURE_PLATE` or `CARPET`. `WHOLE` gives the full glass block when the material is a glass pane. `CARPET` turns wool into the carpet of its color, and gives a slab for a material without a carpet |
| `turn` | `0` | Degrees it is turned clockwise from facing the front |
| `upper` | `false` | Puts a slab, stair or trapdoor in the upper half of its spot |
| `fixture` | none | A block of its own instead, with what it holds. See [Loot, spawners, signs and markers](#loot-spawners-signs-and-markers) |
| `marker` | none | A [marker](/iris/23c-markers) placed on the block when it has no `fixture`, such as one that lays a [cushion](/iris/23c-markers#cushions-on-seats) on a chair |

Save this signpost as `procedural/sites/signpost.json`.

```json
{
  "variants": 1,
  "materials": [
    {"role": "post", "block": "minecraft:oak_planks"}
  ],
  "parts": [
    {
      "role": "post",
      "blocks": [
        {"form": "FENCE"},
        {"up": 1, "form": "FENCE"},
        {"up": 2, "form": "FENCE"},
        {"up": 3, "fixture": {"block": "minecraft:lantern"}},
        {"up": 2, "out": 1, "fixture": {"block": "minecraft:oak_wall_sign", "sign": ["Old Mill", "Riverside"]}},
        {"right": 1, "fixture": {"block": "minecraft:barrel", "loot": ["minecraft:chests/village/village_plains_house"]}}
      ]
    }
  ]
}
```

## Warp an object with noise

Give a mushroom a bent stalk and a wavy cap by putting `warps` beside `parts`. Save this as `procedural/fungi/bent-cap.json` and open it in the [object graph](/iris/studio/55-object-designer#edit-the-object-graph).

```json
{
  "seed": 309,
  "variants": 6,
  "materials": [
    {"role": "stalk", "block": "minecraft:mushroom_stem"},
    {"role": "cap", "block": "minecraft:red_mushroom_block"}
  ],
  "parts": [
    {
      "role": "stalk",
      "stem": {"length": [10, 14], "radius": 1.3},
      "children": [{"role": "cap", "blob": {"radius": 7, "height": 3, "depth": 0}}]
    }
  ],
  "warps": [
    {"x": 3, "z": 2, "fade": 7, "noise": {"style": "SIMPLEX", "zoom": 0.4}},
    {"x": 0, "y": 1, "z": 0, "noise": {"style": "CLOUDS", "zoom": 0.18}}
  ]
}
```

The first warp bends the stalk sideways, reaching full strength seven blocks above the origin. The second lifts and lowers columns of that bent shape. Set `enabled` to `false` on either warp to see what the other does alone.

Iris grows all the parts, applies up to eight warps in list order, then paints the object, applies wear and adds decorations. The default `NOISE` operation moves whole columns up or down, then rows east or west, then rows north or south. Each step samples the coordinates left by the preceding step. This is domain warping in the object's own coordinates. Swapping two warps can change the shape.

| Field | Default | What it controls |
|---|---|---|
| `enabled` | `true` | Whether to apply this warp |
| `noise` | `{"style":"SIMPLEX","zoom":0.4}` | A [noise style](/iris/14-generators-noise). Smaller zooms give tighter bends. Use `expression` for a noise design from the pack, or `fracture` to distort the pattern with another noise |
| `x`, `y`, `z` | `3`, `0`, `3` | Movement on each axis from −32 to 32 blocks. Negative amounts reverse the direction. Values below half in the noise move blocks in the negative direction, values above half in the positive direction |
| `fade` | `5` | Height from 0 to 256 where horizontal movement reaches full strength. A positive fade keeps the base still sideways. Zero moves the base too |

Distances and fade accept [numbers](#numbers), including ranges and params. Each is sampled once per warp at position 0. With a `rootRole`, columns containing that role at or below the origin keep their height. For a building with a level floor, leave `y` at zero. Strong shifts can separate neighboring blocks, including doors, stairs and thin branches. Anchors and block contents move with their blocks. The finished shape still has to fit the [procedural object limits](#procedural-object-fields).

### Apply a modifier to part of an object

Set `"mask":{"protectAccess":true}` on a modifier to keep foundations, floors, stairs, doors, furniture, anchors and interior passages clear of its changes. Protection also applies when the mask is inverted. It defaults to `false` and applies to this stage only.

Save this as `procedural/study/separated.json`. The same number sets the height of the tower and the start of the roof. The first stage twists the upper layers. The second lifts the roof two blocks. Increase `gap` to pull it farther away.

```json
{
  "params": [
    {"name":"floors","whole":true,"value":[2,4]},
    {"name":"rise","value":{"param":"floors"},"formula":{"operation":"MULTIPLY","b":5}},
    {"name":"gap","value":2}
  ],
  "materials": [
    {"role":"wall","block":"minecraft:stone_bricks"},
    {"role":"roof","block":"minecraft:oxidized_copper"}
  ],
  "parts": [
    {"role":"wall","box":{"width":9,"depth":9,"height":{"param":"rise"}}},
    {"role":"roof","offset":{"y":{"param":"rise"}},"box":{"width":11,"depth":11,"height":3,"taper":2}}
  ],
  "warps": [
    {"mode":"TWIST","amount":32,"span":{"param":"rise"},"mask":{"bottom":4}},
    {"mode":"EXPLODE","amount":{"param":"gap"},"span":{"param":"rise"},"mask":{"on":["roof"]}}
  ]
}
```

Each stage reads the shape left by the previous one. `amount` defaults to 4 and accepts −180 to 180. `span` defaults to 16 blocks and accepts 1 to 256. Both take [numbers](#numbers). The pivot is `pivotX`, `pivotY` and `pivotZ`, each from −256 to 256 and initially zero.

| `mode` | Effect |
|---|---|
| `BEND`, `SHEAR` | Move toward X over the height `span` above the pivot. Bend starts gently, shear moves at a constant rate |
| `TWIST` | Turn layers up to `amount` degrees about the pivot over the same rise |
| `TAPER`, `INFLATE` | Reduce the radius by a percentage at the top or increase it at mid-height |
| `EXPLODE` | Separate horizontal slices of thickness `span` by `amount` blocks |
| `SUBDIVIDE`, `FRACTURE` | Separate square tiles or three-dimensional chunks of side `span` |
| `COLLAPSE` | Drop each selected block by up to the magnitude of `amount`, stopping on support or at `pivotY` |
| `ATTRACT`, `REPEL` | Pull toward the pivot or push away, fading to zero at radius `span` |
| `LATTICE` | Displace one control point by `x`, `y` and `z` with a soft falloff over `span`. Chain stages for several points |
| `HOLLOW`, `INSET` | Keep the outer layers as a shell or remove those layers |
| `BEVEL`, `ERODE` | Remove edges or remove exposed blocks where noise reaches 0.5 |
| `EXTRUDE`, `REPEAT` | Extend upward one block at a time or copy at intervals of `span` along X. A negative amount reverses the direction |
| `MIRROR` | Fill empty space across the plane `pivotX` |

Cuts and repeated copies use the magnitude of `amount` rounded to at most 32 steps. Compression can merge blocks. Fixed blocks keep their positions. Copies skip containers with stored data and fixtures. `when` takes a [condition](#params-choices-and-themes). `salt` changes the stage's noise and range rolls.

Combine the following tests in `mask`. For example, `{"on":["roof"],"bottom":10,"region":"TOP"}` includes the tops of roof blocks at layer 10 and higher. A mask selects roles before their material is painted.

| Test | Meaning |
|---|---|
| `on` | List of roles. Empty allows every role |
| `bottom`, `top` | Inclusive layer range from the origin. Defaults to −256 through 256 |
| `region` | `ALL`, `SURFACE`, `EDGES`, `CORNERS`, `TOP`, `BOTTOM` or `INTERIOR`. Exposed axes determine edges and corners |
| `CONNECTED` as region | Follow face neighbors from the block at the pivot. An empty starting position selects nothing |
| `SPHERE` as region | Stay within `span` blocks of the pivot |
| `threshold` | Minimum noise at X and Z, from 0 to 1. Zero ignores the noise test |
| `stencil` | Equal-length strings of 0 and 1, up to 256 rows by 256 columns. A 1 passes. Omit or use an empty list to pass every cell |
| `overhead` | The rows run from top to bottom by default. Set to true for north to south. The columns run from west to east in either view |
| `invert` | Select the complement of the combined tests |

For example, `{"mode":"BEND","amount":6,"mask":{"stencil":["01","00"]}}` bends the upper east quarter. Each variant stretches the grid to its own bounds at the start of this stage. A column of painted pixels includes the blocks behind it. Add `"on":["roof"]` inside the mask to affect only the roof in that area. A grid of all zeros passes nothing.

## Materials

A material gives a role its blocks. Logs turn along the stem they belong to, and stairs, slabs and fences for built parts are found by the name of the block.

| Field | Default | What it does |
|-------|---------|--------------|
| `role` | `main` | The name parts use. Each role may appear once |
| `block` | `minecraft:stone` | The block |
| `palette` | none | A [palette](/iris/16-surfaces-decorators-deposits#material-palette) of several blocks, used instead of `block` |
| `bands` | `0` | Above 0, the palette moves on every so many blocks of height, for layers of rock. Give the palette a wide `style` such as `SIMPLEX`, so each layer is one block |
| `smooth` | `false` | Rounds stepped edges off with stairs and slabs of the same material |
| `forms` | by name | The blocks for `stairs`, `slab`, `wall`, `fence`, `gate`, `pane`, `door`, `trapdoor`, `button`, `pressurePlate` and `carpet`, when the block has none of its own or you want others. The broken edges and the rubble of a ruin use them too. White wool with the `slab` `minecraft:white_carpet` ends in carpet |
| `rules` | none | Swaps for some of the blocks. The first rule that fits a block wins |
| `takes` | its own role | The role of a theme's material it takes instead, see [Themes](/iris/17c-procedural-buildings#themes) |

A rule needs a `block` or a `palette` (with `bands` if you like). All the other settings narrow it down:

| Rule field | Default | Which blocks it swaps |
|------------|---------|-----------------------|
| `enabled` | `true` | Set to `false` to skip this rule |
| `site` | `ANY` | `SKY` selects the highest block of a column. `SHELTER` selects an open top with cover higher up. `CORNER` needs an open side on each horizontal axis. `BASE` selects the lowest layer. `BURIED` requires six occupied neighbors |
| `field`, `threshold` | none, `0.5` | A noise style limits the rule to columns whose value meets or exceeds the threshold. For example, `"field":{"style":"SIMPLEX","zoom":0.24},"threshold":0.6` groups moss in patches |
| `chance` | `1` | This share. A curve runs from the bottom of the object to the top |
| `pattern`, `scale` | `RANDOM`, `3` | `PATCHES` swaps whole patches of about this size |
| `height` | all | Those within a stretch of the object's height, as `{"from": 0, "to": 0.3}` |
| `along` | all | Those within a stretch of their own part, from its base to its tip |
| `face` | all | Those open to the air: `UP`, `DOWN`, `SIDE` or `ANY` |

A rule with `minecraft:air` leaves the block out.

## Params, choices and themes

To give a house a 20% share of straight walls, 55% of slight leans and 25% of strong leans, put this entry in `params`. Use `{"param":"crookedness"}` for the lean. The two cutoffs are cumulative.

```json
{"name":"crookedness","whole":true,"value":0,"formula":{"operation":"PICK","b":1,"c":2,"low":0.2,"high":0.75}}
```

An input can use a param listed earlier. Iris applies `formula` to `value`, `b` (default 1) and `c` (default 2) before rounding `whole`. A number supplied by the host takes precedence. With `enabled` off the main value passes through. Change `salt` to draw new inputs for this calculation alone.

| `operation` | Result |
|---|---|
| `VALUE` | The main value |
| `ADD`, `SUBTRACT`, `MULTIPLY`, `DIVIDE` | Combine the main value with B. Dividing by zero gives zero |
| `MIN`, `MAX`, `CLAMP` | Take the lesser or greater of the value and B, or keep the value between B and C |
| `BLEND` | Mix the value toward B by the fraction C |
| `REMAP` | Map the interval `low` to `high` onto B to C. Equal endpoints give B |
| `CURVE` | Sample the curve in B at the main value |
| `SWITCH` | Take B at or above `low`, otherwise C |
| `PICK` | Draw the main value, B or C with cutoffs `low` and `high`, default 0.2 and 0.75 |
| `TRIANGLE` | Draw between the value and B, favoring the middle |

These make the variants of one procedural object differ in more than size.

A param is a number with a name, drawn once per variant. Every value that uses it stays in proportion. `whole: true` keeps it a whole number. A param may use the ones listed before it. Objects in a [structure layout](/iris/21c-generated-structures) get the size of their plot in the params `width` and `depth`, see [Fit a plot](/iris/17c-procedural-buildings#fit-a-plot). In a cave, objects placed through `proceduralObjects.recipes` get the free height from floor to ceiling in the param `room`, so `"length": {"param": "room", "times": 0.5}` grows half as tall as the cave. Set `headroom` on the placement to the cave heights the object suits, because Iris grows it for every height allowed there when the world starts.

`choose` holds alternatives, each with a `weight` (1) and a `part`. One of them grows. An alternative whose part is `{}` grows nothing.

A theme is a set of materials that go together. One theme is drawn per variant, and its materials replace the ones of the same roles.

`chance` leaves a part out some of the time. `when` leaves it out unless a condition holds. Everything you set in a condition has to be true:

| Condition | Holds when |
|-----------|------------|
| `param` with `min`, `max` | The param is at least `min` and at most `max` |
| `theme` | This theme was drawn, by its `name` |
| `decay` | The object is this worn, as `{"from": 0.3}` for ruins only. See [Wear](#wear) |

Save this waystone as `procedural/sites/waystone.json`. It is an obelisk or a block, in stone or sandstone, sometimes with a lantern. Desert ones have a pot beside them, and tall ones stand on a wider base.

```json
{
  "variants": 12,
  "params": [
    {"name": "height", "whole": true, "value": [3, 7]}
  ],
  "themes": [
    {
      "name": "grey",
      "weight": 2,
      "materials": [
        {"role": "stone", "block": "minecraft:stone_bricks"},
        {"role": "base", "block": "minecraft:polished_andesite"}
      ]
    },
    {
      "name": "desert",
      "materials": [
        {"role": "stone", "block": "minecraft:cut_sandstone"},
        {"role": "base", "block": "minecraft:smooth_sandstone"}
      ]
    }
  ],
  "materials": [
    {"role": "stone", "block": "minecraft:stone_bricks"},
    {"role": "base", "block": "minecraft:polished_andesite"}
  ],
  "parts": [
    {
      "role": "base",
      "box": {"width": 3, "height": 1, "depth": 3},
      "children": [
        {
          "role": "stone",
          "choose": [
            {"weight": 2, "part": {"stem": {"length": {"param": "height"}, "section": "SQUARE", "lean": 0}}},
            {"part": {"box": {"width": 3, "height": {"param": "height"}, "depth": 3, "taper": 0.2}}}
          ]
        }
      ]
    },
    {"chance": 0.5, "offset": {"x": 2}, "blocks": [{"fixture": {"block": "minecraft:lantern"}}]},
    {"when": {"theme": "desert"}, "offset": {"x": -2}, "blocks": [{"fixture": {"block": "minecraft:decorated_pot"}}]},
    {"when": {"param": "height", "min": 6}, "role": "base", "box": {"width": 5, "height": 1, "depth": 5, "form": "SLAB"}, "mode": "FILL"}
  ]
}
```

Sizes, themes and choices are spread over the variants instead of drawn separately for each. Twelve variants of a param from 3 to 7 include small, middle and large ones. Twelve variants of a `choose` with ten equal options show all ten.

## Wear

`wear` turns an object into a ruin. Walls crumble from the top and corners stand longest. Roofs and floors fall through in patches. Glass, doors and furniture go first, whatever is left hanging comes down, and some of it lies around as rubble. Traps and hidden doors keep working: tripwires stay, and so does a pressure plate, a lever or a button with the dispensers, droppers, TNT, pistons, iron doors and redstone dust up to 2 blocks from it.

![The same shrine four times: intact, overgrown with vines, without its roof, and as low remains](/iris-assets/procedural/wear.png)

The shrine above at a decay of 0, 0.2, 0.5 and 0.8.

| Field | Default | What it does |
|-------|---------|--------------|
| `decay` | `0` | From 0, intact, to 1, only foundations. `[0, 0.7]` gives every variant its own |
| `keep` | none | Roles that never wear away. An object that has no other roles does not wear at all. |
| `rubble` | `0.3` | The share of fallen blocks that stays as rubble |
| `overgrowth` | none | [Decorations](#decorations) that grow over it. Their chance is scaled by the decay |

A structure layout can set the decay for all its objects, so a whole village is equally old. That also works for procedural objects without `wear`.

## Decorations

Decorations are placed last, against blocks the parts left behind. Vines, lanterns and shelf mushrooms turn to the block they hang on.

| Field | Default | What it does |
|-------|---------|--------------|
| `block`, `palette` | `minecraft:vine` | What to place |
| `on` | every block | The roles it is placed on |
| `at` | `SIDE` | Where on them, see below |
| `chance` | `0.3` | The chance for each spot |
| `pattern`, `scale` | `RANDOM`, `3` | `PATCHES` makes it grow in patches of about this size |
| `length` | `1` | How many blocks a strand hangs down for `SIDE`, `BELOW` and `BOTTOM`. Vines need a whole block beside them to start from and can hang on below it. Lichen and ladders stop where that block ends |
| `radius` | `3` | How far `GROUND` spreads around the object, up to 64 |
| `max` | `0` | The most of them on one object. 0 is no limit |
| `when` | none | A [condition](#params-choices-and-themes) |
| `takes` | none | The role of a theme's material to place instead, such as climbers that are vines in one theme and nothing in another |
| `loot`, `spawner`, `marker` | none | What it holds, see the next section |

| Spot | Where |
|------|-------|
| `ABOVE` | On every block that is open above |
| `BELOW` | Under every block that is open below |
| `SIDE` | Against every open side, but not in the rooms of a building |
| `TOP` | On the highest block of each column |
| `BOTTOM` | Under the lowest block of each column |
| `TIPS` | Past the end of every stem |
| `GROUND` | On the ground around the object. On a slope each one lies on the ground in its own column. The rooms of a building stay free |

Vines, lichen, buds, torches, ladders, wall signs and other blocks that have to be fastened skip a spot where nothing whole holds them, such as the open side of a stair or slab. Lanterns, torches and candles can also stand on a fence, wall or chain, and lanterns can hang from one. Leaves carry only vines, lichen and hanging moss.

## Loot, spawners, signs and markers

A block can hold something, in two places: as the `fixture` of a `blocks` entry, of furniture or of a character in a drawing, or as a decoration. Fixtures and decorations take the same settings, except that only a fixture can be a sign.

| Field | What it does |
|-------|--------------|
| `loot` | Loot tables, one of which is rolled. Use a table of the pack by its path in `loot/`, or one of the game such as `minecraft:chests/simple_dungeon` |
| `spawner` | The entity a `minecraft:spawner` makes, such as `minecraft:zombie` |
| `sign` | Up to four lines of text for a sign |
| `marker` | A [marker](/iris/23c-markers) from the pack's `markers/` folder, whose spawners bring mobs, villagers or [cushions](/iris/23c-markers#cushions-on-seats). A block that is cut from a material takes a `marker` without a fixture |
| `when` | For a fixture: when this doesn't hold, the block stays but is empty |

Pack loot goes into chests, barrels, dispensers, droppers, hoppers and shulker boxes. Game tables also work in crafters, decorated pots, suspicious sand and suspicious gravel.

`max` keeps contents rare. Save this nest as `procedural/caves/spider-nest.json`: cobwebs everywhere, one spawner and one chest.

```json
{
  "materials": [
    {"role": "floor", "palette": {"palette": [{"block": "minecraft:cobblestone"}, {"block": "minecraft:mossy_cobblestone"}]}},
    {"role": "web", "block": "minecraft:cobweb"}
  ],
  "parts": [
    {"role": "floor", "density": 0.6, "pattern": "PATCHES", "blob": {"radius": [3, 5], "height": 0, "depth": 1}},
    {"role": "web", "mode": "FILL", "density": 0.12, "blob": {"radius": 4, "height": 3, "depth": 0}}
  ],
  "decorations": [
    {"block": "minecraft:spawner", "on": ["floor"], "at": "ABOVE", "chance": 1, "max": 1, "spawner": "minecraft:cave_spider"},
    {"block": "minecraft:chest", "on": ["floor"], "at": "ABOVE", "chance": 1, "max": 1, "loot": ["minecraft:chests/simple_dungeon"]}
  ]
}
```

## Variants and mirroring

`variants` sets how many different objects a procedural object has, from 1 to 64. The same `seed` and settings always give the same objects, on every server.

Two settings on the placement add more variety: `rotation` turns each object, and `mirror: "RANDOM"` flips half of them left to right. A procedural object with stairs, slabs, buds, vines or other blocks that have a shape or a side only turns by quarters, so these blocks still line up. A flipped object keeps its front. Leave mirroring off for objects with text or a fixed handedness. Both are described on [20 - Object Placement](/iris/20-object-placement).

## Reuse pieces with snippets

A part, drawing, material, theme, room, piece of furniture or fixture that several procedural objects share can live in a [snippet](/iris/24-pack-mods-snippets). Save the bark once, as `snippet/procedural-material/weathered-bark.json`:

```json
{
  "role": "wood",
  "block": "minecraft:spruce_log",
  "rules": [
    {"block": "minecraft:stripped_spruce_log", "pattern": "PATCHES", "chance": 0.3},
    {"block": "minecraft:mossy_cobblestone", "height": {"from": 0, "to": 0.1}, "chance": 0.2}
  ]
}
```

Then write `"snippet/procedural-material/weathered-bark"` in the place of a material in any procedural object. The folders are `procedural-part`, `procedural-material`, `procedural-theme`, `procedural-room`, `procedural-furniture`, `procedural-fixture` and `procedural-drawing`.

## Procedural object fields

| Field | Default | What it does |
|-------|---------|--------------|
| `variants` | `6` | How many different objects to build, 1 to 64 |
| `seed` | `1337` | Change it for another set of objects |
| `materials` | required | The [materials](#materials) |
| `parts` | required | The root [parts](#parts) |
| `params` | none | Named numbers |
| `themes` | none | Sets of materials |
| `warps` | none | [Noise warps](#warp-an-object-with-noise) applied in order to the whole shape |
| `wear` | none | [Wear](#wear) |
| `decorations` | none | [Decorations](#decorations) |
| `joined` | `false` | Sets `joined` for every part that doesn't set its own, see [Parts](#parts) |
| `leafDecay` | `true` | Whether leaves can decay, see [Leaf decay](/iris/17b-procedural-trees#leaf-decay) |
| `waterlogged` | `false` | Waterlogs every block that can hold water |
| `sink` | `0` | The share of the height that goes into the ground, from 0 to 1 |
| `rootRole`, `canopyRole`, `rootExtension` | none, none, `4` | How a tree meets the ground, see [Roots](/iris/17b-procedural-trees#roots) |

Limits for one variant: 16,384 parts with all copies, 256 copies in one `branches` or `cluster`, 24 levels of nesting, and 256 blocks from the middle in any direction. Pack validation reports a procedural object that doesn't load, with the part that is wrong. `/iris pack validate` also warns about procedural objects with loose blocks. Only this command looks for them, as it has to draw every procedural object; server starts, downloads, new worlds and hotloads skip it.

### Loose blocks

After the file of the object, the warning names the variants, then the number of loose blocks in the first of them and the position of the lowest one, counted from the middle of the object at ground level:

```none
blocks of #0, #3 hold on only by an edge or corner; #0 has 8, the first at right 2, up 8, out 6; joined connects them
```

| The line says | What it means | What to do |
|---------------|---------------|------------|
| `hold on only by an edge or corner` … `joined connects them` | The blocks meet the rest of the object only diagonally | Set `joined` to `true` for the part or the object |
| `hold on only by an edge or corner` | A piece hangs on by a quarter of its blocks or fewer, and `joined` would not connect it | Move the part closer, or make it larger |
| `touch nothing` | The blocks are apart from the object | Move the part, or lead another part to it |

Curved shapes whose steps meet at the edges aren't reported when `joined` would not change them. If a part floats on purpose, such as a ring around a crystal, set `"joined": false` on that part.

## Which parts make what

Every shape is a procedural object of its own, and biomes and regions only list where it goes. If you are after a familiar kind of object, start from these parts.

| Object | Parts |
|--------|-------|
| Broadleaf tree | `colony` with a leaf `blob` as its `part`. Set `crown` for the silhouette |
| Conifer | `stem` with `branches`, shorter toward the top |
| Mushroom | `stem` with an open, hollow `blob`. A second `blob` in `FILL` mode for the gills |
| Shelf mushrooms | `cluster` with the `SURFACE` layout on a trunk or a log |
| Branching coral | `colony`, or `stem` with `branches` and a `depth` of 2 |
| Brain coral | `blob` with some `roughness` |
| Crystals | `cluster` in a `RING` with `tilt`, made of `HEX` stems that taper to a point |
| Rock spire | `field` with a high `height` and a narrowing `profile`, or a rough `stem` |
| Hoodoo | `field` with `ledges`, and a wider `profile` at the top |
| Basalt columns | `cluster` of `HEX` stems |
| Rock arch | `field` with a `stem` in `CARVE` mode through it, or a `stem` with a `bend` of 180 |
| Hand, claw or giant arm | `hand` |
| Broken column or wall | `stem` or `wall` with `wear` |

Its frequency, terrain rules and rotation belong in the placement: `chance`, `density`, `mode`, `carvingSupport`, `underwater`, `rotation`, `translate` and the ground filter are all on [20 - Object Placement](/iris/20-object-placement).

Related: [12 - Regions](/iris/12-regions), [13 - Biomes](/iris/13-biomes), [15 - Caves & Carving](/iris/15-caves-carving), [18 - Structures Overview](/iris/18-structures-overview), [19 - Objects](/iris/19-objects), [20 - Object Placement](/iris/20-object-placement), [21c - Generated Structures](/iris/21c-generated-structures).
