---
title: "Objects"
description: "Iris documentation: Objects"
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
An Iris object is a saved build with its blocks and block-entity data. It is stored as a `.iob` file under a pack's `objects/` folder. Build it in a world, select it with a wand, and save it into the pack.

[20 - Object Placement](/iris/20-object-placement) decides where it generates. [21c - Generated Structures](/iris/21c-generated-structures) are towns, compounds, sites, dungeons and assemblies that Iris lays out itself.

Custom blocks from a content provider keep their qualified provider IDs when saved. CraftEngine furniture entities are not captured by direct previews. See [28 - Integrations](/iris/28-integrations).

The [Objects](/iris/studio/54-objects) view of Iris Studio shows all objects and recipes of a pack in 3D. Studio also [compares two objects](/iris/studio/55-object-designer#compare-objects), places them in biomes, and imports and exports files ([section 5](#5-importing-and-exporting-files)). It needs no server.

## Capture and save an object

Prerequisites: a writable pack, operator access on a Bukkit-family server, and something built to capture. A [studio world](/iris/25-pack-management#studio-worlds) is the shortest path because it loads pack edits while it runs. It puts you in spectator mode, so switch to creative before you build.

```none
/iris studio open <pack> seed=1337
/iris object wand
```

1. **Select.** Left-click one corner of the build. Right-click the opposite corner. The selection lives on the wand item. Particles outline the box out to 256 blocks from you.
2. **Tighten.** Run `/iris object x+y`. It walks the selection upward until the slab is empty air. It then backs off one. It pulls the four side faces in until each touches a block. Use `/iris object x&y` instead if the selection also needs to find its own floor. The saved volume is exactly the selection box. Any air you leave in it moves the object origin.
3. **Save into the pack.** `/iris object save tutorial/lookout`. Inside an Iris world the target pack resolves automatically. Anywhere else pass `dimension=<pack>`. Add `overwrite=true` to replace an existing file. There is no backup.
   Expected result: a chat line naming the pack and the object, and a new file at `<data>/packs/<dimension load key>/objects/tutorial/lookout.iob`.
4. **Verify it loads.** `/iris object analyze tutorial/lookout` reads the file back and reports width x height x depth, total block count, and the ten most common materials. If those numbers match what you selected, the file is good.
5. **Verify it pastes.** `/iris object paste tutorial/lookout edit=true` stamps a copy where you are looking and hands you a wand already fitted to it. Walk the copy. Check the orientation. Check that chests still have contents and signs still have text. Fix anything wrong in place. Then re-save the same key with `overwrite=true`. `/iris object undo` removes the pasted copy.

## 1. What an object is

An object has a bounding box (`w x h x d`). Its origin is the **center** of that box: `w/2, h/2, d/2`, rounded down. Include padding only when you intend to shift that center.

Stored:

- Every block in the selection except plain `minecraft:air`.
- Block-entity data in full: the items in a chest, both sides of a sign, the entity and timing of a spawner, the patterns of a banner. A container that has a loot table keeps the table and its seed.

Not stored:

- **Entities.** Armor stands, item frames, paintings, and mobs are dropped on save. Runtime entity spawns come from placement markers instead ([20 - Object Placement](/iris/20-object-placement)).
- **Biomes.**
- **Jigsaw blocks, structure blocks, structure voids, and moving-piston placeholders.** These are filtered out when the `.iob` is read. Tile data at an omitted or missing block position is also discarded. A moving-piston placeholder exists only while a piston moves. Normal and sticky pistons are saved.

**Clearing space.** Use `void_air` inside an object where placement should remove existing terrain. Plain `minecraft:air` is not saved. `cave_air` is saved, but a placement does not write it.

### Size limits

Object width, height, and depth must each be positive. Objects support coordinates up to 32,767 blocks from the center on each axis and up to 32,767 distinct block states. Incomplete files, invalid record counts, and invalid palette references cannot be loaded as partial objects.

### Where objects live and how they are named

```
<platform data folder>/packs/<pack>/objects/**/*.iob
```

On a Bukkit-family server that is `plugins/Iris/packs/<pack>/objects/`. The object key is the path under `objects/`, slash-separated, without the extension:

```
objects/light.iob                  ->  "light"
objects/trees/oak/big_oak_1.iob    ->  "trees/oak/big_oak_1"
```

Keys resolve within the current pack first. Outside an Iris world, lookups scan every visible pack. They take the **first** one that resolves the key. There is no warning that others also matched. That matters most for `/iris object shrink`, which resolves this way and then overwrites whatever it found. Give objects distinctive subfolder paths.

## 2. Building and selecting in-game

### Build surfaces

Build in a world generated from your pack, so you see the object on its real terrain: `/iris studio open <dimension> [seed=1337]`, closed with `/iris studio close`.

Any flat world works too. `/iris object save` finds the target pack by itself only inside an Iris world. Elsewhere pass `dimension=<pack>`.

### The wand

`/iris object wand` gives a Blaze Rod named "Wand of Iris". The two corners are written into the item lore. Dropping or replacing the wand loses the selection. Two wands are two independent selections.

| Action | Effect |
|---|---|
| Left-click a block | Sets corner 1 |
| Right-click a block | Sets corner 2 |

Main hand only. Both clicks are cancelled so you never break or place while selecting. Setting a corner in a different world clears the other corner rather than producing a cross-world box. Outline particles appear while you hold the Iris wand in the selection's world, out to 256 blocks.

**WorldEdit import.** Iris selection commands, object saves, and automatic outlines require an Iris wand in your main hand. WorldEdit wands and selections stay separate. `/iris object we` copies the current WorldEdit selection into a new Iris wand. Hold that wand to edit, preview, or save the copied selection. Later WorldEdit selection changes do not change the Iris wand.

### Adjusting the selection

| Command | Alias | Effect |
|---|---|---|
| `/iris object position1 [here=true]` | `p1` | Moves a corner to the block under your feet, or to the block you are looking at with `here=false` |
| `/iris object position2 [here=true]` | `p2` | Same for the other corner. Requires an Iris wand |
| `/iris object shift [amount=1]` | | Slides the whole box one step per `amount` along the axis you are facing |
| `/iris object contract [amount=1]` | `-` | Pulls the face you are facing inward by `amount` |
| `/iris object expand [amount=1]` | modded only | Pushes that face outward. The Bukkit command tree has no `expand` |
| `/iris object x&y` | | Finds the empty air above and below the selection to set its top and bottom, then pulls the four sides in until they touch blocks |
| `/iris object x+y` | | Same, but only searches upward. The current bottom is kept |

Rough-select the base of a build, then run `x+y` to wrap it tightly.

## 3. Saving

```
/iris object save [dimension=<pack>] <name> [overwrite=false]
```

- `name` is required and positional. It is the path under `objects/`, and `/` creates subfolders.
- `dimension` resolves from the Iris world you are standing in. Pass `dimension=<pack>` anywhere else.
- Without `overwrite=true` (alias `force=true`) an existing file aborts the save. There is no backup. Overwrites replace the file only after the complete object has been written successfully. A failed save leaves the previous file intact.
- The saved volume is the **full selection box**. Nothing is shrinkwrapped, so deliberate air padding is preserved, which moves the center.

The file lands at `<data>/packs/<dimension load key>/objects/<name>.iob`.

On Bukkit the active phase is labeled `Scanning Selection` or `Saving Object` while a progress meter advances.

The target folder uses the **dimension load key**, not the folder the dimension came from. A pack in `packs/mypack/` whose dimension file is `dimensions/overworld.json` writes its objects into `packs/overworld/`. Keep the dimension JSON filename equal to the pack folder name and this never bites.

```
/iris object wand
# left-click one corner, right-click the other
/iris object x+y
/iris object save trees/birch/tall_birch_1
```

### Doors

An `.iob` file doesn't say where the doorways of a build are. If the object is a room, a corridor or a house for a [generated structure](/iris/21c-generated-structures), list them in `doors/<object key>.json`:

```json
{
  "doors": [
    {"side": "SOUTH", "position": {"x": 4, "y": 1, "z": 12}, "width": 3, "height": 3}
  ]
}
```

Dungeons and assemblies join objects at these doors, and the paths of a town lead to the one in the front. [Object doors](/iris/21c-generated-structures#object-doors) explains the fields and how to count positions. Correct them when you save the object again with another selection.

## 4. Pasting, editing, and inspecting

```
/iris object paste <object> [edit=false] [rotate=0] [scale=dimension]
```

The paste lands on the block you are looking at, with the object bottom resting on it. Air and small foliage are transparent to the 256-block raycast; if the scan finds no opaque target, Iris asks you to look at a block rather than pasting in mid-air. `rotate` is degrees around Y. Omit `scale` or use `scale=dimension` to inherit the current Iris world's `allObjectScaleFactor` (outside an Iris world the default is `1`); a numeric `scale`, including `1`, overrides it and accepts finite values from `0.01` to `50`. Iris reports when the size-dependent paste limit reduces the requested scale. Modded paste inherits the dimension factor and has no explicit scale argument.

```
/iris object undo [amount=1]
```

Alias `u`. It reverts pastes and `/iris structure place` placements, not blocks you placed by hand.

`paste ... edit=true` also gives you a wand fitted to the pasted bounds. The selection follows the pasted rotation and encloses its transformed footprint. To edit an existing object, paste it, change it, then save the same key with `overwrite=true`.

Inspection and maintenance:

- `/iris object analyze <object>`: dimensions, block count, and the top ten materials with their most common block-data variant. Read-only, and the fastest check that a file loads at all.
- `/iris object shrink <object>`: shrinkwraps to the tightest box and **overwrites the file in place with no confirmation**. It re-centers, so any deliberate off-center padding is lost. If the object has a [door list](#doors), correct the positions in it.
- `/iris object plausibilize <target> [dryrun=false] [reach=12]`: tree-specific. It grows organic branch connections through the canopy so leaves survive vanilla decay. Leaf clusters farther than `reach` blocks from wood are pinned persistent instead. `reach=0` grows without a limit. `target` accepts an object key, a folder prefix ending in `/`, or a filesystem path. `dryrun=true` reports and writes nothing.
- `/iris object dust` (alias `d`): gives Glowstone Dust named "Dust of Revealing". Right-click a block in an Iris world and Iris names the placement that owns it. If saved biome information is still loading, Iris asks you to reveal the block again shortly. The inspection resumes on your next click after the data is ready.
- `/iris find object <object> [teleport=true]`: `/iris goto object` is the same command under an alias. You have to be standing in an Iris world. It searches outward for a generated instance and gives up after 120 seconds. `teleport=false` prints the coordinates instead of moving you.

## 5. Importing and exporting files

Iris Studio reads and writes object files on your computer. It needs no server.

### Import into a pack

1. Open the pack in Studio and choose **Import objects**, or drop the files on the window. Studio takes `.iob` files, Sponge and WorldEdit `.schem` files, and Minecraft structure files in `.nbt` format, one by one or as a whole folder.
2. Choose the folder of the pack in **Folder**.
3. Choose **Keep both** or **Replace** for names that the pack uses already.
4. Leave **Keep air** off for scenery. It saves the air blocks of the build in the object, and placements in biomes and regions do not write them.
5. Click **Import**.

Block entities such as chests, signs and spawners come along. The lowest layer that has blocks becomes the ground row, and the origin is the middle of the build. **Not in Minecraft** lists blocks that your Minecraft version does not have. **Left out** lists blocks that an object cannot hold, such as jigsaw and structure blocks.

### Export from a pack

Select one or more objects in the **Objects** view and choose **Export objects**. **Schematic** writes a `.schem` file for WorldEdit, and **Iris object** writes the `.iob` file. Several objects are saved as one ZIP file that keeps their folders.

[Download blocks](/iris/studio/47-download-blocks) shows how to load a schematic with WorldEdit.

## 6. Importing existing builds

### 6.1 With Iris Studio

[Import into a pack](#import-into-a-pack) is the shortest way for `.schem`, `.nbt` and `.iob` files, and it keeps block entities.

### 6.2 From a world

Use this way for a build that stands in a world, or for a file format that only your world editor reads.

1. Open a build world: `/iris studio open <pack>` or any flat world.
2. For a file, load it with your editor. With WorldEdit or FAWE that is `//schem load <name>` and `//paste`.
3. Run `/iris object we` to copy the WorldEdit selection, or select the build with an Iris wand.
4. Hold the Iris wand in your main hand.
5. Tighten with `/iris object x+y` or `contract`.
6. `/iris object save <name> [overwrite=true]`.

The save reads the live blocks, so it keeps their block entities.

### 6.3 On the server: `/iris object convert`

On Bukkit-family servers this command turns a whole folder of schematics into objects.

1. Drop Sponge `.schem` files into `<data>/convert/` (created on first use).
2. Run `/iris object convert`.
3. Each `foo.schem` becomes `foo.iob` **in that same folder**, cut to its tightest box. Move it into a pack yourself.

- It reads Sponge Schematic versions 2 and 3. It rejects MCEdit `.schematic`, `.litematic` and Sponge version 1.
- It converts **blocks only**. Chests come out empty, signs blank and spawners at their default. Use Studio or a world when you need them.
- It **deletes** the source `.schem` after a successful conversion. Keep a copy elsewhere.
- Files outside that folder, or not ending in `.schem`, produce no output at all.
- Large conversions show the same progress meter as object saves.

## 7. Origin, rotation, and loot

**Center and anchoring.** The center is always the middle of the bounding box. Wand saves keep the selection box, so asymmetric padding survives and shifts the center. `convert` and `shrink` shrinkwrap and re-center. At generation the object is centered on its column in X and Z and lifted so its bottom sits on the anchor. Everything past that is the placement `mode` ([20 - Object Placement](/iris/20-object-placement)).

**Rotation is never baked in.** A `.iob` stores exactly one orientation. Rotation ranges belong to the placement. `paste rotate=90` rotates a throwaway copy and does not touch the file.

When a non-solid directional block cannot represent the rotated orientation, rotation omits that block and its tile data. Other blocks still rotate.

**Two separate loot mechanisms.** A chest saved into the `.iob` with a vanilla loot table on it keeps that table. Pack loot tables are attached by the placement instead (`loot`, `vanillaLoot`, `overrideGlobalLoot`). See [20 - Object Placement](/iris/20-object-placement).

**Blocks the running Minecraft does not have.** An object saved on a newer version can hold blocks an older server lacks. Iris excludes an object from generation if its placed result would contain an unavailable block. It stays in the pool when the placement's `edit` rules type-replace the block (a rule with `chance: 1` whose `find` matches it), or when a dimension `blockFallbacks` entry or a per-entry `backup` covers it. The `.iob` file is never rewritten and the object remains usable on a server that has the block. An emptied pool means the placement is skipped. See [20 - Object Placement](/iris/20-object-placement) and [25 - Pack Management](/iris/25-pack-management).

**Applying edits.** A studio world uses saved object changes in newly generated chunks. Existing chunks remain unchanged. Production worlds require a staged pack update and restart; see [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle).

## Command reference

All under `/iris object` (alias `/iris o`). On Bukkit, optional parameters are `key=value`. The modded loaders expose the same commands as brigadier literals instead (`/iris object save overwrite <name>`, `/iris object paste rotate <degrees> <key>`, `/iris object paste at <x> <y> <z> <key>`).

| Command | Aliases | Parameters |
|---|---|---|
| `wand` | | |
| `we` | | Bukkit only |
| `position1` / `position2` | `p1` / `p2` | `here=true` |
| `x&y` / `x+y` | `xay` / `xpy` | |
| `shift` | | `amount=1` |
| `contract` | `-` | `amount=1` |
| `expand` | | `amount=1`, modded only |
| `save` | | `dimension` (contextual), `<name>`, `overwrite=false` (alias `force`) |
| `paste` | | `<object>`, `edit=false`, `rotate=0`, `scale=dimension` |
| `undo` | `u` | `amount=1` |
| `analyze` | | `<object>` |
| `shrink` | | `<object>` |
| `plausibilize` | | `<target>`, `dryrun=false`, `reach=12` |
| `convert` | | Bukkit only |
| `dust` | `d` | |

Related: `/iris studio open <dimension> [seed=]`, `/iris studio close`, `/iris find object <object> [teleport=true]` (alias `/iris goto object`).
