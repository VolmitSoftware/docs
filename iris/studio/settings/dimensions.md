---
title: "Settings: Dimensions"
description: "The world itself: size, water level, regions, caves, rivers"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, dimensions"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A dimension file is the start of a world: it sets how high the world is, where the water stands, and which regions it is made of. You touch it when you change something about the whole world, such as the size of continents or the rivers. In Studio you change it under **Pack → Dimension**, see [Geography](/iris/studio/52-geography) and [Water](/iris/studio/60-hydrology).

Studio shows it in [Materials](/iris/studio/53-palettes) and edits it in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Dimensions](/iris/11-dimensions).

## Example {#example}

The file `dimensions/amber-hills.json`:

```json
{
  "name": "Amber Hills",
  "dimensionHeight": {"min": -64, "max": 320},
  "fluidHeight": 63,
  "landChance": 0.6,
  "mode": {"type": "OVERWORLD"},
  "regions": [{"region": "hills", "weight": 2}, "coast"],
  "deposits": [
    {
      "palette": [{"block": "minecraft:coal_ore"}],
      "minSize": 6,
      "maxSize": 14,
      "minPerChunk": 4,
      "maxPerChunk": 12,
      "minHeight": 20,
      "maxHeight": 180
    }
  ],
  "imageMaps": [{"key": "bay", "map": "bay", "application": "BIOME"}],
  "entitySpawners": ["foxes"]
}
```

