---
title: "Mod Worldgen"
description: "Use mod biomes, features, structures, dimension types, and dimensions with Iris on Fabric, Forge, and NeoForge"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-10-15T01:53:36.000Z
---
On Fabric, Forge, and NeoForge, the ores, trees, plants and structures of mods generate on Iris terrain, packs can present mod biomes, and Iris can generate a mod's own dimension. The worldgen catalog lists what the loaded mods register, and `/iris replace` hands an existing mod dimension to an Iris pack. The catalog, borrowed dimension types, and mod-dimension replacement are not available on Bukkit-family servers.

## Pick a task

| Goal | Go to |
|---|---|
| Find the biome, feature, structure, and dimension keys a mod registers | [Read the worldgen catalog](#read-the-worldgen-catalog) |
| Present a mod biome from a pack biome you write | [Adopt a mod biome](#adopt-a-mod-biome) |
| Bring the biomes, ores and plants of mods into a pack | [Bring mod content into a pack](#bring-mod-content-into-a-pack) |
| Keep a mod dimension's sky, fog, and lighting | [Borrow a dimension type](#borrow-a-dimension-type) |
| Generate an existing mod dimension with an Iris pack | [Replace a mod dimension](#replace-a-mod-dimension) |
| Give a region the complete land of a datapack or mod dimension | [48b - Datapack Land](/iris/48b-datapack-land) |

## How mod worldgen reaches Iris terrain

Iris always picks biomes from the pack. Mod content enters through these controls:

| Mod content | Control |
|---|---|
| Biomes | A pack biome whose `derivative` names the mod biome |
| Placed features: ores, trees, plants | Generate by default in biomes that present as a biome which lists them. Turn them off with `importedFeatures`. See [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough#features-of-mods-and-datapacks) |
| Structures | Generate by default in biomes that present as an eligible biome. Deny them with `importedStructures`. See [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Dimension types | Dimension `borrowedDimensionType` |
| Dimensions | `/iris replace` or `modded.json` `dimensionReplacements` |
| Carvers and surface rules | Used only in [datapack land](/iris/48b-datapack-land). Everywhere else the pack supplies caves and surfaces |

## Read the worldgen catalog

Iris captures the catalog each time the server starts. It records every registered biome, placed feature, structure, dimension type, and level stem, including vanilla entries, and writes them to `config/irisworldgen/catalog/worldgen-catalog.json`. Use it to find the exact keys for `derivative`, `importedFeatures`, `importedStructures`, `borrowedDimensionType`, and `/iris replace` targets.

| Command | Shows |
|---|---|
| `/iris catalog` | Totals, then one line per namespace with worldgen content: version, biomes, placed features with their three most common feature types, structures, dimension types, and level stems. Loaded mods without worldgen content are counted on one line |
| `/iris catalog <namespace>` | Up to 24 keys per category for one namespace. Placed features are grouped by feature type |
| `/iris catalog refresh` | Captures the catalog again and reports the duration and file path |

These commands require gamemaster level. If Iris reports that no catalog has been captured, run `/iris catalog refresh`.

The file holds the full detail for every entry:

| Section | Fields |
|---|---|
| `namespaces` | `namespace`, `displayName`, `version` |
| `biomes` | `key`, `temperature`, `downfall`, `hasPrecipitation`, `tags`, `featureSteps` (placed feature keys per decoration step), `spawns`, `definition` |
| `placedFeatures` | `key`, `configuredFeature`, `featureType`, `config`, `placement` |
| `structures` | `key`, `type`, `step`, `terrainAdaptation`, `biomeTag`, `biomes`, `structureSets` |
| `dimensionTypes` | `key`, `minY`, `height`, `logicalHeight`, `definition` |
| `levelStems` | `key`, `dimensionType`, `generatorType`, `biomeSourceType`, `generator` |
| `blockTags` | block tag key to member block keys, for every block tag a placed feature references |

A level stem is a dimension. Its `dimensionType` names the type that dimension uses, and that type's `minY` and `height` give the range a borrowing pack must fit.

## Adopt a mod biome

Set a pack biome's `derivative` to the mod biome key. The biome then presents as the mod biome: grass and water tint, sounds, mob spawns, and biome tags. The structures and placed features of that biome generate there too. If the biome also has a `vanillaDerivative`, the mob spawns, tags, structures and features come from that one.

```json
{
  "name": "Amber Forest",
  "derivative": "examplemod:amber_forest"
}
```

Add the biome to a region's `landBiomes`, `seaBiomes`, `shoreBiomes`, or `caveBiomes` like any other biome. Terrain, layers, and Iris decoration still come from the biome file. See [13 - Biomes](/iris/13-biomes).

To grow the mod's trees and plants only in its own biomes, deny its features in the biomes of Minecraft:

```json
{
  "importedFeatures": {
    "biomeRules": [
      { "biomes": ["minecraft:"], "disabled": ["examplemod:"] }
    ]
  }
}
```

The rule leaves `examplemod` features running only in biomes outside the `minecraft` namespace. Field reference: [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).

## Bring mod content into a pack

A mod's biomes become part of a pack when a pack file names them. [Iris Studio](/iris/studio/57-blocks-mods) does this for you: it reads the mods and datapacks of a [paired server](/iris/studio/70-connect-server), or the files you give it, and writes ordinary pack files such as biomes, deposits and decorators.

A pack made this way still loads on a server without the mod:

- A biome with a `derivative` of the missing mod is left out, and its region uses the biomes beside it.
- A block of the missing mod leaves the palette it is in, and the other blocks of the palette stay.
- Loot, mobs and structures of the missing mod are left out one by one.

`/iris pack compat` lists everything that a server leaves out. See [Version content compatibility](/iris/25-pack-management#version-content-compatibility).

A world remembers which blocks, biomes, entities and particles it was made without. When you add the mod later, new chunks of that world continue the land that is there. The new biomes and blocks join with the next [world update](/iris/06-worlds-lifecycle). Items, loot and structures join at once.

A world that was made with a mod does not load after you remove the mod. Iris names what is missing. Put the mod back to open the world again.

## Borrow a dimension type

Set the dimension's `borrowedDimensionType` to a registered dimension type, such as a mod's, to use its sky, fog, lighting, and other dimension-type settings instead of a type Iris generates. `dimensionHeight.min` must equal the type's `minY`, and `dimensionHeight.max` must not exceed `minY + height`. Read both values from the catalog's `dimensionTypes`. Rules and examples: [11 - Dimensions](/iris/11-dimensions#borrow-an-existing-dimension-type).

## Replace a mod dimension

On a dedicated Fabric, Forge, or NeoForge server, `/iris replace` makes an existing dimension, such as one a mod adds, generate from an Iris pack after the next restart. It is the same command that replaces the vanilla dimensions and Iris worlds; mod dimensions are an extra target on mod loaders. Use `/iris world enable` instead to add a new Iris dimension.

```none
/iris replace <dimension> [type=<pack|pack:dimensionKey>] [seed=<seed>]
/iris replace <dimension> off
```

`<dimension>` is the full `namespace:path` of a loaded dimension that the server creates from a level stem. A mod that registers its dimension in the datapack `dimension` registry provides a level stem, and the catalog lists it under `levelStems`. Some mods instead create a level in code while the server starts, such as a storage dimension that no level stem defines; `/iris replace` refuses those dimensions. `type` defaults to `generator.defaultWorldType`. Omit `seed` to keep the dimension's current seed, which is the world seed unless an earlier replacement set another. The command checks that the pack is installed and loads, records the replacement, and reports that a restart is required. `off` is available only on mod loaders: it cancels a staged replacement, or returns a replaced dimension to its own generator on the next restart. Both forms require gamemaster level. All `/iris replace` forms, aliases, and seed rules are in [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle#replace-on-fabric-forge-and-neoforge).

The command stores the replacement in `config/irisworldgen/modded.json`. You can also edit the file and restart:

```json
{
  "dimensionReplacements": {
    "examplemod:skylands": { "type": "skylands" },
    "examplemod:caverns": { "type": "underground:caverns", "seed": 42 }
  }
}
```

Each key is the dimension's full `namespace:path`. `type` is `pack` or `pack:dimensionKey`; pack names and dimension keys are case-sensitive. `seed` is optional and defaults to the world seed. The dimension uses the pack's `borrowedDimensionType` when it sets one, otherwise the dimension type Iris generates for the pack. Borrow the dimension's own type to keep its sky, fog, and lighting.

> When a replacement is staged, added, changed, or removed, the next start moves that dimension's `region`, `entities`, and `poi` folders, its Iris Mantle data, its Iris generation history, and its saved dragon fight to `config/irisworldgen/replacement-recovery-<id>/`. The dimension then regenerates. Player data stays in the save. Back up the complete save first, and keep the recovery folder until you have checked the result.
{.is-warning}

If a hand-edited entry names the pack, dimension, and seed that the dimension's Iris generation history already uses, Iris keeps the data. A replacement counts as applied only once the loaded dimension generates from Iris with the configured pack and seed. A replacement configured before the world exists applies to the new world; for a mod dimension, Iris needs one earlier start to record which dimensions are level stems. Iris records applied and staged replacements in `<world>/data/irisworldgen/dimension-replacements.json`; include it in world backups.

Keep every replacement entry valid and its pack installed:

- An entry for a dimension that is not created from a level stem is skipped with a logged error. Iris writes no dimension override for it and never moves its data. Remove the entry.

- If a `dimensionReplacements` entry cannot be read while the world records applied replacements, the server refuses to start. Iris never treats an unreadable entry as removed, and Iris commands do not rewrite `modded.json` until the entry is fixed.
- If an applied replacement is changed to a pack or dimension that is not installed, the server refuses to start before moving any data. Install the pack or restore the previous entry.
- If the pack of a dimension with an applied replacement or Iris generation history is missing or fails validation, and the dimension has no saved Iris pack, the server refuses to start. Restore the pack, or remove the entry from `dimensionReplacements`.
- A new replacement whose pack is missing or fails validation is skipped with a logged error. The dimension keeps its own generator until the pack is installed.
- If a dimension does not generate from its configured pack and seed after startup, the replacement stays unapplied and Iris logs a warning. If Iris cannot record applied replacements, it stops the server.

### Mod dimension example

A mod with the namespace `examplemod` adds the dimension `examplemod:skylands`. The catalog shows that its dimension type `examplemod:skylands` has `minY` 0 and `height` 256.

1. In an installed pack named `skylands`, set `dimensions/skylands.json` to borrow that type and fit its range:

```json
{
  "borrowedDimensionType": "examplemod:skylands",
  "dimensionHeight": { "min": 0, "max": 256 }
}
```

2. Restart so the pack loads, then validate it:

```none
/iris pack validate skylands
```

3. Back up the save, then stage the replacement:

```none
/iris replace examplemod:skylands type=skylands
```

4. Restart. The previous Skylands terrain moves to the recovery folder, and the dimension regenerates from the `skylands` pack under the mod's sky and fog.

To return the dimension to the mod's generator, run `/iris replace examplemod:skylands off` and restart. The Iris terrain then moves to a recovery folder in the same way.

## Related

- [01 - Installation & Platforms](/iris/01-installation-platforms)
- [03 - Configuration](/iris/03-configuration)
- [04 - Commands & Permissions](/iris/04-commands-permissions)
- [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle)
- [11 - Dimensions](/iris/11-dimensions)
- [12 - Regions](/iris/12-regions)
- [13 - Biomes](/iris/13-biomes)
- [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits)
- [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks)
- [30 - Platform Differences](/iris/30-platform-differences)
- [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough)
