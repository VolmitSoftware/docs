---
title: "Make a House"
description: "Build a crooked timber house step by step, with furnished rooms, themes for other woods and stones, and a ruin"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---
In this guide you build a timber house, starting with four bare walls. At the end, one procedural object gives you twelve different houses with furnished rooms, in three kinds of wood and stone, and the same houses as ruins.

![Three crooked houses from one procedural object: a white timber house, a brick house with a slate roof and a wooden house with a copper roof](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-houses.webp)

You need to know what a role, a range and a variant are. [Your First Procedural Object](/iris/procedural/01-first-object) explains them.

## Put up four walls

A `building` is one part that makes a whole house. Save this as `procedural/houses/timber-house.json`.

```json
{
  "variants": 12,
  "materials": [
    {"role": "wall", "block": "minecraft:calcite"},
    {"role": "floor", "block": "minecraft:oak_planks"},
    {"role": "roof", "block": "minecraft:spruce_planks"}
  ],
  "parts": [{"building": {"width": 11, "depth": 9}}]
}
```

![A small white house from the front, from the back and with its roof taken off](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-walls.webp)

- `width` runs from side to side and `depth` from front to back. The eaves of the roof count too, so the walls stand a little further in.
- The front with the door looks south. When Iris places the house, it can turn it, and in a village the front looks at the road.
- A house needs the roles `wall`, `floor` and `roof`. Doors, windows and lamps come by themselves.

## Let the size vary

A param is a number that Iris draws once for every house. You give it a name and use it by that name. Put `params` above `materials`, and replace the building.

```json
{
  "params": [
    {"name": "width", "whole": true, "value": [13, 17]},
    {"name": "depth", "whole": true, "value": [11, 15]}
  ],
  "parts": [
    {
      "building": {
        "width": {"param": "width"},
        "depth": {"param": "depth"},
        "footprints": ["RECTANGLE", "RECTANGLE", "L"],
        "storeys": [1, 2]
      }
    }
  ]
}
```

![A low house, a house with a wing to the front and a house with two floors, all white](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-size.webp)

- `whole` leaves out fractions, because a house can't be 13.5 blocks wide.
- Keep the names `width` and `depth`. A village has a plot for every house and sets these two to its size.
- `footprints` are the outlines to choose from. `RECTANGLE` is in the list twice, so about one house in three is an `L`.
- `storeys` is the number of floors.

## Put up a timber frame

Give the house blocks for its foot, its beams and its edges. These are the new `materials`.

```json
{
  "materials": [
    {
      "role": "wall",
      "palette": {"palette": [{"block": "minecraft:calcite", "weight": 5}, {"block": "minecraft:diorite"}]}
    },
    {
      "role": "foundation",
      "palette": {
        "palette": [
          {"block": "minecraft:cobblestone", "weight": 3},
          {"block": "minecraft:mossy_cobblestone"},
          {"block": "minecraft:andesite"}
        ]
      }
    },
    {"role": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:oak_planks"},
    {"role": "roof", "block": "minecraft:spruce_planks"}
  ]
}
```

A `palette` mixes several blocks. With a `weight` of 5, calcite comes up five times as often as diorite, so the walls look patched. Then add these lines to the building.

```json
{
  "raised": [0, 1],
  "frames": ["TIMBER"],
  "beamEnds": true
}
```

![The three houses with dark beams in their white walls and a mossy stone foot](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-frame.webp)

- `TIMBER` draws posts and beams on the walls, in the role `frame`. The ledges and the edges of the roof are `trim`.
- `raised` lifts the ground floor by up to one block, with steps to the door.
- `beamEnds` lets the ends of the floor beams stick out at the front and the back.

## Cut the windows and doors

Add a material for the door, `{"role": "door", "block": "minecraft:spruce_planks"}`. The shutters are made of it too. Then add this to the building.

```json
{
  "mixedWindows": true,
  "windows": [
    {"width": 1, "height": 2, "shutters": 0.6, "boxes": 0.4},
    {"width": 2, "height": 2, "shutters": 0.5, "boxes": 0.5},
    {"width": 2, "height": 1}
  ],
  "doors": [
    {"porch": "CANOPY"},
    {"porch": "PORCH"}
  ]
}
```

![Three timber houses with shutters, flower boxes and small roofs over their doors](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-windows.webp)

- `windows` lists three kinds: narrow, wide and low. `mixedWindows` draws each window on its own and hangs it a little higher or lower.
- `shutters` and `boxes` are chances. Six houses in ten have shutters on their narrow windows.
- A `CANOPY` is a small roof over the door, and a `PORCH` stands on two posts.

