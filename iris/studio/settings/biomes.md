---
title: "Settings: Biomes"
description: "One kind of landscape: ground, height, plants, objects"
published: true
date: 2026-12-24T00:00:00.000Z
tags: "iris, iris-studio, reference, settings, biomes"
editor: markdown
dateCreated: 2026-12-24T00:00:00.000Z
---

A biome file describes one kind of landscape: how high the ground is, which blocks it is made of, and what grows on it. It is the file that you will open most often.

Studio edits it in [Geography](/iris/studio/52-geography), [Palettes](/iris/studio/53-palettes) and [Hydrology](/iris/studio/60-hydrology). Every setting is also in the [Settings](/iris/studio/41-edit-settings) tab. How it works in the world is on [Biomes](/iris/13-biomes).

## Example {#example}

The file `biomes/meadow.json`:

```json
{
  "name": "Meadow",
  "derivative": "minecraft:plains",
  "vanillaDerivative": "minecraft:plains",
  "color": "#6fae45",
  "generators": [{"generator": "rolling", "min": 2, "max": 18}],
  "layers": [
    {
      "palette": [{"block": "minecraft:grass_block"}],
      "minHeight": 1,
      "maxHeight": 1
    },
    {
      "palette": [{"block": "minecraft:dirt"}],
      "minHeight": 3,
      "maxHeight": 4
    }
  ],
  "decorators": [{"palette": [{"block": "minecraft:short_grass"}], "chance": 0.2}],
  "objects": [
    {
      "place": ["procedural/birch"],
      "density": 2,
      "rotation": {"yAxis": {"enabled": true, "interval": 90}}
    }
  ],
  "children": ["meadow", "birch-grove"],
  "loot": {"tables": ["camp"]}
}
```

