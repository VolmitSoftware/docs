---
title: "Travertine Gardens - Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/travertine-gardens"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave, subterrain"
editor: markdown
dateCreated: 2026-10-04T12:29:38.588Z
---

`carving/travertine-gardens` is selected through dimension `subterrainFeatures` in both built-in packs. Seven shallow mineral basins descend through a winding gallery with uneven roofs and curved retaining edges. Mossy banks, dripleaves, mushrooms and calcite growth surround the pools beneath hanging roots and vines.

| Overworld | Underworld |
|---|---|
| [![Travertine Gardens in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-travertine-gardens.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-travertine-gardens.webp) | [![Travertine Gardens in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-travertine-gardens.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-travertine-gardens.webp) |

## Travertine Columns

Use `/iris goto cave travertine-columns` to visit a second form of this biome. Flared mineral pillars spaced about 11 blocks apart surround a shallow pool. This cenote has a radius of 34 blocks and a vault height of 29. It forms between Y −118 and −40 with water in Overworld and lava in Underworld. The central path stays open.

## Rimstone Cascade

Seven separately sealed bowls descend beside a raised bank. Each curved rim divides two fluid levels.

Use `/iris goto cave travertine-gardens` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `RIMSTONE` within world Y `-154..-30`. The structural block is `minecraft:calcite` in Overworld and `minecraft:quartz_block` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `travertine-gardens` | `noise/shared/carving/travertine-gardens` | `shapes/stone/terraced-gardens` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/terraced-gardens` | 6–8 × 4 | 54 × 17 | Continuous, thickness 6, spacing 22 |

## Selection and shape

The dimension’s `subterrainFeatures` entry places and shapes this room. The biome supplies its materials and decorations.

The cascade uses the feature ID `travertine-gardens`. Room frequency comes from its placement probability and spacing; biome rarity does not control these rooms. Both packs use the same room geometry and absolute Y band.

| Setting | Both packs |
|---|---|
| Geometry | `GALLERY` |
| Absolute world Y band | `-154..-30` |
| Placement spacing | `712 blocks` |
| Placement probability | `0.68` |
| Vault height | `37 blocks` |
| Radius | `26 blocks` |
| Shape variation (`shapeWarp`) | `0.86` |
| Passage length | `154 blocks` |
| Basin count | `7` |

| Treatment | Overworld | Underworld |
|---|---|---|
| Retained fluid | water; 2 blocks deep | lava; 2 blocks deep |
| Solid room boundary | `minecraft:calcite` | `minecraft:quartz_block` |
| Derivative | `minecraft:lush_caves` | `minecraft:warped_forest` |

Floors, roofs and retaining boundaries remain solid. Decorations fit within the room and leave its protected passages available.

## Overworld treatment

Calcite, dripstone and clay form the pale mineral banks. Moss carpet, grass, ferns, azaleas, dripleaves and mushrooms occupy patches beside low bank fragments and irregular calcite clusters. Pointed dripstone reaches two blocks from the floor and four from the ceiling. Berry vines hang up to seven blocks among roots, spore blossoms and glow lichen; mushrooms stand seven to ten blocks high.

## Underworld treatment

Quartz, smooth basalt and soul soil line the coordinate-matched lava basins. Warped roots, sprouts and fungi grow on nylium patches, with warped mushrooms and quartz clusters. Weeping vines accompany the matching dripstone and glow-lichen decoration.

## Decoration settings

Decorator `chance` is the chance of every block with `STATIC` and the share of the noise at or below it with `SIMPLEX`, so with `SIMPLEX` it is not a percentage of surfaces. `patchFill` sets how thick the middle of a patch is. Eligible decorators share each surface, and support, clearance and fluid requirements affect placement.

Procedural `chance` is a per-chunk placement roll; `density` is the number of attempts after that roll succeeds. Attempts can fail, so these settings do not guarantee an object count. Rubble is embedded one block into its support. Objects keep their sizes in larger rooms.

| Placement | Type | Surface | Chance | Density | Size in blocks |
|---|---|---|---:|---:|---|
| `travertine-banks` | Rocks | Floor | `0.85` | `3` | 2–5 high, 7–11 wide |
| `travertine-pendants` | Hanging spikes | Ceiling | `0.8` | `2` | 3–4 high, 3–6 wide |
| `bank-fungi` | Mushrooms | Floor | `0.7` | `2` | 7–9 high, 5–17 wide |
| `small-bank-fungi` | Mushrooms | Floor | `0.5` | `1` | 7–10 high, 5–7 wide |
| `calcite-blossoms` | Crystals | Floor | `0.65` | `2` | 3–9 high, 5–10 wide |

## Ecology

Overworld inherits the native `minecraft:lush_caves` spawn table. Minecraft controls population limits, light, placement, and spawning conditions.

Underworld uses the `carving/travertine-gardens` CAVE spawner for striders in lava and endermen on land. It caps each chunk at three entities and permits one attempt every 40 seconds within light levels `0..12`. The Underworld registered biome declares an empty native spawn table.

## Find the room

On Bukkit-family servers:

```none
/iris goto cave travertine-gardens
/iris goto cave travertine-gardens radius=8192 teleport=false
/iris goto cave travertine-gardens radius=8192 teleport=false
/iris what biome
```

Generate fresh chunks to see the configured room. See [Authored Subterrain Features](/iris/15b-subterrain-features) for room settings and [Procedural Objects](/iris/17-procedural-objects) for formation settings.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#A0B8B3` | `#A7B69A` | `#4AA6A4` | `#284D45` | `#6D9445` | `#80A152` |
| Underworld | `#111820` | `#255B58` | `#AB592E` | `#583027` | `#6D9445` | `#80A152` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Fungi | `procedural/fungi/carving/bank-fungi`, `procedural/fungi/carving/small-bank-fungi` |
| Formations | `procedural/formations/carving/travertine-banks`, `procedural/formations/carving/travertine-pendants` |
| Crystals | `procedural/crystals/carving/calcite-blossoms` |
