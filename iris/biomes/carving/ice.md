---
title: "Ice Galleries - Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/ice: seven child caves with frozen lakes, crevasses, icefalls and a buried hall"
published: true
date: 2026-12-24T16:25:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/ice` is a direct cave root in the Overworld and Underworld packs. It is the main cave of the Frozen and Tundra regions. Narrow galleries connect large halls, and seven child biomes divide the halls into rooms with their own floor, pillars and decoration.

Overworld builds the family from packed ice, snow, calcite and blue ice. Underworld keeps the same cave shapes and uses soul sand, soul soil and smooth basalt, with quartz and bone in the brighter rooms.

## Children

- `carving/ice/frozen-lake` holds lakes of up to 1600 blocks under a partial crust. Overworld covers water with ice, Underworld covers lava with basalt.
- `carving/ice/crevasse-field` cuts cracks 26 to 40 blocks long and 10 to 18 deep into the floor. Thin lids cover part of each crack. Powder snow lies at the bottom in Overworld and magma blocks in Underworld.
- `carving/ice/ice-forest` stands thin pillars 13 blocks apart, with icicles between them.
- `carving/ice/frozen-falls` hangs icefalls from a ceiling up to 48 blocks high above stepped pools.
- `carving/ice/needle-thicket` is a low room with pillars 9 blocks apart and dense ice crystals on the floor, walls and ceiling.
- `carving/ice/rime-garden` grows `procedural/fungi/carving/rime-caps` among snow layers.
- `carving/ice/buried-hall` has brick floors and pillars, broken slabs and soul lanterns.

Pillars take their own biome: `carving/ice/deep-ice` in the halls, `carving/ice/rime` in the garden and `carving/ice/masonry` in the buried hall. These three biomes appear only on pillars.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `ice` | `noise/shared/frozen/shard-caverns` | `shapes/ice/galleries`, `shapes/ice/hall` |
| `ice/frozen-lake` | `noise/ice/shallow` | `shapes/ice/frozen-lake`, `shapes/ice/hall` |
| `ice/crevasse-field` | `noise/ice/shallow` | `shapes/ice/crevasse-field`, `shapes/ice/hall` |
| `ice/ice-forest` | `noise/ice/shallow` | `shapes/ice/ice-forest`, `shapes/ice/hall` |
| `ice/frozen-falls` | `noise/ice/shallow` | `shapes/ice/frozen-falls`, `shapes/ice/hall` |
| `ice/needle-thicket` | `noise/ice/shallow` | `shapes/ice/needle-thicket`, `shapes/ice/hall` |
| `ice/rime-garden` | `noise/ice/shallow` | `shapes/ice/rime-garden`, `shapes/ice/hall` |
| `ice/buried-hall` | `noise/ice/shallow` | `shapes/ice/buried-hall`, `shapes/ice/hall` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Shaped pillars follow a list of forms such as `HOURGLASS` or `ROOTED`.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/ice/galleries` | 3–6 × 4–8 | 34 × 15 | Shaped, thickness 3–6, spacing 18 |
| `shapes/ice/hall` | — | 210 × 90 | Shaped, thickness 8–20, spacing 38 |
| `shapes/ice/frozen-lake` | — | 104 × 28 | Shaped, thickness 4–9, spacing 27 |
| `shapes/ice/crevasse-field` | — | 80 × 30 | Shaped, thickness 4–9, spacing 22 |
| `shapes/ice/ice-forest` | — | 66 × 34 | Shaped, thickness 2–5, spacing 13 |
| `shapes/ice/frozen-falls` | — | 62 × 48 | Shaped, thickness 3–8, spacing 19 |
| `shapes/ice/needle-thicket` | — | 46 × 24 | Shaped, thickness 2–5, spacing 9 |
| `shapes/ice/rime-garden` | — | 60 × 21 | Shaped, thickness 3–6, spacing 20 |
| `shapes/ice/buried-hall` | — | 88 × 40 | Shaped, thickness 5–8, spacing 20 |

On Bukkit, use `/iris goto cave shapes/ice/galleries` to visit this shape. Add `teleport=false` to print coordinates.

## Authored rooms

| Gallery ID | Layout | Biomes | World Y | Radius × height × length | Overworld blocks | Underworld blocks |
|---|---|---|---|---|---|---|
| `forest-of-ice` | `ICE_FOREST` | `carving/ice`, `carving/ice/ice-forest` | `-112..3` | 35 × 37 × 130 | `minecraft:packed_ice`, `minecraft:blue_ice` | `minecraft:soul_soil`, `minecraft:bone_block` |
| `frozen-wave` | `WAVE` | `carving/ice`, `carving/ice/frozen-falls` | `-110..-5` | 26 × 37 × 134 | `minecraft:packed_ice`, `minecraft:blue_ice` | `minecraft:soul_soil`, `minecraft:smooth_quartz` |
| `frost-vaults` | `CENOTE` | `carving/ice/buried-hall` | `-104..-20` | 32 × 36 | `minecraft:calcite` | `minecraft:quartz_block` |

The three rooms are dry in both packs. `forest-of-ice` belongs to the Frozen and Tundra regions and `frozen-wave` to Frozen. `frost-vaults` has no region restriction. See [Authored Subterrain Features](/iris/15b-subterrain-features).

## Pools and crevasses

