---
title: "Regions"
description: "Iris documentation: Regions"
published: true
date: 2026-12-25T20:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
A region selects the biomes and content allowed in part of a dimension. Files live at `regions/<loadKey>.json`. Each region defines land, sea, shore, and cave biome lists, their zoom levels, and the shoreline band width.

A region can also take its whole land from Minecraft, a datapack or a mod. It then has a `land` in place of the biome lists. See [48b - Datapack Land](/iris/48b-datapack-land).

The [Geography](/iris/studio/52-geography) editor of Iris Studio arranges regions and their biomes next to a map. The settings list for [regions](/iris/studio/settings/regions) has every key with its default and its limits.

## Region and biome selection

The dimension's `regions` list selects which regions can appear. Each region supplies separate `landBiomes`, `seaBiomes`, `shoreBiomes`, and `caveBiomes` lists.

Set the broad land and sea distribution with the dimension's `continentalStyle` and `landChance`. Regions supply the biome choices; include sea and shore biomes wherever terrain can reach the water line. See [Land-only dimensions](#land-only-dimensions) before leaving those lists empty.

Region zooms multiply the dimension zooms. For example, `landBiomeZoom: 3.5` makes land biome patches in that region roughly 3.5 times wider than at the dimension's base scale.

### Rarity and list order

In a list made entirely of keys, `rarity` controls relative frequency. For example, a candidate with `rarity: 2` has half the selection weight of one with `rarity: 1`; `rarity: 10` has a tenth. Region rarity is capped at `128`, and biome rarity at `512`. These ratios do not guarantee an exact percentage of the map.

Array order affects adjacency. Nearby entries tend to become neighbors in the world, so reordering a list can change biome borders. Distribution also depends on the dimension's `regionStyle` and `regionZoom`. The [world map](/iris/studio/50-maps) in Iris Studio lists the share of each region in the area you look at.

To give a biome a different share in each pool, edit the corresponding lists in the region file. Each list with at least one object uses weights for the whole list. Plain keys and objects without a weight each count as one. Choose whole numbers from 1 to 1,000. The weights of entries available on the server determine their shares.

```json
{
  "landBiomes": ["plains", { "biome": "forest", "weight": 3 }],
  "seaBiomes": ["ocean"],
  "shoreBiomes": [{ "biome": "plains", "weight": 2 }, "beach"],
  "caveBiomes": ["drip", { "biome": "moss", "weight": 4 }]
}
```

In this example, Iris targets a quarter of land picks and two thirds of shore picks for `plains`. The cave list gives `moss` four fifths of cave picks. Changing these weights leaves cave carving alone.

### Biome shares

Iris automatically samples each region’s land, sea, shore and cave selection noise. It uses the distribution of those samples to divide the list by inverse rarity or weight. With seven equally rare biomes and a `SIMPLEX` style, each entry targets about one seventh of the picks over a large area, including the first and last entries. Vanilla datapack exports target the same shares.