| Line | What it says |
|---|---|
| [`name`](#dimensions-name) | The name that people see. |
| [`dimensionHeight`](#dimensionHeight) | The world goes from Y -64 to Y 320. |
| [`fluidHeight`](#fluidHeight) | The sea stands at Y 63. |
| [`landChance`](#landChance) | The world has more land than sea. |
| [`regions`](#regions) | Two regions. The coast is picked half as often as the hills. |
| [`mode`](#dimensions-mode) | An ordinary world with ground and sky. |
| [`deposits`](#deposits) | Coal in clumps of 6 to 14 blocks, up to 12 in each chunk. |
| [`imageMaps`](#imageMaps) | One picture decides where the bay is. |
| [`entitySpawners`](#entitySpawners) | Foxes appear in the whole dimension. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#dimensions-name} | The name people see for this dimension. | Text | **Required.** Starts as `A Dimension` |
| **Regions**<br>`regions`{#regions} | The regions of this dimension, as names or as a region with a weight. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) or [region with a weight](#regionentry) | **Required** |
| **Fluid height**<br>`fluidHeight`{#fluidHeight} | The world height of the water surface. 63 puts the sea at Y 63. | Whole number, -2032 to 1024 | **Required.** Starts as `63` |
| **Mode**<br>`mode`{#dimensions-mode} | How the world is built: ordinary terrain, an enclosed world, islands or a simple flat world. | [Kind of world](#dimensionmode) | **Required.** Starts as The defaults of [Kind of world](#dimensionmode) |
| **Logical height**<br>`logicalHeight`{#logicalHeight} | The highest point to which chorus fruit and nether portals can take a player. | Whole number, 0 to 4064 | `256` |
| **Debug chunk cross sections**<br>`debugChunkCrossSections`{#debugChunkCrossSections} | For testing: leaves out rows of chunks so that you can look into the ground from the side. | `true` or `false` | `false` |
| **Explode biome palettes**<br>`explodeBiomePalettes`{#explodeBiomePalettes} | For testing: pulls the layers of the ground apart with barrier blocks so that you can see each of them. | `true` or `false` | `false` |
| **Explode biome palette size**<br>`explodeBiomePaletteSize`{#explodeBiomePaletteSize} | How many barrier blocks [`explodeBiomePalettes`](#explodeBiomePalettes) puts between two layers. | Whole number, 1 to 16 | `3` |
| **Debug cross sections mod**<br>`debugCrossSectionsMod`{#debugCrossSectionsMod} | Every how many chunks [`debugChunkCrossSections`](#debugChunkCrossSections) leaves a row out. | Whole number, 2 to 16 | `3` |
| **Tree settings**<br>`treeSettings`{#treeSettings} | What happens when a player grows a tree from a sapling: objects of the pack can take the place of Minecraft's trees. | [Trees from saplings](#treesettings) | `{"enabled": false}` |
| **Entity spawners**<br>`entitySpawners`{#entitySpawners} | The spawners that keep mobs appearing in the whole dimension. | List. Each entry: name of a file in [`spawners`](/iris/studio/settings/spawners) | Empty |
| **Loot**<br>`loot`{#loot} | The loot tables that chests and other containers in this area use. | [Loot tables of an area](/iris/studio/settings/loot#lootreference) | The defaults of [Loot tables of an area](/iris/studio/settings/loot#lootreference) |
| **Version**<br>`version`{#version} | A number that you raise when the pack changes so much that existing worlds should not take the change by accident. | Whole number, 0 or more | `1` |
| **Block fallbacks**<br>`blockFallbacks`{#blockFallbacks} | What to place on a Minecraft version that does not have a block. Each pair is a block, such as `minecraft:sulfur`, and the block with its states that takes its place everywhere in the pack. Things made of a missing block without an entry here are left out on that version, and the server lists them when it starts. | Pairs of [block](/iris/studio/80-settings#block) and [block](/iris/studio/80-settings#block) | Empty |
| **Require all content**<br>`requireAllContent`{#requireAllContent} | When true, the pack does not load on a Minecraft version that lacks one of its blocks and has no replacement for it. When false, Iris generates the world without those things. | `true` or `false` | `false` |
| **Block drops**<br>`blockDrops`{#blockDrops} | Items that blocks drop when they are broken in this dimension. | List. Each entry: [block drops](/iris/studio/settings/loot#blockdrops) | Empty |
| **Bedrock**<br>`bedrock`{#bedrock} | Whether there is bedrock at the bottom of the world. | `true` or `false` | `true` |
| **Land chance**<br>`landChance`{#landChance} | How much of the world is land. 1 is all land and 0 is all sea. | Number, 0 to 1 | `0.625` |
| **Region style**<br>`regionStyle`{#regionStyle} | The noise that decides where each region lies and what shape it has. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS"}` |
| **Continental style**<br>`continentalStyle`{#continentalStyle} | The noise that decides where land and sea lie and what shape the coasts have. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS"}` |
| **Land biome style**<br>`landBiomeStyle`{#landBiomeStyle} | The noise that picks the land biome of each spot within a region. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS"}` |
| **Shore biome style**<br>`shoreBiomeStyle`{#shoreBiomeStyle} | The noise that picks the shore biome of each spot within a region. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS"}` |
| **Sea biome style**<br>`seaBiomeStyle`{#seaBiomeStyle} | The noise that picks the sea biome of each spot within a region. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS"}` |
| **Cave biome style**<br>`caveBiomeStyle`{#caveBiomeStyle} | The noise that picks the cave biome of each spot within a region. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS"}` |
| **Debug smart bore**<br>`debugSmartBore`{#debugSmartBore} | For testing: fills the space that smart bore clears with cobweb instead of air, so that you can see it. | `true` or `false` | `false` |
| **Decorate**<br>`decorate`{#decorate} | Whether decorators place grass, flowers and other small things. | `true` or `false` | `true` |
| **Hide ores for hidden ore**<br>`hideOresForHiddenOre`{#hideOresForHiddenOre} | When true, all ores turn into the rock around them, so that a plugin such as HiddenOre can hand them out when a player mines. | `true` or `false` | `false` |
| **Post processing**<br>`postProcessing`{#postProcessing} | Whether Iris goes over the finished ground once more to smooth it, with slabs and walls. | `true` or `false` | `true` |
| **Post processing slabs**<br>`postProcessingSlabs`{#postProcessingSlabs} | Puts slabs on small steps where a biome has a slab. | `true` or `false` | `true` |
| **Post processing walls**<br>`postProcessingWalls`{#postProcessingWalls} | Covers steep steps with the wall blocks of the biome. | `true` or `false` | `true` |
| **Carving enabled**<br>`carvingEnabled`{#carvingEnabled} | Whether this dimension has caves at all. | `true` or `false` | `true` |
| **Carving**<br>`carving`{#carving} | Cave biomes for certain heights, whatever region they are under. | List. Each entry: [cave biome for a height](#dimensioncarvingentry) | Empty |
| **Carving ceiling variation**<br>`carvingCeilingVariation`{#carvingCeilingVariation} | How many blocks the top of the highest entry in carving goes up and down. 0 keeps it level. | Whole number, 0 to 128 | `0` |
| **Vary cave walls**<br>`varyCaveWalls`{#varyCaveWalls} | Blends the cave designs of neighboring heights into each other instead of changing at one height. | `true` or `false` | `false` |
| **Subterrain features**<br>`subterrainFeatures`{#subterrainFeatures} | Rooms and passages under the ground that you design one by one, with their own biome, water and rock formations. | List. Each entry: [underground feature](/iris/studio/settings/subterrain#subterrainfeature) | Empty |
| **Caves**<br>`caves`{#caves} | Names of files in the caves folder. Pick at most one noise profile and any number of tunnel or cavern designs. | List. Each entry: name of a file in [`caves`](/iris/studio/settings/caves) | Empty |
| **Cave mode**<br>`caveMode`{#caveMode} | How the list in caves works together with the one from the level above. `ADD` keeps those shapes and adds yours, `REPLACE` uses only yours, and `DISABLE` leaves shaped caves out here. | `ADD`, `REPLACE` or `DISABLE`, see [what they do](/iris/studio/settings/caves#values-mode) | `ADD` |
| **Cave profile**<br>`caveProfile`{#caveProfile} | Settings of a noise cave written right here. Leave it off when caves names a noise profile. | [Noise cave](/iris/studio/settings/caves#caveprofile) | The defaults of [Noise cave](/iris/studio/settings/caves#caveprofile) |
| **Hydrology**<br>`hydrology`{#hydrology} | Water that follows how rain drains across the terrain: rivers and streams that step through every elevation, and ponds and lakes at any height. | [Water of the dimension](/iris/studio/settings/water#hydrology) | Not set |
| **Hydrology policy**<br>`hydrologyPolicy`{#hydrologyPolicy} | Water settings for this dimension: rainfall, pond density, where streams and ponds may form, and the fluid that fills them. Regions and biomes inherit every value they leave unset. | [Water of an area](/iris/studio/settings/water-policy#hydrologypolicy) | Not set |
| **Terrain transform**<br>`terrainTransform`{#terrainTransform} | A plugin or mod that reshapes the terrain, with its exact version and its settings. | [Terrain from another plugin](#terraintransform) | Not set |
| **Require object surface support**<br>`requireObjectSurfaceSupport`{#requireObjectSurfaceSupport} | Keeps objects and trees off ground that has an open cave right below it. | `true` or `false` | `true` |
| **Object surface support buffer**<br>`objectSurfaceSupportBuffer`{#objectSurfaceSupportBuffer} | How many blocks around the foot of every object have to be solid ground. An object can ask for more, not for less. | Whole number, 0 to 16 | `2` |
| **All object scale factor**<br>`allObjectScaleFactor`{#allObjectScaleFactor} | The size of all objects that do not set their own. 0.5 makes them half as large and 2 twice as large. Structures keep their size. | Number, 0.01 to 50 | `1` |
| **Environment**<br>`environment`{#environment} | The kind of world: overworld, nether, the end or your own. | `NORMAL`, `NETHER`, `THE_END` or `CUSTOM`, see [what they do](#values-environment) | `NORMAL` |
| **Dimension height**<br>`dimensionHeight`{#dimensionHeight} | The lowest and the highest block of the world. The usual world goes from -64 to 320. Other settings, such as [`fluidHeight`](#fluidHeight), use the same world heights. | [Range](/iris/studio/settings/values#range) | `{"min": -64, "max": 320}` |
| **Dimension options**<br>`dimensionOptions`{#dimensionOptions} | Light, time, clouds, beds and other rules of the dimension. | [Rules of the dimension](#dimensiontypeoptions) | The defaults of [Rules of the dimension](#dimensiontypeoptions) |
| **Borrowed dimension type**<br>`borrowedDimensionType`{#borrowedDimensionType} | Uses a dimension type that exists already, such as `minecraft:the_end`, for the sky, the fog, the light and the effects. [`dimensionOptions`](#dimensionOptions) and fullbright are ignored then, min in [`dimensionHeight`](#dimensionHeight) has to be the same as in that type, and max cannot be higher. Only on servers with mods. | [Dimension type](/iris/studio/80-settings#dimension-type) | Empty |
| **World boundary**<br>`worldBoundary`{#worldBoundary} | The world border. Left out, Iris does not touch it. | [World border](#worldboundary) | Not set |
| **Image maps**<br>`imageMaps`{#imageMaps} | Pictures that decide heights, biomes or regions, one entry for each use of a file from the image-maps folder. | List. Each entry: [use of an image map](/iris/studio/settings/image-maps#imagemapbinding) | Empty |
| **Landmarks**<br>`landmarks`{#landmarks} | Groups of small image maps and objects that repeat across the world at places drawn from the seed. | List. Each entry: [landmark](/iris/studio/settings/image-maps#landmark) | Empty |
| **Static objects**<br>`staticObjects`{#staticObjects} | Objects at fixed places in the world, such as a spawn building. They are placed when the chunk is generated. Where two of them overlap, the later one in the list wins. | List. Each entry: [object at a fixed place](/iris/studio/settings/object-placement#staticobject) | Empty |
| **Dragon crystals**<br>`dragonCrystals`{#dragonCrystals} | End crystals that heal the dragon. They take the place of the ones on the obsidian pillars of Minecraft. Each one appears when its chunk is generated, and a destroyed one stays gone until players summon the dragon again. Only for a world whose environment is `THE_END`. When the list is empty, summoning the dragon builds the pillars of Minecraft. | List. Each entry: [end crystal](#dragoncrystal) | Empty |
| **Dragon gateways**<br>`dragonGateways`{#dragonGateways} | End gateways that open together when the dragon dies for the first time. They replace the ones that Minecraft opens on a ring 96 blocks from the middle. Later dragons open no more, and a missing one opens again while players are in the End. Only for a world whose environment is `THE_END`. When the list is empty, each dragon opens a gateway of Minecraft. | List. Each entry: [end gateway](#dragongateway) | Empty |
| **Fullbright**<br>`fullbright`{#fullbright} | When true, everything in the dimension is fully lit. | `true` or `false` | `false` |
| **Upper dimension**<br>`upperDimension`{#upperDimension} | The name of a second dimension whose terrain hangs upside down from the top of the world, like the roof of the nether. `none` turns it off. | Name of a file in [`dimensions`](#settings) | `none` |
| **Upper dimension gap**<br>`upperDimensionGap`{#upperDimensionGap} | The fewest blocks of air between the ground and the terrain that hangs above it. | Whole number, 0 to 256 | `32` |
| **Upper dimension carving**<br>`upperDimensionCarving`{#upperDimensionCarving} | When true, caves also cut through the terrain above. When false, it stays whole. | `true` or `false` | `false` |
| **Upper dimension objects**<br>`upperDimensionObjects`{#upperDimensionObjects} | When true, trees and structures can also stand in the upper terrain. When false, nothing is placed there. | `true` or `false` | `false` |
| **Upper objects force place**<br>`upperObjectsForcePlace`{#upperObjectsForcePlace} | When true, the objects of the upper dimension ignore their limits for slope, water, height, collisions and caves. The objects of this dimension are placed first, so the others can overlap them. | `true` or `false` | `false` |
| **Dimension stack**<br>`dimensionStack`{#dimensionStack} | Puts several dimensions on top of each other in one world. The last name in the list has to be this dimension. | [Stacked dimensions](#dimensionstack) | Not set |
| **Focus**<br>`focus`{#focus} | For testing: the only biome that the whole world consists of. Leave it empty in a finished pack. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **Focus region**<br>`focusRegion`{#focusRegion} | For testing: the only region that the whole world consists of. Leave it empty in a finished pack. | Name of a file in [`regions`](/iris/studio/settings/regions) | Empty |
| **Biome zoom**<br>`biomeZoom`{#biomeZoom} | The size of all biomes. 2 makes them twice as wide. | Number, 0.0001 to 512 | `1` |
| **Terrain sampling step**<br>`terrainSamplingStep`{#terrainSamplingStep} | How many blocks apart Iris measures the height of the ground: 1, 2, 4 or 8. 1 keeps every detail. Larger steps smooth small bumps and take less work. Image maps are not affected. Choose it before you create a world. | Whole number: `1`, `2`, `4` or `8` | `1` |
| **Biome bounds sampling step**<br>`biomeBoundsSamplingStep`{#biomeBoundsSamplingStep} | How many blocks apart Iris measures the lowest and highest ground of each biome: 4, 8, 16 or 32. Larger steps smooth small changes between biomes and take less work. Choose it before you create a world. | Whole number: `4`, `8`, `16` or `32` | `4` |
| **Cave density sampling step**<br>`caveDensitySamplingStep`{#caveDensitySamplingStep} | How many blocks apart Iris measures a noise cave from top to bottom: 1, 2, 4 or 8. Larger steps change the shape of the caves and take less work. Choose it before you create a world. | Whole number: `1`, `2`, `4` or `8` | `1` |
| **Coord fracture distance**<br>`coordFractureDistance`{#coordFractureDistance} | Has no effect. To bend borders and coasts, set a fracture in the noise style of the regions, the land or the biomes. | Number, 0 to 8192 | `20` |
| **Coord fracture zoom**<br>`coordFractureZoom`{#coordFractureZoom} | Has no effect, like [`coordFractureDistance`](#coordFractureDistance). | Number, 0.0001 to 512 | `8` |
| **Land zoom**<br>`landZoom`{#landZoom} | The size of the land biomes, on top of [`biomeZoom`](#biomeZoom). 2 makes them twice as wide. | Number, 0.0001 to 512 | `1` |
| **Sea zoom**<br>`seaZoom`{#seaZoom} | The size of the sea biomes, on top of [`biomeZoom`](#biomeZoom). 2 makes them twice as wide. | Number, 0.0001 to 512 | `1` |
| **Continent zoom**<br>`continentZoom`{#continentZoom} | The size of land masses and seas. A higher number makes them wider. | Number, 0.0001 to 512 | `1` |
| **Region zoom**<br>`regionZoom`{#regionZoom} | The size of the regions. A higher number makes them wider. | Number, 0.0001 to 512 | `1` |
| **Use mantle**<br>`useMantle`{#useMantle} | Whether Iris runs the steps that need more than one column of blocks: objects, structures, shaped caves and rivers. Turn it off only for tests. | `true` or `false` | `true` |
| **Prevent leaf decay**<br>`preventLeafDecay`{#preventLeafDecay} | Keeps the leaves of saved objects from decaying. Recipes use their own `leafDecay`. | `true` or `false` | `false` |
| **Deposits**<br>`deposits`{#deposits} | Ores and other pockets of blocks for the whole dimension. | List. Each entry: [deposit](/iris/studio/settings/surface#depositgenerator) | Empty |
| **Deposit variants**<br>`depositVariants`{#depositVariants} | Swaps ores between two heights in the whole dimension. The rules of the biome and the region come first, and the first rule that fits wins. | List. Each entry: [swapped ores](/iris/studio/settings/surface#depositvariant) | Empty |
| **Overlay noise**<br>`overlayNoise`{#overlayNoise} | More noise that is added to the height of the finished ground. | List. Each entry: [noise between two heights](/iris/studio/settings/noise#shapedgeneratorstyle) | Empty |
| **Rock palette**<br>`rockPalette`{#rockPalette} | The blocks of the rock below the layers of the biomes. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | `{"palette": [{"block": "stone"}]}` |
| **Surface layer fallback**<br>`surfaceLayerFallback`{#surfaceLayerFallback} | What the ground is made of where no layer of the biome fits. A biome can choose for itself. | `ROCK` or `TOP_LAYER`, see [what they do](/iris/studio/settings/biomes#values-surfacelayerfallback) | `ROCK` |
| **Fluid palette**<br>`fluidPalette`{#fluidPalette} | The blocks that fill the sea and the pools in caves. | [Palette of blocks](/iris/studio/settings/surface#materialpalette) | `{"palette": [{"block": "water"}]}` |
| **Ores**<br>`ores`{#ores} | Generators that scatter single ore blocks through the rock. | List. Each entry: [scattered ore](/iris/studio/settings/surface#oregenerator) | Empty |
| **Structures**<br>`structures`{#structures} | Structures that Iris places anywhere in the dimension, in addition to those of regions and biomes. | List. Each entry: [structure placement](/iris/studio/settings/structure-placement#structureplacement) | Empty |
| **Imported structures**<br>`importedStructures`{#importedStructures} | Which structures of Minecraft, mods and datapacks generate on their own. All of them do until you turn some off here. | [Structures of Minecraft](/iris/studio/settings/structure-placement#importedstructurecontrol) | The defaults of [Structures of Minecraft](/iris/studio/settings/structure-placement#importedstructurecontrol) |
| **Imported features**<br>`importedFeatures`{#importedFeatures} | Ores, trees, plants and other features that Minecraft, mods and datapacks place in their biomes. Features of mods and datapacks generate by default, those of Minecraft do not. | [Features of Minecraft](/iris/studio/settings/structure-placement#importedfeaturecontrol) | The defaults of [Features of Minecraft](/iris/studio/settings/structure-placement#importedfeaturecontrol) |
| **Cave lava height**<br>`caveLavaHeight`{#caveLavaHeight} | How high lava stands in caves, counted from the bottom of the world. In a world that starts at -64, 8 means Y -56. | Whole number, 0 to 318 | `8` |
| **Disabled components**<br>`disabledComponents`{#disabledComponents} | Parts of the generation to leave out, such as caves or rivers. Mostly for tests. | List. Each entry: `CARVED`, `FLOATING_OBJECT`, `JIGSAW`, `LOOSE_ROCK`, `OBJECT` or `RIVER_HYDROLOGY` | Empty |

## Region with a weight {#regionentry}

A region in the list, with how often it is picked. The name alone works too.

Used by [Regions](#regions).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Region**<br>`region`{#regionentry-region} | The region, by its file name without `.json`. | Name of a file in [`regions`](/iris/studio/settings/regions) | **Required** |
| **Weight**<br>`weight`{#regionentry-weight} | How often the region is picked. 2 counts as if it stood in the list twice. | Whole number, 1 to 1000 | `1` |

## Kind of world {#dimensionmode}

What kind of world the dimension is.

Used by [Mode](#dimensions-mode).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Type**<br>`type`{#dimensionmode-type} | The kind of world. | `OVERWORLD` or `SUPERFLAT`, see [what they do](#values-dimensionmodetype) | `OVERWORLD` |

## Trees from saplings {#treesettings}

What grows when a player plants a sapling.

Used by [Tree settings](#treeSettings).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#treesettings-enabled} | Lets objects of the pack grow from saplings. | `true` or `false` | **Required.** Starts as `false` |
| **Mode**<br>`mode`{#treesettings-mode} | Which objects are looked at when a sapling grows. | `FIRST` or `ALL`, see [what they do](#values-treemodes) | `FIRST` |

## Cave biome for a height {#dimensioncarvingentry}

A cave biome that is used between two world heights, whatever region is above.

Used by [Carving](#carving).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Id**<br>`id`{#dimensioncarvingentry-id} | A name for this entry that no other entry has. | Text | Empty |
| **Enabled**<br>`enabled`{#dimensioncarvingentry-enabled} | Turns this entry on. | `true` or `false` | `true` |
| **Biome**<br>`biome`{#dimensioncarvingentry-biome} | The cave biome for these heights. | Name of a file in [`biomes`](/iris/studio/settings/biomes) | Empty |
| **World Y range**<br>`worldYRange`{#dimensioncarvingentry-worldYRange} | The world heights of this entry. | [Range](/iris/studio/settings/values#range) | `{"min": -64, "max": 320}` |
| **Child shrink factor**<br>`childShrinkFactor`{#dimensioncarvingentry-childShrinkFactor} | How much smaller the patches of its children are. | Number | `1.5` |
| **Child style**<br>`childStyle`{#dimensioncarvingentry-childStyle} | The noise that decides where its children are. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS"}` |
| **Children**<br>`children`{#dimensioncarvingentry-children} | The ids of entries that grow as patches inside this one. They can name each other in a circle. | List. Each entry: a name from `carving.id` | Empty |
| **Child recursion depth**<br>`childRecursionDepth`{#dimensioncarvingentry-childRecursionDepth} | How many steps deep children of children go. | Whole number | `3` |

## Terrain from another plugin {#terraintransform}

An add-on that changes the shape of the ground.

Used by [Terrain transform](#terrainTransform).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Id**<br>`id`{#terraintransform-id} | The name of an installed add-on that changes the ground. | An id that a plugin on the server offers | **Required** |
| **Version**<br>`version`{#terraintransform-version} | The exact version of the add-on that this dimension needs. | An id that a plugin on the server offers | **Required** |
| **Settings**<br>`settings`{#terraintransform-settings} | The settings of the add-on. What they mean is up to the add-on. | Pairs of a name and text | Empty |

## Rules of the dimension {#dimensiontypeoptions}

Light, time, clouds and the other rules that Minecraft keeps for a dimension.

Used by [Dimension options](#dimensionOptions).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Coordinate scale**<br>`coordinateScale`{#dimensiontypeoptions-coordinateScale} | How far a step in this dimension counts in another one. The nether has 8. | Number, 0.00001 to 30000000 | `-1` |
| **Ambient light**<br>`ambientLight`{#dimensiontypeoptions-ambientLight} | How bright the world is where no light reaches. 0 is dark as usual, 1 is fully lit. | Number, 0 to 1 | `-1` |
| **Fixed time**<br>`fixedTime`{#dimensiontypeoptions-fixedTime} | A time of day at which the sun stands still. Leave it out for day and night. | Whole number, 0 or more | `-1` |
| **Cloud height**<br>`cloudHeight`{#dimensiontypeoptions-cloudHeight} | The height of the lower side of the clouds. Leave it out for a sky without clouds. | Whole number, -2032 to 2031 | `-1` |
| **Monster spawn block light limit**<br>`monsterSpawnBlockLightLimit`{#dimensiontypeoptions-monsterSpawnBlockLightLimit} | The brightest light from torches and lamps in which monsters still spawn. | Whole number, 0 to 15 | `-1` |
| **Ultrawarm**<br>`ultrawarm`{#dimensiontypeoptions-ultrawarm} | Water evaporates and lava flows faster, as in the nether. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |
| **Natural**<br>`natural`{#dimensiontypeoptions-natural} | When false, compasses spin and beds cannot be used. When true, nether portals can spawn zombified piglins. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |
| **Piglin safe**<br>`piglinSafe`{#dimensiontypeoptions-piglinSafe} | When false, piglins and hoglins shake and turn into zombies. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |
| **Respawn anchor works**<br>`respawnAnchorWorks`{#dimensiontypeoptions-respawnAnchorWorks} | When false, a respawn anchor blows up when a player uses it. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |
| **Bed works**<br>`bedWorks`{#dimensiontypeoptions-bedWorks} | When false, a bed blows up when a player sleeps in it. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |
| **Raids**<br>`raids`{#dimensiontypeoptions-raids} | Whether a player with Bad Omen can start a raid. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |
| **Skylight**<br>`skylight`{#dimensiontypeoptions-skylight} | Whether light comes from the sky. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |
| **Ceiling**<br>`ceiling`{#dimensiontypeoptions-ceiling} | Tells Minecraft that the world has a roof of bedrock. It does not build one. | `DEFAULT`, `TRUE` or `FALSE`, see [what they do](#values-dimensiontypeoptions-tristate) | `DEFAULT` |

## World border {#worldboundary}

The border of Minecraft that stops players at the edge of the world.

Used by [World boundary](#worldBoundary).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Center**<br>`center`{#worldboundary-center} | The middle of the border. | [Middle of the world border](#worldboundarycenter) | The defaults of [Middle of the world border](#worldboundarycenter) |
| **Size**<br>`size`{#worldboundary-size} | How many blocks wide the area inside the border is. | Number, 1 to 59999968 | `16384` |
| **Warning distance**<br>`warningDistance`{#worldboundary-warningDistance} | How many blocks before the border the screen of a player turns red. | Whole number, 0 or more | `16` |
| **Damage buffer**<br>`damageBuffer`{#worldboundary-damageBuffer} | How many blocks outside the border a player can go before it hurts. | Number, 0 or more | `5` |
| **Damage amount**<br>`damageAmount`{#worldboundary-damageAmount} | How much it hurts for each block beyond [`damageBuffer`](#worldboundary-damageBuffer). | Number, 0 or more | `0.2` |

## Middle of the world border {#worldboundarycenter}

The middle of that border, in block coordinates.

Used by [World border: Center](#worldboundary-center).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **X**<br>`x`{#worldboundarycenter-x} | The X coordinate of the middle. | Number, -29999984 to 29999984 | `0` |
| **Z**<br>`z`{#worldboundarycenter-z} | The Z coordinate of the middle. | Number, -29999984 to 29999984 | `0` |

## End crystal {#dragoncrystal}

One end crystal at one place in the world. It heals the dragon while the dragon is near.

Used by [Dragon crystals](#dragonCrystals).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Position**<br>`position`{#dragoncrystal-position} | The block in the world that the crystal stands in. Iris places only the crystal. The bedrock below it and the fire around it belong in an object of the pack. | [Position](/iris/studio/settings/values#position) | **Required** |
| **Regions**<br>`regions`{#dragoncrystal-regions} | The crystal exists only when the region at its X and Z is one of these. When the list is empty, any region will do. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) | Empty |
| **Fight**<br>`fight`{#dragoncrystal-fight} | Whether the crystal counts in the dragon fight and returns when players summon the dragon again. Its X and Z must then be between -144 and 159. When false, it can stand anywhere, and a destroyed one never returns. | `true` or `false` | `true` |

## End gateway {#dragongateway}

One end gateway at one place in the world. It opens when the dragon dies for the first time and leads to the outer End.

Used by [Dragon gateways](#dragonGateways).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Position**<br>`position`{#dragongateway-position} | The block in the world that is the gateway. X and Z must be between -512 and 511. When the gateway opens, Minecraft builds bedrock around it and clears the rest of a box that is 3 blocks wide and reaches from 2 below to 2 above it. | [Position](/iris/studio/settings/values#position) | **Required** |
| **Return position**<br>`returnPosition`{#dragongateway-returnPosition} | The block in the world where a player's feet are after coming back through the gateway. It must be outside the box of the gateway. | [Position](/iris/studio/settings/values#position) | **Required** |
| **Regions**<br>`regions`{#dragongateway-regions} | The gateway exists only when the region at its X and Z is one of these. When the list is empty, any region will do. | List. Each entry: name of a file in [`regions`](/iris/studio/settings/regions) | Empty |

## Stacked dimensions {#dimensionstack}

Several dimensions on top of each other in one world, the first one at the top.

Used by [Dimension stack](#dimensionStack).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Dimensions**<br>`dimensions`{#dimensionstack-dimensions} | The names of the dimensions from the top to the bottom. The last one has to be this dimension. | List, at least 2. Each entry: name of a file in [`dimensions`](#settings) | **Required** |
| **Spacer**<br>`spacer`{#dimensionstack-spacer} | How many blocks of air lie between two dimensions. | Whole number, 0 to 256 | `32` |
| **Blend**<br>`blend`{#dimensionstack-blend} | Noise that makes the gap between two dimensions wavy. Left out, it is level. | [Gap between stacked dimensions](#dimensionstackblend) | Not set |

## Gap between stacked dimensions {#dimensionstackblend}

What lies between two stacked dimensions.

Used by [Stacked dimensions: Blend](#dimensionstack-blend).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Amplitude**<br>`amplitude`{#dimensionstackblend-amplitude} | How many blocks the gap goes up and down. | Whole number, 0 to 256 | `8` |
| **Style**<br>`style`{#dimensionstackblend-style} | The noise of the waves. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |

## Values to choose from {#choices}

### Trees from saplings, Mode {#values-treemodes}

Used by [Trees from saplings: Mode](#treesettings-mode).

| Value | What it does |
|---|---|
| `FIRST` | Looks at the biome first and then at the region, and uses the first one with a fitting object. The dimension is not asked. |
| `ALL` | Collects the fitting objects of the biome, the region and the dimension and draws one of them. |

### Kind of world, Type {#values-dimensionmodetype}

Used by [Kind of world: Type](#dimensionmode-type).

| Value | What it does |
|---|---|
| `OVERWORLD` | A world with ground, sky and a water level. |
| `SUPERFLAT` | Only ground and biomes, without caves, ores, plants, objects and Iris structures. |

### Rules of the dimension, Ultrawarm {#values-dimensiontypeoptions-tristate}

Used on the page [Dimensions](/iris/studio/settings/dimensions).

| Value | What it does |
|---|---|
| `DEFAULT` | As in the kind of world that environment names. |
| `TRUE` | Yes. |
| `FALSE` | No. |

### Environment {#values-environment}

Used by [Environment](#environment).

| Value | What it does |
|---|---|
| `NORMAL` | The overworld. |
| `NETHER` | The nether. |
| `THE_END` | The end. |
| `CUSTOM` | A kind of world of your own. |