A child inherits the [cave pool](/iris/36b-river-policy#cavepools) and [crevasse](/iris/36b-river-policy#crevasses) values it does not set. Pool density is the number of candidate sites per chunk.

| Biome under `carving/` | Pool density | Pool area | Depth |
|---|---:|---|---:|
| `ice` | 0.5 | 20–240 | 4 |
| `ice/frozen-lake` | 6 | 110–1600 | 7 |
| `ice/frozen-falls` | 5 | 20–300 | 4 |
| `ice/rime-garden` | 0.6 | 24–160 | 3 |
| `ice/buried-hall` | 0.7 | 20–160 | 4 |

Overworld pools hold water and Underworld pools hold lava. The root tries a crevasse in 16% of chunks and `carving/ice/crevasse-field` tries one in every chunk. Most tries find no room for a full crack.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/ice` uses `procedural/crystals/carving/shattered-ice`, `procedural/formations/carving/icicles`.
- **Both packs** · `carving/ice/frozen-lake` uses `procedural/crystals/carving/hanging-ice-splinters`, `procedural/formations/carving/ice-fragments`.
- **Both packs** · `carving/ice/crevasse-field` uses `procedural/formations/carving/ice-fragments`, `procedural/crystals/carving/hanging-ice-splinters`.
- **Both packs** · `carving/ice/ice-forest` uses `procedural/crystals/carving/shattered-ice`, `procedural/formations/carving/icicles`.
- **Both packs** · `carving/ice/frozen-falls` uses `procedural/formations/ice/hanging-icefall`, `procedural/formations/ice/rising-icefall`.
- **Both packs** · `carving/ice/needle-thicket` uses `procedural/crystals/carving/shattered-ice`, `procedural/crystals/carving/hanging-ice-splinters`.
- **Both packs** · `carving/ice/rime-garden` uses `procedural/fungi/carving/rime-caps`, `procedural/formations/carving/ice-fragments`.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `frozen` | `carving/ice` | 1000 | 1550 |
| `tundra` | `carving/ice` | 1000 | 1900 |

The root selects its children with `snippet/style/cave-rooms`.

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `7`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `14`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `7`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `14`.

The children use `noise/ice/shallow`, which has the same density settings from Y `282` upward in engine-local coordinates.

## Overworld treatment

Derivative `minecraft:ice_caves`; vanilla derivative `minecraft:ice_caves`. Primary cave palette: `minecraft:packed_ice`, `minecraft:snow_block`, `minecraft:calcite`, `minecraft:blue_ice`. Decorator blocks: `minecraft:snow`, `minecraft:icicle`, `minecraft:ice_crystal`. Registered biome id: `overworld:ice_galleries`.

Icicles, ice crystals, brittle ice, ice bricks and snow bricks are Minecraft 26.4 blocks. On earlier versions the dimension's [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) table removes icicles and ice crystals and uses ice, packed ice, snow and quartz for the others.

Ten ore passes for coal, iron, copper, gold, redstone, lapis and diamond are limited to this family in Overworld. Underworld has no ore passes of its own for it.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:smooth_basalt`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:warped_roots`, `minecraft:diorite_wall`, `minecraft:soul_fire`, `minecraft:glow_lichen`, `minecraft:shroomlight`. Registered biome id: `underworld:underworld_ice_galleries`.

## Ecology

Overworld inherits the native `minecraft:ice_caves` spawn table and Underworld inherits `minecraft:soul_sand_valley`. In Underworld, `carving/ice/buried-hall` also uses the `carving/buried-hall` spawner for skeletons and endermen. It caps each chunk at three entities and allows one attempt per chunk every 40 seconds at light levels `0..7`. Minecraft controls population limits, light, placement and spawning conditions.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/ice/frozen-lake` | Child-only | Frozen Lake; `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:sea_lantern`, `minecraft:snow_block` | Underworld Frozen Lake; `minecraft:soul_soil`, `minecraft:smooth_basalt`, `minecraft:glowstone`, `minecraft:soul_sand` |
| `carving/ice/crevasse-field` | Child-only | Crevasse Field; `minecraft:snow_block`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:calcite` | Underworld Crevasse Field; `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:smooth_basalt` |
| `carving/ice/ice-forest` | Child-only | Ice Forest; `minecraft:snow_block`, `minecraft:packed_ice`, `minecraft:calcite` | Underworld Ice Forest; `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:smooth_basalt` |
| `carving/ice/frozen-falls` | Child-only | Frozen Falls; `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:snow_block` | Underworld Frozen Falls; `minecraft:soul_soil`, `minecraft:smooth_basalt`, `minecraft:soul_sand` |
| `carving/ice/needle-thicket` | Child-only | Needle Thicket; `minecraft:blue_ice`, `minecraft:packed_ice`, `minecraft:calcite` | Underworld Needle Thicket; `minecraft:soul_soil`, `minecraft:soul_sand`, `minecraft:bone_block`, `minecraft:quartz_block`, `minecraft:smooth_quartz` |
| `carving/ice/rime-garden` | Child-only | Rime Garden; `minecraft:snow_block`, `minecraft:powder_snow`, `minecraft:calcite`, `minecraft:packed_ice`, `minecraft:blue_ice` | Underworld Rime Garden; `minecraft:soul_sand`, `minecraft:soul_soil`, `minecraft:quartz_block`, `minecraft:bone_block`, `minecraft:smooth_quartz` |
| `carving/ice/buried-hall` | Child-only | Buried Hall; `minecraft:packed_ice_bricks`, `minecraft:snow_bricks`, `minecraft:packed_ice`, `minecraft:snow_block`, `minecraft:calcite` | Underworld Buried Hall; `minecraft:quartz_bricks`, `minecraft:smooth_quartz`, `minecraft:soul_sand`, `minecraft:soul_soil` |

`carving/ice/rime-garden`, `carving/ice/needle-thicket` and `carving/ice/ice-forest` also carve the floating islands of [Magnetics Frozen](/iris/biomes/magnetics/frozen).

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave ice
/iris goto cave frozen-lake
/iris goto cave forest-of-ice radius=8192 teleport=false
/iris what biome
/iris edit biome carving/ice
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
