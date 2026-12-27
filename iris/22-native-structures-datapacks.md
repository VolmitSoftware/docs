---
title: "Native Structures & Datapacks"
description: "Use vanilla structures and structure datapacks in an Iris world"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
A native structure is any structure in the registry of the running server: from Minecraft, a datapack or a mod. Its key has a namespace, such as `minecraft:village_plains`. Minecraft builds it, with its own blocks, entities, spawners and loot. Iris fits it to the terrain, and your pack decides whether it generates and where.

This page is about datapack structures on Iris terrain. To have the terrain of a datapack as well, see [48b - Datapack Land](/iris/48b-datapack-land).

For structures that Iris builds from your own objects, see [21c - Generated Structures](/iris/21c-generated-structures). Ores, geodes, snow, vanilla mobs and saplings are in [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).

| Goal | Section |
|---|---|
| A vanilla structure sits badly in the terrain | [Adjust a structure](#adjust-a-structure) |
| Stop a structure or a whole family | [Turn structures off](#turn-structures-off) |
| Make structures rarer or more common | [Change how often structures appear](#change-how-often-structures-appear) |
| Choose the places yourself | [Place a native structure yourself](#place-a-native-structure-yourself) |
| Let an eye of ender or a map lead to a structure of your pack | [Lead eyes of ender and maps to your own structures](#lead-eyes-of-ender-and-maps-to-your-own-structures) |
| Add structures from a datapack | [Add a structure datapack](#add-a-structure-datapack) |
| Turn the structures of Minecraft on in Overworld, Underworld or End | [What the built-in packs keep](#what-the-built-in-packs-keep) |

Changes apply to chunks generated afterwards. Terrain and structures that already exist stay as they are.

## What happens without settings

Every registered structure generates in an Iris world the way Minecraft spreads it. Iris prepares the ground under it, keeps trees out of it, and skips a structure on the surface when more than a tenth of its area is river, stream, pond or lake water.

The Generate Structures option of the world turns all native structures on or off, including those that your pack places. On a dedicated server this is `generate-structures` in `server.properties`. Iris structures and objects generate either way.

### Biomes

Minecraft allows a structure only in certain biomes. For this test, each Iris biome answers with a vanilla biome:

| Field on the biome | Default | Purpose |
|---|---|---|
| `derivative` | `minecraft:the_void` | The vanilla biome this Iris biome stands for |
| `vanillaDerivative` | none | A different answer for structures, spawn tables, imported features and biome tags |

In the sea and on the shore, a `minecraft:` biome that doesn't belong there gets another answer. A sea biome answers with `minecraft:the_void` unless its biome is an ocean or a river, and a shore biome with `minecraft:beach` unless its biome is a beach or a shore. Biomes of datapacks and mods answer as written.

Some datapacks and mods build only in biomes of their own. Then point the `vanillaDerivative` of an Iris biome at that biome:

```json
{
  "derivative": "minecraft:plains",
  "vanillaDerivative": "example:flower_plains"
}
```

`/iris structure verify <dimension>` marks a structure that no biome of the dimension allows as `[unreachable]` and names the biomes it needs.

### Steep land

A structure of the game, of a mod or of a datapack starts on the surface only where the land within 12 blocks of its start lies at most 6 blocks higher or lower. That is as far as `SOURCE` fits the ground to it. On steeper land Iris answers with `minecraft:the_void`, so Minecraft skips the place, as it does in a wrong biome. Structures on the sea and under the ground are not affected, and neither are the ones you [place yourself](#place-a-native-structure-yourself).

## What the built-in packs keep

[Overworld and Underworld](/iris/46-overworld-structures) and [End](/iris/46b-end-pack) have structures of their own, and turn most of Minecraft's off:

| Pack | Structures of Minecraft | Features of Minecraft |
|---|---|---|
| Overworld | Abandoned camps | Amethyst geodes |
| Underworld | None | None |
| End | None | None |

Abandoned camps stand only in biomes of Minecraft's Overworld. The biomes of Underworld answer with biomes of the Nether, so it has no camps. On [steep land](#steep-land) no camp starts, and Overworld sets a `frequencyOverrides` multiplier of `1.75` for `minecraft:abandoned_camp` to make up for those.

To turn a structure on again:

1. [Make a copy of the pack](/iris/27-example-configuring-overworld#1-fork-the-pack) with a name of its own.
2. Open the file of the dimension, for example `dimensions/my-overworld.json`, and find `importedStructures.disabled`. It has one entry for each [family](#match-keys-and-families).
3. Delete the entry of the structure, such as `minecraft:village`. Delete the whole list to turn all of them on.
4. Validate the pack and create a world from it, or [update the pack of a world](/iris/06-worlds-lifecycle#update-a-worlds-pack).

The structures of the pack stay as they are. Villages fit the land better with the `FLATTEN` entry from the next section.

[35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) shows how to turn on features, such as lava lakes and monster rooms.

## Adjust a structure

Entries in `importedStructures.adjustments` of the dimension change how a structure meets the ground. Minecraft still decides where it stands.

```json
{
  "importedStructures": {
    "adjustments": [
      {
        "match": ["minecraft:village"],
        "terrain": { "mode": "FLATTEN", "flattenRange": 64, "horizontalPadding": 24 }
      },
      { "match": ["minecraft:trial_chambers"], "yShift": -64 },
      { "match": ["minecraft:mineshaft"], "preserveSourceY": true }
    ]
  }
}
```

| Field | Default | What it does |
|---|---|---|
| `match` | none | [Keys and families](#match-keys-and-families) the entry applies to |
| `yShift` | `0` | Moves the structure up or down by up to 512 blocks |
| `yBand` | none | `{ "min": -120, "max": -20 }` puts the middle of the structure at a height between the two values |
| `preserveSourceY` | `false` | Keeps the height Minecraft chose. Otherwise Iris moves underground structures below the lowest ground above them |
| `stilt` | none | Columns of blocks under the structure, see [Stilts](/iris/18-structures-overview#stilts) |
| `terrain` | `SOURCE` | How the ground is prepared, see the next section |

If several entries match, their `yShift` values add up. For `stilt`, `terrain` and `yBand` the last match counts, so put families first and single structures after them. `preserveSourceY` beats `yBand`, and `yBand` beats `yShift`.

Ocean monuments and desert and jungle pyramids find their height from the sea or the ground around them. They use only `yShift`.

`importedStructures.undergroundYShift` moves all underground structures of the dimension, by up to 512 blocks up or down.

### Terrain modes

| `mode` | What it does to the ground |
|---|---|
| `SOURCE` | What the structure asks for in Minecraft. Surface structures also get their ground raised or lowered by up to 6 blocks, with a slope of 12 blocks around it |
| `PRESERVE` | Nothing |
| `FLATTEN` | Cuts hills and fills hollows under structures that stand on the surface. `flattenRange` is the largest cut or fill, `horizontalPadding` the width of the slope around it |
| `VACUUM` | Raises low ground up to the structure, with a slope of 12 blocks. It never lowers ground |
| `BORE` | Clears the box around each part of the structure |
| `FORCE_CARVE` | Carves a cavern around the structure in the chosen `shape` |
| `ENCASE` | Fills the air and liquid around the structure with solid blocks, before the structure cuts its rooms into them |

| Field of `terrain` | Default | Range | Used by |
|---|---|---|---|
| `mode` | `SOURCE` | the table above | |
| `horizontalPadding` | `0` | 0 to 128 | `BORE`, `FORCE_CARVE`, `ENCASE` as clearance, `FLATTEN` as slope |
| `ceilingPadding` | `0` | 0 to 128 | `BORE`, `FORCE_CARVE`, `ENCASE` |
| `floorPadding` | `0` | 0 to 64 | `BORE`, `FORCE_CARVE`, `ENCASE`. `0` keeps the floor |
| `flattenRange` | `64` | 0 to 128 | `FLATTEN` |
| `shape` | `BOX` | `BOX`, `ROUNDED`, `ERODED` | `FORCE_CARVE` |
| `erosionStrength` | `0.8` | 0 to 1 | `ERODED`. How rough the walls are |
| `erosionFrequency` | `0.07` | up to 1 | `ERODED`. Larger values make smaller dents |
| `lobeStrength` | `0.85` | 0 to 1 | `ERODED`. How far large bulges reach into the padding |
| `lobeFrequency` | `0` | 0 to 1 | `ERODED`. The size of the bulges. `0` takes it from `erosionFrequency` |
| `encasePalette` | by dimension | [material palette](/iris/16-surfaces-decorators-deposits#material-palette) | `ENCASE`. Without it, stone and deepslate in the Overworld, netherrack in the Nether, end stone in the End |

`FLATTEN` follows each part of the structure instead of making one level for the whole village. Outside the structure, it never cuts dry ground below the `fluidHeight` of the dimension. A cut below that height fills with the sea fluid. A stream beside a cut goes down with it by up to 16 blocks, while the sea and wide rivers keep their level. Trees and objects that stand in the cut disappear.

`BORE` and `FORCE_CARVE` leave rivers, streams, ponds and lakes alone, with two blocks of bank and bed around the water.

### Examples

Strongholds in a deep band, inside a shell of bricks:

```json
{
  "match": ["minecraft:stronghold"],
  "yBand": { "min": -120, "max": -20 },
  "terrain": {
    "mode": "ENCASE",
    "horizontalPadding": 4,
    "ceilingPadding": 4,
    "floorPadding": 4,
    "encasePalette": {
      "palette": [
        { "block": "minecraft:stone_bricks", "weight": 6 },
        { "block": "minecraft:mossy_stone_bricks", "weight": 2 },
        { "block": "minecraft:cracked_stone_bricks", "weight": 2 }
      ]
    }
  }
}
```

A whole datapack raised to the ground, except for two structures that belong in the water:

```json
[
  { "match": ["example:"], "terrain": { "mode": "VACUUM" } },
  {
    "match": ["example:village_ocean", "example:wreckage_ocean"],
    "terrain": { "mode": "PRESERVE" }
  }
]
```

## Turn structures off

```json
{
  "importedStructures": {
    "disabled": ["minecraft:village", "minecraft:pillager_outpost", "example:"],
    "disabledExact": ["minecraft:ruined_portal"]
  }
}
```

`disabled` turns off keys and families. `disabledExact` turns off this one key and keeps related ones such as `minecraft:ruined_portal_nether`. Both work for this dimension only.

Neither list stops a structure that your pack [places itself](#place-a-native-structure-yourself).

### Match keys and families

`disabled` and `match` compare the start of a key:

| Entry | Matches |
|---|---|
| `minecraft:village` | `minecraft:village` and everything that continues with `_` or `/`, such as `minecraft:village_plains` |
| `example:` | Every structure of the namespace `example` |
| `example` | Nothing. A namespace needs the colon |

## Change how often structures appear

Minecraft spreads structures in sets. `frequencyOverrides` changes how dense a set is:

```json
{
  "importedStructures": {
    "frequencyOverrides": [
      { "structureSet": "minecraft:nether_complexes", "multiplier": 1.1 },
      { "structureSet": "minecraft:ruined_portals", "multiplier": 0.5 }
    ]
  }
}
```

`structureSet` is the key of a structure set, not of a structure: villages are `minecraft:villages`. The file from `/iris structure list <dimension>` names them all. `multiplier` goes from 0.01 to 16. `1` is the normal amount, `2` about twice as many.

Minecraft counts the distance between structures in whole chunks, so the result can be a little more or less than you asked for. Structures in rings, such as strongholds, can become rarer but not more common.

## Place a native structure yourself

A placement with `nativeStructures` puts structures on a grid of your own. It goes into the `structures[]` list of a dimension, a region or a biome. The structure ignores its vanilla biomes there and keeps everything else, including loot and mobs.

```json
{
  "structures": [
    {
      "nativeStructures": [
        { "structure": "minecraft:village_plains", "weight": 3 },
        { "structure": "minecraft:village_taiga", "weight": 1 }
      ],
      "placementId": "villages",
      "nativeSuppression": "REPLACE_SOURCE",
      "spacing": 40,
      "separation": 12,
      "salt": 5120,
      "terrain": { "mode": "FLATTEN", "horizontalPadding": 24 }
    }
  ]
}
```

| Field of an entry | Default | What it does |
|---|---|---|
| `structure` | required | The key. The structure must be registered on the server, or the pack does not load |
| `weight` | `1` | How often this entry is picked compared to the others |
| `jigsaw` | none | [Changes to a jigsaw structure](#jigsaw-settings) |

Spacing, height, water and stilts work as for Iris structures and are described in [Natural placement](/iris/18-structures-overview#natural-placement). With `anchor: SURFACE` the structure starts on the ground. With `anchor: HEIGHT_BAND` it starts underground, at a height between `minHeight` and `maxHeight`. Native structures support every [terrain mode](#terrain-modes).

`importedStructures.adjustments` do not apply to a structure from a placement. Set `terrain` and `stilt` on the placement.

### Allow one structure in one biome

Turn the vanilla structures off in the dimension:

```json
{
  "importedStructures": {
    "disabled": ["minecraft:"]
  }
}
```

Then place the one you want in `biomes/<biome>.json`:

```json
{
  "structures": [
    {
      "nativeStructures": [{ "structure": "minecraft:swamp_hut" }],
      "placementId": "witch-hut",
      "spacing": 32,
      "separation": 8,
      "salt": 928341
    }
  ]
}
```

A hut starts where the center of the chunk lies in this biome. Part of it can reach over the border. If the dimension should keep its other vanilla structures, put only `minecraft:swamp_hut` into `disabledExact`.

### Replace a vanilla structure

`nativeSuppression: REPLACE_SOURCE` turns the original off, so that a structure exists only where your placement puts it. It works on a dimension only. On a region or biome it blocks the pack.

- With `nativeStructures`, it turns off the vanilla placement of the same keys.
- With `structures`, it turns off the structures that each Iris structure names in its [`standsInFor`](#lead-eyes-of-ender-and-maps-to-your-own-structures).

Where the placement finds no room, for example in a river, nothing stands in its place.

This places ancient cities on a grid of their own, deep down in a carved cavern:

```json
{
  "structures": [
    {
      "nativeStructures": [{ "structure": "minecraft:ancient_city" }],
      "placementId": "ancient-city-native",
      "nativeSuppression": "REPLACE_SOURCE",
      "anchor": "HEIGHT_BAND",
      "minHeight": -220,
      "maxHeight": -220,
      "spacing": 64,
      "separation": 5,
      "salt": 42069,
      "terrain": {
        "mode": "FORCE_CARVE",
        "horizontalPadding": 14,
        "ceilingPadding": 12,
        "shape": "ERODED",
        "erosionStrength": 1.0,
        "erosionFrequency": 0.05
      },
      "stilt": {
        "maxDepth": 768,
        "palette": {
          "palette": [
            { "block": "minecraft:deepslate_bricks", "weight": 6 },
            { "block": "minecraft:deepslate_tiles", "weight": 2 }
          ]
        }
      }
    }
  ]
}
```

### Jigsaw settings

Minecraft assembles villages, bastions, trial chambers and many datapack structures from pieces. Such a structure has the type `minecraft:jigsaw`, and `jigsaw` on the entry changes how it grows:

```json
{
  "structure": "minecraft:village_plains",
  "jigsaw": { "maxDepth": 4, "maxDistanceHorizontal": 80 }
}
```

| Field | Range | What it does |
|---|---|---|
| `startPool` | a template pool | The pool the first piece comes from |
| `startJigsawName` | a name or `NONE` | The connector the first piece starts at. `NONE` removes the condition |
| `maxDepth` | 0 to 20 | How many pieces may follow each other |
| `maxDistanceHorizontal` | 1 to 128 | How far it may reach to the sides, in blocks |
| `maxDistanceVertical` | 1 to 4064 | How far it may reach up and down, in blocks |
| `useExpansionHack` | `true`, `false` | Whether pieces make room for what grows out of them, as in vanilla villages |
| `projectStartToHeightmap` | `SOURCE`, `NONE`, `WORLD_SURFACE_WG`, `WORLD_SURFACE`, `OCEAN_FLOOR_WG`, `OCEAN_FLOOR`, `MOTION_BLOCKING`, `MOTION_BLOCKING_NO_LEAVES` | The ground the start stands on |
| `dimensionPaddingBottom`, `dimensionPaddingTop` | from 0 | Blocks to keep free above the bottom and below the top of the world |
| `liquidSettings` | `SOURCE`, `APPLY_WATERLOGGING`, `IGNORE_WATERLOGGING` | Whether its blocks fill with the water around them |

A field you leave out keeps the value of the structure, and so does `SOURCE`. The start piece and the horizontal distance together must stay within 128 blocks. For structures of another type, `jigsaw` blocks the pack.

## Lead eyes of ender and maps to your own structures

An eye of ender flies to a stronghold, and an explorer map shows a mansion or a monument. `standsInFor` makes them lead to a structure of your pack as well. It goes into `structures/<key>.json`, beside `layout`:

```json
{
  "standsInFor": ["minecraft:stronghold"]
}
```

| Search | Keys it looks for |
|---|---|
| Eye of ender | `minecraft:stronghold` |
| Buried treasure map | `minecraft:buried_treasure` |
| Explorer map | The structure on the map, such as `minecraft:mansion`, `minecraft:monument` or `minecraft:trial_chambers` |
| Dolphin | `minecraft:shipwreck`, `minecraft:shipwreck_beached`, `minecraft:ocean_ruin_cold`, `minecraft:ocean_ruin_warm` |
| `/locate structure` and `/iris goto structure` | The key in the command. `/locate structure #minecraft:village` looks for all villages |

A structure can stand in for several others, and several structures can stand in for the same one. Write complete keys: `minecraft:village` is a family and finds nothing, `minecraft:village_plains` is a structure.

The search leads to the nearest one, whether your pack or Minecraft builds it. In a dungeon it leads to the end room, in every other structure to the middle. Each new map leads to a structure that no earlier map of the world shows.

`standsInFor` doesn't turn the original off. Add its family to [`importedStructures.disabled`](#turn-structures-off), or place your structure with [`REPLACE_SOURCE`](#replace-a-vanilla-structure).

### What the game does there

Minecraft treats the ground of the structure like that of the original:

| In the original | At your structure |
|---|---|
| Pillagers keep coming to an outpost, witches to a swamp hut, blazes and wither skeletons to a fortress | The same mobs come, as often as at the original |
| Nothing spawns in an ancient city or in trial chambers | Nothing spawns there either |
| A black cat lives at a swamp hut | It does here too |
| Entering a stronghold, a fortress, a bastion or trial chambers completes an advancement | So does entering yours |

A structure on the surface counts from its lowest to its highest block, with the ground between its buildings. An underground one counts only where it has rooms and passages, so the caves around it keep their monsters.

Plugins that ask the server which structure is at a place get the same answer. The game reads all of this from the chunk, so chunks that already exist stay as they are.

Inhabitants that the original brings along when it generates, such as villagers, are not part of this. Give your structure its own with [markers](/iris/23c-markers).

## Add a structure datapack

Iris uses the datapacks that Minecraft loads.

1. Put the ZIP into the `datapacks` folder of the main world and restart. [Add Datapacks](/iris/48a-add-datapacks) has every step, also for singleplayer and studio worlds.
2. Run `/iris structure list <dimension>` and find the keys of the datapack in the file it writes.
3. Run `/iris structure verify <dimension>`, or `/iris structure verify <key>` on a mod loader. If no biome allows the structure, give an Iris biome a matching [`vanillaDerivative`](#biomes) or [place the structure yourself](#place-a-native-structure-yourself).
4. Go to new terrain and run `/iris goto structure <key>`.

A datapack reaches every world of the server, vanilla worlds and Iris worlds alike. To keep it out of an Iris dimension, add its namespace to `importedStructures.disabled` there. If a datapack replaces vanilla structures, such as `minecraft:village_plains`, that applies to all worlds too.

The most common setup keeps the buildings of the datapack and chooses the places in the pack:

```json
{
  "importedStructures": {
    "disabled": ["example:"]
  },
  "structures": [
    {
      "nativeStructures": [
        { "structure": "example:tavern_oak", "weight": 2 },
        { "structure": "example:tavern_birch" }
      ],
      "placementId": "taverns",
      "spacing": 24,
      "separation": 6,
      "salt": 776215551
    }
  ]
}
```

> A pack that names a structure of a datapack does not load without that datapack. Tell the people you share your pack with which datapack it needs. Before you delete a datapack, take its keys out of `nativeStructures`.
{.is-warning}

To remove a datapack, delete it from the folder and restart. Structures that already stand remain.

### Use your own .nbt files

Minecraft's structure blocks save builds as `.nbt` files. You can use them in two ways:

- Import the file as an object in [Iris Studio](/iris/studio/54-objects). Then place it with `objects[]`, or use it as a building in a [layout](/iris/21c-generated-structures).
- Put it into a datapack under `data/<namespace>/structure/`, with a template pool, a structure and a structure set. Minecraft then builds it with its entities and processors.

## Check the result

On Bukkit, `/iris structure verify <dimension> radius=48` checks every structure in a loaded world of that dimension. The radius is in chunks around you, or around the world spawn from the console. You get one line for each structure:

| Tag | Meaning |
|---|---|
| `[iris-planned]` | Your pack places it. The line has the coordinates of one |
| `[iris-not-found]` | Your pack places it, but none is within the radius. Use a larger radius or a smaller `spacing` |
| `[iris-search-limit]` | Iris stopped the search before it found one |
| `[native-eligible]` | Minecraft places it |
| `[unreachable]` | No biome of the dimension allows it. The line names the biomes it needs |
| `[disabled]` | `importedStructures` turns it off |
| `[error]` | The search failed. The line gives the reason |

On mod loaders, run `/iris structure verify` inside the Iris dimension. It prints how many structures are placed, disabled or unreachable. With a key behind it, it checks that structure alone.

`/iris goto structure <key>` brings you to one or says why there is none. `/iris goto unregistered` prints the structures that this world leaves out to the console, with the reason for each. The other commands are in [Structure commands](/iris/18-structures-overview#structure-commands).

Treasure maps lead to structures that exist in the Iris world, or to those that [stand in for them](#lead-eyes-of-ender-and-maps-to-your-own-structures). If a search finds none, the chest holds an empty map instead, along with its other loot.
