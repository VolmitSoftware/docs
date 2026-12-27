---
title: "Make a Dungeon"
description: "Dig an old wine cellar step by step: rooms and corridors, casks and loot, a last room, decay and a ruined house over the stairs"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---
In this guide you dig an old wine cellar: vaulted halls with rows of barrels, a spring, a hidden room, and a huge cask at the end. You describe the kinds of rooms, and Iris plans a new cellar from them each time.

![Four rooms of the finished cellars from inside: a hall with barrels, a room with a pool, a store with pots and a small table, and a pillared hall with a huge cask](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-cellars.webp)

You need to know what a role and a range are. [Your First Recipe](/iris/procedural/01-first-recipe) explains them.

## Dig the first rooms

A dungeon needs a theme and a number of rooms. Save this as `structures/wine-cellar.json`.

```json
{
  "maxSizeChunks": 5,
  "layout": {
    "themes": [
      {
        "name": "cellar",
        "materials": [
          {
            "role": "wall",
            "palette": {"palette": [{"block": "minecraft:bricks", "weight": 5}, {"block": "minecraft:granite"}]},
            "rules": [
              {"block": "minecraft:mud_bricks", "chance": 0.35, "pattern": "PATCHES", "scale": 4}
            ]
          },
          {"role": "floor", "palette": {"palette": [{"block": "minecraft:cobblestone", "weight": 2}, {"block": "minecraft:packed_mud"}]}},
          {"role": "trim", "block": "minecraft:stripped_dark_oak_wood"}
        ]
      }
    ],
    "dungeon": {
      "count": 6,
      "depth": 12
    }
  }
}
```

![The plan of six joined rooms from above, and a view through one of them with brick walls and dark timber](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-first.webp)

- `count` is the number of rooms, with the first and the last one.
- `depth` is how many blocks the first level lies below the ground.
- `trim` is the timber on the walls, around the doors and in the pattern on the floor.

## Change the plan

Five numbers in `dungeon` decide how the way runs.

![Four plans of ten rooms: a single winding line, a street with side rooms, a net of loops, and rooms far apart](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-numbers.webp)

- `branches` is the share of the rooms on side ways. With 0, the way leads from room to room to the end.
- `loops` adds corridors between rooms that are already joined, so players can walk in circles.
- `spacing` is the length of the corridors.
- `levels` puts several floors below each other, with stairs between them.
- `count` is the number of rooms on all levels together.

The cellar uses these. More rooms and longer corridors also need more space: raise `maxSizeChunks` to 7.

```json
{
  "count": [9, 12],
  "levels": 2,
  "depth": 12,
  "spacing": [6, 12],
  "branches": 0.4,
  "loops": 0.2
}
```

## Furnish the rooms

`chambers` lists the kinds of rooms. Add it to `dungeon`.

```json
{
  "chambers": [
    {
      "weight": 3,
      "min": 1,
      "width": 9,
      "length": [15, 21],
      "height": 7,
      "ceiling": "VAULT",
      "pillars": 0,
      "furniture": [
        {"at": "WALL", "count": 6, "row": [2, 4], "blocks": [
          {"fixture": {"block": "minecraft:barrel[facing=south]"}},
          {"up": 1, "fixture": {"block": "minecraft:barrel[facing=south]"}}
        ]}
      ]
    },
    {
      "weight": 3,
      "width": [7, 9],
      "length": [7, 11],
      "height": 5,
      "ceiling": "BEAMS",
      "furniture": [
        {"at": "WALL", "count": 3, "row": [2, 3], "blocks": [
          {"fixture": {"block": "minecraft:decorated_pot"}},
          {"up": 1, "form": "SLAB", "upper": true},
          {"up": 2, "fixture": {"block": "minecraft:decorated_pot"}}
        ]},
        {"at": "MIDDLE", "chance": 0.6, "blocks": [
          {"form": "FENCE"},
          {"up": 1, "form": "PRESSURE_PLATE"},
          {"out": 1, "form": "STAIRS", "turn": 180},
          {"right": 1, "fixture": {"block": "minecraft:barrel[facing=up]"}},
          {"right": 1, "up": 1, "fixture": {"block": "minecraft:candle[candles=3,lit=true]"}}
        ]}
      ]
    },
    {
      "shape": "OCTAGON",
      "max": 1,
      "width": 11,
      "length": 11,
      "height": 6,
      "basin": {"depth": 2, "edge": 2, "fluid": "minecraft:water", "bridge": false}
    },
    {
      "secret": 1,
      "min": 1,
      "max": 1,
      "width": 7,
      "length": 7,
      "height": 4,
      "furniture": [
        {"at": "MIDDLE", "blocks": [
          {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/woodland_mansion"]}}
        ]}
      ]
    }
  ]
}
```

