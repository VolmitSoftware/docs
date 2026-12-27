---
title: "Biome Terrain Shaping"
description: "Shared 3D terrain profiles and protected terrain in the built-in Iris packs"
published: true
date: 2026-12-27T00:00:00.000Z
tags: "iris, biomes, terrain, overworld, underworld"
editor: markdown
dateCreated: 2026-09-08T07:14:15.291Z
---
Overworld and Underworld configure `terrain3D` for 222 terrain identities. There are 199 active profiles and 23 protected identities.
These settings cover region-selected land biomes, their ordinary children, and the floating-only Glass Shard child. Each paired atlas entry gives its dimensions and exact density and crack noise styles.

`fallen/drowning-mire`, `fallen/knuckle-wood`, `fallen/rib-glades`, `fallen/unmet-hills`, `temperate/lush-plains`, `temperate/lush-plains-yellow` and `temperate/stranged-plains` have no `terrain3D` settings. Their height generators alone shape the ground.

## Ground height

A height generator decides how high the ground lies. Each biome lists its generators with a `min` and a `max` in blocks above the water line. The noise of the generator picks a height between the two at every column, over the full range. If a biome lists several generators, their heights are added.

Where two biomes meet, the range of one generator fades out and the range of the other fades in. A biome that does not list a generator counts as `0` to `0` for it. Shores list only a range close to the water line, most of them `plain` at `-5` to `1`. Inland hills therefore fade out toward the coast and end in a low beach.

The land generators blend with the `ROUND` interpolator at `horizontalScale: 52`. Only `fallen-karst`, which raises the steep towers of the Finger Karst, uses `38`. `ROUND` averages the ground in a circle, so the slope between two biomes is soft and looks the same in every direction. The sea floors, `underwater` and `atolls`, use `ROUND` at `24`, so the sea reaches its depth over a shorter distance.

Flat ground comes from the generator noise. `plain`, `upland`, `woodland`, `steppe`, `prairie`, `moor`, `fen`, `marsh`, `jungle` and `frost-polygons` all start from the same `PLATEAU` layer: wide level shelves joined by gentle ramps. Neighboring biomes that use these generators share the shelves, so level ground continues across their border. The second layer of each generator adds its own small shapes on top.

`surfaceDetail` is `0` on the generators of flat and gentle land. This removes bumps of one or two blocks, so you can build on that ground without leveling it first. `marsh`, `jungle`, `dales`, `mushroom-caps`, `spikes`, `atolls` and `magnetics/mycelium` use `0.5`. Mountains, cliffs and rocky land use `1`, which keeps every edge. [Generators and noise](/iris/14-generators-noise) explains all of these settings.

## Terrain profiles

Height generators supply broad mountains and valleys. Biome `terrain3D` settings add or remove rock around that shape.
Horizontal scale controls feature width. Vertical scale controls how quickly density changes with height, which permits shelves with air beneath them.

| Profile | Biomes | Default density noise | Intended terrain |
|---|---:|---|---|
| Cliff | 15 | `SIMPLEX` | Pronounced overhangs and narrow cracks through steep cliffs. |
| Fallen | 2 | `SIMPLEX` | Undercut ridges and karst towers of The Fallen Lands, with shallow cracks. |
| Forest | 30 | `SIMPLEX` | Broad undercuts beneath elevated forests and their taller children, without a separate crack field. |
| Fungal | 6 | `NOWHERE` | Rounded shelves beneath fungal forests and their raised variants, without separate cracks. |
| Glacial | 8 | `SIMPLEX` | Ice and rock shelves with crevasses in cold peaks. |
| Hills | 44 | `SIMPLEX` | Broad rock shelves on wooded hills, without separate cracks. |
| Lowland | 38 | `SIMPLEX` | Small recesses on dry slopes, without separate cracks. Broad plains retain low relief. |
| Magnetic | 6 | `HEXAGON` | Ground-level recesses below the independent floating-island system, without separate cracks. |
| Mesa | 12 | `SIMPLEX` | Undercut plateau rims and fractures through layered badlands. |
| Mountain | 12 | `SIMPLEX` | Large projecting shelves and sparse fissures across mountain faces. |
| Prismatic | 16 | `HEXAGON` | Projecting terraces and cracks across all sixteen color families. |
| Sandstone | 4 | `NOWHERE` | Rocky desert benches and occasional incised cuts. |
| Sculptural | 4 | `SIMPLEX` | Large recesses and shelves in Estranged and amethyst terrain. |
| Volcanic | 2 | `HEXAGON` | Broken volcanic slopes with recesses and narrow fissures. |

