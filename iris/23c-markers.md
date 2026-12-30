---
title: "Markers"
description: "Iris documentation: Markers"
published: true
date: 2026-12-30T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-09-19T00:00:00.000Z
---
A marker is a tag written at a block position. An object placement tags specific blocks it places, and the marker file says which spawners fire there. That is how you get mobs that appear inside a specific ruin rather than anywhere in the biome. A saved object can also [bring its own markers](#markers-in-a-saved-object).

Spawner and entity fields are on [23b - Entities & Spawners](/iris/23b-entities-spawners). Object placements are [20 - Object Placement](/iris/20-object-placement).

Marker spawning needs `world.markerEntitySpawningSystem` true in `iris.json` (the default).

The settings list for [markers](/iris/studio/settings/markers) has every key with its default and its limits.

## Marker definition (`IrisMarker`)

Folder: `markers/`. The key is the pack-relative path without `.json`.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `spawners` | string[] | `[]` | Spawner keys. One is selected for each firing; the initial selection uses the world seed and marker position |
| `removeOnChange` | boolean | `true` | Delete the marker when a player breaks the block it sits on. Leave on unless you want a spawn point that survives being mined out |
| `emptyAbove` | boolean | `true` | Keep room for the mob. It needs two free blocks to stand in, see below |
| `exhaustionChance` | double | `0` | Odds the marker deletes itself when it fires. `0.25` averages four uses. Anything at or below 0 never exhausts. 1 or higher exhausts on the first use |

A mob stands on the block of its marker. Where a shelf, a slab or a low ceiling leaves no room above it, the mob stands beside the block, up to three blocks away in the same room. Under a block that hangs, such as a cage on a chain, it stands on the ground below. A carpet marks the place itself, so a mob also fits into a cage two blocks high. Blocks you can walk through, such as banners, torches and signs, are never in the way. A marker without any room around it is removed. With `emptyAbove` off, the mob stands on the block of its marker in any case.

An entity that is not alive, such as a cushion or a boat, rests on the block itself: on the seat of a stair, on a slab or on a carpet.

## Placing markers from objects (`IrisObjectMarker`, snippet type `object-marker`)

On an object placement's `markers[]`:

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `mark` | `IrisBlockData[]` | required | Block types to tag. Candidate blocks are shuffled, so which matching blocks get tagged varies by placement |
| `marker` | string | required | The marker key to attach |
| `maximumMarkers` | int 1..16 | `8` | Cap for this entry across all its `mark` types |
| `exact` | boolean | `false` | Match the full block state instead of just the material |

```json
{
  "place": ["dungeons/crypt"],
  "chance": 0.01,
  "markers": [
    { "mark": [{ "block": "minecraft:spawner" }], "marker": "crypt-spawns", "maximumMarkers": 4 }
  ]
}
```

## Markers in a saved object

A saved object can bring its markers along. They stand in the file with its [doors](/iris/21c-generated-structures#object-doors): `doors/keep/hall.json` belongs to `objects/keep/hall.iob`.

```json
{
  "markers": [
    {"position": {"x": 6, "y": 0, "z": 6}, "marker": "keep/guards"}
  ]
}
```

| Field | Default | What it does |
|-------|---------|--------------|
| `position` | required | The block that is marked, counted from the lowest north-western corner of the object, which is 0, 0, 0. Creatures stand on it |
| `marker` | required | The key of the marker |

These markers appear wherever the object is placed: scattered in a biome, in a town, a castle or a dungeon, or as a piece of an assembly. Use `markers[]` on a placement when only that placement should have them, or when Iris should choose among many blocks of one type.

A marker needs a block of the object at its position, and a block holds one marker. To let several kinds of creatures appear at one block, list several spawners in the marker.

## Cushions on seats

A marker can furnish a room with the cushions of Minecraft 26.3 and newer. On older versions the seat stays bare and the pack remains valid.

Save the cushion as `entities/furnishing/cushion.json`. `SURFACE` gives it the color of the block below it:

```json
{"type": "minecraft:cushion", "color": "SURFACE"}
```

Its spawner is `spawners/furnishing/cushion.json`:

```json
{"spawns": [{"entity": "furnishing/cushion"}]}
```

The marker is `markers/furnishing/cushion.json`. An `exhaustionChance` of 1 lays one cushion and no second one after a player takes it:

```json
{"spawners": ["furnishing/cushion"], "emptyAbove": false, "exhaustionChance": 1}
```

Name the marker on a seat of a [room](/iris/17c-procedural-buildings#rooms-and-furniture). This piece puts four carpets with cushions around a low table. The role `cushion` is a wool material of the building:

```json
{
  "at": "MIDDLE",
  "blocks": [
    {"form": "SLAB"},
    {"right": 1, "role": "cushion", "form": "CARPET", "marker": "furnishing/cushion"},
    {"right": -1, "role": "cushion", "form": "CARPET", "marker": "furnishing/cushion"},
    {"out": 1, "role": "cushion", "form": "CARPET", "marker": "furnishing/cushion"},
    {"out": -1, "role": "cushion", "form": "CARPET", "marker": "furnishing/cushion"}
  ]
}
```

For cushions in several colors, list one entity per color in the `spawns` of the spawner. The Overworld and Underworld packs have both kinds as `cushions/matching` and `cushions/mixed`.

## Marker spawning

When marker spawning is enabled, an unobstructed marker uses one of its configured spawners at random. The names `cave_floor` and `cave_ceiling` are reserved and cannot be used for marker spawning.

The first inhabitants of a chunk arrive once, when a player comes within loading distance, nearest chunks first. They also arrive in land that was pregenerated long ago, and again after `/iris regen`. Later spawns stop when the chunk holds as many mobs of their kind as [`maxEntitiesPerChunk`](/iris/23b-entities-spawners) of the spawner allows.

Land marker spawns bypass the entity’s surface and body-clearance checks because the marker defines the placement. Fluid entities still require suitable fluid throughout their body. Ongoing marker spawns honor `allowedLightLevels` and the spawner's time, weather, and rate gates. Initial marker populations ignore those live conditions and use the world seed and marker position for selection, count, authored customization, and exhaustion. `exhaustionChance` is rolled once per firing, before the mobs are placed.

A block in a placement's `markers[].mark` list that does not exist on the running Minecraft version simply matches nothing; the placement keeps generating. See [25 - Pack Management](/iris/25-pack-management).
