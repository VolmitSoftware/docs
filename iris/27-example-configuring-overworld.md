---
title: "Example - Configuring Overworld"
description: "Iris documentation: Example - Configuring Overworld"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Copy the built-in `overworld` pack, add a meadow biome, and create a world from your edited pack.

Prerequisites: the `overworld` pack installed and validating, operator access on Bukkit or gamemaster on a mod loader, the keys `my-overworld`, `overworld-test` and `tutorial/meadow` unused, and the fork under source control or backed up.

## Where everything lives before you start

| Platform | Authoritative packs root |
|----------|--------------------------|
| Paper / Purpur / Leaf / Folia / Canvas / Spigot | `plugins/Iris/packs/overworld/` |
| Fabric / Forge / NeoForge | `config/irisworldgen/packs/overworld/` |

A world created from a pack stores its first immutable epoch under `<dimensionRoot>/iris/generation/` and generates from that, never from the global `packs/` tree. Later updates add epochs instead of replacing them. A [studio world](/iris/25-pack-management#studio-worlds) runs directly off `packs/<key>/`, so use one while you edit.

Iris does not download packs at startup. `/iris download pack=overworld` installs the latest stable Overworld release ZIP into `packs/`; restart afterwards before you open a studio world or create a world.

The pack shape:

```
overworld/
  dimensions/overworld.json      # root dimension, load key: overworld
  regions/*.json                 # frozen, hot, temperate, tropical, ...
  biomes/<folder>/*.json         # temperate/, hot/, carving/, vanilla/, ...
  generators/*.json              # plain, woodland, mountain, rare-hills, ...
  loot/...                       # global-clutter, temperate/food, ...
  objects/...                    # .iob schematics
  procedural/...                 # recipes: trees/, buildings/, ruins/, ...
  caves/noise/, caves/shapes/    # cave profiles and designs
  structures/generated/...       # towns, castles, dungeons, ...
  snippet/<type>/...             # decorator/, object-placer/, biome-palette/, ...
```

## 1. Fork the pack

Make the fork in [Iris Studio](/iris/studio), in the browser or in the desktop app:

1. Pack the folder `packs/overworld/` of your server into a ZIP file. In Studio, click **Open ZIP** on the start page and choose the file. Studio works on a copy, so the pack on the server stays as it is.
2. Open **Pack** and click **Dimension**. Click **Manage resource**, the three dots at the top right, type `my-overworld` into **Name** and click **Rename**. The file of the dimension is now `dimensions/my-overworld.json`.
3. Click **Export dimension** at the bottom right, then **Save ZIP**. The ZIP holds a folder with the name of the dimension.
4. Stop the server, unpack the ZIP into the packs root and start the server again. The dimension has to be at `packs/my-overworld/dimensions/my-overworld.json`.

Then validate and open:

- Bukkit: `/iris pack validate pack=my-overworld`, then `/iris studio open my-overworld seed=1337`
- Modded: `/iris pack validate my-overworld`, then `/iris studio open my-overworld 1337`

If Iris asks for another restart before it opens the pack, restart the server and run `open` again.

Forking copies the whole tree under a new pack key so upstream Overworld updates cannot clobber your work, and a mistake is one folder deletion away from being undone. Create your worlds from the fork, not from `overworld`.

Expect a `my-overworld` folder next to `overworld` with the same structure, a loadable validation result, and a studio world identical to the bundled overworld.

## 2. Add the biome file

Save this complete biome as `packs/my-overworld/biomes/tutorial/meadow.json`:

```json
{
  "name": "Tutorial Meadow",
  "rarity": 1,
  "derivative": "minecraft:plains",
  "vanillaDerivative": "minecraft:plains",
  "layers": [
    {
      "minHeight": 1,
      "maxHeight": 1,
      "palette": [{ "block": "minecraft:grass_block" }]
    },
    {
      "minHeight": 3,
      "maxHeight": 3,
      "palette": [{ "block": "minecraft:dirt" }]
    }
  ],
  "generators": [
    { "generator": "plain", "min": 34, "max": 40 }
  ],
  "decorators": ["snippet/decorator/flowers/wildflowers"]
}
```

Each setting makes the biome easy to spot in the game:

- `generators` reuses the fork's existing `generators/plain.json`: wide level shelves from the `PLATEAU` style, blended into the neighbors by a `ROUND` interpolator. The band is `min` 34 and `max` 40, where the bundled plains use 7 to 23. Both numbers count from `fluidHeight`, which the overworld sets to 50, so this meadow lies between Y 84 and 90 and ordinary plains between Y 57 and 73. The height difference makes it visible from a distance.
- `layers` are **thicknesses**, not Y coordinates: one block of grass over three blocks of dirt, with the dimension rock palette filling everything below.
- `decorators` uses a snippet reference. Any field whose type is a snippet type accepts the string form `snippet/<type>/<name>`, and the fork already contains `snippet/decorator/flowers/wildflowers.json`.
- `rarity` 1 makes it as common as the region's other biomes so you do not have to search for it later.

Do not copy this file into the original `overworld` folder.

You can also [connect Iris Studio](/iris/studio/70-connect-server) to the server and edit the fork there. Studio lists the generators of the pack and marks a wrong key at once.

## 3. Attach it and focus on it

Append `"tutorial/meadow"` to `landBiomes` in `regions/temperate.json`. Then merge these two fields into the existing object in `dimensions/my-overworld.json`:

```json
{
  "focusRegion": "temperate",
  "focus": "tutorial/meadow"
}
```

These are field excerpts. Merge them into the existing files; do not replace either file with the fragment. Validate again after both edits.

**A biome file that no region lists never generates.** `/iris pack validate` names such a file. `regions/temperate.json` already carries 30 land biomes, so a new one is hard to find by flying around. The two focus fields force the entire world to that region and biome, so you can check the biome first and its frequency later.

## 4. Preview the biome

Generate untouched chunks in the studio world and run `/iris what region` and `/iris what biome`. Expect region `Temperate`, biome `Tutorial Meadow`, a grass-over-dirt surface, terrain visibly higher than the surrounding bundled plains, wildflower decoration, and no missing-key errors.

## 5. Create a world

1. Remove `focus` and `focusRegion` from the dimension.
2. Close the studio world with `/iris studio close`.
3. Create: Bukkit `/iris create name=overworld-test type=my-overworld seed=1337`, modded `/iris create overworld-test my-overworld 1337`.
4. Teleport: Bukkit `/iris tp overworld-test`, modded `/iris tp irisworldgen:overworld-test`.
5. Locate the biome with `/iris find biome tutorial/meadow`.

## 6. Share the pack

Open the pack in [Iris Studio](/iris/studio/45-check-export). **Save ZIP** gives people a pack they can edit further, and **Compile .iris** in the desktop app makes one `.iris` file. **Remove unused files** leaves out the files that no dimension uses.

## What the bundled dimension actually sets

From `dimensions/overworld.json`:

| Field | Default value | Why it matters when you edit |
|-------|----------------|------------------------------|
| `name` / `version` | `"Overworld"` / `4023` | Bump `version` on your fork so pack generations stay distinguishable |
| `dimensionHeight` | `min` -256, `max` 512 | 768 blocks tall. Contract field. Do not change it on a fork that already has worlds |
| `logicalHeight` | `512` | Contract field |
| `fluidHeight` | `50` | World Y of sea level, and the baseline every biome generator band is measured from. Change it and every biome's apparent height moves |
| `environment` | `NORMAL` | Contract field |
| `landChance` | `0.69` | Land-heavy world |
| `regionZoom` | `16.15` | Continent-sized climate regions |
| `regions` | `frozen`, `hot`, `terralost`, `mushroom`, `forests`, `tundra`, `magnetics`, `temperate`, `estranged`, `tropical`, `swamp`, `prismatics`, `fallen-lands` | The thirteen climate regions your biome must be attached to one of |
| `loot` | mode `FALLBACK`, tables `["global-clutter"]` | Fallback only. Objects that declare their own loot keep it |
| `preventLeafDecay` | `true` | Custom trees keep their canopies |
| `useMantle` / `carvingEnabled` / `decorate` | `true` | All content passes on |
| `caves` | `noise/dimension`, `shapes/passages/crossings` | Default noise profile and tunnels |
| `carving` | one Deep Dark band at world Y -250 to -175 with nested child areas | Cave biomes for one depth |
| `mode` | `{ "type": "OVERWORLD" }` | Runs every generation feature |

Also present: region/continental/biome noise styles, 11 noise ores that form the bedrock and stone bands, 33 dimension deposits, the `hydrology` block with its `water` and `lava` fluid profiles ([36 - Hydrology](/iris/36-rivers)), and a large body of per-biome tuning. The generators of flat and gentle land set `surfaceDetail: 0`, which removes bumps of one or two blocks; mirror a change of it into the paired Underworld generators if you fork both.

Ore passes set `surfaceReplaceableBlocks` to `minecraft:stone`, so buried and cave-wall candidates keep their full host lists but an exterior terrain-surface candidate cannot replace soil, themed stone, glass, ice, or decorative strata. A biome can widen that with `surfaceOreReplaceableBlocks`: `["minecraft:stone", "minecraft:sand"]` permits sand exposure in that biome only.

The Underworld pack mirrors the Overworld's terrain and cave shapes at the same seed with Nether-safe palettes, derivatives and object keys, and its own ore table. Per-biome content, including the frozen and magnetic formations, is listed in [44 - Biome Catalog](/iris/44-biome-catalog) and the per-biome pages under `/iris/biomes`.

Do not invent region or biome keys. List the directories under `regions/` and `biomes/` and use what is actually there.

## Reading the region and biome graph

`regions/temperate.json` is a representative region:

- `landBiomes`: 30 keys including `temperate/plains`, `temperate/oak-forest`, `temperate/pale-denmyre`, `mountain/plains`, `vanilla/cherry_grove`
- `shoreBiomes`: `temperate/shore/beach`, `temperate/shore/oak-beach`, `ocean/shore/beach`
- `seaBiomes`: `ocean/deep`, `temperate/sea/ocean`, `ocean/warm`, others
- `caveBiomes`: `carving/rocky-cavebiome`, `carving/moss`, `carving/sulfur`, `carving/drip` and `carving/chalk-gardens`, each with a weight
- `hydrologyPolicy`: rainfall `1.44`
- `loot`: mode `FALLBACK`, multiplier `0.5`, tables `temperate/clutter` and `temperate/food`
- Per-category zooms (`landBiomeZoom` 3.5, `seaBiomeZoom` 6, `shoreBiomeZoom` 0.15) and its own named noise profile and tunnel design in `caves`
- `structures`: 18 placements that scatter camps, towns, castles, crypts, dungeons and ruins

`biomes/temperate/plains.json` is a representative biome:

- `derivative` and `vanillaDerivative` are both `minecraft:plains`
- `generators` is `[{ "generator": "plain", "min": 7, "max": 23 }]`: 7 to 23 blocks above sea level
- `layers` is one block of grass over two blocks of dirt, then mixed bands of coarse dirt and stone. The dimension rock palette fills below
- `proceduralObjects.recipes` places [recipes](/iris/17-procedural-objects) such as `procedural/trees/temperate/field-oak` and `procedural/rocks/meadow/boulder-nest`, and rarely a tent camp or a broken cart
- `decorators` scatter grass and meadow flowers and add the shared snippets `snippet/decorator/plants/leaf-litter-veins-c0-25` and `snippet/decorator/shrubs/bush`. Grass and flowers use a `SIMPLEX` style, so they stand thicker in some places than in others. The `patchFill` of the grass is `0.45` and that of the flowers `0.25`, which makes the groups of flowers looser

`generators/plain.json` is the height source both that biome and your meadow use: a `PLATEAU` layer at zoom 3 with a trace of `SIMPLEX` on top, behind a `ROUND` interpolator at horizontal scale 52.

## Edit terrain and content

### Change sea level

Set `fluidHeight` in `dimensions/my-overworld.json`. Default `50`, in world Y, and every biome generator band is measured from it. Lowering it lowers the sea while leaving relative terrain heights intact; raising it drowns low biomes. Existing chunks are unchanged; a staged update blends the surface terrain of later chunks into the frozen edge, and their water is held back from the earlier chunks by a one-block earth wall.

### Change the water

Rivers, ponds and lakes come from `hydrology` in `dimensions/my-overworld.json` and from the `hydrologyPolicy` on the dimension, its regions and its biomes. To make one region wetter, raise `rainfall` and `pondDensity` in its policy. To keep a desert dry, set `"streams": "BLOCK"` and `"ponds": "BLOCK"` on it. To fill a biome's ponds and lakes with lava, and turn every stretch of stream or river that starts in the biome to lava, give it `"fluid": "lava"`; the dimension's `hydrology.fluids` defines that profile, and streams that start elsewhere keep their fluid while they cross the biome. The dimension's `hydrology.climate` splits the land into wet and dry zones: raise `dryness` to dry out more of the land, raise `style.zoom` for larger zones, set `"climateZones": false` on a biome that keeps its own streams and ponds in every zone, and give a swamp `"wetness": {"min": 0.7}` to keep it wet inside dry zones. Hydrology plans are stored per world, keyed by the seed, the whole pack content, the world height, the generator version and the hydrology settings; any edit to the pack rebuilds them, and chunks generated earlier keep their water. See [36 - Hydrology](/iris/36-rivers) and [36b - Hydrology Policy](/iris/36b-river-policy).

### Add a biome to a region

1. Create `biomes/temperate/my-biome.json` with at least `name`, `derivative`, `layers`, and `generators` ([26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension), [13 - Biomes](/iris/13-biomes)).
2. Append `"temperate/my-biome"` to the appropriate list in `regions/temperate.json`: `landBiomes`, `seaBiomes`, `shoreBiomes`, or `caveBiomes`.
3. Hotload, then sample with `/iris what biome` and `/iris find biome`.

Region lists must match real biome load keys. A key that does not resolve is a blocking validation error. A biome file that no region lists is silently dead.

### Change plains height

Edit `generators` `min`/`max` on `biomes/temperate/plains.json` to affect only that biome, or edit `generators/plain.json` to affect every biome that references `plain`, which is a lot of them. Prefer the biome-level change unless you mean the global one.

### Loot

- Dimension fallback: `dimensions/overworld.json` → `loot.tables`
- Region: `regions/temperate.json` → `loot`
- Tables live under `loot/` (`global-clutter`, `global-treasure`, `temperate/food`, …)

Mode `FALLBACK` only supplies tables when the object itself declared none. `ADD` stacks onto the parent scopes. `CLEAR` and `REPLACE` drop them.

### Decorators via snippets

Reuse `snippet/decorator/**` by string reference as in [24 - Snippets](/iris/24-pack-mods-snippets). Existing examples: `biomes/vanilla/old_growth_birch_forest.json` and `biomes/temperate/plains.json`.

### Entities and spawners

Ordinary mobs follow the native biome spawn tables. Structures of the pack bring their own inhabitants. To add custom encounters, create `entities/<key>.json` and `spawners/<key>.json`, then attach spawner keys to a dimension, region, biome, or object marker. See [23b - Entities & Spawners](/iris/23b-entities-spawners) and [23c - Markers](/iris/23c-markers).

## Pushing changes into an existing world

World creation records the first pack epoch. Changing `packs/` does **not** update an existing world until you stage the pack for it.

```
/iris dev update-world world=<world> pack=my-overworld confirm=true
```

Without `confirm=true` it prints the warning and does nothing. With it, Iris stages the pack and [restarts the server](/iris/06-worlds-lifecycle#update-a-worlds-pack), which puts the pack into effect. Existing chunks keep their blocks, and new chunks use the updated pack. **Back up the complete dimension root, including `iris/generation/`, first.**

On Fabric, Forge, and NeoForge use `/iris world update <dimension> my-overworld`, which stages the same transition and keeps the current runtime active until restart.

| Goal | Approach |
|------|----------|
| Try out edits | A studio world of the pack in `packs/` |
| Deploy pack changes into an existing survival world | Back up, then `update-world … confirm=true` |
| One generation era with no historical transition | New world from the updated pack |
| Experimental or partial changes | Fork the pack, as in [step 1](#1-fork-the-pack) |

An in-place update cannot change the seed, `dimensionHeight`, `logicalHeight`, `environment`, coordinate scale, dimension type, or dimension file key. Iris rejects a candidate that changes that world contract.

## Validation and export

| Task | How |
|------|---------|
| Validate | Bukkit `/iris pack validate pack=my-overworld`. Modded `/iris pack validate my-overworld` |
| Save the pack as a ZIP or an `.iris` file | [Iris Studio](/iris/studio/45-check-export) |
| Version stamp | The dimension `version` field. The bundled pack uses large integers such as `4023` |

## Cross-links

- Minimal greenfield pack: [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension)
- Dimension field reference: [11 - Dimensions](/iris/11-dimensions)
- Commands and permissions: [04 - Commands & Permissions](/iris/04-commands-permissions)
- Studio worlds, download, validate, update: [25 - Pack Management](/iris/25-pack-management)

Related:

- [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [06 - Worlds & Lifecycle](/iris/06-worlds-lifecycle)
- [11 - Dimensions](/iris/11-dimensions)
- [12 - Regions](/iris/12-regions)
- [13 - Biomes](/iris/13-biomes)
- [14 - Generators & Noise](/iris/14-generators-noise)
- [23 - Loot](/iris/23-loot)
- [23b - Entities & Spawners](/iris/23b-entities-spawners)
- [23c - Markers](/iris/23c-markers)
- [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough)
- [44 - Biome Catalog](/iris/44-biome-catalog)
- [24 - Snippets](/iris/24-pack-mods-snippets)
- [25 - Pack Management](/iris/25-pack-management)
- [04 - Commands & Permissions](/iris/04-commands-permissions)
- [02 - Getting Started](/iris/02-getting-started)
