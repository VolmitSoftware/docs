---
title: "Surfaces, Decorators & Deposits"
description: "Iris documentation: Surfaces, Decorators & Deposits"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Three systems dress the terrain once its shape exists. Biome `layers` decide what the top few blocks of each column are made of. The dimension `rockPalette` fills everything below. Decorators scatter a single block or stack on top of a surface: grass, flowers, cane, lily pads, cave vines. Deposits stamp shaped clumps of ore and stone into existing solid hosts.

The [Materials](/iris/studio/53-palettes) view of Iris Studio shows the layers of a biome as blocks. The settings list for the [surface](/iris/studio/settings/surface) has every key with its default and its limits.

## Material selection

Biome `layers` cover the terrain from the surface downward. Each layer starts where the preceding layer ends; these are depths, not absolute Y bands. Once the layers run out, underground ores can replace rock; otherwise the dimension `rockPalette` fills the remainder.

Below the fluid level but above terrain, `seaLayers` are measured down from the water surface, with the dimension `fluidPalette` as fallback. Noise ores with `generateSurface: true` take priority over both layers and fluid.

Deposits require solid host blocks and leave cave openings empty. Decorators require a suitable surface, so openings do not receive flowers across the gap.

Ore `chanceStyle` and palette fields use the current terrain seed. Generating another world or enabling cache warming does not change their placement for the same seed, pack, and Iris build.

A cold `derivative` tints grass and can freeze water. It does not stamp snow layers. Snow layers come from Iris decorators, object `snow`, or `importedFeatures.enabled` with `TOP_LAYER_MODIFICATION`. Iris `postProcessing` only paints slabs and walls. See [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).

## Layers on volumetric terrain

With biome [`terrain3D`](/iris/47-volumetric-terrain), air gaps stay empty and the layer stack restarts at each exposed solid floor. Ores cannot claim the skipped cells. The bottom two blocks of an overhang use `caveCeilingLayers`, or dimension rock when those layers are absent, while retaining the top two blocks of thin ledges.

Every exposed ledge with headroom above it gets the ordinary surface decorator; the underside of the span covering that gap gets the ceiling decorator. Slope clips and decorator `slopeCondition` are evaluated against the slope of the ledge they sit on rather than the column heightmap, so a steep upper cap does not make a flat lower ledge use steep-slope materials.

## Walkthrough: a surface, a flower scatter, and an ore vein

Start from the flat generator in [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension). Save this as `biomes/tutorial/surface-test.json`. List `tutorial/surface-test` in one region `landBiomes`. Set the dimension `focus` to the same key so it is the only biome generated.

```json
{
  "name": "Surface Test",
  "derivative": "minecraft:plains",
  "vanillaDerivative": "minecraft:plains",
  "generators": [
    { "generator": "flat", "min": 16, "max": 16 }
  ],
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
  "decorators": [
    {
      "chance": 0.05,
      "palette": [{ "block": "minecraft:dandelion" }]
    }
  ],
  "deposits": [
    {
      "minHeight": 0,
      "maxHeight": 96,
      "minSize": 3,
      "maxSize": 6,
      "minPerChunk": 1,
      "maxPerChunk": 2,
      "palette": [{ "block": "minecraft:coal_ore" }],
      "varience": 2
    }
  ]
}
```