Then add this material to the theme, for the shelves, the tables and the stools:

```json
{"role": "furniture", "block": "minecraft:spruce_planks"}
```

![A hall with rows of barrels, a store with pots on shelves, a room with a pool, and a closed room with a chest](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-rooms.webp)

- The first two kinds are the cask hall and the bottle store. Their `weight` of 3 makes them common.
- `row` repeats a piece of furniture along the wall, here two to four barrels side by side.
- `basin` sinks the floor of the spring room and fills it with water.
- `VAULT` ceilings need a height of 7 or more.
- `"secret": 1` walls up the last kind. A patch of cobblestone at the end of a corridor is the only sign of it. Only a room at the end of a side way can be secret, so keep `branches` at 0.3 or more.

## Mix the corridors

Add `corridors` to `dungeon`. Without it, all of them are paved vaults.

```json
{
  "corridors": [
    {"weight": 4, "style": "VAULT", "doors": 0.3},
    {"weight": 2, "style": "TUNNEL", "wander": 0.6},
    {"style": "CANAL", "width": 5, "height": 5}
  ]
}
```

Tunnels have timber frames, and some openings now have doors. Both take a material of their own in the theme:

```json
[
  {"role": "frame", "block": "minecraft:dark_oak_log"},
  {"role": "door", "block": "minecraft:dark_oak_planks"}
]
```

![A brick corridor with ribs, a crooked tunnel through the rock, and a corridor with a channel of water](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-corridors.webp)

