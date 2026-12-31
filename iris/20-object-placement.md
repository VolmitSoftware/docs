---
title: "Object Placement"
description: "Iris documentation: Object Placement"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
A biome or region `objects[]` entry distributes objects over terrain. If publishing an object into a chunk fails, earlier completed placements in that chunk remain intact. A dimension `staticObjects[]` entry places one saved object at an exact world position with fixed rotation, scale, and block edits. Building the objects themselves is [19 - Objects](/iris/19-objects). Towns, compounds, sites, dungeons and assemblies are [21c - Generated Structures](/iris/21c-generated-structures).

The [object editor](/iris/studio/54-objects) of Iris Studio edits placements next to a picture of the result. The settings list for [object placement](/iris/studio/settings/object-placement) has every key with its default and its limits.

## Static objects at fixed coordinates

Use dimension `staticObjects` for a landmark, spawn building, or other object that must generate at a particular position. Prerequisites: the saved `.iob` file and a [studio world](/iris/25-pack-management#studio-worlds) or a disposable world whose target chunks have not generated.

1. Save the object as, for example, `objects/landmarks/tower.iob`.
2. Add this entry to `dimensions/<dimension>.json`:

```json
{
  "staticObjects": [
    {
      "object": "landmarks/tower",
      "position": { "x": 100, "y": 100, "z": -100 },
      "rotation": { "y": 90 },
      "scale": 1,
      "edit": [
        {
          "find": [{ "block": "minecraft:oak_planks" }],
          "replace": { "palette": [{ "block": "minecraft:stone_bricks" }] }
        }
      ]
    }
  ]
}
```

3. Validate with `/iris pack validate pack=<pack>` on Bukkit or `/iris pack validate <pack>` on modded, then open a studio world or create a test world.
4. Visit world coordinates `100 100 -100`. That coordinate is the object's saved origin, usually its center, rather than its bottom or a terrain sample. Check the footprint on both sides of any chunk boundary.

Static objects generate after terrain and decoration, regardless of biome, slope, water, caves, density, or chance, and later native structures cannot overwrite them. Entries apply in array order and the later entry wins where they overlap. Saved air writes air; unsaved space stays unchanged unless `bore` or `smartBore` fills it. **This can replace terrain, including the bedrock layer.**

Rotation uses fixed degrees on `x`, `y`, and `z`, all zero by default. Negative and fractional angles work. At angles other than multiples of 90, every block inside the rotated footprint copies the nearest saved block, so solid shapes stay solid while thin details can widen or shift by one block and neighboring voxels can merge. When rotated voxels merge or a later placement replaces a block, the surviving block keeps only its own block-entity data. Saved block-entity data accompanies its transformed blocks; edits apply before rotation, leave the source `.iob` unchanged, and changing a block's material discards incompatible block-entity data. A non-solid directional block that cannot represent its rotated orientation is skipped along with its tile data; the rest of the object still places.

| Field | Default | Meaning |
|-------|---------|---------|
| `object` | required | One load key under `objects/`, without `.iob` |
| `position` | required | Absolute integer world coordinates; Y is not measured from the dimension floor |
| `regions` | `[]` | Region load keys. The object generates only when one of them lies at its X and Z; an empty list accepts every region |
| `rotation` | `{ "x": 0, "y": 0, "z": 0 }` | Fixed degrees per axis, from -360 to 360 |
| `scale` | Dimension factor | Fixed size multiplier, 0.01 to 50; an explicit value overrides `allObjectScaleFactor` |
| `scaleInterpolation` | `NONE` | Enlargement interpolation: `NONE`, `TRILINEAR`, `TRICUBIC`, or `TRIHERMITE` |
| `edit` | `[]` | The same material/state replacement rules described in section 6 below |
| `bore` | `false` | Clear the complete transformed bounding box before writing the object |
| `smartBore` | `false` | Fill enclosed rooms and pockets with air on a copy of the object |
| `seed` | `0` | Fixed seed for probabilistic edits and replacement palettes, independent of chunk order and world seed |

Missing objects and invalid settings are errors. The origin and the full transformed object must fit inside the dimension's build height; an overflowing object is rejected outright rather than placed as a clipped fragment.

These settings affect newly generated chunks only. They do not repair objects players break, paste into existing chunks, or rewrite existing buildings after a reload. Test in fresh chunks or a disposable world. See [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout).

### Different landmarks per seed

Give the dimension several regions and give each landmark the `regions` it belongs to. The seed decides which region lies at a landmark's position, so every world gets the landmarks of its own region. For a whole group of landmarks, raise the dimension's `regionZoom` until one region covers all their positions:

```json
{
  "staticObjects": [
    { "object": "landmarks/tower", "position": { "x": 0, "y": 100, "z": 0 }, "regions": ["spawn/tower"] },
    { "object": "landmarks/arch", "position": { "x": 0, "y": 90, "z": 0 }, "regions": ["spawn/arch"] }
  ]
}
```

Iris reads the region only at the object's X and Z. An object that reaches into a neighboring region still generates whole.

`/iris pack validate` reports region keys that do not exist. It also reports an object that would leave the build height, as long as the entry neither scales it nor tilts it around X or Z. Without that check, the error would appear only in the worlds whose region has the object.

## Tutorial: get one object into the world

Prerequisites: a saved object such as `objects/tutorial/lookout.iob`, a biome or region the target dimension actually uses, and a studio world or a disposable test world. Placements only affect chunks generated after the JSON existed. Every check below needs fresh terrain.

Merge this into one focused biome, keeping the biome other fields:

```json
{
  "objects": [
    {
      "place": ["tutorial/lookout"],
      "chance": 1,
      "density": 1,
      "mode": "CENTER_HEIGHT",
      "rotation": { "enabled": false }
    }
  ]
}
```

1. Paste the object by hand first: `/iris object paste tutorial/lookout`. If the geometry or the origin is wrong, fix the object before you touch placement JSON.
2. Validate the pack: `/iris pack validate pack=<pack>` on Bukkit, `/iris pack validate <pack>` on a modded loader.
3. Open or hotload the studio world and fly into fresh chunks whose center column uses the edited biome. At `chance: 1` you get one in nearly every such chunk.
4. Confirm ownership: run `/iris find object tutorial/lookout`, or get `/iris object dust` and right-click a placed block. Iris names the placement that owns that block.
5. Pick the terrain mode that fixes what you see. Use `PAINT` for ground-hugging clutter. Use a stilt mode for support over uneven ground. Use `CEILING_HANG` for cave roofs. Use a `VACUUM` mode to pull the terrain up to a flat base.
6. Adjust `chance` and `density` to set how often the object appears.

## 1. Which files carry placements

`objects[]` exists on exactly two resource types:

- **Biome** (`biomes/**.json`): wherever that biome generates.
- **Region** (`regions/**.json`): every biome in the region.

Dimensions use `staticObjects[]` for fixed-coordinate placements, as described above. Random `objects[]` entries belong only to biomes and regions. Dimensions also carry two knobs that tighten every random placement underneath them (`requireObjectSurfaceSupport`, `objectSurfaceSupportBuffer`, section 4) and two that gate the inverted upper dimension (`upperDimensionObjects`, `upperObjectsForcePlace`).

Per chunk, Iris samples the biome and region once at the chunk center (block 8,8). It then walks four lists in this fixed order: biome surface, biome cave, region surface, region cave. Every entry rolls independently. A biome entry and a region entry can both fire in the same chunk. A biome that only clips the corner of a chunk contributes nothing there. The center biome objects can spill a few blocks into its neighbors.

A whole placement can be replaced by a snippet reference. `"objects": ["snippet/object-placer/my-camp"]` loads `snippet/object-placer/my-camp.json`.

Minimal entry:

```json
{
  "objects": [
    {
      "place": ["clutter/boulder1"],
      "chance": 0.05
    }
  ]
}
```

For a saved model, use the path under `objects/` without `.iob`. For a [procedural object](/iris/17-procedural-objects), keep the `procedural/` prefix and omit `.json`. Both kinds can share a `place` list. For example, `procedural/trees/estranged/giant-baobab#0` selects the first shape. Omitting `#0` allows any variant. Use distinct keys for procedural objects and binary models.

Procedural objects also work in `proceduralObjects.recipes` of a biome or region. That list is placed after `objects` and takes the same fields. `/iris goto object` and saplings look in both. The command also finds objects on floating islands and in the upper dimension, and the `loot` of such a placement fills its chests. A placement that resizes a procedural object omits one-block attachments. At the original scale, decorations require an adjacent support after rotation.

## 2. How often does it spawn?

Two numbers do the work. `chance` decides whether the entry runs at all in this chunk. `density` decides how many stamps it then attempts.

```json
{
  "place": ["clutter/boulder1", "clutter/boulder2"],
  "chance": 0.05,
  "density": 3
}
```

Roughly `chance x density` objects per chunk, before rejections. `chance: 0.002` is about one chunk in five hundred.

Each of the `density` attempts independently picks a random object out of `place` and a random column inside the chunk. It then runs every gate in sections 3 to 5. Density is a budget of tries, not a guarantee of placements.

`place` is an unweighted, uniform pick. To bias one object, list its key more than once or split the entry in two. A key that does not resolve costs the attempt and logs `Couldn't find Object: <key>` once per lookup.

`chance: 1` runs in every chunk and `chance: 0` in none.

`densityStyle` replaces `density` with a noise-driven count, so density varies across the world instead of being flat:

```json
{
  "densityStyle": { "min": 1, "max": 4, "style": { "style": "SIMPLEX", "zoom": 8 } }
}
```

Always set `min` and `max`. The class defaults are 16 and 32. A bare `"densityStyle": {}` would ask for 16 to 32 attempts in every chunk that passes the chance roll. `/iris pack validate` rejects a densityStyle that omits both. It warns when only one is set.

### Clusters and spacing

To group an object into patches, add `chanceStyle` to its biome or region entry. To keep nearby chunks from choosing origins too close together, set `separation` in blocks. Both work in `objects` and in `proceduralObjects.recipes`, on the surface and in caves, and each works without the other.

```json
{
  "objects": [
    {
      "place": ["trees/oak"],
      "chance": 0.8,
      "chanceStyle": { "style": "SIMPLEX", "zoom": 8 },
      "separation": 40
    }
  ]
}
```

With `objects/trees/oak.iob` installed, each chunk gets one possible origin. Noise from 0 to 1 multiplies the chance at that origin. Without spacing, Iris samples the noise at the chunk center and keeps the density settings.

Set `separation` from 1 to 128 to replace both density settings with one possible origin per chunk. Zero disables spacing. Rules with positive spacing and the same ordered `place` list share a candidate within each chunk, also when one is in `objects` and the other under `proceduralObjects.recipes`. Of the rules that pass, the largest spacing applies. Across a border between 40 and 8, the origins must be at least 40 blocks apart. The smaller-spacing side has priority at conflicts. The surface and the caves keep their distances apart from each other, so a tree does not keep a cave object of the same list away.

A larger separation also makes the object rarer, because one origin per chunk is all there is and close ones drop out. With `chance: 1`, about 35 objects remain on 100 chunks at 16 blocks, and 15 at 24. [The table](/iris/procedural/09-place-in-the-world) has more values. For a dense forest, use a separation a little above the width of the trunk and a high chance.

Spacing applies to origins. Wide canopies and translated objects can overlap. Location predictions can still be rejected by terrain, water, support or collision checks.

## 3. Where is it allowed to land?

By default a placement is surface-only, unlimited in height, unlimited in slope, and refuses to sit over a cave mouth. Each field below narrows one of those.

**Surface or cave.** `carvingSupport` sorts the entry into the surface list, the cave list, or both.

```json
{ "carvingSupport": "CARVING_ONLY", "caveAnchorMode": "FLOOR" }
```

`SURFACE_ONLY` (the default) rejects any anchor in carved space. `CARVING_ONLY` requires carved space at the anchor or within three blocks below it, and hunts for an anchor Y inside the cave column instead of using the terrain surface. A biome-owned cave placement accepts only cells owned by that exact cave biome; a region-owned one spans every cave biome in the region. Unless `underwater: true` opts into fluid anchors, the anchor must be dry carved air above the dimension cave-lava height. `ANYWHERE` sits in both lists, so it rolls `chance` **twice** per chunk, once for each pass. A cave pass resolves its biome by sampling 48, 80, and 112 blocks down and taking the deepest sample that differs from the surface biome.

`caveAnchorMode` picks which carved cells count. `FLOOR` needs solid support below. `CEILING` needs solid above. `CENTER` needs neither. `ANY` takes anything carved. `PROFILE_DEFAULT` defers to the cave profile ([15 - Caves & Carving](/iris/15-caves-carving)). `CEILING_HANG` overrides this to `CEILING` regardless of what you wrote. Later placement retains the underlying cave-fluid boundaries used to select anchors. Authored subterrain floors, shelves, rims, seals and pillars are protected, as are reserved passage cells. A placement touching those protected cells is rejected even when another cave crosses the room.

**Height band.** `clamp` rejects placements whose resolved top or bottom leaves the band.

```json
{ "clamp": { "minimumHeight": 40, "maximumHeight": 225 } }
```

These are engine-internal Y values: 0 to (dimension height), not world Y. In a `-64..320` dimension, world Y 0 is internal Y 64.

**Ground blocks.** `groundWhitelist` and `groundBlacklist` limit which block the object may rest on. See [Ground filter](#ground-filter) below.

**Slope.** `slopeCondition` gates on the terrain slope sampled around the anchor column.

```json
{ "slopeCondition": { "minimumSlope": 0, "maximumSlope": 2 } }
```

The default (`0` to `10`) is treated as "no condition" and skips the check entirely. `maximumSlope: 2` keeps buildings off hillsides. Going below about 1 excludes nearly all natural terrain. `rotateTowardsSlope: true` finds whichever of the four footprint edges sits lowest. It rotates the object to face that way in 90 degree steps. It adds the `yAxis` `min`. It discards `yAxis` `max` and `interval`.

**Neighbors.** `forbiddenCollisions` lists object keys this object refuses to intersect. If any block of an already-placed object with that key falls inside this object transformed bounding box, the attempt is dropped. Rotation, rotated translation, warp reach, ceiling inversion, and random Y translation are included. `allowedCollisions` names exceptions that win over the forbidden list. Both are empty by default. The check only runs when at least one of them is non-empty.

Overlapping surface and cave objects on the main terrain use a repeatable placement order for the same pack and seed, including parallel chunk generation. Empty collision lists permit overlaps without making their result depend on which chunk generates first.

**Overrides.** `forcePlace: true` skips the usual placement gates. Those gates are the slope check, the carving-anchor check, surface support, the water exclusion, the depth check of `underwater` objects, the cave-height check, `clamp`, the bedrock guard, and the collision lists. A forced placement also ignores river, pond and lake water: it places at any coordinate, even in the middle of a river, and its blocks write through the water, except in the cells of cave pools and grottos ([4. Surface support](#4-surface-support)). It does **not** skip the native-structure veto or the ground filter. An object whose blocks would land inside a vanilla or datapack structure piece is always rejected, forced or not.

### Ground filter

`groundWhitelist` and `groundBlacklist` decide which block an object may rest on. Iris checks the block under the object's origin and drops the attempt when that block is not on the whitelist or is on the blacklist. The filter applies with or without `forcePlace`.

Prerequisites: a working placement from the tutorial above and a studio world or a disposable world with fresh chunks.

1. Add the filter to the placement. This flower patch grows on grass and the dirt family, but not on coarse or rooted dirt:

```json
{
  "place": ["clutter/wildflowers1", "clutter/wildflowers2"],
  "chance": 0.3,
  "density": 4,
  "mode": "PAINT",
  "groundWhitelist": ["minecraft:grass_block", "#minecraft:dirt"],
  "groundBlacklist": ["minecraft:coarse_dirt", "minecraft:rooted_dirt"]
}
```

2. Validate the pack and hotload the studio world.
3. Fly into fresh chunks. The patches appear on grass, dirt, podzol and the other blocks in the `#minecraft:dirt` tag, and never on coarse dirt, rooted dirt, stone or sand.

A lily pad cluster that floats on water only:

```json
{
  "place": ["clutter/lilypad-cluster"],
  "chance": 0.4,
  "density": 3,
  "onwater": true,
  "groundWhitelist": ["minecraft:water"]
}
```

A seabed rock that needs sand, gravel or clay under its whole footprint:

```json
{
  "place": ["clutter/seabed-rock1"],
  "chance": 0.2,
  "density": 2,
  "underwater": true,
  "groundWhitelist": ["minecraft:sand", "minecraft:gravel", "minecraft:clay"],
  "groundFilterFootprint": true
}
```

**Entries.** Both lists take three kinds of entry:

- A block ID such as `minecraft:grass_block`. A bare name such as `water` is read as `minecraft:water`. Every state of the block matches.
- A block state such as `minecraft:farmland[moisture=7]`. The listed properties must match; unlisted properties can hold any value.
- A block tag written with `#`, such as `#minecraft:dirt`. Every block in the tag matches.

An empty whitelist allows any block. The blacklist wins when a block is on both lists.

**Which block is checked.** The block depends on how the object is placed:

| Placement | Block checked |
|---|---|
| Surface, in every height, stilt, vacuum and `PAINT` mode | The top terrain block of the column |
| `onwater: true` | The fluid surface block: water, or lava in a lava sea |
| `underwater: true`, alone or with `onwater` | The floor block under the fluid, such as sand or gravel |
| Cave floor anchors | The cave floor block under the object |
| `CEILING_HANG` and other objects hung from a ceiling | The ceiling block above the object |
| Floating island top objects, including `extraObjects` | The island's top block |
| Floating island underside objects (`bottomObjectOverrides`) | The island's underside block above the object |
| `mode: FLOATING`, `fromBottom: true`, `STRUCTURE_PIECE`, island `floatingObjects` | Nothing. These have no ground and ignore the filter |

An `onwater` whitelist must list the fluid, because a whitelist of land blocks never matches the water surface. An `underwater` whitelist must list floor blocks, because a whitelist of only `minecraft:water` never matches the floor.

**Footprint.** `groundFilterFootprint: true` checks every column the object covers, canopy included, instead of only the origin. Each column is checked against its own resting block, so over a mix of land and water a column on land checks the land and a column over water checks its own surface. The object is rejected if any column fails.

With footprint checking and a `warp` on the placement, Iris checks the columns the warped blocks land on, for every warp style, including noise styles, image maps and expressions. Ground beside the object where no block lands does not reject it. Without footprint checking only the origin is checked and the warp is not considered.

**Columns with no ground.** A column with only open air below the object has no ground. A whitelist rejects such a column; a blacklist on its own accepts it. On a floating island with footprint checking, a column that hangs past the island edge has no ground, so a whitelist keeps the object away from the edge while a blacklist alone does not.

**Datapack export.** An exported datapack checks only the origin column of surface placements. See [49 - Datapack Export](/iris/49-datapack-export#limits).

**Log messages.** Iris writes these warnings to the console when a filter cannot work as written. A warning names the placement by its object list, as `place=<objects>`.

| Message | Meaning |
|---|---|
| `Ground filter ignored: <placement> mode=...` | The placement uses `FLOATING` or `fromBottom`, which have no ground. The filter is not applied |
| `Ground filter never matches: <placement> underwater objects rest on the floor, whitelist=...` | An `underwater` placement whose whitelist holds only fluids. It never places |
| `Ground filter never matches: <placement> onwater objects rest on the fluid surface, whitelist=...` | An `onwater` placement whose whitelist holds no fluid. It never places |
| `Ground filter rejects the fluid: <placement> onwater objects rest on the fluid surface, blacklist=...` | An `onwater` placement that blacklists the fluid it rests on |
| `Ground filter tag #... has no blocks on this platform` | The tag does not exist on this server or loader, so it matches nothing |
| `Ground filter skipped: ... cannot report terrain` | The placement target cannot report its blocks, so the object places without the filter |

## 4. Surface support

Iris refuses surface objects that roof over, bridge, or overhang a carved opening. It takes the object lowest solid non-foliage layer and rasterizes those columns. It dilates the stencil by `surfaceSupportBuffer`. Every column in the result must have `surfaceSupportDepth` blocks of un-carved, surface-solid ground. A failure drops the placement with **no log line at all**. That makes it the usual cause of "my object never appears" near caves, canyon rims, and ravines.

Natural scatter also rejects a surface placement whose support columns intersect the water, shore or dam columns of a river, pond, lake or sea inlet; banks stay open. `underwater`, `onwater` and `forcePlace` placements skip that exclusion and treat river, pond and lake water like the sea: an `underwater` object seats on the floor below the water, an `onwater` object and a forced placement on the water surface, and the anchor checks of [6. Water, snow, and air pockets](#6-water-snow-and-air-pockets) read that water's own surface. The support columns of an `underwater` or `onwater` placement must still sit on flat water: it is skipped when any of them is a dam, cascade or waterfall column, or holds water at a different level than the anchor column. A forced placement has no such limit. `requireSurfaceSupport: false` does not bypass the exclusion, and an explicit-Y call such as `/iris object paste` is not subject to it. Iris structures follow [their own water rules](/iris/18-structures-overview#rivers-and-lakes) instead.

Every generated object, wherever it is anchored, keeps its solid blocks out of river, pond, lake and sea inlet water above the floor unless it sets `underwater`, `onwater` or `forcePlace`: those blocks are left out and the rest of the object is placed, so the canopy of a tree beside a river stops at the water while a raft on the river keeps its deck. Plants and other open blocks never replace the water. A `forcePlace` object is outside this rule: its blocks, open ones and its bore included, write through the water. The rule covers objects that biomes and regions scatter on the surface and in caves, objects on floating islands, and the buildings of Iris structures, whose placement opens the water with [`allowWater`](/iris/18-structures-overview#rivers-and-lakes) instead. The cells of cave pools and grottos are the one exception: they stay protected from forced objects. A surface placement leaves holes in those cells and still counts as placed, and a forced cave object that touches one is rejected as a whole. Static objects are not subject to this. Static objects at fixed positions (`staticObjects[]`) write every block whatever water is planned there, and explicit placements such as `/iris object paste` build in the water as authored.

Native structures reserve their piece bounds and the surface cut area of `FLATTEN` terrain adjustments. An object intersecting that reserved area is skipped as a whole, including forced placements. This keeps trees from relying on ground that a village or other native structure removes. Objects beneath the cut area remain eligible.

Procedural trees check the trunk base and root footprint. Their roots fill short gaps to solid terrain within the configured reach, and unsupported cliff placements are skipped. See [Procedural Trees](/iris/17b-procedural-trees#ground-contact) for root settings.

```json
{ "requireSurfaceSupport": true, "surfaceSupportBuffer": 2, "surfaceSupportDepth": 2 }
```

The dimension acts as a floor, not a ceiling. The effective buffer is `max(placement, dimension)` and the guard is on only if both the placement and the dimension ask for it. A dimension can therefore widen the ring or force the guard on pack-wide. It can never loosen it. `surfaceSupportDepth` is not merged. The placement value is used as written.

The check is skipped entirely for `forcePlace`, `fromBottom`, `mode: FLOATING`, `mode: STRUCTURE_PIECE`, `underwater`, `onwater`, cave-anchored placements, and `requireSurfaceSupport: false`.

Loosen in this order, stopping as soon as the object appears: `surfaceSupportBuffer: 0`, then `surfaceSupportDepth: 1`, then `requireSurfaceSupport: false`, then `forcePlace: true`, and only then the dimension-wide switch.

A second guard rejects surface-anchored placements that resolve to y <= 1 in a bedrock dimension. That one does log, throttled to one line per object and mode every five seconds: `Implausible object placement rejected`.

## 5. How does it sit on the terrain?

`mode` decides how the object Y is chosen and whether the terrain moves to meet it. The default, `CENTER_HEIGHT`, takes a single height sample at the anchor column and uses it for the whole object. Cheap, and fine for anything small or anything on flat ground.

Procedural objects rest on the ground under their own lowest blocks instead of the anchor column. Cluster copies that stand on the ground each get a height of their own, so a ring of crystals or mushrooms follows a slope. Copies that grow into each other stay one piece, and a copy whose spot is under water is left out unless the placement is meant for water.

**Height sampling.** These four modes only change which sample wins.

```json
{ "mode": "MAX_HEIGHT" }
```

`MAX_HEIGHT` samples every column in the transformed footprint and takes the highest: nothing gets buried, but the object floats off cliffs. `MIN_HEIGHT` takes the lowest: nothing overhangs, but slopes swallow it. The `FAST_` variants sample representative edge points instead of the full footprint. `PAINT` follows a connected surface from the anchor, allowing up to four blocks of change per step; beneath an overhang it follows the nearby exposed ledge rather than jumping to the roof, and the patch stops where no nearby surface connects.

**Stilts.** Stilt modes take a height mode, then repeat the object bottom blocks downward until they hit ground.

```json
{
  "mode": "CENTER_STILT",
  "stiltSettings": { "yMax": 4, "yRand": 2, "overStilt": 2 }
}
```

`STILT` is `MAX_HEIGHT` plus columns. `MIN_STILT` is `MIN_HEIGHT` plus columns. `CENTER_STILT` is `CENTER_HEIGHT` plus columns. The `FAST_` variants sample fewer columns. Use `overStilt` to extend the legs below the surface. `ERODE_STILT` tapers the legs like a cone: deepest at the footprint centroid, dropping off toward the edges, with the lower portion randomly broken up.

Procedural surface trees retain the selected stilt mode's anchor height and use their bounded root extensions for ground contact. Their root settings control this support instead of `stiltSettings`.

Occluding blocks and full ice or glass blocks can stilt; containers, block entities, stairs, slabs, and dirt paths cannot, and `stiltSettings.exclude` adds more material keys to that list. Grass, mycelium, podzol, and dirt-path bottoms are substituted with dirt so you do not get grass columns, and a `palette` overrides the column material entirely. A column stops as soon as it hits a fluid, so stilts never punch through a lake floor.

`ORGANIC_STILT` and `CEILING_HANG` are for caves. A cave placement in either mode reads the carved cave and moves the object until it touches the floor or roof, at its authored size. Flora seats on its stem or trunk when the bottom layer has one, so a cap rim on a ledge does not hold it up. A placement with no floor or roof in reach, or with only standing fluid under a dry object, is dropped. Under rock and soil bottoms, a gap of up to 8 blocks is closed with rock and a longer drop gets a short ragged root. An ore block in a rock bottom uses the most common rock in that layer. A bottom with no rock leaves its gaps open, so ore, mushroom, log and leaf blocks never repeat. `CEILING_HANG` also flips the object vertically and turns its blocks over: a dripstone tip points down, a bottom slab becomes a top slab, and a standing lantern hangs. Draw objects for it upright, with the base at the bottom. `organicJitter` and `organicScratch` shape only the roots that cannot reach ground. Outside caves, these modes extend the bottom block toward solid ground.

**Terrain shaping.** The vacuum modes bend the terrain instead of extending the object.

```json
{
  "mode": "VACUUM_ORGANIC",
  "vacuumSettings": { "radius": 14, "falloff": 2.0, "organicJitter": 4 }
}
```

They anchor like `CENTER_HEIGHT`. They then raise or carve every column out to a radius so the surface meets the object lowest placed block. They ease off by `falloff` (1 is a cone, 2 a parabolic bowl, higher stays flat near the object then drops). Raised columns are filled with the biome rock. Lowered columns are cleared to air. Inside the footprint the carve never eats into the object. `VACUUM` uses radius 12, `VACUUM_HIGH` 20, `VACUUM_FAST` 8 with every other column sampled. `VACUUM_ORGANIC` jitters the radius per column for a ragged edge. `VACUUM_WAVY` adds a smooth simplex wave that fades to zero under the object and at the rim.

**One case where Iris overrides your `mode`.** A cave placement left at the default `CENTER_HEIGHT` takes the active cave profile `defaultObjectPlaceMode` instead, if the profile sets one. Write any other mode and it is honored as-is.

**Special.** `FLOATING` ignores terrain entirely. `translate.y` is the height of the lowest block above the bottom of the world, and `translate.yRandom` adds a random part to it: in a dimension that starts at Y -64, `"y": 100` puts the object at Y 36. The terrain, water, cave-anchor, and surface-support checks are all skipped. Use it for sky islands and for shapes inside the rock, such as geodes. The [`floatingObjects`](/iris/13-biomes#objects-in-the-air) of a floating island always use it. `STRUCTURE_PIECE` is reserved for structures; do not use it in `objects[]`.

**Fine positioning.** `translate` shifts the object after rotation, so the offsets rotate with it.

```json
{ "translate": { "x": 0, "y": -1, "z": 0, "yRandom": 0 } }
```

`translate.y: -1` seats clutter one block into the ground and is the standard fix for objects riding on top of grass. `yRandom` adds a random `0..yRandom` per placement. A negative value randomizes downward instead. `y` and `yRandom` take values from -4064 to 4064, `x` and `z` from -128 to 128.

`rotation` is on by default, with free Y rotation in 90-degree steps.

```json
{ "rotation": { "enabled": true, "yAxis": { "enabled": true, "min": 0, "max": 270, "interval": 90 } } }
```

Per axis (`xAxis`, `yAxis`, `zAxis`, each `{enabled, min, max, interval}`): `min == max == 0` means any multiple of `interval`. `min == max` at some other value locks the object to that angle. Anything else picks a multiple of `interval` and clips it into `[min, max]`. In the free case an `interval` below 1 is treated as 1 (one-degree steps). In a clipped range, `interval: 0` also uses one-degree steps; positive fractional intervals retain their authored step size. Non-90-degree angles look bad at block resolution. A [procedural object](/iris/17-procedural-objects) with stairs, slabs, buds, vines or other blocks that have a shape or a side only turns by quarters: its angle around Y goes to the nearest multiple of 90, and an X or Z axis that allows any other angle is ignored. Saved models turn by the angle you ask for. Turn rotation off with `"rotation": { "enabled": false }`. X and Z rotation are incompatible with `bottom: true`.

`mirror` flips objects left to right before they are turned. With `"mirror": "RANDOM"`, half of the placements use the mirror image, which doubles the number of shapes without a second file. The front stays in front. Leave it at `NONE` for objects with a sign, a banner pattern or anything else that has to read the right way round. It works for saved models and [procedural objects](/iris/17-procedural-objects).

```json
{ "place": ["ruins/chapel"], "mirror": "RANDOM" }
```

An omitted `scale` inherits the dimension's `allObjectScaleFactor`, which defaults to `1`. An explicit `scale` object replaces that default entirely, including `{ "size": 1 }` or `{}`. Use `{ "size": 1 }` to keep one placement at its saved size when the rest of the pack is scaled.

`allObjectScaleFactor` does not change the buildings of Iris structures.

```json
{ "scale": { "size": 1, "minimumScale": 0.75, "maximumScale": 1.25, "variations": 7, "interpolation": "TRILINEAR" } }
```

`size` is a fixed multiplier and overrides the range when it is not 1. With `size: 1` and a min/max spread, each placement uses one of `variations` evenly spaced sizes across the range. `interpolation` only matters when scaling up. `NONE` gives blocky output. `TRILINEAR` smooths it. `TRICUBIC` and `TRIHERMITE` provide additional smoothing.

At fractional sizes, each output block takes the material of the source block with the greatest volume overlap. A mushroom stem keeps its material where it occupies more of the resized block than the cap; organic stilts use the resulting bottom material.

`heightmap` replaces terrain height sampling with a noise generator, so the object seats against a virtual surface. Surface support still samples the real terrain.

## 6. Water, snow, and air pockets

**Water.** A surface placement whose anchor column is submerged is rejected unless you opt in.

```json
{ "underwater": true, "waterloggable": true, "isDolphinTarget": true }
```

`underwater: true` places on the floor of the sea, a river, a pond or a lake. The object has to fit into the depth there. A saved object is skipped where its top would reach the surface. A [procedural object](/iris/17-procedural-objects) with the mode `CENTER_HEIGHT` is looked at part by part, and at least one block of water stays over its highest block, up to three over a tall part. A house of a sunken town or the stern of a broken ship that would reach out of the water, lie buried in a slope or hang over an edge is left out, and nothing is placed where that would be more than half of the object. A placement with `separation` then draws again, up to eight times, so a shallow spot gets one of the lower variants. Turn on `forcePlace` for what stands out of the water on purpose. Structure placements invert this flag: `underwater: true` **allows** submerged starts, and `false` skips underwater columns. See [18 - Structures Overview](/iris/18-structures-overview#natural-placement).

`onwater: true` places on the fluid surface instead, for boats and docks, and only where the anchor column holds fluid; a dry anchor column is skipped.

`isDolphinTarget: true` combined with `underwater` marks placed storage chests as buried-treasure points of interest so dolphins swim players to them.

**Blocks that hold water.** Objects and structures take on the water they stand in. Below the surface, stairs, slabs, fences, trapdoors, chests, leaves and everything else that can be waterlogged is, except beside the air of a room that the object keeps dry. Above the surface the same blocks are dry, and seagrass, kelp, sea pickles and coral are left out. This holds for the sea, rivers, ponds and lakes at any height, and needs no setting. Water that belongs to the object, such as a basin on a tower, wets what is beside and below it. A block that is drawn with `waterlogged=true` and touches no water is dry. What water washes away, such as torches, flowers, rails and redstone dust, is left out below the surface, except in a room that the object keeps dry.

`waterloggable: true` decides what an object empties, for example with `bore`: below the surface the emptied space fills with water instead of air. `underwater` does the same.

**Snow.** `snow` caps the snow layer depth dripped over the top of every column the object writes.

```json
{ "snow": 0.5 }
```

The value scales to vanilla eight layers. Each column gets a random count from 0 to `floor(snow * 7)`, placed one block above the highest block that the placement wrote in that column. Schematic air and blocks skipped by placement rules do not raise the snow surface. Small values are effectively fixed. `snow: 0.1` is always a single layer.

**Air pockets and interiors.** By default the object only writes its own blocks. Terrain left standing inside a hollow object stays there.

```json
{ "bore": true, "boreExtendMaxY": 4, "boreExtendMinY": 0 }
```

`bore: true` clears the object's entire bounding box to air, including its rotation, translation, warp, and inversion. `boreExtendMaxY` and `boreExtendMinY` extend that box upward and downward. `smartBore: true` clears only the enclosed interior, so a house keeps its rooms clear without erasing the trees around it. Debug rendering affects only the current placement.

`smartBore` applies only to placements that enable it. Other placements of the same object retain the saved interior. Random block edits and snow depths reproduce for the same placement seed and settings, regardless of object loading or chunk generation order.

`meld: true` inverts the rule. The object only writes where a solid block already exists, which carves the object into terrain rather than adding to it. It is expensive. The placer samples the world per block.

`edit` rewrites materials at placement time, so one saved object can serve several biomes:

```json
{
  "edit": [
    { "find": [{ "block": "minecraft:oak_planks" }], "replace": { "palette": [{ "block": "minecraft:spruce_planks" }] }, "chance": 1, "exact": false }
  ]
}
```

A `chance: 1` rule whose `find` matches a block that does not exist on this Minecraft version also rescues the object from the version content gate, because the block is rewritten before it is ever written to the world. See [10. Content unavailable on this Minecraft version](#10-content-unavailable-on-this-minecraft-version).

`exact: false` matches on material alone. `exact: true` also compares the properties that the `find` entry names. The others may have any value, so `minecraft:vault[ominous=true]` finds an ominous vault whichever way it faces. When the replacement is the *same* material as the matched block, the block takes the properties the palette entry names and keeps the others, such as its facing. A different material replaces outright and clears saved block-entity data unless the replacement supplies its own. `chance` is rolled once per rule per block.

`warp` displaces each block X and Z through a noise field, so a rigid object ripples like a flag. The displacement range is `+/- multiplier / 2` and is truncated to whole blocks. The default `multiplier: 1` gives at most a one-block jitter. Raise `multiplier` for a warp you can actually see.

```json
{ "warp": { "style": "SIMPLEX", "zoom": 0.4, "multiplier": 6 } }
```

## 7. Loot, markers, and saplings

**Loot.** Two arrays attach loot tables to container blocks inside the placed object. Only storage chests receive them.

```json
{
  "loot": [
    { "name": "global-treasure", "filter": [{ "block": "minecraft:chest" }], "exact": false, "weight": 3 },
    { "name": "global-tools", "weight": 1 }
  ],
  "vanillaLoot": [
    { "name": "minecraft:chests/simple_dungeon", "weight": 1 }
  ],
  "overrideGlobalLoot": false
}
```

`loot[].name` is a key under the pack `loot/` folder. `vanillaLoot[].name` is a vanilla or datapack loot-table key. For each chest, an `exact: true` full block-data match wins over a material match, which wins over an entry with no `filter` at all. Among the survivors one table is picked by `weight`. `overrideGlobalLoot: true` makes the placement table the only one, suppressing dimension, region, and biome loot for the containers it matched. An unresolvable name logs `Couldn't find loot table <name>` and is skipped.

Iris fills storage chests after generation. Separately, a chest saved into the `.iob` with a vanilla loot table already on it keeps that table ([19 - Objects](/iris/19-objects)).

**Markers.** Placements have no entity field. `markers[]` tags matching blocks with a marker resource. The marker carries the spawners.

```json
{
  "markers": [
    { "mark": [{ "block": "minecraft:mossy_cobblestone" }], "marker": "camp-spawns", "maximumMarkers": 4, "exact": false }
  ]
}
```

Candidate blocks are shuffled, so which ones get marked varies per placement. `maximumMarkers` (default 8, hard max 16) caps the count. `markers/camp-spawns.json` lists the spawner resources. Its `emptyAbove` (default true) requires two air blocks above the marked block inside the object.

**Saplings.** When a sapling grows, Iris looks at the placements of the biome, in `objects` and in `proceduralObjects.recipes`, for one whose `trees[]` matches the grown tree type and the sapling square size. It falls back to those of the region if the biome had no match. It picks one and stamps it. When the picked object cannot be placed there, the sapling stays and the growth is cancelled. A single placement can serve both natural generation and sapling override. See [17b - Procedural Trees](/iris/17b-procedural-trees#replace-grown-saplings).

## 8. Reference

### Frequency

| Field | Default | Effect |
|---|---|---|
| `place` | required | Object keys to stamp. One is picked at random per attempt, with no weighting |
| `chance` | `1` | Probability that the entry runs in a given chunk |
| `chanceStyle` | unset | Noise multiplier for the chance |
| `separation` | `0` | Minimum distance in blocks between origins, up to 128, counted apart on the surface and in caves. Positive values override both density fields |
| `density` | `1` | Stamp attempts once the entry runs, each at its own random column with its own random object |
| `densityStyle` | unset | Noise-driven attempt count that supersedes `density`. Class defaults are 16 to 32 |

### Scope and rejection

| Field | Default | Effect |
|---|---|---|
| `carvingSupport` | `SURFACE_ONLY` | Whether the entry runs on the terrain surface, inside carved space, or in both passes |
| `caveAnchorMode` | `PROFILE_DEFAULT` | Which carved cells qualify: floor, ceiling, open middle, anything, or whatever the cave profile says |
| `headroom` | `min` 1, `max` 256 | How high the cave must be at the anchor, in open blocks from floor to ceiling. Water and lava count as open. `256` as `max` means no upper limit. Surface placements ignore it |
| `clamp` | `-2048` / `2048` | Height band the resolved object must fit inside, in engine-internal Y |
| `slopeCondition` | `0` / `10` | Terrain steepness window. The default pair disables the check outright |
| `forbiddenCollisions` | `[]` | Object keys already in the world that veto this placement when they fall inside its bounding box |
| `allowedCollisions` | `[]` | Keys exempted from the veto above |
| `groundWhitelist` | `[]` | Block IDs, block states or `#` tags the object may rest on. Empty allows any block. See [Ground filter](#ground-filter) |
| `groundBlacklist` | `[]` | Block IDs, block states or `#` tags the object may not rest on. Wins over the whitelist |
| `groundFilterFootprint` | `false` | Checks the ground under every column the object covers, or its warped blocks land on, instead of only under the origin |
| `requireSurfaceSupport` | `true` | Whether to refuse to bridge or roof a carved opening |
| `surfaceSupportBuffer` | `2` (0..16) | How far past the footprint the ground must stay solid and un-carved |
| `surfaceSupportDepth` | `2` (1..16) | How thick that un-carved ground must be under each column |
| `forcePlace` | `false` | Skips every gate above except the ground filter, plus the water exclusion, the flat-water rule, the block rule for water and the bedrock guard. Never skips the native-structure veto |
| `heightmap` | unset | Substitutes a noise field for terrain height when resolving Y |

### Terrain fit

| Field | Default | Effect |
|---|---|---|
| `mode` | `CENTER_HEIGHT` | How Y is chosen and whether the terrain moves. See section 5 |
| `translate` | `0,0,0` | Post-rotation offset. `y: -1` is the usual fix for clutter riding on grass. With `FLOATING`, `y` is the height above the bottom of the world |
| `translate.yRandom` | `0` | Random vertical spread per placement, downward if negative |
| `rotation` | Y free, 90 degree steps | Random orientation per placement |
| `mirror` | `NONE` | `RANDOM` flips half of the placements left to right |
| `rotateTowardsSlope` | `false` | Turns the object to face downhill, in 90 degree steps |
| `scale` | Dimension factor | An explicit scale overrides `allObjectScaleFactor`. A min/max spread offers `variations` evenly spaced sizes |
| `bottom` | `false` | On explicit-Y paths (cave, structure, sapling), seats the object bottom-up instead of centered |
| `fromBottom` | `false` | Anchors near the world floor. Avoid it |
| `warp` | flat | Noise displacement of each block X and Z. Inert until `multiplier` is raised |

### Terrain interaction

| Field | Default | Effect |
|---|---|---|
| `bore` | `false` | Empties the whole bounding cuboid before writing |
| `boreExtendMaxY` / `boreExtendMinY` | `0` | Grows that emptied box upward and downward |
| `smartBore` | `false` | Clears only the object's enclosed interior for this placement |
| `meld` | `false` | Writes only where solid terrain already exists, carving the object in rather than adding it |
| `edit` | `[]` | Material find-and-replace applied as the object is written |
| `snow` | `0` | Depth cap for a snow dusting laid over the object top blocks |
| `underwater` | `false` | Ignores the water surface and seats on the sea, river, pond or lake floor. Skips spots where the object does not fit under the water |
| `onwater` | `false` | Seats on the fluid surface instead of the floor |
| `waterloggable` | `false` | Fills what the object empties below the surface with water instead of air |
| `isDolphinTarget` | `false` | With `underwater`, registers placed chests as buried treasure for dolphins |

### `stiltSettings`

| Field | Default | Effect |
|---|---|---|
| `yMax` | `0` | Caps how far a leg extends before `yRand` and `overStilt` apply. `0` sets no cap |
| `yRand` | `0` | Makes each leg shorter by chance, always by fewer blocks than this value. Keep it at or below `overStilt`, so that every leg reaches the ground |
| `overStilt` | `0` | Pushes every leg this much further under the surface. Use it with the `FAST_` modes |
| `exclude` | `[]` | Additional material keys that must never become support columns, such as `["minecraft:calcite"]`. Containers and block entities are always excluded |
| `palette` | unset | Material for the legs. Without it Iris repeats the object bottom block and swaps grass-family blocks for dirt |
| `organicMaxScan` | `48` | How far `ORGANIC_STILT` and `CEILING_HANG` search for ground. In caves the object may move at least 16 blocks to seat, and filler never exceeds this value or 8 blocks |
| `organicJitter` | `3` | Random shortening per column that cannot reach ground, so the underside is ragged instead of a flat disc |
| `organicScratch` | `0.55` | Fraction of the deepest part of such a column where it can randomly end early, for a broken, rooty tip |

### `vacuumSettings`

| Field | Default | Effect |
|---|---|---|
| `radius` | `0` (mode default: 12 / 20 high / 8 fast) | How far past the footprint the terrain is bent before returning to its natural height |
| `falloff` | `2.0` | Shape of that blend: 1 is a straight cone, 2 a gentle bowl, higher stays flat near the object then drops sharply |
| `organicJitter` | `4` | Per-column wobble in the meeting edge, for `VACUUM_ORGANIC` |
| `waveAmplitude` | `3` | Height of the rolling wave in `VACUUM_WAVY`. 0 removes it |
| `waveScale` | `5.0` | Tightness of that wave. Wavelength is roughly `100 / waveScale` blocks |

### `mode` values

| Mode | In-world result |
|---|---|
| `CENTER_HEIGHT` | One height sample under the middle carries the whole object, cheap and correct on flat ground. Procedural objects rest on the ground under their own feet |
| `MAX_HEIGHT` / `FAST_MAX_HEIGHT` | Nothing gets buried, but the object hangs off the downhill side of cliffs |
| `MIN_HEIGHT` / `FAST_MIN_HEIGHT` | Nothing overhangs, but slopes swallow the uphill side |
| `PAINT` | Follows a connected nearby surface, allowing up to four blocks of height change per step and clipping columns beyond cliffs |
| `STILT` / `FAST_STILT` | Highest-point seating with legs dropped to the ground under every bottom block |
| `MIN_STILT` / `FAST_MIN_STILT` | Lowest-point seating with the same legs |
| `CENTER_STILT` | Center seating with legs. The cheapest stilt worth using |
| `ERODE_STILT` | Legs taper away from the centroid and break up near the tips, like eroded rock |
| `ORGANIC_STILT` | Object moves down to touch the cave floor. Gaps of up to 8 blocks close with rock, longer drops get a ragged rock root, never ore or flora |
| `CEILING_HANG` | Object is flipped, blocks included, and moved up to touch the cave roof. Gaps follow the same rock rules as `ORGANIC_STILT` |
| `VACUUM` | Terrain around the object is pulled up or cut down to meet its base, easing back out to radius 12 |
| `VACUUM_HIGH` | Same, blended out to radius 20 for the smoothest transition |
| `VACUUM_FAST` | Same at radius 8 with every other column sampled, for bulk use |
| `VACUUM_ORGANIC` | Same with a per-column jittered edge, so the bowl reads as natural ground |
| `VACUUM_WAVY` | Same with a smooth wave rolling across the slope, flat under the object and at the rim |
| `FLOATING` | Placed in mid-air at a height above the bottom of the world. Terrain, water, cave, and support checks all skipped |
| `STRUCTURE_PIECE` | Reserved for structures; do not use in `objects[]` |

## 9. Worked examples

Rare surface camp:

```json
{
  "place": ["clutter/camp1"],
  "chance": 0.00175,
  "rotation": { "enabled": true, "yAxis": { "enabled": true, "min": 0, "max": 270, "interval": 90 } }
}
```

Pine forest, kept off the steep ground and lightly dusted:

```json
{
  "place": ["trees/spruce/pine1", "trees/spruce/pine2", "trees/spruce/pine3"],
  "chance": 0.6,
  "density": 1,
  "slopeCondition": { "maximumSlope": 2 },
  "rotation": { "enabled": true, "yAxis": { "enabled": true, "interval": 90, "min": 0, "max": 270 } },
  "snow": 0.1
}
```

Ruins on stilts with loot:

```json
{
  "place": ["structures/ruin-small-a", "structures/ruin-small-b"],
  "chance": 0.08,
  "density": 2,
  "mode": "CENTER_STILT",
  "stiltSettings": { "yMax": 4, "yRand": 2, "overStilt": 2 },
  "translate": { "y": -1 },
  "slopeCondition": { "maximumSlope": 3 },
  "loot": [
    { "name": "global-treasure", "filter": [{ "block": "minecraft:chest" }], "weight": 2 },
    { "name": "global-clutter", "weight": 1 }
  ]
}
```

Cave floor clutter:

```json
{
  "place": ["clutter/stoneclutt4", "clutter/stoneclutt5"],
  "chance": 0.21,
  "density": 6,
  "carvingSupport": "CARVING_ONLY",
  "caveAnchorMode": "PROFILE_DEFAULT",
  "translate": { "y": -1 },
  "bottom": true,
  "forcePlace": true,
  "scale": { "size": 0.75 }
}
```

Ground-hugging mushroom carpet:

```json
{
  "place": ["trees/mushroom/mushclut1", "trees/mushroom/mushclut2"],
  "chance": 0.15,
  "density": 2,
  "mode": "PAINT",
  "translate": { "y": -1 },
  "rotation": { "enabled": true, "yAxis": { "enabled": true, "min": 0, "max": 270, "interval": 90 } }
}
```

## 10. Content unavailable on this Minecraft version

A `.iob` saved on a newer Minecraft can contain blocks an older server does not have. Iris reads only the object palette header when it builds a placement's pool, checks every key against the live registry, and decides per object per placement. There are no version fields; see [25 - Pack Management](/iris/25-pack-management) for the gate, the startup listing, and `/iris pack compat`.

| Situation | Result |
|-----------|--------|
| An object palette needs a block the server does not have | That object is dropped from **this placement's** `place` pool. The same object stays in another placement whose rules do cover the block |
| An `edit` rule type-replaces the missing block with `chance: 1` and a matching `find` | The block never reaches the world, so the object stays in the pool |
| A dimension `blockFallbacks` entry or a per-entry `backup` covers the block | The object stays in the pool and generates with the substitute |
| An `edit` `replace` palette entry needs a missing block | The whole placement is excluded, every object in it included. The owning biome, region, or dimension keeps generating |
| A block only appears on the `find` side of an `edit` rule, or in a `markers[].mark` list | Nothing happens. Both lists only select blocks that already exist in the object; a block that cannot exist matches nothing |
| Dropping objects empties the `place` pool | The placement is excluded and skipped entirely |

The decision is made once when the pool is first built, and again when a studio world hotloads. An `edit` rule with `chance` below 1 does not save an object, because the missing block would still be written on the rolls that fail. `exact: true` only saves it when the rule actually matches the saved block state. A dropped object is reported once per missing palette key (`dropped object <key> at <placement> place[<index>]`), so every fallback it would need is visible at once; a kept object produces no finding, and two placements that list the same single object share one report line. The placement itself keeps its position in the owning `objects` list, so the other placements in that biome or region roll their chances exactly as before.
