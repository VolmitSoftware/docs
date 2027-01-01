---
title: "Dimensions"
description: "Iris documentation: Dimensions"
published: true
date: 2026-12-31T06:45:11.928Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
A dimension is the root object of a pack. It sets world height, sea level, the regions that supply biomes, and which generation features are enabled. The file lives at `dimensions/<loadKey>.json`, and every other pack resource hangs off it. Some fields form a permanent contract with the world folder; the rest can change on every save. This page splits those two groups.

[Iris Studio](/iris/studio) writes this file for you while you [design a dimension](/iris/studio/30-wizard-project) step by step. The settings list for [dimensions](/iris/studio/settings/dimensions) has every key with its default and its limits.

## Decide these before you create a world

Choose the dimension key, height, environment, dimension options or borrowed dimension type, and lighting before creating a world. Close and reopen the studio world after changing these fields.

> On a production world the generated type is stored in Minecraft's registry. **Changing the contract means recreating the world.**
{.is-warning}

| Field | Why it is a contract |
|-------|----------------------|
| Dimension file name (load key) | Becomes the dimension type key `iris:<sanitized load key>`. If you rename the file, the world looks for a dimension type that no longer exists |
| `dimensionHeight` | Sets the build floor and ceiling for the world |
| `logicalHeight` | Written into the same dimension type |
| `environment` | Selects the vanilla dimension template and the Bukkit world environment. `NORMAL` and `CUSTOM` share an Overworld type template but remain distinct world environments |
| `dimensionOptions` | Overrides the generated type's portal scale, light, time, clouds, spawning limits, and gameplay flags |
| `fullbright` | Lights every block of the dimension evenly |
| `borrowedDimensionType` | Modded only. Uses an already registered dimension type instead of a generated one |

Everything else reloads in an open studio world and applies to newly generated chunks: regions, zooms, noise styles, image-map resources and bindings, palettes, ores, deposits, caves, structures, decoration, loot, and `worldBoundary`. Iterate on those freely. Already generated chunks keep the content they were built with. A boundary reload updates the native border without regenerating terrain.

## External terrain transforms

Install the transform provider alongside Iris and add its descriptor to the dimension before generating terrain. For ShadowRealm's Poly provider:

```json
"terrainTransform": {
  "id": "shadowrealm:poly",
  "version": "1",
  "settings": {}
}
```

Omit `terrainTransform` to use ordinary Iris generation. `id` selects the provider, `version` requires its exact algorithm version, and `settings` supplies the provider's string-valued options. These values are retained with the world's pack history. Keep every provider version required by that history installed.

Transforms edit natural terrain before Iris places objects and decorations. Existing generated chunks stay unchanged. Provider development is covered in [API - Modded](/iris/94-api-modded).

## File location and load key

The load key is the path under `dimensions/` with `.json` removed. `dimensions/overworld.json` is key `overworld`. `dimensions/foo/bar.json` is key `foo/bar`. The world create and studio open commands take that key.

The dimension type key is the load key lowercased, with path separators and any character outside `a-z0-9_-./` replaced by `_`. Two keys that sanitize to the same string collide, so keep keys distinct in more than punctuation.

`/iris studio create name=mypack` writes `dimensions/mypack.json` with a matching `name`. Keep the file name and the load key stable once a world exists.

## Role in the pack graph

```
Dimension → regions[] → Region → land/sea/shore/cave biomes[] → Biome → generators[]
          → ores, deposits, depositVariants, overlayNoise
          → imageMaps[] → image-maps/<key>.json → images/<source>.png
          → caves[], caveProfile, carving[], subterrainFeatures[], structures[], importedStructures, importedFeatures
          → loot, entitySpawners, blockDrops
```

Dimensions can name biomes directly through `focus`, `carving`, `subterrainFeatures` and `hydrologyPolicy.shoreBiomes`; shore biomes count only where a `shoreBiomeWidth` above `0` applies to the list. Ordinary surface pools are reached through regions. Feature-owned biomes do not also need a region-list reference.

## Engine mode

`mode.type` controls which generation features are available. Use `OVERWORLD` for complete worlds, including Nether- or End-themed packs: `upperDimension` gives it a ceiling, and `floatingChildBiomes` on a biome gives it floating islands. `SUPERFLAT` generates only terrain and biomes.

```json
{
  "mode": { "type": "OVERWORLD" }
}
```

| Type | Generated content | Use it when |
|------|----------------------------|-------------|
| `OVERWORLD` | All configured terrain, biomes, caves, objects, structures, deposits, decoration and entities | Complete worlds |
| `SUPERFLAT` | Terrain and biomes only | Noise or biome-layout previews, or a bare world |

An omitted `mode` runs `OVERWORLD`; the bundled overworld pack writes it out. `mode` is a snippet type (`dimension-mode`), so `"mode": "snippet/dimension-mode/overworld"` is also valid.

## Vertical layout: height, sea level, bedrock

Height settings use either absolute world Y or a height measured from the build floor:

- `dimensionHeight.min` / `dimensionHeight.max` are **world Y**.
- `fluidHeight` is **world Y**. Sea level ends up at the world Y you wrote. The bundled overworld sets `fluidHeight` 50 with `min` -256, so its ocean surface is at world Y 50.
- `caveLavaHeight` is **height above the build floor**. World Y = `caveLavaHeight + dimensionHeight.min`. The default 8 with a min of -64 puts the cave lava ceiling at world Y -56.
- Bedrock is placed at world Y `dimensionHeight.min`.

