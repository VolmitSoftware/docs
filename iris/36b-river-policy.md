---
title: "Hydrology Policy"
description: "hydrologyPolicy: rainfall, pond density, climate zones and their wetness bounds, where streams and ponds may form, the fluid of an area's streams, rivers, ponds, lakes and cave pools, the biomes along the water, and the pools and crevasses of its caves"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris"
editor: markdown
dateCreated: 2026-09-19T00:00:00.000Z
---
`hydrologyPolicy` tunes the water of one area without changing the dimension's physical settings: how much rain falls there, how many ponds it gets, whether the dimension's wet and dry climate zones apply there and how wet they may make it, whether streams and ponds may form at all, what fluid fills its streams, rivers, ponds, lakes and cave pools, which plants grow in and beside the water, which biomes line the water's edge, and what the pools and crevasses in its caves look like. It sits on the dimension, on regions and on biomes, and every value a region or biome leaves unset is inherited, except that a `wetness` bound left out is `0` for `min` and `1` for `max` (see [Inheritance](#inheritance)). The physical settings are on [36 - Hydrology](/iris/36-rivers), and `hydrology.enabled: true` on the dimension is what makes any policy take effect.

The settings list for the [water of a biome or region](/iris/studio/settings/water-policy) has every key with its default and its limits.

## Workflow

