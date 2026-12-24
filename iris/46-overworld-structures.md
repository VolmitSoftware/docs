---
title: "Built-In Pack Structures"
description: "The towns, castles, ruins, sites and dungeons that generate in the built-in Overworld and Underworld packs, and where to find them"
published: true
date: 2026-12-24T20:00:00.000Z
tags: "iris, overworld, underworld, structures"
editor: markdown
dateCreated: 2026-12-23T06:00:00.000Z
---
The built-in Overworld and Underworld packs generate the structures below, under the same keys and in the same regions and biomes. Every key starts with `generated/`, and every one is a [generated structure](/iris/21c-generated-structures), laid out a little differently each time. The tables describe the materials of Overworld; see [In Underworld](#in-underworld) for the other pack. To change one or to build your own, see [Generated structures](/iris/studio/63b-generated-structures) in the Iris Studio guide.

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
| Dark woods | Forests: `temperate/reaching-forest-violet`, `tundra/redwood-forest`, `vanilla/old_growth_pine_taiga`<br>Temperate: `temperate/croak`, `temperate/pale-denmyre`, `temperate/pale-oak-forest`<br>Tundra: `mountain/pale-oak-highlands`, `tundra/redwood-forest`, `tundra/sequia-redwoods`, `tundra/spruce-denmyre` |
| Cherry groves | Temperate: `temperate/cherry-blossom-forest`, `temperate/osaka-red-forest`, `temperate/osaka-violet-forest`, `temperate/sakura-forest`, `vanilla/cherry_grove`<br>Forests: `temperate/osaka-red-forest` |

"Hot" alone means the whole region. Magnetics and Prismatics have crystal vaults under the ground and nothing above it.

A few biomes differ from the rest of their region:

- `tundra/autumn`, `tundra/forest` and `tundra/redwood-forest` belong to both Forests and Tundra. They have the buildings and sites of both.
- `tundra/frosted-peaks`, `tundra/frosted-peaks-extended`, `vanilla/stony_peaks` and `vanilla/sunflower_plains` are snowy and have the buildings and sites of Frozen. Crypts, dungeons and mines are those of their own region.
- In Estranged, hamlets, towns and castles are [crooked](#crooked-places) or in ruins, and forts are ruins.
- In `temperate/roughplains`, `vanilla/cherry_grove`, `tropical/volcanic-plains` and `tropical/volcanoes`, hamlets, towns and castles are ruins. Only [pagoda places](#pagoda-places) are lived in there: the town and the castle in `temperate/roughplains`, all of them in `vanilla/cherry_grove`, the castle and the shrine in the two volcanic biomes.

## How far apart they are

Distances are in chunks. Each row is counted on its own. Where the ground does not suit a structure, its place stays empty.

| Structures | One about every | Never closer than |
|------------|-----------------|-------------------|
| Lone ruins | 18 | 7 |
| Camps, stone circles, henges, graveyards, temples and shrines, fairy rings, haunted manors, gingerbread houses | 26 | 11 |
| Castles and monasteries in the hot deserts | 36 | 16 |
| Mines | 40 | 16 |
| Hamlets | 56 | 24 |
| Crypts | 64 | 28 |
| Forts and stockades | 66 | 28 |
| Walled towns, and pagoda towns | 68 | 30 |
| Castles and monasteries | 78 | 34 |
| Dungeons | 80 | 34 |
| Ruined towns | 90 | 40 |
| Towns | 96 | 42 |

Large structures also keep clear of each other, whatever their kind. Between the centres of two towns, forts, castles or monasteries lie at least 400 blocks. To a hamlet or a haunted manor it is 250 blocks, and to a gingerbread house 200.

Domed towns count as towns, and in the hot deserts also as walled towns. In Estranged and Swamp, `bone-pit` also takes turns with the crypts.

## Camps

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/camp/desert-camp` | Tents and stores around a campfire, with a chest | Hot |
| `generated/camp/plains-camp` | Tents and stores around a campfire, with a chest | Estranged, Forests, Frozen, Swamp, Temperate, Tropical, Tundra |

## Stone circles and henges

A stone circle is a ring of standing stones around an altar, some of them fallen. A henge adds trilithons: two upright stones with a third across the top.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/stone-circle/dark-stone-circle` | A stone circle of blackstone | Estranged, Terralost, `tropical/volcanic-plains`, `tropical/volcanoes` |
| `generated/stone-circle/frozen-stone-circle` | A stone circle of pale stone bricks and diorite | Frozen |
| `generated/stone-circle/northern-stone-circle` | A stone circle of deepslate | Tundra |
| `generated/stone-circle/plains-stone-circle` | A stone circle of grey stone | Forests, Temperate |
| `generated/stone-circle/savanna-stone-circle` | A stone circle of granite or red sandstone | Hot, outside the deserts |
| `generated/stone-circle/swamp-stone-circle` | A stone circle of mossy stone or mud bricks | Swamp, Tropical |
| `generated/henge/northern-henge` | A henge of deepslate | Tundra |
| `generated/henge/plains-henge` | A henge of grey stone or white marble | Estranged, Forests, Temperate |

## Graveyards

A path runs between the rows to a mausoleum or a monument, or to a chapel in `plains-graveyard` and `northern-graveyard`.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/graveyard/dark-graveyard` | Rows of blackstone headstones and tombs, fenced in, with dead trees | Estranged, Terralost |
| `generated/graveyard/desert-graveyard` | Rows of sandstone headstones and tombs, fenced in | Hot |
| `generated/graveyard/northern-graveyard` | Rows of deepslate headstones and tombs, fenced in, with dead trees | Frozen, Tundra |
| `generated/graveyard/plains-graveyard` | Rows of grey headstones and tombs, fenced in, with dead trees | Forests, Temperate |
| `generated/graveyard/swamp-graveyard` | Rows of mossy or mud brick headstones and tombs, fenced in, with dead trees | Swamp |

## Temples

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/temple/desert-temple` | A paved avenue between sandstone columns, leading to a shrine | Hot deserts |
| `generated/temple/jungle-temple` | A paved avenue between mossy columns, leading to a step pyramid | Tropical |
| `generated/temple/mountain-temple` | A paved avenue between columns of deepslate or pale stone, leading to a shrine | Frozen, Terralost, Tundra |
| `generated/temple/plains-temple` | A paved avenue between white marble columns, leading to a shrine | Estranged, Forests, Temperate |

## Lone ruins

One ruin stands on its own: a wall, a corner, an arch, a few pillars, a colonnade or a well, and less often a house, a chapel or a watchtower. A house or a watchtower may hold a chest. Ruins keep to even, dry ground and never stand inside another structure. Where stone and moss do not fit, a single standing stone takes their place.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/ruin/house-ruins` | One ruin of old stone | Forests, Swamp, Temperate, Tropical, Tundra, `mushroom/forest`, `mushroom/forest-extended`, `mushroom/plains` |
| `generated/menhir/dark-menhir` | One standing stone of blackstone | `tropical/volcanic-plains`, `tropical/volcanoes` |
| `generated/menhir/frozen-menhir` | One standing stone of pale stone bricks and diorite | `tundra/frosted-peaks`, `tundra/frosted-peaks-extended`, `vanilla/stony_peaks`, `vanilla/sunflower_plains` |
| `generated/menhir/pale-menhir` | One standing stone of white marble | `temperate/roughplains`, `vanilla/cherry_grove` |

## Hamlets

A hamlet is a few cottages, farmhouses and barns around a well, with gardens and fields. Some have a windmill.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/hamlet/abandoned-hamlet` | A hamlet in ruins with overgrown fields | Estranged, `temperate/roughplains`, `vanilla/cherry_grove` |
| `generated/hamlet/desert-hamlet` | A sandstone hamlet with wheat and cactus | Hot deserts |
| `generated/hamlet/frozen-hamlet` | Longhouses and cottages under snowy roofs, with potatoes, berries and animal pens | Frozen |
| `generated/hamlet/jungle-hamlet` | A hamlet of mossy stone and bamboo with melons, sugar cane and animal pens | Tropical |
| `generated/hamlet/northern-hamlet` | Longhouses and cottages of cobblestone and spruce, with grain, potatoes and animal pens | Tundra |
| `generated/hamlet/plains-hamlet` | A hamlet of white walls and dark timber with wheat, carrots, beetroots and animal pens | Forests, Temperate |
| `generated/hamlet/savanna-hamlet` | A hamlet of white terracotta and acacia with wheat and animal pens | Hot, outside the deserts |

## Towns

A town has townhouses, cottages, an inn, a chapel and a smithy around a square, with street lamps, market stalls, gardens and fields. Some also have a library, a stable, a warehouse or a watchtower.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/town/desert-town` | A sandstone town | Hot deserts |
| `generated/town/grand-town` | A rich town of dressed stone under dark prismarine roofs | Forests, Temperate |
| `generated/town/jungle-town` | A town of mossy stone and bamboo | Tropical |
| `generated/town/northern-town` | A town of cobblestone and spruce, with longhouses | Tundra |
| `generated/town/plains-town` | A town of white walls and dark timber | Forests, Temperate |
| `generated/town/savanna-town` | A town of white terracotta and acacia | Hot, outside the deserts |
| `generated/walled-town/desert-walled-town` | A sandstone town inside a wall with towers and gates | Hot deserts |
| `generated/walled-town/jungle-walled-town` | A town of mossy stone and bamboo inside a wall | Tropical |
| `generated/walled-town/northern-walled-town` | A town of cobblestone and spruce inside a wall with towers and gates | Tundra |
| `generated/walled-town/plains-walled-town` | A town of white walls and dark timber inside a wall | Forests, Temperate |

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
| `generated/ruined-walled-town/ruined-northern-walled-town` | A town of cobblestone and spruce and its wall in ruins | Tundra, `vanilla/stony_peaks`, `vanilla/sunflower_plains` |
| `generated/ruined-walled-town/ruined-plains-walled-town` | A town of white walls and dark timber and its wall in ruins | Forests, Temperate |

## Stockades and forts

A stockade is a longhouse, a stable, a smithy and a few cottages inside a timber palisade. A fort has a watchtower, barracks, a stable and a smithy around a well, inside a wall with towers and a gate.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/stockade/northern-stockade` | A stockade of cobblestone and spruce | Frozen, Tundra |
| `generated/stockade/plains-stockade` | A stockade of white walls and dark timber | Forests, Temperate |
| `generated/fort/desert-fort` | A sandstone fort | Hot deserts |
| `generated/fort/savanna-fort` | A mud brick fort | Hot, outside the deserts |
| `generated/ruined-fort/ruined-desert-fort` | A sandstone fort in ruins | Hot deserts |
| `generated/ruined-fort/ruined-jungle-fort` | A mossy stone brick fort in ruins | Tropical |
| `generated/ruined-fort/ruined-northern-fort` | A cobblestone fort in ruins | Frozen, Terralost, Tundra, `vanilla/stony_peaks`, `vanilla/sunflower_plains` |
| `generated/ruined-fort/ruined-plains-fort` | A stone brick fort in ruins | Estranged, Forests, Temperate |
| `generated/ruined-fort/ruined-savanna-fort` | A mud brick fort in ruins | Hot, outside the deserts |

## Castles

A castle has a keep on its highest ground and a great hall, barracks, a stable, a smithy and cottages below it. The wall, with its towers and gate, follows the land.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/desert-castle` | A sandstone castle | Hot deserts |
| `generated/castle/frozen-castle` | A stone brick castle under snowy roofs | Frozen |
| `generated/castle/northern-castle` | A cobblestone castle under dark oak roofs | Tundra |
| `generated/castle/plains-castle` | A stone brick castle under deepslate roofs, with a moat where the ground is level enough | Forests, Temperate |
| `generated/great-castle/great-castle` | A castle of dressed stone under dark prismarine roofs, with a chapel, a second wall around the keep, and a moat where the ground is level enough | Forests, Temperate |
| `generated/worn-castle/worn-desert-castle` | A sandstone castle in ruins | Hot deserts |
| `generated/worn-castle/worn-grand-castle` | A castle of dressed stone in ruins | Estranged, Terralost |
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

Tall, narrow houses that lean and get wider toward the top, with big lit windows and steep dark roofs whose tips bend over. Between them stand spiral trees, skull lamps, pumpkin fields and iron fences. The walls are grey, purple, green or striped in black and white.

![A crooked town with a clock tower beside a river, and a crooked castle with a moat](https://media.volmitsoftware.com/iris-assets/structures/crooked.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/crooked-castle` | A castle of crooked towers with bent hats and spiked battlements around a yard, with a moat where the ground is level enough | Estranged, Forests, Swamp, Terralost |
| `generated/graveyard/crooked-graveyard` | Rings of graves around a hill with a spiral top, inside iron spikes | Estranged, Swamp, Terralost, dark woods |
| `generated/hamlet/crooked-hamlet` | A few crooked houses with dead gardens and pumpkin fields, some with a witch hut on stilts | Estranged, Swamp, dark woods |
| `generated/manor/haunted-manor` | A haunted house behind an iron fence, with tombs, a swing, a dry fountain, thorns and giant skulls | Estranged, Swamp, Terralost, dark woods |
| `generated/town/crooked-town` | A crooked town with a clock tower, an inn, a chapel, a coffin maker and churchyards | Estranged, Forests, Swamp |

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

Cottages with sagging roofs of thatch, moss, red tiles or cherry blossom, round houses under bent pointed hats, chimneys of rough stone and houses built into small hills. Giant pumpkins and tulip beds stand between them.

![A storybook town with bent roofs, and a storybook castle with copper-green tower roofs](https://media.volmitsoftware.com/iris-assets/structures/storybook.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/storybook-castle` | A castle of sandstone, mossy stone or white walls, with bent pointed roofs on every tower and a moat where the ground is level enough | Forests, Temperate |
| `generated/cottage/gingerbread-house` | A gingerbread house with an icing roof, inside a ring of sweets, lollipops and candy canes | Woods of Forests, Temperate and Tundra, listed below |
| `generated/hamlet/storybook-hamlet` | A few storybook cottages with gardens and pumpkin fields | Forests, Temperate |
| `generated/town/storybook-town` | A storybook town with a mill, a bakery and flower fields | Forests, Temperate |

![A gingerbread house with an icing roof between giant lollipops and candy canes](https://media.volmitsoftware.com/iris-assets/structures/gingerbread-house.webp)

The gingerbread house stands in these biomes:

- Forests: `temperate/birch-tall`, `temperate/combo-forest`, `temperate/flower-forest`, `temperate/osaka-red-forest`, `temperate/reaching-forest-violet`, `tundra/autumn`, `tundra/forest`, `vanilla/old_growth_birch_forest`, `vanilla/old_growth_pine_taiga`, `vanilla/windswept_forest`
- Temperate: `temperate/birch-forest`, `temperate/cherry-blossom-forest`, `temperate/combo-forest`, `temperate/longtree-forest`, `temperate/oak-forest`, `temperate/oak-forest-flat`, `temperate/osaka-red-forest`, `temperate/osaka-violet-forest`, `temperate/pale-oak-forest`, `temperate/reaching-forest`, `temperate/sakura-forest`, `vanilla/cherry_grove`
- Tundra: `tundra/autumn`, `tundra/forest`

Villagers live in the hamlets, towns and castles. A witch lives in the gingerbread house.

## Domed places

Rounded clay houses grown together like termite hills, with coloured domes and thin twisted towers that end in gold. Striped awnings shade the streets, and palms stand beside the fountains. The domes are turquoise, ruby or ivory.

![A walled domed town in a desert, and a domed palace with twisted towers](https://media.volmitsoftware.com/iris-assets/structures/domed.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/domed-palace` | A palace of domes and towers with gardens and fountains inside a wall | Hot |
| `generated/hamlet/domed-hamlet` | A few domed houses with awnings, palms and fields | Hot |
| `generated/temple/domed-shrine` | A tiled court with lamps, palms and fountains, leading to a domed hall | Hot |
| `generated/town/domed-town` | A domed town with markets, a bath house, an inn and stables, inside a wall with pointed battlements | Hot |

Villagers and wandering traders live here, with camels in the stables.

## Pagoda places

White houses between red or dark posts, with roofs stacked one over the other. The roof corners sweep up, and lanterns hang under them. The roofs are dark prismarine, slate or cherry.

![A walled pagoda town with a tall pagoda in the middle](https://media.volmitsoftware.com/iris-assets/structures/pagoda.webp)

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/castle/pagoda-castle` | A castle with a tall keep and a great hall inside two walls, with a moat where the ground is level enough | Temperate, Tropical |
| `generated/hamlet/pagoda-hamlet` | A few houses with rice fields, tea rows and orchards | Tropical, cherry groves |
| `generated/temple/pagoda-shrine` | A walled court with stone lanterns, lions and bells, leading to a shrine hall | Tropical, cherry groves |
| `generated/town/pagoda-town` | A walled town around a tall pagoda, with tea houses, workshops, a training hall and gardens | Temperate, Tropical |

Villagers live here, and iron golems guard the gates. Pandas, cats and parrots share the gardens.

## Who lives there

Villagers live in the hamlets, towns, stockades, forts, castles and monasteries that still stand, except in the [crooked places](#crooked-places). Horses and donkeys are in the stables, and cows, sheep, pigs and chickens in the barns and pens. In the ruins, expect zombies and skeletons. Underworld has its own inhabitants, see below.

## In Underworld

The layouts, sizes and places are those of Overworld, built of Nether materials:

| In the key | Walls | Timber or pillars | Roofs |
|------------|-------|-------------------|-------|
| `plains`, `abandoned` | Quartz, with nether brick fortifications | Crimson stem | Crimson planks |
| `northern` | Basalt and blackstone | Warped stem | Red nether bricks |
| `frozen` | Smooth basalt | Warped stem | Smooth quartz |
| `desert` | Quartz bricks | Quartz pillars | Red nether bricks |
| `savanna` | Crimson planks, with soul soil fortifications | Bone blocks | Nether bricks |
| `jungle` | Blackstone | Crimson stem | Warped planks |
| `grand`, `great-castle` | Polished blackstone bricks | Polished basalt | Warped planks |

Fields and gardens grow nether wart, nylium plants, fungi and shroomlights. Moats and wells hold lava, and beds of magma replace the water between the rows.

Standing stones are nether bricks, blackstone, bone blocks or quartz. Crypts and the stone, desert and jungle dungeons are nether bricks, polished blackstone bricks or red nether bricks, and mines have frames of crimson or warped stems or polished basalt.

Piglins live in the places that still stand, with armed piglins and piglin brutes as guards. Hoglins and striders take the place of the farm animals. In the ruins, expect zombified piglins, skeletons and wither skeletons.

The styles with a look of their own keep their shapes:

| In the key | What it is built of | Who lives there |
|------------|---------------------|-----------------|
| `crooked`, `haunted` | Warped or crimson planks, basalt, bone or blackstone, under nether brick roofs, with soul lanterns | Zombified piglins, skeletons, wither skeletons and piglin brutes, with a blaze as the master |
| `toadstool`, `fairy-ring` | Stems of bone, basalt or warped hyphae under caps of nether wart, warped wart or crying obsidian, with glowing spots | Piglins, hoglins and striders |
| `storybook` | Crimson hyphae, soul soil or quartz under roofs of nether wart, warped wart or crimson planks | Piglins with guards, hoglins and striders |
| `gingerbread` | Red nether brick walls under a white icing roof, with sweets of bone, gold, nether wart and warped wart | A wither skeleton and a hoglin |
| `domed` | Red nether bricks, quartz or blackstone, with domes of the same and shroomlights | Piglins, striders, blazes and magma cubes |
| `pagoda` | Quartz between crimson, nether brick or blackstone posts, under roofs of warped planks, blackstone bricks or crimson planks | Piglins, hoglins and striders, with piglin brutes and wither skeletons as guards |

In the other dungeons, lava fills the canals and pools. `ice-vault` is white quartz, `dwarven-hall`, `old-prison` and `crystal-vault` are blackstone, and `goblin-den` and `spore-burrow` run through netherrack. Blazes guard the crystal vault, and magma cubes the spider nest and the deep mine. In `goblin-den` the goblins are piglins, and piglin brutes lead them. In the rest, expect skeletons, wither skeletons and zombified piglins.

## Crypts

Crypts lie under a mausoleum or a chapel.

| Key | What stands there | Where |
|-----|-------------------|-------|
| `generated/crypt/dark-crypt` | A mausoleum with stairs down to deepslate vaults, tombs, chests and a skeleton spawner | Estranged, Swamp, Terralost |
| `generated/crypt/desert-crypt` | A mausoleum with stairs down to sandstone vaults, tombs, chests and a skeleton spawner | Hot deserts |
| `generated/crypt/northern-crypt` | A mausoleum with stairs down to deepslate vaults, tombs, chests and a skeleton spawner | Frozen, Tundra |
| `generated/crypt/plains-crypt` | A mausoleum with stairs down to stone brick vaults, tombs, chests and a skeleton spawner | Forests, Temperate |
| `generated/chapel-crypt/northern-chapel-crypt` | A deepslate chapel with stairs down to vaults, tombs, chests and a skeleton spawner | Tundra |
| `generated/chapel-crypt/plains-chapel-crypt` | A stone brick chapel with stairs down to vaults, tombs, chests and a skeleton spawner | Forests, Temperate |

## Dungeons

Look for the way in: every dungeon has its own above the ground. Behind it lie corridors and rooms with loot on one or more levels. The main hall is at the far end of the last level.

Some hide a room that is walled up: `clay-army-tomb`, `crystal-vault`, `dwarven-hall`, `goblin-den`, `haunted-catacombs`, `lost-library` and `old-prison`. A patch of rubble two blocks high at the end of a corridor shows where to dig.

![A cut through the haunted catacombs: a leaning tomb above the ground and four levels below it](https://media.volmitsoftware.com/iris-assets/structures/haunted-catacombs.webp)

| Key | Levels | What you find | Mobs | Where |
|-----|--------|---------------|------|-------|
| `generated/dungeon/bone-pit` | 1 | A gaping beast skull leads to a hall of ribs, crypts of skulls and a bone chapel | Bogged from spawners | Estranged, Hot, Swamp |
| `generated/dungeon/clay-army-tomb` | 1 | A burial mound over ranks of clay soldiers, a hall of chariots, a map with rivers of quicksilver and the hall of the Clay Emperor | Husks, parched, the Clay Emperor | Tropical |
| `generated/dungeon/crystal-vault` | 1 | A broken dome or a crystal cleft leads to calcite rooms with amethyst, an observatory, a wizard's workshop and a giant crystal heart | Witches from spawners | Magnetics, Prismatics, Terralost |
| `generated/dungeon/desert-dungeon` | 3 | Stairs in open ground lead down to sandstone rooms and halls | Skeletons and zombies from spawners | Hot |
| `generated/dungeon/dwarven-hall` | 1 | A gate leads to pillared halls, a drinking hall with a gallery, a forge, bridges over lava and a throne | Zombies and skeletons | Terralost, Tundra |
| `generated/dungeon/goblin-den` | 2 | A shaft under a hollow stump or a troll's toll house leads to narrow burrows, a kitchen, stolen goods, a villager in a cage, an arrow trap and a troll bridge | Small zombies as goblins, a troll, the Goblin Chief | Forests, Temperate |
| `generated/dungeon/haunted-catacombs` | 4 | A leaning tomb over striped corridors, a ball of the dead, a witch's kitchen and an organ pit | Skeletons, zombies, a witch, the Organist | Estranged, Swamp, `temperate/pale-denmyre`, `temperate/pale-oak-forest`, `temperate/reaching-forest-violet`, `tundra/redwood-forest`, `vanilla/old_growth_pine_taiga` |
| `generated/dungeon/ice-vault` | 1 | A sunken spire leads to a frozen ballroom, a frozen fountain, an ice gallery and a throne | Strays from spawners | Frozen |
| `generated/dungeon/jungle-dungeon` | 3 | Stairs in open ground lead down to mossy rooms and halls | Skeletons and zombies from spawners | Swamp, Tropical |
| `generated/dungeon/lost-library` | 1 | A pavilion of books leads to reading halls with galleries, a labyrinth of shelves, a map room and a sealed archive | Zombie villagers from spawners | Estranged, Temperate |
| `generated/dungeon/old-prison` | 2 | A prison gate leads to blocks of cells, an execution yard and a strongroom | Zombies and husks from spawners | Forests, Temperate |
| `generated/dungeon/spider-nest` | 2 | A shaft in a web hollow leads to webbed burrows, a larder of cocoons, an egg chamber and a deep funnel of webs | Spiders and cave spiders from spawners | Forests, Swamp, Tropical |
| `generated/dungeon/spore-burrow` | 2 | A hollow toadstool leads to round tunnels, a grove of glowing mushrooms, a spore pool and the hall of the Mushroom King | Bogged, slimes, mooshrooms, the Mushroom King | Mushroom |
| `generated/dungeon/stone-dungeon` | 3 | Stairs in open ground lead down to stone rooms and halls | Skeletons and zombies from spawners | Estranged, Forests, Frozen, Temperate, Terralost, Tundra |
| `generated/dungeon/sunken-cistern` | 1 | Stairs lead to a flooded hall of columns, canals, a sunken barge, an old bath, a domed hall with a gallery and a sultan's tomb | Drowned, husks, the Drowned Sultan | Hot |

![Four halls: dwarven hall, crystal vault, ice vault and lost library](https://media.volmitsoftware.com/iris-assets/structures/dungeon-halls.webp)

![The sunken cistern and a level of the spore burrow, seen from above without their ceilings](https://media.volmitsoftware.com/iris-assets/structures/dungeon-levels.webp)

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

To change what a structure looks like or where it appears, fork the pack first, see [27 - Configuring Overworld](/iris/27-example-configuring-overworld).

Related: [18 - Structures Overview](/iris/18-structures-overview), [21c - Generated Structures](/iris/21c-generated-structures), [44 - Biome Catalog](/iris/44-biome-catalog).
