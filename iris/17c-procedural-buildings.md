---
title: "Procedural Buildings"
description: "Write recipes for houses and towers with rooms, furniture, roofs, themes and decay"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-23T06:00:00.000Z
---
The `building` part makes a whole house or tower: walls, floors, stairs, rooms, windows, doors, a roof and furniture. You give it a size and lists of roofs, windows, doors and rooms to choose from, and every variant is a building of its own. The rest of the file is an ordinary [recipe](/iris/17-procedural-objects).

![The same two-storey cottage in oak, in spruce and in sandstone](/iris-assets/procedural/building-themes.png)

You can build a house with a live preview in the [Object designer](/iris/studio/55-object-designer) of Iris Studio. The settings list for [recipe buildings](/iris/studio/settings/procedural-buildings) has every key with its default and its limits.

## Build a cottage

This cottage takes its blocks from a theme and its furniture from three rooms. Save the four of them as snippets first, so other houses can use them too.

The theme, `snippet/procedural-theme/village/oak.json`:

```json
{
  "name": "oak",
  "materials": [
    {"role": "wall", "block": "minecraft:white_terracotta"},
    {"role": "foundation", "block": "minecraft:cobblestone"},
    {"role": "masonry", "block": "minecraft:stone_bricks"},
    {"role": "frame", "block": "minecraft:oak_log"},
    {"role": "trim", "block": "minecraft:oak_planks"},
    {"role": "floor", "block": "minecraft:oak_planks"},
    {"role": "roof", "block": "minecraft:dark_oak_planks"},
    {"role": "door", "block": "minecraft:spruce_planks"}
  ]
}
```

The kitchen, `snippet/procedural-room/home/kitchen.json`:

```json
{
  "name": "kitchen",
  "levels": ["GROUND"],
  "least": 1,
  "most": 1,
  "hearth": true,
  "smallest": 9,
  "furniture": [
    {"at": "MIDDLE", "blocks": [
      {"form": "FENCE"},
      {"up": 1, "form": "PRESSURE_PLATE"},
      {"out": 1, "form": "STAIRS", "turn": 180},
      {"out": -1, "form": "STAIRS"}
    ]},
    {"at": "WALL", "blocks": [
      {"fixture": {"block": "minecraft:furnace"}},
      {"right": 1, "fixture": {"block": "minecraft:crafting_table"}}
    ]},
    {"at": "CORNER", "blocks": [
      {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_plains_house"]}}
    ]},
    {"at": "CEILING", "blocks": [{"role": "light"}]}
  ]
}
```

The parlor, `snippet/procedural-room/home/parlor.json`:

```json
{
  "name": "parlor",
  "weight": 2,
  "smallest": 9,
  "furniture": [
    {"at": "FLOOR", "blocks": [
      {"fixture": {"block": "minecraft:red_carpet"}},
      {"right": 1, "fixture": {"block": "minecraft:red_carpet"}},
      {"out": 1, "fixture": {"block": "minecraft:red_carpet"}},
      {"right": 1, "out": 1, "fixture": {"block": "minecraft:red_carpet"}}
    ]},
    {"at": "WALL", "row": [2, 4], "blocks": [
      {"fixture": {"block": "minecraft:bookshelf"}},
      {"up": 1, "fixture": {"block": "minecraft:bookshelf"}}
    ]},
    {"at": "WALL", "count": [1, 2], "blocks": [{"form": "STAIRS"}]},
    {"at": "CORNER", "chance": 0.5, "blocks": [{"role": "plants"}]},
    {"at": "CEILING", "blocks": [{"role": "light"}]}
  ]
}
```

The bedroom, `snippet/procedural-room/home/bedroom.json`:

```json
{
  "name": "bedroom",
  "least": 1,
  "most": 3,
  "entrance": false,
  "furniture": [
    {"at": "WALL", "blocks": [{"fixture": {"block": "minecraft:red_bed"}}]},
    {"at": "CORNER", "blocks": [
      {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_plains_house"]}}
    ]},
    {"at": "CEILING", "blocks": [{"role": "light"}]}
  ]
}
```