Local results vary. A flat field always picks one entry, and a field with few distinct values can leave entries out. [Child biomes](/iris/13-biomes#children) and image maps can replace the initial pick. The [maps](/iris/studio/50-maps) of Iris Studio show the share of every biome in view.

### The shore band

The dimension `fluidHeight` and the region's shore-height settings determine where sea, shore, and land biomes appear along the coast. Once a column's surface height is known, Iris checks it against this table and, when the biome's list does not match the height, picks a replacement from the matching list of the same region.

| Column height (relative to `fluidHeight`) | Resulting role |
|---|---|
| below `fluidHeight - 1` | sea |
| `fluidHeight - 1` up to `fluidHeight + shoreHeight` | shore |
| above `fluidHeight + shoreHeight` | land |

A land biome column inside the shore band becomes a shore biome, and a land biome column below it becomes a sea biome. A sea biome column lifted above the shore band becomes a land biome. When the region lists no biome of the needed type, the column keeps its biome. Land biomes whose generators reach below the water line follow a separate rule, described in [Land biomes below the water line](#land-biomes-below-the-water-line).

`shoreHeightMin` and `shoreHeightMax` set the vertical beach band. `shoreHeightZoom` controls how quickly its height varies along the coast: lower values give frequent changes, while higher values give longer, more uniform stretches.

Flat coastlines with a high `shoreHeightMax` produce wide beaches. Steep cliffs cross the same height band quickly, leaving narrow beaches. Set `shoreMinimumWidth` above zero to widen the band according to the local slope and preserve more beach across steep ground.

Renaming a region, changing `landBiomeZoom`, or changing the number of land biomes can also alter the shore-height pattern.

### Land biomes below the water line

Swamps, marshes, and mangroves are land biomes whose ground sits partly under shallow water. A land biome reaches below the water line when the `min` values of all its [generator links](/iris/13-biomes#height-generators) add up to less than `0`. That sum is the lowest surface the biome's own generators can produce, in blocks relative to `fluidHeight`.

```json
{
  "name": "Swamp",
  "generators": [
    { "generator": "flat", "min": -2, "max": 1 },
    { "generator": "plain", "min": -1, "max": 3 }
  ]
}
```

The `min` values of this swamp add up to `-3`. Every column whose surface is at `fluidHeight - 3` or higher stays swamp, however high the column is. The shore band and the sea list do not replace it there.

A swamp column deeper than `fluidHeight - 3` is only that deep because the terrain blends toward a deeper neighbour, so it becomes a sea biome from the region's `seaBiomes`. When the region lists no sea biomes, the column keeps the swamp, but the swamp's surface objects and surface decorators are not placed there. Sea floor and sea surface decorators and the swamp's `seaLayers` still apply.

| Summed `min` of the biome's generators | Coast behaviour |
|---|---|
| `0` or higher | Follows the shore band table. Coasts get beaches from `shoreBiomes` |
| below `0` | Keeps its own biome down to `fluidHeight` plus the sum. No beach where it meets the ocean, and the biome continues under shallow water |

To keep beaches on a plains-like land biome, keep its summed `min` at `0` or above.

Child biomes use their own `generators`, not their parent's. A child with no generators of its own follows the shore band table. Hydrology [shore biomes](/iris/36b-river-policy#shore-biomes) along rivers, ponds, and lakes are not placed on land biomes with a negative summed `min` either.

## Add a region

Start with a valid dimension and an existing root biome.

1. Create `regions/tutorial.json`:

```json
{
  "name": "Tutorial",
  "rarity": 1,
  "color": "#9BEE61",
  "landBiomes": ["starter"],
  "seaBiomes": [],
  "shoreBiomes": []
}
```

Replace `starter` with the exact load key of your existing biome. List only root biomes, never a biome that is already another biome's child.

2. Add `"tutorial"` to the dimension `regions` array.
3. Set `"focusRegion": "tutorial"` on the dimension. This selects that region for every column while you edit.
4. Validate the pack. Then open a studio world on seed `1337` (`/iris studio open <pack> seed=1337` on Bukkit or `/iris studio open <pack> 1337` on mod loaders).
5. Fly into freshly generated chunks and run `/iris what region`.

Success: it reports `tutorial` everywhere. `/iris what biome` reports `starter`. Validation logs no unresolved keys.

6. Remove `focusRegion`. Reopen the studio world. Travel until `tutorial` shows up on its own. Now add sea and shore biomes together, then cave biomes. Validate after each group.

## Walkthrough: make biomes bigger in one region only

Suppose the tutorial region biomes are too small and choppy. The rest of the dimension is fine.

```json
{
  "name": "Tutorial",
  "rarity": 1,
  "landBiomes": ["starter", "starter-hills"],
  "landBiomeZoom": 3.5
}
```

Observable result: individual land biome patches in this region become roughly 3.5x wider. Nothing outside the region changes. The dimension `biomeZoom` still applies on top. The bundled `temperate` region uses `3.5` for land, `6` for sea and `0.15` for shore. Shores are deliberately zoomed *down* so beach variants change every few dozen blocks along a coastline instead of running for hundreds of blocks.

Change one zoom at a time. Regenerate a fresh area between comparisons. Zooms do not affect already generated chunks.

## Walkthrough: widen the beaches

```json
{
  "shoreHeightMin": 1,
  "shoreHeightMax": 5.2,
  "shoreHeightZoom": 1.14
}
```

Observable result: the shore role now claims everything from one block under the water line up to about 5 blocks above it. Gently sloped coasts get much wider sand. If you lower `shoreHeightZoom`, the beach width varies more rapidly along the coast. If you raise it, you get long, uniform stretches.

For steep coastlines, set `shoreMinimumWidth` or adjust the terrain slope in the [generator](/iris/14-generators-noise).

## Land-only dimensions

`seaBiomes` and `shoreBiomes` are optional. Leave them empty for a region whose terrain stays above `fluidHeight`: every biome in the region uses positive generator `min` values, and the dimension `landChance` keeps the continental noise on land. A column in such a region that still reaches the shore band or the water line keeps its land biome. When a declared land, sea, or shore pool loses every candidate to version content exclusions, the region is excluded from the dimension. Declare compatible alternatives or block fallbacks to keep that region available on older targets.

```json
{
  "name": "Highlands",
  "rarity": 2,
  "landBiomes": ["highlands/plateau"],
  "seaBiomes": [],
  "shoreBiomes": []
}
```

`landBiomes` is always required.

## Load key

| Rule | Detail |
|------|--------|
| Folder | `regions/` |
| Key | Path relative to `regions/` with `.json` stripped |
| Example | `regions/temperate.json` -> key `temperate` |
| Referenced from | The dimension `regions` array, using that key |

## Field reference

### Identity and selection

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `name` | string | `"A Region"` | Display name shown by `/iris what region` and the maps of Iris Studio. Renaming can change the shore-height pattern. Required, minimum 2 characters. |
| `rarity` | int 1-128 | `1` | Controls relative selection weight. `2` gives half the weight of `1`; `8` gives an eighth. Raise it for a region you want as an occasional surprise. Leave it at `1` for the backbone of the world. |
| `color` | string | `null` | Hex color (`#9BEE61`) for the region on the maps of Iris Studio. Without it the color comes from the `derivative` of the land biomes. |

### Biome lists

| Field | Type | Required | What it does |
|-------|------|----------|--------------|
| `landBiomes` | keys or weighted biomes | Yes, unless the region has `land` | Candidates for columns whose height ends up above the shore band. This is the list that defines the character of the region. |
| `seaBiomes` | keys or weighted biomes | No | Candidates for columns below the water line. When empty, those columns keep their land biome. See [Land-only dimensions](#land-only-dimensions). |
| `shoreBiomes` | keys or weighted biomes | No | Candidates for the vertical band around the water line. Usually beaches and stony shores. Land biomes with a negative summed generator `min` never take a shore biome; see [Land biomes below the water line](#land-biomes-below-the-water-line). |
| `caveBiomes` | keys or weighted biomes | No | Candidates for the biome used underground for layers, decorators and the [structures that start there](/iris/18-structures-overview#natural-placement). Omitted or empty lists use the surface biome for biome queries and saved generation history, unless a dimension carving band selects another biome. |
| `land` | object | No | Takes the land from another dimension. Goes in place of the biome lists, `caves`, `caveProfile` and `hydrologyPolicy`. See [48b - Datapack Land](/iris/48b-datapack-land). |

Packs without caves, including superflat packs, can omit `caveBiomes`. This fallback does not enable cave generation or add entries to the cave decoration.

List root parents only. Child biomes are declared on their parent via `children` (see [13 - Biomes](/iris/13-biomes)). If you list a child here, it competes as a root as well and breaks the nesting you intended. Keys are load keys relative to `biomes/`. `temperate/plains` means `biomes/temperate/plains.json`.

A biome does not declare its own role. The role (`LAND`, `SEA`, `SHORE`, `CAVE`) comes from which list selected it. The same biome file can appear in more than one list. It then takes a different role in each.

### Hydrology policy

`hydrologyPolicy` adjusts the water anywhere this region is selected; a biome policy overrides it again. Unset values inherit from the dimension. An explicitly empty `shoreBiomes` list clears the inherited list.

| Policy field | What it controls |
|--------------|------------------|
| `rainfall` | Multiplier on the water that falls here, `0..16`: more and larger streams; below `1`, lower pond surfaces where the wet and dry zones do not apply |
| `pondDensity` | Multiplier on how many ponds form here, `0..16` |
| `climateZones` | Whether the dimension's wet and dry zones (`hydrology.climate`) scale the rainfall and pond density here; `false` keeps the full values inside a dry zone |
| `wetness` | Bounds `min` and `max`, `0..1`, on the wetness of those zones here: `min` keeps the region wet inside a dry zone, `max` keeps it mostly dry inside a wet zone |
| `streams`, `ponds` | `ALLOW` or `BLOCK` for streams starting here and ponds forming here |
| `fluid` | Fluid profile from `hydrology.fluids` that fills the ponds and lakes whose floor lies here instead of `ponds.fluid`, and every stretch of stream or river whose upstream end lies here instead of its tier's fluid |
| `decorators` | Plants for the water here, replacing the tier and pond decorator lists; an empty list grows none |
| `shoreBiomes`, `shoreBiomeWidth` | Biomes placed along the water's edge, and the width of that band in blocks, `0..31`; a list with no width above `0` from the region, its biomes or the dimension places nothing |
| `cavePools` | Number, size, bed, rim, crust and plants of the pools in the caves here |
| `crevasses` | Cracks in the cave floors here |

The climate zones, drainage, tiers, pond and lake settings are dimension-owned. See [11 - Dimensions](/iris/11-dimensions#hydrology), [36 - Hydrology](/iris/36-rivers) and [36b - Hydrology Policy](/iris/36b-river-policy).

### Zooms and the shore band

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `landBiomeZoom` | double >= 0.0001 | `1` | Multiplies the land biome patch size in this region only. Raise it for continent-scale biomes. Lower it for a busy patchwork. |
| `seaBiomeZoom` | double >= 0.0001 | `1` | Same for ocean-floor biomes. Oceans usually want a larger value than land so a single ocean type does not change every 200 blocks. |
| `shoreBiomeZoom` | double >= 0.0001 | `1` | Same for beach variants. Values well below 1 give a coastline that alternates between beach types frequently, which reads as natural variety. |
| `caveBiomeZoom` | double >= 0.0001 | `1` | Same for cave biomes. Larger values give long stretches of one cave character. |
| `shoreHeightMin` | double >= 0 | `1.2` | Lower bound, in blocks above the water line, of the shore band. |
| `shoreHeightMax` | double >= 0 | `3.2` | Upper bound of the shore band. Raise both to get taller, and therefore usually wider, beaches. |
| `shoreHeightZoom` | double >= 0.0001 | `3.14` | Horizontal scale of the noise that picks the band height per column. Small values make the beach width vary rapidly along the coast. Large values make it uniform. |
| `shoreMinimumWidth` | double 0-64 | `0` | Minimum beach width in blocks across the ground. `0` keeps the band purely vertical. Above zero the band also climbs with the local slope so a steep coast still gets a beach; the climb is capped at three blocks of height per block of width. Distinct from `hydrologyPolicy.shoreBiomeWidth`, which is the biome band along rivers, ponds and lakes. |

### Content attached to the region

Everything here applies anywhere this region is selected, on top of what the biome contributes.

| Field | Type | Default | What it does |
|-------|------|---------|--------------|
| `objects` | object-placement array | empty | `.iob` placements that should exist across the whole region rather than in one biome. Regional landmarks, scattered wrecks. Use `carvingSupport` to choose surface or cave placement. See [20 - Object Placement](/iris/20-object-placement). |
| `proceduralObjects` | procedural-object settings | empty | Placements for trees, rocks, ruins, coral and other objects built from recipes. They go in its `recipes` list. See [17 - Procedural Objects](/iris/17-procedural-objects). |
| `structures` | structure-placement array | empty | Placements of Iris and native structures, evaluated where this region owns the chunk center. Use this instead of copying a placement onto every biome in the region. See [18 - Structures Overview](/iris/18-structures-overview#natural-placement). |
| `entitySpawners` | string[] | empty | Keys under `spawners/` that keep replenishing mobs while a player is in this region. See [23b - Entities & Spawners](/iris/23b-entities-spawners). |
| `effects` | effect array | empty | Client-side ambience (potion effects, sounds, particles) delivered per player by packet. Use for regional mood. No two players see each other effects. |
| `loot` | loot settings | empty | Loot tables that apply to containers generated in this region. |
| `blockDrops` | block-drop array | empty | Overrides what blocks drop when broken inside this region. |
| `deposits` | deposit array | empty | Blob-style deposits added on top of the dimension deposits. Use for regional stone variants and ore pockets. |
| `depositVariants` | deposit-variant array | empty | Remaps deposit blocks inside a Y band. Evaluated after the biome variants and before the dimension. First matching rule in this tier wins. |
| `ores` | noise-ore array | empty | Vein-style ores. Use `generateSurface` to choose surface or underground placement. |
| `caves` | string list | empty | One named noise profile and any number of [tunnel and cavern designs](/iris/15-caves-carving). |
| `caveMode` | enum | `ADD` | Use `ADD`, `REPLACE` or `DISABLE` for inherited shapes. Noise selection is independent. |
| `caveProfile` | cave profile | default profile | Cave density, thresholds and surface behavior for this region. Biome profiles override this. See [15 - Caves & Carving](/iris/15-caves-carving). |
| `hydrologyPolicy` | hydrology policy or null | inherit | Adjusts the dimension hydrology policy for this region. See "Hydrology policy" above. |

Deposit precedence across tiers: biome variants, then region variants, then dimension variants. First match wins within each tier.

## Overworld sample: `temperate`

Path in the bundled pack: `packs/overworld/regions/temperate.json`.

| Field | Value | Why |
|-------|-------|-----|
| `name` / `color` | `Temperate` / `#9BEE61` | |
| `rarity` | `1` | Most common region. The world default character. |
| `landBiomes` | 30 keys, e.g. `temperate/plains`, `temperate/cherry-blossom-forest`, `vanilla/cherry_grove` | A large list keeps a single region visually varied without needing many regions. |
| `seaBiomes` | 6 keys, e.g. `ocean/deep`, `temperate/sea/ocean` | Natural below-sea-level biome selection. Rivers and ponds keep the biome they cross unless a `hydrologyPolicy` places shore biomes along them. |
| `hydrologyPolicy` | rainfall `1.44` | A wetter region than the dimension default of `1.2`. |
| `shoreBiomes` | 3 keys: `temperate/shore/beach`, `temperate/shore/oak-beach`, `ocean/shore/beach` | |
| `caveBiomes` | `carving/rocky-cavebiome` (weight `900`), `carving/moss` (`500`), `carving/sulfur` (`500`), `carving/drip` (`450`), `carving/chalk-gardens` (`400`) | Weights give plain rock caves the largest share. |
| `landBiomeZoom` / `seaBiomeZoom` | `3.5` / `6` | Oceans stay recognisable across long swims. |
| `shoreBiomeZoom` | `0.15` | Beaches change type often. |
| `shoreHeightMin` / `Max` / `Zoom` | `1` / `5.2` / `1.14` | Noticeably wide beaches with rapidly varying width. |
| `loot` | mode `FALLBACK`, multiplier `0.5`, tables `temperate/clutter` and `temperate/food` | |
| `caves` | `noise/shared/shallow/sealed-tunnels`, `shapes/passages/foothills` | One noise profile and one tunnel design. |
| `structures` | 19 placements, from `generated-sites` to `generated-buried-streets` | The camps, towns, castles, crypts and dungeons of [46 - Built-In Pack Structures](/iris/46-overworld-structures). |

The file sets no `objects`, `entitySpawners`, `effects`, `ores` or `deposits`. Those live on the biomes and the dimension.

Region keys listed by the bundled overworld dimension: `frozen`, `hot`, `terralost`, `mushroom`, `forests`, `tundra`, `magnetics`, `temperate`, `estranged`, `tropical`, `swamp`, `prismatics`, `fallen-lands`.

## Placement rules

Region objects obey each placement's `carvingSupport`; cave-only placements do not appear on the surface. Structure placements from the dimension, the region and the surface biome can all apply to a chunk. The region and the biome are those at the chunk center.

Region changes affect newly generated chunks. Use fresh terrain when comparing rarity, zoom, or content settings.

Related:

- [05 - Concepts & Pack Layout](/iris/05-concepts-pack-layout)
- [11 - Dimensions](/iris/11-dimensions)
- [13 - Biomes](/iris/13-biomes)
- [14 - Generators & Noise](/iris/14-generators-noise)
- [15 - Caves & Carving](/iris/15-caves-carving)
- [16 - Surfaces, Decorators & Deposits](/iris/16-surfaces-decorators-deposits)
- [20 - Object Placement](/iris/20-object-placement)
