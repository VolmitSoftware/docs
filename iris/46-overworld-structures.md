---
title: "Overworld Structures"
description: "The towns, castles, ruins, sites and dungeons that generate in the built-in Overworld pack, and where to find them"
published: true
date: 2026-12-23T06:00:00.000Z
tags: "iris, overworld, structures"
editor: markdown
dateCreated: 2026-12-23T06:00:00.000Z
---
The built-in Overworld pack generates the structures below. Every key starts with `generated/`, and every one is a [generated structure](/iris/21c-generated-structures), laid out a little differently each time.

## See one in the game

To travel to the nearest one that belongs to your world, use its key with `goto`:

```none
/iris goto structure generated/town/plains
```

Iris looks within 1,024 chunks of you, for two minutes at most, and teleports you to the nearest one it has found by then. If there is none, it says so.

To build one where you stand, in any region:

| Platform | Command |
|----------|---------|
| Bukkit | `/iris structure place overworld generated/town/plains` |
| Fabric, Forge, NeoForge | `/iris structure place generated/town/plains` |

If the ground does not suit the structure, the answer names the reason, such as a slope that is too steep or too much water. `/iris object undo` takes the structure away again.

## Regions and deserts

The tables name [regions](/iris/12-regions). Magnetics and Prismatics have none of these structures, and Mushroom only has lone ruins.

The Hot region is split in two. "Hot deserts" means these biomes: `hot/desert-dunes`, `hot/desert-dunes-red`, `hot/mountain-cliffs`, `hot/mountain-middle`, `hot/mountain-plains`, `hot/oasis` and `hot/small-valley`. "Hot, outside the deserts" is the rest of the region, such as savanna and mesa. "Hot" alone means both.

Nobody lives in `vanilla/cherry_grove`, `temperate/roughplains`, `tropical/volcanic-plains` and `tropical/volcanoes`: hamlets, towns and castles there are ruins. Snowy peaks outside the cold regions have the structures of Frozen.

## Camps

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/camp/desert` | Tents and stores around a campfire, with a chest | Hot |
| `generated/camp/plains` | Tents and stores around a campfire, with a chest | Estranged, Forests, Frozen, Swamp, Temperate, Tropical, Tundra |

## Stone circles and henges

A stone circle is a ring of standing stones around an altar, some of them fallen. A henge adds trilithons: two upright stones with a third across the top.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/stone-circle/dark` | A stone circle of blackstone | Estranged, Terralost |
| `generated/stone-circle/frozen` | A stone circle of pale stone bricks and diorite | Frozen |
| `generated/stone-circle/north` | A stone circle of deepslate | Tundra |
| `generated/stone-circle/plains` | A stone circle of grey stone | Forests, Temperate |
| `generated/stone-circle/savanna` | A stone circle of granite or red sandstone | Hot, outside the deserts |
| `generated/stone-circle/swamp` | A stone circle of mossy stone or mud bricks | Swamp, Tropical |
| `generated/henge/north` | A henge of deepslate | Tundra |
| `generated/henge/plains` | A henge of grey stone or white marble | Estranged, Forests, Temperate |

## Graveyards

A path runs between the rows to a mausoleum or a monument, or to a chapel in `plains` and `north`.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/graveyard/dark` | Rows of blackstone headstones and tombs, fenced in, with dead trees | Estranged, Terralost |
| `generated/graveyard/desert` | Rows of sandstone headstones and tombs, fenced in | Hot |
| `generated/graveyard/north` | Rows of deepslate headstones and tombs, fenced in, with dead trees | Frozen, Tundra |
| `generated/graveyard/plains` | Rows of grey headstones and tombs, fenced in, with dead trees | Forests, Temperate |
| `generated/graveyard/swamp` | Rows of mossy or mud brick headstones and tombs, fenced in, with dead trees | Swamp |

## Temples

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/temple/desert` | A paved avenue between sandstone columns, leading to a shrine | Hot deserts |
| `generated/temple/jungle` | A paved avenue between mossy columns, leading to a step pyramid | Tropical |
| `generated/temple/mountain` | A paved avenue between columns of deepslate or pale stone, leading to a shrine | Frozen, Terralost, Tundra |
| `generated/temple/plains` | A paved avenue between white marble columns, leading to a shrine | Estranged, Forests, Temperate |

## Lone ruins