Now the cottage, `procedural/buildings/cottage.json`:

```json
{
  "variants": 12,
  "params": [
    {"name": "width", "whole": true, "value": [9, 14]},
    {"name": "depth", "whole": true, "value": [9, 13]}
  ],
  "themes": ["snippet/procedural-theme/village/oak"],
  "materials": [
    {"role": "wall", "block": "minecraft:white_terracotta"}
  ],
  "parts": [
    {
      "building": {
        "width": {"param": "width"},
        "depth": {"param": "depth"},
        "footprints": ["RECTANGLE", "RECTANGLE", "L"],
        "storeys": [1, 2],
        "raised": [0, 1],
        "frames": ["TIMBER"],
        "windows": [
          {"width": 1, "height": 2, "shutters": 0.5},
          {"width": 2, "height": 2, "boxes": 0.5}
        ],
        "doors": [{"porch": "CANOPY"}, {"porch": "NONE"}],
        "roofs": [
          {"shape": "GABLE", "pitch": 1, "ridge": "SIDEWAYS"},
          {"shape": "GABLE", "pitch": 1.5, "ridge": "FRONT_TO_BACK"},
          {"shape": "HIP"}
        ],
        "rooms": [
          "snippet/procedural-room/home/kitchen",
          "snippet/procedural-room/home/parlor",
          "snippet/procedural-room/home/bedroom"
        ]
      }
    }
  ]
}
```

Place it like any other object. The front, with the door, looks south until the placement turns it. A field that is a list, such as `roofs` or `windows`, gives each building one of its entries.

## Size and shape

| Field | Default | What it does |
|-------|---------|--------------|
| `width`, `depth` | `11`, `11` | Blocks from side to side and front to back, from 5 to 64. Eaves, porch and everything else that sticks out is included |
| `footprints` | a rectangle | The outlines to choose from, see below |
| `storeys` | `1` | Floors above the ground, up to 12 |
| `storeyHeight` | `4` | Blocks from one floor to the next, from 4 to 9 |
| `wingStoreys` | like the main wing, or one less | Floors of the side wings. More than the main wing makes them towers |
| `basement` | `0` | The chance of a basement |
| `raised` | `0` | Blocks the ground floor stands above the ground, with steps up to the door |
| `jetty` | `0` | 1 lets the upper floors reach out over the front |
| `taper` | `0` | Blocks each side steps in from floor to floor, up to 1. 0.5 steps in every second floor |
| `crown` | `0` | 1 lets the top floor reach out all around |
| `turret` | `0` | The chance of a slim tower for the stairs |
| `leanTo` | `0` | The chance of a low room under a sloping roof against one side |
| `roomSize` | `16` | Blocks of floor per room, from 6. Larger floors are divided into rooms of about this size |

| Footprint | Outline | Needs about |
|-----------|---------|-------------|
| `RECTANGLE` | One block of rooms | any size |
| `L` | A wing coming forward at one corner | 10 by 10 blocks |
| `T` | A wing out of the middle, to the front or the back | 13 blocks of width |
| `U` | A wing coming forward at each side | 15 blocks of width |
| `COURTYARD` | Four wings around an open court | 15 by 15 blocks |
| `OCTAGON`, `ROUND` | A tower | any size |

An outline that doesn't fit the size becomes a rectangle. List an outline twice to see it twice as often, as the cottage does. `taper`, `crown`, `turret` and `leanTo` need a building of one piece: a rectangle, an octagon or a round one. A building with a turret has no taper or crown.

All rooms can be reached from the front door, over stairs where needed. When a small building has no space for its stairs, it gets fewer floors.

## Walls, windows and doors

| Field | Default | What it does |
|-------|---------|--------------|
| `frames` | plain walls | What stands out of the walls, see below |
| `bay` | `3` | Blocks of wall between two posts. Each bay has room for one window |
| `beamEnds` | `false` | Lets the ends of the floor beams stick out at the front and back |
| `windows` | one block wide, two high | The kinds of windows to choose from |
| `doors` | a single door | The front doors to choose from |
| `balcony` | `0` | The chance of a balcony over the front door, in place of a porch |