Some profiles use `NOWHERE` density noise where the table names `SIMPLEX`: the Hills and Forest profiles in Tropical and Swamp biomes, the Cliff and Mountain profiles in Hot, Savanna, and Tropical biomes, and `vanilla/wooded_badlands`.
`mesa/valleys` uses `SIMPLEX` instead of the `NOWHERE` of the other Sandstone profiles. Magnetic Noise uses `SIMPLEX`, and Magnetic Mycelium uses `NOWHERE`. The paired biome tables list each override.

`SIMPLEX` supplies 147 density profiles, `NOWHERE` 30, and `HEXAGON` 22.
Density amplitudes range from 10 blocks for Lowland profiles to 48 blocks for Cliff profiles.
Horizontal density scales range from 112 to 280 blocks, and vertical scales range from 24 to 56 blocks. Long scales make broad shelves and recesses, and the amplitude decides how far they stick out.

The separate crack field is active in 73 profiles, all with `SIMPLEX` noise. The Lowland, Hills, Forest, Fungal, and Magnetic profiles disable it, and so do `frozen/hills-extended` and `tropical/mountain-plains`.
Active crack depths range from 2 to 6 blocks, with horizontal scales from 336 to 416 blocks and half-widths from 2 to 2.5 blocks.

Every active profile starts its elevation fade above fluid level plus 8 blocks. Full elevation strength starts 24 blocks above that threshold.
The slope gate further reduces deformation on gentle terrain. The atlas tables give both the starting slope and the slope for full strength.

Surface palettes and slope-gated vegetation on lower ledges use neighboring ledge heights. A steep upper cap does not force a flat lower ledge to use steep-slope materials. These surface rules use the three-block slope metric, separate from the density profile's rise/run gate.

## Protected terrain

Sea, shore, and cave biomes do not enable `terrain3D`. They use their ordinary ocean, shore, and cave systems.
The following land or floating identities explicitly set `enabled` to false. An elevated child can use 3D terrain while its wet parent stays protected.

| Biome | Reason |
|---|---|
| `estranged/mistveil-swamp` | Wetland water and soft banks keep their height-based terrain. |
| `estranged/stiltroot-shallows` | Shallow water and rooted banks keep their height-based terrain. |
| `estranged/taxodium` | Wetland floors and tree supports keep their height-based terrain. |
| `estranged/weeping-mire` | Mire pools and low banks keep their height-based terrain. |
| `frozen/fields/hilly-plains` | Low river-shaped terrain keeps its height-based channels. |
| `hot/desert-dunes` | Loose sand dunes retain their smooth surface. |
| `hot/desert-dunes-red` | Loose sand dunes retain their smooth surface. The mountain-cliffs child supplies rock overhangs. |
| `hot/oasis` | Oasis pools and their banks keep their height-based terrain. |
| `magnetics/glass-shard` | This floating-only child uses only its floating-island geometry. |
| `swamp/cambian-drift` | Low wetland terrain retains its water. Its elevated child supplies rock shelves. |
| `swamp/denmyre` | Low wetland terrain retains its water and tree supports. |
| `swamp/marsh` | Marsh floors and banks keep their height-based terrain. |
| `swamp/marsh-rotten` | Flooded marsh floors keep their height-based terrain. |
| `swamp/roofed-forest` | Low wetland forest retains its floor. Its elevated child supplies rock shelves. |
| `swamp/roofed-wayward` | Low wetland forest retains its floor. Its elevated child supplies rock shelves. |
| `swamp/sea/lake` | Lake beds keep their height-based terrain. |
| `swamp/swamp-forest` | Low wetland forest retains its floor and tree supports. |
| `swamp/swamp-puddle` | Puddle beds keep their height-based terrain. |
| `swamp/willow-forest` | Low wetland forest retains its floor. Its elevated child supplies rock shelves. |
| `temperate/calmplains` | Low wet plains retain their smooth terrain. |
| `temperate/fancyplains` | Low wet plains retain their smooth terrain. |
| `temperate/overflowed` | Flooded terrain keeps its height-based floor and water. |
| `vanilla/mangrove_swamp` | Mangrove water and rooted banks keep their height-based terrain. |

## Paired geometry and materials

Both packs use identical terrain profiles, height generators, biome weights, ordinary children, and floating geometry. Each pack keeps its own surface materials, objects, decoration, ecology, and ore settings.
Underworld fills its rivers, ponds and lakes with lava. Its cave profile disables ordinary cave-fluid admission. These are intentional environmental differences.
Both packs share Estranged rarity and shore selection, and the same hydrology tiers, pond and lake settings, and climate zones.
Hot and Magnetics set rainfall `0.9` in both packs, so they carry fewer streams than the wetter regions.

Return to [Biome Catalog](/iris/44-biome-catalog), [Overworld](/iris/biomes/overworld), or [Underworld](/iris/biomes/underworld).