## Raise the roof and the chimney

Add a material for the chimney.

```json
{
  "role": "chimney",
  "palette": {"palette": [{"block": "minecraft:bricks", "weight": 3}, {"block": "minecraft:cobblestone"}]}
}
```

Then add this to the building.

```json
{
  "roofs": [
    {"shape": "GABLE", "ridge": "SIDEWAYS", "pitch": [1.25, 1.75], "flare": 2},
    {"shape": "GABLE", "ridge": "FRONT_TO_BACK", "pitch": [1.25, 1.75], "flare": 2},
    {"shape": "HIP", "pitch": 1.5, "flare": 2}
  ],
  "dormers": 0.5,
  "chimneys": [
    {"width": 2, "rise": [1, 2]},
    {"width": 1, "rise": 3, "crooked": true}
  ],
  "rooms": [{"name": "kitchen", "hearth": true}]
}
```

![A house with a tall brick chimney and a window in the roof, one with a steep gable at the front and one with a roof that slopes to all sides](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-roofs.webp)

- `ridge` is the direction of the top edge. With `FRONT_TO_BACK` you look at a gable from the road.
- `pitch` is how many blocks the roof climbs for each block inward. `flare` makes the last two blocks above the wall flatter.
- `dormers` is the chance of windows built out of the roof.
- A chimney stands over a fireplace, so the house needs a room with a `hearth`. This kitchen is empty for now.

## Bend it a little

Add three lines to the building, and give the roofs `sag` and `tilt`.

```json
{
  "storeyHeight": 5,
  "lean": [0, 1],
  "sway": [0, 1],
  "roofs": [
    {"shape": "GABLE", "ridge": "SIDEWAYS", "pitch": [1.25, 1.75], "flare": 2, "sag": [1, 2], "tilt": [0, 2]},
    {"shape": "GABLE", "ridge": "FRONT_TO_BACK", "pitch": [1.25, 1.75], "flare": 2, "sag": [0, 1], "tilt": [0, 2]},
    {"shape": "HIP", "pitch": 1.5, "flare": 2, "tilt": [0, 2]}
  ]
}
```

![Three houses whose upper floors lean out over the lower ones, with uneven roof edges](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-crooked.webp)

- `lean` tips the walls to one side, by up to one block for every floor. `sway` pushes each floor off the middle, in a different direction every time.
- `storeyHeight` is the distance from one floor to the next. With 5 or 6 blocks the walls bend more smoothly than with 4.
- `sag` lets the middle of the ridge hang down, and `tilt` raises one of its ends.
- The house bends only as far as its width and depth allow. In a narrow plot it stays almost straight.

## Furnish the rooms

Iris divides each floor into rooms. You write what a room can be used for and what stands in it. Give each room its own file, so other houses can use it too.

The kitchen, `snippet/procedural-room/timber-house/kitchen.json`:

```json
{
  "name": "kitchen",
  "levels": ["GROUND"],
  "least": 1,
  "most": 1,
  "smallest": 12,
  "hearth": true,
  "furniture": [
    {"at": "CEILING", "blocks": [{"role": "light"}]},
    {
      "at": "MIDDLE",
      "blocks": [
        {"form": "FENCE"},
        {"up": 1, "fixture": {"block": "minecraft:white_carpet"}},
        {"out": -1, "form": "STAIRS"},
        {"out": 1, "form": "STAIRS", "turn": 180}
      ]
    },
    {
      "at": "WALL",
      "blocks": [
        {"form": "STAIRS", "upper": true},
        {"up": 1, "fixture": {"block": "minecraft:cake"}},
        {"right": 1, "fixture": {"block": "minecraft:crafting_table"}},
        {"right": 2, "form": "STAIRS", "upper": true},
        {"right": 2, "up": 1, "fixture": {"block": "minecraft:potted_red_mushroom"}}
      ]
    },
    {
      "at": "CORNER",
      "blocks": [
        {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_plains_house"]}}
      ]
    },
    {"at": "CORNER", "chance": 0.6, "blocks": [{"fixture": {"block": "minecraft:pumpkin"}}]}
  ]
}
```

The bedroom, `snippet/procedural-room/timber-house/bedroom.json`:

