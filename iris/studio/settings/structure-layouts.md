---
title: "Settings: Generated structures"
description: "Towns, castles, stone circles, dungeons and buildings of your own pieces, made from rules"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, structure-layouts"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A layout holds the rules of a structure: a town along streets, a castle inside a wall, stones in a ring, rooms and corridors under the ground, or your own objects joined door to door. It is part of a [structure file](/iris/studio/settings/structures).

How it works in the world is on [Generated Structures](/iris/21c-generated-structures).

## Door of an object {#objectdoor}

A doorway of a saved object.

Used by [Doors: Doors](/iris/studio/settings/doors#doors).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Side**<br>`side`{#objectdoor-side} | The side of the object it leads out of. | `NORTH`, `EAST`, `SOUTH`, `WEST`, `UP` or `DOWN`, see [what they do](#values-doorside) | **Required.** Starts as `SOUTH` |
| **Position**<br>`position`{#objectdoor-position} | The lowest block of the doorway, at its western end, or at its northern end on the east and west sides. For `UP` and `DOWN` it is the north-western corner of the opening. Counted from the lowest north-western corner of the object, which is 0, 0, 0. | [Position](/iris/studio/settings/values#position) | **Required.** Starts as The defaults of [Position](/iris/studio/settings/values#position) |
| **Width**<br>`width`{#objectdoor-width} | How many blocks wide the doorway is. For `UP` and `DOWN` it is counted from west to east. | Whole number, 1 to 32 | `1` |
| **Height**<br>`height`{#objectdoor-height} | How many blocks high the doorway is. For `UP` and `DOWN` it is counted from north to south. | Whole number, 1 to 32 | `2` |
| **Kind**<br>`kind`{#objectdoor-kind} | What the doorway is called. A new piece joins only by a door of the same size whose kind is in [`leadsTo`](#objectdoor-leadsTo), so another name keeps halls and sewers apart. | Text | `door` |
| **Leads to**<br>`leadsTo`{#objectdoor-leadsTo} | The kinds of door by which a new piece may join here. An empty list takes the kind of the door itself, and `none` alone lets nothing go on. Only the door of the piece that already stands counts, not the one of the new piece. | List of texts | Empty |
| **Turns**<br>`turns`{#objectdoor-turns} | Whether a piece over an `UP` door or under a `DOWN` door may be turned in any way that its own door fits. When false, its front stays on the same side as the front of the piece it goes on from. Only the door of the piece that already stands counts. | `true` or `false` | `true` |
| **Cuts**<br>`cuts`{#objectdoor-cuts} | Whether Iris opens the doorway where something goes on and fills it where nothing does. When false, its blocks stay as saved. | `true` or `false` | `true` |

## Layout {#structurelayout}

The rules that a structure is built from. Set exactly one of town, compound, site, dungeon and assembly.

Used by [Structures: Layout](/iris/studio/settings/structures#layout).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Environment**<br>`environment`{#structurelayout-environment} | Values from shared maps, given to every procedural object of the site before it calculates its own params. | List. Each entry: [shared environment value](#layoutfield) | Empty |
| **Themes**<br>`themes`{#structurelayout-themes} | Themes, one of which is drawn for the whole site and given to every procedural object in it. Empty leaves each object its own. | List. Each entry: [theme](/iris/studio/settings/procedural-parts#proceduraltheme) | Empty |
| **Decay**<br>`decay`{#structurelayout-decay} | How decayed the site is, from 0 (intact) to 1 (only foundations), rolled once per site. Unset leaves each object its own. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 1 | Not set |
| **Blocks to next site**<br>`apart`{#structurelayout-apart} | Blocks from the middle of this site to the middle of any other site that sets this too. The smaller number of the two counts, and the larger site stays. 0 lets sites stand side by side. | Whole number, 0 to 512 | `0` |
| **Town**<br>`town`{#structurelayout-town} | Buildings along streets around a center. | [Town](#townlayout) | Not set |
| **Compound**<br>`compound`{#structurelayout-compound} | Buildings inside a curtain wall with towers and a gate. | [Compound](#compoundlayout) | Not set |
| **Site**<br>`site`{#structurelayout-site} | Objects in a ring, a grid, along an axis or scattered. | [Site](#sitelayout) | Not set |
| **Dungeon**<br>`dungeon`{#structurelayout-dungeon} | Rooms and corridors under the ground. | [Dungeon](#dungeonlayout) | Not set |
| **Assembly**<br>`assembly`{#structurelayout-assembly} | Saved objects joined door to door, on the surface or under it. | [Assembly](#assemblylayout) | Not set |

## Shared environment value {#layoutfield}

A number shared by the procedural objects at a site. Use the same noise and seed across structures for a continuous map.

Used by [Objects to choose from: District](#layoutpiece-district), [Layout: Environment](#structurelayout-environment).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#layoutfield-name} | A param of the procedural objects to set. Plot width, depth and cave room are reserved. | Text | **Required** |
| **Noise**<br>`noise`{#layoutfield-noise} | Noise sampled at the site center in world coordinates. Without a noise every site takes the low value. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Seed**<br>`seed`{#layoutfield-seed} | A common seed for this map across all sites. | Whole number | `0` |
| **Low**<br>`low`{#layoutfield-low} | The value where noise is zero, or the constant when there is no noise. | Number | `0` |
| **High**<br>`high`{#layoutfield-high} | The value where noise is one. | Number | `1` |

## Town {#townlayout}

Buildings along streets around a square, from a hamlet to a town with fields around it.

Used by [Layout: Town](#structurelayout-town).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Buildings**<br>`buildings`{#townlayout-buildings} | The buildings. Each faces a road. A procedural object with the params width and depth gets a plot of its own size within their ranges. | List. Each entry: [objects to choose from](#layoutpiece) | **Required** |
| **Count**<br>`count`{#townlayout-count} | How many buildings the town has, if the land has room for them. It has more where the least numbers of the entries add up to more. About 5 make a hamlet and 35 a town. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 200 | `[12, 18]` |
| **Center**<br>`center`{#townlayout-center} | One of these stands in the middle of the square: a well, a market cross, a statue. Empty leaves the square open. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Square**<br>`square`{#townlayout-square} | How wide the square is, in blocks. It is always wide enough for what stands in its middle. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 48 | `[13, 19]` |
| **Square surface**<br>`squareSurface`{#townlayout-squareSurface} | What the square is paved with. Unset paves it like the main roads. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Roads**<br>`roads`{#townlayout-roads} | How many main roads leave the square. A road that would end in water or at a cliff is left out. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 6 | `[3, 4]` |
| **Road**<br>`road`{#townlayout-road} | The main roads. They lead from the square out of the town and fade into a track. | [Road](#townroad) | The defaults of [Road](#townroad) |
| **Lane**<br>`lane`{#townlayout-lane} | The lanes that branch off the main roads where there is room for more buildings, and the paths to the doors. | [Road](#townroad) | `{"width": 3}` |
| **Spacing**<br>`spacing`{#townlayout-spacing} | How many free blocks are kept between buildings, as a curve from the square (0) to the edge of the town (1). | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 32 | `2` |
| **Setback**<br>`setback`{#townlayout-setback} | How many blocks lie between a building and its road, as a curve from the square (0) to the edge of the town (1). | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 12 | `2` |
| **Fields**<br>`fields`{#townlayout-fields} | Fields, pens and orchards along the roads, laid out after the buildings. | List. Each entry: [field](#townfield) | Empty |
| **Field count**<br>`fieldCount`{#townlayout-fieldCount} | How many fields the town has, if the land has room for them. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `[4, 7]` |
| **Gardens**<br>`gardens`{#townlayout-gardens} | Gardens behind the buildings. | List. Each entry: [field](#townfield) | Empty |
| **Garden chance**<br>`gardenChance`{#townlayout-gardenChance} | How many of the buildings have a garden, from 0 (none) to 1 (all that have room). | Number, 0 to 1 | `0.7` |
| **Furniture**<br>`furniture`{#townlayout-furniture} | What stands along the roads and around the square: lamps, benches, carts, stalls. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Furniture spacing**<br>`furnitureSpacing`{#townlayout-furnitureSpacing} | How many blocks along the road lie between two pieces of furniture, as a curve from the square (0) to the edge of the town (1). | [Number, range or curve](/iris/studio/settings/values#numbers), 2 to 64 | `10` |
| **Wall**<br>`wall`{#townlayout-wall} | A wall around the town. The main roads leave through its gates, and the fields lie outside. Where a river runs through the town the wall ends in a tower at each bank. A walled town needs two or three more chunks than an open one. Unset builds none. | [Defensive wall](#layoutwall) | Not set |
| **Clearance**<br>`clearance`{#townlayout-clearance} | Trees that reach lower than this many blocks above the town are cleared. Lower values leave ruins overgrown. | Whole number, 0 to 64 | `64` |
| **Retaining**<br>`retaining`{#townlayout-retaining} | What holds steps of two blocks and more where there is no room for a slope, like beside a road. Everywhere else the ground slopes into the land. Unset leaves such steps bare. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |

## Objects to choose from {#layoutpiece}

Objects a layout may place, and how often.

Used on the page [Generated structures](/iris/studio/settings/structure-layouts).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Place**<br>`place`{#layoutpiece-place} | The procedural objects or saved objects to choose from. Their front faces south. | List. Each entry: name of an object in `objects`, or of a [procedural object](/iris/studio/settings/procedural) with `procedural/` before it | **Required** |
| **District**<br>`district`{#layoutpiece-district} | District overrides for a fitted building in a town or compound. Combine with Zone to give different areas their own numbers. | List. Each entry: [shared environment value](#layoutfield) | Empty |
| **Weight**<br>`weight`{#layoutpiece-weight} | How often this entry is chosen compared to the others. | Whole number, 1 to 1000 | `1` |
| **Sink**<br>`sink`{#layoutpiece-sink} | How many of its lowest layers go into the ground. Saved houses often keep their floor in the lowest layer, which needs 1. | Whole number, 0 to 16 | `0` |
| **Follow ground**<br>`followGround`{#layoutpiece-followGround} | Whether each column of the piece goes up and down with the ground, like a road over a hill, so that Iris does not level the ground for it. Its sink layers go into the ground in every column. This suits pens and sheds, not houses. Only the buildings of a town and the pieces of an assembly can do so, and none with a door in its top or bottom. | `true` or `false` | `false` |
| **Min**<br>`min`{#layoutpiece-min} | How many the site has at least, if they fit. An assembly is not placed without them. | Whole number, 0 to 256 | `0` |
| **Max**<br>`max`{#layoutpiece-max} | How many the site has at most. 0 sets no limit. | Whole number, 0 to 256 | `0` |
| **Zone**<br>`zone`{#layoutpiece-zone} | Where in the site it may stand, as \[from, to\] from the middle (0) to the edge (1). In a dungeon it runs from the entrance (0) to the end room (1), in an assembly from the start (0) to the last piece (1). | List of numbers, at least 2 | `[0, 1]` |

## Road {#townroad}

What a road of a town is made of. It follows the land, bridges water and breaks up where the town is decayed.

Used by [Town: Road](#townlayout-road), [Town: Lane](#townlayout-lane).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Surface**<br>`surface`{#townroad-surface} | What it is paved with. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | [Filled in](#townroad-surface-default) |
| **Width**<br>`width`{#townroad-width} | How wide it is, in blocks. | Whole number, 1 to 11 | `4` |
| **Steps**<br>`steps`{#townroad-steps} | What it is made of where it climbs steeply. Stairs are turned up the slope. Unset keeps the surface. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Bridge**<br>`bridge`{#townroad-bridge} | What its bridges are made of. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | `{"palette": [{"block": "minecraft:spruce_planks"}]}` |
| **Railing**<br>`railing`{#townroad-railing} | What stands along both sides of its bridges. Unset leaves them open. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | `{"palette": [{"block": "minecraft:spruce_fence"}]}` |

**Surface** starts as:{#townroad-surface-default}

```json
"surface": {
  "palette": [
    {"block": "minecraft:dirt_path"},
    {"block": "minecraft:gravel"},
    {"block": "minecraft:coarse_dirt"}
  ]
}
```

## Field {#townfield}

A patch of ground that is worked: a field, a pen, an orchard or a garden. It is level where the land allows it and follows the slope elsewhere.

Used by [Town: Fields](#townlayout-fields), [Town: Gardens](#townlayout-gardens).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Weight**<br>`weight`{#townfield-weight} | How often this entry is chosen compared to the others. | Whole number, 1 to 1000 | `1` |
| **Max**<br>`max`{#townfield-max} | How many the town has at most. 0 sets no limit. | Whole number, 0 to 64 | `0` |
| **Zone**<br>`zone`{#townfield-zone} | Where in the town it may lie, as \[from, to\] from the square (0) to the edge (1). | List of numbers, at least 2 | `[0, 1]` |
| **Width**<br>`width`{#townfield-width} | How wide it is along the road, in blocks. Uneven land gets the lowest width. A garden is as wide as its house instead. | [Number, range or curve](/iris/studio/settings/values#numbers), 3 to 48 | `[9, 15]` |
| **Depth**<br>`depth`{#townfield-depth} | How far it reaches away from the road or the house, in blocks. Uneven land gets the lowest depth. | [Number, range or curve](/iris/studio/settings/values#numbers), 3 to 48 | `[8, 13]` |
| **Ground**<br>`ground`{#townfield-ground} | What its ground is made of. Unset keeps the biome's surface. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Plants**<br>`plants`{#townfield-plants} | What grows on it, one block high. Unset plants nothing. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Planted**<br>`planted`{#townfield-planted} | How much of it the plants cover, from 0 to 1. | Number, 0 to 1 | `1` |
| **Furrow**<br>`furrow`{#townfield-furrow} | What takes the place of every so many rows, like water between crops. Slopes have none. Unset leaves no furrows. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Furrow spacing**<br>`furrowSpacing`{#townfield-furrowSpacing} | How many rows lie between two furrows. | Whole number, 1 to 32 | `4` |
| **Objects**<br>`objects`{#townfield-objects} | Objects that stand on it in rows, like the trees of an orchard, a trough or a haystack. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Object spacing**<br>`objectSpacing`{#townfield-objectSpacing} | How many free blocks are kept between its objects. | Whole number, 1 to 32 | `2` |
| **Fence**<br>`fence`{#townfield-fence} | Surrounds it. Its gate opens to the road, or beside the house. Unset leaves it open. | [Fence](#layoutfence) | Not set |

## Fence {#layoutfence}

A fence or low wall around a site. It follows the ground, connects, and falls apart where the site is decayed.

Used by [Site: Fence](#sitelayout-fence), [Field: Fence](#townfield-fence).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Blocks**<br>`blocks`{#layoutfence-blocks} | What it is made of: fences, walls, bars or full blocks. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | **Required.** Starts as `{"palette": [{"block": "minecraft:cobblestone_wall"}]}` |
| **Height**<br>`height`{#layoutfence-height} | How high it is, in blocks. | Whole number, 1 to 8 | `1` |
| **Posts**<br>`posts`{#layoutfence-posts} | What its posts are made of. They stand one block higher, at the gate and along the fence. Unset builds none. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Post spacing**<br>`postSpacing`{#layoutfence-postSpacing} | How many blocks apart the posts stand. | Whole number, 2 to 32 | `6` |
| **Gate**<br>`gate`{#layoutfence-gate} | How wide the opening at the entrance is. 0 closes the fence all around. | Whole number, 0 to 16 | `3` |

## Defensive wall {#layoutwall}

A defensive wall around a town or a compound, with towers, gates and a walk on top. It stays level and steps where the land rises, and falls to ruin where the site is decayed.

Used by [Compound: Wall](#compoundlayout-wall), [Inner wall: Wall](#compoundward-wall), [Town: Wall](#townlayout-wall).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Kind**<br>`kind`{#layoutwall-kind} | How it is built. | `STONE` or `PALISADE`, see [what they do](#values-wallkind) | `STONE` |
| **Role**<br>`role`{#layoutwall-role} | The material of the site's theme it is built of. If the theme also has materials of this name ending in -trim or -floor, they replace trim and floor. Where the theme has none, blocks is used. | A name from `themes.materials.role`, or another name | `rampart` |
| **Blocks**<br>`blocks`{#layoutwall-blocks} | What it is built of. Unset takes stone bricks, or spruce logs for a `PALISADE`. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Trim**<br>`trim`{#layoutwall-trim} | What its foot, its corbels and the arches of its gates are made of. A `PALISADE` stands on it where the ground falls away. Unset takes the same as the wall, or cobblestone under a `PALISADE`. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Floor**<br>`floor`{#layoutwall-floor} | What its walk and the floors of its towers are made of. Unset takes the same as the wall, or spruce planks for a `PALISADE`. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Height**<br>`height`{#layoutwall-height} | How high the walk on top is above the ground, in blocks. | Whole number, 3 to 32 | `7` |
| **Thickness**<br>`thickness`{#layoutwall-thickness} | How thick it is, in blocks. One block leaves no room for a walk. | Whole number, 1 to 9 | `3` |
| **Battlements**<br>`battlements`{#layoutwall-battlements} | Its battlements. | `NONE`, `SQUARE`, `POINTED` or `SPIKED`, see [what they do](#values-wallbattlements) | `SQUARE` |
| **Overhang**<br>`overhang`{#layoutwall-overhang} | If true the battlements stand out over the wall on corbels. A `PALISADE` has none. | `true` or `false` | `true` |
| **Stairs**<br>`stairs`{#layoutwall-stairs} | If true stairs lead up to the walk from the inside, beside every gate and along every long run. | `true` or `false` | `true` |
| **Towers**<br>`towers`{#layoutwall-towers} | Its towers. | [Towers](#walltowers) | The defaults of [Towers](#walltowers) |
| **Gates**<br>`gates`{#layoutwall-gates} | Its gates. | [Gates](#wallgates) | The defaults of [Gates](#wallgates) |
| **Moat**<br>`moat`{#layoutwall-moat} | A ditch around it with a bridge at every gate. Unset digs none. | [Moat](#wallmoat) | Not set |

## Towers {#walltowers}

The towers of a wall. One stands at every corner, at both ends of a gap and along long runs.

Used by [Defensive wall: Towers](#layoutwall-towers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Shape**<br>`shape`{#walltowers-shape} | Their ground plan. | `ROUND`, `SQUARE` or `NONE`, see [what they do](#values-walltowershape) | `ROUND` |
| **Width**<br>`width`{#walltowers-width} | How wide they are, in blocks. An even width is rounded up. Every tower draws its own, those beside a gate take the most. | [Number, range or curve](/iris/studio/settings/values#numbers), 3 to 21 | `7` |
| **Rise**<br>`rise`{#walltowers-rise} | How much higher than the walk their tops are, in blocks. From 4 up they have a room the walk leads through. Every tower draws its own, those beside a gate take the most. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 24 | `5` |
| **Spacing**<br>`spacing`{#walltowers-spacing} | About how many blocks apart they stand along a long run. | Whole number, 8 to 128 | `28` |
| **Roofs**<br>`roofs`{#walltowers-roofs} | Their roofs. Every tower draws one of those whose "when" holds, and paints it with the materials of the site's theme. Without any the tops are open. | List. Each entry: [roof](/iris/studio/settings/procedural-buildings#partroof) | Empty |
| **Objects**<br>`objects`{#walltowers-objects} | Objects that stand in place of the generated towers. Their front faces into the site, and a procedural object may read how high the walk is above their ground from its param rampart. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |

## Gates {#wallgates}

The gates of a wall. The site decides where they are: where its roads leave it.

Used by [Defensive wall: Gates](#layoutwall-gates).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#wallgates-width} | How wide the way through is, in blocks. | Whole number, 1 to 9 | `3` |
| **Flanked**<br>`flanked`{#wallgates-flanked} | If true two towers flank the way through. If false it is an arch in the wall. | `true` or `false` | `true` |
| **Objects**<br>`objects`{#wallgates-objects} | Objects that stand in place of the generated gates, with the way through them in the middle. Their front faces out, and a procedural object may read how high the walk is above the road from its param rampart. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |

## Moat {#wallmoat}

A ditch all around a wall, with its fluid at one level. Where the land is too uneven for that there is none.

Used by [Defensive wall: Moat](#layoutwall-moat).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#wallmoat-width} | How wide it is, in blocks. | Whole number, 2 to 16 | `5` |
| **Depth**<br>`depth`{#wallmoat-depth} | How deep it is, in blocks. | Whole number, 1 to 12 | `4` |
| **Wet**<br>`wet`{#wallmoat-wet} | If true a fluid stands in it. If false it is dry. | `true` or `false` | `true` |
| **Fluid**<br>`fluid`{#wallmoat-fluid} | What stands in it. Unset takes water. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Bed**<br>`bed`{#wallmoat-bed} | The ground under the fluid. Unset takes gravel, coarse dirt and clay. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Bridge**<br>`bridge`{#wallmoat-bridge} | What the bridges to the gates are made of. Unset takes spruce planks. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |

## Compound {#compoundlayout}

Buildings around a courtyard inside a wall with towers and a gate: castles, monasteries and forts. It is as large as its buildings need.

Used by [Layout: Compound](#structurelayout-compound).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Main**<br>`main`{#compoundlayout-main} | One of these is the main building: the keep of a castle, the church of a monastery, the hall of a fort. It is placed first. | List. Each entry: [objects to choose from](#layoutpiece) | **Required** |
| **Outline**<br>`outline`{#compoundlayout-outline} | The ground plan of the wall. | `RECTANGLE`, `ROUNDED` or `FITTED`, see [what they do](#values-compoundoutline) | `RECTANGLE` |
| **Wall**<br>`wall`{#compoundlayout-wall} | The wall around it. | [Defensive wall](#layoutwall) | The defaults of [Defensive wall](#layoutwall) |
| **Main place**<br>`mainPlace`{#compoundlayout-mainPlace} | Where the main building stands. With a cloister it stands beside that. | `HIGH_GROUND` or `OPPOSITE_GATE`, see [what they do](#values-mainplace) | `OPPOSITE_GATE` |
| **Buildings**<br>`buildings`{#compoundlayout-buildings} | The other buildings. They stand in rows along the wall and face the courtyard. One whose zone ends below 1 stands further into the yard. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Count**<br>`count`{#compoundlayout-count} | How many other buildings it has. It has more where the least numbers of the entries add up to more. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `6` |
| **Spacing**<br>`spacing`{#compoundlayout-spacing} | How many free blocks are kept between buildings. | Whole number, 0 to 16 | `1` |
| **Center**<br>`center`{#compoundlayout-center} | One of these stands in the middle of the courtyard, like a well or a tree. Empty leaves it open. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Cloister**<br>`cloister`{#compoundlayout-cloister} | A garden with a covered walk that the buildings gather around. Unset sets them along the wall. | [Cloister](#compoundcloister) | Not set |
| **Ward**<br>`ward`{#compoundlayout-ward} | A second wall around the main building, for large castles. Unset has none. | [Inner wall](#compoundward) | Not set |
| **Ground**<br>`ground`{#compoundlayout-ground} | What it does to the land inside the wall. | `FOLLOW`, `SMOOTH`, `LEVEL` or `KEEP`, see [what they do](#values-siteground) | `SMOOTH` |
| **Max slope**<br>`maxSlope`{#compoundlayout-maxSlope} | How steep the land may be, in blocks up per block along. Where it is steeper, or a cliff cuts through it, the compound moves aside, or is not placed. | Number, 0 to 2 | `0.5` |
| **Clearance**<br>`clearance`{#compoundlayout-clearance} | Trees that reach lower than this many blocks above the yard are cleared. Lower values leave ruins overgrown. | Whole number, 0 to 64 | `64` |
| **Floor**<br>`floor`{#compoundlayout-floor} | Paves the courtyard. The paving thins out toward the wall, and more so where the site is decayed. Unset keeps the biome's surface. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Path**<br>`path`{#compoundlayout-path} | What the paths from the gate to every door are made of, and the road outside the gate. Unset lays none. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Path width**<br>`pathWidth`{#compoundlayout-pathWidth} | How wide the paths are. | Whole number, 1 to 15 | `3` |
| **Road**<br>`road`{#compoundlayout-road} | How far the road runs on outside the gate before it fades out, in blocks. | Whole number, 0 to 96 | `24` |

## Cloister {#compoundcloister}

A square garden with a covered walk around it, as monasteries have.

Used by [Compound: Cloister](#compoundlayout-cloister).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Garden**<br>`garden`{#compoundcloister-garden} | How wide the garden in the middle is, in blocks. An even width is rounded up. | Whole number, 5 to 41 | `11` |
| **Walk**<br>`walk`{#compoundcloister-walk} | How wide the covered walk is, in blocks. | Whole number, 2 to 5 | `3` |
| **Blocks**<br>`blocks`{#compoundcloister-blocks} | What its columns and the low wall between them are made of. Unset takes the material of the compound's wall. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Roof**<br>`roof`{#compoundcloister-roof} | What the roof over the walk is made of. Unset takes spruce planks. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Floor**<br>`floor`{#compoundcloister-floor} | What the walk is paved with. Unset takes the floor of the compound's wall. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |

## Inner wall {#compoundward}

A second wall inside the first one, around the main building.

Used by [Compound: Ward](#compoundlayout-ward).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Wall**<br>`wall`{#compoundward-wall} | Its wall. | [Defensive wall](#layoutwall) | The defaults of [Defensive wall](#layoutwall) |
| **Buildings**<br>`buildings`{#compoundward-buildings} | The buildings that share it with the main building. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Count**<br>`count`{#compoundward-count} | How many buildings share it. It has more where the least numbers of the entries add up to more. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `2` |

## Site {#sitelayout}

Objects in a ring, a grid, along an axis or scattered: stone circles, graveyards, temple courts and camps.

Used by [Layout: Site](#structurelayout-site).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Pattern**<br>`pattern`{#sitelayout-pattern} | How the objects are arranged. | `RING`, `GRID`, `AXIS` or `SCATTER`, see [what they do](#values-sitepattern) | `RING` |
| **Objects**<br>`objects`{#sitelayout-objects} | The objects that are arranged. Empty leaves the center to stand alone. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Center**<br>`center`{#sitelayout-center} | One of these is what the others are arranged around: it stands in the middle, or at the far end of an `AXIS` or a `GRID`. Empty leaves the middle open. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Count**<br>`count`{#sitelayout-count} | How many objects are arranged. With several rings it is the number in the innermost one, and the outer ones take more. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `8` |
| **Rings**<br>`rings`{#sitelayout-rings} | How many rings a `RING` site has. | Whole number, 1 to 8 | `1` |
| **Radius**<br>`radius`{#sitelayout-radius} | The radius of the innermost ring, or how far `SCATTER` spreads, in blocks; it spreads farther when its largest object finds no room otherwise. Unset makes it as large as the objects need. | [Number, range or curve](/iris/studio/settings/values#numbers), 2 to 256 | Fitted |
| **Spacing**<br>`spacing`{#sitelayout-spacing} | How many free blocks are kept between objects. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `3` |
| **Facing**<br>`facing`{#sitelayout-facing} | Which way the objects face. The center object always faces the entrance. | `CENTER`, `OUTWARD`, `AXIS` or `RANDOM`, see [what they do](#values-sitefacing) | `CENTER` |
| **Stray**<br>`stray`{#sitelayout-stray} | How far an object may stand off its spot, in blocks. | Whole number, 0 to 16 | `0` |
| **Gaps**<br>`gaps`{#sitelayout-gaps} | How many of the spots are left empty, from 0 (none) to 1 (all). | Number, 0 to 0.95 | `0` |
| **Ground**<br>`ground`{#sitelayout-ground} | What the site does to the land it stands on. | `FOLLOW`, `SMOOTH`, `LEVEL` or `KEEP`, see [what they do](#values-siteground) | `FOLLOW` |
| **Max slope**<br>`maxSlope`{#sitelayout-maxSlope} | How steep the land may be under a site that is not `LEVEL`, in blocks up per block along. With `KEEP` only the columns its objects stand in count. Where it is steeper the site moves aside, or is not placed. | Number, 0 to 4 | `0.5` |
| **Max cut**<br>`maxCut`{#sitelayout-maxCut} | How far a `LEVEL` site may dig into the land or stand over it, in blocks. Where it takes more the site moves aside, or is not placed. | Whole number, 1 to 32 | `5` |
| **Shore**<br>`shore`{#sitelayout-shore} | How many dry blocks a site without objects around its center keeps between that center and the water. Below 0 the sides of the center may reach that far into the water, as those of a stranded ship. Does nothing where the placement allows water. | Whole number, -32 to 32 | `13` |
| **Terraces**<br>`terraces`{#sitelayout-terraces} | How many terraces a `LEVEL` site with the `AXIS` pattern may step down through toward its entrance. | Whole number, 1 to 6 | `1` |
| **Clearance**<br>`clearance`{#sitelayout-clearance} | Trees that reach lower than this many blocks above the site are cleared. 0 only clears them where objects stand, and so does ground `KEEP`. | Whole number, 0 to 64 | `6` |
| **Floor**<br>`floor`{#sitelayout-floor} | Paves the whole site. Unset keeps the biome's surface. The paving breaks up where the site is decayed. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Retaining**<br>`retaining`{#sitelayout-retaining} | What holds steps of two blocks and more where there is no room for a slope, like between two terraces. Everywhere else the ground slopes into the land. Unset leaves such steps bare. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Path**<br>`path`{#sitelayout-path} | What the paths are made of: from the entrance to the middle, down the middle of a `GRID`, along the avenue of an `AXIS` and from every `SCATTER` object to the middle. Unset lays none. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Steps**<br>`steps`{#sitelayout-steps} | What the paths are made of where they climb. Stairs are turned up the slope. Unset keeps the path. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Path width**<br>`pathWidth`{#sitelayout-pathWidth} | How wide the paths and the avenue of an `AXIS` site are. | Whole number, 1 to 15 | `3` |
| **Fence**<br>`fence`{#sitelayout-fence} | Surrounds the site. Unset leaves it open. | [Fence](#layoutfence) | Not set |

## Dungeon {#dungeonlayout}

Rooms and corridors under the ground: crypts, dungeons and mines. The theme gives their materials by role: wall, floor, ceiling, trim, pillar, steps, door, light and rubble for masonry, frame and path for tunnels, maze for the walls of a labyrinth. A role the theme leaves out uses the wall, or a block that suits it.

Used by [Layout: Dungeon](#structurelayout-dungeon).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Route**<br>`route`{#dungeonlayout-route} | Required rooms in construction order. The first is the entrance and the last the end. Leave empty for a random main path. Count can add side rooms and Loops can add shortcuts. | List. Each entry: [room on a dungeon route](#dungeonstage) | Empty |
| **Count**<br>`count`{#dungeonlayout-count} | How many rooms it has, the first and the end room included. | [Number, range or curve](/iris/studio/settings/values#numbers), 2 to 64 | `[9, 13]` |
| **Levels**<br>`levels`{#dungeonlayout-levels} | How many levels it has, one below the other and joined by stairs. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 6 | `1` |
| **Branches**<br>`branches`{#dungeonlayout-branches} | How many of the rooms lie on side branches instead of the way from the entrance to the end room. | Number, 0 to 1 | `0.4` |
| **Branches down**<br>`branchesDown`{#dungeonlayout-branchesDown} | How many of the side branches lead down to the level below instead of staying on their own. On the lowest level they stay. | Number, 0 to 1 | `0` |
| **Loops**<br>`loops`{#dungeonlayout-loops} | How many extra corridors join rooms that are already connected, per room. 0 leaves only one way to every room. | Number, 0 to 1 | `0.25` |
| **Spacing**<br>`spacing`{#dungeonlayout-spacing} | How long the corridors between rooms are, in blocks. Where rooms are in the way they get longer. | [Number, range or curve](/iris/studio/settings/values#numbers), 4 to 48 | `[8, 14]` |
| **Depth**<br>`depth`{#dungeonlayout-depth} | How far under the ground at the entrance the floor of the first level is, in blocks. A placement that starts underground uses its own height instead. | [Number, range or curve](/iris/studio/settings/values#numbers), 8 to 64 | `[14, 18]` |
| **Cover**<br>`cover`{#dungeonlayout-cover} | How much rock is left over every room and corridor, in blocks. | Whole number, 3 to 32 | `4` |
| **Entrance**<br>`entrance`{#dungeonlayout-entrance} | The way in. | [Entrance of a dungeon](#dungeonentrance) | The defaults of [Entrance of a dungeon](#dungeonentrance) |
| **Corridors**<br>`corridors`{#dungeonlayout-corridors} | The kinds of corridors between the rooms. Every corridor is one of them. Empty builds vaulted ones. | List. Each entry: [corridors](#dungeoncorridor) | Empty |
| **Passages**<br>`passages`{#dungeonlayout-passages} | Saved corridors and stairs that lead from room to room, joined door to door. Each needs two or more doors, and rooms without doors of their own take any. Where none fits a corridor is dug, as for the way in and for loops. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Chambers**<br>`chambers`{#dungeonlayout-chambers} | Rooms built from the theme. Empty builds plain ones, unless rooms are given. | List. Each entry: [room of a dungeon](#dungeonroom) | Empty |
| **Rooms**<br>`rooms`{#dungeonlayout-rooms} | Saved or procedural rooms used among the generated ones. Their front is where they are entered; a corridor breaks through the middle of a wall. Saved rooms with doors are entered through any of those, and the rest of their walls stays closed. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **End**<br>`end`{#dungeonlayout-end} | One of these is the end room. Empty builds [`endChamber`](#dungeonlayout-endChamber). | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **End chamber**<br>`endChamber`{#dungeonlayout-endChamber} | The end room when no saved or procedural one is given. It has a platform at its far end. | [Room of a dungeon](#dungeonroom) | [Filled in](#dungeonlayout-endChamber-default) |
| **Caps**<br>`caps`{#dungeonlayout-caps} | Saved objects with a door that close the doors of rooms and passages nothing goes on from. Empty fills those doors, as does a door none of them fits. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Contents**<br>`contents`{#dungeonlayout-contents} | What the rooms and corridors hold. | List. Each entry: [contents of a dungeon](#dungeoncontent) | Empty |
| **Overgrowth**<br>`overgrowth`{#dungeonlayout-overgrowth} | What grows over the rooms and corridors as they decay, such as vines or cobwebs. The layout's decay scales the chances. | List. Each entry: [decoration](/iris/studio/settings/procedural-parts#proceduraldecoration) | Empty |
| **Lights**<br>`lights`{#dungeonlayout-lights} | How many of the places for a lamp are lit, from 0 (dark) to 1 (all). Decay puts lamps out. | Number, 0 to 1 | `0.5` |

**End chamber** starts as:{#dungeonlayout-endChamber-default}

```json
"endChamber": {
  "shape": "HALL",
  "width": [11, 13],
  "length": [15, 19],
  "height": [6, 7]
}
```

## Room on a dungeon route {#dungeonstage}

One required chamber. Connect it to an earlier room to make a branch.

Used by [Dungeon: Route](#dungeonlayout-route).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Id**<br>`id`{#dungeonstage-id} | Unique name of this room within the route. | Text | **Required** |
| **From**<br>`from`{#dungeonstage-from} | The earlier room to grow from. Empty follows the previous room. The first room starts at the entrance. | Text | Empty |
| **Level**<br>`level`{#dungeonstage-level} | Level below the entrance, starting at zero. Set Levels high enough to include it. | Whole number, 0 to 5 | `0` |
| **Chamber**<br>`chamber`{#dungeonstage-chamber} | Design and furniture for this chamber. Weight, zone and copy limits apply only to randomly drawn rooms. | [Room of a dungeon](#dungeonroom) | The defaults of [Room of a dungeon](#dungeonroom) |

## Room of a dungeon {#dungeonroom}

A kind of room a dungeon builds itself, out of the theme's materials.

Used by [Dungeon: Chambers](#dungeonlayout-chambers), [Dungeon: End chamber](#dungeonlayout-endChamber), [Room on a dungeon route: Chamber](#dungeonstage-chamber).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Shape**<br>`shape`{#dungeonroom-shape} | Its floor plan. | One of [9 values](#values-dungeonroomshape) | `RECTANGLE` |
| **Weight**<br>`weight`{#dungeonroom-weight} | How often it is chosen compared to the other rooms. | Whole number, 1 to 1000 | `1` |
| **Min**<br>`min`{#dungeonroom-min} | How many the dungeon has at least, if they fit. | Whole number, 0 to 64 | `0` |
| **Max**<br>`max`{#dungeonroom-max} | How many the dungeon has at most. 0 sets no limit. | Whole number, 0 to 64 | `0` |
| **Zone**<br>`zone`{#dungeonroom-zone} | Where in the dungeon it may be, as \[from, to\] from the entrance (0) to the end room (1). | List of numbers, at least 2 | `[0, 1]` |
| **Width**<br>`width`{#dungeonroom-width} | How wide it is between its walls, in blocks. Doors sit in the middle of a wall, so a size may come out one block larger. | [Number, range or curve](/iris/studio/settings/values#numbers), 5 to 48 | `[7, 11]` |
| **Length**<br>`length`{#dungeonroom-length} | How long it is from the way in to the far wall, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 5 to 48 | `[7, 13]` |
| **Height**<br>`height`{#dungeonroom-height} | How high it is from the floor to the ceiling, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 3 to 24 | `[4, 6]` |
| **Ceiling**<br>`ceiling`{#dungeonroom-ceiling} | How its ceiling is built. Unset takes one that suits the room. A curved one is as high as the room in the middle and lower at the walls. | `FLAT`, `VAULT`, `DOME`, `BEAMS` or `ROCK`, see [what they do](#values-dungeonceiling) | Fitted |
| **Pillars**<br>`pillars`{#dungeonroom-pillars} | How many blocks are free between two pillars, in a grid over the whole room. 0 builds no pillars. Unset gives a hall its two rows and a large room four. | Whole number, 0 to 16 | Fitted |
| **Dais**<br>`dais`{#dungeonroom-dais} | How many steps the far end is raised by, for an altar or a throne. No corridor leads out of a raised end. Unset raises the end room by one step where it is long enough. | Whole number, 0 to 3 | Not set |
| **Basin**<br>`basin`{#dungeonroom-basin} | Sinks the middle of the room for a pool or a pit. Unset leaves it level. A `LABYRINTH` has none. | [Basin of a dungeon](#dungeonbasin) | Not set |
| **Gallery**<br>`gallery`{#dungeonroom-gallery} | If true a walk with a railing runs along its walls halfway up, with stairs or a ladder to it. It needs a height of 8, more where the doors are higher than 3, and leaves a raised end open. A `CAVERN` and a `LABYRINTH` have none. | `true` or `false` | `false` |
| **Secret**<br>`secret`{#dungeonroom-secret} | The chance that it is walled up, from 0 to 1, and only a patch of rubble at the end of a corridor shows where to dig. That is never the end room or one that leads on to others, so with 1 it only stands where the dungeon branches. | Number, 0 to 1 | `0` |
| **Rough**<br>`rough`{#dungeonroom-rough} | If true it is hewn out of the rock: its walls are uneven and bare, and timber holds the ceiling. | `true` or `false` | `false` |
| **Furniture**<br>`furniture`{#dungeonroom-furniture} | What stands in it, the same as in the rooms of a building. | List. Each entry: [furniture](/iris/studio/settings/procedural-buildings#roomfurniture) | Empty |

## Basin of a dungeon {#dungeonbasin}

The sunken middle of a room of a dungeon: a pool with a fluid in it, or a pit without one.

Used by [Room of a dungeon: Basin](#dungeonroom-basin).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Depth**<br>`depth`{#dungeonbasin-depth} | How deep it is, in blocks. A dry one has steps all around down to 3 blocks, and a railing and stairs or a ladder down from 4. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 16 | `3` |
| **Edge**<br>`edge`{#dungeonbasin-edge} | How many blocks of floor stay free between it and the walls. In a `RING` it takes the place of the core instead. | Whole number, 1 to 4 | `2` |
| **Fluid**<br>`fluid`{#dungeonbasin-fluid} | The fluid that fills it up to the floor. Unset leaves it dry. | [Block](/iris/studio/80-settings#block) | Not set |
| **Bridge**<br>`bridge`{#dungeonbasin-bridge} | If true a bridge leads over it from every door, except over a dry one with steps all around. | `true` or `false` | `true` |
| **Islands**<br>`islands`{#dungeonbasin-islands} | How much of it islands take that are level with the floor, from 0 (none) to 1 (about half of it). With a bridge, planks lead to them. | Number, 0 to 1 | `0` |

## Entrance of a dungeon {#dungeonentrance}

The way into a dungeon.

Used by [Dungeon: Entrance](#dungeonlayout-entrance).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Way**<br>`way`{#dungeonentrance-way} | How it is entered. | `STAIRS`, `SHAFT` or `NONE`, see [what they do](#values-dungeonway) | `STAIRS` |
| **Top**<br>`top`{#dungeonentrance-top} | One of these stands over the stairs or the shaft, like a mausoleum or a mine head. Its middle needs open floor: a shaft goes down there, and stairs go down from there to the back. Empty leaves an opening with a low wall around it. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Cave reach**<br>`caveReach`{#dungeonentrance-caveReach} | How far away a cave may be for the first room to open into it, in blocks. Only used when nothing leads to the surface. | Whole number, 0 to 48 | `24` |

## Corridors {#dungeoncorridor}

A kind of corridor between the rooms of a dungeon.

Used by [Dungeon: Corridors](#dungeonlayout-corridors).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Weight**<br>`weight`{#dungeoncorridor-weight} | How often it is chosen compared to the other corridors. | Whole number, 1 to 1000 | `1` |
| **Style**<br>`style`{#dungeoncorridor-style} | How they are built. | `VAULT`, `TUNNEL`, `BURROW`, `CANAL` or `CHASM`, see [what they do](#values-dungeoncorridorstyle) | `VAULT` |
| **Width**<br>`width`{#dungeoncorridor-width} | How wide they are between their walls, in blocks. A `CANAL` is at least 3 wide. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 7 | `3` |
| **Height**<br>`height`{#dungeoncorridor-height} | How high they are, in blocks. | [Number, range or curve](/iris/studio/settings/values#numbers), 3 to 9 | `4` |
| **Supports**<br>`supports`{#dungeoncorridor-supports} | How many blocks apart the ribs of a `VAULT` or the timber frames of a `TUNNEL` stand. 0 builds none. | Whole number, 0 to 32 | `5` |
| **Doors**<br>`doors`{#dungeoncorridor-doors} | How many of the openings to rooms have a door, from 0 (all are open arches) to 1 (all). | Number, 0 to 1 | `0` |
| **Rails**<br>`rails`{#dungeoncorridor-rails} | How many of the corridors have rails laid, from 0 (none) to 1 (all). Corridors that stray have none. | Number, 0 to 1 | `0` |
| **Wander**<br>`wander`{#dungeoncorridor-wander} | How far they stray from the straight way, from 0 (not at all) to 1 (up to 5 blocks). A `CANAL` and a `CHASM` run straight. | Number, 0 to 1 | `0` |
| **Fluid**<br>`fluid`{#dungeoncorridor-fluid} | The fluid in a `CANAL`, or at the bottom of a `CHASM`. Unset takes water for a `CANAL` and leaves a `CHASM` dry. | [Block](/iris/studio/80-settings#block) | As [`style`](#dungeoncorridor-style) |

## Contents of a dungeon {#dungeoncontent}

Something the rooms or corridors of a dungeon hold: chests with loot, spawners, or whole objects such as tombs.

Used by [Dungeon: Contents](#dungeonlayout-contents).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Area**<br>`area`{#dungeoncontent-area} | Which parts of the dungeon it is put in. | `ROOMS`, `END` or `CORRIDORS`, see [what they do](#values-dungeonarea) | `ROOMS` |
| **Zone**<br>`zone`{#dungeoncontent-zone} | Where in the dungeon it may be, as \[from, to\] from the entrance (0) to the end room (1). | List of numbers, at least 2 | `[0, 1]` |
| **Furniture**<br>`furniture`{#dungeoncontent-furniture} | Pieces built from single blocks, the same as in the rooms of a building. A count written as a curve runs from the entrance to the end room, so \[\[0, 0\], \[1, 3\]\] puts more toward the end. | List. Each entry: [furniture](/iris/studio/settings/procedural-buildings#roomfurniture) | Empty |
| **Objects**<br>`objects`{#dungeoncontent-objects} | Objects to choose from, only for rooms. Their front faces the room. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **At**<br>`at`{#dungeoncontent-at} | Where the objects stand: `WALL`, `CORNER`, `FAR_WALL` or `MIDDLE`. | One of [8 values](/iris/studio/settings/procedural-buildings#values-furniturespot) | `WALL` |
| **Count**<br>`count`{#dungeoncontent-count} | How many objects each room gets. A curve runs from the entrance to the end room, and 0.2 gives every fifth room one. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 64 | `1` |

## Assembly {#assemblylayout}

Saved objects joined door to door: halls, stairs and rooms built by hand. A new piece joins where both doors have the same size and the door that already stands leads to the kind of the other. The doors of an object are listed in the doors folder of the pack.

Used by [Layout: Assembly](#structurelayout-assembly).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Start**<br>`start`{#assemblylayout-start} | One of these is the first piece, and the others go on from its doors. On the surface, the door in its front stays open as the way in, unless `cuts` of that door is `false`. Without pieces, the object needs no doors. | List. Each entry: [objects to choose from](#layoutpiece) | **Required** |
| **Pieces**<br>`pieces`{#assemblylayout-pieces} | The pieces that go on from the doors of those that stand already. A site that has no room for the min of one of them is not placed. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Caps**<br>`caps`{#assemblylayout-caps} | Pieces with a door that close the doors nothing goes on from. Empty fills those doors with blocks of the object, as does a door none of them fits. | List. Each entry: [objects to choose from](#layoutpiece) | Empty |
| **Count**<br>`count`{#assemblylayout-count} | How many pieces it has, the start included and the caps left out. | [Number, range or curve](/iris/studio/settings/values#numbers), 1 to 256 | `[6, 10]` |
| **Buried**<br>`buried`{#assemblylayout-buried} | Whether the pieces lie under the ground. Those with a sink still stand on the surface, so a start with a cellar leads down to the others. | `true` or `false` | `false` |
| **Open corners**<br>`openCorners`{#assemblylayout-openCorners} | How many of the four lowest corners of a buried start lie in a cave. A place with fewer or more stays empty, and nothing closes the walls where they meet the cave. 0 keeps the structure out of caves. | [Number, range or curve](/iris/studio/settings/values#numbers), 0 to 4 | `0` |
| **Depth**<br>`depth`{#assemblylayout-depth} | How far under the ground the floor of a buried start is, in blocks. It lies deeper where cover asks for more. A placement with the anchor `HEIGHT_BAND` uses its own height instead. | [Number, range or curve](/iris/studio/settings/values#numbers), 4 to 64 | `[14, 18]` |
| **Cover**<br>`cover`{#assemblylayout-cover} | How much ground is left over every buried piece, in blocks. | Whole number, 1 to 32 | `3` |
| **Level land**<br>`levelLand`{#assemblylayout-levelLand} | Whether Iris levels the land for the pieces on the surface, and leaves out pieces where the land is too high or too low. When false, each piece takes its height from the one it goes on from, whatever the land is like, and the start stands on the ground at its middle. With the anchor `HEIGHT_BAND`, the placement gives the start its height, in the ground, above it or over water. Pieces with `followGround` keep to the ground either way. | `true` or `false` | `true` |
| **Dig**<br>`dig`{#assemblylayout-dig} | Whether the ground is dug out wherever a piece leaves its box free. Off digs only what its doors lead into and what its walls enclose. | `true` or `false` | `false` |

## Values to choose from {#choices}

### Compound, Outline {#values-compoundoutline}

Used by [Compound: Outline](#compoundlayout-outline).

| Value | What it does |
|---|---|
| `RECTANGLE` | Four straight sides with square corners. |
| `ROUNDED` | Many short sides around a circle or an oval. |
| `FITTED` | Follows the land: around the top of a hill, or long and narrow along a slope. |

### Door of an object, Side {#values-doorside}

Used by [Door of an object: Side](#objectdoor-side).

| Value | What it does |
|---|---|
| `NORTH` | The back. |
| `EAST` | To the right for someone who looks at the front. |
| `SOUTH` | The front. |
| `WEST` | To the left for someone who looks at the front. |
| `UP` | The top. The opening lies flat, and another piece stands on it. |
| `DOWN` | The bottom. The opening lies flat, and another piece hangs under it. |

### Contents of a dungeon, Area {#values-dungeonarea}

Used by [Contents of a dungeon: Area](#dungeoncontent-area).

| Value | What it does |
|---|---|
| `ROOMS` | Every room the dungeon builds itself, except the end room. |
| `END` | The end room. |
| `CORRIDORS` | The corridors. |

### Room of a dungeon, Ceiling {#values-dungeonceiling}

Used by [Room of a dungeon: Ceiling](#dungeonroom-ceiling).

| Value | What it does |
|---|---|
| `FLAT` | Level from wall to wall. |
| `VAULT` | A round vault from one side to the other, along the way one walks in. At the end of an `APSE` it closes in half a dome. |
| `DOME` | A dome over the middle of the room. |
| `BEAMS` | Level, with timber beams across. |
| `ROCK` | Uneven rock that hangs down in places. |

### Corridors, Style {#values-dungeoncorridorstyle}

Used by [Corridors: Style](#dungeoncorridor-style).

| Value | What it does |
|---|---|
| `VAULT` | Paved and walled, with a vaulted ceiling and ribs. |
| `TUNNEL` | Dug through the rock with uneven walls, held up by timber. Only where a cave opens beside it is it closed with the theme's wall. |
| `BURROW` | Dug by an animal: round, soft and uneven, without ribs or timber, and lined with the theme's wall, floor and ceiling. |
| `CANAL` | Vaulted, with a channel of fluid down the middle, a walk to either side and small bridges. Stairs have no channel. |
| `CHASM` | Vaulted, but where there is room it comes out on a bridge over a deep cleft in the rock, with a ladder back up. The role rock gives the walls of the cleft, or it is bare. |

### Room of a dungeon, Shape {#values-dungeonroomshape}

Used by [Room of a dungeon: Shape](#dungeonroom-shape).

| Value | What it does |
|---|---|
| `RECTANGLE` | Straight walls all around. |
| `ROUND` | A round room. |
| `CROSS` | Two halls that cross in the middle. |
| `HALL` | A long hall with a row of pillars down each side. |
| `OCTAGON` | Eight sides: a room with its corners cut off. |
| `APSE` | A hall whose far end is a half circle, with a row of pillars down each side. No corridor leads out of that end. |
| `RING` | A round walk around a massive core. It takes at least 9 blocks each way; a smaller one is a plain round room. |
| `CAVERN` | A grown cave: its outline, its ceiling and its ground are uneven, and the ground is level where people walk through. |
| `LABYRINTH` | A maze that fills the room, walls up to the ceiling: one way through and many dead ends. A large one has a clearing in its middle. The role maze gives its walls. Its far end is never raised. |

### Entrance of a dungeon, Way {#values-dungeonway}

Used by [Entrance of a dungeon: Way](#dungeonentrance-way).

| Value | What it does |
|---|---|
| `STAIRS` | Stairs down from the surface. |
| `SHAFT` | A shaft with a ladder down from the surface. |
| `NONE` | Nothing shows at the surface. The first room opens into a cave when one is near, and stays sealed otherwise. |

### Compound, Main place {#values-mainplace}

Used by [Compound: Main place](#compoundlayout-mainPlace).

| Value | What it does |
|---|---|
| `HIGH_GROUND` | On the highest ground inside the wall that is level enough for it. |
| `OPPOSITE_GATE` | Against the wall across from the gate. |

### Site, Facing {#values-sitefacing}

Used by [Site: Facing](#sitelayout-facing).

| Value | What it does |
|---|---|
| `CENTER` | To the middle of the site, or to the avenue of an `AXIS` site. |
| `OUTWARD` | Away from the middle of the site, or from the avenue of an `AXIS` site. |
| `AXIS` | All the same way, to the entrance. |
| `RANDOM` | Each its own way. |

### Compound, Ground {#values-siteground}

Used by [Compound: Ground](#compoundlayout-ground), [Site: Ground](#sitelayout-ground).

| Value | What it does |
|---|---|
| `FOLLOW` | Leaves the land as it is and gives every object its own small level patch. |
| `SMOOTH` | Evens out bumps and dips, and still follows the slope. |
| `LEVEL` | Cuts and fills the whole site to one height. |
| `KEEP` | Leaves the land and its plants as they are and sets the objects into it, into water too. What is empty in an object stays land; cave air in an object and what a procedural object clears dig the land out, so rooms and shafts stay open. Height, `maxSlope`, biome and caves are judged only where an object stands in the ground, so the rest of it may reach over cliffs, rivers and other biomes. Use it for single huge things, such as a colossus of rock, whose foot goes deep enough into the ground for the slope. It takes no path, floor, fence or doors, and only a site can have it. |

### Site, Pattern {#values-sitepattern}

Used by [Site: Pattern](#sitelayout-pattern).

| Value | What it does |
|---|---|
| `RING` | In a circle, or several circles inside each other. |
| `GRID` | In rows and columns, on both sides of a path that runs from the entrance to the center object. |
| `AXIS` | In two rows along an avenue that runs from the entrance to the center object. |
| `SCATTER` | Loosely around the middle. |

### Defensive wall, Battlements {#values-wallbattlements}

Used by [Defensive wall: Battlements](#layoutwall-battlements).

| Value | What it does |
|---|---|
| `NONE` | A plain ledge. |
| `SQUARE` | Raised pieces with gaps in between. |
| `POINTED` | Raised pieces that end in a point. |
| `SPIKED` | Raised pieces with spikes of the theme's finial on them. |

### Defensive wall, Kind {#values-wallkind}

Used by [Defensive wall: Kind](#layoutwall-kind).

| Value | What it does |
|---|---|
| `STONE` | Masonry with a walk on top. |
| `PALISADE` | Pointed timber stakes with a plank walk behind them. |

### Towers, Shape {#values-walltowershape}

Used by [Towers: Shape](#walltowers-shape).

| Value | What it does |
|---|---|
| `ROUND` | Round. |
| `SQUARE` | Square, along the wall. |
| `NONE` | No towers. |
