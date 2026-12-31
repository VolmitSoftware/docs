---
title: "Generated Structures"
description: "Write villages, walled towns, forts, crypts and stone circles as rules, or join rooms you built by hand door to door"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-12-23T06:00:00.000Z
---
A structure with a `layout` is planned by Iris. You say which buildings or objects it has, how many, and how they are arranged. Iris picks the ground, lays the roads and walls, levels the plots and places everything, a little differently each time.

There are five kinds of layout:

| Layout | What it makes |
|--------|---------------|
| [`site`](#sites) | Objects in a ring, a grid, along an avenue or scattered: stone circles, graveyards, temple courts, camps |
| [`town`](#towns) | Buildings along roads around a square, with fields and gardens |
| [`compound`](#compounds) | Buildings inside a wall with towers and a gate: castles, forts, monasteries |
| [`dungeon`](#dungeons) | Rooms and corridors under the ground: crypts, dungeons, mines |
| [`assembly`](#assemblies) | Your own halls, stairs and rooms joined door to door, on the surface, under the ground or both |

Every structure file sets `layout` with one of these in it.

The guides build a [village](/iris/procedural/05-villages), a [castle and a camp](/iris/procedural/06-castles-and-sites), a [dungeon](/iris/procedural/07-dungeons) and a dungeon from [your own rooms](/iris/procedural/08-own-rooms) step by step. Iris Studio has a form for every setting on this page and a template for each kind. [Generated structures in Studio](/iris/studio/63b-generated-structures) shows the steps.

## Make a stone circle

A layout places objects. These can be saved models or [procedural objects](/iris/17-procedural-objects). Start with a standing stone, `procedural/sites/standing-stone.json`:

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

Layouts use the same placements as other Iris structures, described under [Natural placement](/iris/18-structures-overview#natural-placement). A few things are different:

- The layout must fit within `maxSizeChunks` of its start in every direction, 8 chunks unless you set it. Give a large town room, and keep the number small for small sites.
- `spacing` counts chunks from start to start. Leave it well above twice the `maxSizeChunks`.
- A layout looks for level, dry ground near its start and moves there. If it finds none, Iris tries [other spots of the cell](/iris/18-structures-overview#when-the-land-has-no-place), so mountains don't need a smaller `spacing`.
- Set `allowWater` to `true` to let a layout reach into water, and `underwater` to `true` to let it start there.
- The biome's plants grow in the yards and up to 10 blocks around a layout, except those that hurt: fire, cacti, sweet berries, wither roses, magma blocks and campfires.
- When two layouts want the same ground, the one with the larger `maxSizeChunks` stands and the other moves to another spot of its cell. A `dungeon` only takes its rooms, its passages and the ground around its way in, so there can be a farm above a mine. Native structures keep their ground, except those that lie at least 8 blocks below it. The land a native structure levels around itself stops at the layout.
- To keep towns, castles and other large structures from standing side by side, give them all an `apart`. The smaller number of the two counts, and the one with the larger `maxSizeChunks` stands. This also works across placements with different spacing.
- Give a placement several structures that look different. Iris keeps [those that look alike](/iris/18-structures-overview#structures-that-look-alike) away from each other.

Trees and scattered objects in the way of a layout are removed whole, even where their crowns reach past it. `/iris structure place` does the same with the trees, boulders and giant mushrooms Iris generated, and takes cacti and bamboo out whole. A tree you planted only loses the blocks the layout needs.

## Settings for every layout

### Share a map across a settlement

Give a procedural house a `wealth` param and use it to drive its furniture or a [calculation](/iris/17-procedural-objects#params-choices-and-themes). Put this entry in `layout.environment` on each structure that follows the same map.

```json
[{"name":"wealth","noise":{"style":"SIMPLEX","zoom":6},"seed":81,"low":0,"high":3}]
```

Iris samples the noise once at the site center in world X and Z. It maps zero to `low` and one to `high`. Use `noise.expression` for a design from the pack. The same seed and style sample the same map in every site. An entry without noise sets a constant `low`. Procedural objects without that param ignore it. Reserve `width`, `depth` and `room` for the host.

For a district, put `"zone":[0,0.3],"district":[{"name":"wealth","low":3}]` on a town building entry alongside `place`. Sites then use the shared map and these central buildings take the override. Another entry can put the same procedural object in an outer zone with a different value. Fitted town furniture and compound pieces can take overrides too.

These go in `layout`, next to `site`, `town`, `compound`, `dungeon` or `assembly`.

| Field | Default | What it does |
|-------|---------|--------------|
| `themes` | each object's own | [Themes](/iris/17c-procedural-buildings#themes), one of which is drawn for the whole structure and given to every procedural object in it |
| `decay` | each object's own | How ruined it is, from 0 to 1. A wide range such as `[0.1, 0.8]` makes every site a different age. Keep it near 0 where people live. Roads, fences, walls and corridors fall apart along with the buildings |
| `apart` | `0` | How many blocks the middle of this structure keeps from the middle of any other one that sets `apart`, up to 512 |

`loot` and `edit` on the structure apply to all its objects, as described under [Iris structures](/iris/18-structures-overview#iris-structures).

Lists such as `buildings`, `objects` and `center` hold entries of this form:

| Field | Default | What it does |
|-------|---------|--------------|
| `place` | required | The procedural and saved objects to choose from. Their front faces south |
| `weight` | `1` | How often this entry is chosen compared to the others |
| `min`, `max` | `0`, no limit | How many the structure has at least and at most. Iris finds a place for the `min` before anything else. A compound and an assembly aren't placed without it. A town, a site and a dungeon do without a piece that fits nowhere. Towns and sites try the smaller objects of the entry before they leave it out |
| `zone` | `[0, 1]` | Where it may stand, from the middle (0) to the edge (1). `[0, 0.3]` keeps shops near the square. In a dungeon it runs from the entrance (0) to the end room (1), in an assembly from the start (0) to the last piece (1) |
| `sink` | `0` | How many of its lowest layers go into the ground, up to 16. Saved houses with their floor in the lowest layer need 1 |
| `followGround` | `false` | For the pieces of an assembly and the `buildings` of a town. `true` moves each column of the piece up or down with the ground, like a road over a hill. Use it for pens, sheds and fences, not for houses. The `sink` layers go into the ground in every column, and over water the piece lies on the surface |

A procedural object with the params `width` and `depth` is built to the size of its plot, see [Fit a plot](/iris/17c-procedural-buildings#fit-a-plot). A path to a procedural object leads to its door, and a path to a saved object to the middle of its front or to the door you [list](#object-doors) there.

Surfaces such as `path`, `floor` and `blocks` are [palettes](/iris/16-surfaces-decorators-deposits#material-palette).

## Sites

![Four sites of standing stones around a shrine: two rings, a fenced grid, two rows along an avenue, and scattered stones with paths](/iris-assets/procedural/site-patterns.png)

| Field | Default | What it does |
|-------|---------|--------------|
| `pattern` | `RING` | `RING`, `GRID`, `AXIS` (two rows along an avenue that leads to the center object) or `SCATTER` |
| `objects` | none | What is arranged. Leave it out to stand the center on its own |
| `center` | none | What it is arranged around. In a `GRID` or an `AXIS` it stands where the path ends |
| `count` | `8` | How many objects. With several rings, how many the innermost one has. The site has more if the `min` of its `objects` add up to more |
| `rings` | `1` | Rings of a `RING` |
| `radius` | as needed | Radius of the innermost ring, or how far `SCATTER` spreads. `SCATTER` spreads farther when its largest object finds no room otherwise. Objects that find no room among the others are left out |
| `spacing` | `3` | Free blocks between objects |
| `facing` | `CENTER` | Where the objects look: `CENTER`, `OUTWARD`, `AXIS` (all toward the entrance) or `RANDOM` |
| `stray` | `0` | Blocks an object may stand off its spot |
| `gaps` | `0` | The share of the spots that stay empty |
| `ground` | `FOLLOW` | `FOLLOW` leaves the land as it is around the objects, `SMOOTH` evens out bumps, `LEVEL` flattens the whole site, `KEEP` [leaves the land as it is](#land-that-stays-as-it-is) |
| `maxCut` | `5` | How many blocks a `LEVEL` site may dig into the land or stand over it, up to 32. Where it takes more, the site moves aside |
| `terraces` | `1` | How many terraces a `LEVEL` site with the `AXIS` pattern may step down through toward its entrance, up to 6 |
| `maxSlope` | `0.5` | The steepest land it accepts, in blocks up per block along. With `KEEP`, only the columns the object stands in count |
| `shore` | `13` | How many dry blocks a site without `objects` keeps between its object and the water, from -32 to 32. Below 0 the sides of the object may reach that far into the water, as those of a stranded ship. With `allowWater` it does nothing |
| `clearance` | `6` | Trees whose branches are lower than this above the site are removed. With `0` or `KEEP`, only trees that an object touches are |
| `floor` | none | Paves the whole site |
| `path`, `pathWidth` | none, `3` | Paths from the entrance to the middle, down a `GRID`, along an `AXIS` or to every `SCATTER` object |
| `steps` | the path | What the paths are made of where they climb. Stairs are turned uphill |
| `retaining` | bare ground | What holds a step of two blocks or more where there is no room for a slope, like between two terraces. Everywhere else the ground slopes into the land |
| `fence` | none | Surrounds the site |

A `fence` has these settings. It also fits the fields of a town.

| Field | Default | What it does |
|-------|---------|--------------|
| `blocks` | `minecraft:cobblestone_wall` | Fences, walls, bars or full blocks |
| `height` | `1` | Height in blocks |
| `posts`, `postSpacing` | none, `6` | Taller posts, and the blocks between them |
| `gate` | `3` | Width of the opening. 0 closes it |

With `FOLLOW` and `SMOOTH`, the ground is level only where an object stands and before its entrance. The blocks around it slope with the land. The level ground follows the outline of the object, so a tent or a fallen trunk doesn't stand on a square. Under a part that is higher up, such as a branch or an awning, the land stays as it is.

In every kind of layout, the edge of ground that was raised or cut runs out as a slope of one block down for every one to three blocks out, in the blocks of the biome and with an uneven edge. The slope is steeper only where the hillside itself is. A gap of up to three blocks between two level places is filled.

The center object looks toward the entrance. On a slope, the entrance is on the low side.

### Land that stays as it is

`"ground": "KEEP"` is for one huge thing that sticks in the land, such as a stone hand or a colossus 100 blocks high:

```json
{
  "maxSizeChunks": 8,
  "layout": {
    "site": {
      "ground": "KEEP",
      "maxSlope": 0.8,
      "center": [{"place": ["procedural/ridge/great-hand"]}]
    }
  }
}
```

Iris levels and fills nothing. The object goes into the ground and into water, what is empty in it stays land, and the plants of the biome grow right up to it. Two things dig the land out, so that rooms and shafts stay open where rock would reach into them: cave air (`minecraft:cave_air`) saved in an object, and what a [procedural object](/iris/17-procedural-objects) clears, such as the inside of a box or a building and the blocks of a drawing with [`clear`](/iris/17c-procedural-buildings).

Only the columns in which the object stands in the ground count, with two blocks around. The object gets the middle one of their heights, under water that of the bed. The biome at their edges has to fit, `maxSlope` applies to them, no more than a tenth of them may be water, and no cave may lie right under them. The rest of the object may reach over a cliff, a river or another biome.

Let the foot go deep into the ground, with parts of the object below its origin or with `sink`: 15 to 25 blocks for a foot 50 blocks wide. Where more than a fifth of the foot would end above the ground, the site moves aside. That also keeps a thing with two feet from standing on one.

Pack validation refuses a `path`, `steps`, `floor`, `retaining` or `fence` and saved objects with [doors](#object-doors) in a site with `KEEP`. Only a site can have it, not a compound.

For the bottom of the sea, the placement needs `"underwater": true`. A structure like this is better than a large object in `proceduralObjects`, which makes Iris plan every chunk of the dimension that much further ahead.

## Towns

![A hamlet of oak houses and a stone tower along winding roads, with a well in the middle and wheat fields outside](/iris-assets/procedural/town.png)

This hamlet uses the cottage, the watchtower and the oak and spruce themes from [17c - Procedural Buildings](/iris/17c-procedural-buildings), and the signpost and the waystone from [17 - Procedural Objects](/iris/17-procedural-objects). It also needs a well, `procedural/sites/well.json`:

```json
{
  "variants": 1,
  "materials": [
    {"role": "stone", "block": "minecraft:cobblestone"},
    {"role": "water", "block": "minecraft:water"},
    {"role": "post", "block": "minecraft:oak_planks"},
    {"role": "roof", "block": "minecraft:spruce_planks"}
  ],
  "parts": [
    {"role": "stone", "box": {"width": 4, "height": 2, "depth": 4, "walls": 1, "floor": false}},
    {"role": "water", "box": {"width": 2, "height": 1, "depth": 2}},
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

The water has a role that no theme uses, so it stays water in every hamlet.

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

Main roads leave the square and fade out beyond the last house. Lanes branch off where more buildings fit. Roads go around hills, climb with steps and cross water on bridges. A house gets level ground only under its own walls and before its door. The same goes for the furniture of a town, and for the towers and gates of its wall. Gardens, fields and pens follow the land. Where no slope leads from a house to the land within 7 blocks of it, the house is left out or built somewhere else. No road, building, garden or field lies in a gorge or a deep hollow, and a wall goes around them too. A town needs a square on level ground and room for at least half of its buildings.

| Field | Default | What it does |
|-------|---------|--------------|
| `buildings` | required | The buildings. Each looks at a road |
| `count` | `[12, 18]` | How many. About 5 make a hamlet and 35 a town. The town has more if the `min` of its `buildings` add up to more |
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
| `retaining` | bare ground | What holds a step of two blocks or more where there is no room for a slope, like beside a road. Everywhere else the ground slopes into the land |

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

The wall ends at rivers and cliffs, so that on foot the gates are the only way in. Where the land has no room for such a wall, the town isn't placed. A worn wall without that room keeps its open ends, and so does a ruin. See [Walls](#walls) for all settings.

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
| `path`, `pathWidth` | none, `3` | Paths through the gate and to every door |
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
| `objects` | none | Your own towers instead. Their front looks inside. A tower need not fill its plot: the wall runs on until it meets the blocks of the tower |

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
| `objects` | none | Your own gates instead, with the way through in the middle. Their front looks out. The wall runs on until it meets the blocks of the gate |

| `moat` | Default | What it does |
|--------|---------|--------------|
| `width`, `depth` | `5`, `4` | Size in blocks |
| `wet` | `true` | Fills it. `false` leaves it dry |
| `fluid` | water | What stands in it, for example lava in the Nether |
| `bed` | gravel, coarse dirt and clay | The ground under the fluid |
| `bridge` | spruce planks | What the bridges are made of |

A procedural object for a tower or a gate can declare a param named `rampart`. It is set to the height of the walk above the ground, so the walk meets the tower at a floor.

Iris walls up a door on the ground where the wall covers it or where it leads out in front of the wall. Doors on the walk stay open. Roads and paths go on through the gate.

In ruins, the wall loses its top, breaks open and collapses along with the buildings, and trees and bushes take back the yard.

## Dungeons

### Require rooms and connections

For a crypt with two branches, save this as `structures/guarded.json`. Follow the guard room to the cells, or take the library passage to the vault.

```json
{
  "maxSizeChunks": 6,
  "layout": {
    "dungeon": {
      "count": 5, "loops": 0, "depth": 16,
      "route": [
        {"id":"stairs"},
        {"id":"guard","chamber":{"shape":"CROSS","width":13,"length":13}},
        {"id":"library"},
        {"id":"cells","from":"guard"},
        {"id":"vault","from":"library","chamber":{"shape":"HALL"}}
      ]
    }
  }
}
```

The first room is the entrance and the last is the end. Each `id` must be unique. An omitted `from` connects to the previous room. A named connection must point back to an earlier room. `level` starts at zero at the entrance and must fit the number of `levels`. Use `chamber` for the room shape and furniture. Set two to 64 rooms. Iris retries a layout that misses a required connection and leaves out the dungeon if no attempt fits. A larger `count` allows extra side rooms. `loops` allows shortcuts. An empty route uses the random main path.

For a hidden side chamber, connect it to an earlier room and set its `chamber.secret` to `1`. Give the last room a different parent so that the hidden chamber is a dead end. Iris checks all the connections before sealing a door. A room that leads to another required room stays open, as do the entrance and the last room. See [secret rooms](#pools-pits-galleries-and-secret-rooms) for what the player sees.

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
| `branchesDown` | `0` | The share of the side branches that lead down to the level below. On the lowest level they stay |
| `loops` | `0.25` | Extra corridors per room between rooms that are already connected. 0 leaves one way to every room |
| `entrance` | stairs | The way in |
| `corridors` | paved vaults | The kinds of corridors. Every corridor is one of them |
| `passages` | none | Your own corridors and stairs, see [below](#your-own-rooms-and-passages) |
| `chambers` | plain rooms | The kinds of rooms Iris builds |
| `rooms` | none | Your own rooms among them, see [below](#your-own-rooms-and-passages) |
| `end` | none | Your own end rooms to choose from |
| `caps` | none | Your own objects with a door that close doors nothing goes on from |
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
| `weight`, `min`, `max` | `1`, `0`, no limit | How often it is chosen, and how many there are at least, if they fit, and at most |
| `zone` | `[0, 1]` | Where it may be, from the entrance (0) to the end room (1) |
| `width`, `length`, `height` | `[7, 11]`, `[7, 13]`, `[4, 6]` | Size in blocks, up to 48 wide and long and 24 high. `length` runs from the way in to the far wall |
| `ceiling` | what suits the room | `FLAT`, `VAULT`, `DOME`, `BEAMS` (timber across) or `ROCK` (uneven). `VAULT` and `DOME` want a height of 7 or more |
| `pillars` | what suits the room | Blocks between two pillars, up to 16. 0 builds none. When left out, a `HALL` gets two rows and a large room four pillars |
| `dais` | 1 in the end room, else 0 | Steps the far end is raised by, up to 3. A piece `at` `FAR_WALL` stands on it and is left out when it is deeper than the raised part, so set 0 for a large one. No corridor leads out of a raised end |
| `basin` | none | Sinks the middle of the room for a pool or a pit, see [below](#pools-pits-galleries-and-secret-rooms) |
| `gallery` | `false` | A walk with a railing halfway up along the walls, with stairs or a ladder to it |
| `secret` | `0` | The chance that the room is walled up |
| `rough` | `false` | Hews it out of the rock, with uneven walls and timber under the ceiling. The rock holds torches and lamps like a wall |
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
| `edge` | `2` | Blocks of floor between it and the walls, from 1 to 4. Lava and deep dry pits take one more for the railing, and a room too small for that gets no basin. In a `RING` the basin takes the place of the core instead |
| `fluid` | dry | The block that fills it up to the floor, such as `minecraft:water` or `minecraft:lava` |
| `bridge` | `true` | Leads a bridge over it from every door |
| `islands` | `0` | How much of it is islands level with the floor, from 0 to 1. 1 is about half of it |

A dry basin up to 3 blocks deep has steps all around, like an arena, and needs no bridge. From 4 blocks on it is a pit with a railing, a way down and lamps at the bottom. Furniture `at` `MIDDLE`, `ROWS` or `FLOOR` and objects `at` `MIDDLE` then stand on the bottom. Pillars stand in a pool. In a `CAVERN` a pool is a lake with an uneven shore, which looks best with `bridge` set to `false`. A `LABYRINTH` has no basin.

A `gallery` needs a height of 8 and a room 9 blocks wide. Furniture `at` `WALL` or `HIGH_ON_WALL` stands on the walk too, so a library has shelves on both floors. `CAVERN` and `LABYRINTH` have no gallery.

A `secret` room has a patch of the theme's `rubble` at the end of its corridor, two blocks high, and nothing else shows where to dig. Only a room at the end of a side way can be secret. For a random route, keep `branches` at 0.3 or more and give the room a `min` of 1.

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

### Your own rooms and passages

![A dungeon on two levels with bends, stairs and an eight-sided end room, from above and from the side](/iris-assets/procedural/dungeon-passages.png)

`rooms` and `end` take procedural objects and saved objects. Their front is the way in, and a corridor breaks through the middle of a wall. They can have a pit: what the object clears below the floor stays open if the object also has a block at the bottom of it.

A saved room with [object doors](#object-doors) is entered through any of its doors, even several in one wall or on an upper floor. The rest of its walls stays closed, and its `sink` isn't used.

`passages` are saved corridors, bends and stairs. Each needs two or more doors. Iris joins up to 12 of them in a row to get from one room to the next. The rooms it builds, and rooms without a door list, take any passage in the middle of a wall. With stairs among the passages, which are pieces whose doors lie at different heights, the levels lie as far apart as the stairs lead down.

Iris still digs a corridor for the way in, for `loops` and wherever no passages fit. With passages, `spacing` is the shortest way between two rooms.

`caps` close the doors of rooms and passages nothing goes on from. Without a cap that fits, Iris fills such a door with blocks of the object. If the `entrance` has the `way` `NONE` and a `caveReach`, the free doors of the first room are kept for a cave.

This dungeon uses the pieces of the [sunken vaults](#sunken-vaults) between rooms Iris builds. Save it as `structures/halls.json`.

```json
{
  "maxSizeChunks": 7,
  "layout": {
    "dungeon": {
      "count": [10, 12],
      "levels": 2,
      "branches": 0.5,
      "branchesDown": 0.5,
      "loops": 0,
      "chambers": [
        {"shape": "HALL"},
        {"shape": "OCTAGON"}
      ],
      "passages": [
        {"place": ["keep/passage"], "weight": 3},
        {"place": ["keep/bend"], "weight": 2},
        {"place": ["keep/stairs"]}
      ],
      "end": [
        {"place": ["keep/vault"]}
      ],
      "caps": [
        {"place": ["keep/wall"]}
      ]
    }
  }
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

## Object doors

A saved object can list its doorways. Dungeons and assemblies join objects at these doors, and the path to a building leads to the one in its front. The same file can put [markers](/iris/23c-markers#markers-in-a-saved-object) on blocks of the object.

The list has the key of the object: `doors/keep/hall.json` belongs to `objects/keep/hall.iob`. That hall is 13 blocks wide, 10 high and 13 deep, with a doorway in the front and one in the back:

```json
{
  "doors": [
    {"side": "SOUTH", "position": {"x": 5, "y": 1, "z": 12}, "width": 3, "height": 3},
    {"side": "NORTH", "position": {"x": 5, "y": 1, "z": 0}, "width": 3, "height": 3}
  ]
}
```

| Field | Default | What it does |
|-------|---------|--------------|
| `side` | required | The side it leads out of. `SOUTH` is the front and `NORTH` the back. Seen from the front, `EAST` is on the right and `WEST` on the left. `UP` leads through the roof and `DOWN` through the floor |
| `position` | required | The lowest block of the doorway at its western end, or at its northern end on the `EAST` and `WEST` sides. For `UP` and `DOWN`, the north-western corner of the opening |
| `width`, `height` | `1`, `2` | Size of the opening in blocks, from 1 to 32. For `UP` and `DOWN`, `width` runs from west to east and `height` from north to south |
| `kind` | `door` | A name you choose. Other doors lead to it by this name |
| `leadsTo` | its own kind | The kinds of door a new piece may be joined by here. `["none"]` lets nothing go on from this door |
| `turns` | `true` | For `UP` and `DOWN`. `false` keeps the front of the next piece on the same side as the front of this one |
| `cuts` | `true` | `false` leaves the blocks of the doorway as saved. Iris then neither opens nor fills it |

`none` cannot be the `kind` of a door, and it stands alone in `leadsTo`.

Positions count from the lowest north-western corner of the object, which is 0, 0, 0. x runs east, y up and z south. For a build that stands in the world, subtract the lowest x, y and z of your selection from the coordinates of the block. Build with the front to the south, and Iris turns the object as needed.

Correct the positions when you save the object at another size or run `/iris object shrink` on it, because the corner moves.

### How doors join

- A new piece joins a door when one of its own doors has the same size and a `kind` that the door leads to. Without `leadsTo`, a door leads to its own kind. With a kind such as `sewer`, the doors of a sewer stay apart from those of the halls.
- Only the door of the piece that already stands is asked for its `leadsTo`, `turns` and `cuts`. So a street can lead to houses while no house leads back to a street:

  ```json
  {"side": "EAST", "position": {"x": 8, "y": 1, "z": 3}, "width": 3, "height": 3, "kind": "street", "leadsTo": ["street", "house"]}
  ```

- Iris turns the second object in quarter turns until the two doors face each other. It then sets the objects wall to wall with the doorways in line and at the same height. A piece with doors at different heights leads up or down.
- An `UP` door only joins a `DOWN` door, and the second object stands on the first or hangs below it. It may be turned any way in which its opening fits, unless `turns` is off.
- Matching doors that end up against each other join as well, so ways can close into a ring.
- You can save a doorway open or walled up. Where two objects join, Iris takes the full blocks out of the opening. Doors, gates and bars stay.
- A door nothing goes on from is closed. One of the `caps` goes there if it fits. Otherwise Iris fills the opening with the full block found most often around it.
- With `cuts` off, both blocks and gaps stay as you saved them, whether something goes on there or not. Use it for a street that ends in the open, or for a floor that carries a house.
- In a dungeon or an assembly, a side without a listed door stays closed.

Dungeons join their rooms and passages through walls. Their `UP` and `DOWN` doors stay as saved.

In towns, compounds and sites, the path to a saved building leads to the `SOUTH` door nearest the ground. If the front has several at that height, it takes the one nearest the middle.

## Assemblies

An assembly starts with one saved object and joins others to its doors, then to theirs. Build a few halls, corners, stairs and rooms by hand and [list their doors](#object-doors), and Iris puts every site together differently. Only saved objects can have doors, so an assembly takes no procedural objects.

The three examples below are templates in [Iris Studio](/iris/studio/63b-generated-structures), with all their objects and doors.

| Field | Default | What it does |
|-------|---------|--------------|
| `start` | required | The first piece is one of these. With nothing in `pieces`, it needs no doors |
| `pieces` | none | The pieces that go on from the doors |
| `caps` | none | Pieces with a door, such as a bricked-up arch, that close the doors nothing goes on from. `weight`, `max` and `zone` apply to them, `min` doesn't |
| `count` | `[6, 10]` | How many pieces, up to 256, with the start and without the caps |
| `buried` | `false` | Puts the pieces under the ground. Those with a `sink` still stand on the surface |
| `openCorners` | `0` | How many of the four lowest corners of a buried start lie in a cave, from 0 to 4. See [Rooms at a cave](#rooms-at-a-cave) |
| `depth` | `[14, 18]` | Blocks from the ground down to the floor of a buried start, from 4 to 64. It lies deeper where `cover` asks for more |
| `cover` | `3` | Blocks of ground left over every buried piece, from 1 to 32 |
| `levelLand` | `true` | Levels the land for the pieces on the surface. With `false` no ground is moved, and every piece takes its height from the one it goes on from |
| `dig` | `false` | `true` digs out everything a piece leaves free in its box. `false` digs what its walls enclose, what its used doors lead into and the air saved in the object. Of a cap, only the doorway is opened |

The entries have the [fields of every layout](#settings-for-every-layout), and two of them work differently here:

- `min` is binding. A site without room for the `min` of every entry isn't placed. In a dungeon, `min` only makes Iris try an entry first.
- `zone` follows the order in which the pieces are joined. `[0.7, 1]` makes a piece one of the last.

The blocks of the objects stay as saved, so themes and `decay` don't change them. Of the theme, an assembly only uses the role `wall`, stone bricks when it is missing, to close off caves and to fill doors if the object has no full block for them. The `loot` and `edit` of the structure apply.

All pieces must lie within `maxSizeChunks` of the start. `/iris structure info` puts one together on level ground and reports its parts and size.

### Sunken vaults

![The vaults from above without ceilings: halls, bends and a cell around three crossings, and the treasure room at the foot of the stairs one level below](/iris-assets/procedural/assembly-buried.png)

These vaults lie completely under the ground. All doorways are 3 blocks wide and 3 high and have no `kind` of their own. The first number of each door is x, then y and z.

| Object | Size (x, y, z) | Doors |
|--------|----------------|-------|
| `keep/cross`, a crossing | 13, 11, 13 | `SOUTH` 5, 1, 12; `NORTH` 5, 1, 0; `EAST` 12, 1, 5; `WEST` 0, 1, 5 |
| `keep/hall` | 13, 10, 13 | `SOUTH` 5, 1, 12; `NORTH` 5, 1, 0 |
| `keep/bend` | 11, 8, 11 | `SOUTH` 3, 1, 10; `EAST` 10, 1, 3 |
| `keep/stairs`, 7 blocks down | 7, 12, 15 | `SOUTH` 2, 8, 14; `NORTH` 2, 1, 0 |
| `keep/passage` | 7, 5, 9 | `SOUTH` 2, 1, 8; `NORTH` 2, 1, 0 |
| `keep/cell` | 9, 7, 9 | `EAST` 8, 1, 3 |
| `keep/vault`, the treasure room | 15, 11, 15 | `SOUTH` 6, 1, 14 |
| `keep/wall`, the cap | 5, 5, 3 | `SOUTH` 1, 1, 2 |

The file of the crossing, `doors/keep/cross.json`:

```json
{
  "doors": [
    {"side": "SOUTH", "position": {"x": 5, "y": 1, "z": 12}, "width": 3, "height": 3},
    {"side": "NORTH", "position": {"x": 5, "y": 1, "z": 0}, "width": 3, "height": 3},
    {"side": "EAST", "position": {"x": 12, "y": 1, "z": 5}, "width": 3, "height": 3},
    {"side": "WEST", "position": {"x": 0, "y": 1, "z": 5}, "width": 3, "height": 3}
  ]
}
```

The structure, `structures/vaults.json`:

```json
{
  "maxSizeChunks": 5,
  "layout": {
    "assembly": {
      "count": [9, 13],
      "buried": true,
      "depth": [14, 20],
      "start": [
        {"place": ["keep/cross"]}
      ],
      "pieces": [
        {"place": ["keep/hall", "keep/bend"], "weight": 3},
        {"place": ["keep/cross"], "weight": 2},
        {"place": ["keep/stairs"], "max": 2},
        {"place": ["keep/cell"], "max": 3},
        {"place": ["keep/vault"], "min": 1, "max": 1, "zone": [0.7, 1]}
      ],
      "caps": [
        {"place": ["keep/wall"]}
      ]
    }
  }
}
```

Every site has one treasure room, far from the start. Nothing leads down to the vaults from the surface, and caves that touch them are walled off. To give players a way in, start with a building as in the [keep](#keep-over-crypts).

To choose the height yourself, set `"anchor": "HEIGHT_BAND"` with `minHeight` and `maxHeight` on the placement. `depth` then has no effect. A [cave biome](/iris/13-biomes) can list such a placement too.

### Cloister

![Two cloisters with red roofs: covered walks, corners and cells around a gatehouse, each with a chapel under a green spire](/iris-assets/procedural/assembly-surface.png)

This monastery stands on the surface. Its floors are in the lowest layer of the objects, so every entry has a `sink` of 1 and the doors at y 1 lie level with the ground.

| Object | Size (x, y, z) | Doors |
|--------|----------------|-------|
| `cloister/gate` | 15, 33, 15 | front door `SOUTH` 7, 1, 11; `NORTH` 6, 1, 0; `EAST` 14, 1, 6; `WEST` 0, 1, 6 |
| `cloister/walk` | 9, 13, 9 | `SOUTH` 3, 1, 8; `NORTH` 3, 1, 0 |
| `cloister/corner` | 9, 20, 9 | `SOUTH` 3, 1, 8; `EAST` 8, 1, 3 |
| `cloister/cell` | 11, 24, 12 | `SOUTH` 3, 1, 11 |
| `cloister/chapel` | 21, 38, 23 | `SOUTH` 6, 1, 22 |
| `cloister/end`, the cap | 9, 13, 4 | `SOUTH` 3, 1, 3 |

The doorways are 3 by 3 and of the kind `walk`. The front door has its own size and kind, so nothing is ever built against it. `doors/cloister/gate.json`:

```json
{
  "doors": [
    {"side": "SOUTH", "position": {"x": 7, "y": 1, "z": 11}, "width": 1, "height": 2, "kind": "front"},
    {"side": "NORTH", "position": {"x": 6, "y": 1, "z": 0}, "width": 3, "height": 3, "kind": "walk"},
    {"side": "EAST", "position": {"x": 14, "y": 1, "z": 6}, "width": 3, "height": 3, "kind": "walk"},
    {"side": "WEST", "position": {"x": 0, "y": 1, "z": 6}, "width": 3, "height": 3, "kind": "walk"}
  ]
}
```

The structure, `structures/cloister.json`:

```json
{
  "maxSizeChunks": 5,
  "layout": {
    "assembly": {
      "count": [8, 12],
      "start": [
        {"place": ["cloister/gate"], "sink": 1}
      ],
      "pieces": [
        {"place": ["cloister/walk"], "weight": 5, "sink": 1},
        {"place": ["cloister/corner"], "weight": 2, "sink": 1},
        {"place": ["cloister/cell"], "weight": 2, "max": 3, "sink": 1},
        {"place": ["cloister/chapel"], "min": 1, "max": 1, "zone": [0.3, 1], "sink": 1}
      ],
      "caps": [
        {"place": ["cloister/end"], "sink": 1}
      ]
    }
  }
}
```

The way in is a `SOUTH` door of the start at ground level. It stays open, and the 4 blocks in front of it stay free.

An assembly on the surface is rigid. The doors set the height of every piece, so the building can't follow the land as a town does. The ground under a piece may lie up to 5 blocks higher or lower. Iris levels it there and slopes the land around the pieces up or down to it. On steep land fewer sites are placed for this reason. A lower `count`, smaller pieces and steps with doors at different heights help.

Streets and fences that should run over the land get `"followGround": true` with a `sink` of at least 1 in a buried assembly. Between two neighboring columns the ground may rise by up to 5 blocks. An object with an `UP` or `DOWN` door cannot follow the ground.

### Keep over crypts

![A crooked house on the surface with crypts below it: the cellar level and the treasure room from above, and the whole site from the side](/iris-assets/procedural/assembly-half-buried.png)

A house or a tower has a cellar that leads to crypts. The crypts use the pieces of the [sunken vaults](#sunken-vaults). `keep/house` is 15 blocks wide, 37 high and 15 deep, and `keep/tower` is 2 blocks higher. The lowest 8 layers of both are the cellar, and their doors are the same. `doors/keep/house.json`:

```json
{
  "doors": [
    {"side": "SOUTH", "position": {"x": 7, "y": 8, "z": 11}, "width": 1, "height": 2, "kind": "front"},
    {"side": "NORTH", "position": {"x": 6, "y": 1, "z": 0}, "width": 3, "height": 3},
    {"side": "EAST", "position": {"x": 14, "y": 1, "z": 6}, "width": 3, "height": 3},
    {"side": "SOUTH", "position": {"x": 6, "y": 1, "z": 14}, "width": 3, "height": 3}
  ]
}
```

The structure, `structures/keep.json`:

```json
{
  "maxSizeChunks": 5,
  "layout": {
    "assembly": {
      "count": [8, 12],
      "buried": true,
      "start": [
        {"place": ["keep/house", "keep/tower"], "sink": 8}
      ],
      "pieces": [
        {"place": ["keep/passage"], "weight": 2, "max": 3},
        {"place": ["keep/hall", "keep/bend"], "weight": 3},
        {"place": ["keep/cross"], "weight": 2},
        {"place": ["keep/stairs"], "weight": 2, "max": 3},
        {"place": ["keep/cell"], "max": 3},
        {"place": ["keep/vault"], "min": 1, "max": 1, "zone": [0.7, 1]}
      ],
      "caps": [
        {"place": ["keep/wall"]}
      ]
    }
  }
}
```

With `buried`, the `sink` of the start puts it on the surface with 8 layers in the ground. The front door at y 8 lies level with the ground, and the three doors at y 1 lead out of the cellar. The entries without a `sink` lie under the ground.

`cover` also counts beside the house. Of its 8 layers in the ground, a `cover` of 3 leaves room for pieces 5 high. The passages and the upper end of the stairs fit there. Every other piece is taller and lies farther down, or where the land rises.

### Rooms at a cave

A buried room with `openCorners` stands where it meets a cave, so that players walk into it from there. Iris looks at the four corner blocks of the start in its lowest layer. With `[1, 3]`, one to three of them have to lie in a cave. At any other place nothing is built.

```json
{
  "maxSizeChunks": 2,
  "layout": {
    "assembly": {
      "count": 1,
      "buried": true,
      "openCorners": [1, 3],
      "start": [
        {"place": ["mine/outpost"]}
      ]
    }
  }
}
```

With a number above 0, nothing closes the walls toward the cave. Cave rooms, caves and flooded caves count. The count needs a start without a `sink`. Many places are turned down, so use a small `spacing`. In the Overworld pack, about one place in five has a cave that fits.

Studio shows its plans on ground without caves, where `openCorners` turns nothing down.

### Pieces at a height of their own

A placement with `"anchor": "HEIGHT_BAND"` gives the start a height between `minHeight` and `maxHeight`. What happens there depends on the assembly:

| Assembly | Where the start stands |
|---|---|
| `buried` | At that height, or deeper where `cover` asks for more |
| `levelLand` is `false` | At that height, as if the ground were there: in the rock, in the air or over water. The start asks neither for a biome nor for dry land |
| Neither | On the ground |

For a tower on a floating island, use `levelLand: false` and set `minHeight` and `maxHeight` to the height of the island's top. Without `underwater: true` on the placement, nothing starts over a sea or a lake.

### When a site is refused

Iris puts the pieces together several times and builds the largest result. If none is complete, nothing is placed there. `/iris structure place` names the reason:

| Reason | What it means for an assembly |
|--------|-------------------------------|
| there is not enough room | Fewer pieces fit than the lowest `count`, or one with a `min` found no place. Or the start itself doesn't fit, because it needs more than `maxSizeChunks`, touches a cave the pack plans or comes too close to lava or the bottom of the world |
| the land is too steep | The ground under the start lies more than 5 blocks higher or lower in places |
| there is too much water | The start would stand in water. `allowWater` on the placement permits it |
| there is a cave right under the ground | The start would stand over a cave |
| too little of the land has a fitting biome | The start reaches out of the biomes of the placement |
| it would go past the height limits of the world | The pieces are too tall or too deep for the world |
| too few or too many of its corners lie in a cave | The start doesn't meet a cave in the way `openCorners` asks for |
| the pack has none of its objects | None of the objects in `start` can be loaded |

A piece isn't joined to a door when:

- no door of it has the same size and a kind that the door leads to
- its `max` is reached, or its `zone` lies elsewhere
- it overlaps another piece or reaches past `maxSizeChunks`
- it lies under the ground with less than `cover` above it, too close to lava or the bottom of the world, or against a cave the pack plans
- it stands on the surface in water, outside the biomes, over a cave, or on land more than 5 blocks higher or lower
- it would be the last one, and it has no second door while pieces are still missing

Pack validation reports assemblies that can never stand, and settings that contradict each other:

- a `min` whose doors fit nothing, or a `count` the pieces can't reach
- a door that leads to a kind and size no piece or cap has
- `openCorners` without a start under the ground
- `followGround` outside an assembly and the `buildings` of a town, without a `sink` in a buried assembly, or on an object with a door in its top or bottom
- doors that overlap or lie outside their object, and two markers on one block

See [Validate a pack](/iris/25-pack-management#validate).

## Share settings

Entries, roads, fields, fences, walls and the parts of a dungeon can live in [snippets](/iris/24-pack-mods-snippets) under `snippet/layout-piece`, `snippet/town-road`, `snippet/town-field`, `snippet/layout-fence`, `snippet/layout-wall`, `snippet/dungeon-entrance`, `snippet/dungeon-corridor`, `snippet/dungeon-room` and `snippet/dungeon-content`. A village and a fort can then share one list of houses.

Related: [17c - Procedural Buildings](/iris/17c-procedural-buildings), [18 - Structures Overview](/iris/18-structures-overview), [23 - Loot](/iris/23-loot), [46 - Built-In Pack Structures](/iris/46-overworld-structures).
