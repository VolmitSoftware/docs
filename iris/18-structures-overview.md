---
title: "Structures Overview"
description: "Iris documentation: Structures Overview"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Iris can place three kinds of builds: objects for single builds, Iris structures for sites with many parts, and native structures from Minecraft, a datapack or a mod.

## Which one to use

- **One build, repeated.** A rock, a tree, a ruined tower, a bandit camp. That is an **object**.
- **A site with many parts.** A town with roads and fields, a walled fort, a graveyard, a stone circle, a crypt under the ground, a monastery joined from your own rooms. You name the buildings and Iris arranges them on the land. That is an **Iris structure**.
- **Something Minecraft already knows how to build.** A vanilla village, a town from a structure datapack, an ocean monument with its guardians and loot. That is a **native structure**. You decide where it stands and how it meets the ground.

## Objects

An object is one `.iob` file, or one [procedural object](/iris/17-procedural-objects) that Iris builds objects from. An entry in the `objects[]` list of a biome or region places it. Iris rolls a chance per chunk, then tries that many places at random. Objects have the most tools for fitting terrain: stilts, terrain that rises to meet the build, painted ground, cave floors and ceilings, snow, block replacement, loot and entity markers.

Use an object when the build stays the same and you mostly care about where it stands and how it sits.

This entry scatters boulders through a biome, one block deep in the ground:

```json
{
  "objects": [
    {
      "place": ["clutter/boulder1", "clutter/boulder2"],
      "chance": 0.08,
      "density": 2,
      "mode": "CENTER_HEIGHT",
      "translate": { "y": -1 }
    }
  ]
}
```

[19 - Objects](/iris/19-objects) shows how to build and save an `.iob`. [20 - Object Placement](/iris/20-object-placement) has every placement field.

Objects belong to biomes and regions. A dimension has no `objects[]`.

## Iris structures

