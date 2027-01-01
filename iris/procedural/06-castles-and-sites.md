---
title: "Make a Castle or a Camp"
description: "Set up a trappers' camp around a fire, then build a castle with a wall, a moat and a yard full of houses, and let it fall to ruin"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---
In this guide you set up a trappers' camp and then build a castle with towers, a moat and a yard full of houses. Both are structures: files that say which procedural objects stand together. Iris plans every camp and every castle anew, to fit the land.

![A camp with striped tents around a fire, a castle with a moat, the same castle as a ruin, and the castle inside a wooden palisade](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-both.webp)

There are two kinds of plan:

- A **site** arranges things around a middle, such as tents around a fire, graves in rows or stones in a circle.
- A **compound** puts buildings inside a wall, such as a castle, a fort or a monastery.

You need to know what a part, a role and a variant are, from [Your First Procedural Object](/iris/procedural/01-first-object). The keep and the houses of the castle are explained in [Make a House](/iris/procedural/04-houses).

## Pitch the tents

The camp needs a tent and a fire before it can stand anywhere. Save the tent as `procedural/camp/tent.json`.

```json
{
  "variants": 9,
  "themes": [
    {"name": "red", "materials": [{"role": "stripe", "block": "minecraft:red_wool"}]},
    {"name": "green", "materials": [{"role": "stripe", "block": "minecraft:green_wool"}]},
    {"name": "blue", "materials": [{"role": "stripe", "block": "minecraft:cyan_wool"}]}
  ],
  "materials": [
    {
      "role": "cloth",
      "block": "minecraft:white_wool",
      "rules": [
        {"block": "minecraft:light_gray_wool", "chance": 0.25, "pattern": "PATCHES"}
      ]
    },
    {"role": "stripe", "block": "minecraft:red_wool"},
    {"role": "pole", "block": "minecraft:spruce_planks"}
  ],
  "parts": [
    {
      "drawing": {
        "legend": [
          {"symbol": "w", "role": "cloth"},
          {"symbol": "s", "role": "stripe"},
          {"symbol": "|", "role": "pole", "form": "FENCE"},
          {"symbol": "b", "fixture": {"block": "minecraft:brown_bed"}},
          {"symbol": "L", "fixture": {"block": "minecraft:lantern"}},
          {"symbol": "c", "fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_taiga_house"]}}
        ],
        "layers": [
          {"rows": [
            "wwwwwww",
            "sb   Ls",
            "w     w",
            "s    cs",
            "w  |  w"
          ]},
          {"rows": [
            "wwwwwww",
            "ss   ss",
            "ww   ww",
            "ss   ss",
            "ww | ww"
          ]},
          {"rows": [
            " wwwww ",
            " ss ss ",
            " ww ww ",
            " ss ss ",
            " ww|ww "
          ]},
          {"rows": [
            "  www  ",
            "  sss  ",
            "  www  ",
            "  sss  ",
            "  www  "
          ]}
        ]
      }
    }
  ]
}
```

![Three tents with a pole in front and a bed inside, striped in blue, red and green](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-tents.webp)

A `drawing` is a building drawn block by block. The first layer is the ground floor, and the last row of a layer is the front. Every character stands for the block that `legend` gives it, and a space stays empty. The three `themes` change the color of the stripes.

Save the fire as `procedural/camp/campfire.json`. The two parts with a `stem` are logs to sit on.

```json
{
  "variants": 8,
  "materials": [
    {"role": "stone", "block": "minecraft:cobblestone"},
    {"role": "log", "block": "minecraft:stripped_spruce_log"}
  ],
  "parts": [
    {
      "role": "stone",
      "blocks": [
        {"fixture": {"block": "minecraft:campfire"}},
        {"right": -1, "form": "SLAB"},
        {"right": 1, "form": "SLAB"},
        {"out": -1, "form": "SLAB"},
        {"out": 1, "form": "SLAB"}
      ]
    },
    {"role": "log", "offset": {"x": -1, "z": -3}, "stem": {"length": [2, 3], "pitch": 0, "azimuth": 90}},
    {"role": "log", "chance": 0.6, "offset": {"x": -3, "z": -1}, "stem": {"length": [2, 3], "pitch": 0, "azimuth": 0}}
  ]
}
```

