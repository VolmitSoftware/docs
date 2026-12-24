---
title: "Structures Overview"
description: "Iris documentation: Structures Overview"
published: true
date: 2026-12-24T16:42:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Use objects for single builds, generated layouts or jigsaws for Iris structures with many parts, and native structures for Minecraft or datapack structures.

## The short version

- **One build, repeated.** A rock, a tree, a ruined tower, a bandit camp. Always the same geometry, scattered around. That is an **object**.
- **A site that Iris plans for you.** A town with roads and fields, a walled fort, a graveyard or a stone circle. You name the buildings and Iris arranges them on the land. That is a **generated structure**.
- **Pieces that connect at fixed doorways.** A stronghold with rooms and corridors, a tower of stacked floors, a village of hand-built street pieces. That is an **Iris jigsaw structure**.
- **Something Minecraft already knows how to build.** A vanilla village, a town from a compatible structure datapack, or an ocean monument with its real guardians and loot. That is a **native structure**. Your job is to control it, not rebuild it.

Do not convert between systems as a first move. Objects are not "small jigsaws". A native structure re-imported as objects loses its processors, entities, and spawners.

## 1. Objects

An object is one `.iob` file, or one [recipe](/iris/17-procedural-objects) that Iris builds objects from, and one entry in a biome or region `objects[]` array. The engine rolls a chance per chunk, then attempts that many stamps at random columns. Objects have by far the richest terrain-fitting tools: stilts, terrain vacuuming, surface painting, cave floor and ceiling anchors, snow, block find-and-replace, loot, and entity markers.

Reach for an object when the geometry is fixed and you mostly care about *where* and *how it sits*.

Example: scatter one boulder through a biome, seated one block into the ground:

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

Building and saving the `.iob` is [19 - Objects](/iris/19-objects). Every placement field is [20 - Object Placement](/iris/20-object-placement).

Objects attach to biomes and regions only. A dimension has no `objects[]`.

## 2. Iris structures

An Iris structure is a file in `structures/`. It sets either `layout` or `startPool`.

### Generated structures

A `layout` describes a town, a walled compound, a site of arranged objects or a dungeon. Iris finds level ground, lays roads and walls, and places your buildings on plots. For a dungeon it digs rooms and corridors into the rock. The buildings are saved objects or [recipes](/iris/17c-procedural-buildings), so nothing has to be built in the world first. The built-in Overworld and Underworld use them for all their towns, castles and dungeons, listed in [46 - Built-In Pack Structures](/iris/46-overworld-structures).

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

[21c - Generated Structures](/iris/21c-generated-structures) has complete examples and every setting.

### Jigsaw structures

A `startPool` makes the structure a jigsaw. A jigsaw structure is a set of pieces. Each piece is itself an object. The assembler snaps them together through matching connectors until it runs out of depth, space, or candidate pieces. Villages, forts, and strongholds are the shape of the problem. You author the pieces and the graph in Jigsaw Studio. Saved jigsaw structures generate on every supported platform.

Two layout modes:

- `PLANAR_JIGSAW` constrains pieces to a grid. That is what you want for roads, halls, and courtyards. Iris classifies every piece by which of its north/east/south/west sides carry connectors. That gives six rotation-independent archetypes: blank, end, straight, corner, tee, and cross. Each archetype gets its own workcell with its own width, height, depth, and enabled flag. They do not have to match each other. They do not have to be square.
- `SPATIAL_JIGSAW` is freeform in all three axes, for towers, shafts, stacked rooms, and stronghold-style sprawl. It uses one shared workcell.

Separately from the mode, a structure declares a compatibility contract. `IRIS_EXTENDED` (the default) gets the full Iris feature set. `VANILLA_PORTABLE` restricts the project so `/iris jigsaw export` can emit it as a real Minecraft 26.2 datapack. The exporter is strict. It rejects the project outright rather than quietly dropping anything it cannot represent.

Example: create a planar project and place the finished structure from a region:

