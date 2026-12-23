---
title: "Ice Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/ice"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/ice` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Both packs place the rock and boulder objects at `scale.size: 0.375` in the root and child. The root and child share the [Frost Vaults formation palette](/iris/biomes/carving/frost-vaults), including hanging icicles, fractured ridges, low terraces and small arches. Ordinary noise caves use the authored formation dimensions; placements inside authored rooms use the configured vault fractions.

The `shapes/frozen/blue-ribbons` shape has 32 × 14 block chambers. Its columns are roughly 11–18 blocks apart and 4–7 blocks thick at the waist. Changes with height let the pillars lean or split.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `ice` | `noise/shared/frozen/shard-caverns` / `noise/shared/caverns/ice-fbm-y620` | `shapes/frozen/blue-ribbons` |
| `ice-child` | `noise/biomes/carving/ice-child` | `shapes/frozen/ice-lenses` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/frozen/blue-ribbons` | 4 × 5–7 | 32 × 14 | Variable, spacing 11–18 |
| `shapes/frozen/ice-lenses` | 3 × 3 | 30 × 8 | — |

On Bukkit, use `/iris goto cave shapes/frozen/blue-ribbons` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/ice-child` uses `procedural/formations/carving/frost-thaw-fragments`, `procedural/formations/carving/frost-short-icicles`, `procedural/fungi/carving/frost-thaw-fungi`, `procedural/crystals/carving/frost-shattered-ice`, `procedural/crystals/carving/frost-hanging-ice-splinters`.
- **Both packs** · `carving/ice` uses `procedural/formations/carving/frost-thaw-fragments`, `procedural/formations/carving/frost-short-icicles`, `procedural/fungi/carving/frost-thaw-fungi`, `procedural/crystals/carving/frost-shattered-ice`, `procedural/crystals/carving/frost-hanging-ice-splinters`.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `frozen` | `carving/ice` | 347 | 3686 |
| `tundra` | `carving/ice` | 347 | 3686 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `7`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `7`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Brittle ice can break through to hidden water beneath the floor. The [crevasse chance](/iris/13-biomes) per exposed brittle ice block is 0.034. The shelf needs space for a connected pocket with solid sides and a solid bottom.

Packed and ordinary ice alternate with brittle ice. Paired and long icicles hang beside ceiling crystals. Child passages have more blue ice and denser floor crystals under shorter icicles.

The root and child use `snippet/procedural-objects/carving/frost-vaults` in each pack. Overworld formations use packed ice, blue ice, calcite and snow. Underworld matches their geometry with quartz, smooth basalt and soul soil.

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:ice`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:blackstone`, `minecraft:brittle_ice`. Decorator blocks: `minecraft:cornflower`, `minecraft:ice`, `minecraft:packed_ice`, `minecraft:icicle`, `minecraft:ice_crystal`. Object set: `clutter/rock1`, `clutter/rock2`, `clutter/rock3`, `clutter/boulder1`, `clutter/boulder2`, `clutter/boulder3`, `clutter/boulder4`.

Floor ice stacks scale to 8–24% of the local opening and are capped at eight blocks; ceiling stacks scale to 10–30% and are capped at twelve. Root chances are `0.01` on the floor and `0.012` on the ceiling; child chances are `0.012` and `0.014`. Linear icicles, split ridges, snow terraces and irregular ice arches occupy separate formation roles.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:blackstone`. Decorator blocks: `minecraft:soul_fire`, `minecraft:soul_soil`. Object set: `underworld/soul/clutter/rock1`, `underworld/soul/clutter/rock2`, `underworld/soul/clutter/rock3`, `underworld/soul/clutter/boulder1`, `underworld/soul/clutter/boulder2`, `underworld/soul/clutter/boulder3`, `underworld/soul/clutter/boulder4`. Custom registered biome id: `underworld_carving_ice_623fd4eb`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/ice-child` | Child-only | Ice Cavern Child; `minecraft:ice`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:blackstone`, `minecraft:basalt` | Underworld Ice Cavern Child; `minecraft:soul_soil`, `minecraft:blackstone`, `minecraft:basalt` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave ice
/iris what biome
/iris edit biome carving/ice
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
