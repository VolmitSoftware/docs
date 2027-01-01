---
title: "Settings: Placing objects"
description: "Where trees, rocks and houses stand, and how they meet the ground"
published: true
date: 2026-12-31T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, object-placement"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

An object placement says which objects stand in a biome or region, how many of them, and how they are turned. It also says how an object meets the ground, so that a tree on a slope does not float.

How it works in the world is on [Object placement](/iris/20-object-placement).

## Marker on a block of an object {#blockmarker}

A marker on one block of a saved object. The object brings it along wherever it is placed.

Used by [Doors: Markers](/iris/studio/settings/doors#markers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Position**<br>`position`{#blockmarker-position} | The block that is marked, counted from the object's lowest north-western corner, which is 0, 0, 0. Creatures stand on it. A block holds one marker. | [Position](/iris/studio/settings/values#position) | **Required.** Starts as The defaults of [Position](/iris/studio/settings/values#position) |
| **Marker**<br>`marker`{#blockmarker-marker} | The marker the block gets. | Name of a file in [`markers`](/iris/studio/settings/markers) | **Required** |

## Object placement {#objectplacement}

Which objects stand somewhere, how often, and how they meet the ground.

Used on the pages [Biomes](/iris/studio/settings/biomes), [Regions](/iris/studio/settings/regions), [Placing objects](/iris/studio/settings/object-placement).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Place**<br>`place`{#objectplacement-place} | The objects to pick from. One is drawn for each spot. | List. Each entry: name of an object in `objects`, or of a [procedural object](/iris/studio/settings/procedural) with `procedural/` before it | **Required** |
| **Rotation**<br>`rotation`{#objectplacement-rotation} | How the object is turned. A procedural object with stairs, slabs or other blocks that have a direction only turns by quarters. | [Rotation](#objectrotation) | The defaults of [Rotation](#objectrotation) |
| **Mirror**<br>`mirror`{#objectplacement-mirror} | Whether the object can be flipped left to right. | `NONE` or `RANDOM`, see [what they do](#values-objectmirror) | `NONE` |
| **Clamp**<br>`clamp`{#objectplacement-clamp} | The heights between which the object can be. | [Heights of an object](#objectlimit) | The defaults of [Heights of an object](#objectlimit) |
| **Snow**<br>`snow`{#objectplacement-snow} | How deep the snow on top of the object can be, from 0 (none) to 1. | Number, 0 to 1 | `0` |
| **Is dolphin target**<br>`isDolphinTarget`{#objectplacement-isDolphinTarget} | Whether dolphins lead players to this object. | `true` or `false` | `false` |
| **Slope condition**<br>`slopeCondition`{#objectplacement-slopeCondition} | How steep the ground can be, measured 3 blocks around the spot. | [Slope](/iris/studio/settings/surface#slopeclip) | The defaults of [Slope](/iris/studio/settings/surface#slopeclip) |
| **Rotate towards slope**<br>`rotateTowardsSlope`{#objectplacement-rotateTowardsSlope} | Turns the front of the object downhill, to the nearest quarter. The lowest angle of the y axis is added, its highest angle and interval are not used. | `true` or `false` | `false` |
| **Chance**<br>`chance`{#objectplacement-chance} | The chance for each chunk, from 0 to 1. For more than one object in a chunk set it to 1 and use density. | Number, 0 to 1 | `1` |
| **Chance style**<br>`chanceStyle`{#objectplacement-chanceStyle} | Noise that the chance is multiplied by, so that objects gather in some places and get rare in others. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Separation**<br>`separation`{#objectplacement-separation} | The fewest blocks between two of these objects, counted apart on the surface and in caves. When it is above 0, there is one try for each chunk, and density and [`densityStyle`](#objectplacement-densityStyle) do not count. | Whole number, 0 to 128 | `0` |
| **Density**<br>`density`{#objectplacement-density} | How many to place in a chunk that passes the chance. It does not count when separation is set. | Whole number, 1 or more | `1` |
| **Density style**<br>`densityStyle`{#objectplacement-densityStyle} | A range and a noise that decide how many to place in a chunk, instead of density. | [Range with noise](/iris/studio/settings/noise#styledrange) | Not set |
| **Stilt settings**<br>`stiltSettings`{#objectplacement-stiltSettings} | How stilts look when mode is one of the stilt modes. | [Stilts](#stiltsettings) | Not set |
| **Vacuum settings**<br>`vacuumSettings`{#objectplacement-vacuumSettings} | How far the ground is bent when mode is one of the vacuum modes. | [Bent ground](#vacuumsettings) | Not set |
| **Bore extend max Y**<br>`boreExtendMaxY`{#objectplacement-boreExtendMaxY} | How many blocks above the object bore clears as well. | Whole number, 0 to 64 | `0` |
| **Markers**<br>`markers`{#objectplacement-markers} | Markers for blocks of this object, where mobs can spawn. | List. Each entry: [markers in an object](#objectmarker) | Empty |
| **Bore extend min Y**<br>`boreExtendMinY`{#objectplacement-boreExtendMinY} | How many blocks below the object bore clears as well. | Whole number, -1 to 64 | `0` |
| **Underwater**<br>`underwater`{#objectplacement-underwater} | Places the object on the bottom of the water instead of on its surface. Parts that would reach out of the water, lie buried in a slope or hang over an edge are left out, and nothing is placed where that would be most of the object. `forcePlace` allows what stands out of the water on purpose. | `true` or `false` | `false` |
| **Carving support**<br>`carvingSupport`{#objectplacement-carvingSupport} | Whether the object stands on the ground, in caves or both. | `SURFACE_ONLY`, `CARVING_ONLY` or `ANYWHERE`, see [what they do](#values-carvingmode) | `SURFACE_ONLY` |
| **Surface support buffer**<br>`surfaceSupportBuffer`{#objectplacement-surfaceSupportBuffer} | How many blocks around the foot of the object have to be solid ground. 0 only checks the foot itself. | Whole number, 0 to 16 | `2` |
| **Surface support depth**<br>`surfaceSupportDepth`{#objectplacement-surfaceSupportDepth} | How many blocks thick the ground below the foot of the object has to be. | Whole number, 1 to 16 | `2` |
| **Require surface support**<br>`requireSurfaceSupport`{#objectplacement-requireSurfaceSupport} | Set it to false to let the object stand over the opening of a cave. | `true` or `false` | `true` |
| **Ground whitelist**<br>`groundWhitelist`{#objectplacement-groundWhitelist} | The only blocks on which the object can stand, such as `minecraft:grass_block` or the tag `#minecraft:dirt`. Empty allows every block. An object with onwater looks at the water, one with underwater at the bottom below it. | List. Each entry: [block](/iris/studio/80-settings#block) or [block](/iris/studio/80-settings#block) or a tag that starts with `#` | Empty |
| **Ground blacklist**<br>`groundBlacklist`{#objectplacement-groundBlacklist} | Blocks on which the object never stands. It wins when a block is in [`groundWhitelist`](#objectplacement-groundWhitelist) too. | List. Each entry: [block](/iris/studio/80-settings#block) or [block](/iris/studio/80-settings#block) or a tag that starts with `#` | Empty |
| **Ground filter footprint**<br>`groundFilterFootprint`{#objectplacement-groundFilterFootprint} | Checks [`groundWhitelist`](#objectplacement-groundWhitelist) and [`groundBlacklist`](#objectplacement-groundBlacklist) below the whole object instead of only below its middle. | `true` or `false` | `false` |
| **Cave anchor mode**<br>`caveAnchorMode`{#objectplacement-caveAnchorMode} | Where in a cave the object sits: on the floor, on the ceiling or anywhere. It only counts in caves. | `PROFILE_DEFAULT`, `FLOOR`, `CEILING`, `CENTER` or `ANY`, see [what they do](#values-caveanchormode) | `PROFILE_DEFAULT` |
| **Headroom**<br>`headroom`{#objectplacement-headroom} | How high a cave has to be at the spot. It only counts in caves. | [Room above the floor](/iris/studio/settings/surface#headroom) | The defaults of [Room above the floor](/iris/studio/settings/surface#headroom) |
| **Heightmap**<br>`heightmap`{#objectplacement-heightmap} | Noise that takes the place of the height of the ground for this object. | [Noise layer](/iris/studio/settings/generators#noisegenerator) | Not set |
| **Smart bore**<br>`smartBore`{#objectplacement-smartBore} | Finds the rooms and pockets inside the object and fills them with air, so that no tree or rock ends up inside a house. | `true` or `false` | `false` |
| **Waterloggable**<br>`waterloggable`{#objectplacement-waterloggable} | Fills what the object empties in water with that water instead of air. Blocks that can hold water, such as fences and slabs, always hold the water they stand in. | `true` or `false` | `false` |
| **Onwater**<br>`onwater`{#objectplacement-onwater} | Places the object on the surface of the water, such as a boat. | `true` or `false` | `false` |
| **Meld**<br>`meld`{#objectplacement-meld} | Places only the blocks of the object that fall into solid ground. This takes a lot of work. | `true` or `false` | `false` |
| **From bottom**<br>`fromBottom`{#objectplacement-fromBottom} | Counts the place of the object from the bottom of the world up. | `true` or `false` | `false` |
| **Bottom**<br>`bottom`{#objectplacement-bottom} | Counts the height of the spot from the lowest block of the object instead of from its middle. It does not go well with an object that is tilted. | `true` or `false` | `false` |
| **Bore**<br>`bore`{#objectplacement-bore} | Clears the whole box of the object before it is placed. | `true` or `false` | `false` |
| **Warp**<br>`warp`{#objectplacement-warp} | Noise that bends the object, like a flag in the wind. | [Noise style](/iris/studio/settings/noise#generatorstyle) | The defaults of [Noise style](/iris/studio/settings/noise#generatorstyle) |
| **Mode**<br>`mode`{#objectplacement-mode} | How the object meets the ground. | One of [21 values](#values-objectplacemode) | `CENTER_HEIGHT` |
| **Edit**<br>`edit`{#objectplacement-edit} | Blocks of the object to swap for others. | List. Each entry: [swapped blocks](#objectreplace) | Empty |
| **Translate**<br>`translate`{#objectplacement-translate} | Moves the object away from its spot. | [Shift of an object](#objecttranslate) | `{"y": 0}` |
| **Scale**<br>`scale`{#objectplacement-scale} | The size of the object. Left out, the `allObjectScaleFactor` of the dimension counts. | [Size of an object](#objectscale) | Not set |
| **Loot**<br>`loot`{#objectplacement-loot} | Loot tables of the pack for the chests of this object. | List. Each entry: [loot in an object](#objectloot) | Empty |
| **Vanilla loot**<br>`vanillaLoot`{#objectplacement-vanillaLoot} | Loot tables of Minecraft for the chests of this object. | List. Each entry: [loot of Minecraft in an object](#objectvanillaloot) | Empty |
| **Override global loot**<br>`overrideGlobalLoot`{#objectplacement-overrideGlobalLoot} | Uses only the loot of this placement and ignores the loot of the biome, the region and the dimension. | `true` or `false` | `false` |
| **Trees**<br>`trees`{#objectplacement-trees} | The Minecraft trees that this object takes the place of when a player grows a sapling. | List. Each entry: [trees to replace](#tree) | Empty |
| **Allowed collisions**<br>`allowedCollisions`{#objectplacement-allowedCollisions} | Objects that this one may overlap. | List. Each entry: name of an object in `objects`, or of a [procedural object](/iris/studio/settings/procedural) with `procedural/` before it | Empty |
| **Forbidden collisions**<br>`forbiddenCollisions`{#objectplacement-forbiddenCollisions} | Objects that this one may not overlap. | List. Each entry: name of an object in `objects`, or of a [procedural object](/iris/studio/settings/procedural) with `procedural/` before it | Empty |
| **Force place**<br>`forcePlace`{#objectplacement-forcePlace} | Places the object even where its other limits forbid it. | `true` or `false` | `false` |

## Rotation {#objectrotation}

Whether and how an object is turned when it is placed.

Used by [Object placement: Rotation](#objectplacement-rotation).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#objectrotation-enabled} | Whether the object is turned at all. | `true` or `false` | `true` |
| **X axis**<br>`xAxis`{#objectrotation-xAxis} | Tilting around the east to west axis. | [Turning around an axis](#axisrotationclamp) | `{"min": 0, "max": 0, "interval": 0}` |
| **Y axis**<br>`yAxis`{#objectrotation-yAxis} | Turning around the upright axis. | [Turning around an axis](#axisrotationclamp) | `{"min": 0, "max": 0, "interval": 90, "enabled": true}` |
| **Z axis**<br>`zAxis`{#objectrotation-zAxis} | Tilting around the north to south axis. | [Turning around an axis](#axisrotationclamp) | `{"min": 0, "max": 0, "interval": 0}` |

## Turning around an axis {#axisrotationclamp}

The angles that an object can have around one axis.

Used by [Rotation: X axis](#objectrotation-xAxis), [Rotation: Y axis](#objectrotation-yAxis), [Rotation: Z axis](#objectrotation-zAxis).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#axisrotationclamp-min} | The smallest angle, in degrees. With 0 here and in max every angle is allowed. The same number in both sets one angle. | Number, -360 to 360 | **Required.** Starts as `0` |
| **Max**<br>`max`{#axisrotationclamp-max} | The largest angle, in degrees. With 0 here and in min every angle is allowed. The same number in both sets one angle. | Number, -360 to 360 | **Required.** Starts as `0` |
| **Interval**<br>`interval`{#axisrotationclamp-interval} | The step between two angles, in degrees. 90 allows quarter turns only, which looks best for most objects, because blocks are too coarse for other angles. | Number, 0 to 360 | **Required.** Starts as `0` |
| **Enabled**<br>`enabled`{#axisrotationclamp-enabled} | Whether objects turn around this axis. | `true` or `false` | `false` |

## Heights of an object {#objectlimit}

The lowest and highest height in the world at which an object can stand.

Used by [Object placement: Clamp](#objectplacement-clamp).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Minimum height**<br>`minimumHeight`{#objectlimit-minimumHeight} | The lowest height that the object can reach down to. | Whole number, -2048 to 2048 | `-2048` |
| **Maximum height**<br>`maximumHeight`{#objectlimit-maximumHeight} | The highest height that the object can reach up to. | Whole number, -2048 to 2048 | `2048` |

## Stilts {#stiltsettings}

How the lowest blocks of an object are repeated down to the ground.

Used by [Object placement: Stilt settings](#objectplacement-stiltSettings).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Y max**<br>`yMax`{#stiltsettings-yMax} | The most blocks that a stilt reaches down before [`overStilt`](#stiltsettings-overStilt) counts. | Whole number, 0 to 64 | `0` |
| **Y rand**<br>`yRand`{#stiltsettings-yRand} | Makes each stilt shorter by chance, always by fewer blocks than this number. 0 and 1 change nothing. | Whole number, 0 to 64 | `0` |
| **Over stilt**<br>`overStilt`{#stiltsettings-overStilt} | How many blocks the stilts go into the ground. It helps with the fast modes, which do not measure every spot. | Whole number, 0 to 64 | `0` |
| **Palette**<br>`palette`{#stiltsettings-palette} | The blocks of the stilts. Left out, they repeat the lowest layer of the object. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Exclude**<br>`exclude`{#stiltsettings-exclude} | Blocks that never turn into stilts. Chests and other blocks with contents never do. | List of [blocks](/iris/studio/80-settings#block) | Empty |
| **Organic max scan**<br>`organicMaxScan`{#stiltsettings-organicMaxScan} | For `ORGANIC_STILT` and `CEILING_HANG`: how many blocks away to look for solid ground. | Whole number, 1 to 256 | `48` |
| **Organic jitter**<br>`organicJitter`{#stiltsettings-organicJitter} | For `ORGANIC_STILT` and `CEILING_HANG`: by how many blocks a column that finds no ground is shortened at random, so that the underside is ragged. | Whole number, 0 to 32 | `3` |
| **Organic scratch**<br>`organicScratch`{#stiltsettings-organicScratch} | For `ORGANIC_STILT` and `CEILING_HANG`: how much of the tip of such a column can break off, from 0 to 1. 0 leaves it whole. | Number, 0 to 1 | `0.55` |

## Bent ground {#vacuumsettings}

How the ground bends to meet the foot of an object.

Used by [Object placement: Vacuum settings](#objectplacement-vacuumSettings).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Radius**<br>`radius`{#vacuumsettings-radius} | How many blocks around the object the ground is bent. 0 lets the place mode decide. | Whole number, 0 to 128 | `0` |
| **Falloff**<br>`falloff`{#vacuumsettings-falloff} | How the ground eases back to its own height. 1 is a straight slope, 2 a gentle bowl, and higher numbers stay flat near the object and drop at the edge. | Number, 0.25 to 8 | `2` |
| **Organic jitter**<br>`organicJitter`{#vacuumsettings-organicJitter} | For `VACUUM_ORGANIC`: how many blocks the edge moves in and out, so that it is not a clean circle. | Whole number, 0 to 64 | `4` |
| **Wave amplitude**<br>`waveAmplitude`{#vacuumsettings-waveAmplitude} | For `VACUUM_WAVY`: how many blocks high the waves in the slope are. They fade out at the object and at the outer edge. | Whole number, 0 to 64 | `3` |
| **Wave scale**<br>`waveScale`{#vacuumsettings-waveScale} | For `VACUUM_WAVY`: how tight the waves are. A wave is about 100 divided by this number of blocks long. | Number, 0.1 to 64 | `5` |

## Markers in an object {#objectmarker}

Puts a marker on certain blocks of an object.

Used by [Object placement: Markers](#objectplacement-markers).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Mark**<br>`mark`{#objectmarker-mark} | The blocks that get a marker. | List. Each entry: [block](/iris/studio/settings/blocks) | **Required** |
| **Marker**<br>`marker`{#objectmarker-marker} | The marker, by its file name. | Name of a file in [`markers`](/iris/studio/settings/markers) | **Required** |
| **Maximum markers**<br>`maximumMarkers`{#objectmarker-maximumMarkers} | The most markers in one object. | Whole number, 1 to 16 | `8` |
| **Exact**<br>`exact`{#objectmarker-exact} | Compares the states of the block too, not only its kind. | `true` or `false` | `false` |

## Swapped blocks {#objectreplace}

Swaps blocks of an object for others where it is placed.

Used by [Structures: Edit](/iris/studio/settings/structures#edit), [Object placement: Edit](#objectplacement-edit), [Object at a fixed place: Edit](#staticobject-edit).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Find**<br>`find`{#objectreplace-find} | The blocks to look for. | List. Each entry: [block](/iris/studio/settings/blocks) | **Required** |
| **Replace**<br>`replace`{#objectreplace-replace} | The blocks that take their place. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | **Required.** Starts as `{"palette": [{"block": "STONE"}]}` |
| **Exact**<br>`exact`{#objectreplace-exact} | Compares the states of the block too, not only its kind. | `true` or `false` | `false` |
| **Chance**<br>`chance`{#objectreplace-chance} | The chance for each block, from 0 to 1. | Number, 0 to 1 | `1` |

## Shift of an object {#objecttranslate}

Moves an object away from its place by some blocks.

Used by [Object placement: Translate](#objectplacement-translate).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Y**<br>`y`{#objecttranslate-y} | How many blocks the object moves up; negative values move it down. In the mode `FLOATING` this is the height of its lowest block above the bottom of the world: 100 puts it at y 36 in a world that starts at y -64. | Whole number, -4064 to 4064 | **Required.** Starts as `0` |
| **X**<br>`x`{#objecttranslate-x} | How many blocks to the east. | Whole number, -128 to 128 | `0` |
| **Y random**<br>`yRandom`{#objecttranslate-yRandom} | Moves the object up by a further random amount between 0 and this number; negative values move it down. | Whole number, -4064 to 4064 | `0` |
| **Z**<br>`z`{#objecttranslate-z} | How many blocks to the south. | Whole number, -128 to 128 | `0` |

## Size of an object {#objectscale}

Makes an object larger or smaller where it is placed.

Used by [Object placement: Scale](#objectplacement-scale).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Size**<br>`size`{#objectscale-size} | How large the object is. 0.5 is half the size and 2 is double. At 1, [`minimumScale`](#objectscale-minimumScale) and [`maximumScale`](#objectscale-maximumScale) count. | Number, 0.01 to 50 | `1` |
| **Variations**<br>`variations`{#objectscale-variations} | How many sizes Iris prepares between [`minimumScale`](#objectscale-minimumScale) and [`maximumScale`](#objectscale-maximumScale). More of them take more memory. | Whole number, 1 to 32 | `7` |
| **Minimum scale**<br>`minimumScale`{#objectscale-minimumScale} | The smallest size, when size is 1. | Number, 0.01 to 50 | `1` |
| **Maximum scale**<br>`maximumScale`{#objectscale-maximumScale} | The largest size, when size is 1. | Number, 0.01 to 50 | `1` |
| **Interpolation**<br>`interpolation`{#objectscale-interpolation} | How the object is smoothed when it is enlarged. | `NONE`, `TRILINEAR`, `TRICUBIC` or `TRIHERMITE`, see [what they do](#values-objectplacementscaleinterpolator) | `NONE` |

## Loot in an object {#objectloot}

The loot tables for the chests inside an object.

Used by [Object placement: Loot](#objectplacement-loot).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#objectloot-name} | The loot table of the pack. | Name of a file in [`loot`](/iris/studio/settings/loot) | **Required** |
| **Filter**<br>`filter`{#objectloot-filter} | The blocks that get this loot, such as only barrels. Empty means every container. | List. Each entry: [block](/iris/studio/settings/blocks) | Empty |
| **Exact**<br>`exact`{#objectloot-exact} | Compares the states of the block too, not only its kind. | `true` or `false` | `false` |
| **Weight**<br>`weight`{#objectloot-weight} | How often this table is picked compared with the others. | Whole number, 1 or more | `1` |

## Loot of Minecraft in an object {#objectvanillaloot}

Loot tables of Minecraft for the chests inside an object.

Used by [Object placement: Vanilla loot](#objectplacement-vanillaLoot).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#objectvanillaloot-name} | The loot table of Minecraft. | [Loot table](/iris/studio/80-settings#loot-table) | **Required** |
| **Filter**<br>`filter`{#objectvanillaloot-filter} | The blocks that get this loot, such as only barrels. Empty means every container. | List. Each entry: [block](/iris/studio/settings/blocks) | Empty |
| **Exact**<br>`exact`{#objectvanillaloot-exact} | Compares the states of the block too, not only its kind. | `true` or `false` | `false` |
| **Weight**<br>`weight`{#objectvanillaloot-weight} | How often this table is picked compared with the others. | Whole number, 1 or more | `1` |

## Trees to replace {#tree}

Which trees of Minecraft an object takes the place of when a player grows a sapling.

Used by [Object placement: Trees](#objectplacement-trees).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Tree types**<br>`treeTypes`{#tree-treeTypes} | The kinds of Minecraft trees that the object takes the place of. | List. Each entry: `TREE`, `BIG_TREE`, `REDWOOD`, `TALL_REDWOOD`, `BIRCH`, `JUNGLE`, `SMALL_JUNGLE`, `COCOA_TREE`, `JUNGLE_BUSH`, `RED_MUSHROOM`, `BROWN_MUSHROOM`, `SWAMP`, `ACACIA`, `DARK_OAK`, `MEGA_REDWOOD`, `MEGA_PINE`, `TALL_BIRCH`, `CHORUS_PLANT`, `CRIMSON_FUNGUS`, `WARPED_FUNGUS`, `AZALEA`, `MANGROVE`, `TALL_MANGROVE`, `CHERRY`, `PALE_OAK`, `PALE_OAK_CREAKING`, `RED_POPLAR`, `ORANGE_POPLAR` or `YELLOW_POPLAR` | **Required** |
| **Sizes**<br>`sizes`{#tree-sizes} | The squares of saplings that count. 2 by 2 means four saplings. | List. Each entry: [square of saplings](#treesize) | **Required** |

## Square of saplings {#treesize}

How many saplings stand next to each other.

Used by [Trees to replace: Sizes](#tree-sizes).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Width**<br>`width`{#treesize-width} | How many saplings wide the square is. | Whole number | **Required.** Starts as `1` |
| **Depth**<br>`depth`{#treesize-depth} | How many saplings deep the square is. | Whole number | **Required.** Starts as `1` |

## Object at a fixed place {#staticobject}

One object at one place in the world.

Used by [Dimensions: Static objects](/iris/studio/settings/dimensions#staticObjects), [Version of a landmark: Objects](/iris/studio/settings/image-maps#landmark-variant-objects).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Object**<br>`object`{#staticobject-object} | The object, by its name in the objects folder without `.iob`. | Name of an object in `objects`, or of a [procedural object](/iris/studio/settings/procedural) with `procedural/` before it | **Required** |
| **Position**<br>`position`{#staticobject-position} | The place in the world for the origin of the object. | [Position](/iris/studio/settings/values#position) | **Required** |
| **Regions**<br>`regions`{#staticobject-regions} | The object is placed only when the region at its X and Z is one of these, so the seed can choose between several landmarks. When the list is empty, any region will do. In a landmark, use several variants instead. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) | Empty |
| **Rotation**<br>`rotation`{#staticobject-rotation} | How the object is turned around its origin, in degrees. | [Rotation at a fixed place](#staticobjectrotation) | The defaults of [Rotation at a fixed place](#staticobjectrotation) |
| **Scale**<br>`scale`{#staticobject-scale} | The size of the object. 1 is as it was saved. Left out, the `allObjectScaleFactor` of the dimension counts. | Number, 0.01 to 50 | Not set |
| **Scale interpolation**<br>`scaleInterpolation`{#staticobject-scaleInterpolation} | How the object is smoothed when it is enlarged. `NONE` keeps large cubes. | `NONE`, `TRILINEAR`, `TRICUBIC` or `TRIHERMITE`, see [what they do](#values-objectplacementscaleinterpolator) | `NONE` |
| **Edit**<br>`edit`{#staticobject-edit} | Blocks of the object to swap for others. The object file stays as it is. | List. Each entry: [swapped blocks](#objectreplace) | Empty |
| **Bore**<br>`bore`{#staticobject-bore} | Clears the whole box of the object before it is placed. | `true` or `false` | `false` |
| **Smart bore**<br>`smartBore`{#staticobject-smartBore} | Clears the rooms and pockets inside the object before it is placed. | `true` or `false` | `false` |
| **Seed**<br>`seed`{#staticobject-seed} | A number that decides how edit draws its blocks. The same number always gives the same result, whatever the seed of the world. | Whole number | `0` |

## Rotation at a fixed place {#staticobjectrotation}

How far the object is turned, in degrees.

Used by [Object at a fixed place: Rotation](#staticobject-rotation).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **X**<br>`x`{#staticobjectrotation-x} | Degrees around the X axis. | Number, -360 to 360 | `0` |
| **Y**<br>`y`{#staticobjectrotation-y} | Degrees around the Y axis, the upright one. | Number, -360 to 360 | `0` |
| **Z**<br>`z`{#staticobjectrotation-z} | Degrees around the Z axis. | Number, -360 to 360 | `0` |

## Scattered procedural objects {#proceduralobjects}

Procedural objects that a biome or region scatters after the objects in its list.

Used by [Biomes: Procedural objects](/iris/studio/settings/biomes#proceduralObjects), [Regions: Procedural objects](/iris/studio/settings/regions#proceduralObjects).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Placements**<br>`recipes`{#proceduralobjects-recipes} | The placements, each with a procedural object in place, like procedural/rocks/boulder. In a cave, one with a param named room gets the free height there. | List. Each entry: [object placement](#objectplacement) | Empty |

## Values to choose from {#choices}

### Object placement, Carving support {#values-carvingmode}

Used by [Object placement: Carving support](#objectplacement-carvingSupport).

| Value | What it does |
|---|---|
| `SURFACE_ONLY` | Only on the ground, never in caves. |
| `CARVING_ONLY` | Only in caves, never on the ground. |
| `ANYWHERE` | On the ground and in caves. |

### Noise cave, Default object anchor {#values-caveanchormode}

Used by [Noise cave: Default object anchor](/iris/studio/settings/caves#caveprofile-defaultObjectAnchor), [Object placement: Cave anchor mode](#objectplacement-caveAnchorMode).

| Value | What it does |
|---|---|
| `PROFILE_DEFAULT` | Whatever the cave there is set to. |
| `FLOOR` | On the floor of a cave. |
| `CEILING` | At the ceiling of a cave. |
| `CENTER` | In the open space of a cave, with no floor or ceiling right next to it. |
| `ANY` | Anywhere in a cave. |

### Size of an object, Interpolation {#values-objectplacementscaleinterpolator}

Used by [Size of an object: Interpolation](#objectscale-interpolation), [Object at a fixed place: Scale interpolation](#staticobject-scaleInterpolation).

| Value | What it does |
|---|---|
| `NONE` | Does not smooth. The object is made of large cubes. |
| `TRILINEAR` | Smooths well, but takes time. |
| `TRICUBIC` | Smooths better, but takes much more time. |
| `TRIHERMITE` | Smooths as well as `TRICUBIC`, and takes much more time than `TRILINEAR`. |

### Object as a part, Mirror {#values-objectmirror}

Used by [Object as a part: Mirror](/iris/studio/settings/procedural-parts#partobject-mirror), [Object placement: Mirror](#objectplacement-mirror).

| Value | What it does |
|---|---|
| `NONE` | Always as it was made. |
| `RANDOM` | Flipped or not at random, half the time each. |

### Place mode {#values-objectplacemode}

Used by [Noise cave: Default object place mode](/iris/studio/settings/caves#caveprofile-defaultObjectPlaceMode), [Object placement: Mode](#objectplacement-mode).

| Value | What it does |
|---|---|
| `CENTER_HEIGHT` | Takes the height of the ground below the middle of the object and uses it for the whole object. A procedural object rests on the ground below its own lowest blocks instead, so nothing hangs over a slope. |
| `MAX_HEIGHT` | Uses the highest ground below the object. No part of it is buried, but it can stick out over a cliff. |
| `FAST_MAX_HEIGHT` | Like `MAX_HEIGHT`, but measures only 4 points. |
| `MIN_HEIGHT` | Uses the lowest ground below the object. No part of it sticks out over a cliff, but a lot of it can be buried. |
| `FAST_MIN_HEIGHT` | Like `MIN_HEIGHT`, but measures only 4 points. |
| `STILT` | Like `MAX_HEIGHT`, and repeats the lowest blocks of the object down to the ground. It measures every spot, so keep it for structures. |
| `FAST_STILT` | Like `STILT`, but measures only a few points. Set `overStilt` so that the stilts reach the ground everywhere. |
| `MIN_STILT` | Like `MIN_HEIGHT`, and repeats the lowest blocks of the object down to the ground. It measures every spot, so keep it for structures. |
| `FAST_MIN_STILT` | Like `MIN_STILT`, but measures only a few points. Set `overStilt` so that the stilts reach the ground everywhere. |
| `CENTER_STILT` | Like `CENTER_HEIGHT`, and repeats the lowest blocks of the object down to the ground. It measures every spot, so keep it for structures. |
| `ERODE_STILT` | Stilts that get narrower toward the bottom, like an ice cream cone, with a rough surface. |
| `ORGANIC_STILT` | In caves, moves the object down until it rests on the floor. Small gaps below rock and soil are closed with rock, and longer ones get a short ragged root. Without a floor in reach the object is left out. Outside of caves the lowest blocks reach down to solid ground. `organicMaxScan`, `organicJitter` and `organicScratch` in `stiltSettings` change it. |
| `CEILING_HANG` | Turns the object upside down and hangs it from the ceiling of a cave. Gaps are closed as with `ORGANIC_STILT`. Without a ceiling in reach the object is left out. `organicMaxScan`, `organicJitter` and `organicScratch` in `stiltSettings` change it. |
| `VACUUM` | Bends the ground up or down to meet the foot of the object, and back to its own height around it. radius and falloff in `vacuumSettings` change it. |
| `VACUUM_HIGH` | Like `VACUUM`, over a wider area and with finer steps. It takes more time. |
| `VACUUM_FAST` | Like `VACUUM`, over a smaller area and with coarser steps. Use it for many objects. |
| `VACUUM_ORGANIC` | Like `VACUUM`, with an uneven edge instead of a clean bowl. |
| `VACUUM_WAVY` | Like `VACUUM`, with gentle waves in the slope. `waveAmplitude` and `waveScale` in `vacuumSettings` change them. |
| `PAINT` | Pushes every column of the object down to the ground, as if it melted over the hills. |
| `FLOATING` | Places the object at the height that y of translate sets, counted from the bottom of the world. Terrain, water and caves are not looked at. It is meant for things in the sky and for shapes inside the rock. |
| `STRUCTURE_PIECE` | Used by Iris itself for the buildings of a structure. Do not pick it for objects. |