```none
/iris jigsaw create dimension=<pack> key=forts/border mode=planar width=15 height=15 depth=15
```

```json
{
  "structures": [
    {
      "structures": ["forts/border"],
      "distribution": "RANDOM_SPREAD",
      "spacing": 48,
      "separation": 16
    }
  ]
}
```

The whole workflow is [21 - Jigsaw Structures](/iris/21-jigsaw-structures).

`/iris jigsaw` is Bukkit-only and player-only. Fabric, Forge, and NeoForge generate saved jigsaw structures perfectly well. They just have no authoring commands. Author on a Bukkit server and deploy the pack.

## 3. Native structures

Native means anything in Minecraft live structure registry: vanilla, a datapack, or a mod. Minecraft builds it, so you get full fidelity: processors, entities, spawners, and real loot tables. Iris job is to decide whether it generates, where, and how it meets Iris terrain.

Keep a structure native when only its terrain fit or placement needs changing. Convert it to an Iris graph only when its block geometry or graph topology must be edited; conversion creates a separate, potentially lossy copy rather than modifying the registered source.

Four things you can do:

- Leave it generating natively and fix how it sits, with `importedStructures.adjustments` (y shift, stilts, encasing, Y bands).
- Turn a structure or a whole family off, with `importedStructures.disabled` (prefix and family matching) or `importedStructures.disabledExact` (one key, leaving its variants alone).
- Ingest a datapack into one dimension with `datapackImports`, so its structures generate in that Iris world.
- Take positioning away from Minecraft entirely. List registered keys in a placement `nativeStructures` and let Iris choose the start points on its own grid. Add `nativeSuppression: "REPLACE_SOURCE"` on a dimension-level placement to stop the original from also generating on its own.

Example: stop vanilla villages generating on their own, then place the plains variant yourself on an Iris grid, in the dimension file:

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

Ingest, adjustment, disabling, and conversion back into editable Iris resources are all in [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks).

## Quick reference