| Line | What it says |
|---|---|
| [`name`](#biomes-name) | The name that people see. |
| [`derivative`](#derivative) | For Minecraft it counts as plains, which decides colors, weather and mobs. |
| [`vanillaDerivative`](#vanillaDerivative) | Minecraft's own structures treat it as plains too. |
| [`color`](#color) | Maps show it in this green. |
| [`generators`](#generators) | The ground lies 2 to 18 blocks above the water. |
| [`layers`](#layers) | One block of grass, and 3 to 4 blocks of dirt below it. The rest is rock. |
| [`decorators`](#decorators) | Short grass on about a fifth of the ground. |
| [`objects`](#objects) | Up to two birches in each chunk, turned by quarters. |
| [`children`](#biomes-children) | Patches of the birch grove grow inside it. |
| [`loot`](#loot) | Chests in this biome use the table for camps. |

## Settings {#settings}

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Name**<br>`name`{#biomes-name} | The name people see for this biome. Other files refer to the biome by its file name, so the two can differ. | Text | **Required.** Starts as `Subterranean Land` |
| **Derivative**<br>`derivative`{#derivative} | The Minecraft biome that this biome counts as. It decides the weather, the grass and water colors, the music and the mobs that Minecraft spawns. | [Minecraft biome](/iris/studio/80-settings#worldgen-biome) | **Required.** Starts as `minecraft:the_void` |
| **Vanilla derivative**<br>`vanillaDerivative`{#vanillaDerivative} | The Minecraft biome to use when Minecraft looks for places for its own structures. A sea biome with a land biome here gets no Minecraft structures, and a shore biome with a land biome here counts as a beach. | [Minecraft biome](/iris/studio/80-settings#worldgen-biome) | **Required** |
| **Layers**<br>`layers`{#layers} | The blocks of the ground from the top down, usually grass or sand first, then dirt, then stone. Everything below the last layer is the rock of the dimension. | List. Each entry: [layer of the ground](#biomepalettelayer) | **Required.** Starts as One entry with its defaults |
| **Custom derivitives**<br>`customDerivitives`{#customDerivitives} | Biomes of your own with their own colors, weather and mobs, sent to Minecraft in a datapack. Leave it out to use the Minecraft biome named in derivative as it is. | List. Each entry: [biome of your own](#biomecustom) | Not set |
| **Entity spawners**<br>`entitySpawners`{#entitySpawners} | The spawners that keep mobs appearing in this biome. | List. Each entry: name of a file in [`spawners`](/iris/studio/settings/spawners) | Empty |
| **Effects**<br>`effects`{#effects} | Potion effects, sounds and particles around each player in this area. Every player gets their own, and one that has started can carry on for a moment after the player has left the area. | List. Each entry: [effect](/iris/studio/settings/effects#effect) | Empty |
| **Biome style**<br>`biomeStyle`{#biomeStyle} | The noise that decides where each color goes when [`biomeScatter`](#biomeScatter) names several Minecraft biomes. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Block drops**<br>`blockDrops`{#blockDrops} | Items that blocks drop when they are broken in this biome. | List. Each entry: [block drops](/iris/studio/settings/loot#blockdrops) | Empty |
| **Loot**<br>`loot`{#loot} | The loot tables that chests and other containers in this area use. | [Loot tables of an area](/iris/studio/settings/loot#lootreference) | The defaults of [Loot tables of an area](/iris/studio/settings/loot#lootreference) |
| **Lock layers**<br>`lockLayers`{#lockLayers} | Counts the layers down from the highest point that the biome can reach instead of from the ground, so that they run level through a hill like the bands of a mesa. | `true` or `false` | `false` |
| **Lock layers max**<br>`lockLayersMax`{#lockLayersMax} | The most blocks below the ground that the level layers of [`lockLayers`](#lockLayers) fill. | Whole number | `7` |
| **Caves**<br>`caves`{#caves} | Names of files in the caves folder. Pick at most one noise profile and any number of tunnel or cavern designs. | List. Each entry: name of a file in [`caves`](/iris/studio/settings/caves) | Empty |
| **Cave mode**<br>`caveMode`{#caveMode} | How the list in caves works together with the one from the level above. `ADD` keeps those shapes and adds yours, `REPLACE` uses only yours, and `DISABLE` leaves shaped caves out here. | `ADD`, `REPLACE` or `DISABLE`, see [what they do](/iris/studio/settings/caves#values-mode) | `ADD` |
| **Cave profile**<br>`caveProfile`{#caveProfile} | Settings of a noise cave written right here. Leave it off when caves names a noise profile. | [Noise cave](/iris/studio/settings/caves#caveprofile) | The defaults of [Noise cave](/iris/studio/settings/caves#caveprofile) |
| **Hydrology policy**<br>`hydrologyPolicy`{#hydrologyPolicy} | Water settings for this biome: rainfall, pond density, where streams and ponds may form, and the fluid that fills them. A value left unset comes from the region, then from the dimension. | [Water of an area](/iris/studio/settings/water-policy#hydrologypolicy) | Not set |
| **Rarity**<br>`rarity`{#rarity} | How rare the biome is among the others in its list. 1 is the most common, and a higher number makes it rarer. | Whole number, 1 to 512 | `1` |
| **Color**<br>`color`{#color} | The color of this biome on maps, such as `#4f8f3a`. It has no effect in the world. | Color, such as `#d08c3a` | Not set |
| **Biome scatter**<br>`biomeScatter`{#biomeScatter} | More Minecraft biomes whose colors are mixed into this one, spread by [`biomeStyle`](#biomeStyle). | List. Each entry: [minecraft biome](/iris/studio/80-settings#worldgen-biome) | Empty |
| **Biome sky scatter**<br>`biomeSkyScatter`{#biomeSkyScatter} | Minecraft biomes for the space above the ground, so that tree leaves can have other colors than the grass below them. | List. Each entry: [minecraft biome](/iris/studio/80-settings#worldgen-biome) | Empty |
| **Child shrink factor**<br>`childShrinkFactor`{#childShrinkFactor} | How much smaller a child biome is than this biome. 1.5 makes the patches smaller, and values between 1 and 3 look best. | Number | `1.5` |
| **Child style**<br>`childStyle`{#childStyle} | The noise that decides where the child biomes lie inside this biome, and what shape their patches have. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "CELLULAR_IRIS_DOUBLE"}` |
| **Children**<br>`children`{#biomes-children} | Biomes that grow as patches inside this one, as names or as a biome with a weight. A child can have children of its own, up to four steps deep. With plain names this biome stays in the draw by itself. With weights it only stays when you list it too. | List. Each entry: name of a file in [`biomes`](#settings) or [biome with a weight](#biomeentry) | Empty |
| **Carving biome**<br>`carvingBiome`{#carvingBiome} | Adds another biome to the biomes that this pack uses. It does not change the caves below this biome: cave biomes come from the `caveBiomes` of the region. | Name of a file in [`biomes`](#settings) | Empty |
| **Cave min depth below surface**<br>`caveMinDepthBelowSurface`{#caveMinDepthBelowSurface} | How many blocks below the ground a cave has to be before this biome can be used in it. | Whole number, 0 to 256 | `0` |
| **Slab**<br>`slab`{#slab} | The slab that Iris may put on small steps of the ground so that they are easier to walk. Left out, there are none. | [Layer of the ground](#biomepalettelayer) | `{"palette": []}` |
| **Wall**<br>`wall`{#wall} | The blocks for steep steps of more than 2 blocks, such as cliffs. | [Layer of the ground](#biomepalettelayer) | `{"palette": []}` |
| **Surface layer fallback**<br>`surfaceLayerFallback`{#surfaceLayerFallback} | What the ground is made of where no layer fits, usually because every layer has a slope limit and the ground is too steep. | `ROCK` or `TOP_LAYER`, see [what they do](#values-surfacelayerfallback) | Not set |
| **Cave ceiling layers**<br>`caveCeilingLayers`{#caveCeilingLayers} | The blocks on the ceilings of caves in this biome, counted upward from the ceiling. There can be no more entries here than in layers, because they share its thickness. | List. Each entry: [layer of the ground](#biomepalettelayer) | Empty |
| **Sea layers**<br>`seaLayers`{#seaLayers} | What fills the water of a sea biome, counted down from the surface, such as ice on top. Below the last layer comes the fluid of the dimension. | List. Each entry: [layer of the ground](#biomepalettelayer) | Empty |
| **Decorators**<br>`decorators`{#decorators} | Small things that cover the ground: grass, flowers, cactus, kelp. | List. Each entry: [decorator](/iris/studio/settings/surface#decorator) | Empty |
| **Objects**<br>`objects`{#objects} | The objects that Iris places in this biome, such as trees and rocks, with how often and where. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | Empty |
| **Procedural objects**<br>`proceduralObjects`{#proceduralObjects} | Recipes from the procedural folder that Iris scatters in this biome, after the objects list. | [Scattered recipes](/iris/studio/settings/object-placement#proceduralobjects) | The defaults of [Scattered recipes](/iris/studio/settings/object-placement#proceduralobjects) |
| **Structures**<br>`structures`{#structures} | Structures that Iris places in this biome, from your pack or from Minecraft and its datapacks. | List. Each entry: [structure placement](/iris/studio/settings/structure-placement#structureplacement) | Empty |
| **Floating child biomes**<br>`floatingChildBiomes`{#floatingChildBiomes} | Floating islands above this biome. Each entry names the biome that covers the island and sets its size, shape, height, rarity and water. At every spot one entry is drawn by rarity, unless [`mergeFloatingChildBiomes`](#mergeFloatingChildBiomes) is on. | List. Each entry: [floating island](#floatingchildbiomes) | Empty |
| **Merge floating child biomes**<br>`mergeFloatingChildBiomes`{#mergeFloatingChildBiomes} | When true, all entries of [`floatingChildBiomes`](#floatingChildBiomes) can make islands at the same spot, stacked or grown into each other, instead of one entry that is drawn per spot. | `true` or `false` | `false` |
| **Generators**<br>`generators`{#generators} | The generators that shape the height of this biome, counted from the water level of the dimension. Use negative numbers for the bottom of a sea. Iris blends them into the neighboring biomes. | List. Each entry: [generator of a biome](#biomegeneratorlink) | One entry with its defaults |
| **Terrain 3D**<br>`terrain3D`{#terrain3D} | Rock that sticks out and hollows below it: ledges, undercuts, arches and cracks on top of the shape that the generators give. | [3D terrain](#terrain3d) | Not set |
| **Deposits**<br>`deposits`{#deposits} | Ores and other pockets of blocks under this biome, in addition to those of the region and the dimension. | List. Each entry: [deposit](/iris/studio/settings/surface#depositgenerator) | Empty |
| **Surface ore replaceable blocks**<br>`surfaceOreReplaceableBlocks`{#surfaceOreReplaceableBlocks} | The blocks that an ore may replace at the surface in this biome, instead of the list in each deposit. An empty list keeps ores off the surface. | List of [blocks](/iris/studio/80-settings#block) | Not set |
| **Ore deposit frequency multiplier**<br>`oreDepositFrequencyMultiplier`{#oreDepositFrequencyMultiplier} | How many ore deposits there are under this biome. 0.4 keeps 40 percent of them. Pockets of other blocks stay as they are. | Number, 0 to 1 | `1` |
| **Ore deposit size multiplier**<br>`oreDepositSizeMultiplier`{#oreDepositSizeMultiplier} | How large the ore deposits under this biome are, as a multiple of their size. Pockets of other blocks stay as they are. | Number, 0.01 to 16 | `1` |
| **Deposit variants**<br>`depositVariants`{#depositVariants} | Swaps ores between two heights in this biome, such as deepslate ore for the ordinary one. The rules of the region and the dimension come after these, and the first rule that fits wins. | List. Each entry: [swapped ores](/iris/studio/settings/surface#depositvariant) | Empty |
| **Ores**<br>`ores`{#ores} | Generators that scatter single ore blocks through the rock. | List. Each entry: [scattered ore](/iris/studio/settings/surface#oregenerator) | Empty |

## Layer of the ground {#biomepalettelayer}

A layer of blocks, and how thick it is.

Used by [Layers](#layers), [Slab](#slab), [Wall](#wall), [Cave ceiling layers](#caveCeilingLayers), [Sea layers](#seaLayers), [Floating island: Bottom palette](#floatingchildbiomes-bottomPalette).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Palette**<br>`palette`{#biomepalettelayer-palette} | The blocks of this layer. | List. Each entry: [block](/iris/studio/settings/blocks) | **Required.** Starts as `[{"block": "GRASS_BLOCK"}]` |
| **Style**<br>`style`{#biomepalettelayer-style} | The noise that mixes the blocks of the layer. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "STATIC"}` |
| **Min height**<br>`minHeight`{#biomepalettelayer-minHeight} | The fewest blocks that this layer is thick. | Whole number, 0 to 2032 | `1` |
| **Max height**<br>`maxHeight`{#biomepalettelayer-maxHeight} | The most blocks that this layer is thick. | Whole number, 1 to 2032 | `1` |
| **Slope condition**<br>`slopeCondition`{#biomepalettelayer-slopeCondition} | How steep the ground has to be for this layer. Where it does not fit, the layer is skipped. | [Slope](/iris/studio/settings/surface#slopeclip) | The defaults of [Slope](/iris/studio/settings/surface#slopeclip) |
| **Zoom**<br>`zoom`{#biomepalettelayer-zoom} | The size of the patches when a layer has several blocks. A higher number makes them wider. | Number, 0.0001 or more | `5` |

## Biome of your own {#biomecustom}

A biome that Minecraft does not have, with its own colors, weather and mobs. Players see it because Iris sends it in a datapack.

Used by [Custom derivitives](#customDerivitives).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Id**<br>`id`{#biomecustom-id} | A short name for the biome, in small letters, such as `amber_meadow`. | Text | **Required** |
| **Category**<br>`category`{#biomecustom-category} | The old Minecraft category that other plugins may look at. | One of [17 values](#values-biomecustomcategory) | **Required.** Starts as `plains` |
| **Temperature**<br>`temperature`{#biomecustom-temperature} | How warm the biome is. It decides the color of the grass and whether it snows. | Number, -3 to 3 | `0.8` |
| **Humidity**<br>`humidity`{#biomecustom-humidity} | How wet the biome is. It decides the color of the grass and the leaves. | Number, -3 to 3 | `0.4` |
| **Spawns**<br>`spawns`{#biomecustom-spawns} | The mobs that Minecraft spawns in this biome. | List. Each entry: [mobs of Minecraft](#biomecustomspawn) | Empty |
| **Tags**<br>`tags`{#biomecustom-tags} | Minecraft tags that this biome joins, such as `minecraft:allows_surface_slime_spawns`. | List. Each entry: [tag of Minecraft biomes](/iris/studio/80-settings#tags-worldgen-biome) | Empty |
| **Downfall type**<br>`downfallType`{#biomecustom-downfallType} | What falls from the sky. | `none`, `rain` or `snow`, see [what they do](#values-biomecustompreciptype) | `rain` |
| **Ambient particle**<br>`ambientParticle`{#biomecustom-ambientParticle} | Particles that float in the air for players in this biome. | [Particles in the air](#biomecustomparticle) | Not set |
| **Spawn rarity**<br>`spawnRarity`{#biomecustom-spawnRarity} | The chance that Minecraft puts animals into a chunk when it is generated. | Whole number, 0 to 20 | `0` |
| **Sky color**<br>`skyColor`{#biomecustom-skyColor} | The color of the upper sky. | Color, such as `#d08c3a` | `#79a8e1` |
| **Fog color**<br>`fogColor`{#biomecustom-fogColor} | The color of the fog and the lower sky. | Color, such as `#d08c3a` | `#c0d8e1` |
| **Water color**<br>`waterColor`{#biomecustom-waterColor} | The color of the water. Left out, it stays as it is. | Color, such as `#d08c3a` | `#3f76e4` |
| **Water fog color**<br>`waterFogColor`{#biomecustom-waterFogColor} | The color that you see under water. Left out, it stays as it is. | Color, such as `#d08c3a` | `#050533` |
| **Grass color**<br>`grassColor`{#biomecustom-grassColor} | The color of the grass. Left out, it stays as it is. | Color, such as `#d08c3a` | Empty |
| **Foliage color**<br>`foliageColor`{#biomecustom-foliageColor} | The color of the leaves. Left out, it stays as it is. | Color, such as `#d08c3a` | Empty |

## Mobs of Minecraft {#biomecustomspawn}

A mob that Minecraft itself spawns in the biome.

Used by [Biome of your own: Spawns](#biomecustom-spawns).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Type**<br>`type`{#biomecustomspawn-type} | The mob. | [Entity type](/iris/studio/80-settings#entity-type) | **Required.** Starts as `minecraft:cow` |
| **Min count**<br>`minCount`{#biomecustomspawn-minCount} | The smallest group. | Whole number, 1 or more | `2` |
| **Max count**<br>`maxCount`{#biomecustomspawn-maxCount} | The largest group. | Whole number, 1 or more | `5` |
| **Weight**<br>`weight`{#biomecustomspawn-weight} | How often this mob is picked. A higher number makes it more common. | Whole number, 1 to 1000 | `1` |
| **Group**<br>`group`{#biomecustomspawn-group} | How rare the particles are. A higher number means fewer. | One of [8 values](#values-biomecustomspawntype) | `MISC` |

## Particles in the air {#biomecustomparticle}

Particles that float in the air of a biome of your own.

Used by [Biome of your own: Ambient particle](#biomecustom-ambientParticle).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Particle**<br>`particle`{#biomecustomparticle-particle} | The kind of particle. | [Particle type](/iris/studio/80-settings#particle-type) | **Required.** Starts as `minecraft:flash` |
| **Rarity**<br>`rarity`{#biomecustomparticle-rarity} | How rare the particles are. A higher number means fewer. | Whole number, 1 to 10000 | `35` |

## Biome with a weight {#biomeentry}

A biome in a list, with how often it is picked. The name alone works too.

Used by [Children](#biomes-children), [Regions: Land biomes](/iris/studio/settings/regions#landBiomes), [Regions: Sea biomes](/iris/studio/settings/regions#seaBiomes), [Regions: Shore biomes](/iris/studio/settings/regions#shoreBiomes), [Regions: Cave biomes](/iris/studio/settings/regions#caveBiomes).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Biome**<br>`biome`{#biomeentry-biome} | The biome, by its file name without `.json`. | Name of a file in [`biomes`](#settings) | **Required** |
| **Weight**<br>`weight`{#biomeentry-weight} | How often the biome is picked. 2 counts as if it stood in the list twice. | Whole number, 1 to 1000 | `1` |

## Floating island {#floatingchildbiomes}

Islands in the air above a biome.

Used by [Floating child biomes](#floatingChildBiomes).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Biome**<br>`biome`{#floatingchildbiomes-biome} | The biome that covers the island: its layers, plants and objects, and its hills when [`topShapeMode`](#floatingchildbiomes-topShapeMode) is `BIOME`. Leave it empty to use the biome below. | Name of a file in [`biomes`](#settings) | Empty |
| **Rarity**<br>`rarity`{#floatingchildbiomes-rarity} | How rare this entry is among the others of the same biome. 1 is the most common. | Whole number, 1 to 512 | `1` |
| **Footprint style**<br>`footprintStyle`{#floatingchildbiomes-footprintStyle} | The noise that decides where an island is. `SIMPLEX` makes smooth blobs, `CELLULAR` sharp pieces, `VASCULAR` long strips and `FRACTAL_FBM_SIMPLEX` large uneven areas. The zoom of the style sets the size: 1 makes blobs of about 100 blocks. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Footprint threshold**<br>`footprintThreshold`{#floatingchildbiomes-footprintThreshold} | How much of the world has no island, from 0 to 1. At 0 there is an island everywhere, at 0.5 over about half of the land, at 0.8 over about a fifth, and at 1 nowhere. | Number, 0 to 1 | `0.5` |
| **Edge taper width**<br>`edgeTaperWidth`{#floatingchildbiomes-edgeTaperWidth} | Over how many blocks the edge of the island gets thicker. A small number makes a sharp edge, a large one a round underside. | Whole number, 2 to 32 | `10` |
| **Edge taper exponent**<br>`edgeTaperExponent`{#floatingchildbiomes-edgeTaperExponent} | The shape of the edge. Below 1 it is full and round, above 1 the rim stays thin for longer. | Number, 0.25 to 4 | `1` |
| **Edge taper variation style**<br>`edgeTaperVariationStyle`{#floatingchildbiomes-edgeTaperVariationStyle} | The noise that makes the edge wider in some places and narrower in others. Wide, smooth styles such as `SIMPLEX` and `PERLIN` look natural. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX", "zoom": 0.18}` |
| **Edge taper variation amplitude**<br>`edgeTaperVariationAmplitude`{#floatingchildbiomes-edgeTaperVariationAmplitude} | How many blocks [`edgeTaperVariationStyle`](#floatingchildbiomes-edgeTaperVariationStyle) adds or takes away at most. 0 keeps the edge the same everywhere. The edge always stays between 2 and 32 blocks wide. | Number, 0 to 8 | `0` |
| **Picker style**<br>`pickerStyle`{#floatingchildbiomes-pickerStyle} | The noise that decides which entry can make an island at a spot when there are several. Give the style a large zoom, such as 4 for areas of about 400 blocks. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Altitude style**<br>`altitudeStyle`{#floatingchildbiomes-altitudeStyle} | The noise that raises and lowers the island, so that it does not lie on one level. Give the style a large zoom, such as 2 for patches of about 200 blocks, so that an island stays at about one height. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Min height above surface**<br>`minHeightAboveSurface`{#floatingchildbiomes-minHeightAboveSurface} | The lowest world height of the base of the island. It does not depend on the ground below. | Whole number, 0 to 2032 | `160` |
| **Max height above surface**<br>`maxHeightAboveSurface`{#floatingchildbiomes-maxHeightAboveSurface} | The highest world height of the base of the island. It does not depend on the ground below. | Whole number, 0 to 2032 | `210` |
| **Min absolute Y**<br>`minAbsoluteY`{#floatingchildbiomes-minAbsoluteY} | A world height that no part of the island goes below. The whole island moves up when it would. | Whole number | Not set |
| **Max absolute Y**<br>`maxAbsoluteY`{#floatingchildbiomes-maxAbsoluteY} | A world height that no part of the island goes above. The top is cut off there. | Whole number | Not set |
| **Top shape mode**<br>`topShapeMode`{#floatingchildbiomes-topShapeMode} | How the top of the island gets its shape. `BIOME` uses the generators of its biome, `NOISE` uses [`topShapeStyle`](#floatingchildbiomes-topShapeStyle), and `FLAT` makes it level. | `BIOME`, `NOISE` or `FLAT`, see [what they do](#values-topshapemode) | `BIOME` |
| **Max top height**<br>`maxTopHeight`{#floatingchildbiomes-maxTopHeight} | The highest that hills on the island can be above its base, in blocks. | Whole number, 0 to 512 | `40` |
| **Top shape style**<br>`topShapeStyle`{#floatingchildbiomes-topShapeStyle} | The noise for the hills on top when [`topShapeMode`](#floatingchildbiomes-topShapeMode) is `NOISE`. A small zoom makes sharp peaks and a large zoom gentle hills. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Top shape amp**<br>`topShapeAmp`{#floatingchildbiomes-topShapeAmp} | How high the hills of [`topShapeStyle`](#floatingchildbiomes-topShapeStyle) are. 0 is flat and 1 reaches [`maxTopHeight`](#floatingchildbiomes-maxTopHeight). | Number, 0 to 1 | `1` |
| **Bottom style**<br>`bottomStyle`{#floatingchildbiomes-bottomStyle} | The noise for the rock that hangs below the island. `VASCULAR` looks like roots, `FRACTAL_RM_SIMPLEX` like crystals, `CELLULAR` jagged, `PERLIN` like a smooth bowl and `SIMPLEX` like soft lobes. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Bottom depth min**<br>`bottomDepthMin`{#floatingchildbiomes-bottomDepthMin} | The fewest blocks that rock hangs below the base. | Whole number, 0 to 512 | `4` |
| **Bottom depth max**<br>`bottomDepthMax`{#floatingchildbiomes-bottomDepthMax} | The most blocks that rock hangs below the base. | Whole number, 0 to 512 | `20` |
| **Bottom exponent**<br>`bottomExponent`{#floatingchildbiomes-bottomExponent} | How the hanging rock is spread. Above 1 most of it is short with a few long spikes, below 1 most of it is long, and 1 is even. | Number, 0.1 to 8 | `1` |
| **Bottom palette mode**<br>`bottomPaletteMode`{#floatingchildbiomes-bottomPaletteMode} | Which blocks the underside is made of: the usual layers, the same as the top, or the ones of [`bottomPalette`](#floatingchildbiomes-bottomPalette). | `DEPTH`, `MIRROR_TOP` or `CUSTOM`, see [what they do](#values-floatingbottompalettemode) | `DEPTH` |
| **Bottom palette**<br>`bottomPalette`{#floatingchildbiomes-bottomPalette} | The layers of the underside when [`bottomPaletteMode`](#floatingchildbiomes-bottomPaletteMode) is `CUSTOM`. | List. Each entry: [layer of the ground](#biomepalettelayer) | Empty |
| **Max thickness**<br>`maxThickness`{#floatingchildbiomes-maxThickness} | The most blocks from the top to the bottom of an island at any spot. | Whole number, 1 to 512 | `96` |
| **Wall warp style**<br>`wallWarpStyle`{#floatingchildbiomes-wallWarpStyle} | Noise that bends the sides of the island from layer to layer. Leave it out for straight sides. `SIMPLEX` with a zoom of 0.25 bends them gently, `FRACTAL_FBM_SIMPLEX` with 0.4 makes them craggy. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Wall warp amplitude**<br>`wallWarpAmplitude`{#floatingchildbiomes-wallWarpAmplitude} | How many blocks [`wallWarpStyle`](#floatingchildbiomes-wallWarpStyle) moves the sides. 4 to 8 look natural, and 16 or more bend them a lot. | Number, 0 to 64 | `6` |
| **Carve style**<br>`carveStyle`{#floatingchildbiomes-carveStyle} | Noise that cuts holes into the inside of the island. Leave it out for solid rock. `CELLULAR` with a zoom of 0.3 makes bubbles, `VASCULAR` with 0.25 makes narrow tunnels. | [Noise style](/iris/studio/settings/noise#generatorstyle) | Not set |
| **Carving**<br>`carving`{#floatingchildbiomes-carving} | A cave biome, or the id of an entry in the carving list of the dimension, whose noise cave hollows the island. It is used instead of [`carveStyle`](#floatingchildbiomes-carveStyle). | Name of a file in [`biomes`](#settings) or a name from `dimensions/carving.id` | Empty |
| **Carve threshold**<br>`carveThreshold`{#floatingchildbiomes-carveThreshold} | How strong the noise of [`carveStyle`](#floatingchildbiomes-carveStyle) has to be to cut a hole, from 0 to 1. 1 cuts nothing, 0.75 a few pockets, and 0.4 leaves a lattice. | Number, 0 to 1 | `1` |
| **Local fluid height**<br>`localFluidHeight`{#floatingchildbiomes-localFluidHeight} | How high water stands above the base of the island. It fills every dip up to that height. Left out, there is no water. | Whole number | Not set |
| **Fluid block**<br>`fluidBlock`{#floatingchildbiomes-fluidBlock} | The block that fills those dips. | [Block](/iris/studio/80-settings#block) | `minecraft:water` |
| **Inherit decorators**<br>`inheritDecorators`{#floatingchildbiomes-inheritDecorators} | Uses the decorators of its biome on the top of the island. | `true` or `false` | `true` |
| **Inherit objects**<br>`inheritObjects`{#floatingchildbiomes-inheritObjects} | Uses the objects of its biome on the top of the island. | `true` or `false` | `true` |
| **Object shrink factor**<br>`objectShrinkFactor`{#floatingchildbiomes-objectShrinkFactor} | The size of all objects on the island. 1 leaves them as they are and 0.5 makes them half as large, so that a small island looks right. | Number, 0.01 to 1 | `1` |
| **Extra objects**<br>`extraObjects`{#floatingchildbiomes-extraObjects} | More objects for the top of the island. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | Empty |
| **Floating objects**<br>`floatingObjects`{#floatingchildbiomes-floatingObjects} | Objects that float in the air by themselves. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | Empty |
| **Color**<br>`color`{#floatingchildbiomes-color} | The color of this island on maps. | Color, such as `#d08c3a` | Not set |
| **Top object mode**<br>`topObjectMode`{#floatingchildbiomes-topObjectMode} | How [`topObjectOverrides`](#floatingchildbiomes-topObjectOverrides) works with the objects of the biome. `INHERIT_ONLY` uses only those of the biome, `MERGE` adds yours, and `REPLACE` uses only yours. | `INHERIT_ONLY`, `MERGE` or `REPLACE`, see [what they do](/iris/studio/settings/values#values-overridemode) | `INHERIT_ONLY` |
| **Bottom object mode**<br>`bottomObjectMode`{#floatingchildbiomes-bottomObjectMode} | Whether [`bottomObjectOverrides`](#floatingchildbiomes-bottomObjectOverrides) is used. `INHERIT_ONLY` places nothing on the underside. `MERGE` and `REPLACE` both place your list. | `INHERIT_ONLY`, `MERGE` or `REPLACE`, see [what they do](/iris/studio/settings/values#values-overridemode) | `INHERIT_ONLY` |
| **Top object overrides**<br>`topObjectOverrides`{#floatingchildbiomes-topObjectOverrides} | Objects for the top of the island, used the way [`topObjectMode`](#floatingchildbiomes-topObjectMode) says. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | Empty |
| **Bottom object overrides**<br>`bottomObjectOverrides`{#floatingchildbiomes-bottomObjectOverrides} | Objects that hang from the underside of the island. Iris turns them upside down. Stairs, doors and slabs look wrong that way, so use blocks without a direction, such as logs, leaves, stone or ice. | List. Each entry: [object placement](/iris/studio/settings/object-placement#objectplacement) | Empty |

## Generator of a biome {#biomegeneratorlink}

A generator, and how low and high the ground gets with it.

Used by [Generators](#generators).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Min**<br>`min`{#biomegeneratorlink-min} | The lowest ground, in blocks above the water level. A minus puts it below. | Whole number, -2032 to 2032 | **Required.** Starts as `0` |
| **Max**<br>`max`{#biomegeneratorlink-max} | The highest ground, in blocks above the water level. A minus puts it below. | Whole number, -2032 to 2032 | **Required.** Starts as `0` |
| **Generator**<br>`generator`{#biomegeneratorlink-generator} | The generator, by its file name. | Name of a file in [`generators`](/iris/studio/settings/generators) | `default` |

## 3D terrain {#terrain3d}

Rock that sticks out, and undercuts and cracks around the ground that the generators make.

Used by [Terrain 3D](#terrain3D).

| Setting | What it does | Value | When left out |
|---|---|---|---|
| **Enabled**<br>`enabled`{#terrain3d-enabled} | Turns this 3D terrain on. | `true` or `false` | `true` |
| **Seed**<br>`seed`{#terrain3d-seed} | A number that changes where the ledges and cracks are. | Whole number | `0` |
| **Amplitude**<br>`amplitude`{#terrain3d-amplitude} | How many blocks the rock can stick out or be hollowed. | Number, 0 to 128 | `32` |
| **Horizontal scale**<br>`horizontalScale`{#terrain3d-horizontalScale} | How wide the shapes are, in blocks, when the noise has its usual zoom. | Number, 8 to 4096 | `96` |
| **Vertical scale**<br>`verticalScale`{#terrain3d-verticalScale} | How high the shapes are, in blocks. Low shapes with a large amplitude make ledges and overhangs. | Number, 8 to 4096 | `24` |
| **Density style**<br>`densityStyle`{#terrain3d-densityStyle} | The noise that pushes the ground in and out. Its zoom makes the shapes larger or smaller. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Crack depth**<br>`crackDepth`{#terrain3d-crackDepth} | How many blocks deep the cracks are. 0 leaves them out. | Number, 0 to 128 | `0` |
| **Crack width**<br>`crackWidth`{#terrain3d-crackWidth} | About half the width of the cracks, in blocks. | Number, 0.25 to 64 | `4` |
| **Crack scale**<br>`crackScale`{#terrain3d-crackScale} | How far apart the cracks are, in blocks. Up and down they stretch four times as far. | Number, 8 to 4096 | `96` |
| **Crack style**<br>`crackStyle`{#terrain3d-crackStyle} | The noise whose edges become the cracks. | [Noise style](/iris/studio/settings/noise#generatorstyle) | `{"style": "SIMPLEX"}` |
| **Minimum slope**<br>`minimumSlope`{#terrain3d-minimumSlope} | How steep the ground has to be before it gets these shapes, in blocks up per block along. 0 shapes all of it. | Number, 0 to 16 | `0.15` |
| **Slope fade**<br>`slopeFade`{#terrain3d-slopeFade} | How much steeper than [`minimumSlope`](#terrain3d-minimumSlope) the ground has to be for the full effect. | Number, 0.001 to 16 | `0.35` |
| **Fluid clearance**<br>`fluidClearance`{#terrain3d-fluidClearance} | How many blocks above the water the ground stays as it is. | Number, 0 to 128 | `8` |
| **Fluid fade**<br>`fluidFade`{#terrain3d-fluidFade} | Over how many blocks above that the effect grows to its full strength. | Number, 1 to 128 | `24` |

## Values to choose from {#choices}

### Floating island, Bottom palette mode {#values-floatingbottompalettemode}

Used by [Floating island: Bottom palette mode](#floatingchildbiomes-bottomPaletteMode).

| Value | What it does |
|---|---|
| `DEPTH` | The layers of the biome go down through the whole island. |
| `MIRROR_TOP` | The layers of the biome start at the top and also at the bottom, and meet in the middle. |
| `CUSTOM` | `bottomPalette` at the bottom, and the layers of the biome at the top. |

### Biome of your own, Category {#values-biomecustomcategory}

Used by [Biome of your own: Category](#biomecustom-category).

| Value | What it does |
|---|---|
| `beach` | Counts as a beach. |
| `desert` | Counts as a desert. |
| `extreme_hills` | Counts as mountains. |
| `forest` | Counts as a forest. |
| `icy` | Counts as a biome of snow and ice. |
| `jungle` | Counts as a jungle. |
| `mesa` | Counts as badlands. |
| `mushroom` | Counts as mushroom fields. |
| `nether` | Counts as a biome of the Nether. |
| `none` | Belongs to no group. |
| `ocean` | Counts as an ocean. |
| `plains` | Counts as plains. |
| `river` | Counts as a river. |
| `savanna` | Counts as a savanna. |
| `swamp` | Counts as a swamp. |
| `taiga` | Counts as a taiga. |
| `the_end` | Counts as a biome of the End. |

### Biome of your own, Downfall type {#values-biomecustompreciptype}

Used by [Biome of your own: Downfall type](#biomecustom-downfallType).

| Value | What it does |
|---|---|
| `none` | Nothing. |
| `rain` | Rain. |
| `snow` | Snow. |

### Mobs of Minecraft, Group {#values-biomecustomspawntype}

Used by [Mobs of Minecraft: Group](#biomecustomspawn-group).

| Value | What it does |
|---|---|
| `MONSTER` | Monsters that appear in the dark, such as zombies and skeletons. |
| `CREATURE` | Farm animals and others that live on land, such as sheep, pigs and cows. |
| `AMBIENT` | Animals of the air, such as bats. |
| `AXOLOTLS` | Axolotls. |
| `UNDERGROUND_WATER_CREATURE` | Water animals in caves, such as glow squid. |
| `WATER_CREATURE` | Water animals, such as squid and dolphins. |
| `WATER_AMBIENT` | Fish. |
| `MISC` | Everything that fits in no other group. |

### Surface layer fallback {#values-surfacelayerfallback}

Used by [Surface layer fallback](#surfaceLayerFallback), [Dimensions: Surface layer fallback](/iris/studio/settings/dimensions#surfaceLayerFallback).

| Value | What it does |
|---|---|
| `ROCK` | The ground there is bare rock, from the `rockPalette` of the dimension. |
| `TOP_LAYER` | The ground there gets one block of the first layer, whatever slope that layer asks for. This keeps steep coasts and cliffs from turning into bare stone. |

### Floating island, Top shape mode {#values-topshapemode}

Used by [Floating island: Top shape mode](#floatingchildbiomes-topShapeMode).

| Value | What it does |
|---|---|
| `BIOME` | The top is shaped like the biome itself: peaks for mountains, dunes for a desert. It is the usual choice. |
| `NOISE` | The noise of `topShapeStyle` shapes the top, and `topShapeAmp` says how high. |
| `FLAT` | A flat top, `topHeight` blocks above the base. |
