---
title: "Biomes"
description: "Iris documentation: Biomes"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
A biome supplies terrain height, materials, decoration, placement and entity spawning. Files live at `biomes/<loadKey>.json`. Regions list root biomes. Roots can nest children, swap themselves out under carvings, and publish custom datapack biomes for colors, tags and mob spawns.

In Iris Studio, [Geography](/iris/studio/52-geography) sets where a biome lies and [Materials](/iris/studio/53-palettes) sets its blocks, both next to a picture of the result. The settings list for [biomes](/iris/studio/settings/biomes) has every key with its default and its limits.

## Biome selection and content

Add the biome key to a region list to select its role: land, sea, shore, or cave. The `rarity` field controls its relative frequency. See [12 - Regions](/iris/12-regions).

The biome fields control terrain shape, materials, and placed content:

```
column (x, z)
  |
  generators[]  ->  terrain height Y   (each link maps noise into min..max, relative to fluidHeight)
  |
  terrain3D     ->  optional solid spans, overhangs and fissures around that height
  |
  layers[]      ->  block stack downward from each exposed floor
  |
  remaining depth below the layers  ->  dimension rock palette
  |
  if Y < fluidHeight: seaLayers[] fill downward from the water surface, remainder is fluid
  |
  decorators, objects, structures, procedural content go on top
  |
  derivative / customDerivitives  ->  what Minecraft calls this biome (colours, mobs, structure eligibility)
```

