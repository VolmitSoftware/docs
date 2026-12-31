---
title: "Procedural Buildings"
description: "Write procedural objects for houses and towers with rooms, furniture, roofs, themes and decay"
published: true
date: 2026-12-30T09:37:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-23T06:00:00.000Z
---
The `building` part makes a whole house or tower: walls, floors, stairs, rooms, windows, doors, a roof and furniture. You give it a size and lists of roofs, windows, doors and rooms to choose from, and every variant is a building of its own. The rest of the file is an ordinary [procedural object](/iris/17-procedural-objects).

![The same two-storey cottage in oak, in spruce and in sandstone](/iris-assets/procedural/building-themes.png)

[Make a House](/iris/procedural/04-houses) builds one step by step. You can also build a house with a live preview in Iris Studio. [Make a house](/iris/studio/63b-generated-structures#make-a-house) shows the steps, from a template to rooms, furniture and themes of your own. The settings list for [procedural buildings](/iris/studio/settings/procedural-buildings) has every key with its default and its limits.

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

None of these four, nor `jetty`, goes together with the `lean`, `sway` or `swell` of [crooked walls](#crooked-and-curved-walls).

All rooms can be reached from the front door, over stairs where needed. When a small building has no space for its stairs, it gets fewer floors.

## Crooked and curved walls

![Two crooked houses with bent roofs, and two round towers that bend about as they rise](https://media.volmitsoftware.com/iris-assets/structures/crooked-houses.webp)

These fields bend the walls block by block. Posts, windows, rooms, stairs and the chimney follow. All of them are 0 when left out.

| Field | Limit | What it does |
|-------|-------|--------------|
| `lean` | 3 | Blocks the walls lean over to one side per floor |
| `leanSide` | | The side it leans to, seen from the front: `EAST` is right, `WEST` left, `NORTH` back, `SOUTH` forward. Without it, each building leans left or right, or forward on a deep plot |
| `sway` | 2 | Blocks each floor is pushed off the middle, each one to another side |
| `swell` | 2 | Blocks the walls move out on every side per floor, little below and more at the top. The top gets at most twice as wide as the ground floor. Not for `U` and `COURTYARD` |
| `foot` | 4 | Blocks the walls spread out where they meet the ground, like roots |
| `skirt` | 3 | Blocks a small roof reaches out all around at every upper floor. Its corners curl up and carry lanterns as the main roof says |

A building bends only as far as its `width` and `depth` allow, so make them larger than for a straight house. Add up the ground floor (7 to 11 blocks), `lean` times the floors, and twice the sum of `swell` times the floors and the overhang of the roof. A `foot` that reaches further out than that counts instead. With four floors, 13 blocks are enough for a `lean` of 1, and 25 for a `lean` of 2 with a `swell` of 0.5.

A `storeyHeight` of 5 or 6 bends most smoothly, and leaves room for windows above a `skirt`. A building with a `skirt` has no balcony. A round or octagonal tower only 7 to 9 blocks wide moves its walls from floor to floor and not block by block, so its rooms and windows stay whole.

Save this as `procedural/buildings/crooked-house.json`. It uses the rooms of the cottage above. One roll of `crookedness` controls the walls on every floor. Set its value to `0` for straight walls, `1` for a slight lean or `2` for a strong lean. Use `[0, 2]` for all three, or `[0, 1]` to leave out the strongest lean. The roof and the footprint have their own choices.

```json
{
  "variants": 12,
  "params": [
    {"name": "width", "whole": true, "value": [21, 25]},
    {"name": "depth", "whole": true, "value": [15, 19]},
    {"name": "crookedness", "whole": true, "value": [0, 2]},
    {"name": "roof_bend", "whole": true, "value": [2, 4]},
    {"name": "roof_tilt", "whole": true, "value": [0, 2]},
    {"name": "room_size", "whole": true, "value": [32, 58]}
  ],
  "materials": [
    {"role": "wall", "block": "minecraft:gray_terracotta"},
    {"role": "foundation", "block": "minecraft:cobbled_deepslate"},
    {"role": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "trim", "block": "minecraft:polished_andesite"},
    {"role": "floor", "block": "minecraft:dark_oak_planks"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"},
    {"role": "finial", "block": "minecraft:iron_bars"}
  ],
  "parts": [
    {
      "building": {
        "width": {"param": "width"},
        "depth": {"param": "depth"},
        "storeys": [3, 4],
        "storeyHeight": 5,
        "footprints": ["RECTANGLE", "L", "T"],
        "lean": {"param": "crookedness", "times": 0.9},
        "sway": {"param": "crookedness", "times": 0.4},
        "swell": {"param": "crookedness", "times": 0.23},
        "roomSize": {"param": "room_size"},
        "foot": 2,
        "frames": ["CORNERS"],
        "windows": [{"width": 2, "height": 3, "surrounds": true}],
        "roofs": [
          {"shape": "GABLE", "pitch": 2, "overhang": 2, "bend": {"param": "roof_bend"}, "tilt": {"param": "roof_tilt"}},
          {"shape": "HIP", "pitch": 2, "overhang": 2, "bend": {"param": "roof_bend"}, "tilt": {"param": "roof_tilt"}, "finial": 2}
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

To vary the furniture too, add `{"name": "layout", "whole": true, "value": [0, 2]}` and `{"name": "decor", "whole": true, "value": [1, 3]}` to `params`. Add the following three entries to the `furniture` list of a room. Each variant picks a spot for the lecterns and tries to place as many as `decor` asks for. Setting `decor` to `0` skips them.

```json
[
  {"at": "WALL", "when": {"param": "layout", "min": 0, "max": 0}, "count": {"param": "decor"}, "blocks": [{"fixture": {"block": "minecraft:lectern"}}]},
  {"at": "MIDDLE", "when": {"param": "layout", "min": 1, "max": 1}, "count": {"param": "decor"}, "blocks": [{"fixture": {"block": "minecraft:lectern"}}]},
  {"at": "FAR_WALL", "when": {"param": "layout", "min": 2, "max": 2}, "count": {"param": "decor"}, "blocks": [{"fixture": {"block": "minecraft:lectern"}}]}
]
```

Use a copy of the room snippet if other buildings share the original. The [Crooked house and Domed tower templates](/iris/studio/63b-generated-structures#vary-the-lean-roof-and-furniture) already include these params and room rules.

![Three wall angles on a tall house, three roof profiles on a large house and three furniture layouts on the same ground floor](https://media.volmitsoftware.com/iris-assets/structures/house-choices.webp)

`skirt` together with `taper` makes a pagoda. Every floor steps in by one block, and every roof corner curls up:

```json
{
  "building": {
    "width": 21,
    "depth": 21,
    "storeys": 4,
    "storeyHeight": 5,
    "taper": 1,
    "skirt": 2,
    "frames": ["CORNERS"],
    "roofs": [{"shape": "HIP", "overhang": 3, "sweep": 2, "lanterns": true, "finial": 3}]
  }
}
```

## Walls, windows and doors

For repeated windows on a custom facade, put a [cluster](/iris/17-procedural-objects#cluster) after the wall. Set `layout` to `BAYS`, `radius` to 10, `margin` to 1, `spacing` to 6 and `facing` to 0. Three equal bays fill the 18 usable blocks. Change the radius to 16 for five bays. Use a group as the copy to keep a window, trim and planter together. **Fitted gallery** in [Studio](/iris/studio/56-procedural#the-templates) gives a complete example.

When leaning an upper wall with a modifier, turn on `mask.protectAccess` on that modifier. Check the doorway and stairwell in a cutaway. This keeps the passages already defined in the incoming model clear during the change.

![Four houses: mixed windows of all shapes, a wide chimney with pots, a tower with two galleries, and an attic with its roof cut open](https://media.volmitsoftware.com/iris-assets/structures/house-details.webp)

| Field | Default | What it does |
|-------|---------|--------------|
| `frames` | plain walls | What stands out of the walls, see below |
| `bay` | `3` | Blocks of wall between two posts. Each bay has room for one window |
| `beamEnds` | `false` | Lets the ends of the floor beams stick out at the front and back |
| `windows` | one block wide, two high | The kinds of windows to choose from |
| `mixedWindows` | `false` | Draws every window on its own from the `windows` list, and hangs it a little higher or lower. Tall ones go down to the floor |
| `slantedWindows` | `0` | The chance of a window in each slanted part of the walls of a `ROUND` or `OCTAGON` building, on every floor: one column of whole glass |
| `doors` | a single door | The front doors to choose from |
| `balcony` | `0` | The chance of a balcony over the front door, in place of a porch |
| `oriels` | `0` | The chance of bay windows: large windows one or two blocks out of the wall, over one or more floors, with a small roof of their own. They need a block or two of room beside the walls. Not together with `skirt` |
| `galleries` | `0` | The chance of round balconies that run all the way around a `ROUND` or `OCTAGON` building, on one or two of its upper floors, each with a door onto it. They need two floors and a plot 13 blocks wide, better 17 to 21. Not together with `skirt` |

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
| `shape` | `SQUARE` | The outline of the glass, see below |
| `shutters` | `0` | The chance that a building has shutters |
| `boxes` | `0` | The chance that a window has a box of plants |

| `doors` entry | Default | What it does |
|---------------|---------|--------------|
| `width` | `1` | 2 is a double door, 3 a barn door that stands open |
| `open` | `false` | Leaves the doorway open |
| `shape` | `SQUARE` | The outline of the doorway, see below |
| `surround` | `false` | A ring of the role `foundation` around the doorway. It stands out one block where there is room |
| `porch` | `NONE` | `NONE`, `CANOPY` (a small roof) or `PORCH` (a roof on two posts) |
| `light` | `true` | Hangs a light beside the door |

| Shape | Look |
|-------|------|
| `SQUARE` | Straight corners |
| `ARCHED` | Rounded top corners, from 2 blocks of width on |
| `POINTED` | A tip at the top, like a church window. From 3 blocks wide and high on |
| `ROUND` | A circle, from 3 blocks wide and high on |

An opening too small for its shape is `ARCHED`, and `SQUARE` where that doesn't fit either. A `ROUND` or `POINTED` door is a ring of the role `door` around a single or double door, so it takes more wall than the door is wide. A `storeyHeight` of 5 leaves room for a full `POINTED` one.

This house has a round door in a ring of stone, and no two windows need to be alike:

```json
{
  "building": {
    "width": 17,
    "depth": 13,
    "storeyHeight": 5,
    "mixedWindows": true,
    "windows": [
      {"width": 1, "height": 3, "shape": "ARCHED"},
      {"width": 3, "height": 3, "shape": "ROUND"},
      {"width": 2, "height": 2, "shutters": 0.5}
    ],
    "doors": [{"width": 2, "shape": "ROUND", "surround": true}]
  }
}
```

Flowers and ivy from the `decorations` of the object stay outside: those with `at` set to `GROUND` or `SIDE` never grow in the rooms.

## Roofs

![Eight roofs: a bent gable, a sagging gable, a hip with swept corners, a mansard with a railing, a witch hat, an onion, a mushroom and a cone with turrets](https://media.volmitsoftware.com/iris-assets/structures/roof-shapes.webp)

| Field | Default | What it does |
|-------|---------|--------------|
| `roofs` | a gable roof of pitch 1 | Roofs to choose from |
| `roofSalt` | `0` | A nonzero integer gives roof choices and their styles separate random draws. Change it to try another roof with the same floor and window draws. A wider overhang or an attic can still affect the plan |
| `wingRoofs` | like the main roof | Roofs for turrets, and for wings higher or lower than the main one |
| `openRoof` | `false` | Leaves out the top ceiling, so the top floor is open to the roof |
| `dormers` | `0` | The chance of windows built out of a sloped roof |
| `attic` | `0` | The chance that the space under a `GABLE`, `GAMBREL`, `HIP` or `MANSARD` roof is a floor of its own, with stairs or a ladder, rooms of the level `UPPER` and windows in the gables. `openRoof` does nothing where there is an attic |
| `chimneys` | a plain one | The kinds of chimneys to choose from, see [below](#chimneys) |

| Shape | Look | Goes well on |
|-------|------|--------------|
| `GABLE` | Two slopes and a ridge | Houses |
| `HIP` | A slope on every side | Houses, pagodas |
| `GAMBREL` | Two slopes, steep below and shallow above, like a barn | Barns, houses |
| `MANSARD` | Steep hollow sides that sweep out at the eaves, with a flat top | Town houses and towers |
| `SHED` | One slope | Lean-tos, stalls |
| `FLAT` | A deck behind a parapet, with or without battlements | Desert houses, towers |
| `CONE` | A pointed roof | Round and octagonal towers |
| `DOME` | A half ball | Round and octagonal buildings |
| `WITCH_HAT` | A broad flat brim under a steep, hollow point | Round and octagonal buildings, wings |
| `ONION` | A small, high cap that swells past the walls and ends in a needle | Round and octagonal towers 3 to 9 blocks wide |
| `MUSHROOM` | A round cap with a rim curled down, gills below and spots above | Every outline |

Every entry of `roofs` and `wingRoofs` takes these settings. The last column names the shapes that use it.

| Setting | Default | What it does | Shapes |
|---------|---------|--------------|--------|
| `pitch` | `1` | Blocks it rises per block inward, from 0.25 to 4. 2 or more makes a steep spire | all but `FLAT` |
| `ridge` | `LONG` | Which way the ridge runs: `LONG`, `SIDEWAYS` or `FRONT_TO_BACK` | `GABLE`, `GAMBREL`, `SHED` |
| `overhang` | `1` | Blocks it reaches past the walls, up to 3 | all |
| `flare` | `0` | Blocks from the edge over which it rises at half the pitch | sloped roofs |
| `parapet` | `1` | How far the parapet stands above the deck | `FLAT` |
| `battlements` | `false` | Gives the parapet battlements | `FLAT` |
| `bend` | `0` | Blocks the tip or the ridge leans over to one side, up to 12. A bent slope is hollow: steep above, sweeping out at the eaves | `WITCH_HAT`, `CONE`, `ONION`, `GABLE`, `HIP`, `GAMBREL`, `MANSARD` |
| `tilt` | `0` | Blocks one end of the ridge is higher than the other, up to 8 | `GABLE`, `HIP`, `GAMBREL`, `MANSARD` |
| `sag` | `0` | Blocks the middle of the ridge hangs below its ends, up to 4 | `GABLE`, `HIP`, `GAMBREL`, `MANSARD` |
| `sweep` | `0` | Blocks the corners of the eaves curl up, up to 4. Give it an overhang of 2 or 3 | `GABLE`, `HIP`, `GAMBREL`, `MANSARD`, `SHED` |
| `lanterns` | `false` | Hangs a light under every corner of the eaves. Needs an overhang | `GABLE`, `HIP`, `GAMBREL`, `MANSARD`, `SHED` |
| `bulge` | `2` | Blocks it swells past its edge, up to 6. 1 or 2 suits an onion | `ONION`, `MUSHROOM` |
| `spots` | `0` | How much of the cap is covered in spots, from 0 to 1 | `MUSHROOM` |
| `ribs` | `0` | Stripes from the edge to the tip, up to 24. Take 3 or 4 on a roof 7 to 9 blocks wide, and 6 on 15 | `DOME`, `ONION`, `CONE`, `WITCH_HAT` |
| `twist` | `0` | Turns the stripes make on their way up, from -2 to 2 | with `ribs` |
| `finial` | one block of `trim` on domes and steep roofs | How tall the posts on the tip, the ridge ends or the corners of a flat top are, up to 8 | roofs with a tip or a ridge, `MANSARD` |
| `crest` | `false` | Runs a railing along the ridge or around the flat top | roofs with a ridge, `MANSARD` |
| `turrets` | `0` | Small turrets with pointed caps on the brim, up to 4. Needs walls 7 blocks wide or more, best with an overhang of 2 | `WITCH_HAT`, `CONE` |

The side to which a roof bends, and the higher end of a tilted ridge, are drawn per variant. Everything a roof reaches past the walls counts into `width` and `depth` of the building. For a mushroom that is `overhang` plus `bulge` on every side. The eaves of a roof stop where they meet the walls or the roof of another wing.

Round and octagonal buildings have no dormers and no `balcony`. Give them `galleries` instead.

An attic needs 4 blocks of air under the ridge. A `pitch` of 2 gives that to a house 9 blocks wide, and a `pitch` of 1 to one of about 13.

This toadstool is a round house 9 blocks wide under a cap of 17. Save it as `procedural/buildings/toadstool.json`.

```json
{
  "variants": 8,
  "materials": [
    {"role": "wall", "block": "minecraft:mushroom_stem"},
    {"role": "trim", "block": "minecraft:stripped_birch_wood"},
    {"role": "floor", "block": "minecraft:birch_planks"},
    {"role": "roof", "block": "minecraft:red_mushroom_block"},
    {"role": "spot", "block": "minecraft:smooth_quartz"},
    {"role": "gill", "block": "minecraft:mushroom_stem"},
    {"role": "door", "block": "minecraft:mangrove_planks"}
  ],
  "parts": [
    {
      "building": {
        "width": 17,
        "depth": 17,
        "footprints": ["ROUND"],
        "storeys": 2,
        "foot": 1,
        "roofs": [{"shape": "MUSHROOM", "pitch": 0.9, "overhang": 2, "bulge": 2, "spots": 0.25}],
        "rooms": [
          "snippet/procedural-room/home/kitchen",
          "snippet/procedural-room/home/bedroom"
        ]
      }
    }
  ]
}
```

A `pitch` of 0.6 makes a flat table cap, and 2 a tall ink cap.

An entry of `roofs` or `wingRoofs` can have a `when`, a [condition](/iris/17-procedural-objects#params-choices-and-themes) such as a theme or a param. The building chooses among the roofs whose condition holds. See [Themes](#themes) for an example.

### Chimneys

A chimney stands over the fireplace, so the building needs a room with `hearth`. Every entry of `chimneys` is one kind:

| `chimneys` entry | Default | What it does |
|------------------|---------|--------------|
| `width` | `1` | Blocks across, up to 3. From 2 on it is a stack of stone that stands on a wider foot, and 3 smokes |
| `rise` | `2` | Blocks it stands above the roof around it, up to 12 |
| `crooked` | `false` | Lets it step to the side once or twice on its way up. It then rises 3 blocks or more |
| `pots` | `false` | Puts pots on top, some taller than others |

A wide chimney needs a plot 4 blocks wider than the house, and gets narrower where it has no room.

```json
{
  "building": {
    "width": 15,
    "depth": 13,
    "attic": 1,
    "dormers": 0.5,
    "roofs": [{"shape": "GABLE", "pitch": 2}],
    "chimneys": [
      {"width": 2, "rise": [4, 8], "crooked": true},
      {"width": 3, "rise": 3, "pots": true}
    ],
    "rooms": [
      "snippet/procedural-room/home/kitchen",
      "snippet/procedural-room/home/bedroom"
    ]
  }
}
```

## Rooms and furniture

To favor a pantry off a kitchen, list `{"name":"kitchen","least":1,"levels":["GROUND"]}` before `{"name":"pantry","beside":"kitchen","least":1,"levels":["GROUND"]}` in `rooms`. Iris first looks for a fitting room with an interior doorway into an assigned kitchen. A shared wall alone does not count. If none fits, the ordinary size and floor rules still apply. For rooms drawn by weight, a matching neighbor multiplies the weight by four.

![Two cottages cut open: the ground floor of an L-shaped one with a fireplace, and the ground floor and upper floor of a larger one with six rooms](/iris-assets/procedural/building-rooms.png)

`rooms` lists the kinds of rooms. Each kind says where it may go and what stands in it.

Set `furnitureSalt` on the building to a nonzero integer to draw furniture placement separately from the facade. For example, keep the seed and room definitions and change `furnitureSalt` from `1` to `2` to refurnish the same plan. Both salts default to `0`, which uses the building’s shared draws. Switching from shared to separate roof draws can change the rest of the building once.

| Room field | Default | What it does |
|------------|---------|--------------|
| `name` | none | What it is |
| `weight` | `1` | How often it is picked compared to the others that fit |
| `least`, `most` | `0`, no limit | How many of it a building has. `least` is filled first, in the largest rooms. `most` holds while another kind fits: rooms left over take the kind with the highest `most`, then the highest `weight` |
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

The `blocks` of a piece work as in the [blocks part](/iris/17-procedural-objects#blocks): `right`, `up` and `out` count from its spot, seen from inside the room, and a block is cut from a role or is a `fixture` with [loot](/iris/17-procedural-objects#loot-spawners-signs-and-markers). For `CEILING`, `up` counts downward. A bed brings its other half. Blocks without a role or fixture use the role `furniture`. A `marker` on a chair can lay a [cushion](/iris/23c-markers#cushions-on-seats) on it.

Furniture never blocks a door, the stairs or the only way through a room. A piece that finds no free spot is left out.

A param can pick between pieces. This forge has one of three workstations. The object that uses it declares the param `smith`: `{"name": "smith", "whole": true, "value": [1, 3]}`.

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

## Draw a building by hand

![A crooked keep in the sketch of Iris Studio, and the floor plan of its fourth layer](https://media.volmitsoftware.com/iris-assets/structures/drawing.webp)

Where no setting gives the shape you want, draw it. The part `drawing` is a floor plan for every layer, written in characters, and a `legend` that says which block each character is.

This lodge is 7 blocks wide and 5 deep, with a doorway in the front, a bed and a chest. Save it as `procedural/buildings/lodge.json`.

```json
{
  "variants": 1,
  "materials": [
    {"role": "wall", "block": "minecraft:stone_bricks"},
    {"role": "floor", "block": "minecraft:spruce_planks"},
    {"role": "roof", "block": "minecraft:dark_oak_planks"}
  ],
  "parts": [
    {
      "drawing": {
        "legend": [
          {"symbol": "#", "role": "wall"},
          {"symbol": "_", "role": "floor"},
          {"symbol": "=", "role": "roof"},
          {"symbol": "^>v<", "role": "roof", "form": "STAIRS"},
          {"symbol": "w", "fixture": {"block": "minecraft:glass_pane"}},
          {"symbol": "b", "fixture": {"block": "minecraft:red_bed"}},
          {"symbol": "c", "fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_plains_house"]}},
          {"symbol": "L", "fixture": {"block": "minecraft:lantern"}}
        ],
        "layers": [
          {"rows": [
            "#######",
            "#_____#",
            "#_____#",
            "#_____#",
            "###_###"
          ]},
          {"rows": [
            "#######",
            "#b   c#",
            "#     #",
            "#    L#",
            "### ###"
          ]},
          {"rows": [
            "##w#w##",
            "#     #",
            "w     w",
            "#     #",
            "### ###"
          ]},
          {"rows": [
            "#######",
            "#     #",
            "#     #",
            "#     #",
            "#######"
          ]},
          {"rows": [
            "vvvvvvv",
            "#     #",
            "#     #",
            "#     #",
            "^^^^^^^"
          ]},
          {"out": 1, "rows": [
            "vvvvvvv",
            "#     #",
            "^^^^^^^"
          ]},
          {"out": 2, "rows": [
            "======="
          ]}
        ]
      }
    }
  ]
}
```

The layers go from the bottom to the top, and the last row of each is the front.

| `legend` entry | Default | What it does |
|----------------|---------|--------------|
| `symbol` | required | The character, anything but a space. Four characters such as `^>v<` stand for one block turned by 0, 90, 180 and 270 degrees. The arrow points at the tall side of a stair |
| `role` | the part's role | The material the block is cut from |
| `form` | `FULL` | What it is cut to, such as `STAIRS` or `SLAB`, see [Blocks](/iris/17-procedural-objects#blocks) |
| `turn` | none | Degrees it is turned clockwise from facing the front. A log stands upright, and lies down once it has a `turn` |
| `upper` | `false` | Puts a slab, stair or trapdoor in the upper half of its spot |
| `fixture` | none | A block of its own instead, with [what it holds](/iris/17-procedural-objects#loot-spawners-signs-and-markers). A bed brings its other half |
| `marker` | none | A [marker](/iris/23c-markers) placed on the block when it has no `fixture`, such as one that lays a [cushion](/iris/23c-markers#cushions-on-seats) on a chair |
| `clear` | `false` | Takes away what earlier parts placed there, such as the inside of a box. Below the ground the object stands on, the position is dug out |

| `layers` entry | Default | What it does |
|----------------|---------|--------------|
| `rows` | none | The layer seen from above, one character per block. A space changes nothing. A layer without rows only takes up its height |
| `height` | `1` | How many blocks up the rows repeat |
| `right`, `out` | `0`, `0` | Empty columns on the left and empty rows at the back that you don't have to write |

A drawing stands centered on its spot like a box, and can be up to 128 blocks wide, deep and high. Themes and `wear` change it like any other built part. `/iris pack validate` names the layer and the row of a mistake.

A drawing can be a file of its own. Save the object with `legend` and `layers` as `snippet/procedural-drawing/village/lodge.json`, and name it in every part that needs it. This part places the lodge with left and right swapped, and turned to the side:

```json
{
  "drawing": "snippet/procedural-drawing/village/lodge",
  "mirror": true,
  "turn": 90
}
```

`mirror` works for a `building` and the other built parts too, see [How a procedural object grows](/iris/17-procedural-objects#how-a-procedural-object-grows). Stairs, doors and beds follow.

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
| `spot` | Spots of a mushroom, stripes of `ribs` | `trim` |
| `gill` | The underside of a mushroom | `floor` |
| `finial` | Posts on tips and ridges, the `crest` | `fence` |
| `plants` | Window boxes | potted tulips |

Name full blocks such as `minecraft:oak_planks`. The stairs, slabs, fences and doors of the same set are found by name. When a block has none, set them with `forms`, see [Materials](/iris/17-procedural-objects#materials).

## Themes

A theme swaps the materials of a building in one go, as in the picture at the top. The object's `themes` are the looks it may have on its own, one drawn per variant. A [structure layout](/iris/21c-generated-structures) brings its own themes, which replace those of every building in it, so a village is all of one kind.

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
| `params` | none | Values for params of the object. Params the object doesn't have are ignored |

A theme's material replaces the object's material of the same role. Roles that the theme leaves out keep the object's own blocks. A theme may also hold roles that only some procedural objects use, such as `masonry` above.

To use another role of the theme, set `takes` on the object's material. This watchtower has walls of the theme's `masonry`, so it stays a stone tower between timber houses. Save it as `procedural/buildings/watchtower.json`.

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

On its own, or with a theme that has no `masonry`, the tower uses the blocks written in the object.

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

The object declares `flat` as 0 and has a roof for each value, so its houses get gable roofs and the ones of the desert flat roofs:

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
