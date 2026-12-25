---
title: "Snippets"
description: "Reuse palettes, decorators, noise styles, and other JSON definitions across an Iris pack."
published: true
date: 2026-12-25T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Snippets let you reuse nested JSON values by referencing files under `snippet/<type>/`. Supported fields accept an inline object or a snippet path.

## Reusing a definition

A decorator, noise style, or palette used in several places can live in one snippet file. Each reference uses the same definition, so you only need to edit it once.

In a [studio world](/iris/25-pack-management#studio-worlds), saved edits apply to new chunks. Production worlds require the [pack update workflow](/iris/25-pack-management#stage-a-production-world-update).

## Walkthrough: share a palette across biomes

The goal is one decorator definition placing wildflowers in several biomes, with a single file to edit. Prerequisites: a validating pack and a biome that already generates.

**1. Write the snippet.** The folder name must match the field's snippet type. A decorator field wants `snippet/decorator/`. Save `snippet/decorator/tutorial-wildflowers.json`:

```json
{
  "chance": 0.08,
  "style": {
    "style": "SIMPLEX",
    "zoom": 1.25,
    "exponent": 2.5
  },
  "slopeCondition": { "maximumSlope": 4 },
  "palette": [
    { "block": "minecraft:dandelion", "weight": 2 },
    { "block": "minecraft:poppy", "weight": 1 },
    { "block": "minecraft:air", "weight": 4 }
  ]
}
```

**2. Reference it.** In the biome, replace the inline decorator with the path. No `.json` suffix:

```json
{
  "decorators": ["snippet/decorator/tutorial-wildflowers"]
}
```

**3. Validate the pack.** If the snippet cannot load, compare the reported path with the file on disk.

**4. Reuse the snippet.** Add the same path to another biome's `decorators` list. Changes to the snippet apply to every reference after hotload, in newly generated chunks.

In [Iris Studio](/iris/studio), a field that takes a snippet lists the snippets of that type in your pack.

## Reference format

Use `snippet/<type>/<name>` without `.json`, matching the field's type in the table below. The file belongs at `<pack>/snippet/<type>/<name>.json`. The folder is singular `snippet/`.

References must begin with `snippet/`. Use the correct type: `snippet/style/bedrock` in a decorator field looks for `snippet/decorator/style/bedrock.json`, not the style file. Missing or incorrect references leave the field without a value.

Subfolders are allowed, using `/` in the reference. Dots remain part of the key: `snippet/style/hills.v2/soft.json` is referenced as `snippet/style/hills.v2/soft`. A snippet can contain further snippet references in its nested fields.

### Disk layout

```
pack/
  snippet/
    decorator/
      bush.json
      dry_grass.json
      forest/
        fern.json
    style/
      bedrock.json
      deepslate.json
```

The folder is singular `snippet/`, not `snippets/`. Type folder names must match the table below exactly.

### Overworld usage

The dimension lists its deposits as snippets:

```json
{
  "deposits": [
    "snippet/deposit/stone/granite",
    "snippet/deposit/stone/andesite"
  ]
}
```

`snippet/deposit/stone/granite.json`:

```json
{
  "minHeight": 19,
  "maxHeight": 390,
  "minPerChunk": 1,
  "maxPerChunk": 8,
  "minSize": 25,
  "maxSize": 25,
  "varience": 2,
  "palette": [{ "block": "minecraft:granite" }]
}
```

Biome decorator lists take snippet strings as array elements, mixed freely with inline objects:

```json
{
  "decorators": [
    "snippet/decorator/flowers/wildflowers",
    "snippet/decorator/shrubs/bush",
    { "chance": 0.01, "palette": [{ "block": "minecraft:sweet_berry_bush" }] }
  ]
}
```

`biomes/temperate/plains.json` in the built-in Overworld uses the same pattern, mixing inline grass decorators with the shared `flowers/meadow-mix-c0-004`, `plants/leaf-litter` and `shrubs/bush` snippets.

A snippet file can also hold a list. Referenced from inside a list, it stands for all of its entries. Two structures can share one list of houses this way:

```json
[
  {"place": ["procedural/buildings/cottage"], "weight": 5},
  {"place": ["procedural/buildings/watchtower"], "max": 1}
]
```

Saved as `snippet/layout-piece/village.json`, it is used as `"buildings": ["snippet/layout-piece/village"]`.

## When to use a snippet

Use a snippet when the same value appears in several places and should change in lockstep. The bundled Overworld pack uses them for decorators, object placements and palettes shared by many biomes, for ore deposits, and for the houses, rooms and fields of its towns.

Inline JSON is simpler for a value used once. Validate the pack after adding or moving snippet files.

## Share a pack with snippets

When you share a pack, share its `snippet/` folder too. Every export of [Iris Studio](/iris/studio/45-check-export) contains the whole folder, and the references in your files stay as they are.

## Snippet type names

Each value is the folder name under `snippet/` and the required prefix for references to that field.

| Snippet type | Content |
|---------------|-------|
| `attribute-modifier` | Attribute modifier |
| `axis-rotation` | Axis rotation clamp |
| `biome-palette` | Biome palette layer |
| `biome-injector` | Biomes that a pack mod adds to regions |
| `biome-replacer` | Biomes that a pack mod exchanges |
| `block-drops` | Block drops |
| `cave-field-module` | Cave field module |
| `cave-profile` | Cave profile |
| `command` | Command |
| `command-registry` | Command registry |
| `custom-biome` | Biome custom |
| `custom-biome-particle` | Biome custom particle |
| `custom-biome-spawn` | Biome custom spawn |
| `decorator` | Decorator |
| `deposit` | Deposit generator |
| `deposit-variant` | Deposit variant |
| `dimension-carving-entry` | Dimension carving entry |
| `dimension-mode` | Dimension mode |
| `dungeon-basin` | Pool or pit in the middle of a dungeon room |
| `dungeon-content` | What the rooms or corridors of a dungeon hold, see [21c - Generated Structures](/iris/21c-generated-structures#dungeons) |
| `dungeon-corridor` | Corridors of a dungeon |
| `dungeon-entrance` | Way into a dungeon |
| `dungeon-room` | Kind of room in a dungeon |
| `duration` | Duration |
| `effect` | Effect |
| `enchantment` | Enchantment |
| `entity-spawn` | Entity spawn |
| `expression-function` | Expression function |
| `expression-load` | Expression load |
| `floating-child-biome` | Floating child biomes |
| `generator` | Noise layer |
| `generator-layer` | Biome generator entry |
| `layout-fence` | Fence of a generated structure, see [21c - Generated Structures](/iris/21c-generated-structures) |
| `layout-piece` | Objects a generated structure may place |
| `layout-wall` | Defensive wall of a generated structure |
| `loot` | Loot |
| `loot-registry` | Loot reference |
| `noise-style-replacer` | Noise styles that a pack mod exchanges |
| `object-block-replacer` | Object replace |
| `object-limit` | Object limit |
| `object-loot` | Object loot |
| `object-marker` | Object marker |
| `object-placement-biome-injector` | Object placements that a pack mod adds to biomes |
| `object-placement-region-injector` | Object placements that a pack mod adds to regions |
| `object-placer` | Object placement |
| `object-replacer` | Objects that a pack mod exchanges |
| `object-rotator` | Object rotation |
| `object-scale` | Object scale |
| `object-translator` | Object translate |
| `object-vanilla-loot` | Object vanilla loot |
| `palette` | Material palette |
| `position-3d` | Position |
| `procedural-drawing` | Building or piece drawn by hand, see [17c - Procedural Buildings](/iris/17c-procedural-buildings#draw-a-building-by-hand) |
| `procedural-fixture` | Block with loot, a spawner, a sign or a marker, see [17 - Procedural Objects](/iris/17-procedural-objects) |
| `procedural-furniture` | Piece of furniture, see [17c - Procedural Buildings](/iris/17c-procedural-buildings) |
| `procedural-material` | Material of a recipe |
| `procedural-objects` | Procedural objects of a biome or region |
| `procedural-part` | Part of a recipe |
| `procedural-room` | Kind of room in a building |
| `procedural-theme` | Theme of a recipe or a generated structure |
| `range` | Range |
| `rate` | Rate |
| `region-replacer` | Regions that a pack mod exchanges |
| `shaped-style` | Shaped generator style |
| `slope-clip` | Slope clip |
| `stilt-settings` | Stilt settings |
| `style` | Generator style |
| `style-range` | Styled range |
| `subterrain-feature` | Underground rooms and passages, see [15b - Authored Subterrain Features](/iris/15b-subterrain-features) |
| `terrain-3d` | Volumetric terrain, see [47 - Volumetric Terrain](/iris/47-volumetric-terrain) |
| `time-block` | Time block |
| `town-field` | Field, pen, orchard or garden of a town |
| `town-road` | Road of a town |
| `tree` | Sapling replacement, see [17b - Procedural Trees](/iris/17b-procedural-trees#replace-grown-saplings) |
| `tree-settings` | Tree settings |
| `tree-size` | Tree size |
| `vacuum-settings` | Vacuum settings |

Whole-file resources (dimensions, regions, biomes, generators, loot tables, entities, spawners, markers, objects, and structures) are not snippet types. They already have their own folders and are referenced by key. Only nested field types appear above.

## Related commands

- Pack validation: `/iris pack validate`: see [25 - Pack Management](/iris/25-pack-management) and [04 - Commands & Permissions](/iris/04-commands-permissions).
- Studio worlds and hotload: [25 - Pack Management](/iris/25-pack-management#studio-worlds).

Related:

- [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [Iris Studio](/iris/studio)
- [11 - Dimensions](/iris/11-dimensions)
- [12 - Regions](/iris/12-regions)
- [13 - Biomes](/iris/13-biomes)
- [14 - Generators & Noise](/iris/14-generators-noise)
- [17 - Procedural Objects](/iris/17-procedural-objects)
- [20 - Object Placement](/iris/20-object-placement)
- [25 - Pack Management](/iris/25-pack-management)
- [47 - Volumetric Terrain](/iris/47-volumetric-terrain)