One ruin stands on its own: a wall, a corner, an arch, a few pillars, a colonnade or a well, and less often a house, a chapel or a watchtower. A house or a watchtower may hold a chest. Ruins keep to even, dry ground and never stand inside another structure. Where stone and moss do not fit, a single standing stone takes their place.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/ruin/plains` | One ruin of old stone | Forests, Mushroom, Swamp, Temperate, Tropical, Tundra |
| `generated/menhir/dark` | One standing stone of blackstone | `tropical/volcanic-plains`, `tropical/volcanoes` |
| `generated/menhir/frozen` | One standing stone of pale stone bricks and diorite | Snowy peaks in those regions |
| `generated/menhir/pale` | One standing stone of white marble | `temperate/roughplains`, `vanilla/cherry_grove` |

## Hamlets

A hamlet is a few cottages, farmhouses and barns around a well, with gardens and fields. Some have a windmill.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/hamlet/abandoned` | A hamlet in ruins with overgrown fields | Estranged |
| `generated/hamlet/desert` | A sandstone hamlet with wheat and cactus | Hot deserts |
| `generated/hamlet/frozen` | Longhouses and cottages under snowy roofs, with potatoes, berries and animal pens | Frozen |
| `generated/hamlet/jungle` | A hamlet of mossy stone and bamboo with melons, sugar cane and animal pens | Tropical |
| `generated/hamlet/north` | Longhouses and cottages of cobblestone and spruce, with grain, potatoes and animal pens | Tundra |
| `generated/hamlet/plains` | A hamlet of white walls and dark timber with wheat, carrots, beetroots and animal pens | Forests, Temperate |
| `generated/hamlet/savanna` | A hamlet of white terracotta and acacia with wheat and animal pens | Hot, outside the deserts |

## Towns

A town has townhouses, cottages, an inn, a chapel and a smithy around a square, with street lamps, market stalls, gardens and fields. Some also have a library, a stable, a warehouse or a watchtower.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/town/desert` | A sandstone town | Hot deserts |
| `generated/town/grand` | A rich town of dressed stone under dark prismarine roofs | Estranged, Forests, Temperate |
| `generated/town/jungle` | A town of mossy stone and bamboo | Tropical |
| `generated/town/north` | A town of cobblestone and spruce, with longhouses | Tundra |
| `generated/town/plains` | A town of white walls and dark timber | Forests, Temperate |
| `generated/town/savanna` | A town of white terracotta and acacia | Hot, outside the deserts |
| `generated/walled-town/desert` | A sandstone town inside a wall with towers and gates | Hot deserts |
| `generated/walled-town/jungle` | A town of mossy stone and bamboo inside a wall | Tropical |
| `generated/walled-town/north` | A town of cobblestone and spruce inside a wall with towers and gates | Tundra |
| `generated/walled-town/plains` | A town of white walls and dark timber inside a wall | Forests, Temperate |

## Ruined towns

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/ruined-town/desert` | A sandstone town in ruins | Hot deserts |
| `generated/ruined-town/frozen` | A town in ruins under snow | Frozen |
| `generated/ruined-town/jungle` | A ruined town of mossy stone and bamboo | Tropical |
| `generated/ruined-town/north` | A ruined town of cobblestone and spruce | Tundra |
| `generated/ruined-town/plains` | A ruined town of white walls and dark timber | Estranged, Forests, Temperate |
| `generated/ruined-walled-town/desert` | A sandstone town and its wall in ruins | Hot deserts |
| `generated/ruined-walled-town/jungle` | A town of mossy stone and bamboo and its wall in ruins | Tropical |
| `generated/ruined-walled-town/north` | A town of cobblestone and spruce and its wall in ruins | Tundra |
| `generated/ruined-walled-town/plains` | A town of white walls and dark timber and its wall in ruins | Forests, Temperate |

## Stockades and forts

A stockade is a longhouse, a stable, a smithy and a few cottages inside a timber palisade. A fort has a watchtower, barracks, a stable and a smithy around a well, inside a wall with towers and a gate.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/stockade/north` | A stockade of cobblestone and spruce | Frozen, Tundra |
| `generated/stockade/plains` | A stockade of white walls and dark timber | Forests, Temperate |
| `generated/fort/desert` | A sandstone fort | Hot deserts |
| `generated/fort/savanna` | A mud brick fort | Hot, outside the deserts |
| `generated/ruined-fort/desert` | A sandstone fort in ruins | Hot deserts |
| `generated/ruined-fort/jungle` | A mossy stone brick fort in ruins | Tropical |
| `generated/ruined-fort/north` | A cobblestone fort in ruins | Frozen, Terralost, Tundra |
| `generated/ruined-fort/plains` | A stone brick fort in ruins | Estranged, Forests, Temperate |
| `generated/ruined-fort/savanna` | A mud brick fort in ruins | Hot, outside the deserts |

## Castles

A castle has a keep on its highest ground and a great hall, barracks, a stable, a smithy and cottages below it. The wall, with its towers and gate, follows the land.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/desert` | A sandstone castle | Hot deserts |
| `generated/castle/frozen` | A stone brick castle under snowy roofs | Frozen |
| `generated/castle/north` | A cobblestone castle under dark oak roofs | Tundra |
| `generated/castle/plains` | A stone brick castle under deepslate roofs, with a moat where the ground is level enough | Forests, Temperate |
| `generated/great-castle/grand` | A castle of dressed stone under dark prismarine roofs, with a chapel, a second wall around the keep, and a moat where the ground is level enough | Estranged, Forests, Temperate |
| `generated/worn-castle/desert` | A sandstone castle in ruins | Hot deserts |
| `generated/worn-castle/grand` | A castle of dressed stone in ruins | Estranged, Terralost |
| `generated/worn-castle/jungle` | A mossy stone brick castle in ruins | Tropical |
| `generated/worn-castle/north` | A cobblestone castle in ruins | Frozen, Tundra |
| `generated/worn-castle/plains` | A stone brick castle in ruins | Forests, Temperate |