Now put them together. Save this as `structures/trapper-camp.json`.

```json
{
  "maxSizeChunks": 3,
  "layout": {
    "site": {
      "pattern": "SCATTER",
      "count": [4, 5],
      "radius": 10,
      "objects": [
        {"place": ["procedural/camp/tent"]}
      ],
      "center": [
        {"place": ["procedural/camp/campfire"]}
      ]
    }
  }
}
```

![Two small camps of four tents, all of them open toward the fire](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-first-camp.webp)

- `center` stands in the middle, and `objects` are spread around it, `count` of them. They look at the middle on their own.
- `radius` is how far they spread.
- `maxSizeChunks` is how many chunks the whole camp may reach from its start.

## Add the supplies

`choose` picks one of several parts, so one procedural object makes barrels, a drying rack, a pile of logs or a workbench. Save it as `procedural/camp/supplies.json`.

```json
{
  "variants": 12,
  "materials": [
    {"role": "wood", "block": "minecraft:spruce_planks"}
  ],
  "parts": [
    {
      "role": "wood",
      "choose": [
        {"part": {"blocks": [
          {"fixture": {"block": "minecraft:barrel[facing=up]", "loot": ["minecraft:chests/village/village_fisher"]}},
          {"right": 1, "fixture": {"block": "minecraft:barrel[facing=south]"}},
          {"right": 1, "up": 1, "fixture": {"block": "minecraft:barrel[facing=up]"}},
          {"right": 1, "out": 1, "form": "SLAB"},
          {"right": -1, "fixture": {"block": "minecraft:hay_block"}}
        ]}},
        {"part": {"blocks": [
          {"right": -1, "form": "FENCE"},
          {"right": -1, "up": 1, "form": "FENCE"},
          {"right": -1, "up": 2, "form": "FENCE"},
          {"right": 0, "up": 2, "form": "FENCE"},
          {"right": 1, "up": 2, "form": "FENCE"},
          {"right": 2, "up": 2, "form": "FENCE"},
          {"right": 2, "up": 1, "form": "FENCE"},
          {"right": 2, "form": "FENCE"},
          {"right": 0, "up": 1, "fixture": {"block": "minecraft:brown_wool"}},
          {"right": 1, "up": 1, "fixture": {"block": "minecraft:white_wool"}}
        ]}},
        {"part": {"blocks": [
          {"right": -1, "fixture": {"block": "minecraft:spruce_log[axis=z]"}},
          {"fixture": {"block": "minecraft:spruce_log[axis=z]"}},
          {"right": 1, "fixture": {"block": "minecraft:spruce_log[axis=z]"}},
          {"up": 1, "fixture": {"block": "minecraft:spruce_log[axis=z]"}},
          {"right": -1, "out": 1, "fixture": {"block": "minecraft:spruce_log[axis=z]"}},
          {"out": 1, "fixture": {"block": "minecraft:spruce_log[axis=z]"}}
        ]}},
        {"part": {"blocks": [
          {"form": "FENCE"},
          {"up": 1, "form": "FENCE"},
          {"up": 2, "form": "FENCE"},
          {"right": 1, "up": 2, "form": "FENCE"},
          {"right": 1, "up": 1, "fixture": {"block": "minecraft:lantern[hanging=true]"}},
          {"right": -1, "fixture": {"block": "minecraft:crafting_table"}}
        ]}}
      ]
    }
  ]
}
```

![Barrels with a hay bale, a rack with two fleeces, a pile of logs, and a workbench under a lantern](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-supplies.webp)

Then change these lines in `site`:

```json
{
  "count": [7, 10],
  "radius": [13, 16],
  "spacing": 1,
  "objects": [
    {"place": ["procedural/camp/tent"], "min": 3, "max": 5},
    {"place": ["procedural/camp/supplies"], "min": 3, "weight": 2, "zone": [0.3, 1]}
  ]
}
```

