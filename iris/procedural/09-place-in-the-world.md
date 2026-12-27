---
title: "Place It in the World"
description: "Put recipes and structures into your biomes, set how many there are and where they stand, look at them in the game, and fill them with loot and creatures"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

A recipe or a structure is only a plan until something in your pack places it. This page puts trees and rocks into a biome, spreads a small structure over the land and gives it loot and sheep. It works the same for everything the other guides make.

![A meadow with scattered maples and mossy boulders. In front stands a sheepfold: a ring of cobblestone walls with a roof, hay and a lantern](https://media.volmitsoftware.com/iris-assets/procedural/guide/09-result.webp)

The examples place a maple, a boulder and a sheepfold, whose files are [further down](#the-files-of-the-example). For something of your own, write its key instead: `procedural/trees/old-oak` stands for the file `procedural/trees/old-oak.json`.

## Put a recipe in a biome

Open the file of a biome in the folder `biomes/` and add an `objects` list, or add the entry to the list that is there:

```json
{
  "objects": [
    {"place": ["procedural/meadow/maple"], "chance": 1, "density": 1}
  ]
}
```

![The same land three times: a tree here and there with chance 0.3, an open grove with density 1, and a forest with density 4](https://media.volmitsoftware.com/iris-assets/procedural/guide/09-how-many.webp)

- `chance` is how many of the chunks get any. A chunk is 16 by 16 blocks. `1` is every chunk, `0.3` three of ten.
- `density` is how many Iris tries to place in each of those chunks.

Multiply the two to get the number per chunk: chance 0.3 and density 4 put about 120 trees on 100 chunks. Spots that don't suit the object stay empty.

A region has the same `objects` list. It counts in every biome of the region, on top of what the biome places.

## Keep them apart or draw them together

With a `density`, each tree stands at a random spot, and some touch. Two settings of the same entry change that:

```json
{
  "objects": [
    {"place": ["procedural/meadow/maple"], "chance": 1, "separation": 16}
  ]
}
```

```json
{
  "objects": [
    {
      "place": ["procedural/meadow/maple"],
      "chance": 0.35,
      "density": 4,
      "chanceStyle": {"style": "SIMPLEX", "zoom": 8}
    }
  ]
}
```

![The same land three times: trees at random spots, trees that keep 16 blocks apart, and trees in groves with open grass between them](https://media.volmitsoftware.com/iris-assets/procedural/guide/09-spread.webp)

`separation` is the least number of blocks between two of them, up to 128. It replaces `density`. With a chance of 1 you get about this many:

| `separation` | 8 | 12 | 16 | 24 | 32 | 48 |
|---|---|---|---|---|---|---|
| Objects on 100 chunks | 86 | 62 | 35 | 15 | 8 | 4 |

`chanceStyle` multiplies the chance with a noise, so some places get many and others none. A larger `zoom` makes larger groves.

## Mix several recipes

Each time, Iris picks one key of the `place` list, all equally often. Write a key twice to get it twice as often. The meadow at the top uses this entry:

```json
{
  "objects": [
    {
      "place": ["procedural/meadow/maple", "procedural/meadow/maple", "procedural/meadow/boulder"],
      "chance": 0.35,
      "density": 2
    }
  ]
}
```

Give a recipe an entry of its own when it needs other numbers or other ground.

## Choose the ground

Without further settings, an object stands on dry ground at any slope. This biome keeps its trees on level ground and its boulders on the hillsides:

```json
{
  "objects": [
    {
      "place": ["procedural/meadow/maple"],
      "chance": 1,
      "density": 4,
      "slopeCondition": {"maximumSlope": 2}
    },
    {
      "place": ["procedural/meadow/boulder"],
      "chance": 1,
      "density": 4,
      "slopeCondition": {"minimumSlope": 2}
    }
  ]
}
```

![A steep hill twice: trees and boulders everywhere, and trees only at the foot and on the top with boulders on the slope](https://media.volmitsoftware.com/iris-assets/procedural/guide/09-slope.webp)

| To place it | Add to the entry |
|-------------|------------------|
| only on some blocks | `"groundWhitelist": ["minecraft:grass_block", "#minecraft:sand"]` |
| on the floor of lakes and the sea | `"underwater": true` |
| on the water, such as a raft | `"onwater": true` |
| on the floor of caves | `"carvingSupport": "CARVING_ONLY", "caveAnchorMode": "FLOOR"` |
| under the ceiling of caves | `"carvingSupport": "CARVING_ONLY", "mode": "CEILING_HANG"` |
| one block deeper in the ground | `"translate": {"y": -1}` |
| upright on a slope, with its base carried down to the ground | `"mode": "CENTER_STILT"` |

[Object Placement](/iris/20-object-placement) has pictures and rules for each of them.

## Place a structure

Villages, castles, camps and dungeons go in the `structures` list of a region, a biome or the dimension. A region is a good start, because the structure can then stand in all of its biomes. This goes in the file of a region in `regions/`:

```json
{
  "structures": [
    {
      "structures": ["sheepfold"],
      "spacing": 16,
      "separation": 8,
      "salt": 48211
    }
  ]
}
```

![Three maps of 64 by 64 chunks with a dot for every sheepfold: at most one in each square of 16 chunks and well apart, at most one in each square but some of them near each other, and four times as many squares of 8 chunks](https://media.volmitsoftware.com/iris-assets/procedural/guide/09-spacing.webp)

Iris divides the land into squares and puts one structure at a random spot in each. Where the ground is too steep or too wet, it tries other spots of the square.

- `spacing` is the side of a square in chunks. 16 chunks are 256 blocks. With half the spacing you get four times as many.
- `separation` is the least number of chunks between two of them, and has to be smaller than `spacing`. A small number lets some stand close together.
- `salt` is any number. Give each placement its own, or structures with the same `spacing` land in the same chunks.

A square stays empty when its spot lies in the sea or in another region, or when none of its spots has level and dry ground. [When the land has no place](/iris/18-structures-overview#when-the-land-has-no-place) has the exact rules.

With several structures in one list, those that [look alike](/iris/18-structures-overview#structures-that-look-alike) keep apart, so a camp is seldom followed by the next camp.

Leave `spacing` well above twice the `maxSizeChunks` of the structure. For a walk of a few minutes from camp to camp, start with 12 to 16. For villages start with 24 to 32, and for castles and dungeons with 40 or more.

| To | Set |
|----|-----|
| start a buried structure at a height you choose | `"anchor": "HEIGHT_BAND", "minHeight": -30, "maxHeight": 10` on the placement. These are the heights you see on the F3 screen |
| keep it off high mountains | `"maxHeight": 120` on the placement |
| let it reach into rivers and lakes | `"allowWater": true` on the placement |
| let it start in the water | `"underwater": true` on the placement |
| keep villages, castles and dungeons from standing side by side | `"apart": 300` in the `layout` of each of them. It counts blocks from middle to middle |

[Natural placement](/iris/18-structures-overview#natural-placement) lists every field, and how several biomes share one grid.

## Look at it in the game

Open the pack in a studio world. It is a world for trying things out, and closing it throws it away.

1. Open it with `/iris studio open <pack>`.
2. Save a file of the pack. Iris reads it again and shows **Engine Hotloaded**. New chunks use the change, old ones stay as they are.
3. Build the chunks around you again with `/iris studio regen radius=2`, or `/iris studio regen 2` on mod loaders.

> `/iris studio regen` also works in other Iris worlds. It replaces everything players built in these chunks and removes creatures and dropped items.
{.is-warning}

| To | Type |
|----|------|
| put down a recipe where you look | `/iris object paste procedural/meadow/maple` |
| build a structure where you stand | `/iris structure place <dimension> sheepfold`, on mod loaders `/iris structure place sheepfold` |
| take back what you put down | `/iris object undo` |
| go to the nearest one | `/iris goto structure sheepfold` or `/iris goto object procedural/meadow/maple` |
| find out what placed something | `/iris object dust`, then right-click the object with the dust |
| check the pack for mistakes | `/iris pack validate pack=<pack>`, on mod loaders `/iris pack validate <pack>` |

Minecraft's own `/locate structure` finds your structure when it [stands in](/iris/22-native-structures-datapacks#lead-eyes-of-ender-and-maps-to-your-own-structures) for one of the game: add `"standsInFor": ["minecraft:village_plains"]` to its file.

## Put loot in it

A chest or barrel in a recipe takes `loot`. The barrel of the sheepfold names a table of the pack:

```json
{"symbol": "b", "fixture": {"block": "minecraft:barrel[facing=up]", "loot": ["meadow/shepherd"]}}
```

The table says what may be inside. Save this as `loot/meadow/shepherd.json`.

```json
{
  "name": "Shepherd's barrel",
  "minPicked": 2,
  "maxPicked": 4,
  "loot": [
    {"type": "bread", "minAmount": 1, "maxAmount": 3},
    {"type": "white_wool", "minAmount": 2, "maxAmount": 5},
    {"type": "shears", "rarity": 4},
    {"type": "emerald", "rarity": 6, "minAmount": 1, "maxAmount": 2}
  ]
}
```

`minPicked` and `maxPicked` are how many entries a barrel gets. A `rarity` of 4 puts shears into about one barrel in four. The tables of the game work too, such as `minecraft:chests/village/village_shepherd`.

## Put creatures in it

![The sheepfold from its open gate: trampled earth between the walls, hay under the roof, a barrel at the back and a lantern on the gatepost](https://media.volmitsoftware.com/iris-assets/procedural/guide/09-fold.webp)

A `marker` on a block says that creatures appear there. In the sheepfold it is on a block of trampled earth in the ground:

```json
{"up": -1, "right": 1, "out": 2, "fixture": {"block": "minecraft:coarse_dirt", "marker": "meadow/flock"}}
```

Three small files connect the marker with the sheep. The marker names a spawner, `markers/meadow/flock.json`:

```json
{
  "spawners": ["meadow/flock"]
}
```

The spawner says which creatures come and how many. Save this as `spawners/meadow/flock.json`.

```json
{
  "initialSpawns": [
    {"entity": "meadow/sheep", "minSpawns": 3, "maxSpawns": 5}
  ]
}
```

The creature itself, `entities/meadow/sheep.json`:

```json
{
  "type": "minecraft:sheep",
  "keepEntity": true
}
```

`initialSpawns` come once, when the land is new. For guards or monsters that return, list them under `spawns` and set a [rate](/iris/23b-entities-spawners#spawners-irisspawner), or put a `minecraft:spawner` into the recipe as a fixture with `"spawner": "minecraft:zombie"`.

## The files of the example

The maple is small and grows in 12 shapes. Save this as `procedural/meadow/maple.json`.

```json
{
  "variants": 12,
  "rootRole": "wood",
  "canopyRole": "leaves",
  "materials": [
    {"role": "wood", "block": "minecraft:oak_log"},
    {"role": "leaves", "block": "minecraft:oak_leaves"}
  ],
  "parts": [
    {
      "role": "wood",
      "colony": {
        "crown": "ROUND",
        "radius": [3, 5],
        "height": [5, 8],
        "trunk": [2, 4],
        "hollow": 0.3,
        "gnarl": 0.3,
        "part": {
          "role": "leaves",
          "mode": "FILL",
          "blob": {"radius": 2.1, "height": 1.7, "depth": 1, "jitter": 0.25}
        }
      }
    }
  ]
}
```

The boulder, `procedural/meadow/boulder.json`:

```json
{
  "variants": 10,
  "materials": [
    {
      "role": "rock",
      "palette": {
        "palette": [
          {"block": "minecraft:stone", "weight": 2},
          {"block": "minecraft:andesite", "weight": 2},
          {"block": "minecraft:cobblestone"}
        ]
      },
      "rules": [
        {"block": "minecraft:moss_block", "face": "UP", "chance": 0.4, "pattern": "PATCHES"}
      ]
    }
  ],
  "parts": [
    {"role": "rock", "field": {"radius": [2, 4], "height": [2, 5], "erosion": 0.5}}
  ],
  "sink": 0.25
}
```

The sheepfold, `procedural/meadow/sheepfold.json`:

```json
{
  "variants": 6,
  "materials": [
    {
      "role": "stone",
      "block": "minecraft:cobblestone",
      "rules": [
        {"block": "minecraft:mossy_cobblestone", "chance": 0.45, "pattern": "PATCHES"}
      ]
    },
    {"role": "wood", "block": "minecraft:spruce_planks"},
    {"role": "straw", "block": "minecraft:hay_block"}
  ],
  "parts": [
    {
      "drawing": {
        "legend": [
          {"symbol": "#", "role": "stone"},
          {"symbol": "o", "role": "stone", "form": "WALL"},
          {"symbol": "|", "role": "wood", "form": "FENCE"},
          {"symbol": "=", "role": "wood", "form": "SLAB"},
          {"symbol": "+", "role": "wood", "form": "SLAB", "upper": true},
          {"symbol": "h", "role": "straw"},
          {"symbol": "t", "fixture": {"block": "minecraft:water_cauldron[level=3]"}},
          {"symbol": "l", "fixture": {"block": "minecraft:lantern"}},
          {"symbol": "b", "fixture": {"block": "minecraft:barrel[facing=up]", "loot": ["meadow/shepherd"]}}
        ],
        "layers": [
          {"rows": [
            "   #####   ",
            "  #hhb  #  ",
            " oo    hoo ",
            "oo |   | oo",
            "o         o",
            "o    h    o",
            "oo       oo",
            " oot    oo ",
            "  ooo  oo  "
          ]},
          {"rows": [
            "   #####   ",
            "  #h l  #  ",
            "  o    ho  ",
            "   |   |   ",
            "           ",
            "           ",
            "           ",
            "           ",
            "    o  o   "
          ]},
          {"rows": [
            "  +++++++  ",
            " ++++++++  ",
            " ========= ",
            "  =======  ",
            "           ",
            "           ",
            "           ",
            "           ",
            "    l      "
          ]}
        ]
      }
    },
    {
      "blocks": [
        {"up": -1, "right": -1, "out": 1, "fixture": {"block": "minecraft:coarse_dirt"}},
        {"up": -1, "right": 1, "out": 2, "fixture": {"block": "minecraft:coarse_dirt", "marker": "meadow/flock"}},
        {"up": -1, "right": 2, "out": 2, "fixture": {"block": "minecraft:coarse_dirt"}},
        {"up": -1, "out": 3, "fixture": {"block": "minecraft:coarse_dirt"}},
        {"up": -1, "right": 1, "out": 4, "fixture": {"block": "minecraft:dirt_path"}}
      ]
    }
  ]
}
```

The structure puts the sheepfold on level ground, with a few trees and boulders around it. Save this as `structures/sheepfold.json`.

```json
{
  "maxSizeChunks": 3,
  "layout": {
    "site": {
      "pattern": "SCATTER",
      "count": [4, 7],
      "radius": [13, 18],
      "objects": [
        {"place": ["procedural/meadow/maple"], "weight": 2},
        {"place": ["procedural/meadow/boulder"]}
      ],
      "center": [
        {"place": ["procedural/meadow/sheepfold"]}
      ]
    }
  }
}
```

## In Iris Studio

For a recipe, open it, click the tab **Placement**, then **Place object**, and choose a biome or region.

![The panel for placing an object in Iris Studio, with a preview of the land and six numbered settings](https://media.volmitsoftware.com/iris-assets/studio/course2/placement-panel.webp)

**Chance per chunk** (1), **Spacing** (2) and **Density per chunk** (3) are `chance`, `separation` and `density`. Below **Surface** (4) you choose ground, water or caves, and **Placement mode** (5) is `mode`. **Add placement** (6) writes the entry into the file.

For a structure, open it, click **Design**, then **Placement**.

![The placement of a hamlet in Iris Studio, with a dot on the map for every spot where one may start](https://media.volmitsoftware.com/iris-assets/studio/structures/placement.webp)

**Add placement** (4) asks for the region, biome or dimension. The dots on the map (2) are the spots Iris tries with this world seed (1), and they move as you change **Spacing in chunks** (5). **View in 3D** (3) shows the land around a spot you clicked. In **Views**, the view **Structures** shows the spots of all structures of the pack on one map.

## Next

- [Make Hands and Arms *Poses, giants, water in the palm and two hands that almost touch*](/iris/procedural/10-hands-and-arms)
- [Object Placement *Every rule for scattered objects, with pictures*](/iris/20-object-placement)
- [Structures Overview *Every field of a structure placement*](/iris/18-structures-overview#natural-placement)
- [Loot *Tables, rarity and enchanted items*](/iris/23-loot)
- [Entities & Spawners *Creatures with names, gear and drops*](/iris/23b-entities-spawners)
- [Markers *Creatures at one block of an object*](/iris/23c-markers)
{.links-list}