| Goal | Use | Guide |
|---|---|---|
| Scatter a fixed build across a biome — trees, rocks, ruins, clutter | Object + `objects[]` | [20 - Object Placement](/iris/20-object-placement) |
| Put pack loot in an object chests | Placement `loot` / `vanillaLoot` | [20 - Object Placement](/iris/20-object-placement) |
| Spawn mobs from a placed build | Placement `markers[]` plus a `markers/` resource | [20 - Object Placement](/iris/20-object-placement) |
| Trees, rocks and houses that differ without building each one | Recipe in `procedural/` | [17 - Procedural Objects](/iris/17-procedural-objects) |
| Town, fort, castle, graveyard, stone circle, crypt or mine | Structure with a `layout` | [21c - Generated Structures](/iris/21c-generated-structures) |
| Multi-room build that should differ every time | Iris jigsaw structure | [21 - Jigsaw Structures](/iris/21-jigsaw-structures) |
| Village-style roads, halls, corners, tees, and caps | `PLANAR_JIGSAW` through `/iris jigsaw` | [21 - Jigsaw Structures](/iris/21-jigsaw-structures) |
| Towers, shafts, stacked rooms, stronghold sprawl | `SPATIAL_JIGSAW` through `/iris jigsaw` | [21 - Jigsaw Structures](/iris/21-jigsaw-structures) |
| One authored graph that must also work as a vanilla 26.2 datapack | `compatibility: VANILLA_PORTABLE`, then `/iris jigsaw export` | [21 - Jigsaw Structures](/iris/21-jigsaw-structures) |
| A vanilla structure sits badly in Iris terrain | `importedStructures.adjustments` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Remove vanilla villages or another whole family | `importedStructures.disabled` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Remove one key without touching its variants | `importedStructures.disabledExact` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Disable every vanilla structure, then allow one in a chosen biome | Deny `minecraft:`, then add a biome-level `nativeStructures` placement | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Import vanilla ores, geodes, or snow without vanilla trees | `importedFeatures.enabled` plus `steps` / `disabledSteps` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Stop vanilla mobs or merge custom spawn tables | `vanillaDerivative` plus `customDerivitives.spawns` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Keep vanilla chest loot, replace it, or fill only empty chests | Native tables vs `FALLBACK` vs `vanillaLoot` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Make grown saplings become pack trees | `treeSettings.enabled` plus object `trees[]` | [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |
| Make a datapack structures generate natively | `datapackImports` plus ingest | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Keep a datapack buildings but choose the locations | Disable the namespace, then a `nativeStructures` placement | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Replace a vanilla structure with Iris-positioned starts | Dimension placement with `nativeSuppression: REPLACE_SOURCE` | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Edit one registered vanilla or datapack jigsaw's geometry or graph | `/iris jigsaw convert`, then edit the separate Iris copy | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Bulk-import registered structures and templates | `/iris structure import`, then inspect the copies | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| Edit an existing Iris graph you do not own | `/iris jigsaw adopt inspect`, then apply the reviewed plan | [21 - Jigsaw Structures](/iris/21-jigsaw-structures) |
| Builds stored as vanilla `.nbt` | Include them in a datapack, or import them as objects | [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |

Packs can use all three systems. Objects handle decoration. Generated layouts and jigsaws handle sites with many parts. Native placements with suppression reposition the vanilla keys they need.

## How the pieces connect

```
build in world ──wand──> object (.iob) ──┬── objects[] on a biome/region ──> scattered by chance
recipe (procedural/) ────────────────────┤
                                         ├── layout ─────────────────> structure ──┐
                                         └── jigsaw piece ──> pool ──> structure ──┤
                                                                                   │
registered structure (vanilla / datapack / mod)                                    │
        │                                                                          │
        ├── generates natively, shaped by importedStructures                       │
        └── listed in a placement's nativeStructures ──────────┐                   │
                                                               ▼                   ▼
                                              structures[] on a dimension / region / biome
```

An Iris structure and a native structure both arrive through the same `structures[]` array. The difference is whether the entry names Iris assembly resources (`structures`) or registry keys (`nativeStructures`).

## Rules that apply to all three

**Keys are relative paths.** Every pack resource is keyed by its path under its own folder, without the extension. `objects/trees/oak/big1.iob` is the object `trees/oak/big1`. `jigsaw-pools/fort/starts.json` is the pool `fort/starts`.

**Only new chunks change.** Editing a placement or a structure control never rewrites terrain that already generated. Every check you run has to happen in chunks generated after the edit.

**Production worlds run from a frozen pack copy.** Editing `packs/<pack>` changes nothing until an operator stages an activation and restarts; existing structures and chunks keep the pack they were generated with. Studio worlds read the live pack and hotload JSON and `.iob` edits into newly generated chunks. See [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle).

**Placement scope is explicit.** `structures[]` can sit on a dimension, a region, or a biome. Scope is sampled at the center of the start chunk. Cave-biome entries only participate when the placement resolved anchor is `CAVE_FLOOR`, `CAVE_CEILING`, `CAVE_CENTER`, or `CAVE_ANY`. An optional `caveBiomes` allowlist is rechecked at the anchor Iris actually picked. See [15 - Caves & Carving](/iris/15-caves-carving).

**Objects never write into native structure pieces.** If any block of an object placement would land inside a live native structure volume, the whole placement is dropped. `forcePlace: true` does not override this. This restriction does not apply to pieces of an Iris jigsaw structure.

**Command shape.** On Bukkit, Director optional parameters are always `key=value`. Use `/iris structure verify overworld radius=200`. Never use a bare trailing number. The modded loaders use brigadier literals instead.

**Validate before release.** `/iris pack validate` covers every pack; check one with `pack=<pack>` on Bukkit or `/iris pack validate <pack>` on a modded loader. It compiles the jigsaw graph, checks native-replacement placements, and runs object surface-support, loot, spawner, and block-property checks.