- `min` and `max` give every camp three to five tents. Without them, a camp could end up with ten tents and no supplies.
- `weight` makes supplies twice as likely as a tent for the rest.
- `zone` runs from the middle (0) to the edge (1). From 0.3 on keeps the supplies away from the fire.
- `spacing` is the number of free blocks between two objects.

More objects need a larger `radius`. Where a camp has no room for its `count`, none is placed.

## Tread the paths

A `path` leads from the entrance to the fire and on to every object. This is the whole camp. Save it as `structures/trapper-camp.json`, in place of the first one.

```json
{
  "maxSizeChunks": 3,
  "layout": {
    "site": {
      "pattern": "SCATTER",
      "count": [7, 10],
      "radius": [13, 16],
      "spacing": 1,
      "objects": [
        {"place": ["procedural/camp/tent"], "min": 3, "max": 5},
        {"place": ["procedural/camp/supplies"], "min": 3, "weight": 2, "zone": [0.3, 1]}
      ],
      "center": [
        {"place": ["procedural/camp/campfire"]}
      ],
      "path": {
        "palette": [
          {"block": "minecraft:dirt_path", "weight": 3},
          {"block": "minecraft:coarse_dirt", "weight": 2},
          {"block": "minecraft:grass_block"}
        ]
      },
      "pathWidth": 2
    }
  }
}
```

![Three camps on hilly ground, with worn paths from the fire to the tents and supplies](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-camps.webp)

Some grass in the mix makes the paths look worn instead of paved. The land stays as it is, apart from a level patch under each object.

## Build the keep

A castle starts with its main building. This one is a `building` with a wing that is higher than the rest, so every keep has a tower. Save it as `procedural/castle/keep.json`.

```json
{
  "variants": 8,
  "materials": [
    {"role": "wall", "takes": "rampart", "block": "minecraft:stone_bricks"},
    {"role": "trim", "takes": "rampart-trim", "block": "minecraft:polished_andesite"},
    {"role": "foundation", "block": "minecraft:cobblestone"},
    {"role": "floor", "block": "minecraft:spruce_planks"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"},
    {"role": "door", "block": "minecraft:dark_oak_planks"}
  ],
  "parts": [
    {
      "building": {
        "width": [19, 21],
        "depth": [17, 19],
        "footprints": ["L", "T"],
        "storeys": [2, 3],
        "wingStoreys": [4, 5],
        "storeyHeight": 5,
        "raised": 1,
        "frames": ["QUOINS"],
        "windows": [
          {"width": 1, "height": 3, "shape": "ARCHED", "chance": 0.7},
          {"width": 2, "height": 3, "shape": "ARCHED", "chance": 0.6}
        ],
        "doors": [{"width": 2, "shape": "ARCHED", "surround": true}],
        "roofs": [
          {"shape": "FLAT", "battlements": true},
          {"shape": "HIP", "pitch": 1.5}
        ],
        "wingRoofs": [{"shape": "HIP", "pitch": 2.5, "finial": 2}],
        "rooms": [
          {
            "name": "hall",
            "levels": ["GROUND"],
            "least": 1,
            "most": 1,
            "hearth": true,
            "furniture": [
              {"at": "FAR_WALL", "blocks": [{"form": "STAIRS"}]},
              {"at": "MIDDLE", "count": 2, "blocks": [
                {"form": "FENCE"},
                {"up": 1, "form": "PRESSURE_PLATE"},
                {"out": 1, "form": "STAIRS", "turn": 180},
                {"out": -1, "form": "STAIRS"}
              ]},
              {"at": "HIGH_ON_WALL", "count": 2, "blocks": [{"fixture": {"block": "minecraft:red_wall_banner"}}]},
              {"at": "CEILING", "count": 2, "blocks": [{"role": "light"}]}
            ]
          },
          {
            "name": "armory",
            "furniture": [
              {"at": "WALL", "blocks": [{"fixture": {"block": "minecraft:grindstone[face=floor]"}}]},
              {"at": "CORNER", "count": [1, 2], "blocks": [
                {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_weaponsmith"]}}
              ]},
              {"at": "CEILING", "blocks": [{"role": "light"}]}
            ]
          },
          {
            "name": "bedroom",
            "levels": ["UPPER"],
            "furniture": [
              {"at": "WALL", "count": [1, 3], "blocks": [{"fixture": {"block": "minecraft:red_bed"}}]},
              {"at": "WALL", "row": [1, 3], "blocks": [{"fixture": {"block": "minecraft:bookshelf"}}]},
              {"at": "CEILING", "blocks": [{"role": "light"}]}
            ]
          }
        ]
      }
    }
  ]
}
```

