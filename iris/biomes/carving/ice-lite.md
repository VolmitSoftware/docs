---
title: "Ice Cavern Child — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/ice-lite"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/ice-lite` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Both packs place the rock and boulder objects at `scale.size: 0.375` in the root and child. Their procedural formations use their authored cave dimensions.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `ice-lite` | `noise/shared/frozen/shard-caverns` / `noise/shared/caverns/ice-fbm-y620` | `shapes/frozen/melt-channels` |
| `ice-lite-child` | `noise/biomes/carving/ice-lite-child` | `shapes/frozen/snow-shelves` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/frozen/melt-channels` | 6–8 × 4 | — | — |
| `shapes/frozen/snow-shelves` | 4 × 3 | 20 × 9 | — |

On Bukkit, use `/iris goto cave shapes/frozen/melt-channels` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/ice-lite-child` uses `procedural/formations/frozen/glacial-cave-iceberg`, `procedural/formations/frozen/glacial-cave-fissure`, `procedural/formations/frozen/glacial-cave-spiral`, `procedural/formations/frozen/glacial-cave-overhang`, `procedural/formations/frozen/glacial-cave-arch`, `procedural/formations/frozen/glacial-cave-needle`, `procedural/formations/frozen/glacial-cave-shard-fan`, `procedural/formations/frozen/glacial-cave-hanging-needle`.
- **Both packs** · `carving/ice-lite` uses `procedural/formations/frozen/glacial-cave-iceberg`, `procedural/formations/frozen/glacial-cave-fissure`, `procedural/formations/frozen/glacial-cave-spiral`, `procedural/formations/frozen/glacial-cave-overhang`, `procedural/formations/frozen/glacial-cave-arch`, `procedural/formations/frozen/glacial-cave-needle`, `procedural/formations/frozen/glacial-cave-shard-fan`, `procedural/formations/frozen/glacial-cave-hanging-needle`.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `frozen` (1/6 slots; region rarity 1, weight `1/1`); `tundra` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `frozen` (1/6 slots; region rarity 1, weight `1/1`); `tundra` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `7`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `7`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

The Overworld cave adds `snippet/procedural-objects/frozen/magical-ice-cave`; Underworld pairs the same role with `snippet/procedural-objects/frozen/magical-soul-cave`.

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:ice`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:blackstone`. Decorator blocks: `minecraft:cornflower`, `minecraft:ice`, `minecraft:packed_ice`. Object set: `clutter/rock1`, `clutter/rock2`, `clutter/rock3`, `clutter/rock4`, `clutter/boulder1`, `clutter/boulder2`, `clutter/boulder3`, `clutter/boulder4`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:blackstone`. Decorator blocks: `minecraft:soul_fire`, `minecraft:soul_soil`. Object set: `underworld/soul/clutter/rock1`, `underworld/soul/clutter/rock2`, `underworld/soul/clutter/rock3`, `underworld/soul/clutter/rock4`, `underworld/soul/clutter/boulder1`, `underworld/soul/clutter/boulder2`, `underworld/soul/clutter/boulder3`, `underworld/soul/clutter/boulder4`. Custom registered biome id: `underworld_carving_ice_lite_47dbca6a`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/ice-lite-child` | Child-only | Ice Cavern Child Child; `minecraft:ice`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:blackstone`, `minecraft:basalt` | Underworld Ice Cavern Child Child; `minecraft:soul_soil`, `minecraft:blackstone`, `minecraft:basalt` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/ice-lite
/iris what biome
/iris edit biome carving/ice-lite
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