An Iris structure is a file in `structures/` with a `layout`. The layout describes a town, a walled compound, a site of arranged objects, a dungeon or an assembly. Iris finds level ground, lays roads and walls, and places your buildings on plots. For a dungeon it digs rooms and corridors into the rock. An assembly joins saved halls, stairs and rooms at their [doors](/iris/21c-generated-structures#object-doors), above or under the ground. The buildings are saved objects or [procedural objects](/iris/17c-procedural-buildings). The built-in Overworld and Underworld use layouts for all their towns, castles and dungeons, listed in [46 - Built-In Pack Structures](/iris/46-overworld-structures).

```json
{
  "maxSizeChunks": 2,
  "layout": {
    "site": {
      "pattern": "RING",
      "count": 12,
      "objects": [{"place": ["procedural/sites/standing-stone"]}]
    }
  }
}
```

| Field of `structures/<key>.json` | Default | What it does |
|---|---|---|
| `layout` | required | The rules the structure is built from. It holds one of `town`, `compound`, `site`, `dungeon` or `assembly` |
| `maxSizeChunks` | `8` | How far the structure may reach from its start, in chunks, from 1 to 32 |
| `family` | the name of its folder | What the structure looks like at a glance. Iris keeps structures of one family [apart](#structures-that-look-alike) |
| `loot` | none | Loot tables for the containers in the structure |
| `edit` | none | Block replacements for every object of the structure, with the same fields as [`edit` on an object placement](/iris/20-object-placement) |
| `standsInFor` | none | Vanilla or datapack structures, by key. Eyes of ender, explorer maps and `/locate structure` that look for one of them [lead here](/iris/22-native-structures-datapacks#lead-eyes-of-ender-and-maps-to-your-own-structures), and the game [spawns the mobs of the original](/iris/22-native-structures-datapacks#what-the-game-does-there) there |

The [guides for procedural content](/iris/procedural) build a village, a castle and a dungeon step by step. [21c - Generated Structures](/iris/21c-generated-structures) has complete examples and every layout setting. Iris Studio has a [form for them](/iris/studio/63b-generated-structures).

## Native structures

Native means anything in the structure registry of the running server: vanilla, a datapack or a mod. Minecraft builds it with its own blocks, entities, spawners and loot tables. Iris decides whether it generates, where, and how it meets the terrain.

- Leave it alone and fix how it sits, with `importedStructures.adjustments`.
- Turn a structure or a whole family off, with `importedStructures.disabled` or `importedStructures.disabledExact`.
- Make it rarer or more common, with `importedStructures.frequencyOverrides`.
- Choose its positions yourself. List it under `nativeStructures` in a placement.

This dimension turns vanilla villages off and places plains villages on a grid of its own:

```json
{
  "importedStructures": {
    "disabled": ["minecraft:village"]
  },
  "structures": [
    {
      "nativeStructures": [{ "structure": "minecraft:village_plains" }],
      "nativeSuppression": "REPLACE_SOURCE",
      "distribution": "RANDOM_SPREAD",
      "spacing": 40,
      "separation": 12
    }
  ]
}
```

[22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) covers all of this, and how to add structures from a datapack.

## Quick reference

| Goal | Use | Guide |
|---|---|---|
| Scatter trees, rocks, ruins or clutter across a biome | Object and `objects[]` | [20 - Object Placement](/iris/20-object-placement) |
| Put pack loot in the chests of an object | Placement `loot` or `vanillaLoot` | [20 - Object Placement](/iris/20-object-placement) |
| Spawn mobs from a placed build | Placement `markers[]` and a `markers/` file | [20 - Object Placement](/iris/20-object-placement) |
| Trees, rocks and houses that differ without building each one | Procedural object in `procedural/` | [17 - Procedural Objects](/iris/17-procedural-objects) |
| Town, fort, castle, graveyard, stone circle, crypt or mine | Structure with a `layout` | [21c - Generated Structures](/iris/21c-generated-structures) |
| Halls and rooms built by hand, joined differently at every site | Doors in `doors/` and an `assembly` layout | [21c - Generated Structures](/iris/21c-generated-structures#assemblies) |
| A vanilla structure sits badly in Iris terrain | `importedStructures.adjustments` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#adjust-a-structure) |
| Remove vanilla villages or another whole family | `importedStructures.disabled` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#turn-structures-off) |
| Remove one structure and keep its variants | `importedStructures.disabledExact` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#turn-structures-off) |
| Allow one vanilla structure in one biome only | Disable `minecraft:`, then a `nativeStructures` placement on the biome | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#allow-one-structure-in-one-biome) |
| Add structures from a datapack | The `datapacks` folder of the main world | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#add-a-structure-datapack) |
| Choose the positions of a vanilla or datapack structure | `nativeStructures` placement with `nativeSuppression: REPLACE_SOURCE` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#place-a-native-structure-yourself) |
| Use a build saved as `.nbt` or `.schem` | Import it in Iris Studio as an object | [19 - Objects](/iris/19-objects) |
| Import vanilla ores, geodes or snow without vanilla trees | `importedFeatures.enabled` with `steps` or `disabledSteps` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Stop vanilla mobs or merge custom spawn tables | `vanillaDerivative` and `customDerivitives.spawns` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Keep vanilla chest loot, replace it, or fill only empty chests | Native tables, `FALLBACK` or `vanillaLoot` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Make grown saplings become pack trees | `treeSettings.enabled` and object `trees[]` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |

A pack can use all three kinds side by side.

## How the parts connect

```none
build in world ──wand──> object (.iob) ──┬── objects[] on a biome or region ──> scattered by chance
recipe (procedural/) ────────────────────┘
                                         └── layout ──> structures/<key>.json ─────┐
                                                                                   │
registered structure (vanilla, datapack, mod)                                      │
        │                                                                          │
        ├── generates by itself, shaped by importedStructures                      │
        └── listed in nativeStructures of a placement ─────────┐                   │
                                                               ▼                   ▼
                                              structures[] on a dimension, region or biome
```

## Natural placement

The `structures[]` list on a dimension, a region or a biome says where structures start. A cave biome starts those with `"anchor": "HEIGHT_BAND"`. Iris and native structures use the same list and mostly the same fields.

```json
{
  "structures": [
    {
      "structures": ["towns/harbour"],
      "placementId": "harbour-towns",
      "distribution": "RANDOM_SPREAD",
      "spacing": 32,
      "separation": 8,
      "salt": 90417,
      "anchor": "SURFACE",
      "minHeight": 60,
      "maxHeight": 180
    }
  ]
}
```

| Field | Default | What it does |
|---|---|---|
| `structures` | none | Iris structures to choose from. Each start takes a random one that has no look-alike near it, see [below](#structures-that-look-alike) |
| `nativeStructures` | none | Registered structures to choose from, see [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#place-a-native-structure-yourself). A placement has either `structures` or `nativeStructures` |
| `placementId` | none | A name for the placement, see [below](#one-grid-for-several-biomes) |
| `distribution` | `RANDOM_SPREAD` | How starts are spread, see the next table |
| `anchor` | `SURFACE` | `SURFACE` starts on the ground. `HEIGHT_BAND` starts at a random height between `minHeight` and `maxHeight`, under the ground for dungeons and buried assemblies. An assembly with `levelLand: false` can also stand [in the air or over water](/iris/21c-generated-structures#pieces-at-a-height-of-their-own) |
| `minHeight`, `maxHeight` | `-2032`, `2032` | World Y. With `SURFACE`, the ground must lie between them. With `HEIGHT_BAND`, the structure starts between them |
| `terrain` | `SOURCE` | How the ground is prepared, see [below](#terrain-around-a-structure) |
| `stilt` | none | Columns of blocks under the structure, see [below](#stilts) |
| `underwater` | `false` | `false` skips a start that lies under water. `true` allows it |
| `allowWater` | `false` | `true` lets the structure cover and fill river, stream, pond and lake water, see [below](#rivers-and-lakes) |
| `nativeSuppression` | `NONE` | `REPLACE_SOURCE` stops the vanilla or datapack original. Only on a dimension, see [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#replace-a-vanilla-structure) |

Iris looks up the biome and region at the center of the start chunk.

> `underwater` means something else on an object placement. There, `true` places the object only on the sea floor.
{.is-info}

### Distributions

| `distribution` | Fields and defaults | Result |
|---|---|---|
| `RANDOM_SPREAD` | `spacing` 32, `separation` 8, `salt` 165745296 | One start per grid cell of `spacing` chunks. Where the land has no place for an Iris structure, Iris [tries other spots](#when-the-land-has-no-place) of the cell. Starts keep at least `separation` chunks between them. `separation` must be smaller than `spacing`, and `spacing` goes up to 4096 |
| `DENSITY` | `density` 0.02 | A chance from 0 to 1 for every chunk |
| `CONCENTRIC_RINGS` | `ringCount` 128, `ringDistance` 32, `ringSpread` 3 | Rings around the world center, like vanilla strongholds: `ringCount` starts in all, `ringSpread` on each ring, `ringDistance` chunks from ring to ring |

Give placements with the same `spacing` a different `salt`. Otherwise their structures land in the same chunks.

### When the land has no place

A slope, a river, a lake or a larger structure can be in the way. Iris then tries up to 17 other spots of the same cell, level ones first. None is farther away than 10 chunks or a quarter of the `spacing`, whichever is more. The first spot that suits is taken, and a cell never gets a second structure. The last eight spots try two other structures of the list, one of the same family first if there is one.

A cell stays empty when no spot suits, or when its first spot lies in the sea or in land without a placement on this grid. At a border the structure may stand on the other side if the list there has it too. So `spacing` tells you quite exactly how many structures a player will meet. Native structures, `DENSITY` and `CONCENTRIC_RINGS` have a single spot.

### One grid for several biomes

Without a `placementId`, Iris derives the identity of a placement from its settings. Two placements with the same settings and structures then collide, and the pack does not load. Give each its own `placementId`.

Placements of Iris structures in different biomes and regions may share one `placementId`. They then share one grid, so their starts keep their distance across borders. A biome's placement replaces the one of its region, and the region's replaces the one of the dimension. In a cave, the placement of the cave biome comes before that of the biome on the surface. Shared placements need the same distribution, `spacing`, `separation`, `density`, ring settings and `salt`. One file cannot use an id twice.

### Structures that look alike

Iris spreads structures that look alike, so that you don't walk from one ruin to the next. Every structure belongs to a family: the folder its file lies in. `structures/hamlet/fishing-hamlet.json` and `structures/hamlet/hill-hamlet.json` are both a `hamlet`.

A start looks around it, two cells of its own grid in every direction. With a `spacing` of 12 that is 24 chunks. It takes a random structure of its list whose family has no start there, on whatever grid and in whatever region or biome. When every family of the list is near already, it takes the one that is farthest away. A start is never left out because of this.

There is nothing to switch on. What helps is the list:

- Give it structures of several families. With a single one, the start has nothing to choose from. Eight to twelve are enough for a small `spacing`, where many starts lie close together.
- Set `family` on a structure that looks like those of another folder. A palisade with a few houses inside can have `"family": "fort"`.
- Placements with a wider `spacing` choose first, so rare structures get the place they want and common ones go around them.

Native structures have no family. For a distance in blocks between large structures, set `apart` in their [layout](/iris/21c-generated-structures#settings-for-every-layout).

### Terrain around a structure

A layout prepares its own ground. The `mode` in `terrain` adds one of these to an Iris structure:

| `mode` | What it does |
|---|---|
| `SOURCE`, `PRESERVE` | Nothing |
| `BORE` | Clears the space of the structure and a margin around it |
| `FORCE_CARVE` | Carves a cavern around the structure. `shape` is `BOX`, `ROUNDED` or `ERODED` |

`horizontalPadding`, `ceilingPadding` and `floorPadding` set the margin in blocks. Native structures have more modes, listed with all fields in [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks#terrain-modes).

### Stilts

`stilt` puts columns of blocks under the lowest blocks of a structure. They go down through air and water until they reach the ground.

| Field | Default | What it does |
|---|---|---|
| `maxDepth` | `64` | The longest column in blocks, up to 4064 |
| `palette` | cobblestone | A [material palette](/iris/16-surfaces-decorators-deposits#material-palette) for the columns |
| `spacing` | `1` | One column every so many blocks, up to 64. `1` fills the whole footprint |
| `supportNonOccluding` | `false` | `true` also starts columns under slabs, fences and other partial blocks. Iris structures only |

### Rivers and lakes

With `allowWater: false`, the parts of a layout keep out of rivers, streams, ponds and lakes. A native structure on the surface is skipped when more than a tenth of its area is such water. The sea, river mouths, shores and banks do not count.

Set `allowWater: true` for something that belongs on the water, such as a bridge or a water mill. If it may also start in the water, set `underwater: true` as well.

## Structure commands

| Command | What it does |
|---|---|
| `/iris goto structure <key>` | Teleports you to the nearest one. If there is none, it says why, for example which biome the structure needs |
| `/iris structure place <dimension> <key>` | Builds an Iris structure where you stand. On mod loaders, leave out the dimension |
| `/iris structure info <dimension> <key>` | Plans an Iris structure and reports its parts and size, or why it does not fit. On mod loaders, leave out the dimension |
| `/iris structure list <dimension>` | Writes every structure of the server and the pack to `.iris/structure-index.json` in the pack folder and prints the path. On mod loaders, leave out the dimension |
| `/iris structure verify <dimension> [radius=48]` | Searches for each structure within so many chunks, up to 1000, and prints what it finds to the console. On mod loaders, `/iris structure verify` counts the structures of the dimension by status, and `/iris structure verify <key>` checks one |

On mod loaders, run these inside the Iris dimension.

## Rules for every kind

**Keys are paths.** The key of a file is its path under its own folder, without the extension. `objects/trees/oak/big1.iob` is the object `trees/oak/big1`. A file in `doors/` has the key of the object whose doorways it lists.

**Only new chunks change.** Changed placements and controls apply to chunks generated after the edit.

**Production worlds use their own copy of the pack.** Edits in `packs/<pack>` reach them through a [world update](/iris/25-pack-management#stage-a-production-world-update). [Studio worlds](/iris/25-pack-management#studio-worlds) use your edits right away.

**Native structures come before objects.** If any block of an object would land inside a native structure, Iris drops the whole object, even with `forcePlace: true`. An Iris structure on the surface works the other way round: it removes the trees and objects that stand in its way.

**Validate before release.** `/iris pack validate` checks layouts, object doors, placements, native structure keys, object surface support, loot, spawners and block properties.