```json
{
  "name": "bedroom",
  "weight": 2,
  "least": 1,
  "smallest": 6,
  "entrance": false,
  "furniture": [
    {"at": "CEILING", "blocks": [{"role": "light"}]},
    {
      "at": "WALL",
      "blocks": [
        {"fixture": {"block": "minecraft:red_bed"}},
        {"right": 1, "form": "SLAB", "upper": true},
        {"right": 1, "up": 1, "fixture": {"block": "minecraft:candle[candles=2,lit=true]"}}
      ]
    },
    {
      "at": "WALL",
      "row": [1, 2],
      "blocks": [
        {"fixture": {"block": "minecraft:bookshelf"}},
        {"up": 1, "fixture": {"block": "minecraft:bookshelf"}}
      ]
    },
    {
      "at": "CORNER",
      "blocks": [
        {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_plains_house"]}}
      ]
    },
    {
      "at": "FLOOR",
      "row": [2, 3],
      "blocks": [
        {"fixture": {"block": "minecraft:red_carpet"}},
        {"out": 1, "fixture": {"block": "minecraft:red_carpet"}}
      ]
    }
  ]
}
```

And a room for weaving, `snippet/procedural-room/timber-house/workroom.json`:

```json
{
  "name": "workroom",
  "most": 1,
  "smallest": 9,
  "furniture": [
    {"at": "CEILING", "blocks": [{"role": "light"}]},
    {"at": "WALL", "blocks": [{"fixture": {"block": "minecraft:loom"}}]},
    {
      "at": "WALL",
      "count": 2,
      "chance": 0.8,
      "blocks": [
        {"fixture": {"block": "minecraft:white_wool"}},
        {"up": 1, "fixture": {"block": "minecraft:brown_wool"}}
      ]
    },
    {
      "at": "WALL",
      "blocks": [
        {"right": -1, "form": "STAIRS", "turn": 270},
        {"form": "STAIRS"},
        {"right": 1, "form": "STAIRS", "turn": 90}
      ]
    },
    {
      "at": "CORNER",
      "chance": 0.7,
      "blocks": [
        {"fixture": {"block": "minecraft:decorated_pot"}},
        {"up": 1, "fixture": {"block": "minecraft:potted_fern"}}
      ]
    },
    {
      "at": "FLOOR",
      "row": [2, 4],
      "blocks": [
        {"fixture": {"block": "minecraft:yellow_carpet"}},
        {"out": 1, "fixture": {"block": "minecraft:yellow_carpet"}}
      ]
    }
  ]
}
```

In the building, replace the empty kitchen with the three files. A file is named by its path without the ending.

```json
{
  "roomSize": 28,
  "rooms": [
    "snippet/procedural-room/timber-house/kitchen",
    "snippet/procedural-room/timber-house/bedroom",
    "snippet/procedural-room/timber-house/workroom"
  ]
}
```

The walls between the rooms have the role `inner`. Add it to the materials with `minecraft:birch_planks`.

![Both floors of a house, seen from above without the roof. Below are a kitchen, a weaving room and a bedroom, and above three bedrooms](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-rooms.webp)

- `roomSize` is how much floor a room gets, about 28 blocks here.
- `least` and `most` say how often a room comes up in one house: exactly one kitchen, always on the ground floor, and at least one bedroom.
- `at` is the spot of a piece of furniture: `WALL`, `CORNER`, `MIDDLE`, `FLOOR` or `CEILING`.
- `right`, `up` and `out` move a block away from that spot, as you see it from inside the room.
- A block with a `form` is cut from the wood of the house. The table is a fence with a carpet on it, the chairs are stairs. A `fixture` is any other block, and a chest takes a `loot` table.

## Build it from other woods and stones

A theme is a set of materials with a name. Move the materials of the house into one, `snippet/procedural-theme/looks/chalk.json`:

```json
{
  "name": "chalk",
  "materials": [
    {
      "role": "wall",
      "palette": {"palette": [{"block": "minecraft:calcite", "weight": 5}, {"block": "minecraft:diorite"}]}
    },
    {"role": "inner", "block": "minecraft:birch_planks"},
    {
      "role": "foundation",
      "palette": {
        "palette": [
          {"block": "minecraft:cobblestone", "weight": 3},
          {"block": "minecraft:mossy_cobblestone"},
          {"block": "minecraft:andesite"}
        ]
      }
    },
    {"role": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:oak_planks"},
    {"role": "roof", "block": "minecraft:spruce_planks"},
    {"role": "door", "block": "minecraft:spruce_planks"},
    {
      "role": "chimney",
      "palette": {"palette": [{"block": "minecraft:bricks", "weight": 3}, {"block": "minecraft:cobblestone"}]}
    }
  ]
}
```

