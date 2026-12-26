---
title: "Ochre Hollows - Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/lava-lamp"
published: true
date: 2026-12-25T12:00:00.000Z
tags: "iris, biome-atlas, cave, subterrain"
editor: markdown
dateCreated: 2026-10-04T12:29:38.588Z
---

`carving/lava-lamp` is selected through dimension `subterrainFeatures` beneath the Hot region in both built-in packs. A narrow lava stream runs through a winding passage with uneven banks, changing widths and an irregular roof. Dripstone, mushrooms, mineral clusters and hanging growth decorate the ochre rock.

The `shapes/volcanic/magma-tubes` shape has 40 × 18 block chambers. Its columns are roughly 17–27 blocks apart and 6–9 blocks thick at the waist. Changes with height let the pillars lean or split.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `lava-lamp` | `noise/biomes/carving/lava-lamp` | `shapes/volcanic/magma-tubes` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/volcanic/magma-tubes` | 6–8 × 6 | 40 × 18 | Variable, spacing 17–27 |

## Selection and shape

The dimension’s `subterrainFeatures` entry places and shapes this room. The biome supplies its materials and decorations.

The feature ID is `lava-lamp-tubes`. Its `allowedRegions: ["hot"]` restriction selects the Hot region in both packs. Room frequency comes from its placement probability and spacing; biome rarity does not control these rooms. Both packs use the same room geometry and absolute Y band.

| Setting | Both packs |
|---|---|
| Geometry | `LAVA_TUBE` |
| Allowed regions | `hot` |
| Absolute world Y band | `-172..-68` |
| Placement spacing | `1280 blocks` |
| Placement probability | `0.2` |
| Vault height | `29 blocks` |
| Radius | `19 blocks` |
| Continuous pillar spacing | `8` |
| Roof and floor formation fraction | `0.11` |
| Shape variation (`shapeWarp`) | `0.84` |
| Passage length | `172 blocks` |
| Underground chimney height | `0` |

| Treatment | Overworld | Underworld |
|---|---|---|
| Retained fluid | lava; 3 blocks deep | lava; 3 blocks deep |
| Solid room boundary | `minecraft:yellow_terracotta` | `minecraft:smooth_basalt` |
| Derivative | `minecraft:dripstone_caves` | `minecraft:basalt_deltas` |

Floors, roofs and retaining boundaries remain solid. Decorations fit within the room and leave its protected passages available.

## Overworld treatment

Dripstone and muted terracotta form the walls, with orange mineral patches and occasional basalt. The banks carry fallen mineral fragments, small calcite clusters, brown and red mushrooms, dry scrub and glow lichen. Pointed dripstone reaches three blocks from the floor and five from the ceiling; roots, weeping vines and occasional shroomlights hang between the mineral growth. Mushrooms stand four to eight blocks high.

## Underworld treatment

Smooth basalt and netherrack carry ochre terracotta patches. Quartz clusters and basalt rubble occupy the banks, with crimson roots on nylium and warped mushrooms. Hanging roots become weeping vines; the shared dripstone, lichen and lighting rates preserve the scale of the Overworld treatment.

## Decoration settings

Decorator `chance` controls the scatter rate with `STATIC` and acts as a noise threshold with `SIMPLEX`. A noise threshold is not a percentage of surfaces. Eligible decorators share each surface, and support, clearance and fluid requirements affect placement.

Procedural `chance` is a per-chunk placement roll; `density` is the number of attempts after that roll succeeds. Attempts can fail, so these settings do not guarantee an object count. Rubble is embedded one block into its support. Objects keep their sizes in larger rooms.

| Placement | Type | Surface | Chance | Density | Size in blocks |
|---|---|---|---:|---:|---|
| `ochre-rubble` | Rocks | Floor | `0.85` | `3` | 3–5 high, 4–12 wide |
| `ochre-drips` | Hanging spikes | Ceiling | `0.8` | `2` | 4–5 high, 3–8 wide |
| `ochre-fungi` | Mushrooms | Floor | `0.65` | `2` | 4–8 high, 5–11 wide |
| `ochre-flowers` | Crystals | Floor | `0.6` | `2` | 2–6 high, 5–15 wide |

## Ecology

Overworld inherits the native `minecraft:dripstone_caves` spawn table. Minecraft controls population limits, light, placement, and spawning conditions.

Underworld uses the room-specific `carving/lava-lamp` CAVE pool for magma cubes and skeletons. Its chunk cap is three entities, with one spawn attempt per three minutes per chunk and light levels `0..12`.

## Find the room

On Bukkit-family servers:

```none
/iris goto cave lava-lamp-tubes radius=8192 teleport=false
/iris goto cave lava-lamp radius=8192 teleport=false
/iris what biome
```

Generate fresh chunks to see the configured room. See [Authored Subterrain Features](/iris/15b-subterrain-features) for room settings and [Procedural Objects](/iris/17-procedural-objects) for formation settings.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#694428` | `#795C36` | `#8A4824` | `#462618` | Minecraft | Minecraft |
| Underworld | `#694428` | `#4A3021` | `#8A4824` | `#462618` | Minecraft | Minecraft |

Where the table says Minecraft, the color of the derivative stays.

## Procedural objects

Both packs place these [recipes](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Recipes |
|---|---|
| Fungi | `procedural/fungi/carving/ochre-fungi` |
| Formations | `procedural/formations/carving/ochre-rubble`, `procedural/formations/carving/ochre-drips` |
| Crystals | `procedural/crystals/carving/ochre-flowers` |