1. **A pond-heavy biome.** `"pondDensity": 2.5` with `"rainfall": 1.6`. More cups are seeded in the biome, along its streams and elsewhere, and its ponds stay full. Natural hollows already keep their ponds at the default `ponds.natural.keep` of `1`. Streams there also grow larger, because the extra rainfall reaches every channel downstream.
2. **A dry desert.** `"rainfall": 0.9` thins the stream heads and, where the wet and dry zones do not apply, lowers pond surfaces by one block at the default `ponds.dryDrawdown` of `6`; inside the zones a `wetness` `max` lowers them instead (step 3). `"streams": "BLOCK"` and `"ponds": "BLOCK"` stop them starting there at all.
3. **A swamp that stays wet and a desert that stays dry.** With `hydrology.climate` on, `"wetness": {"min": 0.7}` on a swamp keeps at least 70% of its rainfall and pond density inside dry zones, and `"wetness": {"max": 0.35}` on a desert region keeps at most 35% of them inside wet zones. Their ponds drop below their freeboard by the bounded wetness: at the default `ponds.dryDrawdown` of `6`, swamp ponds in a dry zone sit at most two blocks lower and desert ponds in a wet zone four.
4. **Lava in a volcanic biome.** Define a `lava` profile in the dimension's `hydrology.fluids`, then set `"fluid": "lava"` on the biome. Its ponds and lakes fill with lava, and every stretch of stream or river that starts in the biome runs as lava to the next confluence, pond or estuary, even beyond the biome; streams that start elsewhere keep their tier's fluid while they cross it. The rest of the dimension keeps water. Give the `lava` profile a `seam` in `hydrology.fluids` to line its edges where it meets water; without one, `/iris pack validate` warns that the lava can meet the sea or a water river. Add `"climateZones": false` so the biome keeps its own streams and ponds even where a dry climate zone covers it. On a cave biome the same `fluid` setting fills its cave pools with lava; cave pools under the volcanic surface biome are unaffected by it.
5. **Beaches along the water.** List the shore biomes on the region with `shoreBiomes`, and turn the band on with `shoreBiomeWidth` on the dimension so every region shares one width. The width defaults to `0`, which places no shore biome. A biome that should keep its own ground right up to the water sets `"shoreBiomes": []`.
6. Run `/iris pack validate` after every policy edit; see [36c - Water Inspection](/iris/36c-river-inspection#validation).

## Fields

| Field | Default | Purpose |
|-------|---------|---------|
| `rainfall` | inherit, `1` | Multiplier on the water that falls in this area, `0..16`. Higher values grow more and larger streams; where the wet and dry zones do not apply, values below `1` lower pond surfaces |
| `pondDensity` | inherit, `1` | Multiplier on how many ponds form in this area, `0..16` |
| `climateZones` | inherit, `true` | Whether the dimension's wet and dry zones (`hydrology.climate`) scale this area's rainfall and pond density; `false` keeps the full values even inside a dry zone |
| `wetness` | inherit, none | Bounds `min` and `max`, `0..1`, on the wetness of the dimension's wet and dry zones in this area: `min` keeps the area wet inside a dry zone, `max` keeps it mostly dry inside a wet zone. `min` defaults to `0` and `max` to `1` |
| `streams` | inherit, `ALLOW` | Whether streams and rivers may form in this area: `ALLOW` or `BLOCK` |
| `ponds` | inherit, `ALLOW` | Whether ponds may form in this area: `ALLOW` or `BLOCK` |
| `fluid` | inherit, none | Name of a fluid profile from `hydrology.fluids` that fills the water in this area: the ponds and lakes whose floor lies here instead of `ponds.fluid`, and every stretch of stream or river whose upstream end lies here instead of its tier's `fluid`. It cannot name a seam profile. Set on a cave biome, a region or the dimension, it also fills the cave pools there instead of `cavePools.fluid`; a surface biome's value never reaches cave pools |
| `decorators` | inherit, none | Plants for the rivers, streams, ponds and lakes in this area, replacing the `tiers[].decorators` and `ponds.decorators` lists there; an empty list grows no plants |
| `shoreBiomes` | inherit, none | Biomes placed along the water's edge in this area, in a band as wide as `shoreBiomeWidth`; without a width above `0` the list places nothing. An empty list clears the inherited biomes |
| `shoreBiomeWidth` | inherit, `0` | Width in blocks of the shore biome band along the water, `0..31`; `0` places no shore biome |
| `cavePools` | inherit, none | Overrides for the pools in the caves of this area: how many, how large, and their bed, rim, crust and plants. Each value inside is inherited on its own; see [`cavePools`](#cavepools) |
| `crevasses` | inherit, none | Cracks in the cave floors of this area; see [`crevasses`](#crevasses) |

```json
{
  "hydrologyPolicy": {
    "rainfall": 1.6,
    "pondDensity": 2.0,
    "climateZones": true,
    "wetness": { "min": 0.7, "max": 1 },
    "streams": "ALLOW",
    "ponds": "ALLOW",
    "fluid": "water",
    "shoreBiomes": ["temperate/shore/beach", "temperate/shore/oak-beach"],
    "shoreBiomeWidth": 4
  }
}
```

### Inheritance

A column's policy is resolved from the biome first, then from the biomes it grows inside as a [child](/iris/13-biomes#children): its parent, then that parent's own parent, back to the biome the region placed. The region comes next, then the dimension. The first scope that sets a value wins; an unset or `null` value falls through to the next scope. The parent is the biome the child grows inside at that column, so a child listed under two parents takes each parent's values inside that parent, and a biome a region lists directly has no parent where the region places it. With no value at any scope, rainfall and pond density are `1`, climate zones apply with their wetness unbounded, streams and ponds are allowed, ponds and lakes keep `ponds.fluid`, channels keep their tier's `fluid`, and no shore biome is placed.

Cave pools resolve `fluid` from the cave biome at the pool, then the region, then the dimension, and use `cavePools.fluid` or the configured `deepFluid` below its threshold when no scope sets one. Cave streams follow the same rule. Inlets carry the fluid from their surface channel or pond into a cave and skip conflicting cave policies. Cave biomes grow no children in caves, so a cave biome takes nothing from a biome that lists it under `children`. The surface biome above a cave never counts, even near the surface where the cave uses the surface biome.

`wetness` is inherited as one value: a scope that sets it replaces both bounds, and a bound it leaves out is `0` for `min` and `1` for `max`. A swamp biome with `"wetness": {"min": 0.7}` inside a region with `"wetness": {"max": 0.35}` is bounded by `0.7` and `1`.

`cavePools` is inherited value by value: a cave biome that sets only `crust` keeps the density and the size of its region or dimension. `crevasses` is inherited as one value, so a scope that sets it replaces the inherited cracks with everything they set. Both follow the cave biome, then the region, then the dimension, and never the surface biome above. A named cave that sets a `biome` takes them from that biome.

`shoreBiomes` and `decorators` are lists. An explicitly empty list (`[]`) at a scope clears the inherited shore biomes, or grows no plants, in that area.

### `rainfall`

Rainfall weights the flow that drains off every column of the area, so the catchment of channels downstream of a wet area grows faster: streams start sooner and reach the river and major-river tiers earlier. It also decides how many stream heads survive `drainage.wetnessThinning` (the kept share is the larger of `rainfall` and `drainage.minHeadKeep`), and, where the wet and dry zones do not apply, how far pond and lake surfaces drop below their spill point: ponds in an area with rainfall at or above `1` stay at their freeboard, and drier areas lose up to `ponds.dryDrawdown` extra blocks, rounded, so a rainfall of `0.9` lowers ponds by one block at the default drawdown of `6` and not at all at a drawdown of `3`. Inside the zones the zone wetness at the floor sets that drop instead (see [`wetness`](#wetness)). Rainfall lies in `0..16`; `/iris pack validate` reports a value outside it at every scope, and generation fails when the first chunk that resolves to it is made.

### `pondDensity`

Pond density scales the number of free-standing seeded cups: on ground that accepts a cup, an area seeds about `ponds.seeded.density` times `pondDensity` cups per 512 by 512 blocks before `hydrology.density` thins them, so `3` seeds three times as many cups as `1` and `0` seeds none. It also multiplies the chance of each chained cup along a stream. Natural hollows keep their ponds by `ponds.natural.keep`; `pondDensity` scales that share up to every qualifying hollow, so at the default `keep` of `1` only a value below `1` changes the natural ponds. Lakes and cave pools are not affected. Pond density lies in `0..16`; `/iris pack validate` reports a value outside it at every scope, and generation fails when the first chunk that resolves to it is made.

### `climateZones`

When the dimension turns on `hydrology.climate` ([36 - Hydrology](/iris/36-rivers)), each column's rainfall and pond density are multiplied by the wetness of its climate zone, so a dry zone starts few or no streams and ponds of its own. `"climateZones": false` exempts the area: its columns keep their full rainfall and pond density in every zone, and its ponds and lakes drop by its `rainfall` as they do with the zones off. Use it for an area that always carries its own water, such as a lava biome inside a dry zone. With no value at any scope the zones apply, and the setting has no effect while `hydrology.climate.enabled` is `false`.

### `wetness`

With `hydrology.climate` on, each column's rainfall and pond density are multiplied by the wetness of its climate zone, from `dryRainfall` in a dry zone to `1` in a wet one. `wetness` holds that value between `min` and `max` in the area. `"wetness": {"min": 0.7}` keeps a swamp at 70% or more of its rainfall and pond density inside a dry zone, and `"wetness": {"max": 0.35}` keeps a desert at 35% or less inside a wet zone. The area's `rainfall` and `pondDensity` still multiply the bounded value. The bounded value also sets how far a pond or lake whose floor lies in the area drops below its freeboard: `ponds.dryDrawdown` times one minus the wetness, rounded, so a wetness of `1` keeps it full and the area's `rainfall` does not change it. The bounds act on the zone wetness only, so they have no effect while `hydrology.climate.enabled` is `false` or where `climateZones` is `false`. Both bounds lie in `0..1` with `min` at or below `max`. `/iris pack validate` reports bounds out of order or out of range at every scope, and generation fails when the first chunk that resolves to them is made.

### `streams` and `ponds`

`BLOCK` on `streams` means no stream starts in the area. Water that drains in from an allowed area upstream still flows through. `BLOCK` on `ponds` means no natural pond, lake or seeded cup is placed whose floor lies in the area. Neither permission affects sea inlets or cave pools.

### `fluid`

A fluid replaces `ponds.fluid` for every pond and lake whose floor lies in the area, and the tier's `fluid` for every stretch of stream or river whose upstream end lies in the area. A stretch runs from a source or confluence to the next confluence, pond or mouth, and keeps one fluid for its whole length up to its estuary, which holds the sea's fluid: a lava stream that starts in a volcanic biome stays lava where it flows on through other biomes, and a water river that crosses the volcanic biome stays water, so two fluids meet only where streams join, flow into a pond or lake, or enter their estuary. A lava river needs no tier of its own. The fluid cannot be a seam profile; a `seam` on the fluid's profile lines its edges where it meets another fluid, see [`hydrology.fluids[]`](/iris/36-rivers#hydrologyfluids). Set on a cave biome, a region or the dimension, it also replaces `cavePools.fluid` for every cave pool whose site lies there, in the order given under [Inheritance](#inheritance); set on a surface biome, it never reaches the cave pools below. The name must be a profile in the dimension's `hydrology.fluids`. `/iris pack validate` reports an undefined name at every scope. At world start, an undefined fluid on the dimension, a region or any biome the dimension reaches stops the engine.

### `decorators`

A list of water decorators written like `tiers[].decorators` and `ponds.decorators` ([36 - Hydrology](/iris/36-rivers#water-plants)): `partOf` `SEA_FLOOR`, `SEA_SURFACE` or `SHORE_LINE`, with the same placement rules. The first list set on the biome, on the biomes it grows inside as a child, on the region or on the dimension replaces the tier and pond lists as a whole for every water column in that area, so a biome that wants only lily pads lists only lily pads, and `"decorators": []` grows nothing in its water. Unset inherits, and with no list anywhere the tiers and ponds use their own. The list is validated like the tier and pond lists, and its blocks are resolved when the world starts.

### Shore biomes

Shore biomes are an option that `shoreBiomeWidth` turns on. The width defaults to `0`, so a policy that only lists `shoreBiomes` places nothing. With a width, `shoreBiomes` places a biome on the dry ground along the water: every column within `shoreBiomeWidth` blocks of a channel, pond or lake whose ground is at or above the local water surface. The band stops at `31` blocks. Water columns, the ground beyond the band, and land biomes whose generator `min` values add up to less than `0` (see [12 - Regions](/iris/12-regions#land-biomes-below-the-water-line)) keep their natural biome. When several biomes are listed, one is chosen per 64-block patch, so a long bank changes beach type in coherent stretches rather than block by block.

The width is a separate value from the list, so a dimension can set `shoreBiomeWidth` once and let every region supply its own `shoreBiomes`. A region or biome with `shoreBiomeWidth: 0` keeps the inherited list but places none of it.

The list and the width resolve separately for every column, as the first list and the first width set on the biome, on the biomes it grows inside as a child, on the region and on the dimension. A listed shore biome is a reachable biome only where its list resolves together with a width above `0` while hydrology is enabled: `/iris find biome` and `/iris goto biome` then accept it, and it needs no entry in a region's biome lists. A list that no width above `0` reaches places nothing and adds nothing to the reachable biomes, and `/iris pack validate` warns about it, naming the dimension, region or biome that lists it. A shore biome that does not exist fails generation with an error that names the biome, the biome, region or dimension that lists it, the biome it was resolved for and the region.

### `cavePools`

`cavePools` changes the pools that stand in the caves of a cave biome, a region or the whole dimension. A value that no scope sets comes from [`hydrology.underground.cavePools`](/iris/36-rivers#undergroundcavepools), and nothing here has an effect while `enabled` is `false` there. The biome at the floor of the pool decides, so a pool that spreads into the next biome keeps one look. Only the plants ask each column for its own biome.

| Field | Unset | Purpose |
|-------|-------|---------|
| `density` | from `hydrology` | Candidate pool sites per chunk, `0..8`, before `hydrology.density` thins them. `0` leaves the area without pools |
| `streamChance` | from `hydrology` | Chance that a site cuts a shallow stream along the cave floor in place of a pool, `0..1` |
| `minArea`, `maxArea` | from `hydrology` | Smallest and largest pool surface in square blocks, `1..2025` |
| `maxDepth` | from `hydrology` | Deepest pool in blocks, `1..16` |
| `radius` | from `hydrology` | Half-size in blocks of the square a pool may spread over, written as `[min, max]` within `1..22` and drawn per site |
| `freeboard` | from `hydrology` | Blocks the surface sits below the highest level the cave holds, written as `[min, max]`, with `max` below `maxDepth` |
| `cut` | `0` | Blocks of cave floor a pool may cut away to spread, `0..4`. `0` only fills dips the cave already has. `1` sinks a pool into level floor, and higher values also level the slopes around it, which makes room for large lakes |
| `steps` | `1` | Pools in one flight, `1..8`. Each stands `cut` blocks above the one before, up the slope of the floor. More than one needs a `cut` of at least `1` |
| `bed` | the cave floor | Palette of solid blocks under the water and on its sides |
| `rim`, `rimWidth` | none, `1` | Palette of solid blocks on the shore around the pool, and its width in blocks, `1..6` |
| `crust`, `crustCover` | none, `1` | Palette of solid blocks that cap the pool, such as ice, and the share of the pool they cover, `0..1`. Below `1` the crust leaves rounded open patches |
| `decorators` | none | Plants for the pools, written like [`decorators`](#decorators). An empty list grows none |

### `crevasses`

`crevasses` cuts long, narrow cracks into cave floors. They taper to a point at both ends, and both ends slope up to the floor, so there is a way out. A crack only opens where solid rock lies under and beside it: it never drops into another cave, drains a pool or reaches lava. With no value at any scope there are none.

| Field | Default | Purpose |
|-------|---------|---------|
| `chance` | `0.12` | Chance per chunk to try for a crevasse, `0..1`. Most tries on short or broken floors find no room |
| `length` | `[18, 34]` | Length in blocks from tip to tip, within `8..40`. The `min` must be at least one and a half times the `min` of `depth` |
| `width` | `[2, 4]` | Width in blocks at the middle, within `2..8`. It narrows toward the tips and the bottom |
| `depth` | `[7, 11]` | Blocks from the cave floor down to the bottom at the middle, within `3..24`. A fall into the default depth costs a player 4 to 8 health, and from 23 blocks on it kills |
| `forkChance` | `0.25` | Chance for a side crack, `0..1` |
| `lid`, `lidCover` | none, `0.75` | Palette of solid blocks that bridge the top, level with the floor, and the share of the crack they still cover, `0..1` |
| `walls` | the cave wall | Palette of solid blocks for the sides |
| `bottom` | plain floor | What lies at the bottom: a `fluid` profile or a `fill` palette such as powder snow, never both, their `depth` in blocks (`[1, 2]`, within `1..6`), and a `floor` palette. The `max` of this `depth` must stay two blocks below the `min` of the crack's `depth` |

A frozen cave biome with wide, partly frozen lakes and covered cracks:

```json
{
  "hydrologyPolicy": {
    "cavePools": {
      "radius": [8, 22],
      "maxArea": 2025,
      "cut": 2,
      "crust": { "palette": [{ "block": "minecraft:ice" }] },
      "crustCover": 0.6
    },
    "crevasses": {
      "chance": 0.3,
      "lid": { "palette": [{ "block": "minecraft:packed_ice" }] },
      "bottom": { "fill": { "palette": [{ "block": "minecraft:powder_snow" }] } }
    }
  }
}
```

The settings list has every field of [cave pools](/iris/studio/settings/water-policy#cavepoolpolicy) and [crevasses](/iris/studio/settings/water-policy#crevasses).

## Managed pack policies

The Overworld and Underworld packs use the same rainfall and pond policies. The dimension sets rainfall `1.2` and pond density `1.5`. Both dimensions set `hydrology.density` to `0.5`, which halves eligible feature frequency after these local policies apply, and turn on `hydrology.climate` with `SIMPLEX` zones at zoom `24`, dryness `0.5`, transition `0.15` and dry rainfall `0`, so the dry zones start no streams or ponds of their own and the policies below apply in full inside the wet zones.

| Region | `rainfall` | `pondDensity` |
|--------|-----------:|--------------:|
| `estranged` | `1.28` | inherit |
| `fallen-lands` | `2` | `2.5` |
| `forests` | `1.35` | inherit |
| `frozen` | `1.05` | inherit |
| `hot` | `0.9` | inherit |
| `magnetics` | `0.9` | inherit |
| `mushroom` | `1.69` | `2` |
| `prismatics` | `0.92` | inherit |
| `swamp` | `1.8` | `2` |
| `temperate` | `1.44` | inherit |
| `terralost` | `1.6` | `2` |
| `tropical` | `1.77` | `2.5` |
| `tundra` | `1.21` | inherit |

| Biome | Policy |
|-------|--------|
| `fallen/bare-hands` | `rainfall` `2.4`, `pondDensity` `2`, `wetness.min` `0.6` |
| `fallen/drowned-hands` | `streams` `BLOCK`, `ponds` `BLOCK` |
| `fallen/finger-forest` | `rainfall` `1.6`, `pondDensity` `2`, `wetness.min` `0.5` |
| `fallen/grasping-mire` | `rainfall` `2`, `pondDensity` `5`, `climateZones` `false` |
| `fallen/pouring-hands` | `rainfall` `5`, `ponds` `BLOCK`, `climateZones` `false` |
| `fallen/sweeping-arms` | `rainfall` `1.8`, `pondDensity` `2`, `wetness.min` `0.6` |
| `fallen/valley-of-skulls` | `rainfall` `2.2`, `pondDensity` `2`, `wetness.min` `0.6` |
| `frozen/mountains/large-mountain`, `tundra/frosted-peaks` | `rainfall` `1.53`, `pondDensity` `2` |
| `hot/desert-dunes` | `rainfall` `0.9` |
| `hot/mountain-middle` | `rainfall` `1.44` |
| `mountain/mountain` | `rainfall` `1.64`, `pondDensity` `2` |
| `ocean/deep`, `prismatics/white` | `streams` `BLOCK` |
| `terralost/alpine-highlands` | `rainfall` `1.77`, `pondDensity` `2` |
| `tropical/volcanic-plains`, `tropical/volcanoes` | `rainfall` `1.8`, `pondDensity` `3`, `fluid` `lava`, `climateZones` `false` |
| `carving/ice`, `carving/moss`, `carving/sulfur` and most of their children | fluid `water` in Overworld and `lava` in Underworld, own `cavePools`; `carving/ice` and `carving/ice/crevasse-field` add `crevasses` |

Children of these biomes that leave a value unset take it from the biome they grow inside. Pond surfaces inside the climate zones follow the zone wetness, not rainfall, so the regions at rainfall `0.9` and `0.92` keep their ponds full inside the wet zones; their rainfall still thins stream heads and shrinks the catchment that drains off them. The volcanic biomes fill the streams, rivers, ponds and lakes inside them with lava and keep them in every climate zone. `fallen/grasping-mire` and `fallen/pouring-hands` also ignore the climate zones, and the `wetness.min` values of The Fallen Lands keep the rest of the region damp inside dry zones. `fallen-lands` is the only region that sets a `shoreBiomeWidth`: `fallen/shore/fingertip-beach` lines its rivers, ponds and lakes. Everywhere else the shore biome band is off and the water runs through each biome's own ground. A fork that wants beaches along all rivers, ponds and lakes sets a width on the dimension and lists shore biomes on its regions.

Related:

- [11 - Dimensions](/iris/11-dimensions)
- [12 - Regions](/iris/12-regions)
- [13 - Biomes](/iris/13-biomes)
- [36 - Hydrology](/iris/36-rivers)
- [36c - Water Inspection](/iris/36c-river-inspection)
