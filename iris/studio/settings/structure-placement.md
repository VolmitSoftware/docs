---
title: "Settings: Placing structures"
description: "Where structures stand, and which ones Minecraft builds itself"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, structure-placement"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

These settings decide where structures stand, how far apart they are, and what happens to the ground around them. They also control the villages, strongholds and other structures that Minecraft builds itself.

How it works in the world is on [Structures overview](/iris/18-structures-overview).

## Structure placement {#structureplacement}

Which structures generate in a biome, a region or the dimension, where, and how often.

Used by [Biomes: Structures](/iris/studio/settings/biomes#structures), [Dimensions: Structures](/iris/studio/settings/dimensions#structures), [Regions: Structures](/iris/studio/settings/regions#structures).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Structures**<br>`structures`{#structureplacement-structures} | The structures of this pack that can be placed here. Leave it empty when [`nativeStructures`](#structureplacement-nativeStructures) names the ones to place. | List. Each entry: name of a file in [`structures`](/iris/studio/settings/structures) | Empty |
| **Native structures**<br>`nativeStructures`{#structureplacement-nativeStructures} | Structures of Minecraft, datapacks and mods that can be placed here. Minecraft builds them itself, whatever biome or dimension they belong to. | List. Each entry: [structure of Minecraft at a place of yours](#nativestructure) | Empty |
| **Placement id**<br>`placementId`{#structureplacement-placementId} | A name for this placement. You need it when several placements have the same structure and settings. Regions and biomes can use the same name with the same spacing and salt: they then share one grid across their borders, and a biome wins over its region and a region over the dimension. When it is empty, Iris makes a name from the settings, so changing the order of the list moves nothing. | Text | Empty |
| **Native suppression**<br>`nativeSuppression`{#structureplacement-nativeSuppression} | Whether Minecraft's original of the structure is left out. `REPLACE_SOURCE` only works in a dimension. | `NONE` or `REPLACE_SOURCE`, see [what they do](#values-nativestructuresuppression) | `NONE` |
| **Distribution**<br>`distribution`{#structureplacement-distribution} | How the places are spread over the world. | `RANDOM_SPREAD`, `DENSITY` or `CONCENTRIC_RINGS`, see [what they do](#values-structuredistribution) | `RANDOM_SPREAD` |
| **Spacing**<br>`spacing`{#structureplacement-spacing} | For `RANDOM_SPREAD`: how large the squares of the grid are, in chunks. Each square gets one try, so a larger number makes the structure rarer. | Whole number, 1 to 4096 | `32` |
| **Separation**<br>`separation`{#structureplacement-separation} | For `RANDOM_SPREAD`: how many chunks have to lie between two of them at least. It has to be smaller than spacing. | Whole number, 0 or more | `8` |
| **Salt**<br>`salt`{#structureplacement-salt} | For `RANDOM_SPREAD`: a number that moves the places. Give two structures with the same spacing different numbers, so that they do not stand in the same places. | Whole number | `165745296` |
| **Density**<br>`density`{#structureplacement-density} | For `DENSITY`: how likely each chunk is to get the structure. 1 is every chunk. | Number, 0 to 1 | `0.02` |
| **Ring count**<br>`ringCount`{#structureplacement-ringCount} | For `CONCENTRIC_RINGS`: how many of them there are in all rings together. | Whole number, 1 or more | `128` |
| **Ring distance**<br>`ringDistance`{#structureplacement-ringDistance} | For `CONCENTRIC_RINGS`: how far the rings are apart, in chunks. | Whole number, 1 or more | `32` |
| **Ring spread**<br>`ringSpread`{#structureplacement-ringSpread} | For `CONCENTRIC_RINGS`: how many of them stand on a ring before the next one begins. | Whole number, 1 or more | `3` |
| **Min height**<br>`minHeight`{#structureplacement-minHeight} | The lowest world height. With the anchor `SURFACE` it limits how low the ground can be. With `HEIGHT_BAND` and in caves the structure is not placed below it. | Whole number | `-2032` |
| **Max height**<br>`maxHeight`{#structureplacement-maxHeight} | The highest world height. With the anchor `SURFACE` it limits how high the ground can be. With `HEIGHT_BAND` and in caves the structure is not placed above it. | Whole number | `2032` |
| **Underground**<br>`underground`{#structureplacement-underground} | Only counts with the anchor `LEGACY`: true picks a height between [`minHeight`](#structureplacement-minHeight) and [`maxHeight`](#structureplacement-maxHeight), false stands the structure on the ground. | `true` or `false` | `false` |
| **Anchor**<br>`anchor`{#structureplacement-anchor} | What the structure stands on: the surface, a fixed height, or a place in a cave. `LEGACY` goes by underground. A structure with a layout needs `SURFACE` or `HEIGHT_BAND`. | One of [7 values](#values-structureanchormode) | `LEGACY` |
| **Cave biomes**<br>`caveBiomes`{#structureplacement-caveBiomes} | For the anchors in caves: the cave biomes in which it can stand. With an empty list it can stand in all of them. The start of a name is enough. | List. Each entry: name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **Cave anchor attempts**<br>`caveAnchorAttempts`{#structureplacement-caveAnchorAttempts} | For the anchors in caves: how many spots of the chunk are tried before the structure is left out. | Whole number, 1 to 64 | `8` |
| **Cave anchor scan step**<br>`caveAnchorScanStep`{#structureplacement-caveAnchorScanStep} | For the anchors in caves: how many blocks the search for a floor or a ceiling goes up at a time. 1 finds every spot, a larger number is faster. | Whole number, 1 to 16 | `1` |
| **Cave minimum clearance**<br>`caveMinimumClearance`{#structureplacement-caveMinimumClearance} | For the anchors in caves: how many blocks of open space the spot needs from floor to ceiling. | Whole number, 1 to 64 | `3` |
| **Terrain**<br>`terrain`{#structureplacement-terrain} | How the ground around the structure changes. Structures of this pack can use `SOURCE`, `PRESERVE`, `BORE` and `FORCE_CARVE`, those from [`nativeStructures`](#structureplacement-nativeStructures) every mode. | [Ground around a structure](#structureterrain) | The defaults of [Ground around a structure](#structureterrain) |
| **Stilt**<br>`stilt`{#structureplacement-stilt} | Supports below the structure. They go down through air and water to solid ground, up to their `maxDepth`. | [Foundation](#structurestiltsettings) | Not set |
| **Underwater**<br>`underwater`{#structureplacement-underwater} | Whether the structure can start under water. A single piece that is always placed, see `placeMode` of the structure, ignores it. | `true` or `false` | `false` |
| **Allow water**<br>`allowWater`{#structureplacement-allowWater} | Whether a structure on the surface may cover rivers, ponds and lakes. When it is off, the structure is left out where more than a tenth of its ground is water, and its blocks stay out of the water. A single piece that is always placed, see `placeMode` of the structure, ignores it. | `true` or `false` | `false` |

## Structure of Minecraft at a place of yours {#nativestructure}

A structure of Minecraft, a mod or a datapack that is built where your placement says.

Used by [Structure placement: Native structures](#structureplacement-nativeStructures).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Structure**<br>`structure`{#nativestructure-structure} | The structure, by its Minecraft name. It keeps its own pieces, mobs and chests. | [Minecraft structure](/iris/studio/80-settings#worldgen-structure) | **Required** |
| **Weight**<br>`weight`{#nativestructure-weight} | How often it is drawn compared with the others in this placement. | Whole number, 1 or more | `1` |
| **Jigsaw**<br>`jigsaw`{#nativestructure-jigsaw} | Changes for structures that Minecraft builds from pieces. Leave it out to keep the structure as it is. | [Changes to a structure of Minecraft](#jigsawconfiguration) | Not set |

## Changes to a structure of Minecraft {#jigsawconfiguration}

Changes the way in which Minecraft, a mod or a datapack puts its structure together. What you leave out stays as it is.

Used by [Structure of Minecraft at a place of yours: Jigsaw](#nativestructure-jigsaw).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Start pool**<br>`startPool`{#jigsawconfiguration-startPool} | Another start pool for this structure. When it is empty, the structure keeps its own. | [Minecraft template pool](/iris/studio/80-settings#worldgen-template-pool) | Empty |
| **Start jigsaw name**<br>`startJigsawName`{#jigsawconfiguration-startJigsawName} | Another connector to start with. When it is empty, the structure keeps its own, and `NONE` lets it start with any. | `NONE`, or another name | Empty |
| **Max depth**<br>`maxDepth`{#jigsawconfiguration-maxDepth} | How many pieces can follow each other. When it is left out, the structure keeps its own number. | Whole number, 0 to 20 | Not set |
| **Max distance horizontal**<br>`maxDistanceHorizontal`{#jigsawconfiguration-maxDistanceHorizontal} | How far the structure may reach to the sides, in blocks. When it is left out, the structure keeps its own number. | Whole number, 1 to 128 | Not set |
| **Max distance vertical**<br>`maxDistanceVertical`{#jigsawconfiguration-maxDistanceVertical} | How far the structure may reach up and down, in blocks. When it is left out, the structure keeps its own number. | Whole number, 1 to 4064 | Not set |
| **Use expansion hack**<br>`useExpansionHack`{#jigsawconfiguration-useExpansionHack} | Minecraft's setting of the same name, which its villages use. When it is left out, the structure keeps its own. | `true` or `false` | Not set |
| **Project start to heightmap**<br>`projectStartToHeightmap`{#jigsawconfiguration-projectStartToHeightmap} | What the first piece stands on. `SOURCE` keeps the choice of the structure, and `NONE` uses its own start height. | One of [8 values](#values-jigsawheightmap) | `SOURCE` |
| **Dimension padding bottom**<br>`dimensionPaddingBottom`{#jigsawconfiguration-dimensionPaddingBottom} | How many blocks stay free above the bottom of the world. When it is left out, the structure keeps its own number. | Whole number, 0 or more | Not set |
| **Dimension padding top**<br>`dimensionPaddingTop`{#jigsawconfiguration-dimensionPaddingTop} | How many blocks stay free below the top of the world. When it is left out, the structure keeps its own number. | Whole number, 0 or more | Not set |
| **Liquid settings**<br>`liquidSettings`{#jigsawconfiguration-liquidSettings} | What happens to water where a piece is placed. `SOURCE` keeps the choice of the structure. | `SOURCE`, `IGNORE_WATERLOGGING` or `APPLY_WATERLOGGING`, see [what they do](#values-jigsawliquidsettings) | `SOURCE` |

## Ground around a structure {#structureterrain}

What happens to the ground where a structure stands.

Used by [Adjusted structure of Minecraft: Terrain](#vanillastructureadjustment-terrain), [Structure placement: Terrain](#structureplacement-terrain).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Mode**<br>`mode`{#structureterrain-mode} | What happens to the ground. The list below says what each choice does. | One of [7 values](#values-structureterrainmode) | `SOURCE` |
| **Horizontal padding**<br>`horizontalPadding`{#structureterrain-horizontalPadding} | How many blocks around the structure change. For `FLATTEN` it is the width of the slope to the untouched ground. `VACUUM` always uses 12. | Whole number, 0 to 128 | `0` |
| **Flatten range**<br>`flattenRange`{#structureterrain-flattenRange} | For `FLATTEN`: how many blocks the ground is cut down, filled up or supported at most. | Whole number, 0 to 128 | `64` |
| **Ceiling padding**<br>`ceilingPadding`{#structureterrain-ceilingPadding} | How many blocks of air are cut free above the structure. | Whole number, 0 to 128 | `0` |
| **Floor padding**<br>`floorPadding`{#structureterrain-floorPadding} | How many blocks are cut free below the structure. 0 keeps the floor it stands on. | Whole number, 0 to 64 | `0` |
| **Shape**<br>`shape`{#structureterrain-shape} | For `FORCE_CARVE`: the shape of the space that is cut free. | `BOX`, `ROUNDED` or `ERODED`, see [what they do](#values-structurecarveshape) | `BOX` |
| **Encase palette**<br>`encasePalette`{#structureterrain-encasePalette} | For `ENCASE`: the blocks around the structure. When it is left out, it is stone or deepslate in the overworld, netherrack in the Nether and end stone in the End. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | Not set |
| **Erosion strength**<br>`erosionStrength`{#structureterrain-erosionStrength} | For the shape `ERODED`: how rough the edge is. | Number, 0 to 1 | `0.8` |
| **Erosion frequency**<br>`erosionFrequency`{#structureterrain-erosionFrequency} | For the shape `ERODED`: how close together the bumps of the edge are. | Number, 0.001 to 1 | `0.07` |
| **Lobe frequency**<br>`lobeFrequency`{#structureterrain-lobeFrequency} | For the shape `ERODED`: how close together its large bays are. 0 takes a fitting number from [`erosionFrequency`](#structureterrain-erosionFrequency). | Number, 0 to 1 | `0` |
| **Lobe strength**<br>`lobeStrength`{#structureterrain-lobeStrength} | For the shape `ERODED`: how much of [`horizontalPadding`](#structureterrain-horizontalPadding) the bays can take away. 0 leaves them out. | Number, 0 to 1 | `0.85` |

## Foundation {#structurestiltsettings}

Columns of blocks below a structure.

Used by [Adjusted structure of Minecraft: Stilt](#vanillastructureadjustment-stilt), [Structure placement: Stilt](#structureplacement-stilt).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Max depth**<br>`maxDepth`{#structurestiltsettings-maxDepth} | How many blocks a support goes down at most to find solid ground. | Whole number, 1 to 4064 | `64` |
| **Palette**<br>`palette`{#structurestiltsettings-palette} | The blocks of the supports. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | `{"palette": [{"block": "minecraft:cobblestone"}]}` |
| **Spacing**<br>`spacing`{#structurestiltsettings-spacing} | How many blocks the supports are apart. 1 fills the whole ground below the structure. | Whole number, 1 to 64 | `1` |
| **Support non occluding**<br>`supportNonOccluding`{#structurestiltsettings-supportNonOccluding} | For structures of this pack: whether slabs, stairs and walls at the bottom get a support too. | `true` or `false` | `false` |

## Features of Minecraft {#importedfeaturecontrol}

Decides which ores, trees, plants and springs of Minecraft, mods and datapacks generate in the dimension.

Used by [Dimensions: Imported features](/iris/studio/settings/dimensions#importedFeatures).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#importedfeaturecontrol-enabled} | Whether Minecraft's own features, such as ores, trees and plants, are placed in the world of Iris at all. | `true` or `false` | `false` |
| **Disabled**<br>`disabled`{#importedfeaturecontrol-disabled} | Features that are left out. The start of a name counts for all names that begin with it: `minecraft:ore` leaves out every ore of Minecraft, and `minecraft:trees` every group of trees. | List. Each entry: [minecraft feature](/iris/studio/80-settings#worldgen-placed-feature), or the start of one | Empty |
| **Disabled exact**<br>`disabledExact`{#importedfeaturecontrol-disabledExact} | Features that are left out by their exact names: `minecraft:ore_iron` leaves `minecraft:ore_iron_small` in. | List. Each entry: [minecraft feature](/iris/studio/80-settings#worldgen-placed-feature) | Empty |
| **Biome rules**<br>`biomeRules`{#importedfeaturecontrol-biomeRules} | Features that are left out in some biomes only, on top of disabled and [`disabledExact`](#importedfeaturecontrol-disabledExact). | List. Each entry: [features to leave out of a biome](#importedfeaturebiomerule) | Empty |
| **Steps**<br>`steps`{#importedfeaturecontrol-steps} | Only the features of these steps are placed. `UNDERGROUND_ORES` gives you ores without plants. An empty list allows all steps. | List. Each entry: one of [11 values](/iris/studio/settings/surface#values-decorationstep) | Empty |
| **Disabled steps**<br>`disabledSteps`{#importedfeaturecontrol-disabledSteps} | Steps that are left out, even when steps names them. `VEGETAL_DECORATION` is a good choice for a pack with trees of its own. | List. Each entry: one of [11 values](/iris/studio/settings/surface#values-decorationstep) | Empty |

## Features to leave out of a biome {#importedfeaturebiomerule}

Turns off features of Minecraft in certain biomes of Minecraft only. A biome of your own counts as the Minecraft biome that it is derived from.

Used by [Features of Minecraft: Biome rules](#importedfeaturecontrol-biomeRules).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Biomes**<br>`biomes`{#importedfeaturebiomerule-biomes} | The Minecraft biomes to which the rule applies: a name such as `minecraft:forest`, a namespace such as minecraft:, or a tag such as #`minecraft:is_forest`. | List. Each entry: [minecraft biome](/iris/studio/80-settings#worldgen-biome) or a tag that starts with `#`, or a namespace with `:` | Empty |
| **Disabled**<br>`disabled`{#importedfeaturebiomerule-disabled} | The features that these biomes do not get. The start of a name counts for all names that begin with it. | List. Each entry: [minecraft feature](/iris/studio/80-settings#worldgen-placed-feature), or the start of one | Empty |
| **Disabled exact**<br>`disabledExact`{#importedfeaturebiomerule-disabledExact} | The features that these biomes do not get, by their exact names. | List. Each entry: [minecraft feature](/iris/studio/80-settings#worldgen-placed-feature) | Empty |

## Structures of Minecraft {#importedstructurecontrol}

Decides which structures of Minecraft, mods and datapacks generate on their own in the dimension.

Used by [Dimensions: Imported structures](/iris/studio/settings/dimensions#importedStructures).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Disabled**<br>`disabled`{#importedstructurecontrol-disabled} | Structures that are left out. The start of a name counts for all names that begin with it: `minecraft:village` leaves out every kind of village. | List. Each entry: [minecraft structure](/iris/studio/80-settings#worldgen-structure), or the start of one | Empty |
| **Disabled exact**<br>`disabledExact`{#importedstructurecontrol-disabledExact} | Structures that are left out by their exact names: `minecraft:ruined_portal` leaves `minecraft:ruined_portal_nether` in. | List. Each entry: [minecraft structure](/iris/studio/80-settings#worldgen-structure) | Empty |
| **Underground Y shift**<br>`undergroundYShift`{#importedstructurecontrol-undergroundYShift} | Moves Minecraft's structures below the ground up or down, in blocks: strongholds, trial chambers, mineshafts and ancient cities. A negative number moves them down, for example -64 when the sea stands at 0. Villages and other structures on the surface stay where they are. | Whole number, -512 to 512 | `0` |
| **Datapack overrides**<br>`datapackOverrides`{#importedstructurecontrol-datapackOverrides} | Whether datapacks can change Minecraft's own structures. Off keeps the originals. If one dimension switches it off, it is off for all loaded packs. Structures that a datapack or a mod adds under its own name are not affected. | `true` or `false` | `true` |
| **Frequency overrides**<br>`frequencyOverrides`{#importedstructurecontrol-frequencyOverrides} | How often whole sets of Minecraft's structures appear. The last entry for a set counts. Only chunks that are generated from then on change. | List. Each entry: [how often Minecraft builds a structure](#structuresetfrequencyoverride) | Empty |
| **Adjustments**<br>`adjustments`{#importedstructurecontrol-adjustments} | Changes to single structures of Minecraft, mods and datapacks: another height, supports below them, or how they meet the ground. When several entries fit a structure, their `yShift` adds up, and for stilt, terrain and `yBand` the last entry counts. | List. Each entry: [adjusted structure of Minecraft](#vanillastructureadjustment) | Empty |

## How often Minecraft builds a structure {#structuresetfrequencyoverride}

Makes a set of Minecraft's structures more or less common. Everything else about them stays the same.

Used by [Structures of Minecraft: Frequency overrides](#importedstructurecontrol-frequencyOverrides).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Structure set**<br>`structureSet`{#structuresetfrequencyoverride-structureSet} | The set, by its Minecraft name, such as `minecraft:nether_complexes`. The name of a single structure, such as `minecraft:fortress`, does not work here. | [Minecraft structure set](/iris/studio/80-settings#worldgen-structure-set) | Empty |
| **Multiplier**<br>`multiplier`{#structuresetfrequencyoverride-multiplier} | How many times as often the set appears. 2 is about twice as often, and 1 changes nothing. | Number, 0.01 to 16 | `1` |

## Adjusted structure of Minecraft {#vanillastructureadjustment}

Moves or grounds structures that generate on their own. It does nothing for structures that a placement of the pack replaces.

Used by [Structures of Minecraft: Adjustments](#importedstructurecontrol-adjustments).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Match**<br>`match`{#vanillastructureadjustment-match} | The structures to change. The start of a name counts for all names that begin with it: `minecraft:village` changes every kind of village. An empty list changes nothing. | List. Each entry: [minecraft structure](/iris/studio/80-settings#worldgen-structure), or the start of one | Empty |
| **Y shift**<br>`yShift`{#vanillastructureadjustment-yShift} | How many blocks the structure moves up, or down with a negative number. It always stays inside the height of the world. | Whole number, -512 to 512 | `0` |
| **Y band**<br>`yBand`{#vanillastructureadjustment-yBand} | Two heights in the world. The middle of the structure is moved between them. [`preserveSourceY`](#vanillastructureadjustment-preserveSourceY) wins over it, and it wins over [`yShift`](#vanillastructureadjustment-yShift). Ocean monuments and the pyramids of deserts and jungles ignore it. | [Heights for a structure of Minecraft](#structureyband) | Not set |
| **Preserve source Y**<br>`preserveSourceY`{#vanillastructureadjustment-preserveSourceY} | Whether the structure keeps the height that Minecraft chose. Otherwise Iris moves structures below the ground so deep that nothing sticks out, which also hides mineshafts that should open at a cliff. `undergroundYShift` and [`yShift`](#vanillastructureadjustment-yShift) still count. | `true` or `false` | `false` |
| **Stilt**<br>`stilt`{#vanillastructureadjustment-stilt} | Supports below the structure. | [Foundation](#structurestiltsettings) | Not set |
| **Terrain**<br>`terrain`{#vanillastructureadjustment-terrain} | How the ground around the structure changes. When it is left out, the structure does what Minecraft planned for it. | [Ground around a structure](#structureterrain) | Not set |

## Heights for a structure of Minecraft {#structureyband}

Two heights in the world between which a structure of Minecraft is moved.

Used by [Adjusted structure of Minecraft: Y band](#vanillastructureadjustment-yBand).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#structureyband-min} | The lower height in the world. | Whole number, -4064 to 4064 | `0` |
| **Max**<br>`max`{#structureyband-max} | The upper height in the world. | Whole number, -4064 to 4064 | `0` |

## Values to choose from {#choices}

### Changes to a structure of Minecraft, Project start to heightmap {#values-jigsawheightmap}

Used by [Changes to a structure of Minecraft: Project start to heightmap](#jigsawconfiguration-projectStartToHeightmap).

| Value | What it does |
|---|---|
| `SOURCE` | As the structure has it. |
| `NONE` | The first piece stands at the start height of the structure and does not follow the ground. |
| `WORLD_SURFACE_WG` | The first piece stands on the ground, or on the water where there is any. |
| `WORLD_SURFACE` | The same as `WORLD_SURFACE_WG` in worlds of Iris. |
| `OCEAN_FLOOR_WG` | The first piece stands on solid ground, also at the bottom of the sea. |
| `OCEAN_FLOOR` | The same as `OCEAN_FLOOR_WG` in worlds of Iris. |
| `MOTION_BLOCKING` | The same as `WORLD_SURFACE` in worlds of Iris. |
| `MOTION_BLOCKING_NO_LEAVES` | The same as `WORLD_SURFACE` in worlds of Iris. |

### Changes to a structure of Minecraft, Liquid settings {#values-jigsawliquidsettings}

Used by [Changes to a structure of Minecraft: Liquid settings](#jigsawconfiguration-liquidSettings).

| Value | What it does |
|---|---|
| `SOURCE` | As the structure has it. |
| `IGNORE_WATERLOGGING` | The pieces stay dry. They push the water out, and rooms below the water are filled with air. |
| `APPLY_WATERLOGGING` | Water that is there already flows into fences, slabs and other blocks that can hold it. |

### Structure placement, Native suppression {#values-nativestructuresuppression}

Used by [Structure placement: Native suppression](#structureplacement-nativeSuppression).

| Value | What it does |
|---|---|
| `NONE` | Minecraft's original appears as well. |
| `REPLACE_SOURCE` | Minecraft's original is left out: the one in `vanillaSource` of the structure, or the one from `nativeStructures`. It only works in a dimension. |

### Structure placement, Anchor {#values-structureanchormode}

Used by [Structure placement: Anchor](#structureplacement-anchor).

| Value | What it does |
|---|---|
| `LEGACY` | Follows the setting underground. |
| `SURFACE` | Stands on the ground. `minHeight` and `maxHeight` limit how low and high the ground can be. |
| `HEIGHT_BAND` | Picks a height between `minHeight` and `maxHeight`, also inside rock. |
| `CAVE_FLOOR` | Stands on the floor of a cave. |
| `CAVE_CEILING` | Hangs from the ceiling of a cave. |
| `CAVE_CENTER` | Floats in a cave, away from its floor and ceiling. |
| `CAVE_ANY` | Anywhere in a cave. |

### Structure placement, Distribution {#values-structuredistribution}

Used by [Structure placement: Distribution](#structureplacement-distribution).

| Value | What it does |
|---|---|
| `RANDOM_SPREAD` | One try in each square of a grid, like most structures of Minecraft. It uses spacing, separation and salt. |
| `DENSITY` | A chance for each chunk. It uses density. |
| `CONCENTRIC_RINGS` | Rings around the middle of the world, like the strongholds of Minecraft. It uses `ringCount`, `ringDistance` and `ringSpread`. |

### Ground around a structure, Shape {#values-structurecarveshape}

Used by [Ground around a structure: Shape](#structureterrain-shape).

| Value | What it does |
|---|---|
| `BOX` | A box with straight walls. |
| `ROUNDED` | A space with round, smooth walls. |
| `ERODED` | A space with round, rough walls. |

### Ground around a structure, Mode {#values-structureterrainmode}

Used by [Ground around a structure: Mode](#structureterrain-mode).

| Value | What it does |
|---|---|
| `SOURCE` | Changes the ground the way the structure of Minecraft, a mod or a datapack asks for. It does nothing for structures of your pack. |
| `PRESERVE` | Leaves the ground as it is. Pieces can end up inside rock or over a dip. |
| `BORE` | Clears one straight box around all pieces, larger by `horizontalPadding`, `ceilingPadding` and `floorPadding`. |
| `FORCE_CARVE` | Clears the space close around the pieces, in the form that shape names. |
| `VACUUM` | Raises the ground to the foot of the pieces, easing out over 12 blocks. Higher ground stays. |
| `FLATTEN` | Cuts and fills the ground below the structure within `flattenRange` and eases out over `horizontalPadding` blocks. Pieces below the ground or under water keep theirs. |
| `ENCASE` | Fills air and fluid around the pieces with solid blocks first, so that walls and floors stand in rock and not in an open cave. |
