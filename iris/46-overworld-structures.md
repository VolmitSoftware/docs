---
title: "Built-In Pack Structures"
description: "The towns, castles, ruins, sites and dungeons that generate in the built-in Overworld and Underworld packs, and where to find them"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris, overworld, underworld, structures"
editor: markdown
dateCreated: 2026-12-23T06:00:00.000Z
---
The built-in Overworld and Underworld packs generate the structures below, under the same keys and in the same regions and biomes. [Fortresses and bastions](#fortresses-and-bastions) are in Underworld only, four of the [building styles](#building-styles) and the [oddities](#oddities) in Overworld only. Every key starts with `generated/`, and every one is a [generated structure](/iris/21c-generated-structures), laid out a little differently each time. Wrecks, ruins and palaces [in the sea](#in-the-sea) are objects of the sea biomes. The tables describe the materials of Overworld; see [In Underworld](#in-underworld) for the other pack. To change one or to build your own, see [Generated structures](/iris/studio/63b-generated-structures) in the Iris Studio guide.

No two sites are the same age. Stone circles, graveyards, temples, camps and wells stand anywhere between well kept and nearly gone, overgrown with moss and vines where they are old. Places with people in them are whole, with a worn corner here and there.

## See one in the game

To travel to the nearest one that belongs to your world, use its key with `goto`:

```none
/iris goto structure generated/town/plains-town
```

Iris looks within 1,024 chunks of you, for two minutes at most, and teleports you to the nearest one it has found by then. If there is none, it says so.

To build one where you stand, in any region:

| Platform | Command |
|----------|---------|
| Bukkit | `/iris structure place overworld generated/town/plains-town` |
| Fabric, Forge, NeoForge | `/iris structure place generated/town/plains-town` |

In an Underworld, write `underworld` in place of `overworld` in the Bukkit command.

If the ground does not suit the structure, the answer names the reason, such as a slope that is too steep or too much water. `/iris object undo` takes the structure away again.

## Regions and groups of biomes

The tables name [regions](/iris/12-regions), single biomes, and these groups of biomes:

| Group | Biomes |
|-------|--------|
| Hot deserts | `hot/desert-dunes`, `hot/desert-dunes-red`, `hot/mountain-cliffs`, `hot/mountain-middle`, `hot/mountain-plains`, `hot/oasis`, `hot/small-valley` |
| Hot, outside the deserts | The rest of the Hot region, such as savanna and mesa |
| Cherry groves | Temperate: `temperate/cherry-blossom-forest`, `temperate/osaka-red-forest`, `temperate/osaka-violet-forest`, `temperate/sakura-forest`, `vanilla/cherry_grove`<br>Forests: `temperate/osaka-red-forest` |
| Pale woods | `mountain/pale-oak-highlands`, `temperate/pale-denmyre`, `temperate/pale-oak-forest` |
| Magic forests | `temperate/reaching-forest`, `temperate/reaching-forest-violet`, `tundra/ether`, `tundra/ether-extended`, `tundra/magic-forest`, `tundra/magic-forest-extended` |
| Northern woods | `mountain/cute_cliffs+`, `mountain/mountain`, `mountain/mountain-extended`, `tundra/forest`, `tundra/forest-extended-cliffs`, `tundra/redwood-extended-cliffs`, `tundra/redwood-forest`, `vanilla/old_growth_pine_taiga`, `vanilla/windswept_forest`, and the autumn woods with a key in `tundra/` |
| Autumn woods | `temperate/golden-poplar-grove`, `tundra/amber-poplar-forest`, `tundra/autumn`, `tundra/autumn-extended`, `tundra/russet-poplar-woods` |
| Harvest woods | The autumn woods, `mountain/forest`, `tundra/bonsai-forest`, `tundra/forest`, `tundra/forest-extended-cliffs`, `tundra/redwood-extended-cliffs`, `tundra/redwood-forest`, `tundra/sequia-redwoods`, `tundra/sequia-redwoods-extended`, `tundra/taiga`, `tundra/taiga-extended`, `vanilla/old_growth_pine_taiga` |
| Temperate woods | `temperate/birch-denmyre`, `temperate/birch-forest`, `temperate/birch-forest-extended`, `temperate/birch-thin`, `temperate/combo-forest`, `temperate/combo-forest-extended`, `temperate/golden-poplar-grove`, `temperate/longtree-forest`, `temperate/longtree-forest-extended`, `temperate/oak-denmyre`, `temperate/oak-forest`, `temperate/oak-forest-extended`, `temperate/oak-forest-flat` |
| Estranged swamps | `estranged/mistveil-swamp`, `estranged/stiltroot-shallows`, `estranged/taxodium`, `estranged/weeping-mire` |
| Volcanic land | `tropical/volcanic-plains`, `tropical/volcanoes` |

"Hot" alone means the whole region. In the tables of camps, stone circles, graveyards, temples, farms, hamlets, towns, castles and monasteries, the cherry groves, the pale woods, the magic forests and the northern woods of Forests and Temperate have entries of their own. "Forests", "Temperate" and "Tundra" there mean the rest of these regions. "Temperate, outside the woods" leaves out the temperate woods as well. In all other tables, such as those of the ruined towns and the forts, a region is the whole region.

Magnetics and Prismatics have no towns, castles, camps, graveyards or old places. Shattered gates stand there, and the [deep places](#deep-places) and crystal vaults lie under the ground.

A few biomes differ from the rest of their region:

- The northern woods have the hamlets, towns and sites of Tundra, in whatever region they lie. Their castles are those of the region. `tundra/autumn` and `tundra/forest`, which belong to both Forests and Tundra, have the castles of both.
- `tundra/redwood-forest` belongs to both as well, and has the dungeons and deep places of Forests in Tundra too.
- Hamlets, castles and open towns are [pagoda places](#pagoda-places) in the cherry groves and [storybook places](#storybook-places) in the magic forests. In the pale woods they are [crooked](#crooked-places), with a hamlet of white walls here and there.
- `tundra/frosted-peaks`, `tundra/frosted-peaks-extended` and `vanilla/jagged_peaks` are snowy and have the buildings and sites of Frozen. Crypts, dungeons and mines are those of their own region.
- The Fallen Lands have graveyards, haunted manors, abandoned hamlets, worn castles, crypts and three of the dungeons, but no towns and no forts. The [great hands](#great-hands) and the giant bones stand only there.
- In Estranged, hamlets, towns and castles are [crooked](#crooked-places) or in ruins, and forts are ruins.
- In `temperate/roughplains`, hamlets, towns and castles are ruins. In volcanic land, towns and castles are ruins, and a stone circle of blackstone stands in place of a hamlet.

## How far apart they are

Distances are in chunks. Each row is counted on its own. Where the ground does not suit a structure, Iris [looks for another spot](/iris/18-structures-overview#when-the-land-has-no-place) close by, so nearly every place is taken.

| Structures | One about every | Never closer than |
|------------|-----------------|-------------------|
| Old places in Forests, Hot, Swamp and Temperate | 16 | 7 |
| Old places elsewhere | 22 | 9 |
| Great hands on land, in The Fallen Lands | 22 | 11 |
| Buried caches, stranded ships | 28 | 12 |
| The two hands that reach for each other, in The Fallen Lands | 36 | 18 |
| Sunless mines | 39 | 17 |
| Great hands in the sea, in The Fallen Lands | 40 | 20 |
| Silent cities | 47 | 20 |
| Camps, stone circles, henges, graveyards, temples and shrines, fairy rings | 50 | 21 |
| Old places in Estranged | 51 | 22 |
| Wells | 64 | 28 |
| Lost mines | 66 | 28 |
| Bog huts | 74 | 31 |
| Giant bones | 76 | 33 |
| Fortresses and sea fortresses, in Underworld | 77 | 33 |
| Desert pyramids | 78 | 34 |
| Shattered gates | 81 | 35 |
| Mines | 95 | 41 |
| Farms, lodges and inns, haunted manors, abandoned hamlets | 97 | 42 |
| Proving halls | 98 | 42 |
| Shattered gates in Frozen, Hot and Terralost | 98 | 42 |
| Castles and monasteries in the hot deserts | 99 | 42 |
| Jungle pyramids | 103 | 44 |
| Bastions, in Underworld | 104 | 45 |
| Snow houses | 113 | 48 |
| Black towers | 119 | 51 |
| Hamlets | 123 | 53 |
| Fairs, webbed hamlets and other [oddities](#oddities), in Overworld | 136 | 58 |
| Raider outposts | 151 | 65 |
| Crypts | 153 | 65 |
| Buried streets | 158 | 68 |
| Buried streets in Frozen, Hot and Terralost | 160 | 69 |
| Dark mansions | 168 | 72 |
| Ruined towns | 175 | 75 |
| Castles and monasteries | 191 | 82 |
| Buried keeps | 192 | 83 |
| Forts and stockades | 198 | 85 |
| Dungeons | 200 | 86 |
| Walled towns, and pagoda towns | 238 | 102 |
| Towns | 340 | 146 |

Structures that look alike keep apart as well, whatever their row: a hamlet stands farther from the next hamlet than from a mill or a graveyard. A ruined town counts as a ruin, a henge as a stone circle, a crypt as a graveyard and a stockade as a fort. [Structures that look alike](/iris/18-structures-overview#structures-that-look-alike) explains the rule.

Large structures also keep clear of each other, whatever their kind. Between the centres of two towns, forts, castles or monasteries lie at least 400 blocks. To a dark mansion it is 300 blocks, to a hamlet, a haunted manor or a pyramid 250, to a raider outpost 200, and between two great hands 260 blocks.

Domed towns count as towns, and in the hot deserts also as walled towns. In The Fallen Lands, `fallen-bone-pit` takes turns with the crypts. Haunted manors take turns with crooked ruins.

## Camps

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/camp/desert-camp` | Tents and stores around a campfire, with a chest | Hot |
| `generated/camp/plains-camp` | Tents and stores around a campfire, with a chest | Estranged, Forests, Frozen, Swamp, Temperate, Tropical, Tundra, cherry groves, northern woods, pale woods |
| `generated/camp/carnival-camp` | Wagons and tents of a travelling fair around a dead fire | Temperate, outside the woods |
| `generated/camp/webbed-woodcutters` | A woodcutters' camp grown over with cobwebs | Swamp, pale woods |

## Stone circles and henges

A stone circle is a ring of standing stones around an altar, some of them fallen. A henge adds trilithons: two upright stones with a third across the top.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/stone-circle/dark-stone-circle` | A stone circle of blackstone | Estranged, Terralost, volcanic land |
| `generated/stone-circle/frozen-stone-circle` | A stone circle of pale stone bricks and diorite | Frozen |
| `generated/stone-circle/northern-stone-circle` | A stone circle of deepslate | Tundra, northern woods |
| `generated/stone-circle/plains-stone-circle` | A stone circle of grey stone | Forests, Temperate, cherry groves, magic forests, pale woods |
| `generated/stone-circle/savanna-stone-circle` | A stone circle of granite or red sandstone | Hot, outside the deserts |
| `generated/stone-circle/swamp-stone-circle` | A stone circle of mossy stone or mud bricks | Swamp, Tropical, The Fallen Lands |
| `generated/henge/northern-henge` | A henge of deepslate | Tundra, northern woods |
| `generated/henge/plains-henge` | A henge of grey stone or of weathered andesite and diorite | Estranged, Forests, Temperate, cherry groves, magic forests, pale woods |

## Graveyards

A path runs between the rows to a mausoleum or a monument, or to a chapel in `plains-graveyard` and `northern-graveyard`.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/graveyard/dark-graveyard` | Rows of blackstone headstones and tombs, fenced in, with dead trees | Estranged, Terralost |
| `generated/graveyard/desert-graveyard` | Rows of sandstone headstones and tombs, fenced in | Hot |
| `generated/graveyard/northern-graveyard` | Rows of deepslate headstones and tombs, fenced in, with dead trees | Frozen, Tundra, northern woods |
| `generated/graveyard/plains-graveyard` | Rows of grey headstones and tombs, fenced in, with dead trees | Forests, Temperate, cherry groves, pale woods |
| `generated/graveyard/swamp-graveyard` | Rows of mossy or mud brick headstones and tombs, fenced in, with dead trees | Swamp, The Fallen Lands |

## Temples

Old holy places, long left alone. Each stands on the land as it is, with a few graves, boulders, wall stubs or a cold camp around it. Outside the desert, the remains of a trail lead to it. Every kind has six shapes, and one of them is chosen for each place. Most have a chamber or a cellar to go into, and candles, lanterns or a campfire burn there.

![Four temples: a mud brick building beside a stream in orange badlands, an overgrown shrine on stilts in a stone pool, broken dry stone cells with a lantern in the snow, and a shrine under an oak behind a mossy wall](https://media.volmitsoftware.com/iris-assets/structures/temples.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/temple/desert-temple` | A court of mud brick, a roof just above the ground, a shrine under a rock ledge, a leaning mud tower, a dry well or a row of mud rooms | Hot deserts |
| `generated/temple/jungle-temple` | Split steps with a chamber below, a gate held by roots, a sunken basin, a mossy hall, a mound with a vault or a shrine on stilts | Tropical |
| `generated/temple/mountain-temple` | Dry-stone cells, an altar between boulders, a hermit's hut, a cairn with a chamber, a refuge or a bent wall against the wind | Frozen, Terralost, Tundra, northern woods |
| `generated/temple/plains-temple` | A shrine under an old oak, a spring house, a turf shrine, a pilgrims' shelter, a hollow oak or a walled grove | Estranged, Forests, Temperate, magic forests, pale woods |

## Farms, lodges and inns

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/farmstead/croft-farmstead` | A croft with byres, a well and kale yards | Temperate, outside the woods |
| `generated/farmstead/lone-burrow` | A single burrow with an orchard, hives and a pond | Temperate, outside the woods |
| `generated/broch/croft-broch` | A round tower of dry stone with huts and sheepfolds at its foot | Temperate, outside the woods |
| `generated/wayside/guild-wayside` | Two or three tall houses beside the road, such as an inn or a smithy, with gardens and fields | Forests, Temperate |
| `generated/lodge/hunting-lodge` | A great log lodge with a bath house, a store house and drying racks | Tundra, northern woods |
| `generated/lodge/lone-cabin` | A cabin, a trapper's hut or a lookout in the woods | Tundra, northern woods |

They take turns with each other and with the abandoned hamlets of these styles.

## Old places

Small things that people have left behind: a ruin, a watchtower without a roof, a farm that has fallen in, a well, a mill, a camp, a grave. They are the most common structures. Some are a few years old, others only a ring of stones in the grass. Houses, watchtowers, caches and the two ruins of the desert may hold a chest or a barrel with loot. They keep to even, dry ground and never stand inside another structure.

In this table the pale woods include `frozen/pale-pines`. The snowy peaks of Tundra have the same old places as Frozen, and `terralost/ancient-sands` the same as Hot. `temperate/roughplains` has fewer kinds than the rest of Temperate.

![Four old places: a mossy watchtower without a roof, a farm with two fallen-in houses, three standing stones on a meadow, and a white windmill with torn sails](https://media.volmitsoftware.com/iris-assets/structures/old-places.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/ruin/house-ruins` | What is left of a house or two: walls, corners, a doorway | Everywhere except Estranged, Frozen, Hot and volcanic land |
| `generated/pillars/old-pillars` | Pillars, an arch or a colonnade, some of them fallen | Everywhere except Estranged, Frozen and Hot |
| `generated/pillars/snowed-pillars` | The same in pale, frosted stone | Frozen |
| `generated/pillars/sand-pillars` | The same in sandstone | Hot |
| `generated/watchtower/old-watchtower` | A lone watchtower, from one that lacks its roof to a ring of stones | Everywhere except Frozen, Hot, Mushroom and cherry groves |
| `generated/watchtower/snowed-watchtower` | The same in the snow | Frozen |
| `generated/ruin/fallen-watchtower` | A watchtower that has fallen over | Everywhere except Frozen, Hot and Tropical |
| `generated/well/old-well` | A crumbling well | Everywhere except Frozen, Hot, Terralost and volcanic land |
| `generated/lost-farm/plains-lost-farm` | A farmhouse or a barn that has fallen in, with carts and pens | Forests, Temperate, cherry groves |
| `generated/lost-farm/northern-lost-farm` | The same of cobblestone and spruce | Estranged, Swamp, Tundra |
| `generated/lost-farm/frozen-lost-farm` | The same under snow | Frozen |
| `generated/lost-farm/jungle-lost-farm` | The same of mossy stone and bamboo | Tropical |
| `generated/lost-farm/savanna-lost-farm` | The same of white terracotta and acacia | Hot |
| `generated/ruined-farmstead/croft-ruined-farmstead` | A croft, a kirk or a round tower that has fallen in | Temperate |
| `generated/ruin/old-burrow` | A burrow that nobody lives in any more | Temperate |
| `generated/lodge/old-cabin` | A log cabin, a hut or a lookout left to the weather | Forests, Tundra |
| `generated/mill/old-mill` | A windmill with torn sails | Forests, Temperate |
| `generated/camp/lone-camp` | A tent or a lean-to that nobody came back to | Estranged, Forests, Mushroom, Swamp, Temperate, Tundra |
| `generated/camp/jungle-camp` | A lean-to in the jungle | Tropical |
| `generated/camp/snowbound-camp` | A camp under snow | Frozen |
| `generated/camp/prospector-camp` | A prospector's camp | Hot |
| `generated/camp/blossom-rest` | A resting place under the cherry trees | Cherry groves |
| `generated/cache/supply-cache` | Crates and barrels, some broken open | Forests, Frozen, Swamp, Temperate, Terralost, Tundra, cherry groves, pale woods, volcanic land |
| `generated/cache/desert-cache`, `jungle-cache` | The same in the desert and in the jungle | Hot; Tropical |
| `generated/cart/broken-cart` | A cart that broke down on the way | Everywhere except Terralost, pale woods and volcanic land |
| `generated/cairn/old-cairn` | A pile of stones that marked a way | Estranged, Forests, Mushroom, Temperate, Terralost, Tundra, cherry groves, pale woods, volcanic land |
| `generated/cairn/snowed-cairn` | The same under snow | Frozen |
| `generated/graveyard/old-graves`, `snowed-graves`, `pallid-graves` | One to seven graves without a fence | Everywhere except Hot, Terralost and volcanic land |
| `generated/graveyard/chapel-ruins` | A ruined chapel with a few graves | Estranged, Forests, Swamp, Temperate, The Fallen Lands |
| `generated/gibbet/old-gibbet`, `pallid-gibbet` | A gibbet beside the road, with graves | Estranged, Forests, Hot, Swamp, Temperate, Terralost, Tundra, pale woods, volcanic land, The Fallen Lands |
| `generated/bones/overgrown-bones` | The bones of an animal in the grass | Hot, Terralost, volcanic land |
| `generated/menhir/old-menhir` | A single standing stone, a dolmen or a small ring of stones | Forests, Temperate, Tundra |
| `generated/menhir/grey-menhir` | A great standing stone, or two stones with a third on top, with others fallen beside them | Forests, Temperate, Tundra |
| `generated/menhir/mossy-menhir` | The same of mossy stone | Mushroom, Swamp, Tropical, The Fallen Lands |
| `generated/menhir/sand-menhir` | The same of sandstone | Hot |
| `generated/menhir/frozen-menhir` | The same of pale stone | Frozen |
| `generated/menhir/pale-menhir` | The same of weathered andesite and diorite | Cherry groves, pale woods, `temperate/roughplains` |
| `generated/menhir/dark-menhir` | The same of blackstone | Terralost, volcanic land |
| `generated/menhir/fallen-stones` | Standing stones that have fallen over | Frozen |
| `generated/crooked-ruin/crooked-ruin` | A leaning crooked house without a roof | Estranged, Swamp, Terralost, pale woods, The Fallen Lands |
| `generated/domed-ruin/domed-ruin` | A clay house with a broken dome | Hot |
| `generated/ruin/buried-caravanserai` | A caravanserai under a dune | Hot |
| `generated/ruin/fallen-granary` | Mud granaries that have fallen in, half buried in red sand | Hot |
| `generated/ruin/jungle-court-stone` | A weathered stone of an old court, sometimes a fallen watchtower instead | Tropical |
| `generated/fallen-toadstool/fallen-toadstool` | A toadstool house that has rotted and tipped over | Mushroom |
| `generated/temple/roadside-shrine` | A small wooden shrine beside the road | Cherry groves |
| `generated/ruin/carnival-stray` | A lost wagon or a ride of the [fair](#oddities) | Temperate |
| `generated/ruin/webbed-lone-house` | One house of the [webbed hamlet](#oddities) | Swamp, pale woods without `frozen/pale-pines` |
| `generated/ruin/drowned-homestead` | One [drowned house](#oddities) with a landed boat | Swamp. In the Estranged swamps it takes turns with the camps |

## Building styles

Hamlets and towns of the same land do not all look alike. Next to the white walls with dark timber, the longhouses of Tundra and the towns of dressed stone there are four more styles, all of them in Overworld only:

- **Crofts**, in open Temperate land: low, thick walls of field stone, thatch and turf on the roofs, dry stone walls, sheepfolds and kale yards.
- **Merchant towns**, in Temperate and Forests: tall timber houses on stone ground floors, each storey wider than the one below, with a market hall, a guild hall and arcades. Their keys start with `guild`.
- **Burrows**, in open Temperate land: homes dug into grassy mounds, with round doors, chimney pots in the grass and terraced gardens.
- **Log lodges**, in Tundra and the northern woods: heavy log houses under steep shingle roofs, store houses on posts, a hall with stacked roofs and bath houses.

![A croft town: a thatched mill beside a turf roof, and a round stone tower in front of low houses with thatch](https://media.volmitsoftware.com/iris-assets/structures/crofts.webp)

![A merchant town: the market hall on its stone posts, with tall timber houses under slate and red roofs around it](https://media.volmitsoftware.com/iris-assets/structures/merchant-town.webp)

![A burrow town: homes under grass with a round teal door, lit windows and a stone chimney pot in the grass](https://media.volmitsoftware.com/iris-assets/structures/burrows.webp)

![A lodge town: the great lodge with its tall stone chimney, and the hall with stacked roofs and a spire between log houses](https://media.volmitsoftware.com/iris-assets/structures/lodges.webp)

Crooked, toadstool, storybook, domed and pagoda places keep to their own land, whatever their size.

## Hamlets

A hamlet is a few cottages, farmhouses and barns around a well, with gardens and fields. Some have a windmill.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/hamlet/abandoned-hamlet` | A hamlet in ruins with overgrown fields | Estranged, Forests, temperate woods, `temperate/roughplains`, The Fallen Lands |
| `generated/hamlet/croft-hamlet` | A few crofts with a bell, sheepfolds, peat stacks and kale yards | Temperate, outside the woods |
| `generated/hamlet/croft-abandoned-hamlet` | The same, fallen in | Temperate, outside the woods |
| `generated/hamlet/guild-hamlet` | Tall timber houses with a bakery, a smithy, a stable and fields | Forests, Temperate |
| `generated/hamlet/guild-abandoned-hamlet` | The same, fallen in | Forests, temperate woods, `temperate/roughplains` |
| `generated/hamlet/burrow-hamlet` | Burrows along a few lanes, with a mill, ponds and gardens | Temperate, outside the woods |
| `generated/hamlet/abandoned-burrow-hamlet` | The same, fallen in | Temperate, outside the woods |
| `generated/hamlet/lodge-hamlet` | Log houses around a fire ring, with a hall, a bath house and a lookout | Tundra, northern woods |
| `generated/hamlet/abandoned-lodge-hamlet` | The same, fallen in | Tundra, northern woods |
| `generated/hamlet/desert-hamlet` | A sandstone hamlet with wheat and cactus | Hot deserts |
| `generated/hamlet/frozen-hamlet` | Longhouses and cottages under snowy roofs, with potatoes, berries and animal pens | Frozen |
| `generated/hamlet/jungle-hamlet` | A hamlet of mossy stone and bamboo with melons, sugar cane and animal pens | Tropical |
| `generated/hamlet/northern-hamlet` | Longhouses and cottages of cobblestone and spruce, with grain, potatoes and animal pens | Tundra, northern woods |
| `generated/hamlet/plains-hamlet` | A hamlet of white walls and dark timber with wheat, carrots, beetroots and animal pens | Forests, Temperate, pale woods |
| `generated/hamlet/savanna-hamlet` | A hamlet of white terracotta and acacia with wheat and animal pens | Hot, outside the deserts |

## Towns

A town has townhouses, cottages, an inn, a chapel and a smithy around a square, with street lamps, market stalls, gardens and fields. Some also have a library, a stable, a warehouse or a watchtower.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/town/desert-town` | A sandstone town | Hot deserts |
| `generated/town/grand-town` | A rich town of dressed stone under dark prismarine roofs | Forests, Temperate |
| `generated/town/jungle-town` | A town of mossy stone and bamboo | Tropical |
| `generated/town/northern-town` | A town of cobblestone and spruce, with longhouses | Tundra, northern woods |
| `generated/town/croft-town` | A croft town with a kirk, an alehouse, a mill, a smithy and a round tower | Temperate, outside the woods |
| `generated/town/guild-town` | A crowded merchant town with a market hall, a guild hall, a dye house and rows of tall houses | Forests, Temperate |
| `generated/town/burrow-town` | A town in the hills with a great burrow, a moot hall, an inn, workshops and a market | Temperate, outside the woods |
| `generated/town/lodge-town` | A town of log houses with a great lodge, a stave hall and a bath house | Tundra, northern woods |
| `generated/town/plains-town` | A town of white walls and dark timber | Forests, Temperate |
| `generated/town/savanna-town` | A town of white terracotta and acacia | Hot, outside the deserts |
| `generated/walled-town/desert-walled-town` | A sandstone town inside a wall with towers and gates | Hot deserts |
| `generated/walled-town/jungle-walled-town` | A town of mossy stone and bamboo inside a wall | Tropical without `tropical/bamboo-forest` |
| `generated/walled-town/northern-walled-town` | A town of cobblestone and spruce inside a wall with towers and gates | All of Tundra |
| `generated/walled-town/plains-walled-town` | A town of white walls and dark timber inside a wall | All of Forests and Temperate without the cherry groves |
| `generated/walled-town/guild-walled-town` | A merchant town inside a wall with gate houses | All of Forests and Temperate without the cherry groves |

## Ruined towns

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/ruined-town/ruined-desert-town` | A sandstone town in ruins | Hot deserts |
| `generated/ruined-town/ruined-frozen-town` | A town in ruins under snow | Frozen |
| `generated/ruined-town/ruined-jungle-town` | A ruined town of mossy stone and bamboo | Tropical |
| `generated/ruined-town/ruined-northern-town` | A ruined town of cobblestone and spruce | Tundra |
| `generated/ruined-town/ruined-plains-town` | A ruined town of white walls and dark timber | Estranged, Forests, Temperate |
| `generated/ruined-walled-town/ruined-desert-walled-town` | A sandstone town and its wall in ruins | Hot deserts |
| `generated/ruined-walled-town/ruined-jungle-walled-town` | A town of mossy stone and bamboo and its wall in ruins | Tropical |
| `generated/ruined-walled-town/ruined-northern-walled-town` | A town of cobblestone and spruce and its wall in ruins | Tundra, `vanilla/jagged_peaks` |
| `generated/ruined-walled-town/ruined-plains-walled-town` | A town of white walls and dark timber and its wall in ruins | Forests, Temperate |

## Stockades and forts

A stockade is a longhouse, a stable, a smithy and a few cottages inside a timber palisade. A fort has a watchtower, barracks, a stable and a smithy around a well, inside a wall with towers and a gate.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/stockade/northern-stockade` | A stockade of cobblestone and spruce | Frozen, Tundra |
| `generated/stockade/plains-stockade` | A stockade of white walls and dark timber | Forests, Temperate without `temperate/roughplains` and `vanilla/cherry_grove` |
| `generated/fort/desert-fort` | A sandstone fort | Hot deserts |
| `generated/fort/savanna-fort` | A mud brick fort | Hot, outside the deserts |
| `generated/ruined-fort/ruined-desert-fort` | A sandstone fort in ruins | Hot deserts |
| `generated/ruined-fort/ruined-jungle-fort` | A mossy stone brick fort in ruins | Tropical |
| `generated/ruined-fort/ruined-northern-fort` | A cobblestone fort in ruins | Frozen, Terralost, Tundra |
| `generated/ruined-fort/ruined-plains-fort` | A stone brick fort in ruins | Estranged, Forests, Temperate |
| `generated/ruined-fort/ruined-savanna-fort` | A mud brick fort in ruins | Hot, outside the deserts |

## Castles

A castle has a keep on its highest ground and a great hall, barracks, a stable, a smithy and cottages below it. The wall, with its towers and gate, follows the land. In this table and the next one, Forests and Temperate include their northern woods.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/desert-castle` | A sandstone castle | Hot deserts |
| `generated/castle/frozen-castle` | A stone brick castle under snowy roofs | Frozen |
| `generated/castle/northern-castle` | A cobblestone castle under dark oak roofs | Tundra |
| `generated/castle/plains-castle` | A stone brick castle under deepslate roofs, with a moat where the ground is level enough | Forests, Temperate |
| `generated/great-castle/great-castle` | A castle of dressed stone under dark prismarine roofs, with a chapel, a second wall around the keep, and a moat where the ground is level enough | Forests, Temperate |
| `generated/worn-castle/worn-desert-castle` | A sandstone castle in ruins | Hot deserts |
| `generated/worn-castle/worn-grand-castle` | A castle of dressed stone in ruins | Estranged, Terralost, The Fallen Lands |
| `generated/worn-castle/worn-jungle-castle` | A mossy stone brick castle in ruins | Tropical |
| `generated/worn-castle/worn-northern-castle` | A cobblestone castle in ruins | Frozen, Tundra |
| `generated/worn-castle/worn-plains-castle` | A stone brick castle in ruins | Forests, Temperate |

## Monasteries

A monastery has a chapel, a dining hall, dormitories, a library and a barn around a cloister garden, inside a low wall.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/monastery/desert-monastery` | A sandstone monastery | Hot deserts |
| `generated/monastery/northern-monastery` | A cobblestone monastery under dark oak roofs | Frozen, Tundra |
| `generated/monastery/plains-monastery` | A stone brick monastery under deepslate roofs | Forests, Temperate |
| `generated/monastery/ruined-monastery` | A stone brick monastery in ruins | Forests, Temperate, Terralost |

## Crooked places

Tall, narrow houses stand straight or lean out over the street. The steep roofs can bend even where the walls are straight. Between them stand spiral trees, lantern posts, pumpkin fields and iron fences. The walls are grey, purple, green or striped in black and white.

In `procedural/buildings/crooked/`, open `big-house.json`, `tall-house.json` or `haunted-house.json`. Iris draws the footprint, floors and roof for each variant and fits rooms from `snippet/procedural-room/crooked/` inside. Change the [wall lean, roof and furniture in Studio](/iris/studio/63b-generated-structures#vary-the-lean-roof-and-furniture) or set the [params in the object](/iris/17c-procedural-buildings#crooked-and-curved-walls).

![A crooked town with a clock tower and a crooked castle with a moat](https://media.volmitsoftware.com/iris-assets/structures/crooked.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/crooked-castle` | A castle of crooked towers with bent hats and spiked battlements around a yard, with a moat where the ground is level enough | Estranged, Swamp, Terralost, pale woods |
| `generated/graveyard/crooked-graveyard` | Rings of graves around a hill with a spiral top, inside iron spikes | Estranged, Swamp, Terralost, pale woods, The Fallen Lands |
| `generated/hamlet/crooked-hamlet` | A few crooked houses with dead gardens and pumpkin fields, some with a witch hut on stilts | Estranged, Swamp, pale woods |
| `generated/manor/haunted-manor` | A haunted house behind an iron fence, with tombs, a swing, a broken wagon, thorns and lantern posts | Estranged, Swamp, Terralost, pale woods, The Fallen Lands |
| `generated/town/crooked-town` | A crooked town with a clock tower, an inn, a chapel, a coffin maker and churchyards | Estranged, Swamp, pale woods |

No villagers live here. Witches and vindicators do, with an evoker as the master of the larger places, and undead in the cellars.

## Toadstool places

Houses in giant toadstools: pale stems with round doors and windows, under red or brown caps with pale spots. Glowing toadstools have teal, crimson or purple caps with spots that give light.

![A toadstool castle with mushroom caps on its towers and a moat](https://media.volmitsoftware.com/iris-assets/structures/toadstool.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/glowing-toadstool-castle` | A castle of glowing toadstools inside a wall with capped towers, with a moat where the ground is level enough | Mushroom |
| `generated/castle/toadstool-castle` | A castle of red and brown toadstools inside a wall with capped towers, with a moat where the ground is level enough | Mushroom |
| `generated/hamlet/glowing-toadstool-hamlet` | A few houses in glowing toadstools with mushroom gardens | Mushroom |
| `generated/hamlet/toadstool-hamlet` | A few toadstool houses with mushroom gardens and mooshrooms | Mushroom |
| `generated/stone-circle/fairy-ring` | A ring of large toadstools around a small stone | Mushroom |
| `generated/temple/elder-toadstool` | An avenue of toadstools and lamps, leading to a giant toadstool on pillars with a chest | Mushroom |
| `generated/town/glowing-toadstool-town` | A town of glowing toadstools with a mill and a witch house | Mushroom |
| `generated/town/toadstool-town` | A toadstool town with farms, a mill and a witch house | Mushroom |

Villagers live in the houses. A witch keeps the witch house, and another one the fairy ring.

## Storybook places

Cottages with sagging roofs of thatch, moss, red tiles or cherry blossom, round houses under bent pointed hats, chimneys of rough stone and houses built into small hills. Garden sheds and tulip beds stand between them.

![A storybook town with bent roofs, and a storybook castle with copper-green tower roofs](https://media.volmitsoftware.com/iris-assets/structures/storybook.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/storybook-castle` | A castle of sandstone, mossy stone or white walls, with bent pointed roofs on every tower and a moat where the ground is level enough | Magic forests |
| `generated/hamlet/storybook-hamlet` | A few storybook cottages with gardens and pumpkin fields | Magic forests |
| `generated/town/storybook-town` | A storybook town with a mill, a bakery and flower fields | Magic forests |

Villagers live in the hamlets, towns and castles. On Minecraft 26.3 and newer, some chairs have a cushion. `storybook-hamlet` also takes turns with the stone circles there, so even a small magic forest can have one.

## Domed places

Rounded clay houses stand close together, with coloured domes and slender upright towers that end in gold. Striped awnings shade the streets, and palms stand beside the fountains. The domes are turquoise, ruby or ivory.

Under `procedural/buildings/domed/`, the towers start with `bow` at `0`. Give it a range such as `[0, 12]` to let the shafts curve. The wall gate and wall tower also have `roof_bend`, which starts at `0`. These settings are independent of the Crooked houses.

![A walled domed town and a palace with upright towers](https://media.volmitsoftware.com/iris-assets/structures/domed.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/domed-palace` | A palace of domes and towers with gardens and fountains inside a wall, and often a treasure vault under the great hall | Hot |
| `generated/hamlet/domed-hamlet` | A few domed houses with awnings, palms and fields | Hot |
| `generated/temple/domed-shrine` | A domed hall in a worn, partly overgrown court, with lamps, palms and at most one fountain scattered around it | Hot |
| `generated/town/domed-town` | A domed town with markets, a bath house, an inn and stables, inside a wall with pointed battlements | Hot |

Villagers and wandering traders live here, with camels in the stables. On Minecraft 26.3 and newer, colored cushions lie around the low tables.

## Pagoda places

White houses between red or dark posts, with roofs stacked one over the other. The roof corners sweep up, and lanterns hang under them. The roofs are dark prismarine, slate or cherry.

![A walled pagoda town with a tall pagoda in the middle](https://media.volmitsoftware.com/iris-assets/structures/pagoda.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/pagoda-castle` | A castle with a tall keep and a great hall inside two walls, with a moat where the ground is level enough | Cherry groves, `tropical/bamboo-forest` |
| `generated/hamlet/pagoda-hamlet` | A few houses with rice fields, tea rows and orchards | Cherry groves, `tropical/bamboo-forest` |
| `generated/temple/pagoda-shrine` | A shrine hall in a worn, partly overgrown court, with stone lanterns, bonsai and boulders scattered around it | Cherry groves, `tropical/bamboo-forest` |
| `generated/town/pagoda-town` | A walled town around a tall pagoda, with tea houses, workshops, a training hall and gardens | Cherry groves, `tropical/bamboo-forest` |

Villagers live here, and iron golems guard the gates. Pandas, cats and parrots share the gardens. On Minecraft 26.3 and newer, the floor seats have cushions.

## Oddities

Four places in Overworld that are like nothing around them. They share one row in [How far apart they are](#how-far-apart-they-are) and keep to a few lands, so you can travel for a long time without meeting one.

![Four oddities: a fair with a red and white merry-go-round, a webbed hamlet of crooked houses, a drowned town with green copper roofs over mud, and a hollow of overgrown houses between pumpkin fields](https://media.volmitsoftware.com/iris-assets/structures/oddities.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/town/carnival-fair` | A fair that closed long ago, inside a rotten fence: a big top with torn canvas, a stopped ferris wheel, a merry-go-round, a ghost train, a house of mirrors and stalls | Temperate without the pale woods and `temperate/golden-poplar-grove` |
| `generated/hamlet/carnival-midway` | The same fair without a fence, its rides along two or three trodden roads | Temperate without the pale woods and `temperate/golden-poplar-grove` |
| `generated/hamlet/webbed-hamlet` | A rotten hamlet behind curtains of cobweb, with a chapel, an inn and a mill among dead trees | Swamp, pale woods |
| `generated/town/drowned-town`, `generated/hamlet/drowned-hamlet` | A village that sank into the mud: leaning houses, some with only the roof above their ponds, some on stilts, joined by duckboards | Swamp, Estranged swamps |
| `generated/town/gourd-hollow` | A harvest town between houses that giant pumpkin vines have swallowed, with presses, corn cribs and an inn | Harvest woods |

Two smaller ones take turns with the camps and stone circles:

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/ruin/gourd-homestead` | One farm of the gourd hollow with a root cellar and a scarecrow | Autumn woods |
| `generated/temple/drowned-belfry` | A bell tower askew in its pond | Swamp, Estranged swamps |

Villagers live in the gourd hollow and in the drowned village. Nobody is left in the fair and in the webbed hamlet.

## Small places

These stand alone. A snow house and a bog hut have rooms to walk through, and so do the streets under the ground.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/snow-house/snow-house` | A snow house: a lodge half buried in snow, a drift, a beehive of snow blocks, ice crystals or a group of domes. Its cellar is a laboratory with captives, a larder or a cave | Frozen, `magnetics/frozen`, `terralost/alpine-grove`, `tundra/frosted-peaks`, `tundra/frosted-peaks-extended` |
| `generated/bog-hut/bog-hut` | A witch's hut on crooked trunks, stilts or tangled roots, in a stump or an old boat, or sunk into the bog. It can stand in shallow water | Swamp, Estranged swamps, The Fallen Lands |
| `generated/well/desert-well` | A well of sandstone: a roofed well, a stepwell, a tree well, a wind pump, a choked well or a caravan well | Hot, `terralost/ancient-sands` |
| `generated/well/red-desert-well` | The same of red sandstone and terracotta | `hot/desert-dunes-red`, mesa biomes, `vanilla/wooded_badlands` |
| `generated/well/savanna-well` | The same of mud bricks and acacia | Hot, outside the deserts |
| `generated/shattered-gate/mossy-shattered-gate` | A broken portal of obsidian in a frame of mossy stone: the wall of a ruined house, a sunken ring, a ring in the grip of a tree, a crown, a crag, pointed arches, twisted pillars or leaning frames, with a chest | Forests, Swamp, Temperate, Terralost, Tropical, The Fallen Lands |
| `generated/shattered-gate/sand-shattered-gate` | The same in sandstone | Hot |
| `generated/shattered-gate/frozen-shattered-gate` | The same in pale, frosted stone | Frozen, Tundra |
| `generated/shattered-gate/dark-shattered-gate` | The same in dark stone | Estranged, Magnetics, Mushroom, Prismatics |
| `generated/fossil/mossy-bones` | The bones of something as large as the great hands: a rib cage to walk through, a spine, a pelvis or the bones of a whole hand on its back. One of them is 60 to 140 blocks long and holds up to two barrels with loot | The Fallen Lands |
| `generated/buried-street/clay-street` | The tips of leaning towers above the ground, and 9 to 11 blocks below them a street of clay houses with gravel to brush | Forests, Hot, Temperate, Terralost |
| `generated/buried-street/mossy-street` | The same in mossy stone | Estranged, Forests, Terralost, Tropical |
| `generated/buried-street/slate-street` | The same in slate | Estranged, Frozen, Tundra |

![A rib cage of mossy stone, taller than the trees, with a path of grass between the ribs](https://media.volmitsoftware.com/iris-assets/structures/fallen/rib-cage.webp)

## On the shore

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/buried-cache/warm-shore-cache` | A driftwood shelter, a broken jetty, an overturned boat or a camp between boulders, with a chest buried under it | Beaches of Hot, mesa, savanna and Tropical |
| `generated/buried-cache/mild-shore-cache` | The same on mild shores | Beaches of Mushroom, Swamp and Temperate, `ocean/shore/beach` |
| `generated/buried-cache/cold-shore-cache` | The same on cold shores | Beaches of Frozen and Tundra |
| `generated/shipwreck/stranded-cog` | A wrecked merchant ship with a hold, a cabin and torn sails | Every beach except those of Swamp and `ocean/shore/beach` |
| `generated/shipwreck/stranded-galleon` | A galleon with several decks and cabins | Beaches of the warm and mild regions |
| `generated/shipwreck/stranded-junk` | A junk with ribbed sails | Beaches of Hot, mesa, savanna and Tropical |
| `generated/shipwreck/stranded-longship` | A longship | Beaches of Frozen and Tundra |
| `generated/shipwreck/stranded-whaler` | A whaling ship | Beaches of the cold and mild regions |

Stranded ships have land under their middle. Where one reaches over the water it lies on a bank, so it is dry.

## Raider outposts and dark mansions

An outpost is a raider tower with a camp around it, held by pillagers and their captain. The tower is about 50 blocks high, with beds, chests and workplaces on its floors and a lookout near the top. There are six kinds of tower:

- Crooked floors that jut out one over the other, under a sagging roof with a chimney
- Huts around the trunk of a huge dead tree, with a cage hanging from a branch
- A stone tower and a timber tower that hold up one sagging roof
- An old round keep with huts on its sides and a striped cloth roof
- A timber tower under a crane that holds up a basket of fire
- The hull of a ship that stands on its end

Every camp has war tents, a tent for the captain, stores, one or two cages and one or two totems. Some also have a shooting ground, war engines or a pen with a ravager. The cages hold iron golems, allays or villagers. A totem is striped cloth on a pole, a post hung with lanterns and barrels, or a basket of fire on stakes. The plains, taiga and snow outposts lie inside a palisade with watch posts and a gate. The savanna and desert outposts are a ring inside a fence.

New pillagers arrive while a player is near, anywhere in the camp and as fast as at an outpost of the game.

A dark mansion has a cellar, three floors, a loft and tower rooms, with secret rooms behind panels. Overgrown hedges, a fountain, family graves and a coach house stand in its park. Vindicators, evokers and an illusioner live there.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/outpost/plains-outpost` | An outpost of cobblestone, dark oak and spruce with red and grey cloth | Estranged, Forests, Temperate |
| `generated/outpost/taiga-outpost` | An outpost of mossy cobblestone, spruce and dark oak with green and brown cloth | Estranged, Forests, Terralost, Tundra |
| `generated/outpost/snow-outpost` | An outpost of deepslate, spruce and dark oak with snowy roofs and light blue and white cloth | Frozen, Tundra |
| `generated/outpost/savanna-outpost` | An outpost of mud bricks and acacia with thatched roofs and yellow and orange cloth | Hot, outside the deserts |
| `generated/outpost/desert-outpost` | An outpost of sandstone and jungle wood with terracotta roofs and orange and white cloth | Hot deserts without `hot/mountain-cliffs`, mesa biomes, `terralost/ancient-sands` |
| `generated/mansion/wine-mansion` | A mansion of dark oak with wine red hangings | Estranged, Forests, Swamp, Terralost, pale woods |
| `generated/mansion/moss-mansion` | A mansion of spruce under a dark, mossy roof | Estranged, Forests, Swamp, Terralost, pale woods, The Fallen Lands |
| `generated/mansion/ash-mansion` | A mansion of dark oak and ashen stone | Estranged, Forests, Swamp, Terralost, pale woods |

A mansion needs about 170 by 140 blocks of gentle ground.

## Pyramids

Desert pyramids are worn down and half drifted over. Little remains of the avenue: side tombs, broken standing stones and sometimes a sand-filled house. Jungle pyramids have weathered stones around them. Both hide chests behind traps and secret doors.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/pyramid/desert-pyramid` | A sandstone pyramid | `hot/desert-dunes`, `hot/oasis`, `terralost/ancient-sands` |
| `generated/pyramid/red-desert-pyramid` | A red sandstone pyramid | `hot/desert-dunes-red`, `hot/mountain-middle`, `hot/mountain-plains`, `hot/small-valley`, `mesa/dark`, `mesa/mesa`, `mesa/plateau`, `mesa/valleys`, `terralost/ancient-sands` |
| `generated/pyramid/patched-desert-pyramid` | A pyramid of sandstone patched with mud bricks | `hot/desert-dunes`, `hot/oasis`, `terralost/ancient-sands` |
| `generated/pyramid/mud-desert-pyramid` | A pyramid of mud bricks | `hot/desert-dunes`, `hot/oasis`, `terralost/ancient-sands` |
| `generated/jungle-pyramid/jungle-pyramid` | A pyramid of mossy stone bricks | Tropical, `vanilla/mangrove_swamp` |
| `generated/jungle-pyramid/painted-jungle-pyramid` | A pyramid of mud bricks with painted walls | Tropical, `vanilla/mangrove_swamp` |
| `generated/jungle-pyramid/dark-jungle-pyramid` | A pyramid of tuff | Tropical, `vanilla/mangrove_swamp` |

## Black towers

A tall tower of deepslate, blackstone and copper that is split and hangs in the air, chained to a flying rock, or built as a pair. Skeleton guards and a keeper protect the hoard at the top.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/black-tower/black-tower` | A black tower | Estranged, Terralost, Tundra |
| `generated/black-tower/fallen-tower` | A black tower in ruins | Estranged, Terralost, Tundra |

## Great hands

Colossal hands stand in [The Fallen Lands](/iris/biomes/fallen). Most are of mossy stone. Those of the Knuckle Wood are of dark wood. The land around a hand stays as it is, without a leveled plot, and roots run from the wrist into the ground.

![A mossy hand of stone that has closed around a crest, with a stream between its fingers](https://media.volmitsoftware.com/iris-assets/structures/fallen/holding-hand.webp)

| Key | What stands there | Where | Height above the ground |
|-----|-------------------|-------|-------------------------|
| `generated/fallen/great-hand` | An open hand that grows out of a rocky mound. One or two fingers can be missing | Clutching Ridges | 95 to 125 blocks |
| `generated/fallen/clawing-hand` | A bent hand that claws at the ridge | Clutching Ridges | 60 to 105 |
| `generated/fallen/holding-hand` | A hand that has closed around a crest | Clutching Ridges | 55 to 70 |
| `generated/fallen/finger-towers` | Only the fingers, as five karst towers | Finger Karst | 70 to 90 |
| `generated/fallen/overflowing-hand` | A cupped palm with a pool, and a thin fall over its edge | Finger Karst | 90 to 110 |
| `generated/fallen/pointing-hand` | One finger that points at the sky | Unmet Hills | 85 to 120 |
| `generated/fallen/open-hand` | A tall arm with an open hand | Unmet Hills | 85 to 110 |
| `generated/fallen/reaching-hand` | A wooden arm that leans and reaches out | Knuckle Wood | 55 to 85 |
| `generated/fallen/limp-hand` | A wooden arm whose hand hangs down | Knuckle Wood | 50 to 75 |
| `generated/fallen/broken-hand` | A wooden arm that lies on the ground, with a finger beside it. It can hold a barrel with loot | Knuckle Wood, Unmet Hills | 20 to 35, up to 100 long |
| `generated/fallen/sinking-hand` | A hand that stands in the water up to the wrist | Drowning Mire | 45 to 65 |
| `generated/fallen/two-hands` | Two arms that reach for each other. The fingertips almost meet | Any land of the region | 75 to 90, 250 to 280 long |
| `generated/fallen/raised-hand` | A hand that reaches out of the shallow sea | Sea of Sunken Hands | 60 to 75 above the bottom |
| `generated/fallen/drowning-hand` | A forearm and hand from the bottom of the deep sea | Deep Sea of Sunken Hands | 80 to 125 above the bottom |

Hands of stone do not burn. Wooden hands do, like every tree.

## Who lives there

Villagers live in the hamlets, towns, stockades, forts, castles and monasteries that still stand, except in the [crooked places](#crooked-places) and in two of the [oddities](#oddities). Nearly every bed has one, so a hamlet has about 5 to 15 villagers and a town 15 to 40, a few of them children. They take up the workplaces in the houses. Each hamlet and town has a bell near the square, with an iron golem and a cat or two beside it. Crooked hamlets and towns, the webbed hamlet and the fair have a bell too. Horses and donkeys are in the stables, and cows, sheep, pigs and chickens in the barns and pens. In the ruins, expect zombies and skeletons. Underworld has its own inhabitants, see below.

These are villages to the game. More cats come while the villagers use their beds, wandering traders visit the bell, zombies besiege the place at night, and a player with Bad Omen starts a raid. Villagers call new golems after they have slept, so a Studio world, where time stands still, keeps the first one only.

## In Underworld

Crofts, merchant towns, burrows, log lodges and the [oddities](#oddities) are in Overworld only, and so are the farms, camps and old places in their styles. The layouts, sizes and places of all others are those of Overworld, built of Nether materials:

| In the key | Walls | Timber or pillars | Roofs |
|------------|-------|-------------------|-------|
| `plains`, `abandoned` | Quartz, with nether brick fortifications | Crimson stem | Crimson planks |
| `northern` | Basalt and blackstone | Warped stem | Red nether bricks |
| `frozen` | Smooth basalt | Warped stem | Smooth quartz |
| `desert` | Quartz bricks | Quartz pillars | Red nether bricks |
| `savanna` | Crimson planks, with soul soil fortifications | Bone blocks | Nether bricks |
| `jungle` | Blackstone | Crimson stem | Warped planks |
| `grand`, `great-castle` | Polished blackstone bricks | Polished basalt | Warped planks |

Fields and gardens grow nether wart, nylium plants and fungi. Moats and wells hold lava, and beds of magma replace the water between the rows.

The great hands are blackstone, basalt and deepslate, and the wooden ones crimson and warped hyphae. The pool in the palm of `overflowing-hand` is lava.

Standing stones are nether bricks, blackstone, basalt, bone blocks or quartz. Crypts and the stone, desert and jungle dungeons are nether bricks, polished blackstone bricks or red nether bricks, and mines have frames of crimson or warped stems or polished basalt.

Piglins live in the places that still stand, with armed piglins and piglin brutes as guards. Hoglins and striders take the place of the farm animals. In the ruins, expect zombified piglins, skeletons and wither skeletons.

The styles with a look of their own keep their shapes:

| In the key | What it is built of | Who lives there |
|------------|---------------------|-----------------|
| `crooked`, `haunted` | Warped or crimson planks, basalt, bone or blackstone, under nether brick roofs, with soul lanterns | Zombified piglins, skeletons, wither skeletons and piglin brutes, with a blaze as the master |
| `toadstool`, `fairy-ring` | Stems of bone, basalt or warped hyphae under caps of nether wart, warped wart or crying obsidian, with glowing spots | Piglins, hoglins and striders |
| `storybook` | Crimson hyphae, soul soil or quartz under roofs of nether wart, warped wart or crimson planks | Piglins with guards, hoglins and striders |
| `domed` | Red nether bricks, quartz or blackstone, with domes of the same, copper bulbs and soul lanterns | Piglins, striders, blazes and magma cubes |
| `pagoda` | Quartz between crimson, nether brick or blackstone posts, under roofs of warped planks, blackstone bricks or crimson planks | Piglins, hoglins and striders, with piglin brutes and wither skeletons as guards |

The small places, outposts, mansions, pyramids and deep places are built of nether bricks, blackstone, basalt, quartz, and crimson or warped wood. The seas are lava, so wrecks, ruins and palaces stand on basalt reefs at its surface. Piglins and a piglin brute hold the outposts, with a hoglin in the pen and striders in the cages in place of the golems.

Pillagers and witches do not turn up there, because the outposts and the bog hut of Underworld stand in for nothing. Piglins keep coming to the watch posts, and a blaze to the hut.

In the other dungeons, lava fills the canals and pools. `ice-vault` is white quartz, `dwarven-hall`, `old-prison` and `crystal-vault` are blackstone, and `goblin-den` and `spore-burrow` run through netherrack. Blazes guard the crystal vault, and magma cubes the spider nest and the deep mine. In `goblin-den` the goblins are piglins, and piglin brutes lead them. In the rest, expect skeletons, wither skeletons and zombified piglins.

### Fortresses and bastions

These stand only in Underworld.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/fortress/rift-fortress` | A fortress of nether bricks: keeps, bridges, watchtowers, blaze platforms and wart gardens | Every region except Frozen, Magnetics and Prismatics |
| `generated/fortress/gilded-fortress` | The same with gilded blackstone | Hot, Tropical |
| `generated/fortress/pale-fortress` | The same with bone and diorite | Frozen, Tundra |
| `generated/fortress/warped-fortress` | The same with warped wood | Mushroom |
| `generated/fortress/sea-fortress` | A fortress on pillars in the lava sea | The seas of seven regions |
| `generated/fortress/pale-sea-fortress` | The same with bone and diorite | `frozen/sea/ocean`, `tundra/sea/lake` |
| `generated/bastion/gold-bastion` | A piglin bastion with a hall, a forge, a hoglin stable and a treasure room over lava | Hot, Temperate, Tropical, Tundra |
| `generated/bastion/crimson-bastion` | The same with crimson wood | Forests, Hot, Mushroom, Tropical |
| `generated/bastion/ruined-bastion` | A bastion in ruins | Estranged, Frozen, Swamp, Temperate, Terralost, Tundra, The Fallen Lands |
| `generated/bastion/war-camp` | A camp of piglins with hoglins | Estranged, Forests, Mushroom, Swamp, Temperate, Tropical, The Fallen Lands |

Blazes, wither skeletons and magma cubes hold the fortresses, and piglins, piglin brutes and hoglins the bastions. A land fortress needs about 105 by 105 blocks of dry ground without caves.

### Black towers in Underworld

They also stand in Frozen, are built of obsidian, purpur and end stone bricks, and have shulkers and the loot of an end city.

## Crypts

Crypts lie under a mausoleum or a chapel.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/crypt/dark-crypt` | A mausoleum with stairs down to deepslate vaults, tombs, chests and a skeleton spawner | Estranged, Swamp, Terralost, The Fallen Lands |
| `generated/crypt/desert-crypt` | A mausoleum with stairs down to sandstone vaults, tombs, chests and a skeleton spawner | Hot deserts |
| `generated/crypt/northern-crypt` | A mausoleum with stairs down to deepslate vaults, tombs, chests and a skeleton spawner | Frozen, Tundra |
| `generated/crypt/plains-crypt` | A mausoleum with stairs down to stone brick vaults, tombs, chests and a skeleton spawner | Forests, Temperate |
| `generated/chapel-crypt/northern-chapel-crypt` | A deepslate chapel with stairs down to vaults, tombs, chests and a skeleton spawner | Tundra |
| `generated/chapel-crypt/plains-chapel-crypt` | A stone brick chapel with stairs down to vaults, tombs, chests and a skeleton spawner | Forests, Temperate |

## Dungeons

Look for the way in: every dungeon has its own above the ground. Behind it lie corridors and rooms with loot on one or more levels. The main hall is at the far end of the last level.

Some hide a room that is walled up: `clay-army-tomb`, `crystal-vault`, `dwarven-hall`, `goblin-den`, `haunted-catacombs`, `lost-library` and `old-prison`. A patch of rubble two blocks high at the end of a corridor shows where to dig.

Watch for pressure plates and tripwires in `clay-army-tomb`, `desert-dungeon`, `goblin-den`, `jungle-dungeon` and `stone-dungeon`: dispensers in the walls shoot arrows. The pyramids, the cellars of the desert and jungle temples and the proving halls have them too. A trap keeps all of its parts and works, however old the place is.

![A cut through the haunted catacombs: a leaning tomb above the ground and four levels below it](https://media.volmitsoftware.com/iris-assets/structures/haunted-catacombs.webp)

| Key | Levels | What you find | Mobs | Where |
|-----|--------|---------------|------|-------|
| `generated/dungeon/fallen-bone-pit` | 1 | Stairs between the fingers of a half buried hand lead to rooms of packed mud and bone: a hall of ribs, a well around a giant finger, a crypt between bone pillars and, at the end, a hall in which a hand holds the hoard | Bogged from spawners | The Fallen Lands |
| `generated/dungeon/clay-army-tomb` | 1 | A burial mound over ranks of clay soldiers, a hall of chariots, a map with rivers of quicksilver and the hall of the Clay Emperor | Husks, parched, the Clay Emperor | Tropical |
| `generated/dungeon/crystal-vault` | 1 | A broken dome or a crystal cleft leads to calcite rooms with amethyst, an observatory, a wizard's workshop and a giant crystal heart | Witches from spawners | Magnetics, Prismatics, Terralost |
| `generated/dungeon/desert-dungeon` | 3 | Stairs behind a gate half buried in sand lead down to sandstone rooms and halls | Skeletons and zombies from spawners | Hot |
| `generated/dungeon/dwarven-hall` | 1 | A gate leads to pillared halls, a drinking hall with a gallery, a forge, bridges over lava and a throne | Zombies and skeletons | Terralost, Tundra, autumn woods, `tundra/redwood-forest` |
| `generated/dungeon/goblin-den` | 2 | A shaft under a hollow stump or a troll's toll house leads to narrow burrows, a kitchen, stolen goods, a villager in a cage, an arrow trap and a troll bridge | Small zombies as goblins, a troll, the Goblin Chief | Forests outside the autumn woods, Temperate |
| `generated/dungeon/haunted-catacombs` | 4 | A leaning tomb over striped corridors, a ball of the dead, a witch's kitchen and an organ pit | Skeletons, zombies, a witch, the Organist | Estranged, Swamp, `temperate/pale-denmyre`, `temperate/pale-oak-forest`, The Fallen Lands |
| `generated/dungeon/gourd-cellar` | 1 | Root cellars full of pumpkins and barrels and a cider vault, under a store house | Cave spiders from spawners | Autumn woods |
| `generated/dungeon/ice-vault` | 1 | A sunken spire leads to a frozen ballroom, a frozen fountain, an ice gallery and a throne | Strays from spawners | Frozen |
| `generated/dungeon/jungle-dungeon` | 3 | An overgrown stair leads down to mossy rooms and halls | Skeletons and zombies from spawners | Swamp, Tropical |
| `generated/dungeon/lost-library` | 1 | A crooked reading house leads to reading halls with galleries, a labyrinth of shelves, a map room and a sealed archive | Zombie villagers from spawners | Estranged, Temperate without `temperate/golden-poplar-grove` |
| `generated/dungeon/old-prison` | 2 | A prison gate leads to blocks of cells, an execution yard and a strongroom. The cells are rooms behind iron doors, and a button beside the door opens them | Zombies and husks from spawners | Forests outside the autumn woods, Temperate |
| `generated/dungeon/spider-nest` | 2 | A shaft in a webbed cottage leads to burrows with a lane of webbed homes, rotten houses, a webbed well and a manor full of webs | Spiders and cave spiders from spawners | Forests outside the autumn woods, `temperate/golden-poplar-grove`, Swamp, Tropical, The Fallen Lands |
| `generated/dungeon/spore-burrow` | 2 | A hollow toadstool leads to round tunnels, a grove of glowing mushrooms, a spore pool and the hall of the Mushroom King | Bogged, slimes, mooshrooms, the Mushroom King | Mushroom |
| `generated/dungeon/stone-dungeon` | 3 | Stairs in a broken keep lead down to stone rooms and halls | Skeletons and zombies from spawners | Estranged, Forests, Frozen, Temperate, Terralost, Tundra |
| `generated/dungeon/sunken-cistern` | 1 | Stairs lead to a flooded hall of columns, canals, a sunken barge, an old bath, a domed hall with a gallery and a sultan's tomb | Drowned, husks, the Drowned Sultan | Hot |

![Four halls: dwarven hall, crystal vault, ice vault and lost library](https://media.volmitsoftware.com/iris-assets/structures/dungeon-halls.webp)

![The sunken cistern and a level of the spore burrow, seen from above without their ceilings](https://media.volmitsoftware.com/iris-assets/structures/dungeon-levels.webp)

## Deep places

In the proving halls, a trial spawner wakes when a player comes near. A vault opens with a trial key, an ominous vault with an ominous trial key.

| Key | What you find | Where |
|-----|---------------|-------|
| `generated/proving-halls/copper-proving-halls` | Halls of tuff and copper with trial spawners, vaults and breezes behind gates | Estranged, Forests, Magnetics, Prismatics, Temperate, Terralost |
| `generated/proving-halls/overgrown-proving-halls` | The same of mossy stone bricks | Forests, Mushroom, Prismatics, Swamp, Temperate, Tropical, The Fallen Lands |
| `generated/proving-halls/sunken-proving-halls` | The same of sandstone | Hot |
| `generated/proving-halls/frosted-proving-halls` | The same of pale stone | Frozen, Tundra |
| `generated/lost-mine/lost-mine` | An abandoned mine with an old adit as its way in, a crooked camp, a trestle over a chasm, a spider gallery and a geode at the end | Estranged, Forests, Prismatics, Temperate, Terralost, Tropical |
| `generated/lost-mine/red-lost-mine` | The same in red sandstone and dark oak | Hot, Magnetics |
| `generated/lost-mine/drowned-lost-mine` | The same in mud and mangrove, partly under water | Mushroom, Swamp, Tropical, The Fallen Lands |
| `generated/lost-mine/frozen-lost-mine` | The same in snow and spruce | Frozen, Tundra |
| `generated/lost-mine/sunless-lost-mine` | A mine between Y -120 and -40 that opens into caves and has no way in from above | Every region except The Fallen Lands |
| `generated/buried-keep/buried-keep` | A keep that sank into the ground, with a library, cells, a court with a broken fountain, a feast hall and a room with an end portal. A leaning tower or a swallowed gate marks the way in | Forests, Prismatics, Temperate, Terralost |
| `generated/buried-keep/mossy-buried-keep` | The same in mossy stone bricks | Forests, Mushroom, Swamp, Tropical, The Fallen Lands |
| `generated/buried-keep/sunken-sand-keep` | The same in sandstone | Hot |
| `generated/buried-keep/frozen-buried-keep` | The same in deepslate and packed ice | Frozen, Tundra |
| `generated/buried-keep/raven-buried-keep` | The same in blackstone and dark oak | Estranged, Magnetics, Mushroom, Prismatics, Terralost, `temperate/pale-denmyre`, `temperate/pale-oak-forest`, `temperate/reaching-forest-violet` |
| `generated/silent-city/silent-city` | A city of deepslate between Y -222 and -200 that opens into caves, with sculk sensors, shriekers and chests | Every region |
| `generated/silent-city/ashen-silent-city` | The same in tuff and pale oak | Every region except The Fallen Lands |

The end portal of a buried keep lacks most of its eyes. Fill the frames with eyes of ender to open it. An eye that you throw flies to the nearest buried keep.

## In the sea

Wrecks, ruins and palaces under the sea are [procedural objects](/iris/17-procedural-objects) that sea biomes place themselves, so `goto` and `place` do not know them.

| Procedural object | What lies there | Where |
|--------|-----------------|-------|
| `procedural/shipwrecks/sunken-cog`, `sunken-galleon`, `sunken-whaler` | Wrecks on their side, stern up or with a broken bow, with holds and cabins to swim through | The seas of the mild regions, and two of the three in the warm or the cold ones |
| `procedural/shipwrecks/sunken-junk` | A sunken junk | Warm seas |
| `procedural/shipwrecks/sunken-longship` | A sunken longship | Cold seas |
| `procedural/sunken-ruins/warm-town`, `warm-hamlet` | A drowned town or hamlet of sandstone or fieldstone with a hall, a villa, a lighthouse and sand to brush | Warm seas |
| `procedural/sunken-ruins/cold-town`, `cold-hamlet` | A drowned town or hamlet of stone with gabled houses, a leaning tower, a hall and gravel to brush | Mild and cold seas |
| `procedural/sunken-palace/palace` | A palace of prismarine about 78 blocks wide. It has a flooded great hall over a gold vault, a dry throne room, a treasury, a sponge hall and four towers, with guardians and elder guardians | `ocean/dark-depth-ocean`, `vanilla/deep_cold_ocean` |

In Overworld they lie wholly under water. In shallow seas you find the lower wrecks, and a town there has fewer houses.

## Mines

A mine is a mine head over a shaft. A ladder leads down to timbered tunnels with rails, ore, chests and a cave spider spawner. Mines keep to hills and mountains, so the table names biomes. `deep-mine` lies deeper than the others: a headframe or a winch over a long shaft, with a lift, an ore crusher, a rail bridge over a chasm, a flooded cave and a large drill. Silverfish and zombies are down there too.

| Key | Region | Biomes |
|-----|--------|--------|
| `generated/mine/deep-mine` | Hot | `mesa/dark`, `mesa/mesa`, `mesa/plateau`, `mesa/plateau-high`, `mesa/valleys` |
| | Forests | `mountain/cliffs`, `mountain/mountain`, `mountain/plains` |
| | Temperate | `mountain/plains` |
| | Tundra | `mountain/calcite-base`, `mountain/cliffs`, `mountain/forest`, `mountain/forest-extended`, `mountain/hills`, `mountain/mountain`, `mountain/pale-oak-highlands`, `mountain/plains`, `tundra/frosted-peaks`, `tundra/mountains`, `tundra/mountains-extended-cliffs` |
| `generated/mine/hot-mine` | Hot | `hot/mountain-middle`, `hot/mountain-plains`, `mesa/dark`, `mesa/mesa`, `mesa/plateau`, `mesa/plateau-high`, `mesa/valleys`, `vanilla/wooded_badlands` |
| `generated/mine/jungle-mine` | Tropical | `tropical/mountain`, `tropical/mountain-extreme`, `tropical/mountain-plains`, `tropical/plains-hills`, `tropical/rainforest-hills` |
| `generated/mine/northern-mine` | Frozen | `frozen/fields/hilly-plains`, `frozen/fields/mountain-spruce-winter`, `frozen/hills`, `frozen/mountains/large-mountain`, `frozen/mountains/mountian-alpha`, `frozen/pine-hills`, `frozen/spruce-hills`, `vanilla/jagged_peaks`, `vanilla/snowy_slopes` |
| | Tundra | `tundra/frosted-peaks`, `tundra/mountains`, `tundra/mountains-extended-cliffs` |
| `generated/mine/plains-mine` | Forests | `mountain/cliffs`, `mountain/mountain`, `mountain/plains` |
| | Temperate | `mountain/cute_cliffs`, `mountain/plains`, `vanilla/stony_peaks`, `vanilla/windswept_gravelly_hills` |
| | Terralost | `terralost/alpine-grove`, `terralost/alpine-highlands` |
| | Tundra | `mountain/calcite-base`, `mountain/cliffs`, `mountain/forest`, `mountain/forest-extended`, `mountain/hills`, `mountain/mountain`, `mountain/pale-oak-highlands`, `mountain/plains` |

## The structures of the game

Of the structures of the game itself, Overworld keeps only the abandoned camps, and Underworld keeps none. [What the built-in packs keep](/iris/22-native-structures-datapacks#what-the-built-in-packs-keep) shows how to turn the others on. Many of them have a counterpart in the pack:

| Structure of the game | In the packs |
|-----------------------|--------------|
| Village | Hamlets, towns |
| Pillager outpost | Raider outposts |
| Woodland mansion | Dark mansions |
| Desert pyramid, desert well | Desert pyramids, wells |
| Jungle pyramid | Jungle pyramids |
| Igloo | Snow house |
| Swamp hut | Bog hut |
| Ruined portal | Shattered gates |
| Trail ruins | Buried streets |
| Shipwreck, buried treasure | Sunken and stranded ships, buried caches |
| Ocean ruins, ocean monument | Sunken ruins, sunken palace |
| Mineshaft | Lost mines |
| Stronghold | Buried keeps |
| Trial chambers | Proving halls |
| Ancient city | Silent cities |
| Nether fortress, bastion remnant | Fortresses, bastions |
| End city | Black towers in Underworld |

Eyes of ender, explorer and treasure maps, dolphins and `/locate structure` find a structure of the pack that [stands in for](/iris/22-native-structures-datapacks#lead-eyes-of-ender-and-maps-to-your-own-structures) the one they look for. The game treats these places as the originals: [their mobs keep coming](/iris/22-native-structures-datapacks#what-the-game-does-there) and the advancements for entering a structure work. The sunken palace and the sunken ruins are objects without a layout, so no map leads to them. The guardians of the palace come from spawners inside.

To change what a structure looks like or where it appears, fork the pack first, see [27 - Configuring Overworld](/iris/27-example-configuring-overworld).

Related: [46b - Built-In End Pack](/iris/46b-end-pack), [18 - Structures Overview](/iris/18-structures-overview), [21c - Generated Structures](/iris/21c-generated-structures), [44 - Biome Catalog](/iris/44-biome-catalog).