| Frame | Look |
|-------|------|
| `NONE` | Plain walls |
| `CORNERS` | Posts at the corners and a band around every floor |
| `TIMBER` | Half-timbering with posts, beams and braces |
| `QUOINS` | Corner stones, and a ledge around every floor |
| `PILASTERS` | Shallow columns between the bays |
| `BUTTRESSES` | Sloped supports between the bays, like a church |
| `COURSES` | Ledges around the floors, for tall towers |

| `windows` entry | Default | What it does |
|-----------------|---------|--------------|
| `width`, `height` | `1`, `2` | Size in blocks |
| `chance` | `0.9` | The chance that a bay has a window |
| `sills`, `lintels`, `surrounds` | `true`, `false`, `false` | A sill below, a beam above, or trim all around |
| `arched` | `false` | Rounds the top corners of wide windows |
| `shutters` | `0` | The chance that a building has shutters |
| `boxes` | `0` | The chance that a window has a box of plants |

| `doors` entry | Default | What it does |
|---------------|---------|--------------|
| `width` | `1` | 2 is a double door, 3 a barn door that stands open |
| `open`, `arched` | `false` | Leaves the doorway open, or rounds its top |
| `porch` | `NONE` | `NONE`, `CANOPY` (a small roof) or `PORCH` (a roof on two posts) |
| `light` | `true` | Hangs a light beside the door |

## Roofs