![Four keeps, each with a tall tower and a lower hall, one with battlements on the hall](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-keep.webp)

`"takes": "rampart"` is there for later. It makes the keep use the same stone as the castle wall once the castle has a theme.

Save this as `structures/hill-castle.json`.

```json
{
  "maxSizeChunks": 7,
  "layout": {
    "compound": {
      "outline": "FITTED",
      "main": [
        {"place": ["procedural/castle/keep"]}
      ],
      "count": 0
    }
  }
}
```

![Two keeps inside a battlemented stone wall with round towers and a gate](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-wall.webp)

A compound brings its wall along, with towers, a gate and stairs up to the walk. `FITTED` lets the wall follow the hill. With `RECTANGLE` it is straight on all sides. `count` is the number of other buildings, none for now.

## Crown the towers and dig a moat

Add the `wall` inside `compound` to change it.

```json
{
  "wall": {
    "height": 7,
    "towers": {
      "width": [7, 9],
      "rise": [5, 8],
      "roofs": [{"shape": "CONE", "pitch": 2, "overhang": 1}]
    },
    "gates": {"width": 4},
    "moat": {"width": 5}
  }
}
```

![The two castles with pointed roofs on their towers, a moat and a wooden bridge](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-moat.webp)

- `height` is the height of the walk on the wall. `rise` is how far a tower stands above it.
- A range for `width` and `rise` gives every tower its own size, and the two at the gate get the largest.
- `pitch` makes the roofs steep, from 0.25 to 4.
- The `moat` gets a bridge at the gate. On steep land it is left out.

## Fill the yard

The yard gets timber houses, open sheds and a well. Save the house as `procedural/castle/house.json`.

```json
{
  "variants": 10,
  "params": [
    {"name": "width", "whole": true, "value": [9, 13]},
    {"name": "depth", "whole": true, "value": [8, 10]}
  ],
  "materials": [
    {"role": "wall", "block": "minecraft:calcite"},
    {"role": "foundation", "block": "minecraft:cobblestone"},
    {"role": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:spruce_planks"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"},
    {"role": "door", "block": "minecraft:dark_oak_planks"}
  ],
  "parts": [
    {
      "building": {
        "width": {"param": "width"},
        "depth": {"param": "depth"},
        "storeys": [1, 2],
        "jetty": [0, 1],
        "frames": ["TIMBER"],
        "windows": [{"width": 1, "height": 2, "shutters": 0.5}],
        "doors": [{"porch": "CANOPY"}, {"porch": "NONE"}],
        "roofs": [
          {"shape": "GABLE", "pitch": 1.5, "ridge": "SIDEWAYS"},
          {"shape": "GABLE", "pitch": 1.5, "ridge": "FRONT_TO_BACK"}
        ],
        "rooms": [
          {
            "name": "kitchen",
            "levels": ["GROUND"],
            "least": 1,
            "most": 1,
            "hearth": true,
            "furniture": [
              {"at": "WALL", "blocks": [
                {"fixture": {"block": "minecraft:smoker"}},
                {"right": 1, "fixture": {"block": "minecraft:barrel[facing=up]"}}
              ]},
              {"at": "CEILING", "blocks": [{"role": "light"}]}
            ]
          },
          {
            "name": "bunks",
            "furniture": [
              {"at": "WALL", "count": [2, 3], "blocks": [{"fixture": {"block": "minecraft:gray_bed"}}]},
              {"at": "CORNER", "blocks": [
                {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/village/village_plains_house"]}}
              ]},
              {"at": "CEILING", "blocks": [{"role": "light"}]}
            ]
          }
        ]
      }
    }
  ]
}
```

