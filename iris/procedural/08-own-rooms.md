---
title: "Dungeons from Your Own Rooms"
description: "Build a few halls and rooms by hand and let Iris join them door to door into a different dungeon at every spot"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-27T00:00:00.000Z
---

You build a handful of rooms block by block and say where their doorways are. Iris joins them wall to wall and puts every site together differently. On this page they become vaults made only of your pieces, and then a dungeon where your pieces and rooms built by Iris stand side by side.

![Four underground vaults with their ceilings taken off, each with other halls, bends and crossings, and three of them with a treasure room with a purple carpet in view](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-result.webp)

## Plan a small set

Seven pieces are enough for sites that keep changing.

![The seven pieces. The crossing, the hall, the bend, the barred cell and the treasure vault are cut open, the stairs and the small walled-up arch are whole, and the crossing is shown once more from outside as a closed box](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-pieces.webp)

| Piece | Doorways | Its job |
|-------|----------|---------|
| Crossing | 4 | The start, and the spots where ways part |
| Hall, bend | 2 | Straight on, and around a corner |
| Stairs | 2, one 7 blocks below the other | The way to another level |
| Cell | 1 | A small side room |
| Vault | 1 | The goal |
| Wall | 1 | A cap: a piece of blocked passage that closes a doorway nothing goes on from |

- Give all doorways the same size, here 3 blocks wide and 3 high. Doorways of different sizes never join.
- Build every piece as a closed box with its own floor, walls and ceiling. The doorway is in the outermost layer of a wall.
- Build the front to the south. Iris turns the pieces as it needs them.
- Furnish the rooms. Players find them the way you save them, with lamps, chests and cobwebs.

![Four of the rooms from the inside: the crossing with a pot, the bend with a soul lantern, the barred cell, and the vault with a carpet that leads to a chest between gold blocks](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-inside.webp)

You can also start without a build. The template **Sunken vaults** of Iris Studio holds these seven pieces and their doors. Create a structure from it with the name `My vaults`, and you have every object named on this page.

## Save the pieces

Work in a studio world, where Iris knows the pack: `/iris studio open <pack>`. You arrive in spectator mode, so switch to creative.

1. Take the wand with `/iris object wand`. Left-click one corner of the piece and right-click the opposite one, so that the box holds the floor, the walls and the ceiling.
2. Save it with `/iris object save my-vaults/hall`. The file is `objects/my-vaults/hall.iob` in your pack.
3. Do the same for every piece. To replace one later, use `/iris object save my-vaults/hall overwrite=true`, or `/iris object save overwrite my-vaults/hall` on mod loaders.

Chests keep their items or their loot table. Armor stands, item frames and creatures are not saved.

With WorldEdit, save each piece with `//schem save` and import the `.schem` files in Studio with **Keep air** on **True**.

## Say where the doors are

Every object with doors has a list of the same name. This is the one of the hall, `doors/my-vaults/hall.json`:

```json
{
  "doors": [
    {"side": "SOUTH", "position": {"x": 5, "y": 1, "z": 12}, "width": 3, "height": 3},
    {"side": "NORTH", "position": {"x": 5, "y": 1, "z": 0}, "width": 3, "height": 3}
  ]
}
```

![The hall from the front and from above with a number at every row of blocks. A frame marks the doorway from x 5, y 1 in the front wall, and the two doorways at z 0 and z 12](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-doors.webp)

- `position` is the lowest block of the doorway at its western end, marked with a dot. In an east or west wall it is the northern end.
- Count from the lowest north-western corner of the box you saved, which is 0, 0, 0. `x` runs east, `y` up and `z` south. The floor is layer 0 here, so the doorways begin at `y` 1.

These are the doors of the whole set. All are 3 by 3, and the numbers are x, y and z.

| Object | Size | Doors |
|--------|------|-------|
| `cross` | 13, 11, 13 | `SOUTH` 5, 1, 12; `NORTH` 5, 1, 0; `EAST` 12, 1, 5; `WEST` 0, 1, 5 |
| `hall` | 13, 10, 13 | `SOUTH` 5, 1, 12; `NORTH` 5, 1, 0 |
| `bend` | 11, 8, 11 | `SOUTH` 3, 1, 10; `EAST` 10, 1, 3 |
| `stairs` | 7, 12, 15 | `SOUTH` 2, 8, 14; `NORTH` 2, 1, 0 |
| `cell` | 9, 7, 9 | `EAST` 8, 1, 3 |
| `vault` | 15, 11, 15 | `SOUTH` 6, 1, 14 |
| `wall` | 5, 5, 3 | `SOUTH` 1, 1, 2 |

