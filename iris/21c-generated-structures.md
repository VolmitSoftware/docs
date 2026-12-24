---
title: "Generated Structures"
description: "Write villages, walled towns, forts, crypts, stone circles and other sites as rules instead of a set of connected pieces"
published: true
date: 2026-12-24T20:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-23T06:00:00.000Z
---
A structure with a `layout` is planned by Iris. You say which buildings or objects it has, how many, and how they are arranged. Iris picks the ground, lays the roads and walls, levels the plots and places everything, a little differently each time.

There are four kinds of layout:

| Layout | What it makes |
|--------|---------------|
| [`site`](#sites) | Objects in a ring, a grid, along an avenue or scattered: stone circles, graveyards, temple courts, camps |
| [`town`](#towns) | Buildings along roads around a square, with fields and gardens |
| [`compound`](#compounds) | Buildings inside a wall with towers and a gate: castles, forts, monasteries |
| [`dungeon`](#dungeons) | Rooms and corridors under the ground: crypts, dungeons, mines |

A structure file sets either `layout` or `startPool`. Use a start pool for structures whose parts connect at fixed doorways, see [21 - Jigsaw Structures](/iris/21-jigsaw-structures).

Iris Studio has a form for every setting on this page and a template for each kind. [Generated structures in Studio](/iris/studio/63b-generated-structures) shows the steps.

## Make a stone circle

A layout places objects. These can be saved models or [recipes](/iris/17-procedural-objects). Start with a standing stone, `procedural/sites/standing-stone.json`:

```json
{
  "variants": 12,
  "materials": [
    {
      "role": "stone",
      "block": "minecraft:stone",
      "rules": [
        {"block": "minecraft:mossy_cobblestone", "height": {"from": 0, "to": 0.4}, "chance": 0.4, "pattern": "PATCHES"}
      ]
    }
  ],
  "parts": [
    {"role": "stone", "field": {"radius": 1.6, "height": [4, 7], "profile": [[0, 1], [0.8, 0.9], [1, 0.5]], "facets": 5, "erosion": 0.2, "lean": [0, 1]}}
  ]
}
```

The [shrine](/iris/17-procedural-objects#box-wall-roof-and-steps) stands in the middle. Now the structure, `structures/examples/stone-circle.json`:

```json
{
  "maxSizeChunks": 2,
  "layout": {
    "decay": [0, 0.3],
    "site": {
      "pattern": "RING",
      "count": [9, 14],
      "spacing": 2,
      "gaps": 0.1,
      "objects": [
        {"place": ["procedural/sites/standing-stone"]}
      ],
      "center": [
        {"place": ["procedural/sites/shrine"]}
      ]
    }
  }
}
```

Place it in a region, a biome or the dimension, in the `structures` list:

```json
{
  "structures": [
    {
      "structures": ["examples/stone-circle"],
      "spacing": 24,
      "separation": 8,
      "salt": 90417
    }
  ]
}
```

Look for one in new chunks with `/iris goto structure examples/stone-circle`. To build one where you stand, use `/iris structure place <dimension> examples/stone-circle` on Bukkit servers and `/iris structure place examples/stone-circle` on mod loaders.

## Placing a layout

Layouts use the same placements as other Iris structures, described under [Natural placement](/iris/21b-jigsaw-resources#natural-placement). A few things are different:

- The layout must fit within `maxSizeChunks` of its start in every direction, 8 chunks unless you set it. Give a large town room, and keep the number small for small sites.
- `spacing` counts chunks from start to start. Leave it well above twice the `maxSizeChunks`.
- A layout looks for level, dry ground near its start and moves there. If it finds none, it isn't placed at that spot, so use a smaller `spacing` in mountains.
- Set `allowWater` to `true` to let a layout reach into water, and `underwater` to `true` to let it start there.
- The biome's plants grow in the yards and up to 10 blocks around a layout, except those that hurt: fire, cacti, sweet berries, wither roses, magma blocks and campfires.
- When two layouts want the same ground, the one with the larger `maxSizeChunks` stands. Native structures keep their ground, except those that lie at least 8 blocks below it.
- To keep towns, castles and other large structures from standing side by side, give them all an `apart`. The smaller number of the two counts, and the one with the larger `maxSizeChunks` stands. This also works across placements with different spacing.

Trees and scattered objects in the way of a layout are removed whole, even where their crowns reach past it. `/iris structure place` does the same with the trees, boulders and giant mushrooms Iris generated, and takes cacti and bamboo out whole. A tree you planted only loses the blocks the layout needs.

## Settings for every layout

These go in `layout`, next to `site`, `town`, `compound` or `dungeon`.

| Field | Default | What it does |
|-------|---------|--------------|
| `themes` | each object's own | [Themes](/iris/17c-procedural-buildings#themes), one of which is drawn for the whole structure and given to every recipe in it |
| `decay` | each object's own | How ruined it is, from 0 to 1. `[0, 0.7]` gives every structure its own. Roads, fences, walls and corridors fall apart along with the buildings |
| `apart` | `0` | How many blocks the middle of this structure keeps from the middle of any other one that sets `apart`, up to 512 |

`loot` and `edit` on the structure apply to all its objects, as for a [jigsaw structure](/iris/21b-jigsaw-resources#structure-structureskeyjson).

Lists such as `buildings`, `objects` and `center` hold entries of this form:

| Field | Default | What it does |
|-------|---------|--------------|
| `place` | required | The recipes and saved objects to choose from. Their front faces south |
| `weight` | `1` | How often this entry is chosen compared to the others |
| `min`, `max` | `0`, no limit | How many the structure has at least, if they fit, and at most |
| `zone` | `[0, 1]` | Where it may stand, from the middle (0) to the edge (1). `[0, 0.3]` keeps shops near the square. In a dungeon it runs from the entrance (0) to the end room (1) |
| `sink` | `0` | How many of its lowest layers go into the ground. Saved houses with their floor in the lowest layer need 1 |

A recipe with the params `width` and `depth` is built to the size of its plot, see [Fit a plot](/iris/17c-procedural-buildings#fit-a-plot). A path to a building leads to its door.

Surfaces such as `path`, `floor` and `blocks` are [palettes](/iris/16-surfaces-decorators-deposits#material-palette).

## Sites

![Four sites of standing stones around a shrine: two rings, a fenced grid, two rows along an avenue, and scattered stones with paths](/iris-assets/procedural/site-patterns.png)

| Field | Default | What it does |
|-------|---------|--------------|
| `pattern` | `RING` | `RING`, `GRID`, `AXIS` (two rows along an avenue that leads to the center object) or `SCATTER` |
| `objects` | none | What is arranged. Leave it out to stand the center on its own |
| `center` | none | What it is arranged around. In a `GRID` or an `AXIS` it stands where the path ends |
| `count` | `8` | How many objects. With several rings, how many the innermost one has |
| `rings` | `1` | Rings of a `RING` |
| `radius` | as needed | Radius of the innermost ring, or how far `SCATTER` spreads |
| `spacing` | `3` | Free blocks between objects |
| `facing` | `CENTER` | Where the objects look: `CENTER`, `OUTWARD`, `AXIS` (all toward the entrance) or `RANDOM` |
| `stray` | `0` | Blocks an object may stand off its spot |
| `gaps` | `0` | The share of the spots that stay empty |
| `ground` | `FOLLOW` | `FOLLOW` gives every object its own level patch, `SMOOTH` evens out bumps, `LEVEL` flattens the whole site |
| `maxCut` | `5` | How many blocks a `LEVEL` site may dig into the land or stand over it, up to 32. Where it takes more, the site moves aside |
| `terraces` | `1` | How many terraces a `LEVEL` site with the `AXIS` pattern may step down through toward its entrance, up to 6 |
| `maxSlope` | `0.5` | The steepest land it accepts, in blocks up per block along |
| `clearance` | `6` | Trees whose branches are lower than this above the site are removed |
| `floor` | none | Paves the whole site |
| `path`, `pathWidth` | none, `3` | Paths from the entrance to the middle, down a `GRID`, along an `AXIS` or to every `SCATTER` object |
| `steps` | the path | What the paths are made of where they climb. Stairs are turned uphill |
| `retaining` | a slope | What holds the edges of ground that was cut or filled |
| `fence` | none | Surrounds the site |

A `fence` has these settings. It also fits the fields of a town.

| Field | Default | What it does |
|-------|---------|--------------|
| `blocks` | `minecraft:cobblestone_wall` | Fences, walls, bars or full blocks |
| `height` | `1` | Height in blocks |
| `posts`, `postSpacing` | none, `6` | Taller posts, and the blocks between them |
| `gate` | `3` | Width of the opening. 0 closes it |

The center object looks toward the entrance. On a slope, the entrance is on the low side.

## Towns

![A hamlet of oak houses and a stone tower along winding roads, with a well in the middle and wheat fields outside](/iris-assets/procedural/town.png)

This hamlet uses the cottage, the watchtower and the oak and spruce themes from [17c - Procedural Buildings](/iris/17c-procedural-buildings), and the signpost and the waystone from [17 - Procedural Objects](/iris/17-procedural-objects). It also needs a well, `procedural/sites/well.json`:

```json
{
  "variants": 1,
  "materials": [
    {"role": "stone", "block": "minecraft:cobblestone"},
    {"role": "floor", "block": "minecraft:water"},
    {"role": "post", "block": "minecraft:oak_planks"},
    {"role": "roof", "block": "minecraft:spruce_planks"}
  ],
  "parts": [
    {"role": "stone", "box": {"width": 4, "height": 2, "depth": 4, "walls": 1}},
    {
      "role": "post",
      "offset": {"y": 2},
      "blocks": [
        {"right": -2, "form": "FENCE"},
        {"right": -2, "up": 1, "form": "FENCE"},
        {"right": 1, "form": "FENCE"},
        {"right": 1, "up": 1, "form": "FENCE"}
      ]
    },
    {"offset": {"y": 4}, "roof": {"width": 4, "depth": 4, "shape": "GABLE", "ridge": "SIDEWAYS", "overhang": 0}}
  ]
}
```

The hamlet, `structures/examples/hamlet.json`:

```json
{
  "maxSizeChunks": 5,
  "layout": {
    "themes": [
      "snippet/procedural-theme/village/oak",
      "snippet/procedural-theme/village/spruce"
    ],
    "town": {
      "count": [10, 14],
      "roads": [2, 3],
      "square": 13,
      "center": [
        {"place": ["procedural/sites/well"]}
      ],
      "buildings": [
        {"place": ["procedural/buildings/cottage"], "weight": 5},
        {"place": ["procedural/buildings/watchtower"], "max": 1, "zone": [0.5, 1]}
      ],
      "furniture": [
        {"place": ["procedural/sites/signpost"], "max": 2, "zone": [0, 0.3]},
        {"place": ["procedural/sites/waystone"]}
      ],
      "fieldCount": [3, 5],
      "fields": [
        {
          "ground": {"palette": [{"block": "minecraft:farmland[moisture=7]"}]},
          "plants": {"palette": [{"block": "minecraft:wheat[age=7]"}]},
          "furrow": {"palette": [{"block": "minecraft:water"}]},
          "furrowSpacing": 5,
          "fence": {"blocks": {"palette": [{"block": "minecraft:oak_fence"}]}, "gate": 1}
        }
      ]
    }
  }
}
```

Main roads leave the square and fade out beyond the last house. Lanes branch off where more buildings fit. Roads go around hills, climb with steps and cross water on bridges. No road, building, garden or field lies in a gorge or a deep hollow, and a wall goes around them too. A town needs a square on level ground and room for at least half of its buildings.

| Field | Default | What it does |
|-------|---------|--------------|
| `buildings` | required | The buildings. Each looks at a road |
| `count` | `[12, 18]` | How many. About 5 make a hamlet and 35 a town |
| `center` | none | What stands in the middle of the square |
| `square` | `[13, 19]` | Width of the square |
| `squareSurface` | like the roads | What the square is paved with |
| `roads` | `[3, 4]` | How many main roads leave the square, 1 to 6 |
| `road`, `lane` | dirt paths | The main roads, and the lanes and paths to the doors |
| `spacing` | `2` | Free blocks between buildings |
| `setback` | `2` | Blocks between a building and its road |
| `wall` | none | A wall around the town, see [Walled towns](#walled-towns) |
| `fields`, `fieldCount` | none, `[4, 7]` | Fields, pens and orchards along the roads |
| `gardens`, `gardenChance` | none, `0.7` | Gardens behind the houses, and how many houses have one |
| `furniture`, `furnitureSpacing` | none, `10` | What stands along the roads and around the square, and the blocks between two of them |
| `clearance` | `64` | Trees whose branches are lower than this above the roads are removed |
| `retaining` | a slope | What holds the edges of plots on a slope |

`spacing`, `setback` and `furnitureSpacing` can be curves from the square to the edge of the town. `[[0, 1], [1, 8]]` builds it dense in the middle and loose outside.

| `road` and `lane` | Default | What it does |
|-------------------|---------|--------------|
| `surface` | dirt path, gravel and coarse dirt | What it is paved with |
| `width` | `4`, lanes `3` | Width in blocks |
| `steps` | the surface | What it is made of where it climbs steeply. Stairs are turned uphill |
| `bridge`, `railing` | spruce planks, spruce fence | What bridges are made of |

| `fields` and `gardens` | Default | What it does |
|------------------------|---------|--------------|
| `weight`, `max`, `zone` | `1`, no limit, `[0, 1]` | As for buildings |
| `width`, `depth` | `[9, 15]`, `[8, 13]` | Size in blocks. A garden is as wide as its house |
| `ground` | the biome's | What the ground is made of |
| `plants`, `planted` | none, `1` | What grows on it, and how much of it is covered |
| `furrow`, `furrowSpacing` | none, `4` | What replaces a row here and there, such as water, and the rows between. It ends one block before the edge of the field, and slopes have none |
| `objects`, `objectSpacing` | none, `2` | Objects in rows, such as orchard trees or a haystack |
| `fence` | none | A fence, with its gate toward the road or the house |

### Walled towns

![A town of spruce houses inside a stone wall with pointed towers and a moat, with a bridge at the gate and fields outside](/iris-assets/procedural/town-wall.png)

With a `wall`, the houses and gardens stand inside a wall with towers. Every main road leaves through a gate, and the fields lie outside. To give the hamlet a wall and a moat, add this to its `town`:

```json
{
  "wall": {
    "height": 6,
    "towers": {"roofs": [{"shape": "CONE", "pitch": 1.6}]},
    "gates": {"width": 4},
    "moat": {"width": 5}
  }
}
```

A walled town needs two or three chunks more than an open one, so raise `maxSizeChunks`, here from 5 to 8. Give the gates the width of the roads.

The wall ends at rivers and cliffs, so that on foot the gates are the only way in. Where the land has no room for such a wall, the town isn't placed. See [Walls](#walls) for all settings.

## Compounds

![A fort on a hillside with a battlemented wall, pointed towers, a gate, a watchtower and four spruce houses](/iris-assets/procedural/compound.png)

This fort is built of the same houses, in spruce. Save it as `structures/examples/border-fort.json`.

```json
{
  "maxSizeChunks": 4,
  "layout": {
    "themes": ["snippet/procedural-theme/village/spruce"],
    "compound": {
      "outline": "RECTANGLE",
      "main": [
        {"place": ["procedural/buildings/watchtower"]}
      ],
      "buildings": [
        {"place": ["procedural/buildings/cottage"]}
      ],
      "count": [3, 5],
      "center": [
        {"place": ["procedural/sites/well"]}
      ],
      "wall": {
        "height": 6,
        "towers": {"shape": "SQUARE", "width": 5, "roofs": [{"shape": "HIP", "pitch": 1.5}]}
      },
      "path": {"palette": [{"block": "minecraft:gravel"}, {"block": "minecraft:dirt_path"}]}
    }
  }
}
```

The main building is placed first and the others stand along the wall, looking at the yard. The wall is as large as they need. If the land has no room for all of them, the largest wall that fits is built and some buildings are left out.

| Field | Default | What it does |
|-------|---------|--------------|
| `outline` | `RECTANGLE` | `RECTANGLE`, `ROUNDED`, or `FITTED` to follow the land, such as around a hilltop |
| `main` | required | The main building: a keep, a church, a hall |
| `mainPlace` | `OPPOSITE_GATE` | `OPPOSITE_GATE` or `HIGH_GROUND` |
| `buildings`, `count` | none, `6` | The other buildings, and how many |
| `spacing` | `1` | Free blocks between buildings |
| `center` | none | What stands in the middle of the yard |
| `wall` | a stone wall | See [Walls](#walls) |
| `ward` | none | A second wall around the main building, with its own `wall`, `buildings` and `count` (2) |
| `cloister` | none | A garden with a covered walk that the buildings gather around |
| `ground` | `SMOOTH` | What it does to the land inside: `FOLLOW`, `SMOOTH` or `LEVEL` |
| `maxSlope` | `0.5` | The steepest land it accepts, in blocks up per block along |
| `clearance` | `64` | Trees whose branches are lower than this above the yard are removed |
| `floor` | the biome's | Paves the yard |
| `path`, `pathWidth` | none, `3` | Paths from the gate to every door |
| `road` | `24` | How far the road runs on outside the gate |

| `cloister` | Default | What it does |
|------------|---------|--------------|
| `garden`, `walk` | `11`, `3` | Width of the garden and of the walk around it |
| `blocks` | the wall's | Columns, and the low wall between them |
| `roof` | spruce planks | The roof over the walk |
| `floor` | the wall's floor | What the walk is paved with |

## Walls

Towns and compounds have the same walls. A wall stays level and steps up where the land rises.

| `wall` | Default | What it does |
|--------|---------|--------------|
| `kind` | `STONE` | `STONE`, or `PALISADE` for pointed timber |
| `role` | `rampart` | The theme's material it is built of. Materials named after it with `-trim` and `-floor` replace `trim` and `floor`. The built-in packs use `masonry`, so their themes set `masonry-trim` for the foot and arches and `masonry-floor` for the walk and the floors of the towers |
| `blocks` | stone bricks, or spruce logs | What it is built of when the theme has no such material |
| `trim`, `floor` | like `blocks` | Its foot and arches, and the walk on top. A palisade has a walk of spruce planks |
| `height`, `thickness` | `7`, `3` | Height of the walk, and thickness. A wall one block thick has no walk |
| `battlements` | `SQUARE` | `SQUARE`, `POINTED` (each piece ends in a point), `SPIKED` (each piece carries a spike of the theme's role `finial`) or `NONE` for a plain ledge |
| `overhang` | `true` | Whether the battlements stand out over the wall |
| `stairs` | `true` | Stairs up to the walk on the inside |
| `towers`, `gates` | see below | Its towers and gates |
| `moat` | none | A ditch with a bridge at every gate. Left out where the land is too steep |

| `towers` | Default | What it does |
|----------|---------|--------------|
| `shape` | `ROUND` | `ROUND`, `SQUARE` or `NONE` |
| `width` | `7` | Width in blocks, from 3 to 21. An even width is rounded up |
| `rise` | `5` | Height above the walk, from 0 to 24. From 4 up they have a room inside |
| `spacing` | `28` | About how many blocks apart they stand along a long wall |
| `roofs` | open tops | Roofs to choose from, with the shapes and settings of a [building's roofs](/iris/17c-procedural-buildings#roofs). They take the roles `roof`, `trim`, `finial` and `light` of the theme |
| `objects` | none | Your own towers instead. Their front looks inside |

With a range for `width` or `rise`, every tower draws its own size, and the two beside a gate take the largest. A roof with a `when` is only chosen where its condition holds.

This wall has towers of different heights under tall, bent hats, and iron spikes on its battlements if the theme sets `finial` to `minecraft:iron_bars`:

```json
{
  "wall": {
    "height": 8,
    "battlements": "SPIKED",
    "towers": {
      "width": [5, 9],
      "rise": [5, 14],
      "roofs": [
        {"shape": "WITCH_HAT", "pitch": 2.6, "overhang": 2, "bend": [0, 3], "finial": 2}
      ]
    }
  }
}
```

| `gates` | Default | What it does |
|---------|---------|--------------|
| `width` | `3` | Width of the way through |
| `flanked` | `true` | Two towers beside it. Without them it is an arch in the wall |
| `objects` | none | Your own gates instead, with the way through in the middle. Their front looks out |

| `moat` | Default | What it does |
|--------|---------|--------------|
| `width`, `depth` | `5`, `4` | Size in blocks |
| `wet` | `true` | Fills it. `false` leaves it dry |
| `fluid` | water | What stands in it, for example lava in the Nether |
| `bed` | gravel, coarse dirt and clay | The ground under the fluid |
| `bridge` | spruce planks | What the bridges are made of |

A recipe for a tower or a gate can declare a param named `rampart`. It is set to the height of the walk above the ground, so the walk meets the tower at a floor.

In ruins, the wall loses its top, breaks open and collapses along with the buildings, and trees and bushes take back the yard.

## Dungeons

![A crypt with its ceiling taken off, showing rooms with tombs, corridors and a pillared end room, and the same crypt from the side with stairs down from the surface](/iris-assets/procedural/crypt.png)

A dungeon is a set of rooms joined by corridors, dug into the rock. The way in leads to the first room, and the end room lies at the far end. Iris builds the rooms from the materials of the theme, so a dungeon needs no saved objects.

This crypt has tombs in its rooms, more chests toward the end and a skeleton spawner in the end room. The tomb, `procedural/sites/tomb.json`:

```json
{
  "variants": 1,
  "materials": [
    {"role": "stone", "block": "minecraft:polished_deepslate"},
    {"role": "lid", "block": "minecraft:smooth_stone"}
  ],
  "parts": [
    {"role": "stone", "box": {"width": 2, "height": 1, "depth": 3}},
    {"role": "lid", "offset": {"y": 1}, "box": {"width": 2, "height": 1, "depth": 3, "form": "SLAB"}}
  ]
}
```

The crypt, `structures/examples/crypt.json`:

```json
{
  "maxSizeChunks": 4,
  "layout": {
    "themes": [
      {
        "name": "crypt",
        "materials": [
          {"role": "wall", "block": "minecraft:stone_bricks"},
          {"role": "floor", "block": "minecraft:deepslate_tiles"},
          {"role": "trim", "block": "minecraft:polished_andesite"},
          {"role": "light", "block": "minecraft:soul_lantern"}
        ]
      }
    ],
    "decay": [0, 0.4],
    "dungeon": {
      "count": [6, 8],
      "spacing": [6, 10],
      "depth": 13,
      "chambers": [
        {"weight": 3},
        {"shape": "CROSS", "max": 1, "width": 11, "length": 11, "height": 6}
      ],
      "contents": [
        {"at": "WALL", "count": [1, 3], "objects": [{"place": ["procedural/sites/tomb"]}]},
        {"furniture": [
          {"at": "CORNER", "count": [[0, 0], [1, 2]], "blocks": [
            {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/simple_dungeon"]}}
          ]}
        ]},
        {"area": "END", "furniture": [
          {"at": "MIDDLE", "blocks": [
            {"fixture": {"block": "minecraft:spawner", "spawner": "minecraft:skeleton"}}
          ]}
        ]}
      ],
      "overgrowth": [
        {"block": "minecraft:cobweb", "at": "BELOW", "chance": 0.1}
      ]
    }
  }
}
```

Place it on the surface like the stone circle. It needs dry, fairly level ground for its entrance and rock with room for at least half of its rooms. Two blocks of rock stay between its rooms and the cave rooms and flooded caves the pack plans.

| Field | Default | What it does |
|-------|---------|--------------|
| `count` | `[9, 13]` | How many rooms, with the first and the end room |
| `levels` | `1` | How many levels, one below the other and joined by stairs, up to 6 |
| `depth` | `[14, 18]` | Blocks from the ground at the entrance down to the floor of the first level |
| `cover` | `4` | Blocks of rock left over every room and corridor |
| `spacing` | `[8, 14]` | Length of the corridors. They get longer where a room is in the way |
| `branches` | `0.4` | The share of the rooms on side branches instead of the way to the end room |
| `loops` | `0.25` | Extra corridors per room between rooms that are already connected. 0 leaves one way to every room |
| `entrance` | stairs | The way in |
| `corridors` | paved vaults | The kinds of corridors. Every corridor is one of them |
| `chambers` | plain rooms | The kinds of rooms Iris builds |
| `rooms` | none | Your own rooms among them. Their front is where they are entered |
| `end` | none | Your own end rooms to choose from |
| `endChamber` | a pillared hall | The end room Iris builds when `end` is empty. It has the fields of `chambers` and a platform at its far end |
| `contents` | none | What the rooms and corridors hold |
| `lights` | `0.5` | The share of the lamps that are lit |
| `overgrowth` | none | [Decorations](/iris/17-procedural-objects#decorations) such as cobwebs and vines. The more the dungeon is decayed, the more grow |

`decay` puts out lamps, crumbles walls and leaves dead ends, and corridors fall in. Every room can still be reached.

| `entrance` | Default | What it does |
|------------|---------|--------------|
| `way` | `STAIRS` | `STAIRS`, `SHAFT` (a ladder) or `NONE` |
| `top` | a low wall | Your own objects over the way in, such as a mausoleum or a mine head. The middle needs open floor: the shaft goes down there, and stairs go down from there to the back |
| `caveReach` | `24` | With `NONE`, how many blocks away a cave may be for the first room to open into it |

A dungeon with `NONE` can't be seen from the surface. Set the height of its first level on the placement, with `"anchor": "HEIGHT_BAND"`, `minHeight` and `maxHeight`. When no cave is near, it is sealed.

### Corridors

![A burrow, a canal and a bridge over a chasm, seen from inside](https://media.volmitsoftware.com/iris-assets/structures/corridors.webp)

| `corridors` | Default | What it does |
|-------------|---------|--------------|
| `weight` | `1` | How often this kind is chosen compared to the others |
| `style` | `VAULT` | How they are built, see below |
| `width`, `height` | `3`, `4` | Size in blocks, up to 7 and 9. With a range, every corridor draws its own |
| `supports` | `5` | Blocks between the ribs of a `VAULT` or the frames of a `TUNNEL`. 0 builds none |
| `doors` | `0` | The share of the openings to rooms that have a door |
| `rails` | `0` | The share of the level corridors that have rails. Corridors that wander have none |
| `wander` | `0` | How far they stray from the straight way, from 0 to 1. 1 is up to 5 blocks. `CANAL` and `CHASM` run straight |
| `fluid` | water in a `CANAL`, none in a `CHASM` | The block in the canal or at the bottom of the chasm, such as `minecraft:lava` |

| Style | Look |
|-------|------|
| `VAULT` | Paved and walled, with a vaulted ceiling and ribs |
| `TUNNEL` | Dug through the rock with timber frames, as in a mine |
| `BURROW` | A round, uneven hole lined with the walls and floor of the theme. Make it 3 or 4 blocks wide and high with a `wander` of 1, between rooms of the shape `CAVERN` |
| `CANAL` | A channel down the middle with a walk on both sides and small bridges. At least 3 blocks wide, and best from 5 to 7 |
| `CHASM` | A bridge with railings over a deep cleft, and a ladder back up from the bottom. Give the dungeon a `spacing` of `[14, 20]` and a `depth` of 26 or more. Where the cleft doesn't fit, the corridor is a plain vault |

### Rooms

![Six kinds of rooms cut open: an octagon, a ring, a cavern, an apse, a labyrinth and a rectangle with pillars and beams](https://media.volmitsoftware.com/iris-assets/structures/room-shapes.webp)

| `chambers` | Default | What it does |
|------------|---------|--------------|
| `shape` | `RECTANGLE` | The floor plan, see below |
| `weight`, `min`, `max` | `1`, `0`, no limit | How often it is chosen, and how many there are at least and at most |
| `zone` | `[0, 1]` | Where it may be, from the entrance (0) to the end room (1) |
| `width`, `length`, `height` | `[7, 11]`, `[7, 13]`, `[4, 6]` | Size in blocks, up to 48 wide and long and 24 high. `length` runs from the way in to the far wall |
| `ceiling` | what suits the room | `FLAT`, `VAULT`, `DOME`, `BEAMS` (timber across) or `ROCK` (uneven). `VAULT` and `DOME` want a height of 7 or more |
| `pillars` | what suits the room | Blocks between two pillars, up to 16. 0 builds none. When left out, a `HALL` gets two rows and a large room four pillars |
| `dais` | 1 in the end room, else 0 | Steps the far end is raised by, up to 3. A piece `at` `FAR_WALL` stands on it. No corridor leads out of a raised end |
| `basin` | none | Sinks the middle of the room for a pool or a pit, see [below](#pools-pits-galleries-and-secret-rooms) |
| `gallery` | `false` | A walk with a railing halfway up along the walls, with stairs or a ladder to it |
| `secret` | `0` | The chance that the room is walled up |
| `rough` | `false` | Hews it out of the rock, with uneven walls and timber under the ceiling |
| `furniture` | none | What stands in it, as in the [rooms of a building](/iris/17c-procedural-buildings#rooms-and-furniture) |

| Shape | Look |
|-------|------|
| `RECTANGLE`, `ROUND`, `OCTAGON` | A plain room, a round one, and one with its corners cut off |
| `CROSS` | Two halls that cross in the middle |
| `HALL` | A long hall with pillars down each side |
| `APSE` | A hall whose far end is a half circle. No corridor leads out of that end |
| `RING` | A walk around a massive core. Make it 13 blocks wide or more |
| `CAVERN` | A cave with uneven walls, ground and ceiling, lined with the blocks of the theme |
| `LABYRINTH` | A maze with one way through and many dead ends. It needs 15 blocks, and from 25 it gets a clearing in the middle. It has no `dais` |

Rooms of your own, in `rooms` and `end`, can have a pit. What the recipe clears below the floor stays open if the recipe also has a block at the bottom of it.

This burrow has round tunnels between caves with roots under the ceiling. Save it as `structures/examples/burrow.json`.

```json
{
  "maxSizeChunks": 4,
  "layout": {
    "themes": [
      {
        "name": "burrow",
        "materials": [
          {"role": "wall", "block": "minecraft:rooted_dirt"},
          {"role": "floor", "block": "minecraft:packed_mud"},
          {"role": "trim", "block": "minecraft:mud_bricks"},
          {"role": "light", "block": "minecraft:lantern"}
        ]
      }
    ],
    "dungeon": {
      "count": [9, 12],
      "levels": 2,
      "spacing": [5, 9],
      "depth": [13, 16],
      "loops": 0.4,
      "entrance": {"way": "SHAFT"},
      "corridors": [
        {"style": "BURROW", "width": [3, 4], "height": [3, 4], "wander": 1}
      ],
      "chambers": [
        {"shape": "CAVERN", "width": [9, 13], "length": [9, 13], "height": [4, 6], "weight": 3},
        {"shape": "CAVERN", "width": [21, 27], "length": [21, 27], "height": [8, 11], "max": 1}
      ],
      "endChamber": {"shape": "CAVERN", "width": 25, "length": 25, "height": 10},
      "contents": [
        {"furniture": [
          {"at": "CORNER", "chance": 0.4, "blocks": [
            {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/simple_dungeon"]}}
          ]}
        ]}
      ],
      "overgrowth": [
        {"block": "minecraft:hanging_roots", "at": "BELOW", "chance": 0.3, "pattern": "PATCHES"}
      ]
    }
  }
}
```

For a flooded dungeon with canals, and a bridge over a cleft here and there, use these settings in the `dungeon` instead, and raise `maxSizeChunks` to 9:

```json
{
  "count": [7, 8],
  "levels": 1,
  "spacing": [14, 20],
  "depth": [26, 30],
  "corridors": [
    {"style": "CANAL", "width": [5, 7], "height": 5, "weight": 3},
    {"style": "CHASM", "width": 3, "height": 5}
  ],
  "endChamber": {"shape": "APSE", "width": 15, "length": 23, "height": 10, "ceiling": "VAULT", "pillars": 4, "dais": 2}
}
```

### Pools, pits, galleries and secret rooms

![A hall with a gallery and bookshelves on both floors, from above and from the walk, and a flooded hall with pillars and islands](https://media.volmitsoftware.com/iris-assets/structures/gallery-basin.webp)

| `basin` | Default | What it does |
|---------|---------|--------------|
| `depth` | `3` | How deep it is, from 1 to 16 blocks |
| `edge` | `2` | Blocks of floor between it and the walls, from 1 to 4. In a `RING` the basin takes the place of the core instead |
| `fluid` | dry | The block that fills it up to the floor, such as `minecraft:water` or `minecraft:lava` |
| `bridge` | `true` | Leads a bridge over it from every door |
| `islands` | `0` | How much of it is islands level with the floor, from 0 to 1. 1 is about half of it |

A dry basin up to 3 blocks deep has steps all around, like an arena, and needs no bridge. From 4 blocks on it is a pit with a railing, a way down and lamps at the bottom. Furniture `at` `MIDDLE`, `ROWS` or `FLOOR` and objects `at` `MIDDLE` then stand on the bottom. Pillars stand in a pool. In a `CAVERN` a pool is a lake with an uneven shore, which looks best with `bridge` set to `false`. A `LABYRINTH` has no basin.

A `gallery` needs a height of 8 and a room 9 blocks wide. Furniture `at` `WALL` or `HIGH_ON_WALL` stands on the walk too, so a library has shelves on both floors. `CAVERN` and `LABYRINTH` have no gallery.

A `secret` room has a patch of the theme's `rubble` at the end of its corridor, two blocks high, and nothing else shows where to dig. Only a room at the end of a side way can be secret, so keep `branches` at 0.3 or more, and give the room a `min` of 1.

These `chambers` are a flooded hall, a library with a gallery, and one hidden room for the best loot:

```json
{
  "branches": 0.4,
  "chambers": [
    {
      "shape": "HALL", "width": 17, "length": 27, "height": 9, "ceiling": "VAULT", "pillars": 4,
      "basin": {"depth": 3, "edge": 1, "fluid": "minecraft:water", "islands": 0.3}
    },
    {
      "shape": "RECTANGLE", "width": 15, "length": 17, "height": 10, "gallery": true,
      "furniture": [
        {"at": "WALL", "row": [2, 4], "count": 16, "blocks": [
          {"fixture": {"block": "minecraft:bookshelf"}},
          {"up": 1, "fixture": {"block": "minecraft:bookshelf"}}
        ]}
      ]
    },
    {
      "shape": "OCTAGON", "width": 9, "length": 9, "height": 5, "secret": 1, "min": 1, "max": 1,
      "furniture": [
        {"at": "MIDDLE", "blocks": [
          {"fixture": {"block": "minecraft:chest", "loot": ["minecraft:chests/stronghold_library"]}}
        ]}
      ]
    }
  ]
}
```

### Contents and materials

| `contents` | Default | What it does |
|------------|---------|--------------|
| `area` | `ROOMS` | `ROOMS` (all but the end room), `END` or `CORRIDORS` |
| `zone` | `[0, 1]` | Where it may be, from the entrance (0) to the end room (1) |
| `furniture` | none | Pieces of single blocks, as in the [rooms of a building](/iris/17c-procedural-buildings#rooms-and-furniture) |
| `objects` | none | Objects, only for rooms. Their front looks into the room |
| `at` | `WALL` | Where the objects stand: `WALL`, `CORNER`, `FAR_WALL` or `MIDDLE` |
| `count` | `1` | Objects per room. 0.2 puts one in every fifth room |

The `count` of objects and of furniture can be a curve from the entrance to the end room. The chests of the crypt use `[[0, 0], [1, 2]]`: none near the entrance, two near the end.

The theme can set these roles:

| Role | Used for | Without it |
|------|----------|------------|
| `wall` | Walls | stone bricks |
| `floor`, `ceiling`, `steps` | Floors, ceilings and stairs | `wall` |
| `trim` | Ledges, ribs and door frames | `wall`, or polished andesite if both are missing |
| `pillar` | Pillars | `trim` |
| `door` | Doors | spruce |
| `light` | Lamps | lanterns |
| `rubble` | Fallen stones, and the wall before a `secret` room | cobblestone |
| `frame`, `path` | Timber and floor of a `TUNNEL` and of rough rooms | oak logs, gravel |
| `maze` | Walls of a `LABYRINTH` | `wall` |
| `rock` | Walls and bottom of a chasm | the rock around it |
| `boards`, `fence` | Bridges and galleries, and their railings | `door`, `frame` |

## Share settings

Entries, roads, fields, fences, walls and the parts of a dungeon can live in [snippets](/iris/24-pack-mods-snippets) under `snippet/layout-piece`, `snippet/town-road`, `snippet/town-field`, `snippet/layout-fence`, `snippet/layout-wall`, `snippet/dungeon-entrance`, `snippet/dungeon-corridor`, `snippet/dungeon-room` and `snippet/dungeon-content`. A village and a fort can then share one list of houses.

Related: [17c - Procedural Buildings](/iris/17c-procedural-buildings), [18 - Structures Overview](/iris/18-structures-overview), [21 - Jigsaw Structures](/iris/21-jigsaw-structures), [21b - Jigsaw Resources](/iris/21b-jigsaw-resources), [23 - Loot](/iris/23-loot), [46 - Built-In Pack Structures](/iris/46-overworld-structures).