With params named `width` and `depth`, the house is built to the size of its place in the yard.

Save the shed as `procedural/castle/shed.json`. It has hay and water under its roof, or a small smithy.

```json
{
  "variants": 8,
  "materials": [
    {"role": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:spruce_planks"}
  ],
  "parts": [
    {
      "role": "frame",
      "cluster": {
        "layout": "GRID", "count": 4, "rows": 2, "spacing": 4, "facing": 0,
        "part": {"stem": {"length": 3, "lean": 0}}
      }
    },
    {"offset": {"y": 3}, "roof": {"width": 5, "depth": 5, "shape": "SHED", "ridge": "SIDEWAYS", "pitch": 0.5}},
    {
      "role": "floor",
      "choose": [
        {"part": {"blocks": [
          {"right": -1, "out": -1, "fixture": {"block": "minecraft:hay_block"}},
          {"out": -1, "fixture": {"block": "minecraft:hay_block"}},
          {"right": -1, "up": 1, "out": -1, "fixture": {"block": "minecraft:hay_block"}},
          {"right": 1, "out": -1, "fixture": {"block": "minecraft:water_cauldron[level=3]"}},
          {"right": -1, "fixture": {"block": "minecraft:hay_block"}}
        ]}},
        {"part": {"blocks": [
          {"right": -1, "out": -1, "fixture": {"block": "minecraft:barrel[facing=up]"}},
          {"right": -1, "up": 1, "out": -1, "fixture": {"block": "minecraft:barrel[facing=up]"}},
          {"out": -1, "fixture": {"block": "minecraft:smithing_table"}},
          {"right": 1, "out": -1, "fixture": {"block": "minecraft:blast_furnace"}},
          {"right": 1, "fixture": {"block": "minecraft:anvil"}}
        ]}}
      ]
    }
  ]
}
```

Save the well as `procedural/castle/well.json`. The water has a role of its own, because a theme that sets `floor` would turn a floor of water into planks.

```json
{
  "variants": 1,
  "materials": [
    {"role": "stone", "takes": "rampart", "block": "minecraft:stone_bricks"},
    {"role": "water", "block": "minecraft:water"},
    {"role": "post", "takes": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "roof", "block": "minecraft:deepslate_tiles"}
  ],
  "parts": [
    {"role": "stone", "box": {"width": 5, "height": 2, "depth": 5, "walls": 1, "round": true, "floor": false}},
    {"role": "water", "box": {"width": 3, "height": 1, "depth": 3}},
    {"role": "post", "offset": {"x": -2}, "stem": {"length": 5, "lean": 0}},
    {"role": "post", "offset": {"x": 2}, "stem": {"length": 5, "lean": 0}},
    {"offset": {"y": 5}, "roof": {"width": 5, "depth": 3, "shape": "GABLE", "ridge": "SIDEWAYS", "overhang": 1}}
  ],
  "wear": {"keep": ["stone", "water"]}
}
```

![Two timber houses, a shed on four posts with an anvil below it, and a roofed well](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-buildings.webp)

Then name them in `compound`:

```json
{
  "buildings": [
    {"place": ["procedural/castle/house"], "weight": 3, "min": 2},
    {"place": ["procedural/castle/shed"], "max": 2}
  ],
  "count": [4, 6],
  "center": [
    {"place": ["procedural/castle/well"]}
  ],
  "path": {
    "palette": [
      {"block": "minecraft:gravel", "weight": 2},
      {"block": "minecraft:cobblestone", "weight": 2},
      {"block": "minecraft:coarse_dirt"}
    ]
  }
}
```

![Two castles with a keep, houses along the wall and paths from the gate to every door](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-yard.webp)

The buildings stand along the wall and look at the yard. The wall grows with them, so a higher `count` makes a larger castle.

## Give it one theme

The keep has dark slate on its roof, and the towers have stone. A theme on the structure sets the materials for everything in it. Save this as `snippet/procedural-theme/castle/old-stone.json`.