Then write two more with the same roles. A brick house, `snippet/procedural-theme/looks/brick.json`:

```json
{
  "name": "brick",
  "materials": [
    {
      "role": "wall",
      "palette": {"palette": [{"block": "minecraft:bricks", "weight": 6}, {"block": "minecraft:granite"}]}
    },
    {"role": "inner", "block": "minecraft:oak_planks"},
    {
      "role": "foundation",
      "palette": {
        "palette": [
          {"block": "minecraft:stone_bricks", "weight": 3},
          {"block": "minecraft:mossy_stone_bricks"},
          {"block": "minecraft:andesite"}
        ]
      }
    },
    {"role": "frame", "block": "minecraft:stripped_spruce_log"},
    {"role": "trim", "block": "minecraft:spruce_planks"},
    {"role": "floor", "block": "minecraft:spruce_planks"},
    {
      "role": "roof",
      "palette": {
        "palette": [
          {"block": "minecraft:deepslate_tiles", "weight": 5},
          {"block": "minecraft:deepslate_bricks"}
        ]
      }
    },
    {"role": "door", "block": "minecraft:dark_oak_planks"},
    {"role": "chimney", "block": "minecraft:stone_bricks"}
  ]
}
```

And a wooden one with a roof of old copper, `snippet/procedural-theme/looks/pine.json`:

```json
{
  "name": "pine",
  "materials": [
    {"role": "wall", "block": "minecraft:spruce_planks"},
    {"role": "inner", "block": "minecraft:birch_planks"},
    {
      "role": "foundation",
      "palette": {
        "palette": [
          {"block": "minecraft:cobbled_deepslate", "weight": 3},
          {"block": "minecraft:tuff"},
          {"block": "minecraft:deepslate_bricks"}
        ]
      }
    },
    {"role": "frame", "block": "minecraft:stripped_dark_oak_log"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:birch_planks"},
    {
      "role": "roof",
      "palette": {
        "palette": [
          {"block": "minecraft:waxed_weathered_cut_copper", "weight": 3},
          {"block": "minecraft:waxed_oxidized_cut_copper"}
        ]
      }
    },
    {"role": "door", "block": "minecraft:birch_planks"},
    {"role": "chimney", "block": "minecraft:cobbled_deepslate"}
  ]
}
```

In the object, the themes take the place of the long list. A procedural object must have one material of its own, so `wall` stays.

```json
{
  "themes": [
    "snippet/procedural-theme/looks/chalk",
    "snippet/procedural-theme/looks/brick",
    "snippet/procedural-theme/looks/pine"
  ],
  "materials": [{"role": "wall", "block": "minecraft:calcite"}]
}
```

![The same house three times: in white plaster and dark wood, in brick with a slate roof, and in brown planks with a copper roof](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-themes.webp)

Every house draws one of the three. A village can choose for all of its houses at once.

## Let it fall into ruin

Add `wear` at the end of the object, below `parts`.

```json
{
  "wear": {
    "decay": 0,
    "keep": ["foundation"],
    "rubble": 0.3,
    "overgrowth": [
      {"block": "minecraft:vine", "at": "SIDE", "chance": 0.4, "pattern": "PATCHES"},
      {"block": "minecraft:moss_carpet", "at": "ABOVE", "chance": 0.5, "pattern": "PATCHES"}
    ]
  }
}
```

![The same house with a decay of 0, 0.2, 0.45 and 0.7: first whole, then with vines, then without a roof, then a few walls](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-ruin.webp)

- `decay` goes from 0, a whole house, to 1. Doors, glass and furniture go first, then the roof and the walls. With `[0, 0.7]` every house has its own age.
- `keep` names the roles that never break.
- `rubble` is how many of the fallen blocks stay on the ground.
- `overgrowth` grows more densely the older the house is. At 0 there is none.

Leave `decay` at 0. A village sets its own, and the rest of `wear` then says how the house falls apart.

## The whole file

Save this as `procedural/houses/timber-house.json`.