`roofs` lists the roofs to choose from. They take the fields of the [roof part](/iris/17-procedural-objects#box-wall-roof-and-steps), and without a list the building gets a gable roof of pitch 1.

| Field | Default | What it does |
|-------|---------|--------------|
| `roofs` | a gable roof | Roofs to choose from |
| `wingRoofs` | like the main roof | Roofs for turrets, and for wings higher or lower than the main one |
| `openRoof` | `false` | Leaves out the top ceiling, so the top floor is open to the roof |
| `dormers` | `0` | The chance of windows built out of a sloped roof |

`GABLE`, `HIP` and `GAMBREL` suit houses. Give round and octagonal towers a `CONE` or a `DOME`, or a `FLAT` roof with `battlements`. A `pitch` of 2 or more makes a steep spire. Round and octagonal buildings have no dormers and no balcony.

An entry of `roofs` or `wingRoofs` can have a `when`, a [condition](/iris/17-procedural-objects#params-choices-and-themes) such as a theme or a param. The building chooses among the roofs whose condition holds. See [Themes](#themes) for an example.

## Rooms and furniture

![Two cottages cut open: the ground floor of an L-shaped one with a fireplace, and the ground floor and upper floor of a larger one with six rooms](/iris-assets/procedural/building-rooms.png)

`rooms` lists the kinds of rooms. Each kind says where it may go and what stands in it.

| Room field | Default | What it does |
|------------|---------|--------------|
| `name` | none | What it is |
| `weight` | `1` | How often it is picked compared to the others that fit |
| `least`, `most` | `0`, no limit | How many of it a building has. `least` is filled first, in the largest rooms |
| `smallest`, `largest` | `4`, any size | Floor area it fits, in blocks |
| `levels` | all | `GROUND`, `UPPER` or `BASEMENT` |
| `entrance` | `true` | Whether the front door may open into it |
| `hearth` | `false` | Gives it a fireplace, with a chimney through the roof. A building has one |
| `furniture` | none | What stands in it. Pieces named first are placed first |

| Furniture field | Default | What it does |
|-----------------|---------|--------------|
| `at` | `WALL` | Where it goes, see below |
| `count` | `1` | How many the room gets, as far as there is space |
| `row` | `1` | How many stand side by side, such as a row of shelves |
| `chance` | `1` | The chance that the room has it |
| `when` | none | A [condition](/iris/17-procedural-objects#params-choices-and-themes), such as a param or how worn the building is |
| `blocks` | required | Its blocks |

| Spot | Where |
|------|-------|
| `WALL` | With its back to a wall |
| `CORNER` | In a corner |
| `FAR_WALL` | Against the wall opposite the door, such as an altar or a throne |
| `MIDDLE` | Away from the walls |
| `ROWS` | In rows facing away from the door, such as pews. `count` is the number of rows |
| `CEILING` | Hanging from the ceiling |
| `HIGH_ON_WALL` | On the wall at head height |
| `FLOOR` | Flat on the floor, such as a rug |

The `blocks` of a piece work as in the [blocks part](/iris/17-procedural-objects#blocks): `right`, `up` and `out` count from its spot, seen from inside the room, and a block is cut from a role or is a `fixture` with [loot](/iris/17-procedural-objects#loot-spawners-signs-and-markers). For `CEILING`, `up` counts downward. A bed brings its other half. Blocks without a role or fixture use the role `furniture`.

Furniture never blocks a door, the stairs or the only way through a room. A piece that finds no free spot is left out.

A param can pick between pieces. This forge has one of three workstations. The recipe that uses it declares the param `smith`: `{"name": "smith", "whole": true, "value": [1, 3]}`.

```json
{
  "name": "forge",
  "levels": ["GROUND"],
  "least": 1,
  "most": 1,
  "hearth": true,
  "furniture": [
    {"at": "WALL", "when": {"param": "smith", "min": 1, "max": 1}, "blocks": [{"fixture": {"block": "minecraft:blast_furnace"}}]},
    {"at": "WALL", "when": {"param": "smith", "min": 2, "max": 2}, "blocks": [{"fixture": {"block": "minecraft:smithing_table"}}]},
    {"at": "WALL", "when": {"param": "smith", "min": 3, "max": 3}, "blocks": [{"fixture": {"block": "minecraft:grindstone[face=floor]"}}]},
    {"at": "CORNER", "blocks": [{"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_toolsmith"]}}]}
  ]
}
```

> Villagers take their job from a workstation nearby. Give each house one workstation at most, and store things in chests: a barrel is the workstation of a fisherman.
{.is-info}

## Materials of a building

A building uses these roles. Give it `wall`, `floor` and `roof`, and add others where you want a different block. A role without a material takes the one in the last column.

| Role | Used for | Falls back to |
|------|----------|---------------|
| `wall` | Outer walls | nothing, always set it |
| `upper` | Walls of the upper floors | `wall` |
| `gable` | Walls below the roof | `upper` |
| `inner` | Walls between rooms | `wall` |
| `foundation` | The base, and basement walls | `wall` |
| `trim` | Ledges, corner stones, sills and lintels | `wall` |
| `frame` | Posts and beams | `trim` |
| `floor` | Floors and ceilings | `frame` |
| `roof` | Roofs | `trim` |
| `steps` | Stairs and steps | `foundation` |
| `chimney` | Fireplace and chimney | `foundation` |
| `door` | Doors | `floor` |
| `shutter` | Shutters | `door` |
| `furniture` | Tables, chairs and shelves | `floor` |
| `fence` | Railings | `frame` |
| `window` | Windows | glass panes |
| `light` | Lights | lanterns |
| `plants` | Window boxes | potted tulips |

Name full blocks such as `minecraft:oak_planks`. The stairs, slabs, fences and doors of the same set are found by name. When a block has none, set them with `forms`, see [Materials](/iris/17-procedural-objects#materials).

## Themes

A theme swaps the materials of a building in one go, as in the picture at the top. The recipe's `themes` are the looks it may have on its own, one drawn per variant. A [structure layout](/iris/21c-generated-structures) brings its own themes, which replace those of every building in it, so a village is all of one kind.

This is the spruce theme of the picture, `snippet/procedural-theme/village/spruce.json`:

```json
{
  "name": "spruce",
  "materials": [
    {"role": "wall", "block": "minecraft:spruce_planks"},
    {"role": "foundation", "block": "minecraft:stone_bricks"},
    {"role": "masonry", "block": "minecraft:deepslate_bricks"},
    {"role": "frame", "block": "minecraft:stripped_dark_oak_log"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:spruce_planks"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"},
    {"role": "door", "block": "minecraft:dark_oak_planks"}
  ]
}
```

| Field | Default | What it does |
|-------|---------|--------------|
| `name` | none | A name for conditions |
| `weight` | `1` | How often it is drawn compared to the others |
| `materials` | required | One [material](/iris/17-procedural-objects#materials) per role |
| `params` | none | Values for params of the recipe. Params the recipe doesn't have are ignored |

A theme's material replaces the recipe's material of the same role. Roles that the theme leaves out keep the recipe's own blocks. A theme may also hold roles that only some recipes use, such as `masonry` above.

To use another role of the theme, set `takes` on the recipe's material. This watchtower has walls of the theme's `masonry`, so it stays a stone tower between timber houses. Save it as `procedural/buildings/watchtower.json`.

```json
{
  "variants": 8,
  "materials": [
    {"role": "wall", "takes": "masonry", "block": "minecraft:stone_bricks"},
    {"role": "foundation", "block": "minecraft:cobblestone"},
    {"role": "trim", "takes": "foundation", "block": "minecraft:polished_andesite"},
    {"role": "floor", "block": "minecraft:spruce_planks"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"}
  ],
  "parts": [
    {
      "building": {
        "width": 13,
        "depth": 13,
        "footprints": ["ROUND", "OCTAGON"],
        "storeys": [3, 5],
        "storeyHeight": 5,
        "crown": 1,
        "frames": ["COURSES"],
        "windows": [{"width": 1, "height": 2, "chance": 0.6, "sills": false}],
        "roofs": [{"shape": "CONE", "pitch": 2}, {"shape": "FLAT", "battlements": true}]
      }
    }
  ],
  "wear": {
    "decay": [0, 0.2],
    "keep": ["foundation"]
  }
}
```

On its own, or with a theme that has no `masonry`, the tower uses the blocks written in the recipe.

A theme can also change the shape of a building through `params`. This desert theme sets a param named `flat`:

```json
{
  "name": "desert",
  "materials": [
    {"role": "wall", "block": "minecraft:sandstone"},
    {"role": "floor", "block": "minecraft:cut_sandstone"},
    {"role": "roof", "block": "minecraft:smooth_sandstone"}
  ],
  "params": [{"name": "flat", "value": 1}]
}
```

The recipe declares `flat` as 0 and has a roof for each value, so its houses get gable roofs and the ones of the desert flat roofs:

```json
{
  "params": [{"name": "flat", "value": 0}],
  "parts": [
    {
      "building": {
        "roofs": [
          {"when": {"param": "flat", "max": 0}, "shape": "GABLE"},
          {"when": {"param": "flat", "min": 1}, "shape": "FLAT"}
        ]
      }
    }
  ]
}
```

## Decay

![The cottage intact, then with holes in its roof, with its upper floor open, and as walls around an overgrown floor](/iris-assets/procedural/building-decay.png)

`wear` ages a building as it does any other object: glass, doors and furniture go first, roofs and floors fall through, and walls crumble from the top. See [Wear](/iris/17-procedural-objects#wear) for its fields. The watchtower above has a `decay` from 0 to 0.2, so some are intact and some have lost a few stones, and it keeps its foundation.

To furnish ruins differently, give pieces of furniture a `when` with `decay`: cobwebs from 0.4, or a chest with better loot only where the house still stands.

## Fit a plot

Structure layouts hand every building a plot. Declare params named `width` and `depth` and use them for the size of the building, as the cottage does, and it fills the plot it gets. The `value` of the params is the size it has when placed on its own, and layouts choose plots within it.

A building without these params keeps the sizes of its variants, and gets a plot for the largest of them. Use this for towers and landmarks.

Everything the building has stays inside `width` and `depth`, so buildings on neighboring plots never touch.

The towers and gates of a wall can also declare a param named `rampart`, the height of the walk on top of it. See [Walls](/iris/21c-generated-structures#walls).

Related: [17 - Procedural Objects](/iris/17-procedural-objects), [21c - Generated Structures](/iris/21c-generated-structures), [24 - Pack Mods & Snippets](/iris/24-pack-mods-snippets).