```json
{
  "name": "old-stone",
  "materials": [
    {
      "role": "rampart",
      "palette": {
        "palette": [
          {"block": "minecraft:stone_bricks", "weight": 6},
          {"block": "minecraft:cracked_stone_bricks"},
          {"block": "minecraft:andesite", "weight": 2}
        ]
      },
      "rules": [
        {"block": "minecraft:mossy_stone_bricks", "height": {"from": 0, "to": 0.4}, "chance": 0.4, "pattern": "PATCHES"}
      ]
    },
    {"role": "rampart-trim", "block": "minecraft:polished_andesite"},
    {"role": "foundation", "block": "minecraft:cobblestone"},
    {"role": "wall", "block": "minecraft:calcite"},
    {"role": "frame", "block": "minecraft:dark_oak_log"},
    {"role": "trim", "block": "minecraft:dark_oak_planks"},
    {"role": "floor", "block": "minecraft:spruce_planks"},
    {"role": "roof", "block": "minecraft:bricks"},
    {"role": "door", "block": "minecraft:dark_oak_planks"}
  ]
}
```

Add it to `layout`, beside `compound`:

```json
{
  "themes": ["snippet/procedural-theme/castle/old-stone"]
}
```

![The same castle twice: grey stone with red brick roofs, and sandstone with acacia wood](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-theme.webp)

`rampart` is the stone of the wall, the keep and the well, with moss on its lower part. `wall` belongs to the houses. The castle on the right has a second theme with sandstone as `rampart` and acacia as `frame`, `trim`, `floor` and `roof`. With several names in `themes`, every castle draws one of them.

## Post two guards

A mob comes with a block. The block carries a marker, the marker names a spawner, and the spawner names the mob. Save the spot where a guard stands as `procedural/castle/guard-post.json`.

```json
{
  "variants": 2,
  "materials": [
    {"role": "post", "takes": "rampart", "block": "minecraft:stone_bricks"}
  ],
  "parts": [
    {
      "role": "post",
      "blocks": [
        {"up": -1, "fixture": {"block": "minecraft:chiseled_stone_bricks", "marker": "castle/guard"}},
        {"right": 1, "form": "WALL"},
        {"right": 1, "up": 1, "fixture": {"block": "minecraft:campfire"}}
      ]
    }
  ],
  "wear": {"keep": ["post"]}
}
```

`"up": -1` puts the chiseled stone into the ground. The guard stands on top of it, so the two blocks above stay free. `keep` protects the post when the castle decays.

Save the marker as `markers/castle/guard.json`.

```json
{"spawners": ["castle/guard"], "exhaustionChance": 1}
```

Save the spawner as `spawners/castle/guard.json`.

```json
{
  "initialSpawns": [
    {"entity": "castle/guard"}
  ]
}
```

Save the guard as `entities/castle/guard.json`.

```json
{
  "type": "minecraft:skeleton",
  "customName": "Castle Guard",
  "helmet": {"type": "iron_helmet"},
  "mainHand": {"type": "bow"},
  "keepEntity": true
}
```

- `initialSpawns` puts the guard there once, when the land is generated. With an `exhaustionChance` of 1 the marker is used up after that.
- `keepEntity` keeps the guard from despawning when nobody is near.

Add the posts to `buildings` and raise `count` to `[6, 8]`, because they count as buildings.

```json
{"place": ["procedural/castle/guard-post"], "min": 2, "max": 2}
```

![A guard post: a chiseled stone beside a small pillar with a fire on it, and two of them in the yard between the well and the keep](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-guard.webp)

For villagers in the houses, give a room a piece of furniture with such a marker. [Entities and Spawners](/iris/23b-entities-spawners) has the settings of mobs, and [Markers](/iris/23c-markers) those of the spots.

## Let it fall to ruin

One line beside `themes` ages the whole castle.

```json
{
  "decay": 0.45
}
```

![The castle at three ages: holes in the roofs at 0.2, fallen houses and towers without roofs at 0.45, and broken walls at 0.7](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-ruins.webp)

`"decay": [0, 0.7]` gives every castle an age of its own. The file below leaves the line out, so its castles are whole.

## The whole castle

Save this as `structures/hill-castle.json`, in place of the first one.