Studio does the counting for you: open the object, click its tab **Design**, then **Add door**, then the opening.

## Join the first three

Start with the crossing, the hall and the bend. Save this as `structures/my-vaults.json`.

```json
{
  "maxSizeChunks": 5,
  "layout": {
    "assembly": {
      "count": [6, 8],
      "buried": true,
      "start": [
        {"place": ["my-vaults/cross"]}
      ],
      "pieces": [
        {"place": ["my-vaults/hall"]},
        {"place": ["my-vaults/bend"]}
      ]
    }
  }
}
```

![Three sites of six to eight pieces: a crossing with halls and bends that go on from its doors](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-first.webp)

- `start` is the first piece. Iris joins pieces to its doors, then to theirs.
- `count` is how many pieces a site has, with the start.
- `buried` puts everything under the ground.
- `maxSizeChunks` is how far the site may reach from its start.

## Close the open ends

Where nothing goes on, Iris fills the doorway with the blocks around it. A cap makes something of that spot. Add this to `assembly`:

```json
{
  "caps": [
    {"place": ["my-vaults/wall"]}
  ]
}
```

![The same site twice. Without a cap its last doorways are plain wall, with the cap each is a short passage that ends in rubble](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-caps.webp)

Caps don't count toward `count`.

## Add stairs, cells and a goal

Now every entry says how often its piece may come and where. Replace `count` and `pieces`, and set how deep the start lies:

```json
{
  "count": [9, 13],
  "depth": [14, 20],
  "pieces": [
    {"place": ["my-vaults/hall", "my-vaults/bend"], "weight": 3},
    {"place": ["my-vaults/cross"], "weight": 2},
    {"place": ["my-vaults/stairs"], "max": 2},
    {"place": ["my-vaults/cell"], "max": 3},
    {"place": ["my-vaults/vault"], "min": 1, "max": 1, "zone": [0.7, 1]}
  ]
}
```

![A site cut open from the side: rooms on the upper level at the left, one flight of stairs down, and a hall and the vault on the lower level at the right](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-stairs.webp)

- `weight` is how often an entry is chosen compared to the others.
- `min` and `max` are the least and the most of them in one site. In an assembly `min` is binding: a spot without room for the vault stays empty.
- `zone` is the part of the order in which pieces are joined, from 0 for the start to 1 for the last piece. `[0.7, 1]` makes the vault one of the last.
- `depth` is the number of blocks from the ground down to the floor of the start.

## The whole file

Save this as `structures/my-vaults.json`.

```json
{
  "maxSizeChunks": 5,
  "layout": {
    "assembly": {
      "count": [9, 13],
      "buried": true,
      "depth": [14, 20],
      "start": [
        {"place": ["my-vaults/cross"]}
      ],
      "pieces": [
        {"place": ["my-vaults/hall", "my-vaults/bend"], "weight": 3},
        {"place": ["my-vaults/cross"], "weight": 2},
        {"place": ["my-vaults/stairs"], "max": 2},
        {"place": ["my-vaults/cell"], "max": 3},
        {"place": ["my-vaults/vault"], "min": 1, "max": 1, "zone": [0.7, 1]}
      ],
      "caps": [
        {"place": ["my-vaults/wall"]}
      ]
    }
  }
}
```

