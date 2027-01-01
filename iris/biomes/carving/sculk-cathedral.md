---
title: "Sculk Cathedral - Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/sculk-cathedral"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave, subterrain"
editor: markdown
dateCreated: 2026-10-04T12:29:38.588Z
---

`carving/sculk-cathedral` is selected through dimension `subterrainFeatures` in both built-in packs. A tall, irregular dark chamber opens around uneven stone banks. Creeping sculk, small amethyst clusters, pale mushrooms and hanging roots decorate its exposed surfaces.

| Overworld | Underworld |
|---|---|
| [![Sculk Cathedral in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sculk-cathedral.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sculk-cathedral.webp) | [![Sculk Cathedral in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sculk-cathedral.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sculk-cathedral.webp) |

## Selection and shape

The dimension’s `subterrainFeatures` entry places and shapes this room. The biome supplies its materials and decorations.

The feature ID is `sculk-cathedrals`. Room frequency comes from its placement probability and spacing; biome rarity does not control these rooms. Both packs use the same room geometry and absolute Y band.

| Setting | Both packs |
|---|---|
| Geometry | `CENOTE` |
| Absolute world Y band | `-168..-68` |
| Placement spacing | `1280 blocks` |
| Placement probability | `0.18` |
| Vault height | `42 blocks` |
| Radius | `36 blocks` |
| Continuous pillar spacing | `19` |
| Roof and floor formation fraction | `0.13` |
| Shape variation (`shapeWarp`) | `0.67` |

| Treatment | Overworld | Underworld |
|---|---|---|
| Retained fluid | Dry | Dry |
| Solid room boundary | `minecraft:deepslate` | `minecraft:blackstone` |
| Derivative | `minecraft:deep_dark` | `minecraft:soul_sand_valley` |

Floors, roofs and retaining boundaries remain solid. Decorations fit within the room and leave its protected passages available.

## Overworld treatment

Deepslate and tuff dominate the rock, with sculk patches and occasional amethyst. Sculk veins and glow lichen spread across floor and ceiling patches; buds range from small growth to clusters, with occasional sculk sensors on the floor. Irregular amethyst clumps grow from both surfaces among rock fragments, pale mushrooms, hanging roots and short berry vines.

## Underworld treatment

Blackstone and basalt carry warped-wart and amethyst patches. Glow lichen, fungi on nylium and short weeping vines supply the smaller growth. Amethyst clusters and warped fungi retain the matching irregular dimensions and placement rates.

## Decoration settings

Decorator `chance` is the chance of every block with `STATIC` and the share of the noise at or below it with `SIMPLEX`, so with `SIMPLEX` it is not a percentage of surfaces. `patchFill` sets how thick the middle of a patch is. Eligible decorators share each surface, and support, clearance and fluid requirements affect placement.

Procedural `chance` is a per-chunk placement roll; `density` is the number of attempts after that roll succeeds. Attempts can fail, so these settings do not guarantee an object count. Rubble is embedded one block into its support. Objects keep their sizes in larger rooms.

| Placement | Type | Surface | Chance | Density | Size in blocks |
|---|---|---|---:|---:|---|
| `sculk-fragments` | Rocks | Floor | `0.85` | `3` | 5–9 high, 5–14 wide |
| `amethyst-clumps` | Crystals | Floor | `0.8` | `3` | 4–7 high, 4–11 wide |
| `hanging-amethyst` | Crystals | Ceiling | `0.75` | `2` | 5–9 high, 3–8 wide |
| `pale-fungi` | Mushrooms | Floor | `0.55` | `2` | 3–9 high, 7–13 wide |

## Ecology

Overworld inherits the native `minecraft:deep_dark` spawn table. Minecraft controls population limits, light, placement, and spawning conditions.

Underworld uses the `carving/sculk-cathedral` CAVE pool for endermen and occasional skeletons. It caps each chunk at three entities and allows one attempt per chunk every 45 seconds at light levels `0..12`. Underworld dimension and region spawner scopes also apply.

## Find the room

On Bukkit-family servers:

```none
/iris goto cave sculk-cathedrals radius=8192 teleport=false
/iris goto cave sculk-cathedral radius=8192 teleport=false
/iris what biome
```

Generate fresh chunks to see the configured room. See [Authored Subterrain Features](/iris/15b-subterrain-features) for room settings and [Procedural Objects](/iris/17-procedural-objects) for formation settings.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#10171A` | `#102A31` | `#247F88` | `#0C293C` | `#447D78` | `#43867E` |
| Underworld | `#10171A` | `#102A31` | `#247F88` | `#0C293C` | `#447D78` | `#43867E` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Fungi | `procedural/fungi/carving/pale-fungi` |
| Formations | `procedural/formations/carving/sculk-fragments` |
| Crystals | `procedural/crystals/carving/amethyst-clumps`, `procedural/crystals/carving/hanging-amethyst` |