- **Height is relative to `fluidHeight`, not to Y=0.** `min: 4, max: 10` means "4 to 10 blocks above the water line". Negative values put the natural surface under water. See [36 - Hydrology](/iris/36-rivers) for rivers and ponds.
- **A biome has no `type` field.** `carving/drip` is a cave biome only because a region put it in `caveBiomes`. The same file placed in `landBiomes` would generate as land.
- **The role can be corrected after height is known.** If a land biome height lands below the water line, Iris swaps in a sea biome from the same region. If it lands in the shore band, a shore biome. A land biome whose generator `min` values add up to less than `0`, such as a swamp, keeps its own biome down to that depth instead. See [12 - Regions](/iris/12-regions#the-shore-band).

### Bounded underground ownership

A dimension `subterrainFeatures[].biome` selects this biome inside that feature's actual air, water or lava volume. The reference makes the biome reachable without adding it to a region pool. Its surrounding terrain, solid boundaries and other Y levels retain their ordinary owner. Feature ownership is used by biome publication, coordinate queries and underground entity spawning before ordinary cave depth gates.

Put room-specific `entitySpawners` and `customDerivitives[].spawns` on that biome. Iris `CAVE` spawners obtain the biome at the selected underground position; the overlying surface biome does not supply a room's cave pool. Native spawning uses the published underground biome. Minecraft physical biome cells are 4×4×4 blocks; a boundary cell can cover neighboring solids even though Iris queries and custom ambient spawning retain exact block ownership. See [Authored Subterrain Features](/iris/15b-subterrain-features) and [Entities & Spawners](/iris/23b-entities-spawners).

### Children

`children` lets one biome dissolve into variants without adding entries to the region. For lists containing only keys, Iris runs a second noise pass over the parent's children **plus the parent itself**, repeating on whatever it picked, up to four hops. The chain usually ends early because re-picking the parent stops it.

To control the parent share directly, use weighted children. In `biomes/forest.json`, the following list reserves three quarters of the child noise range for forest and one quarter for birch.

```json
{
  "children": [
    { "biome": "forest", "weight": 3 },
    "birch"
  ]
}
```

Any object switches the whole list to weights. Use integers from 1 to 1,000. Plain keys and omitted weights count as one. Omit the parent to select only variants. If no entries survive compatibility filtering, Iris keeps the parent. A weighted list can name its own parent directly, but a path through another biome back to that parent fails pack validation.

For lists containing only keys, each candidate gets `(highestRarityInTheGroup + 1) - rarity` slots.

| Parent rarity | Child rarity | Parent slots | Child slots | Result |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | Half and half |
| 1 | 4 | 4 | 1 | Child covers a fifth of the parent |
| 1 | 3 and 3 (two children) | 3 | 1 each | Parent 60%, each child 20% |

Because the weights are relative to the highest rarity present, setting every candidate to the same number (all `1`, all `9`) gives a uniform split. Only differences matter.

`childShrinkFactor` scales the child selection noise coordinates. Higher values make each child patch smaller inside the parent. `childStyle` decides the patch shape.

## Walkthrough: add a biome to a region and see it

Prerequisites: a validating dimension, a region it lists, and `generators/flat.json` (see [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension)).

1. Save this as `biomes/tutorial/meadow.json`:

```json
{
  "name": "Tutorial Meadow",
  "derivative": "minecraft:plains",
  "vanillaDerivative": "minecraft:plains",
  "generators": [{ "generator": "flat", "min": 96, "max": 96 }],
  "layers": [
    { "palette": [{ "block": "minecraft:grass_block" }] },
    { "minHeight": 2, "maxHeight": 4, "palette": [{ "block": "minecraft:dirt" }] }
  ]
}
```

`min` equal to `max` gives a dead-flat surface at 96 blocks above `fluidHeight`.

2. Add `"tutorial/meadow"` to that region `landBiomes`.
3. Set `"focus": "tutorial/meadow"` on the dimension. Validate. Open a [studio world](/iris/25-pack-management#studio-worlds) on seed `1337`.
4. Fly into new chunks and run `/iris what biome`.

Success: the load key is `tutorial/meadow`. The surface is grass over 2-4 dirt over stone. The terrain is perfectly flat. There are no unresolved generator warnings.

5. Remove `focus`. Reopen the studio world. Travel until the biome turns up naturally. Only then add decorators, objects and children.

While `focus` is set, the focused biome is forced into the land role for the whole world. Sea and shore correction never runs. A sea biome under `focus` will render as if it were land.

## Walkthrough: make it hilly, then flatten part of it

The generator supplies the shape. The biome supplies the height band. To get hills, point at a generator with real relief and open the band:

```json
{ "generators": [{ "generator": "plain", "min": 4, "max": 40 }] }
```

Observable result: terrain now rolls between 4 and 40 blocks above the water line. The shape comes from `generators/plain.json`.

To make one biome a plateau while its neighbors stay hilly, set `min` equal to `max` on that biome only:

```json
{ "generators": [{ "generator": "plain", "min": 22, "max": 22 }] }
```

Observable result: a flat table at 22, blending into its neighbors across the generator interpolation range. The transition width is the generator `interpolator.horizontalScale`. It is not anything on the biome.

To stack a rare feature on top of a base shape, use two links with different generators:

```json
{
  "generators": [
    { "generator": "woodland", "max": 29, "min": 7 },
    { "generator": "rare-hills", "max": 44, "min": 0 }
  ]
}
```

Observable result: level shelves 7 to 29 blocks above water, with occasional hills adding up to another 44. The bands add, so the biome's full range is 7 to 73. Each link keeps its own shape and range, whatever interpolator the two generators use. See [14 - Generators & Noise](/iris/14-generators-noise).

## Volumetric biome terrain

`terrain3D` is an optional per-biome profile that shapes solid volume around the height `generators` produced: extra rock above it, removed rock below it, several solid spans in one column with air between a ledge and an overhang. Declare it inline or reference a snippet:

```json
{ "terrain3D": "snippet/terrain-3d/cliff" }
```

The resulting highest solid block becomes the natural height used by hydrology and ordinary surface placement. Additional exposed floors receive biome surface layers and decorators, overhang undersides use `caveCeilingLayers` or dimension rock, and trees, objects and structures keep their existing placement rules. Look at a side cut in [3D world](/iris/studio/51-world-3d) or in fresh chunks of a studio world, because a height map from above cannot show covered ledges.

Field ranges and fade rules are in [47 - Volumetric Terrain](/iris/47-volumetric-terrain). Bundled profiles and each biome's numbers are in [Terrain shaping](/iris/biomes/terrain-shaping).

## Walkthrough: turn it into an ocean floor

Same biome, negative band, added to `seaBiomes` instead of `landBiomes`:

```json
{
  "name": "Temperate Ocean",
  "derivative": "minecraft:lukewarm_ocean",
  "vanillaDerivative": "minecraft:ocean",
  "generators": [{ "min": -32, "max": -10, "generator": "mountain" }],
  "layers": [{ "minHeight": 3, "maxHeight": 5, "palette": [{ "block": "minecraft:sand" }] }]
}
```

Observable result: the surface sits 10 to 32 blocks below the water line. The column above it fills with the dimension fluid palette. `derivative` gives the water its warm color. `vanillaDerivative` being an exact ocean key is what keeps ocean monuments and shipwrecks eligible here (see "Structure eligibility" below).

## Walkthrough: add a child variant

```json
{
  "name": "Oak Forest",
  "derivative": "minecraft:forest",
  "vanillaDerivative": "minecraft:forest",
  "children": ["temperate/oak-forest-extended"],
  "childShrinkFactor": 1.5,
  "childStyle": { "style": "CELLULAR_IRIS" }
}
```

Create `biomes/temperate/oak-forest-extended.json` as an ordinary biome file. Do **not** add it to any region list. Observable result: patches of the child appear inside the parent footprint. They are sized by `childShrinkFactor` and shaped by `childStyle`. They cover roughly half the parent area when both rarities are `1`.

Raise the child `rarity` to shrink its share. Raise `childShrinkFactor` to break it into smaller patches without changing its share.

## Load key

| Rule | Detail |
|------|--------|
| Folder | `biomes/` |
| Key | Path relative to `biomes/` with `.json` stripped |
| Examples | `starter` -> `biomes/starter.json`. `temperate/plains` -> `biomes/temperate/plains.json` |

## Field reference (`IrisBiome`)

### Identity

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `name` | string | `"Subterranean Land"` | Display name in tooling and `/iris what biome`. Required, minimum 2 characters. It is mixed into the biome's own noise seed. If you rename it, scatter and custom-biome selection patterns shift. |
| `rarity` | int 1-512 | `1` | Divides this biome's share in a region list made entirely of keys. `4` gives a quarter the area of a `1`. Also used, on a different scale, when this biome competes with its own children (see "Children"). |
| `color` | string | `null` | Hex color for the biome on the maps of Iris Studio. |

### Minecraft derivatives

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `derivative` | biome key | `"minecraft:the_void"` | The Minecraft biome this one presents as: grass and water tint, ambient sound, mob spawning, temperature effects. Required. If you leave it at the default, you get a void-tinted world. Bare names are namespaced automatically, so `plains` becomes `minecraft:plains`. |
| `vanillaDerivative` | biome key | `null` (falls back to `derivative`) | The biome used when Minecraft asks "may this structure generate here". Set it when you want a decorative `derivative` (`lukewarm_ocean`) but a structure-standard one (`ocean`). |
| `biomeScatter` | string[] | empty | Alternative derivatives mixed across the biome for the underground portion of the column. One entry is used as-is. Several are picked per position by `biomeStyle` noise. Use it to break up flat color. |
| `biomeSkyScatter` | string[] | empty | Alternative derivatives for the surface and above. When this list is non-empty it takes over the visible biome for the column. When it is empty the column falls back to `biomeScatter`, then to `derivative`. |
| `biomeStyle` | `IrisGeneratorStyle` | `SIMPLEX` | The noise that disperses the scatter lists and picks between multiple `customDerivitives`. Change its `zoom` to make the color patches larger or smaller. |

On Fabric, Forge, and NeoForge, any of these fields can name a mod biome, such as `examplemod:amber_forest`. See [48 - Mod Worldgen](/iris/48-mod-worldgen) for finding mod biome keys and adopting them.

A `derivative`, `vanillaDerivative`, or scatter entry can name a biome that the running Minecraft does not have. For a `derivative` or `vanillaDerivative` of a later version Iris uses an older biome, see [When a biome uses content this version does not have](#when-a-biome-uses-content-this-version-does-not-have). Any other missing `derivative` excludes the biome. A missing scatter entry, and any other missing `vanillaDerivative`, is dropped and the biome keeps generating.

**Setting only `biomeSkyScatter` changes what players see; setting only `biomeScatter` may not.** Where a 3D biome source is supplied, positions below the terrain surface resolve through the cave biome and `biomeScatter` and positions above through `biomeSkyScatter`. Where Iris writes biomes into the chunk itself, one biome is written for the whole column using the sky resolution.

### Structure eligibility

Native and datapack structures are filtered by the biome Minecraft sees. Iris enforces the generated role before it hands the key over:

| Situation | Key handed to structure selection |
|---|---|
| Land or cave role | `vanillaDerivative`, else `derivative` |
| Sea role, key contains `ocean` or ends in `river` | unchanged |
| Sea role, any other `minecraft:` key | `minecraft:the_void`, so no native structure is eligible |
| Shore role, key ends in `beach` or `shore` | unchanged |
| Shore role, any other `minecraft:` key | `minecraft:beach` |
| Non-`minecraft:` namespace (mod biomes) | unchanged, always authoritative |

That is why a sea biome with `vanillaDerivative: "minecraft:plains"` gets no ocean structures at all. See [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks).

### Children and carving

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `children` | keys or weighted biomes | empty | Biome variants. Only lists made entirely of keys allow cycles through other biomes. A column resolves at most four child hops. Do not also list these in a region. |
| `childShrinkFactor` | double | `1.5` | Scales the child selection noise. Higher means smaller child patches inside the parent. Useful range is roughly 1 to 3. |
| `childStyle` | `IrisGeneratorStyle` | `CELLULAR_IRIS` | Shape of the child patches. Cellular styles give distinct blobs. Simplex gives soft gradients. |
| `carvingBiome` | string | `""` | Registers the referenced biome as reachable so its custom identity and spawn mappings exist. It does **not** select a cave biome at runtime. Cave pick is region `caveBiomes` or dimension `carving[]`. See [15 - Caves & Carving](/iris/15-caves-carving) |
| `caveMinDepthBelowSurface` | int 0-256 | `0` | When this biome is used as a cave biome, shallow columns fall back to the surface biome. The cutoff is this many blocks below the terrain surface. Raise it to keep a deep-cave palette out of shallow openings. |
| `hydrologyPolicy` | `IrisHydrologyPolicy` or null | inherit | Adjusts the region and dimension hydrology policy wherever this biome is selected: rainfall, pond density, climate zones and their wetness bounds, stream and pond permissions, fluid, water plants, shore biomes, and, for a cave biome, its cave pools and crevasses. Unset values inherit from the biome this one grows inside as a child, then from the region and the dimension, and this biome's children inherit the values it sets; an explicitly empty `shoreBiomes` list clears the inherited list. See [36b - Hydrology Policy](/iris/36b-river-policy). |

### Height (`generators`)

Type: `IrisBiomeGeneratorLink`, available as the `generator-layer` snippet.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `generator` | string | `"default"` | Load key under `generators/`. A missing or blank key resolves to `default`. A key that no file matches falls back to an empty generator with noise 0, so the biome lies flat at the `min` of the link. |
| `min` | int -2032..2032 | `0` | Bottom of this link height band, in blocks relative to `fluidHeight`. Required. A land biome whose links' `min` values add up to less than `0` keeps its own biome below the water line; see [12 - Regions](/iris/12-regions#land-biomes-below-the-water-line). |
| `max` | int -2032..2032 | `0` | Top of the band. Required. |

Each link maps its generator output into `min`..`max`: 0 lands at `min` and 1 at `max`. Nothing cuts off a value outside 0 to 1, so a generator with an `opacity` above 1 can rise past `max`. Multiple links add, so a biome's total band is the sum of its links' bands. The final column height is clamped to the dimension's usable range.

Each generator fills its own band with its own noise, and the bands of all links are added. The `interpolator` of a generator blends its band into the neighboring biomes. A neighbor that does not link the generator counts as a band of 0 to 0. See [14 - Generators & Noise](/iris/14-generators-noise).

### Layers (block palettes)

Type: `IrisBiomePaletteLayer`, available as the `biome-palette` snippet.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `palette` | `IrisBlockData[]` | one grass block | The blocks this layer may use. Required, at least one entry. With several entries the choice is made per block by `style`. |
| `minHeight` | int 0-2032 | `1` | Thinnest this layer can be at a column. `0` lets the layer vanish in places. |
| `maxHeight` | int 1-2032 | `1` | Thickest it can be. Iris picks a per-column thickness between min and max using noise. |
| `style` | `IrisGeneratorStyle` | `STATIC` | How multi-block palettes are distributed. `STATIC` is white noise, which reads as speckle. A coherent style like `IRIS` gives patches. |
| `zoom` | double >= 0.0001 | `5` | Horizontal scale for both the thickness noise and the palette noise. Larger makes broader, smoother patches. |
| `slopeCondition` | `IrisSlopeClip` | min `0`, max `10` | When narrowed, this layer is skipped entirely at columns whose slope falls outside the range. Use it for snow caps that avoid cliffs, or gravel that only appears on steep ground. The default range is inert. |

`IrisBlockData` entries:

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `block` | string | `"air"` | Block id. Namespaced or bare. Required. |
| `weight` | int 1-1000 | `1` | Duplicates this entry in the palette, so `weight: 3` makes it three times as likely as a `weight: 1` sibling. |
| `data` | map | empty | Block state properties, e.g. `{"waterlogged": true}`. |
| `tileData` | map | empty | Tile-entity data for blocks that carry it. |
| `backup` | `IrisBlockData` | null | Used when `block` does not exist on this Minecraft version. |
| `debug` | boolean | `false` | Prints the resolved block to the console when Iris debug is on. Diagnostic only. |

The stacks:

| Field | What it fills |
|-------|---------------|
| `layers` | The column downward from the terrain surface. First entry is the top. With dimension `bedrock: false`, the stack can reach the lowest buildable block, including in stacked or inverted upper terrain. Anything below the stack becomes the dimension rock palette (or an ore, if an ore generator claims that block). Required. The default is a single grass layer. |
| `seaLayers` | The water column, indexed **downward from the water surface**, not upward from the sea floor. Index 0 sits at `fluidHeight`. Anything the stack does not cover becomes the dimension fluid. This is how you get a layer of ice or a band of murky water on top of an ocean. |
| `caveCeilingLayers` | Carved ceiling material, upward from the first solid block above the highest carved cell. The default is empty, so an omitted field leaves the existing ceiling material unchanged. |
| `slab` | Palette for the half-slabs the post processor adds on single-block steps. Default is an empty palette, meaning no slabs. |
| `wall` | Palette for the vertical faces the post processor paints when a neighboring column is more than two blocks lower. Default is empty. Set it to stone/andesite to stop cliffs showing dirt. |
| `surfaceLayerFallback` | Omit to inherit the dimension setting. `ROCK` leaves rock exposed when every layer is rejected. `TOP_LAYER` emits one block from the first palette despite its slope gate or zero thickness. Applies to ordinary and locked layers; empty layer lists and zero depth limits remain empty. |
| `lockLayers` | When true, the stack repeats as horizontal bands keyed to world height instead of following the surface, giving mesa striping. |
| `lockLayersMax` | Depth cap, in blocks, for locked layers. Default `7`. |

Layer lists may be omitted or empty, but explicit `null` lists and null or non-object/non-snippet entries are invalid. `caveCeilingLayers` uses its own thickness generators, so its entry count is independent of `layers`, and it does not apply `slopeCondition`. The surface wall pass skips shore biomes, preserving their beach material beside coastal drops.

Slabs and walls only appear when the dimension has `postProcessing`, `postProcessingSlabs` and `postProcessingWalls` enabled. See [11 - Dimensions](/iris/11-dimensions).

### Custom biomes (`customDerivitives`)

The JSON key really is `customDerivitives`. The misspelling is baked into the engine field. `customDerivatives` is silently ignored.

Type: `IrisBiomeCustom`, available as the `custom-biome` snippet. Iris compiles these into a datapack. F3 shows `iris:<dimensionLoadKey>/<id>`, using the authored biome ID in lowercase. For example, `id: "mist"` in the `overworld` dimension appears as `iris:overworld/mist`. When distinct definitions share an ID, additional variants use numbered namespaces such as `iris_2:overworld/mist`. Players see these names after the server has restarted and they have joined again. Use server registry keys, rather than the F3 label, with vanilla registry commands.

To test a custom biome before restarting, see [Preview custom biomes](/iris/25-pack-management#preview-custom-biomes). A studio world can show a vanilla biome in place of one that is not registered yet.

When a biome has any custom derivative, that custom biome becomes the visible biome for the column. `derivative` / `biomeScatter` / `biomeSkyScatter` stop driving what players see. `vanillaDerivative` still drives structure eligibility and tag inheritance. With several entries, `biomeStyle` picks between them per position.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `id` | string | `""` | Readable biome ID, lowercased in the F3 identifier. Required. Several biomes can share an ID when all their settings here and their derivative are the same. Otherwise a server can use the settings and the derivative of one biome for all of them, so use another ID. The [pack check](/iris/25-pack-management#validate) names the files and the settings that differ. |
| `temperature` | double -3..3 | `0.8` | Vanilla temperature: drives snow versus rain, water freezing and some mob behavior. |
| `humidity` | double -3..3 | `0.4` | Written as vanilla `downfall`. Affects foliage tint and fire spread. |
| `downfallType` | `IrisBiomeCustomPrecipType` | `rain` | `none`, `rain` or `snow`. `none` also clears the `has_precipitation` flag. |
| `spawnRarity` | int 0-20 | `0` | Controls initial creature spawning probability. Leave at `0` unless you are also supplying `spawns`. |
| `spawns` | `IrisBiomeCustomSpawn[]` | empty | Mob spawn entries grouped by category. Only meaningful together with `spawnRarity`. Nonempty lists are **merged** with the vanilla derivative table, not a replace. An empty list leaves vanilla in charge. Recipe in [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough). |
| `tags` | string[] | empty | Extra biome tags, e.g. `minecraft:allows_surface_slime_spawns`. |
| `ambientParticle` | `IrisBiomeCustomParticle` | `null` | Client-rendered ambient particle. No server cost. |
| `skyColor` | hex | `#79a8e1` | Upper sky color. |
| `fogColor` | hex | `#c0d8e1` | Horizon fog color. |
| `waterColor` | hex | `#3f76e4` | Water surface tint. |
| `waterFogColor` | hex | `#050533` | Underwater fog tint. |
| `grassColor` | hex | `""` | Forces a grass tint. When it is empty, the game picks the tint from `temperature` and `humidity`, which is usually what you want unless you are matching a specific look. |
| `foliageColor` | hex | `""` | Same for leaves. |

On Minecraft 26.2, sky, fog, water-fog and ambient-particle values are published through the biome environment-attribute registry. Water, grass and foliage stay biome effects. The same pack fields apply on every supported version.

Effective tags are your `tags` plus the direct tag membership of the vanilla derivative, deduplicated. Structure tags (`has_structure/*`) are deliberately not inherited. Native structure placement already resolves through the structure derivative. Inheriting them would place structures twice.

Custom spawn entry (`IrisBiomeCustomSpawn`):

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `type` | entity key | `minecraft:cow` | Entity to spawn. Bare names are namespaced. |
| `minCount` / `maxCount` | int >= 1 | `2` / `5` | Pack size range. |
| `weight` | int 1-1000 | `1` | Relative chance against other entries in the same group. |
| `group` | `IrisBiomeCustomSpawnType` | `MISC` | Vanilla spawn category, which also decides the mob cap the spawn counts against. |

Spawn groups: `MONSTER`, `CREATURE`, `AMBIENT`, `AXOLOTLS`, `UNDERGROUND_WATER_CREATURE`, `WATER_CREATURE`, `WATER_AMBIENT`, `MISC`.

Ambient particle (`IrisBiomeCustomParticle`):

| Field | Default | What it does |
|-------|---------|--------------|
| `particle` | `minecraft:flash` | Particle id, namespaced automatically. |
| `rarity` | `35` (1-10000) | Written as probability `1 / rarity`, so higher means fewer particles. |

Custom biomes are installed by datapack compilation. A world usually has to be reopened (sometimes the server restarted) before newly added ids resolve. If a custom biome does not appear, check for a leftover `derivative` typo before you blame the datapack.

### Content attached to the biome

| Field | Type | What it does |
|-------|------|--------------|
| `decorators` | `IrisDecorator[]` | Grass, flowers, cactus, kelp and similar surface scatter, bucketed by `partOf` (surface, ceiling, shore line, sea surface, sea floor). See [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits). |
| `objects` | `IrisObjectPlacement[]` | `.iob` placements. Split at runtime into surface and carving sets by each placement `carvingSupport`. See [20 - Object Placement](/iris/20-object-placement). |
| `proceduralObjects` | `IrisProceduralObjects` | Placements for trees, rocks, ruins, coral and other objects built from recipes. They go in its `recipes` list. See [17 - Procedural Objects](/iris/17-procedural-objects). |
| `structures` | `IrisStructurePlacement[]` | Placements of Iris and native structures, evaluated where this biome owns the chunk center. See [18 - Structures Overview](/iris/18-structures-overview#natural-placement). |
| `floatingChildBiomes` | `IrisFloatingChildBiomes[]` | Floating islands above this biome columns, drawn using another biome materials. See below. |
| `mergeFloatingChildBiomes` | boolean | When true every floating entry samples independently and islands can overlap. When false (default) one entry is chosen per column. |
| `deposits` | `IrisDepositGenerator[]` | Blob deposits added on top of regional and dimension deposits. |
| `surfaceOreReplaceableBlocks` | block-id array or omitted | Overrides every ore deposit's `surfaceReplaceableBlocks` on exterior terrain surfaces in this biome. Omit it to inherit the deposit list, use `[]` to forbid all surface ore, or list the exact permitted hosts. For example, `["minecraft:stone", "minecraft:sand"]` permits desert sand as well as stone. Cave walls are unaffected. |
| `depositVariants` | `IrisDepositVariant[]` | Y-banded ore remaps. This is the first tier evaluated, ahead of region and dimension. First match in the tier wins. |
| `oreDepositFrequencyMultiplier` | double 0-1 | Scales how many ore veins have their center in this biome. `0.4` keeps 40% of them. Non-ore deposits are untouched. Use it to make a biome ore-poor without editing the global generators. |
| `oreDepositSizeMultiplier` | double 0.01-16 | Scales the block count of those veins. Use it for a biome with rare-but-huge veins (`frequency` down, `size` up). |
| `ores` | `IrisOreGenerator[]` | Vein generators owned by this biome, each flagged surface or underground. |
| `entitySpawners` | string[] | `IrisSpawner` keys replenished over time while a player is here. |
| `effects` | `IrisEffect[]` | Per-player packet ambience. |
| `loot` | `IrisLootReference` | Loot tables for containers generated here. |
| `blockDrops` | `IrisBlockDrops[]` | Custom drops for blocks broken here. |
| `caves` | string list | One named noise profile and any number of [tunnel and cavern designs](/iris/15-caves-carving). |
| `caveMode` | enum | Use `ADD`, `REPLACE` or `DISABLE` for inherited shapes. Noise selection is independent. |
| `caveProfile` | `IrisCaveProfile` | Overrides the region cave profile for this biome. |
| `hydrologyPolicy` | `IrisHydrologyPolicy` or `null` | Final policy layer for rainfall, pond density, climate zones and their wetness bounds, stream and pond permissions, fluid, water plants, shore biomes, and, for a cave biome, its cave pools and crevasses. Set fields override the selected region and dimension; see [36b - Hydrology Policy](/iris/36b-river-policy). |

The mountain biomes of Overworld and Underworld raise `rainfall` and `pondDensity`, so mountains carry more streams and ponds than the regions around them, and the volcanic biomes set `fluid` to `lava` and `climateZones` to `false`, so their ponds and lakes, and the streams and rivers that start in them, are lava in every climate zone, while a river that only crosses a volcanic biome keeps its own fluid.

Placements are gathered per chunk from the biome at the chunk center, the cave biome at the same point, the region and the dimension. A cave biome adds objects and decorators, and those structures that start underground: placements with `"anchor": "HEIGHT_BAND"`. The land above has a biome of its own, so a placement with `SURFACE` never starts for a biome that lies only in caves. Pack validation names such placements.

A structure of a cave biome belongs to the whole column, whatever its height. Set `minHeight` and `maxHeight` to the heights your caves have. The biomes that a dimension places with `carving`, or a cave places in its rooms, hold only at some heights and add no structures.

## When a biome uses content this version does not have

A pack authored on a newer Minecraft can name blocks, entities, and vanilla biomes an older server does not have. Iris checks every key against the live registry when the pack loads and gates the biome accordingly. There are no version fields; see [25 - Pack Management](/iris/25-pack-management) for the gate, the startup listing, and `/iris pack compat`.

| What is missing | Effect on the biome |
|-----------------|---------------------|
| A block of Minecraft in `layers`, `slab`/`wall` palettes, a decorator palette, a deposit, or any other block field on the biome | The biome is excluded. It does not generate on that version and is removed from every region land, sea, shore, and cave pool that listed it, and from `children`, `floatingChildBiomes`, carving entries, and `hydrologyPolicy.shoreBiomes`. A dimension `subterrainFeatures` entry that names it as `biome` is dropped; one that names it as `childBiome` uses its `biome` instead |
| A block of a mod or plugin in one of those fields | The block leaves its palette and the other blocks stay. A layer, decorator or deposit without a block left is dropped, and the biome keeps generating. A biome that loses all of its layers shows the `rockPalette` of the dimension |
| `derivative` or `vanillaDerivative`, a biome of a later Minecraft version | The biome keeps generating with an older biome in its place: `dark_forest` for `pale_garden`, `dripstone_caves` for `sulfur_caves` and `ice_caves`, `birch_forest` for `dappled_forest`. Its mobs and sounds are those of the older biome. `/iris pack compat` lists it as substituted |
| `derivative`, any other biome | The biome is excluded, exactly as for a missing block of Minecraft |
| `vanillaDerivative`, any other biome | The entry is dropped. Structure eligibility falls back to `derivative` and the biome keeps generating |
| A `biomeScatter` or `biomeSkyScatter` entry | That entry is dropped from the list. Remaining entries still disperse; an emptied list falls through to `biomeScatter`, then to `derivative` |
| An entity in a `customDerivitives` spawn | The spawn is dropped before the custom-biome datapack JSON is written, so the datapack stays loadable and the custom biome keeps generating |
| The `ambientParticle` of a `customDerivitives` entry | The custom biome has no ambient particle and keeps generating |
| A potion effect in `effects` | The effect is dropped individually. The biome keeps generating |
| An entity in a referenced `IrisEntity`, or a spawner with nothing left | The entity is excluded, spawns naming it are dropped, and a spawner left with no spawns is excluded and its references dropped. See [23b - Entities & Spawners](/iris/23b-entities-spawners) |
| A block only used by an object palette | The object is dropped from that placement's pool, not the biome. See [20 - Object Placement](/iris/20-object-placement) |

The exclusion cascades upward. A region left with no land biomes is excluded in turn, and a dimension left with no regions makes the pack unusable on that version.

Declaring a `blockFallbacks` entry on the dimension turns a missing block into a substitution and keeps the biome generating. See [11 - Dimensions](/iris/11-dimensions).

## Floating child biomes (`IrisFloatingChildBiomes`)

Island selection, shape, and altitude use the current world's seed and parent biome. Loading another world or sampling another parent first does not change these fields for an otherwise identical world.

`floatingChildBiomes` builds islands in the air above columns owned by this biome. Each entry names a target biome whose generators, layers, derivative, decorators and objects supply the island look; the entry's own fields control size, shape, altitude, rarity and internal water. With `mergeFloatingChildBiomes: false` (the default), `pickerStyle` and `rarity` choose one entry per column. With it true, every entry samples independently and islands may intersect. With `bottomPaletteMode: "DEPTH"`, a target biome with `lockLayers: true` aligns its bands by source height, including across islands of different thickness and internal air gaps. `MIRROR_TOP` and `CUSTOM` retain their top/underside palette selection.

A floating target does not need to be listed in a region. Iris registers every biome that generation can reach for spawns, placements, structures and lookups. That covers region roots, carving biomes, `children`, carving replacements and floating targets.

### Target, footprint and altitude

| Field | Default / range | What it does |
|-------|-----------------|--------------|
| `biome` | `""` | Target biome key. Empty, missing, or the parent own key means reuse the parent. |
| `rarity` | `1` (1-512) | Relative share when several entries compete for a column. Lower is more common. |
| `footprintStyle` | `SIMPLEX` | 2D outline noise. `CELLULAR` gives angular shards. `VASCULAR` gives branching strips. `CLOUDS` gives large irregular blankets. Fracture it for swirled silhouettes. |
| `footprintThreshold` | `0.5` (0-1) | Minimum footprint sample that counts as island. `0.0` is a continuous sky blanket. `0.8` is sparse scattered islands. `1.0` produces nothing. |
| `pickerStyle` | `SIMPLEX` | Chooses which entry owns a column when entries are not merged. Use a large zoom so each entry owns broad coherent regions. |
| `altitudeStyle` | `SIMPLEX` | Varies the island base between the two height bounds. Large zoom keeps one island at one altitude. |
| `minHeightAboveSurface` / `maxHeightAboveSurface` | `160` / `210` (0-2032) | Despite the names, these are absolute world Y bounds for the island base, independent of the terrain below. |
| `minAbsoluteY` | `null` | Optional clamp that pushes the base up so the hanging tail stays above this Y. |
| `maxAbsoluteY` | `null` | Optional clamp that pulls the island top down. |

### Edge, top and underside shape

| Field | Default / range | What it does |
|-------|-----------------|--------------|
| `edgeTaperWidth` | `10` (2-32) | Width in blocks of the rounded transition from the outline to full thickness. Small values give a hard rim. Large values give a broad domed underside. |
| `edgeTaperExponent` | `1.0` (0.25-4) | Curve of that transition. Below 1 fills the rim out. Above 1 keeps it thin. |
| `edgeTaperVariationStyle` | `SIMPLEX` at zoom `0.18` | Varies the taper width coherently without moving the outline. |
| `edgeTaperVariationAmplitude` | `0` (0-8) | How much local widening or narrowing that style applies. `0` disables it. The runtime keeps the resulting width inside 2-32 so rims stay connected. |
| `topShapeMode` | `BIOME` | `BIOME` runs the target biome's own generators, so a mountains target grows real peaks. `NOISE` uses `topShapeStyle` as a heightmap. `FLAT` is a constant slab. |
| `maxTopHeight` | `40` (0-512) | Ceiling on how far the top rises above the base. |
| `topShapeStyle` | `SIMPLEX` | Heightmap used when the mode is `NOISE`. |
| `topShapeAmp` | `1` (0-1) | Scales that noise-driven profile down. |
| `bottomStyle` | `SIMPLEX` | Underside noise. `VASCULAR` gives drippy roots. `FRACTAL_RM_SIMPLEX` crystalline spikes. `SIMPLEX` smooth bowls. |
| `bottomDepthMin` / `bottomDepthMax` | `4` / `20` (0-512) | Tail depth range below the base. |
| `bottomExponent` | `1` (0.1-8) | Bias on tail depth. Above 1 makes deep tails rare spikes. Below 1 makes most of the underside deep. |
| `maxThickness` | `96` (1-512) | Hard cap on total top-to-bottom thickness. |
| `wallWarpStyle` | `null` | Optional 3D noise that offsets the footprint sample per Y layer, so walls meander instead of extruding straight. |
| `wallWarpAmplitude` | `6` (0-64) | Maximum wall displacement. Ignored without `wallWarpStyle`. |

### Materials, fluids and carving

| Field | Default | What it does |
|-------|---------|--------------|
| `bottomPaletteMode` | `DEPTH` | `DEPTH` runs normal top-down layers. `MIRROR_TOP` mirrors the shallow palette onto the underside. `CUSTOM` uses `bottomPalette` near the underside and the target palette near the top. |
| `bottomPalette` | `[]` | Layers used only by `CUSTOM`. |
| `localFluidHeight` | `null` | Fluid surface relative to the island base. Set it to fill dips in the top profile with ponds. `null` means no internal water. |
| `fluidBlock` | `minecraft:water` | Block used for those pools. |
| `carveStyle` | `null` | Direct 3D pocket noise inside the island. |
| `carving` | `""` | Dimension carving-entry id or biome key. Dimension entries resolve first, and their cave profile overrides `carveStyle`. |
| `carveThreshold` | `1` (0-1) | With `carveStyle`, noise above this becomes air (`1` means no carving, `0.55` heavy swiss cheese). With `carving`, it biases the referenced cave profile instead. |

### Decoration and objects

| Field | Default | What it does |
|-------|---------|--------------|
| `inheritDecorators` | `true` | Apply the target biome decorators to the island top only where an actual solid supporting block remains. |
| `inheritObjects` | `true` | Place on the island top what the target biome places on its surface, from `objects` and from `proceduralObjects.recipes`. |
| `objectShrinkFactor` | `1` (0.01-1) | Uniform scale for inherited, extra and free-floating objects. Drop it to about `0.5` so full-size trees do not dwarf a small island. |
| `extraObjects` | `[]` | Extra placements on the island top, whatever `topObjectMode` says. |
| `floatingObjects` | `[]` | Placements that float in the air above or below the island. `translate.y` sets their height, see [the example](#objects-in-the-air). |
| `topObjectMode` | `INHERIT_ONLY` | `INHERIT_ONLY` ignores `topObjectOverrides`. `MERGE` places them after the inherited objects and recipes. `REPLACE` places only the overrides. |
| `topObjectOverrides` | `[]` | Consumed according to `topObjectMode`. |
| `bottomObjectMode` | `INHERIT_ONLY` | `INHERIT_ONLY` places nothing on the underside. `MERGE` and `REPLACE` behave identically because there is no inherited bottom set. |
| `bottomObjectOverrides` | `[]` | Placements flipped 180 degrees around X, turned to a random side and set flush against the lowest solid face. Directional blocks (stairs, doors, slabs) will not survive the flip. Use logs, leaves, stone, ice or glass. |
| `color` | `null` | Color on the maps of Iris Studio. |

The fields for chance, density, `separation`, `scale` and `mirror` work on an island as they do on the ground. `chance` is rolled once per chunk. `separation` holds between all islands of the dimension, apart for the top, the underside and `floatingObjects`, but not between an island and the ground below it.

An object on the top stands upright on its lowest layer and is not turned. Every solid column of it, the crown included, needs island below it, and the height of the island may differ there by at most 4 blocks from the spot it stands on. Otherwise Iris leaves the object out. Lower `objectShrinkFactor` when a small island stays bare. On the top and on the underside, `rotation`, `translate`, `slopeCondition`, `clamp` and the collision lists do not count.

A [ground filter](/iris/20-object-placement#ground-filter) on an island object checks the island's own blocks: the top block for top objects, including `extraObjects`, and the underside block for `bottomObjectOverrides`. `floatingObjects` have no ground and ignore it.

```json
{
  "floatingChildBiomes": [{
    "biome": "temperate/plains",
    "rarity": 2,
    "footprintStyle": { "style": "SIMPLEX", "zoom": 0.8 },
    "footprintThreshold": 0.7,
    "minHeightAboveSurface": 160,
    "maxHeightAboveSurface": 210,
    "topShapeMode": "BIOME",
    "bottomDepthMin": 6,
    "bottomDepthMax": 28,
    "objectShrinkFactor": 0.6,
    "inheritDecorators": true,
    "inheritObjects": true
  }]
}
```

#### Objects in the air

`floatingObjects` always use the [mode `FLOATING`](/iris/20-object-placement#mode-values), whatever `mode` the placement names. `translate.y` is the height of the lowest block, counted from the bottom of the world and not from the island. Without it, the object lies at the bottom of the world.

In a dimension that starts at Y -64, this field of the island puts a small rock between Y 266 and Y 286, in about a third of the chunks the island covers:

```json
{
  "floatingObjects": [{
    "place": ["islands/small-rock"],
    "chance": 0.3,
    "translate": { "y": 330, "yRandom": 20 }
  }]
}
```

## Overworld samples

### Land biome: `biomes/temperate/plains.json`

```json
{
  "name": "Plains",
  "color": "#42A616",
  "rarity": 2,
  "derivative": "minecraft:plains",
  "vanillaDerivative": "minecraft:plains",
  "generators": [{ "min": 7, "max": 23, "generator": "plain" }],
  "biomeStyle": { "style": "SIMPLEX" },
  "wall": { "palette": [{ "block": "minecraft:stone" }, { "block": "minecraft:andesite" }] },
  "layers": [
    { "palette": [{ "block": "minecraft:grass_block" }] },
    { "minHeight": 2, "maxHeight": 2, "palette": [{ "block": "minecraft:dirt" }] },
    "snippet/biome-palette/soil/dirt-coarse-1-3",
    { "minHeight": 6, "maxHeight": 18,
      "palette": [{ "block": "minecraft:dirt" }, { "block": "minecraft:stone" }] }
  ]
}
```

A shallow band 7 to 23 blocks above the water. Four layers ending in a thick speckled dirt/stone blend so the transition to bedrock rock is not a hard line. The third is a [snippet](/iris/24-pack-mods-snippets): 1 to 3 blocks of dirt and coarse dirt. A stone/andesite `wall` so cliff faces do not show dirt. The real file also carries `decorators`, `proceduralObjects`, `customDerivitives` and `terrain3D`.

### Parent with a child and a custom biome: `biomes/temperate/oak-forest.json`

```json
{
  "name": "Oak Forest",
  "derivative": "minecraft:forest",
  "vanillaDerivative": "minecraft:forest",
  "customDerivitives": [{
    "id": "temperate_oak_forest",
    "skyColor": "#8CB6DB",
    "fogColor": "#BAD4DF",
    "waterColor": "#498AA1",
    "waterFogColor": "#1A4351",
    "grassColor": "#85A64B",
    "foliageColor": "#6A963B"
  }],
  "children": ["temperate/oak-forest-extended"],
  "generators": [
    { "generator": "woodland", "max": 29, "min": 7 },
    { "generator": "rare-hills", "max": 44, "min": 0 }
  ]
}
```

The custom derivative only changes colors. `derivative` and `vanillaDerivative` stay on `minecraft:forest` so forest structures and forest tags still apply.

## Minimal biome JSON

```json
{
  "name": "Starter Plains",
  "derivative": "minecraft:plains",
  "vanillaDerivative": "minecraft:plains",
  "generators": [{ "generator": "flat", "min": 96, "max": 96 }],
  "layers": [{ "palette": [{ "block": "minecraft:grass_block" }] }]
}
```

Needs `generators/flat.json` to exist. Everything else in the file has a working default.

## Create a biome

1. Create `biomes/<path>/<name>.json`. The path is the load key regions will reference. Pick it before you wire anything.
2. Set `name`, `derivative` and `vanillaDerivative`.
3. Add one `generators` link. Make sure the referenced generator file exists.
4. Define `layers` from the top down: surface, subsoil, then a blend into stone.
5. Add the key to exactly one region role first: land, sea, shore or cave.
6. Set the dimension `focus` to the key. Validate. Open a studio world. Confirm surface blocks, terrain Y and the relationship to the water line.
7. Add `wall` if the biome makes cliffs. Then add decorators. Then add objects. One group at a time.
8. For variants, create the child file and list it in the parent `children`. Never list it in a region.
9. For colors, tags or mob spawns, add `customDerivitives` with a unique `id`. Then reopen the world so the datapack installs.
10. Remove `focus`. Confirm the biome still appears through ordinary region selection.

Related:

- [12 - Regions](/iris/12-regions)
- [14 - Generators & Noise](/iris/14-generators-noise)
- [15 - Caves & Carving](/iris/15-caves-carving)
- [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits)
- [17 - Procedural Objects](/iris/17-procedural-objects)
- [19 - Objects](/iris/19-objects)
- [20 - Object Placement](/iris/20-object-placement)
- [23 - Loot](/iris/23-loot)
- [23b - Entities & Spawners](/iris/23b-entities-spawners)
- [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough)
- [44 - Biome Catalog](/iris/44-biome-catalog)
- [48 - Mod Worldgen](/iris/48-mod-worldgen)