`doors` is the share of the openings that have a door, and `wander` lets the tunnels bend. [Corridors](/iris/21c-generated-structures#corridors) lists two more styles, a round burrow and a bridge over a chasm.

## Build the last room

The way through a dungeon ends in one room that is larger than the others. Give it something to find. Save this cask as `procedural/cellar/great-cask.json`.

```json
{
  "variants": 1,
  "materials": [
    {"role": "staves", "block": "minecraft:spruce_planks", "smooth": true},
    {"role": "hoop", "block": "minecraft:dark_oak_planks", "smooth": true},
    {"role": "cradle", "block": "minecraft:stripped_dark_oak_wood"}
  ],
  "parts": [
    {
      "role": "staves",
      "offset": {"y": 3, "z": -2},
      "stem": {"length": 5, "radius": 2.4, "pitch": 0, "azimuth": 0}
    },
    {
      "role": "hoop",
      "offset": {"y": 3, "z": -1},
      "stem": {"length": 1, "radius": 2.4, "pitch": 0, "azimuth": 0}
    },
    {
      "role": "hoop",
      "offset": {"y": 3, "z": 1},
      "stem": {"length": 1, "radius": 2.4, "pitch": 0, "azimuth": 0}
    },
    {
      "role": "cradle",
      "blocks": [
        {"right": -1, "out": 1},
        {"right": 1, "out": 1},
        {"right": -1, "out": -1},
        {"right": 1, "out": -1},
        {"up": 1, "out": 3, "fixture": {"block": "minecraft:tripwire_hook[facing=south]"}},
        {"out": 3, "fixture": {"block": "minecraft:cauldron"}},
        {"right": 2, "out": 3, "fixture": {"block": "minecraft:lantern"}}
      ]
    }
  ]
}
```

A lying `stem` with a `radius` of 2.4 makes the cask, two short ones around it are the hoops, and `smooth` rounds them off with stairs and slabs. Then add the room and its content to `dungeon`:

```json
{
  "endChamber": {
    "shape": "HALL",
    "width": 17,
    "length": 21,
    "height": 9,
    "ceiling": "VAULT",
    "pillars": 5,
    "dais": 0
  },
  "contents": [
    {"area": "END", "at": "FAR_WALL", "objects": [
      {"place": ["procedural/cellar/great-cask"]}
    ]}
  ]
}
```

![The cask with its tap, a cauldron and a lantern, and the last room with the cask between two rows of pillars](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-end.webp)

- `pillars` is the number of blocks between two pillars.
- `dais` raises the far end like a stage. The cask needs six blocks of level floor, so it is 0 here.
- `"area": "END"` means the last room, and `FAR_WALL` is the wall opposite the way in.

## Add loot and monsters

These entries go into `contents` after the cask.

```json
[
  {"furniture": [
    {"at": "CORNER", "count": [[0, 0], [1, 2]], "blocks": [
      {"fixture": {"block": "minecraft:barrel[facing=up]", "loot": ["minecraft:chests/simple_dungeon"]}}
    ]}
  ]},
  {"zone": [0.4, 1], "furniture": [
    {"at": "CORNER", "chance": 0.4, "blocks": [
      {"fixture": {"block": "minecraft:spawner", "spawner": "minecraft:cave_spider"}}
    ]}
  ]},
  {"area": "END", "furniture": [
    {"at": "MIDDLE", "blocks": [
      {"fixture": {"block": "minecraft:spawner", "spawner": "minecraft:zombie_villager"}}
    ]},
    {"at": "WALL", "count": 2, "blocks": [
      {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/simple_dungeon"]}}
    ]}
  ]}
]
```

![A barrel and a spawner beside the pool, and a spawner in front of the great cask](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-contents.webp)

- `"count": [[0, 0], [1, 2]]` is a curve. The first number of a pair is the place in the dungeon, from the way in (0) to the last room (1). There are no loot barrels at the start and two in every room near the end.
- `zone` works the same way: spiders wait only in the second half of the cellar, in four of ten rooms.
- `loot` names a loot table of Minecraft or of [your pack](/iris/23-loot).

## Let it get old

`lights` and `overgrowth` go into `dungeon`.

```json
{
  "lights": 0.4,
  "overgrowth": [
    {"block": "minecraft:cobweb", "at": "SIDE", "chance": 0.05},
    {"block": "minecraft:hanging_roots", "at": "BELOW", "chance": 0.25, "pattern": "PATCHES"}
  ]
}
```

`decay` goes into `layout`, beside `themes`:

```json
{
  "decay": [0.1, 0.4]
}
```

![The same store at three ages: clean, with cobwebs and hanging roots, and with holes in the walls](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-age.webp)

- `lights` is the share of the lamps that burn. With 0.4, most of the cellar is dark enough for monsters.
- `decay` breaks the walls, leaves dead ends and puts out more lamps. Every room can still be reached.
- The more a cellar is decayed, the more grows in it.

## Build the way in

The way into a dungeon is a flight of stairs with a low wall around it. The cellar gets a ruined press house on top instead. Save this as `procedural/cellar/press-house.json`.

```json
{
  "variants": 6,
  "materials": [
    {"role": "wall", "block": "minecraft:bricks"},
    {"role": "foundation", "block": "minecraft:cobblestone"},
    {"role": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:cobblestone"},
    {"role": "roof", "block": "minecraft:spruce_planks"}
  ],
  "parts": [
    {
      "building": {
        "width": 13,
        "depth": 13,
        "footprints": ["RECTANGLE"],
        "frames": ["TIMBER"],
        "openRoof": true,
        "roomSize": 200,
        "doors": [{"width": 2, "open": true}],
        "roofs": [{"shape": "GABLE", "pitch": 1.5, "ridge": "FRONT_TO_BACK"}]
      }
    }
  ],
  "wear": {
    "decay": [0.1, 0.4],
    "overgrowth": [
      {"block": "minecraft:vine", "at": "SIDE", "chance": 0.4, "pattern": "PATCHES"}
    ]
  }
}
```

![Three press houses: one without a roof, two with holes in it, all with vines on the walls](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-press-house.webp)

The stairs start in the middle and lead down to the back, so the house needs open floor there. The large `roomSize` keeps it from being divided into rooms. Add it to `dungeon`:

```json
{
  "entrance": {
    "way": "STAIRS",
    "top": [
      {"place": ["procedural/cellar/press-house"]}
    ]
  }
}
```

![A cut through the ground: the house, the stairs below it and the first rooms](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-way.webp)

`"way": "SHAFT"` digs a shaft with a ladder instead. To hide the cellar, use this `entrance`:

```json
{
  "entrance": {"way": "NONE", "caveReach": 32}
}
```

Nothing shows on the surface then. If there is a cave within 32 blocks, the first room opens into it. If there is none, the cellar stays sealed, and players find it by digging. It also needs [another placement](#place-it-in-the-world).

## The whole file

Save this as `structures/wine-cellar.json`, in place of the first one.

```json
{
  "maxSizeChunks": 7,
  "layout": {
    "themes": [
      {
        "name": "cellar",
        "materials": [
          {
            "role": "wall",
            "palette": {"palette": [{"block": "minecraft:bricks", "weight": 5}, {"block": "minecraft:granite"}]},
            "rules": [
              {"block": "minecraft:mud_bricks", "chance": 0.35, "pattern": "PATCHES", "scale": 4}
            ]
          },
          {"role": "floor", "palette": {"palette": [{"block": "minecraft:cobblestone", "weight": 2}, {"block": "minecraft:packed_mud"}]}},
          {"role": "trim", "block": "minecraft:stripped_dark_oak_wood"},
          {"role": "frame", "block": "minecraft:dark_oak_log"},
          {"role": "door", "block": "minecraft:dark_oak_planks"},
          {"role": "furniture", "block": "minecraft:spruce_planks"}
        ]
      }
    ],
    "decay": [0.1, 0.4],
    "dungeon": {
      "count": [9, 12],
      "levels": 2,
      "depth": 12,
      "spacing": [6, 12],
      "branches": 0.4,
      "loops": 0.2,
      "entrance": {
        "way": "STAIRS",
        "top": [
          {"place": ["procedural/cellar/press-house"]}
        ]
      },
      "chambers": [
        {
          "weight": 3,
          "min": 1,
          "width": 9,
          "length": [15, 21],
          "height": 7,
          "ceiling": "VAULT",
          "pillars": 0,
          "furniture": [
            {"at": "WALL", "count": 6, "row": [2, 4], "blocks": [
              {"fixture": {"block": "minecraft:barrel[facing=south]"}},
              {"up": 1, "fixture": {"block": "minecraft:barrel[facing=south]"}}
            ]}
          ]
        },
        {
          "weight": 3,
          "width": [7, 9],
          "length": [7, 11],
          "height": 5,
          "ceiling": "BEAMS",
          "furniture": [
            {"at": "WALL", "count": 3, "row": [2, 3], "blocks": [
              {"fixture": {"block": "minecraft:decorated_pot"}},
              {"up": 1, "form": "SLAB", "upper": true},
              {"up": 2, "fixture": {"block": "minecraft:decorated_pot"}}
            ]},
            {"at": "MIDDLE", "chance": 0.6, "blocks": [
              {"form": "FENCE"},
              {"up": 1, "form": "PRESSURE_PLATE"},
              {"out": 1, "form": "STAIRS", "turn": 180},
              {"right": 1, "fixture": {"block": "minecraft:barrel[facing=up]"}},
              {"right": 1, "up": 1, "fixture": {"block": "minecraft:candle[candles=3,lit=true]"}}
            ]}
          ]
        },
        {
          "shape": "OCTAGON",
          "max": 1,
          "width": 11,
          "length": 11,
          "height": 6,
          "basin": {"depth": 2, "edge": 2, "fluid": "minecraft:water", "bridge": false}
        },
        {
          "secret": 1,
          "min": 1,
          "max": 1,
          "width": 7,
          "length": 7,
          "height": 4,
          "furniture": [
            {"at": "MIDDLE", "blocks": [
              {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/woodland_mansion"]}}
            ]}
          ]
        }
      ],
      "corridors": [
        {"weight": 4, "style": "VAULT", "doors": 0.3},
        {"weight": 2, "style": "TUNNEL", "wander": 0.6},
        {"style": "CANAL", "width": 5, "height": 5}
      ],
      "endChamber": {
        "shape": "HALL",
        "width": 17,
        "length": 21,
        "height": 9,
        "ceiling": "VAULT",
        "pillars": 5,
        "dais": 0
      },
      "contents": [
        {"area": "END", "at": "FAR_WALL", "objects": [
          {"place": ["procedural/cellar/great-cask"]}
        ]},
        {"furniture": [
          {"at": "CORNER", "count": [[0, 0], [1, 2]], "blocks": [
            {"fixture": {"block": "minecraft:barrel[facing=up]", "loot": ["minecraft:chests/simple_dungeon"]}}
          ]}
        ]},
        {"zone": [0.4, 1], "furniture": [
          {"at": "CORNER", "chance": 0.4, "blocks": [
            {"fixture": {"block": "minecraft:spawner", "spawner": "minecraft:cave_spider"}}
          ]}
        ]},
        {"area": "END", "furniture": [
          {"at": "MIDDLE", "blocks": [
            {"fixture": {"block": "minecraft:spawner", "spawner": "minecraft:zombie_villager"}}
          ]},
          {"at": "WALL", "count": 2, "blocks": [
            {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/simple_dungeon"]}}
          ]}
        ]}
      ],
      "lights": 0.4,
      "overgrowth": [
        {"block": "minecraft:cobweb", "at": "SIDE", "chance": 0.05},
        {"block": "minecraft:hanging_roots", "at": "BELOW", "chance": 0.25, "pattern": "PATCHES"}
      ]
    }
  }
}
```

![The plan of one finished cellar, with the entrance and the spring on the upper level and the last room on the lower one](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-plan.webp)

## Make it your own

The same file makes other dungeons when you change the theme and a few lines.

![A mine with rough walls and rails, and a cistern with walkways over dark water](https://media.volmitsoftware.com/iris-assets/procedural/guide/07-own.webp)

| To get | Change |
|--------|--------|
| An abandoned mine | One corridor, `{"style": "TUNNEL", "rails": 0.7}`. `"rough": true` in the first two chambers. Cobblestone, gravel and spruce in the theme |
| A flooded cistern | One corridor, the `CANAL`. One chamber: a `HALL` 15 wide, 17 to 21 long and 8 high, with `"basin": {"depth": 3, "edge": 1, "fluid": "minecraft:water"}`. Stone bricks and polished tuff in the theme |
| A long search | `count` to `[16, 20]`, `levels` to `3`, `maxSizeChunks` to `9` |
| A quick visit | `count` to `[4, 5]`, `levels` to `1`, `branches` to `0.3` |
| More danger | `lights` to `0.1`, the `chance` of the cave spiders to `0.8` |

[Rooms](/iris/21c-generated-structures#rooms) shows the other shapes, such as a round room, a cave or a labyrinth.

## In Iris Studio

1. Open **Pack**, click **New** and choose **Dungeon**. **Crypt** under **Start with** is a finished one to change.
2. **Count**, **Levels**, **Branches** and **Loops** are in the **Design** tab. The pencil beside a number turns it into a range or a curve.
3. The plus beside **Chambers**, **Corridors** or **Contents** adds a kind. **End chamber** is the last room.
4. **Entrance** has the way in and the house on top of it.
5. **Themes** and **Decay** are at the end of the **Structure** tab.

The [desktop app](/iris/studio/73-desktop-app) shows the plan level by level and draws it again after every change. [Dungeons](/iris/studio/63b-generated-structures#dungeons) lists the names of all settings.

## Place it in the world

Add this to a region or a biome of your pack.

```json
{
  "structures": [
    {"structures": ["wine-cellar"], "spacing": 40, "separation": 16, "salt": 64091}
  ]
}
```

A cellar with the way `NONE` has no house that shows where the ground is. Give it a height instead: the floor of its first level lies between the two numbers.

```json
{
  "structures": [
    {
      "structures": ["wine-cellar"],
      "anchor": "HEIGHT_BAND",
      "minHeight": 0,
      "maxHeight": 40,
      "spacing": 40,
      "separation": 16,
      "salt": 64091
    }
  ]
}
```

`/iris goto structure wine-cellar` takes you to the nearest one in new land. [Place It in the World](/iris/procedural/09-place-in-the-world) explains `spacing` and the other numbers.

## Next

- [Dungeons from Your Own Rooms *Build the rooms by hand and let Iris join them*](/iris/procedural/08-own-rooms)
- [Place It in the World *How often, how high and on which land*](/iris/procedural/09-place-in-the-world)
- [Generated Structures *Every setting of a dungeon*](/iris/21c-generated-structures#dungeons)
{.links-list}