```json
{
  "variants": 12,
  "params": [
    {"name": "width", "whole": true, "value": [13, 17]},
    {"name": "depth", "whole": true, "value": [11, 15]}
  ],
  "themes": [
    "snippet/procedural-theme/looks/chalk",
    "snippet/procedural-theme/looks/brick",
    "snippet/procedural-theme/looks/pine"
  ],
  "materials": [{"role": "wall", "block": "minecraft:calcite"}],
  "parts": [
    {
      "building": {
        "width": {"param": "width"},
        "depth": {"param": "depth"},
        "footprints": ["RECTANGLE", "RECTANGLE", "L"],
        "storeys": [1, 2],
        "storeyHeight": 5,
        "raised": [0, 1],
        "lean": [0, 1],
        "sway": [0, 1],
        "frames": ["TIMBER"],
        "beamEnds": true,
        "mixedWindows": true,
        "windows": [
          {"width": 1, "height": 2, "shutters": 0.6, "boxes": 0.4},
          {"width": 2, "height": 2, "shutters": 0.5, "boxes": 0.5},
          {"width": 2, "height": 1}
        ],
        "doors": [
          {"porch": "CANOPY"},
          {"porch": "PORCH"}
        ],
        "roofs": [
          {"shape": "GABLE", "ridge": "SIDEWAYS", "pitch": [1.25, 1.75], "flare": 2, "sag": [1, 2], "tilt": [0, 2]},
          {
            "shape": "GABLE",
            "ridge": "FRONT_TO_BACK",
            "pitch": [1.25, 1.75],
            "flare": 2,
            "sag": [0, 1],
            "tilt": [0, 2]
          },
          {"shape": "HIP", "pitch": 1.5, "flare": 2, "tilt": [0, 2]}
        ],
        "dormers": 0.5,
        "chimneys": [
          {"width": 2, "rise": [1, 2]},
          {"width": 1, "rise": 3, "crooked": true}
        ],
        "roomSize": 28,
        "rooms": [
          "snippet/procedural-room/timber-house/kitchen",
          "snippet/procedural-room/timber-house/bedroom",
          "snippet/procedural-room/timber-house/workroom"
        ]
      }
    }
  ],
  "wear": {
    "decay": 0,
    "keep": ["foundation"],
    "rubble": 0.3,
    "overgrowth": [
      {"block": "minecraft:vine", "at": "SIDE", "chance": 0.4, "pattern": "PATCHES"},
      {"block": "minecraft:moss_carpet", "at": "ABOVE", "chance": 0.5, "pattern": "PATCHES"}
    ]
  }
}
```

## Make it your own

![Four changed houses: one with three floors, a wide one with a wing, a very crooked one and a low one with windows in the roof](https://media.volmitsoftware.com/iris-assets/procedural/guide/04-own.webp)

| To get | Change |
|--------|--------|
| A tall town house | `storeys` to `[3, 4]`, `footprints` to `["RECTANGLE"]`, the values of the params to `[11, 13]` and `[13, 15]` |
| A wide manor | `footprints` to `["U", "T"]`, the values of the params to `[19, 23]` and `[15, 19]` |
| A house that is about to fall over | `lean` to `2`, `sway` to `1`, `"swell": 0.5`, `storeys` to `[2, 3]`, the values of the params to `[15, 19]` and `[13, 17]` |
| A low cottage with a room under the roof | `storeys` to `1`, `"attic": 1`, `dormers` to `1`, one roof with a `pitch` of 2 |

The more a house leans, the more it needs around it. For its size, start with a ground floor of 7 to 11 blocks. Add `lean` once for every floor, and on both sides `swell` for every floor and the edge of the roof.

[Procedural Buildings](/iris/17c-procedural-buildings) has pictures of every footprint, frame, roof and chimney.

## In Iris Studio

1. Click the plus beside **Objects**. Under **Start with**, choose **Cottage** for a finished house. To start with bare walls, leave it on **Blank** and add a part of the kind **Building**.
2. Click the building in the list **Parts**. All the fields above stand on the right, and the small pictures below show the variants after every change. The pencil beside **Storeys** turns the number into a range.
3. The plus beside **Rooms** adds a room. The two arrows beside it make it a file of its own, under **Shared setting**.
4. The **Themes** tab has **Add theme**, and each theme has its **Materials**.

The sketch in the browser leaves out rooms and furniture. The [desktop app](/iris/studio/73-desktop-app) builds the real house, and its slider **Object layer** takes the upper floors off. [Make a house](/iris/studio/63b-generated-structures#make-a-house) shows all of it in pictures.

## Next

- [Make a Village *Roads, a well, fields and a wall around these houses*](/iris/procedural/05-villages)
- [Place It in the World *A single house in the woods, or many*](/iris/procedural/09-place-in-the-world)
- [Procedural Buildings *Every setting of a building*](/iris/17c-procedural-buildings)
{.links-list}