[Place it in the world](/iris/procedural/09-place-in-the-world#place-a-structure) like any other structure. Nothing leads down to these vaults from the surface, so players find them by digging. To give them a way in, start with a building whose cellar opens into the vaults, as the [keep over crypts](/iris/21c-generated-structures#keep-over-crypts) does, or use the next step.

## Mix your rooms into a generated dungeon

A generated dungeon digs its own rooms and brings stairs from the surface. It also takes your pieces. Save this as `structures/vault-quarter.json`.

```json
{
  "maxSizeChunks": 7,
  "layout": {
    "themes": [
      {
        "name": "vaults",
        "materials": [
          {
            "role": "wall",
            "palette": {
              "palette": [
                {"block": "minecraft:deepslate_bricks", "weight": 4},
                {"block": "minecraft:cracked_deepslate_bricks"},
                {"block": "minecraft:cobbled_deepslate"}
              ]
            }
          },
          {
            "role": "floor",
            "palette": {
              "palette": [
                {"block": "minecraft:stone_bricks", "weight": 2},
                {"block": "minecraft:mossy_stone_bricks"},
                {"block": "minecraft:polished_andesite"}
              ]
            }
          },
          {"role": "trim", "block": "minecraft:tuff_bricks"},
          {"role": "light", "block": "minecraft:soul_lantern"}
        ]
      }
    ],
    "dungeon": {
      "count": [8, 10],
      "branches": 0.5,
      "loops": 0,
      "lights": 0.8,
      "entrance": {"way": "STAIRS"},
      "chambers": [
        {"shape": "HALL", "width": [11, 13], "length": [15, 19], "height": 8},
        {"shape": "OCTAGON", "width": [11, 13], "length": [11, 13], "height": 7}
      ],
      "rooms": [
        {"place": ["my-vaults/cross"], "weight": 2},
        {"place": ["my-vaults/cell"], "max": 3}
      ],
      "passages": [
        {"place": ["my-vaults/hall"]},
        {"place": ["my-vaults/bend"]}
      ],
      "end": [
        {"place": ["my-vaults/vault"]}
      ],
      "caps": [
        {"place": ["my-vaults/wall"]}
      ],
      "contents": [
        {
          "furniture": [
            {
              "at": "MIDDLE",
              "count": 3,
              "blocks": [
                {"out": -1, "fixture": {"block": "minecraft:purple_carpet"}},
                {"fixture": {"block": "minecraft:purple_carpet"}},
                {"out": 1, "fixture": {"block": "minecraft:purple_carpet"}}
              ]
            },
            {
              "at": "CORNER",
              "count": 3,
              "blocks": [
                {"fixture": {"block": "minecraft:barrel[facing=up]"}},
                {"up": 1, "fixture": {"block": "minecraft:candle[candles=3,lit=true]"}},
                {"right": 1, "fixture": {"block": "minecraft:decorated_pot"}}
              ]
            },
            {
              "at": "FAR_WALL",
              "blocks": [
                {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/simple_dungeon"]}}
              ]
            }
          ]
        }
      ]
    }
  }
}
```

![Two dungeons from above without ceilings. Large pillared halls and eight-sided rooms are joined by the halls, bends and crossings of the set, and the vault lies at the far end](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-mix.webp)

- `rooms` are your rooms among those Iris builds from `chambers`.
- `passages` are pieces with two or more doors. Iris joins several of them in a row to get from room to room, and digs a corridor where none fit.
- `end` is the last room, at the far end.
- `themes` gives the rooms of Iris the same blocks as yours, so the parts look like one building.
- `contents` furnishes only the rooms Iris builds.

[Make a Dungeon](/iris/procedural/07-dungeons) has more kinds of rooms, corridors and entrances.

## Make it your own

![A site with 24 pieces and many rings, and a winding one that is almost only bends](https://media.volmitsoftware.com/iris-assets/procedural/guide/08-changes.webp)

| To get | Change |
|--------|--------|
| a large site | `count` to `[22, 28]`, `maxSizeChunks` to `8` and the `max` of the cells to `6` |
| a winding way with few choices | the hall and the bend to two entries, the bend with `"weight": 6`, and the crossing to `"max": 1` |
| more levels | the stairs to `"min": 3, "max": 3` |
| two treasure rooms | the vault to `"min": 2, "max": 2` |
| other blocks for one site | an `edit` list on the structure, see [Iris structures](/iris/18-structures-overview#iris-structures). Themes don't change saved pieces |
| guards in a room | a [marker](/iris/23c-markers#markers-in-a-saved-object) in the door list of the piece |

## In Iris Studio

1. Click the plus beside **Structures** and choose **Sunken vaults** under **Start with**. With the name `My vaults` you get the files of this page.
2. Export the pieces, change them in Minecraft and import them again. [Structures from your own pieces](/iris/studio/63c-own-pieces) shows the whole round.
3. Open the structure and its list **Pieces**. The plus adds a piece, and **Weight**, **Min**, **Max** and **Zone** are the fields from above.
4. The picture on the tab **Design** shows the joined pieces. In the desktop app Iris plans the site, and the list **Refused** says which pieces found no place.

<div class="studio-demo">
<p><strong>A doorway with one click</strong></p>
<video src="https://media.volmitsoftware.com/iris-assets/studio/structures/doors-set-editor.webm" aria-label="Clicking Add door and then the opening in a wall, after which a glass door of the same size stands in it" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

## Next

- [Place It in the World *How often it appears, where, and how to find it*](/iris/procedural/09-place-in-the-world)
- [Assemblies *Every field, pieces on the surface, and doors in floors and roofs*](/iris/21c-generated-structures#assemblies)
- [Object doors *Kinds of doors, one-way doors and the rules for joining*](/iris/21c-generated-structures#object-doors)
{.links-list}