Biome generator heights are relative to sea level. A biome generator entry with `min` 4 / `max` 10 produces terrain 4 to 10 blocks above `fluidHeight`. Iris clamps the result to the dimension height range. How the resulting height picks land, shore, or sea biomes is described in [12 - Regions](/iris/12-regions#the-shore-band).

```json
{
  "dimensionHeight": { "min": -64, "max": 320 },
  "logicalHeight": 384,
  "fluidHeight": 63,
  "bedrock": true,
  "caveLavaHeight": 8
}
```

That fragment is a vanilla-shaped world: floor -64, ceiling 320, sea 63, bedrock -64, cave lava below -56.

Minecraft imposes hard rules on the generated dimension type. Iris fails when they are broken; it does not clamp them.

- `dimensionHeight.max - dimensionHeight.min` must be a multiple of 16, and between 16 and 4064.
- `dimensionHeight.min` must be a multiple of 16, and between -2032 and 2031.
- `logicalHeight` must be a whole number between 0 and the total height.
- An explicit `dimensionHeight` must be a range object or a resolvable range snippet; `null`, missing snippets, and malformed or non-finite endpoints are invalid.

`/iris pack validate` reports all three as blocking errors before Iris creates a world or opens a studio world.

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `dimensionHeight` | `IrisRange` | `{ "min": -64, "max": 320 }` | The world build floor and ceiling in world Y. Raise `max` for tall mountain packs. Lower `min` for deep-cave packs. Contract field: pick it once per world |
| `logicalHeight` | int | `256` | The vanilla logical height of the generated dimension type. Gameplay teleports respect this ceiling (nether portal search, chorus fruit). Usually set it equal to the total height. Contract field |
| `fluidHeight` | int | `63` | World Y of the ocean surface. Every biome generator height is measured from this baseline. If you lower it, the same biome generators produce taller land. If you raise it, low biomes drown. Changes apply to new chunks after a pack update |
| `bedrock` | boolean | `true` | Writes a bedrock layer at the build floor. Turn it off for void-bottom or stacked-dimension packs |
| `caveLavaHeight` | int | `8` | Height above the build floor at or below which carved cave space fills with lava instead of air. Raise it to flood deep caves. Set it to 0 for dry caves. Explicit fluid intent from a carver overrides this |
| `name` | string | `"A Dimension"` | Display name shown by commands and the studio scoreboard. Cosmetic |
| `version` | int | `1` | A stamp you control. Iris does not act on it. It exists so pack updates can be recognized. Change it when publishing a new pack version |

## Terrain sampling

Set sampling intervals in the dimension before creating a new world:

```json
{
  "terrainSamplingStep": 4,
  "biomeBoundsSamplingStep": 16,
  "caveDensitySamplingStep": 4
}
```

`terrainSamplingStep` and `caveDensitySamplingStep` accept `1`, `2`, `4`, or `8` and default to `1`. `biomeBoundsSamplingStep` accepts `4`, `8`, `16`, or `32` and defaults to `4`. Larger intervals reduce sampling and change the generated terrain. Preview the result with your pack and seed before creating the production world.

| Field | Effect |
|---|---|
| `terrainSamplingStep` | Interpolates procedural surface heights between shared horizontal samples. Larger values smooth small height features. Image maps retain their configured sampling, and rivers, volumetric terrain, biomes, structures, and decoration still generate |
| `biomeBoundsSamplingStep` | Spaces horizontal samples of blended biome height ranges. Larger values smooth changes in those ranges. Each generator keeps its configured interpolation method and radius; image maps retain their configured sampling |
| `caveDensitySamplingStep` | Interpolates cave density vertically in eligible adaptive cave profiles. Module height bounds, surface protection, and fluid rules remain active. Exact profiles and expression-driven styles keep their original evaluation |

World pack snapshots retain these values. Editing the authoring pack does not change an existing production world's snapshot; use the normal [pack update workflow](/iris/25-pack-management) to adopt a changed pack.

## Environment and dimension-type options

`environment` picks the vanilla dimension template Iris starts from; `dimensionOptions` overrides individual attributes of it. Together they control sky, fog, ambient light, portal scale, whether beds work, whether raids can start, and the rest of the dimension-type surface. **They do not change terrain.** Examples are in [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough).

```json
{
  "environment": "NETHER",
  "dimensionOptions": {
    "ultrawarm": "TRUE",
    "skylight": "FALSE",
    "ceiling": "TRUE",
    "coordinateScale": 8,
    "ambientLight": 0.1
  }
}
```

| `environment` | Base template |
|---------------|---------------|
| `NORMAL` | Overworld |
| `NETHER` | Nether |
| `THE_END` | End, with the dragon fight, end gateways and exit portal |
| `CUSTOM` | Overworld |

`fullbright` is a shortcut for an `ambientLight` of `1.0`. It lights the world evenly with a white ambient light, so nothing is darker in one place than in another. On Minecraft 26.1.2 and newer, monsters that need darkness spawn there as they do in the base template. On 1.20.1 and 1.21.1 light and darkness are one number, so those monsters only come out of the spawners in structures.

Tri-state options are `DEFAULT`, `TRUE`, or `FALSE`. `DEFAULT` inherits from the base template. Numeric options use `-1` as "unset".

| `dimensionOptions` field | Default | Effect |
|--------------------------|---------|--------|
| `ultrawarm` | `DEFAULT` | Water evaporates, sponges dry, snow golems melt, lava spreads fast and thin, dripstone drips lava. Set `TRUE` for nether-like packs |
| `natural` | `DEFAULT` | When false, compasses spin and beds cannot set spawn or be slept in. When true, nether portals spawn zombified piglins and creaking hearts activate |
| `piglinSafe` | `DEFAULT` | When false, piglins and hoglins zombify here |
| `respawnAnchorWorks` | `DEFAULT` | When false, a respawn anchor explodes instead of setting spawn |
| `bedWorks` | `DEFAULT` | When false, beds explode instead of sleeping |
| `raids` | `DEFAULT` | Whether Bad Omen can start a raid here |
| `skylight` | `DEFAULT` | Whether the dimension receives sky light at all. `FALSE` makes a permanently dark world regardless of the terrain ceiling |
| `ceiling` | `DEFAULT` | Declares a logical bedrock ceiling to the client and to gameplay rules. Independent of whether terrain actually has a roof |
| `coordinateScale` | `-1` (unset) | Portal coordinate multiplier when travelling out of this dimension. `8` reproduces nether-style compression |
| `ambientLight` | `-1` (unset) | 0 to 1. Raises the light floor so caves are never fully black. A resolved `1` works like `fullbright` |
| `fixedTime` | `-1` (unset) | Locks the time of day to this tick value. Leave unset for a normal day cycle |
| `cloudHeight` | `-1` (unset) | Y of the cloud layer, between -2032 and 2031. `null` disables clouds |
| `monsterSpawnBlockLightLimit` | `-1` (unset) | 0 to 15. Maximum block light at which hostile mobs may spawn |

### Borrow an existing dimension type

On Fabric, Forge, and NeoForge, `borrowedDimensionType` makes the world use a dimension type that is already registered, such as `minecraft:the_end` or a mod's type, instead of the type Iris generates. Sky, fog, lighting, and the other dimension-type settings then come from that type, and `dimensionOptions` and `fullbright` are ignored. Iris writes no dimension type for this dimension.

```json
{
  "borrowedDimensionType": "examplemod:skylands",
  "dimensionHeight": { "min": 0, "max": 256 }
}
```

| Rule | Detail |
|---|---|
| Key | A lowercase namespaced dimension type key. An empty string generates a type as usual |
| Floor | `dimensionHeight.min` must equal the type's `min_y` |
| Ceiling | `dimensionHeight.max` must not exceed the type's top, `min_y + height` |
| Platform | Bukkit-family servers reject the field during pack validation |
| Contract | Pick it once per world. Close and reopen the studio world after changing it |

A height mismatch refuses generation when the world loads, before any chunk is written. The worldgen catalog lists each type's `minY` and `height`. `/iris datapack install` writes no dimension-type override for a dimension that borrows a type, and such dimensions are not offered as World Types on the singleplayer Create New World screen. To generate a mod's existing dimension from a borrowing pack, run `/iris replace` on it; see [48 - Mod Worldgen](/iris/48-mod-worldgen#replace-a-mod-dimension).

## Regions and spatial layout

Use a list of keys to select by each region's `rarity`. To set proportions for this dimension alone, replace one or more keys with a region and its weight.

```json
{
  "regions": [
    { "region": "temperate", "weight": 3 },
    "frozen"
  ]
}
```

Here `temperate` gets the first three quarters of the selection noise range and `frozen` gets the last quarter. In a weighted list a plain key counts as one. Weights are integers from 1 to 1,000 and default to 1. The shape of the noise affects the actual area covered. Each region can set its own [biome weights](/iris/12-regions#rarity-and-list-order).

`regions` is the only mandatory content link in the file. Region selection happens first, per column. `regionStyle` picks the region. `continentalStyle` and `landChance` decide land versus sea inside it. Then the land, sea, shore, and cave biome styles pick a biome from that region's lists. The zoom fields scale the noise inputs. Higher zoom means larger, slower-changing features.

```json
{
  "regions": ["temperate", "frozen", "tropical"],
  "landChance": 0.69,
  "regionZoom": 16.15,
  "biomeZoom": 1.0
}
```

Tune this group in a [studio world](/iris/25-pack-management#studio-worlds) with a fixed seed, or on the [maps](/iris/studio/50-maps) of Iris Studio. Compare the same coordinates between reloads. Every field here is safe to hotload.

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `regions` | keys or weighted regions | empty | The region load keys this dimension may place. Required. An empty list produces a world with no biomes to select. Add a region here after you create its file, or the file never generates |
| `landChance` | double | `0.625` | Fraction of continental noise that becomes land. Push toward 1.0 for a continental world. Push toward 0.0 for an archipelago or ocean world |
| `regionZoom` | double | `1` | Scales region cells. Small values give many small climate patches. The bundled overworld uses `16.15` for continent-sized climate bands |
| `landZoom` | double | `1` | Scales the land-biome selection space independently of regions. Raise it to make each land biome patch bigger without changing where regions sit |
| `seaZoom` | double | `1` | Same, for ocean biomes |
| `continentZoom` | double | `1` | Scales the land/sea mask. Raise it for fewer, larger continents |
| `biomeZoom` | double | `1` | Global multiplier over every biome selection stream. The quickest way to make all biomes uniformly bigger or smaller |
| `regionStyle` | `IrisGeneratorStyle` | `CELLULAR_IRIS` | Noise style that shapes region borders. Change it when region edges look too regular or too noisy. Give the style a `fracture` to bend the borders; see [generator style](/iris/14-generators-noise#generator-style) |
| `continentalStyle` | `IrisGeneratorStyle` | `CELLULAR_IRIS` | Noise style for the land/sea mask. This is what coastlines look like |
| `landBiomeStyle` / `seaBiomeStyle` / `shoreBiomeStyle` / `caveBiomeStyle` | `IrisGeneratorStyle` | `CELLULAR_IRIS` | Per-category biome border shapes. Cellular styles give patchwork borders. Simplex-family styles give organic blobs |
| `focus` | string | `""` | Forces the whole world to one biome load key, in the **land** role. A sea biome under `focus` generates as land, so sea and shore structure eligibility never runs. Testing only. Remove it before you publish the pack |
| `focusRegion` | string | `""` | Forces the whole world to one region load key. Testing only. Remove it before you publish the pack |

## Authored underground features

`subterrainFeatures` is a list of bounded underground fault, cenote, lava-tube, terrace and gallery definitions. Each entry supplies a unique stable `id`, `family`, `biome`, absolute `worldYRange`, placement `spacing` and `probability`, and geometry and material settings. The entire feature including its solid seals must fit its Y band and the dimension height. Optional `fluid: "WATER"` or `"LAVA"` selects the retained fluid independently of geometry; omission uses water for cenotes/terraces and lava for lava tubes. Tectonic faults remain dry.

The feature biome owns only its air, water and lava volume. Solid rims, shelves, walkways and pillars remain protected against unrelated carving and placement. See [Authored Subterrain Features](/iris/15b-subterrain-features) for every field and configuration examples. Use `family: "GALLERY"` and `layout` to select an interior, `childBiome` for its secondary passages and `accent` for a contrasting structural block.

## Hydrology

`hydrology` turns on rivers, streams, ponds and lakes that follow the drainage of the terrain, plus sea inlets on low coasts and pools in carved caves: hollows fill until they spill, every column drains downhill to the sea, the flow gathers into channels sized by their catchment, and the ground is reshaped into beds, shores and banks. `hydrologyPolicy` on the dimension sets the rainfall, pond density, climate-zone exemption, wetness bounds, permissions, fluid, water plants, shore biomes, cave pools and crevasses that every region and biome inherits. Hydrology plans are stored per world, keyed by the seed, the whole pack content, the world height, the generator version and the hydrology settings, and rebuilt when any of those changes; chunks generated earlier keep their water.

```json
{
  "hydrology": {
    "enabled": true,
    "fluids": [
      { "name": "water", "palette": { "palette": [{ "block": "minecraft:water" }] } }
    ]
  },
  "hydrologyPolicy": {
    "rainfall": 1.2,
    "pondDensity": 1.5,
    "shoreBiomes": ["temperate/shore/beach"],
    "shoreBiomeWidth": 4
  }
}
```

| Key | What it controls |
|-----|------------------|
| `climate` | Wet and dry zones laid out by noise: wet zones keep the configured rainfall and pond density, and dry zones keep only the `dryRainfall` share of them, so they start few or no streams and ponds of their own |
| `drainage` | How hollows fill and spill, how deep a hollow is breached instead of filled, how stream heads thin out in dry areas, and where catchment stops growing |
| `tiers` | The size classes of flowing water, each with its catchment threshold, half-width, depth, inset, cascades and waterfall drop, bank band and bank style, estuary, delta, materials, plants and fluid |
| `ponds` | Natural ponds in hollows, seeded cups and the chains of cups along streams, dams, freeboard, climate drawdown, shore shape, materials and plants |
| `lakes` | The area range of hollows that become single-level lakes |
| `deformation` | How far ground is raised to hold water, the bank slopes and noise, and the cave mask under water |
| `underground` | Sea inlets that wind inland from low coasts at sea level, grottos that run into tall coasts as sea caves, and pools on the floors of carved caves |
| `fluids` | Named fluid profiles that tiers, ponds, cave pools and policies fill with |
| `prefetchRings`, `persist` | Planning windows prepared ahead of generation, and whether plans are saved with the world |

Every field, with its range and default, is on [36 - Hydrology](/iris/36-rivers). Falling water at waterfalls and cascades and cave pools are written through the mantle, so they need `useMantle: true` and `RIVER_HYDROLOGY` absent from `disabledComponents`; cave pools also need `carvingEnabled` with `CARVED` not disabled. Still surface water does not depend on the mantle.

Automatically placed biome and region objects never stand on water, shore or dam columns. An explicit-Y placement or `/iris object paste` remains available for deliberate construction in the water.

## Rock, fluid, and overlay noise

`rockPalette` is the material the terrain column is filled with below the biome's own surface layers. `fluidPalette` is what fills ocean columns and any cave aquifer that allows fluid. Both are full weighted palettes. "Stone" can be a blend of stone, andesite and tuff. "Water" can be lava, or a custom mod fluid.

```json
{
  "rockPalette": {
    "palette": [
      { "block": "minecraft:stone", "weight": 6 },
      { "block": "minecraft:andesite", "weight": 2 },
      { "block": "minecraft:tuff" }
    ]
  },
  "fluidPalette": { "palette": [{ "block": "minecraft:water" }] }
}
```

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `surfaceLayerFallback` | `ROCK` or `TOP_LAYER` | `ROCK` | Surface material when all biome layers are rejected. `TOP_LAYER` emits one block from the first layer despite its slope gate or zero thickness; `ROCK` leaves the dimension rock exposed. Biomes can override this. Applies to ordinary and locked layers, within their depth limits |
| `rockPalette` | `IrisMaterialPalette` | `stone` | Subsurface fill for every column that a biome layer does not claim. Change it for a themed world (deepslate planet, sandstone desert world). Biomes and regions can override it locally |
| `fluidPalette` | `IrisMaterialPalette` | `water` | Blocks used for ocean columns and for cave aquifers that allow fluid. Set it to lava for a magma world |
| `overlayNoise` | `IrisShapedGeneratorStyle[]` | empty | Extra height noise summed on top of the interpolated biome height, everywhere, ignoring biome boundaries. Use it for a global roughness or a world-wide swell that must not follow biome edges |
| `hydrology` | `IrisHydrology` or `null` | `null` (no hydrology) | Rivers, streams, ponds and lakes that follow the drainage of the terrain, sea inlets and cave pools, with their climate zones, tiers, pond, lake and underground settings, terrain shaping and fluids. See [36 - Hydrology](/iris/36-rivers) |
| `hydrologyPolicy` | `IrisHydrologyPolicy` or `null` | `null` (rainfall and pond density `1`, climate zones applied with their wetness unbounded, streams and ponds allowed, no shore biomes) | Dimension-wide rainfall, pond density, climate-zone exemption, wetness bounds, stream and pond permissions, water fluid, water plants, shore biomes, cave pools and crevasses. Regions and biomes override the values they set. See [36b - Hydrology Policy](/iris/36b-river-policy) |

## Ores and deposits

Iris has two independent ways to put ore in the ground. They behave differently.

**Ores** (`ores`) use noise thresholds to control distribution. Each generator declares a Y `range` and a `generateSurface` flag. Set `generateSurface: false` to keep an ore out of the exposed surface layer. Ore settings are available on biomes, regions and dimensions, with dimension rules applied last.

**Deposits** (`deposits`) form blobs similar to vanilla ore veins, with configurable per-chunk counts and sizes.

**Deposit variants** (`depositVariants`) rewrite the block that any of the above would have placed inside a world-Y band. The bundled pack instead relies on automatic host-aware conversion. An ordinary ore becomes its deepslate form exactly when it replaces deepslate. Variants remain available for modded ores and deliberate substitutions.

```json
{
  "ores": [
    {
      "palette": { "palette": [{ "block": "minecraft:bedrock" }] },
      "chanceStyle": { "style": "FLAT" },
      "threshold": 1,
      "range": { "min": 0, "max": 0 }
    }
  ],
  "depositVariants": [
    {
      "minHeight": -64,
      "maxHeight": 0,
      "remap": { "minecraft:iron_ore": "minecraft:deepslate_iron_ore" }
    }
  ]
}
```

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `ores` | `IrisOreGenerator[]` | empty | Noise-driven ore placement across the whole dimension. Each entry has a palette, a `chanceStyle`, a `threshold`, a Y `range`, and `generateSurface`. Use dimension scope for ores that must exist everywhere regardless of biome |
| `deposits` | `IrisDepositGenerator[]` | empty | Blob deposits with per-chunk min/max counts and blob sizes. The bundled pack uses these for granite, andesite, diorite, gravel and the classic ores |
| `depositVariants` | `IrisDepositVariant[]` | empty | Source-to-replacement block remaps inside a world-Y band, applied after biome and region rules. The first matching dimension rule wins. Source matching ignores block properties |
| `hideOresForHiddenOre` | boolean | `false` | Replaces every ore the generator would write with the surrounding base material. That includes terrain ores, deposits, and ores baked into objects. Turn it on only when a drop-control plugin such as HiddenOre supplies ores at break time instead |

## Caves and carving

Three fields at dimension scope decide whether caves exist and what they look like.

Choose named designs with `caves` or set `caveProfile` for inline noise. The same object exists on regions and biomes. The most specific enabled profile wins: dimension, then region, then surface biome, then cave biome. A dimension-level profile is the default cave system. A region can replace it wholesale for its own climate.

`carving` maps absolute world-Y bands to cave biomes. In both bundled packs the Deep Dark begins at Y −250. Its ceiling varies around Y −175 with patches of the adjoining biome along the edge. Entries can nest through `children` for patchy sub-regions, bounded by `childRecursionDepth`.

Set `carvingEnabled: false` to disable cave carving throughout the dimension.

```json
{
  "carvingEnabled": true,
  "carvingCeilingVariation": 26,
  "varyCaveWalls": true,
  "carving": [
    {
      "id": "global-deepdark-band",
      "enabled": true,
      "biome": "carving/standard-deepdark",
      "worldYRange": { "min": -250, "max": -175 }
    }
  ]
}
```

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `carvingEnabled` | boolean | `true` | Master switch for cave carving throughout the dimension |
| `caves` | string list | empty | One named noise profile and any number of [tunnel and cavern designs](/iris/15-caves-carving). |
| `caveMode` | enum | `ADD` | Use `ADD`, `REPLACE` or `DISABLE` for inherited shapes. Noise selection is independent. |
| `caveProfile` | `IrisCaveProfile` | disabled default object | The dimension default 3D cave system: density styles, vertical range, threshold, surface clearance. Regions and biomes override it when they enable their own. Full field reference in [15 - Caves & Carving](/iris/15-caves-carving) |
| `carvingCeilingVariation` | integer | `0` | Maximum displacement in blocks of the highest enabled carving band’s ceiling, from 0 to 128. Seeded noise shapes the boundary. Zero preserves the exact Y range. |
| `varyCaveWalls` | boolean | `false` | Blend noise profiles across neighbouring child biomes inside a carving band. Vary the edges of noise caves, tunnels and caverns with height. |
| `carving` | `IrisDimensionCarvingEntry[]` | empty | Cave-biome overrides keyed to absolute world-Y bands. Each has a stable `id`, a `biome`, a `worldYRange`, optional `children`, `childStyle`, `childShrinkFactor`, and `childRecursionDepth`. Use it for depth-banded cave themes such as a deep dark layer |
| `useMantle` | boolean | `true` | When false, disables caves, objects, Iris structures, features, entities and deferred block updates. Terrain and decoration still run |
| `disabledComponents` | mantle flag strings | empty | Disables selected features: `OBJECT` for objects, `JIGSAW` for Iris structures, `CARVED` for caves, `RIVER_HYDROLOGY` for the falling water of waterfalls and cascades and cave pools, and `FLOATING_OBJECT` for floating-biome objects |

## Objects, decoration, and post-processing

These fields control decoration, terrain smoothing and object placement. All of them hotload.

```json
{
  "decorate": true,
  "postProcessing": true,
  "postProcessingSlabs": true,
  "postProcessingWalls": true,
  "requireObjectSurfaceSupport": true,
  "objectSurfaceSupportBuffer": 2,
  "preventLeafDecay": false
}
```

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `decorate` | boolean | `true` | Runs the decorator pass (grass, flowers, seafloor clutter, ceiling growths). Turn it off to look at bare terrain shape |
| `postProcessing` | boolean | `true` | Master switch for the post pass that smooths block-level artifacts |
| `postProcessingSlabs` | boolean | `true` | Lets the post pass place slabs to soften one-block terrain steps |
| `postProcessingWalls` | boolean | `true` | Lets the post pass paint wall blocks against exposed faces |
| `requireObjectSurfaceSupport` | boolean | `true` | Refuses to place surface objects and trees that would hang over a carved opening. If you turn it off, floating buildings appear above caves. The per-placement flag can only opt out further. It never overrides this on |
| `objectSurfaceSupportBuffer` | int | `2` | Minimum solid blocks required beneath a surface placement, 0 to 16. The effective value is the larger of this and the placement own buffer. Raising it hardens every placement in the dimension at once |
| `preventLeafDecay` | boolean | `false` | Marks the leaves of saved objects persistent, so they never decay when the supporting log is removed. Turn it on for packs whose saved trees have unusual leaf-to-log distances. Procedural objects use their own `leafDecay` |
| `treeSettings` | `IrisTreeSettings` | disabled default | Overrides vanilla sapling growth with pack objects. Off until `enabled` is true. Example in [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough). Fields in [17b - Procedural Trees](/iris/17b-procedural-trees) |

## Default object scale

`allObjectScaleFactor` sets the default size of objects in the dimension. It accepts finite values from `0.01` to `50` and defaults to `1`; `0.5` halves object dimensions and `2` doubles them. Set it in `dimensions/<loadKey>.json`:

```json
{
  "allObjectScaleFactor": 0.5
}
```

An explicit placement `scale` overrides this default, including an explicit size of `1`. Iris uses the local scale as written; it does not multiply it by the dimension factor. Omitted scales inherit the dimension factor. Changes affect new placements and newly generated chunks; existing objects retain their size.

The factor does not change Iris structures.

## Dragon crystals

`dragonCrystals` places the end crystals of the dragon fight in a `THE_END` dimension. They take the place of the ones on Minecraft's obsidian pillars.

```json
{
  "dragonCrystals": [
    { "position": { "x": 52, "y": 92, "z": 41 } },
    { "position": { "x": -60, "y": 140, "z": 0 }, "regions": ["end/hand"], "fight": false }
  ]
}
```

| Field | Default | Effect |
|---|---|---|
| `position` | required | The block the crystal stands in. Iris places only the crystal, so the bedrock below it and the fire around it belong in one of your objects |
| `regions` | `[]` | Region load keys. The crystal exists only when one of these regions lies at its X and Z; an empty list accepts every region |
| `fight` | `true` | The crystal counts in the fight and returns when players summon the dragon again. X and Z must be between -144 and 159 |

A crystal with `fight` set to `false` can stand anywhere, and once destroyed it never returns. The dragon heals from the nearest crystal within about 32 blocks, whatever its `fight`.

Each crystal appears when its chunk generates. In a chunk that already exists, a new entry with `fight` appears the next time players summon the dragon, and one without it never does.

When the list is empty, or no entry matches the region of the world, summoning the dragon builds Minecraft's obsidian pillars and clears the blocks around them. `/iris pack validate` reports positions outside these limits and region keys that do not exist.

## Dragon gateways

`dragonGateways` puts the end gateways of a `THE_END` dimension where you want them. They open together when the dragon dies for the first time and lead to the outer End. Without this list, each dragon opens one of Minecraft's 20 gateways on the ring 96 blocks from the middle.

```json
{
  "dragonGateways": [
    { "position": { "x": -290, "y": 109, "z": 61 }, "returnPosition": { "x": -286, "y": 106, "z": 60 }, "regions": ["end/hand"] }
  ]
}
```

| Field | Default | Effect |
|---|---|---|
| `position` | required | The gateway itself. Minecraft builds the bedrock around it and clears the rest of a box that is 3 blocks wide and reaches from 2 below to 2 above it. X and Z must be between -512 and 511 |
| `returnPosition` | required | The block a player's feet are in after coming back. It must be outside that box, on solid ground |
| `regions` | `[]` | Region load keys. The gateway exists only when one of these regions lies at its X and Z; an empty list accepts every region |

Later dragons open no more gateways. When one is missing, it opens again while players are in the End.

In every End that Iris generates, the dragon flies through blocks without breaking them. The crystals of `dragonCrystals` explode without breaking blocks either; crystals that players place still do.

## Static objects

`staticObjects` places saved `.iob` objects at exact world coordinates. Each entry names one object and its origin; rotation defaults to zero and an omitted scale inherits `allObjectScaleFactor`. An explicit `scale: 1` preserves the saved size.

```json
{
  "staticObjects": [
    {
      "object": "landmarks/tower",
      "position": { "x": 100, "y": 100, "z": -100 },
      "rotation": { "y": 90 },
      "scale": 1
    }
  ]
}
```

The position is the saved object's origin, usually its center, in absolute world X/Y/Z. Placements bypass random-object restrictions and span chunk boundaries, later entries overwrite earlier ones, and the full transformed object must fit within the build height. `edit` changes materials and states for this copy; `bore` clears its bounding box, `smartBore` clears enclosed interiors, and `seed` fixes randomized edits. `regions` limits an entry to worlds that have one of these regions at its position, so [the seed can choose between several landmarks](/iris/20-object-placement#different-landmarks-per-seed). Changes apply to newly generated chunks only. Full field reference in [20 - Object Placement](/iris/20-object-placement).

## Structures

Dimension-level `structures` entries are Iris placements considered everywhere in the dimension. They are independent of any biome or region placement. `importedStructures` and `importedFeatures` control which structures and features of Minecraft, mods and datapacks generate on Iris terrain.

`anchor` sets the height of a placement: `SURFACE` puts it on the ground, and `HEIGHT_BAND` puts its start between `minHeight` and `maxHeight`.

```json
{
  "structures": [
    {
      "placementId": "ancient-city-native",
      "nativeStructures": [{ "structure": "minecraft:ancient_city" }],
      "nativeSuppression": "REPLACE_SOURCE",
      "anchor": "HEIGHT_BAND",
      "minHeight": -220,
      "maxHeight": -220
    }
  ],
  "importedStructures": {
    "disabled": ["minecraft:igloo"],
    "adjustments": [
      { "match": ["minecraft:mineshaft"], "preserveSourceY": true }
    ]
  }
}
```

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `structures` | `IrisStructurePlacement[]` | empty | Iris structure placements at dimension scope. Use this for content that must exist regardless of biome, such as one castle type for the whole world or a native structure at a height you choose |
| `importedStructures` | `IrisImportedStructureControl` | default | Allow/deny and Y-adjustment rules for every registered native structure. Every registered structure generates by default. Deny families with `disabled`, one complete key with `disabledExact`. `frequencyOverrides` changes how often a structure set appears. `adjustments` can shift, band, encase, or stilt a structure into Iris terrain. Examples in [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) |
| `importedFeatures` | `IrisImportedFeatureControl` | mods only | Which ores, trees, plants, springs, geodes and snow layers of Minecraft, mods and datapacks generate on Iris terrain. Those of mods and datapacks do unless `mods` is false. Those of Minecraft do when `enabled` is true, in the `steps` you choose. Filter both by `disabled` families, `disabledExact` keys and per-biome `biomeRules`. Carvers are never imported. Example in [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough) |

The fields of a placement are in [18 - Structures Overview](/iris/18-structures-overview#natural-placement). [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks) covers vanilla and datapack structures.

## Upper dimension (inverted ceiling terrain)

Set `upperDimension` to an existing dimension load key (or this dimension own key). Missing referenced dimensions block pack validation. Iris generates that dimension terrain upside-down against the world ceiling, nether-style. `"none"` or an empty string disables it. The bundled Overworld pack uses `""`.

```json
{
  "upperDimension": "overworld",
  "upperDimensionGap": 32,
  "upperDimensionCarving": false,
  "upperDimensionObjects": false
}
```

If the referenced key cannot be loaded, Iris warns and skips upper terrain. It does not fail the world.

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `upperDimension` | string | `"none"` | Load key of the dimension whose terrain becomes the ceiling. Self-reference is allowed and produces a mirrored world |
| `upperDimensionGap` | int | `32` | Minimum vertical distance between the lower and upper solid surfaces, 0 to 256. A distance of 32 leaves 31 air blocks. Clipping into a `terrain3D` opening can move the upper face farther away |
| `upperDimensionCarving` | boolean | `false` | Lets cave carving cut through the ceiling terrain. When false, the cave carver leaves upper terrain unchanged; intrinsic biome `terrain3D` openings remain |
| `upperDimensionObjects` | boolean | `false` | Lets the surface objects of the biomes and regions of the upper dimension, procedural ones included, place in the upper zone. False protects the ceiling from trees and structures |
| `upperObjectsForcePlace` | boolean | `false` | Upper objects ignore slope, underwater, clamp, collision, and carving restrictions. Lower-dimension objects always place first. If you enable this, upper objects can clip through them |

Biome `terrain3D` also shapes the referenced upper terrain: Iris mirrors the solid spans, openings included, into the ceiling space, and each span uses its source height and slope to select surface layers and locked layer patterns.

## Upright dimension stacks

`dimensionStack` places referenced dimensions upright, from the first key at the top to the owning dimension at the bottom. The list requires at least two keys and must end with the owning dimension's key. Iris rejects a stack configured alongside `upperDimension`.

```json
{
  "dimensionStack": {
    "dimensions": ["underworld", "overworld"],
    "spacer": 32
  }
}
```

`spacer` accepts `0..256` blocks and defaults to `32`. Without `blend`, the configured air gap is constant. Optional `blend` supplies a noise `style` and an `amplitude` in `0..256` blocks. Its default amplitude is `8`, with `SIMPLEX` noise. Each adjacent boundary uses an independent noise seed.

Each extra layer supplies base terrain, biome `terrain3D` spans, surface and sea materials, rock, fluid, bedrock, image maps and biome identity. Caves, hydrology, decorators, objects and structures use only the owning dimension's settings; referenced layers do not add their own. The stack is clipped to the owning world's height limits.

## Loot, spawners, and block drops

These are dimension-wide fallbacks. Regions and biomes layer on top of them.

```json
{
  "loot": { "mode": "FALLBACK", "tables": ["global-clutter"] },
  "entitySpawners": ["tutorial/night-patrol"],
  "blockDrops": []
}
```

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `loot` | `IrisLootReference` | empty, mode `ADD`, multiplier `1` | Loot tables applied to containers generated anywhere in the dimension. `ADD` stacks this scope tables onto the parent list. `CLEAR` and `REPLACE` both drop the parent tables first. `FALLBACK` supplies tables only when the object itself declared none. `multiplier` scales item counts 0 to 16. Use dimension scope for global clutter. Use region scope for climate flavor |
| `entitySpawners` | string[] | empty | `IrisSpawner` load keys for additional mob groups. Dimension scope applies across the world. See the `tutorial/night-patrol` example in [Entities & Spawners](/iris/23b-entities-spawners) |
| `blockDrops` | `IrisBlockDrops[]` | empty | Custom drop overrides for specific blocks in this dimension |

## Image maps

`imageMaps` is a typed list of named bindings. Each entry has a unique `key`, references one reusable resource under `image-maps/` through `map`, selects an `application`, and may compose named mask bindings in order.

```json
{
  "imageMaps": [
    { "key": "land", "map": "masks/land", "application": "MASK" },
    {
      "key": "terrain-height",
      "map": "terrain/height",
      "application": "TERRAIN_HEIGHT",
      "masks": [{ "map": "land", "operation": "MULTIPLY" }]
    }
  ]
}
```

Applications are `TERRAIN_HEIGHT`, `BIOME`, `REGION`, `SURFACE_BLOCK`, `MASK`, and `CUSTOM`. A mask reference names another binding key in this same list, and that binding must use `MASK`. Missing resources, duplicate keys, incompatible map types, invalid targets, and cyclic or non-mask references are blocking validation errors.

Generator styles reference the first-class `image-maps` resource key directly through `imageMap`; the resource is not embedded in the style. The source PNG remains under `images/`. Read [37 - Image Maps](/iris/37-image-maps) before authoring and use [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates) for every field and coordinate rule.

Use `landmarks` on the host dimension to place image maps and objects together at seed-dependent sites. The list defaults to empty. The dimension's own `imageMaps` stay at fixed coordinates. See [Place a coastal landmark](/iris/37-image-maps#place-a-coastal-landmark) and [Landmark fields](/iris/43-image-map-config-coordinates#landmark-fields).

## World boundary

`worldBoundary` configures Minecraft's native world border for worlds using this dimension:

```json
{
  "worldBoundary": {
    "center": { "x": 0, "z": 0 },
    "size": 16384,
    "warningDistance": 16,
    "damageBuffer": 5,
    "damageAmount": 0.2
  }
}
```

`size` is the full diameter, not a radius. Omitting `worldBoundary` leaves the world's current native border unchanged, including operator changes or a boundary set by an earlier pack revision.

The border does not crop, clamp, or repeat an image map. Set the map's `outOfBounds` rule separately. Limits and extent calculations are in [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates).

## Version content fallbacks (`blockFallbacks`)

`blockFallbacks` names what to generate when a block key does not exist on the running Minecraft version. It is a map on the dimension and it applies to the whole pack: every palette, decorator, deposit and its host blocks, the rock and accents of `subterrainFeatures`, floating island pools, image map blocks, replace rules, and every object loaded through this dimension.

```json
{
  "blockFallbacks": {
    "minecraft:sulfur": "minecraft:yellow_terracotta",
    "minecraft:pale_oak_log": "minecraft:birch_log[axis=y]"
  }
}
```

| Side | Form |
|------|------|
| Key | A base block key, no properties. `minecraft:` is assumed when the namespace is omitted |
| Value | A full block state, properties included. Properties you leave out are taken from the block it replaces where both have them, so stairs keep their direction and slabs their half |

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `blockFallbacks` | `Map<String, String>` | empty | Substitute for a block key the running server does not have. Add an entry for every newer-version block the pack relies on that has a sensible older stand-in |

Iris first checks the live registry, then tries the other name of a renamed block, then checks `blockFallbacks`, then the per-entry `backup` on the block definition itself. For example, `minecraft:short_grass` resolves to `minecraft:grass` on 1.20.1 and the reverse on later versions. A fallback is reported as a substitution in the startup listing so you can see it is being used. A fallback can lead to a block that has a fallback itself: with `red_shrub` to `bush` and `bush` to `fern`, Minecraft 26.2 places a bush and 1.21.1 a fern. A block counts as missing when no block of the chain exists on this server.

Without a fallback, the biome, decorator, deposit, object, or placement that composes the missing block does not generate on that version. See [25 - Pack Management](/iris/25-pack-management) for the gate, the startup listing, and `/iris pack compat`.

## Fields for looking into the terrain

These fields cut the terrain open so that you can look at it in a studio world. Remove them before you publish the pack.

| Field | Type | Default | What it does and when to change it |
|-------|------|---------|------------------------------------|
| `debugChunkCrossSections` | boolean | `false` | Deletes whole chunks on a grid so you can walk up and read the terrain column like a diagram |
| `debugCrossSectionsMod` | int | `3` | The X/Z modulus that decides which chunks get cut, 2 to 16. Larger values cut fewer chunks |
| `explodeBiomePalettes` | boolean | `false` | Inserts air gaps between palette layers so you can count and identify them visually |
| `explodeBiomePaletteSize` | int | `3` | Size of those gaps, 1 to 16 |
| `debugSmartBore` | boolean | `false` | Fills the air volume objects carve for themselves with cobweb, making object footprints visible |

## A complete minimal dimension

```json
{
  "name": "mypack",
  "version": 1,
  "mode": { "type": "OVERWORLD" },
  "regions": ["starter"],
  "environment": "NORMAL",
  "dimensionHeight": { "min": -64, "max": 320 },
  "logicalHeight": 384,
  "fluidHeight": 63
}
```

This is the studio starter with `mode`, `environment` and `fluidHeight` written out. It needs `regions/starter.json`, a biome, and a generator to actually produce terrain. The four-file walkthrough is in [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension).

## What the bundled overworld sets

Path: `packs/overworld/dimensions/overworld.json` under the platform data directory. The Fabric, Forge and NeoForge run configs use the same file.

| Field | Overworld value | Why it is interesting |
|-------|-----------------|-----------------------|
| `name` / `version` | `"Overworld"` / `4023` | Large version stamp so pack generations are distinguishable |
| `environment` | `"NORMAL"` | Overworld base template |
| `dimensionHeight` | `{ "min": -256, "max": 512 }` | 768 blocks tall, both bounds multiples of 16 |
| `logicalHeight` | `512` | Below the 768 total, so it is a legal contract |
| `fluidHeight` | `50` | Sea level at world Y 50, well below the vanilla 63. Biome generator values are measured from here |
| `landChance` | `0.69` | Land-heavy world |
| `regionZoom` | `16.15` | Continent-sized climate regions |
| `regions` | `frozen`, `hot`, `terralost`, `mushroom`, `forests`, `tundra`, `magnetics`, `temperate`, `estranged`, `tropical`, `swamp`, `prismatics`, `fallen-lands` | Thirteen climate regions |
| `mode` | `{ "type": "OVERWORLD" }` | Runs every generation feature |
| `preventLeafDecay` | `true` | Custom trees keep their canopies |
| `caves` | `noise/dimension`, `shapes/passages/crossings` | Default noise and connecting passages |
| `carving` | one Deep Dark band from Y −250 to −175 with three nested child areas, and up to 26 blocks of variation at the ceiling | Cave biomes for one depth |
| `ores` / `deposits` / `depositVariants` | 11 / 33 / 0 | Bedrock and stone bands plus Minecraft 26.2 ore shapes. Height providers and biome exceptions are normalized from the vanilla 384-block span into this dimension 768-block span. The 29 subterranean ore passes retain 70% of their configured attempts, while exterior terrain-surface ore may replace exact stone only. Cave walls retain their normal host rules. Host-aware automatic deepslate conversion still applies |
| `importedStructures` | `disabled` with 21 families, from `minecraft:ancient_city` to `minecraft:village`, and `frequencyOverrides` with `minecraft:abandoned_camp` at `1.75` | [Only the abandoned camps](/iris/22-native-structures-datapacks#what-the-built-in-packs-keep) of Minecraft generate, set closer together because none starts on steep land. The regions and biomes place the structures of the pack |
| `importedFeatures` | `enabled`, `steps` with `LOCAL_MODIFICATIONS`, `disabled` with four families | Of the features of Minecraft, only amethyst geodes generate |

## Build a dimension, step by step

1. Create the pack. Use `/iris studio create name=mypack` on Bukkit. Use `/iris studio create mypack` on modded. Both write a starter pack of four files that loads as it is.
2. Open `dimensions/mypack.json`. Set the contract fields deliberately: `dimensionHeight`, `logicalHeight`, `environment`, `dimensionOptions`, and `fullbright`. Set terrain fields such as `fluidHeight` and `mode.type` for the world you want. Check the multiple-of-16 rules now, not after the world exists.
3. Make sure every key in `regions` has a file under `regions/`. That region must have at least one land biome with at least one generator ([12 - Regions](/iris/12-regions), [13 - Biomes](/iris/13-biomes)).
4. Validate. Use `/iris pack validate pack=mypack` on Bukkit. Use `/iris pack validate mypack` on modded. Fix blocking errors first. Iris does not open a studio world for a pack that cannot load.
5. Open a studio world on a fixed seed. Use `/iris studio open mypack seed=1337` on Bukkit. Use `/iris studio open mypack 1337` on modded.
6. Walk into fresh chunks and check the baseline. Confirm solid terrain and the build floor where you put it. Confirm fluid at the right Y. Confirm the expected biome from `/iris what biome`. Confirm no unresolved-key errors in the console. Fix this before you touch noise.
7. Isolate while you tune. Set `"focusRegion": "starter"` or `"focus": "starter"`. Save. Generate a new area. Remove both before you publish the pack.
8. Tune land/sea and zoom. Then add subsystems one at a time: caves, then ores and deposits, then objects, then structures. Validate after each new resource edge so a broken key is attributable.
9. Close and reopen the studio world after you edit `dimensionHeight`, `logicalHeight`, `environment`, `dimensionOptions`, `fullbright`, or the dimension file name in a way that changes the effective contract. Hotload rejects those changes by design.
10. Create the production world only after the studio world shows no errors: `/iris create name=mypack-test type=mypack seed=1337`. Recreate the world rather than edit its height contract later.

Related:

- [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [25 - Pack Management](/iris/25-pack-management#studio-worlds)
- [12 - Regions](/iris/12-regions)
- [14 - Generators & Noise](/iris/14-generators-noise)
- [15 - Caves & Carving](/iris/15-caves-carving)
- [36 - Hydrology](/iris/36-rivers)
- [37 - Image Maps](/iris/37-image-maps)
- [43 - Image Map Configuration & Coordinates](/iris/43-image-map-config-coordinates)
- [18 - Structures Overview](/iris/18-structures-overview)
- [22 - Native Structures & Datapacks](/iris/22-native-structures-datapacks)
- [35 - Vanilla Passthrough](/iris/35-vanilla-passthrough)
- [48 - Mod Worldgen](/iris/48-mod-worldgen)
- [26 - Example - Minimal Dimension](/iris/26-example-minimal-dimension)