1. Validate the pack and open a [studio world](/iris/25-pack-management#studio-worlds) on seed `1337`.
2. Generate fresh chunks and cut a cross-section. Success is exactly one grass block over three dirt blocks over stone. Dandelions scatter on the grass. Coal clumps appear only in the lower part of the column.
3. Remove `focus` to return to normal biome selection.

Keep the code spelling `varience`. It is the field name.

## Surfaces and material layers

### Biome-level fields

| Field | What it controls |
|-------|------------------|
| `layers` | The land column, top down. Grass, then dirt, then whatever. Stone below is the dimension `rockPalette` |
| `seaLayers` | The water column above the seafloor, indexed down from the water surface. Empty means plain fluid |
| `caveCeilingLayers` | Roof materials for caves and the undersides of volumetric overhangs |
| `slab` | Palette used by the post pass to soften single-block steps. An empty palette (the default) means no slabs |
| `wall` | Painted onto exposed vertical faces. The surface post pass skips shore biomes to preserve beach material; cave walls in shore biomes are still painted. Used twice: by the post pass on surface cliffs, and by the carve modifier on cave walls. An empty palette (the default) disables both |
| `lockLayers` | Switches to mesa banding, described below |
| `lockLayersMax` | Caps how many blocks deep the banded stack goes. Default `7` |

`layers` defaults to a single grass-block layer. `caveCeilingLayers` defaults to empty. Omitting it leaves carved ceiling blocks unchanged instead of introducing a surface material underground.

### Palette layer

Snippet key: `biome-palette`.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `palette` | block-entry array | grass block | Blocks this layer may use. With more than one entry, `style` and `zoom` decide which appears where. `weight` on an entry duplicates it in the pick list |
| `minHeight` | int 0..2032 | `1` | Thinnest this layer can be in any column |
| `maxHeight` | int 1..2032 | `1` | Thickest it can be. Iris noise-fits per column between the two, so unequal values give a wandering soil depth |
| `style` | generator style | `STATIC` | Picks between palette entries. `STATIC` scatters per block. Wispy or cellular styles produce visible patches of one material |
| `zoom` | double >= 0.0001 | `5` | Scale of that pick. Larger zoom means larger single-material patches |
| `slopeCondition` | slope condition | 0..10 | Where the slope is outside this range, the layer is **skipped entirely** for that column. It does not thin gradually. The block below takes over. Use it to strip grass off cliff faces |

The slope condition (snippet `slope-clip`) has `minimumSlope` (default `0`) and `maximumSlope` (default `10`). The defaults accept every slope. Slope is measured over a 3-block radius.

Surface and locked layers check `slopeCondition` before sampling thickness noise. `caveCeilingLayers` ignores `slopeCondition`. Cave roofs have no meaningful slope.

**`lockLayers` (mesa mode).** Bands are keyed to world height instead of depth below the surface, so they stay at fixed heights across the whole biome and line up horizontally into stripes. The stack repeats cyclically rather than running out, and `lockLayersMax` limits how deep the banded region goes before the rock palette takes over.

### Material palette

Snippet key: `palette`. The general-purpose weighted palette used for rock and fluid on the dimension, materials of [procedural objects](/iris/17-procedural-objects), and the roads, walls and floors of [generated structures](/iris/21c-generated-structures).

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `palette` | block-entry array | stone | The blocks. Each entry is repeated `weight` times in the pick list |
| `style` | generator style | `STATIC` | How the pick varies through space. Sampled in 3D, so a palette can band vertically as well as horizontally |
| `zoom` | double >= 0.0001 | `5` | Scale of that variation |

Dimension-level palettes:

| Field | Default | What it does |
|-------|---------|--------------|
| `rockPalette` | stone | Fills every land cell below the biome layer stack. Swap it for deepslate or a stone/granite/andesite blend to change the entire underground |
| `fluidPalette` | water | Ocean columns and cave aquifers when `allowFluid` is on. Each stretch of stream or river uses the `hydrology.fluids` profile of its tier, or the `hydrologyPolicy.fluid` of the area where it starts; ponds and lakes use `ponds.fluid` or the `hydrologyPolicy.fluid` of the area that holds their floor |

### Block data and reusable `blocks/*.json`

Block entries use the same format in palettes, decorators, deposits, drop filters, and object replacement rules. A vanilla id works with or without the `minecraft:` prefix. Custom providers accept native IDs such as `forest:amber_ore` or explicit IDs such as `itemsadder:forest/amber_ore`. Use the explicit form when multiple providers own the same native ID. See [28 - Integrations](/iris/28-integrations) for provider requirements and examples.

```json
{
  "block": "minecraft:oak_log",
  "weight": 2,
  "data": { "axis": "y" },
  "backup": { "block": "minecraft:spruce_log" },
  "debug": false
}
```

| Field | Default | What it does |
|-------|---------|--------------|
| `block` | `air` | A block id, or the load key of a file under `blocks/`. Required |
| `weight` | `1` (1–1000) | How many times this entry appears in the containing palette pick list. Weight 3 against weight 1 is a 3:1 split |
| `data` | `{}` | Block-state properties such as `axis`, `waterlogged`, `facing`, `half` |
| `backup` | `null` | The entry used when `block` does not exist on the running Minecraft version. Works on every platform and counts as a declared fallback, so the content still generates and the substitution is reported. Without one, and with no dimension `blockFallbacks` entry, the biome, decorator, deposit, or placement that owns the palette is excluded on that version |
| `debug` | `false` | Prints the resolved state to console when general debug logging is on. Use it when a palette silently produces air |
| `tileData` | `{}` | Block-entity payload, applied only when the resolved state actually has a tile entity |

A `backup` is resolved through the same chain as `block`: live registry, the blocks that Minecraft has renamed, dimension `blockFallbacks`, then this `backup`. A backup that is itself missing on the running server counts as missing. Content that requires an unavailable palette block is excluded from generation and listed by `/iris pack compat`. See [25 - Pack Management](/iris/25-pack-management) and [11 - Dimensions](/iris/11-dimensions).

Files under `blocks/<key>.json` use the same shape and act as reusable aliases. Reference one with `"block": "<key>"`. Properties on the referencing entry override properties from the alias. Aliases retain the resolved custom provider ID and inherited properties through each reference. Fractional property values retain their precision. Aliases may chain but must not form cycles.

`tileData` is read from the entry being placed. It does **not** inherit from a referenced alias. Put block-entity data on the referencing entry. For a spawner, `"data": { "entitySpawn": "minecraft:zombie" }` is the short form of `tileData.SpawnData.entity.id`. Invalid tile data, or tile data on a block with no tile entity, produces no payload rather than an error.

### Surface example

```json
{
"layers": [
  {
    "minHeight": 1,
    "maxHeight": 1,
    "palette": [{ "block": "minecraft:grass_block" }]
  },
  {
    "minHeight": 1,
    "maxHeight": 3,
    "palette": [
      { "block": "minecraft:dirt" },
      { "block": "minecraft:coarse_dirt" }
    ]
  }
],
"wall": {
  "palette": [
    { "block": "minecraft:stone" },
    { "block": "minecraft:andesite" }
  ]
}
}
```

## Decorators

Snippet key: `decorator`. Biome field: `decorators`. The dimension must have `decorate: true` (the default).

Terrain transition bands use the current biome’s decorators on the blended surfaces. Grass, flowers, and other small plants follow the resulting land and water levels. Volumetric ledges use their blended floors and ceilings. Configured chance, palette, support, slope, and water requirements still apply.

For the same world seed, pack, and Iris build, `style`, `variance`, and `heightVariance` produce the same patterns at the same coordinates. Chunk exploration order, parallel generation, and startup cache warming do not choose a different pattern. Floating islands use the same seeded decorator fields as other surfaces.

### How a decorator is chosen

Decorators are bucketed by `partOf`. Each bucket is evaluated independently per column. Within a bucket:

1. Every decorator reads its noise at that column and decides whether it wants to grow there. `STATIC` decides each block on its own. Any other style makes patches: plants stand closest where the noise is lowest, thin out toward the edge of the patch, and a few grow on their own between the patches. `patchFill` sets how close they stand in the middle. An expression or an image map is followed exactly, and the column passes when its value is at or below `chance`.
2. Among all decorators that want the column, **exactly one** is chosen, uniformly, seeded per column.

`chance` is the share of the ground a decorator takes. With `STATIC` it is the chance of every block. With any other style it is the share of that style's noise at or below the value, so it depends on the style: `SIMPLEX` at `0.3` takes about 14% of the ground, at `0.24` about 5%, and at `0.18` or below almost none. `patchFill` and `zoom` do not change how much ground is taken.

Two decorators in the same bucket compete rather than stacking. Decorators with the same style, zoom and number of palette entries (weights counted) also read the same noise, so their patches lie in the same places and they share the columns there. Give plants a `zoom` or `style` of their own when they should stand in different places.

### Where the block lands

The block is written one above the surface block (`height + 1`), and only into air. A palette entry carrying a `half` property is treated as a two-block plant. Both `height + 1` and `height + 2` must be air or nothing is placed.

By default the surface block must have a sturdy full up-face and satisfy the placed block platform support rule. For example, cactus accepts sand, red sand, or another cactus, but not stone. `forcePlace: true` skips that test entirely. `forceBlock` replaces the surface block with the given block first and implies `forcePlace`. When not force-placing, `whitelist` and `blacklist` are matched against the surface block. An explicitly empty `whitelist` matches nothing and blocks all placement. Omit the field rather than setting it to `[]`.

Stairs and trapdoors keep their authored `half: bottom` or `half: top` state and occupy one block. Plants with `half: lower` and `half: upper` occupy two blocks and require room for both halves. Decorators stay within the dimension’s build height.

Crimson and warped roots can grow on soul soil or either nylium type. Nether sprouts can grow on either nylium type. Use ordinary decorators and substrate whitelists for these plants.

Vines, glow lichen and other multi-face blocks keep only the faces they can hold. An authored side face stays when the block on that side is sturdy. On `minecraft:vine` it also stays when a sturdy block is directly above or when the vine directly above carries the same face, so a `CEILING` decorator that stacks vines with an authored side face, such as `minecraft:vine[north=true]`, hangs a curtain facing that way. Each of these blocks also attaches to a sturdy block directly above it. When no authored side face can be held, the block attaches to every sturdy neighbour instead.

Stacked weeping and twisting vines use the matching `_plant` state for their body with one tip at the free end. `minecraft:pointed_dripstone` and `minecraft:sulfur_spike` get correct direction and taper states for both single decorations and stacks, and adjacent opposing tips of the same material become `tip_merge` (sulfur and dripstone never merge with each other). Spikes require a full sturdy support face in their growth direction or another matching spike behind them, **even when force-placed**. They are waterlogged automatically when they replace actual water and never replace lava. Authored wet states are cleared when the decoration lands in dry space. Sulfur spikes require Minecraft 26.2.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `chance` | double 0..1 | `0.1` | Share of the ground this decorator takes: the chance of every block with `STATIC`, otherwise the share of the noise at or below this value |
| `palette` | block-entry array | grass | Blocks to place. Pack validation requires the field and at least one entry. An empty snippet places nothing |
| `topPalette` | block-entry array | `[]` | Used for the upper part of a stack, such as bamboo tips or cactus flowers. Multiple entries use `variance` even when `palette` contains one block. Empty falls back to `palette` |
| `topThreshold` | double 0.01..1 | `1` | Normalized stack position where `topPalette` takes over. `0.8` gives a tip roughly a fifth of the stack tall |
| `style` | generator style | `STATIC` | Where the decorator grows. `STATIC` scatters it evenly. Every other style gathers it in loose patches, and its `zoom` sets their size |
| `patchFill` | double 0.01..1 | `0.3` | How much of the ground is covered in the middle of a patch. Lower values spread the same plants over wider, thinner patches. `1` fills the middle completely, as for snow. A chance too high for the patches spreads the rest over all ground, and `patchFill` is then the difference between the thickest and the thinnest places. No effect with `STATIC`, an expression or an image map |
| `variance` | generator style | `STATIC` | Chooses between palette entries once a column has passed. Scattered variance mixes flowers per block. Wispy variance gives single-species drifts |
| `heightVariance` | generator style | `STATIC` | Shapes stack height across the terrain when `stackMin` and `stackMax` differ |
| `stackMin` / `stackMax` | int 1..2032 | `1` / `1` | Inclusive stack-height range in blocks. `1..4` produces stacks from 1 to 4 blocks tall |
| `scaleStack` | boolean | `false` | Reinterprets `stackMin`/`stackMax` as a percentage of the available vertical space instead of a block count. Meant for cave stalagmites that should scale with cavern height |
| `absoluteMaxStack` | int | `30` | Hard cap when `scaleStack` is on, including shoreline stacks |
| `partOf` | decoration part | `NONE` | Which pass places this decorator. See the table below |
| `forcePlace` | boolean | `false` | Ignores the sturdy-surface test, the slope clip, the whitelist, and the blacklist. A `WALL` decorator still needs a full wall block |
| `forceBlock` | block entry | `null` | Replaces the surface block before placing. Implies `forcePlace`. No effect on `WALL` decorators |
| `whitelist` / `blacklist` | block-entry array | `null` | Allow/deny lists matched against the surface block. Omit rather than empty |
| `slopeCondition` | slope condition | 0..10 | Rejects columns outside the slope range. Not applied on the sea-surface, ceiling or wall passes |
| `headroom` | `min` and `max`, 1..256 | `1` / `256` | How high a cave must be at that spot, in open blocks from floor to ceiling. Water and lava count as open, so a pool is measured from its bed. `256` as `max` means no upper limit. Counts for floors, ceilings and walls of caves only |
| `wallBand` | wall band | whole wall | The part of the wall a `WALL` decorator grows on. See [Cave walls](#cave-walls) |

### Decoration parts

| Value | Pass, and exactly when it fires |
|-------|--------------------------------|
| `NONE` | The ordinary surface pass, on every column. Also reused by the carve modifier for cave floors |
| `SHORE_LINE` | Only where terrain equals the column's solved fluid head and at least one cardinal neighbor is below its own head. Ordinary coasts use `fluidHeight`; the shores of rivers, ponds and lakes use their own water surface |
| `SEA_SURFACE` | The floor must be inside the world, below the local fluid level and connected to the water directly above it. Places at local head `+ 1`, so lily pads sit on oceans, at river mouths and on sea inlets. Biome decorators skip river, pond, cascade and waterfall columns; plants there come from the hydrology decorator lists ([36 - Hydrology](/iris/36-rivers#water-plants)) |
| `SEA_FLOOR` | Requires a continuous water column from the seafloor to the local fluid level. Replaces the first water block above the seafloor. Use it for kelp, seagrass, and coral fans |
| `CEILING` | Applied by the carve modifier at cave and overhang ceilings, stacking downward |
| `WALL` | Applied by the carve modifier on the side faces of caves, after floors and ceilings. Pillars and the walls of authored rooms count too. See [Cave walls](#cave-walls) |

### Cave walls

A decorator with `partOf` `WALL` belongs in a cave biome. Every open block beside a full wall block is one spot. `chance` counts for each spot, so a high wall gets more plants than a low one. The noise of `style` is read with the height, so patches also have an upper and a lower edge.

- Vines, glow lichen and other multi-face blocks cling to every wall beside them.
- Blocks with a `facing`, such as wall fans, buttons and ladders, turn their back to the wall. Stairs lean against it.
- Chains and other thin blocks with an `axis` point out of the wall.
- Full blocks, leaves and slabs go in as written.
- Two-block plants, spikes, carpets, falling blocks and others that no wall can hold do not grow there. Iris names such a block once in the log.

`whitelist` and `blacklist` are matched against the wall block. Under water only water plants, living corals and blocks written with `waterlogged=true` grow, and those grow nowhere else.

With a `stackMax` above 1, the stack starts at its spot and runs down as long as there is wall beside it. `topPalette` then gives the lower end.

`wallBand` limits the height on the wall. A spot has to meet all four fields:

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `from` / `to` | double 0..1 | `0` / `1` | Where the band starts and ends, from 0 at the cave floor to 1 at the ceiling |
| `floorGap` | int 0..256 | `0` | Blocks above the cave floor that stay clear |
| `ceilingGap` | int 0..256 | `0` | Blocks below the cave ceiling that stay clear |

Vines on the upper two thirds of the walls, only where the cave is at least 7 blocks high:

```json
{
  "partOf": "WALL",
  "chance": 0.05,
  "stackMin": 2,
  "stackMax": 6,
  "headroom": { "min": 7 },
  "wallBand": { "from": 0.33, "ceilingGap": 1 },
  "palette": [{ "block": "minecraft:vine" }]
}
```

### Examples

Loose groups of flowers on about 5% of the ground, with a quarter of the blocks covered in the middle of a group:

```json
{
  "chance": 0.24,
  "style": { "style": "SIMPLEX", "zoom": 0.75 },
  "patchFill": 0.25,
  "palette": [
    { "block": "minecraft:dandelion" },
    { "block": "minecraft:poppy" }
  ]
}
```

Grass on about 40% of the ground, thicker in some places than in others:

```json
{
  "chance": 0.45,
  "style": { "style": "SIMPLEX", "zoom": 1.1 },
  "patchFill": 0.4,
  "palette": [{ "block": "minecraft:short_grass" }]
}
```

Groups of shore cane, 1 to 4 blocks tall:

```json
{
  "partOf": "SHORE_LINE",
  "chance": 0.25,
  "stackMin": 1,
  "stackMax": 4,
  "palette": [{ "block": "minecraft:sugar_cane" }],
  "style": { "style": "SIMPLEX", "zoom": 0.6 }
}
```

A reusable snippet at `snippet/decorator/bush.json`, for a few bushes on about 1% of the ground:

```json
{
  "chance": 0.185,
  "style": { "style": "SIMPLEX", "zoom": 0.95 },
  "slopeCondition": { "maximumSlope": 5 },
  "palette": [{ "block": "minecraft:bush" }]
}
```

To make a decorator sparse, lower `chance` or `patchFill`. An air entry in the palette leaves the selected column empty, and no other decorator takes it.

### Decoration inside authored rooms

Authored subterrain rooms expose their local floor and ceiling to cave decoration.

Their biome `layers`, `caveCeilingLayers` and `wall` palettes texture the top exposed solid boundary block beside the same feature's air or fluid. The selected material must be a dry, full, opaque vanilla solid without gravity; missing or unsafe choices retain the feature's `solid`. Interior solids and the protected geometry remain unchanged.

Existing `scaleStack` uses the available vault height, with `absoluteMaxStack` as its hard cap. Central passages and solid seals, retaining rims, shelves and pillars remain reserved from unrelated decoration. For continuous pillars and matched rock formations, use the feature's `pillarSpacing` and `formationFraction` in [Authored Subterrain Features](/iris/15b-subterrain-features).

## Deposits

Snippet key: `deposit`. Declared on **dimension**, **region**, and **biome**. All three lists run. Biome deposits add to regional and global ones rather than replacing them.

Placement follows dimension, region, then biome order, preserving each list's configured order, and each later deposit sees the host blocks left by earlier ones.

### What a deposit actually does

For each generator, once per chunk:

1. Roll `spawnChance` for the whole generator.
2. Pick one clump count between `minPerChunk` and `maxPerChunk`. Each clump uses its own seeded random sequence and rolls `perClumpSpawnChance` on its own.
3. Build the selected `shape`. `IRIS` uses `varience` distinct fixed-block-count shapes. Vanilla shapes use their configured vein size.
4. Pick a random position in the chunk and sample the center Y using `heightDistribution`.
5. Apply the placement scope, biome filter, host-block filter and air-exposure rule while stamping the clump.

A block is written only when the target is solid host rock inside the selected placement scope, never air, fluid, or a cavern mark, and never bedrock unless `replaceBedrock` is set. Buried and cave-wall candidates use `replaceableBlocks`; an ore candidate at the terrain top or touching exterior air uses `surfaceReplaceableBlocks` instead, which the surface biome can override through `surfaceOreReplaceableBlocks`. Cave walls keep the normal host rules. `ABOVE_TERRAIN` still requires an existing solid host, so it can mineralize a floating island without creating a floating ore block.

The defaults are `placementScope: TERRAIN`, `heightDistribution: CLIPPED_UNIFORM` and `surfaceClearance: 7`. The center band is clipped to terrain and individual cells stay below their column surface limit. Vanilla-like definitions normally use `UNIFORM` or `TRIANGLE` with clearance `0`. Those sample the authored band before rejecting out-of-world cells. A distribution can taper naturally into the build floor.

Every height is engine-local. Convert an absolute world Y with `localY = worldY - dimensionMinY`. Keep an `above_bottom` value unchanged. Convert `below_top: n` to `dimensionHeight - 1 - n`. Negative local bounds are valid for unclipped distributions. They deliberately put part of the probability below the build floor.

**Deepslate conversion is automatic and host-aware.** When no `depositVariants` rule matches, Iris converts a normal ore to its deepslate form exactly when the replaced block is deepslate. It converts a deepslate ore back when the host is ordinary stone. A vanilla pack should not use a fixed-Y remap. `depositVariants` is for modded ores and deliberate substitutions.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `minHeight` / `maxHeight` | int -8192..8192 | `1` / `75` | Inclusive engine-local center band. Negative values are useful with an unclipped bottom-relative distribution |
| `heightDistribution` | `CLIPPED_UNIFORM`, `UNIFORM`, `TRIANGLE` | `CLIPPED_UNIFORM` | Terrain-clipped uniform sampling, authored-band uniform sampling, or a midpoint-peaked triangular distribution |
| `placementScope` | `TERRAIN`, `ABOVE_TERRAIN`, `FULL_HEIGHT` | `TERRAIN` | Restricts cells below terrain, above terrain, or only by the full build-height and host rules. `FULL_HEIGHT` is useful for Nether-style solid ceilings |
| `surfaceClearance` | int 0..256 | `7` | Distance from the terrain surface enforced by `TERRAIN` and `ABOVE_TERRAIN`. Ignored by `FULL_HEIGHT` |
| `minSize` / `maxSize` | int 0..8192 | `0` / `128` | Fixed block count for `IRIS`, or the configured vein-size parameter for either vanilla shape |
| `shape` | `IRIS`, `VANILLA_ELLIPSOID`, `VANILLA_SCATTERED` | `IRIS` | Iris clump, Minecraft-style chained ellipsoids, or the sparse candidate pattern used by ancient debris |
| `minPerChunk` / `maxPerChunk` | int 0..2048 | `0` / `3` | Clumps attempted per chunk. This is the main frequency knob |
| `spawnChance` | double 0..1 | `1` | Rolled once per chunk for the whole generator. Use it for rare deposits that should be absent from most chunks entirely |
| `perClumpSpawnChance` | double 0..1 | `1` | Rolled per clump, thinning within a chunk rather than between chunks |
| `discardChanceOnAirExposure` | double 0..1 | `0` | Discards this fraction of candidates touching orthogonal air. Chunk-edge neighbors outside the current generation buffer are treated as covered |
| `palette` | block-entry array | required | Clump materials, picked uniformly per block. **`weight` is ignored here**, unlike every other palette. List a block twice to double it |
| `replaceableBlocks` | block-id array | `[]` | Exact solid host materials this deposit may replace. Empty allows any solid host |
| `surfaceReplaceableBlocks` | block-id array | `[]` | Host allowlist for ore candidates at the terrain top or touching exterior ordinary air. Empty adds no surface restriction. Cave-air walls and non-ore deposits are unaffected |
| `biomeScope` | `SURFACE`, `CAVE` | `CAVE` | Which biome lookup the include/exclude lists inspect |
| `includedBiomes` / `excludedBiomes` | biome-key array | `[]` | Iris biome load keys or vanilla derivative ids. Inclusion is checked before exclusion |
| `varience` | int 1..64 | `3` | Number of distinct `IRIS` shapes. It does not affect either vanilla shape. Keep this exact field spelling |
| `replaceBedrock` | boolean | `false` | Allows overwriting bedrock |

### Biome ore controls

| Field | Range | Default | What it does |
|-------|-------|---------|--------------|
| `surfaceOreReplaceableBlocks` | block-id array, omitted, or `[]` | omitted | Replaces the deposit surface host list in this surface biome. Omitted inherits, `[]` forbids all terrain-surface ore, and a nonempty list permits exactly those hosts |
| `oreDepositFrequencyMultiplier` | 0..1 | `1` | Drops that fraction of ore clumps whose center lands in this biome. `0.4` keeps 40%. It cannot increase frequency. The range stops at 1 |
| `oreDepositSizeMultiplier` | 0.01..16 | `1` | Rescales ore clump block counts in this biome. This one can go up, to 16x |

All three controls apply only to deposits whose palette resolves to at least one ore block. The two multipliers are read from the **cave**-biome lookup at the clump position, which falls back to the surface biome above `caveMinDepthBelowSurface`. A deep cave biome can therefore enrich or starve ore at depth independently of the biome on the surface. The surface host override instead uses the surface biome at each candidate block, so one clump crossing a biome boundary follows each side's surface policy.

### Deposit variants

Snippet key: `deposit-variant`. Rewrites ore ids at placement time inside an absolute world-Y band. Available on dimension, region, and biome. Order is biome rules, then region, then dimension. The first band that contains the block world Y and has a matching source id wins.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `minHeight` / `maxHeight` | int -2048..8192 | `0` / `0` | Inclusive **absolute world Y**, not engine-local. This differs from the deposit own band |
| `remap` | map string→string | `{}` | Source block id to replacement block id. Source matching is by material only, so properties on the source key are ignored. Unresolvable ids on either side are dropped silently |

```json
{
"depositVariants": [
  {
    "minHeight": -64,
    "maxHeight": 0,
    "remap": {
      "yourmod:iron_ore": "yourmod:deepslate_iron_ore"
    }
  }
]
}
```

The dimension also exposes `hideOresForHiddenOre`. When true, every ore the generator would place is emitted as its base material instead. That includes terrain ores, deposits, and ores inside objects. A drop-control plugin such as HiddenOre then owns ore rewards. See [28 - Integrations](/iris/28-integrations).

## Noise ores

Noise ores select individual blocks through a 3D noise field rather than forming deposit clumps. Declare them as `ores` on a **dimension, region, or biome**.

| Field | Default | What it does |
|-------|---------|--------------|
| `palette` | empty | Material palette for the ore. An empty palette makes the generator inert |
| `chanceStyle` | `STATIC` | The 3D field tested against `threshold`. Cellular styles give clustered pockets. Static gives evenly sprinkled specks |
| `threshold` | `0.5` | Positive values place ore when noise is at or below the threshold. Zero disables this ore generator |
| `range` | `30..80` | Engine-local Y band. Ore appears only within this range |
| `generateSurface` | `false` | `false` runs the generator in the underground pass, after the biome layer stack has been exhausted, so it replaces rock. `true` runs it in a pass that executes **before** layers and fluid at every Y in the column. It can overwrite soil, water, and anything else |

Precedence within a pass is biome, then region, then dimension. The first generator that returns a block wins.

## Post-processing slabs and walls

Biome `slab` and `wall` palettes control surface smoothing. The dimension flags `postProcessingSlabs` and `postProcessingWalls` enable it; both default to true.

- **Slabs** require an existing solid block directly beneath the placement. At least one cardinal neighbor column must be exactly one block higher, with a solid non-slab top block. The `slab` palette `slopeCondition` is honored. A resolved air block cancels the placement. A snow slab is suppressed at or below the fluid line.
- **Walls** are painted where a cardinal neighbor is three or more blocks lower, running down the exposed face until it hits air or water. This is the same `wall` palette the carve modifier uses for cave walls. A biome that wants different cliff and cave rock needs a dedicated cave biome.

Both palettes default to empty, which disables the corresponding effect for that biome.

Related:

- [11 - Dimensions](/iris/11-dimensions)
- [12 - Regions](/iris/12-regions)
- [13 - Biomes](/iris/13-biomes)
- [14 - Generators & Noise](/iris/14-generators-noise)
- [15 - Caves & Carving](/iris/15-caves-carving)
- [47 - Volumetric Terrain](/iris/47-volumetric-terrain)
- [17 - Procedural Objects](/iris/17-procedural-objects)
- [19 - Objects](/iris/19-objects)
- [20 - Object Placement](/iris/20-object-placement)
- [24 - Snippets](/iris/24-pack-mods-snippets)
- [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough)