## Monasteries

A monastery has a chapel, a dining hall, dormitories, a library and a barn around a cloister garden, inside a low wall.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/monastery/desert` | A sandstone monastery | Hot deserts |
| `generated/monastery/north` | A cobblestone monastery under dark oak roofs | Frozen, Tundra |
| `generated/monastery/plains` | A stone brick monastery under deepslate roofs | Forests, Temperate |
| `generated/monastery/ruined` | A stone brick monastery in ruins | Forests, Temperate, Terralost |

## Who lives there

Villagers live in the hamlets, towns, stockades, forts, castles and monasteries that still stand. Horses and donkeys are in the stables, and cows, sheep, pigs and chickens in the barns and pens. In the ruins, expect zombies and skeletons.

## Crypts and dungeons

Crypts lie under a mausoleum or a chapel. A dungeon has only a stairway in open ground to give it away, and goes down several levels.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/crypt/dark` | A mausoleum with stairs down to deepslate vaults, tombs, chests and a skeleton spawner | Estranged, Swamp, Terralost |
| `generated/crypt/desert` | A mausoleum with stairs down to sandstone vaults, tombs, chests and a skeleton spawner | Hot deserts |
| `generated/crypt/north` | A mausoleum with stairs down to deepslate vaults, tombs, chests and a skeleton spawner | Frozen, Tundra |
| `generated/crypt/plains` | A mausoleum with stairs down to stone brick vaults, tombs, chests and a skeleton spawner | Forests, Temperate |
| `generated/chapel-crypt/north` | A deepslate chapel with stairs down to vaults, tombs, chests and a skeleton spawner | Tundra |
| `generated/chapel-crypt/plains` | A stone brick chapel with stairs down to vaults, tombs, chests and a skeleton spawner | Forests, Temperate |
| `generated/dungeon/desert` | Stairs down to sandstone rooms and halls with loot and with skeleton and zombie spawners | Hot |
| `generated/dungeon/jungle` | Stairs down to mossy rooms and halls with loot and with skeleton and zombie spawners | Swamp, Tropical |
| `generated/dungeon/stone` | Stairs down to stone rooms and halls with loot and with skeleton and zombie spawners | Estranged, Forests, Frozen, Temperate, Terralost, Tundra |

## Mines

A mine is a mine head over a shaft. A ladder leads down to timbered tunnels with rails, ore, chests and a cave spider spawner. Mines keep to hills and mountains, so the table names biomes.

| Key | Region | Biomes |
|-----|--------|--------|
| `generated/mine/hot` | Hot | `hot/mountain-middle`, `hot/mountain-plains`, `mesa/dark`, `mesa/mesa`, `mesa/plateau`, `mesa/plateau-high`, `mesa/valleys`, `vanilla/wooded_badlands` |
| `generated/mine/jungle` | Tropical | `tropical/mountain`, `tropical/mountain-extreme`, `tropical/mountain-plains`, `tropical/plains-hills`, `tropical/rainforest-hills` |
| `generated/mine/north` | Frozen | `frozen/fields/hilly-plains`, `frozen/fields/mountain-spruce-winter`, `frozen/hills`, `frozen/mountains/large-mountain`, `frozen/mountains/mountian-alpha`, `frozen/pine-hills`, `frozen/spruce-hills`, `vanilla/jagged_peaks`, `vanilla/snowy_slopes` |
| | Tundra | `tundra/frosted-peaks`, `tundra/mountains`, `tundra/mountains-extended-cliffs` |
| `generated/mine/plains` | Forests | `mountain/cliffs`, `mountain/mountain`, `mountain/plains` |
| | Temperate | `mountain/cute_cliffs`, `mountain/plains`, `vanilla/stony_peaks`, `vanilla/windswept_gravelly_hills` |
| | Terralost | `terralost/alpine-grove`, `terralost/alpine-highlands` |
| | Tundra | `mountain/calcite-base`, `mountain/cliffs`, `mountain/forest`, `mountain/forest-extended`, `mountain/hills`, `mountain/mountain`, `mountain/pale-oak-highlands`, `mountain/plains` |

To change what a structure looks like or where it appears, fork the pack first, see [27 - Configuring Overworld](/iris/27-example-configuring-overworld).

Related: [18 - Structures Overview](/iris/18-structures-overview), [21c - Generated Structures](/iris/21c-generated-structures), [44 - Biome Catalog](/iris/44-biome-catalog).