```json
{
  "maxSizeChunks": 7,
  "layout": {
    "themes": ["snippet/procedural-theme/castle/old-stone"],
    "compound": {
      "outline": "FITTED",
      "main": [
        {"place": ["procedural/castle/keep"]}
      ],
      "buildings": [
        {"place": ["procedural/castle/house"], "weight": 3, "min": 2},
        {"place": ["procedural/castle/shed"], "max": 2},
        {"place": ["procedural/castle/guard-post"], "min": 2, "max": 2}
      ],
      "count": [6, 8],
      "center": [
        {"place": ["procedural/castle/well"]}
      ],
      "path": {
        "palette": [
          {"block": "minecraft:gravel", "weight": 2},
          {"block": "minecraft:cobblestone", "weight": 2},
          {"block": "minecraft:coarse_dirt"}
        ]
      },
      "wall": {
        "height": 7,
        "towers": {
          "width": [7, 9],
          "rise": [5, 8],
          "roofs": [{"shape": "CONE", "pitch": 2, "overhang": 1}]
        },
        "gates": {"width": 4},
        "moat": {"width": 5}
      }
    }
  }
}
```

![A look into the finished castle: the keep, timber houses with red roofs, the paths, the gate and the bridge](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-whole.webp)

## Make it your own

![A camp with a fence, a castle with a palisade, a castle with square towers in a dry moat, and a castle with a second wall around its keep](https://media.volmitsoftware.com/iris-assets/procedural/guide/06-own.webp)

| To get | Change |
|--------|--------|
| A fence around the camp | `"fence": {"blocks": {"palette": [{"block": "minecraft:spruce_fence"}]}, "gate": 4}` in `site` |
| A timber fort | `"kind": "PALISADE"`, `"role": "palisade"` and `"height": 5` in `wall`, and no `moat`. The theme has no material `palisade`, so the wall is made of spruce logs |
| Square towers | `"shape": "SQUARE"` in `towers`. Without `roofs` they have battlements |
| A dry moat | `"wet": false` in `moat` |
| A second wall around the keep | `"ward": {"buildings": [{"place": ["procedural/castle/house"]}], "count": 2}` in `compound`, `maxSizeChunks` to `8` |

For a graveyard or a stone circle, change `pattern` to `GRID` or `RING`. All four patterns are pictured under [Sites](/iris/21c-generated-structures#sites).

## In Iris Studio

1. Click the plus beside **Castles**. **Border fort** under **Start with** is a finished one to change. For a camp, click the plus beside **Structures** and start with **Stone circle**.
2. The **Design** tab has the lists **Main**, **Buildings** and **Center**, or **Objects** and **Center** for a camp. The plus adds an entry, and **Place** chooses the object.
3. **Wall** holds the towers, the gates and the moat.
4. **Themes** and **Decay** are at the end of the **Structure** tab. The slider **Decay** above the pictures shows the buildings older and changes nothing in the file.
5. To draw a tent, open a procedural object, click **Add part** and choose **Drawing**. You paint each layer on a grid.

The [desktop app](/iris/studio/73-desktop-app) shows the whole castle with its wall and plans it again after every change. [Forts and castles](/iris/studio/63b-generated-structures#forts-and-castles) lists the names of all settings.

## Place them in the world

Add this to a region or a biome of your pack.

```json
{
  "structures": [
    {"structures": ["trapper-camp"], "spacing": 16, "separation": 6, "salt": 51203},
    {"structures": ["hill-castle"], "spacing": 40, "separation": 16, "salt": 77315}
  ]
}
```

`spacing` is the size of a grid in chunks with one structure in each cell. Keep it well above twice the `maxSizeChunks`. `/iris goto structure hill-castle` takes you to the nearest castle in new land. [Place It in the World](/iris/procedural/09-place-in-the-world) explains the rest.

## Next

- [Make a Dungeon *Rooms and corridors below the ground*](/iris/procedural/07-dungeons)
- [Place It in the World *How often, how high and on which land*](/iris/procedural/09-place-in-the-world)
- [Generated Structures *Every setting of sites, compounds and walls*](/iris/21c-generated-structures)
{.links-list}
