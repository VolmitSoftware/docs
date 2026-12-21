---
title: "Frost Shards — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/frost-shards"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/frost-shards` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Both packs place the rock and boulder objects at `scale.size: 0.375` in the root and child. Their procedural formations use their authored cave dimensions.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `frost-shards` | `noise/shared/frozen/shard-caverns` / `noise/shared/caverns/ice-fbm-y620` | `shapes/frozen/shard-vaults` |
| `frost-shards-child` | `noise/biomes/carving/frost-shards-child` | `shapes/frozen/splinters` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/frozen/shard-vaults` | 3 × 5–7 | 32 × 27 | Variable, spacing 14 |
| `shapes/frozen/splinters` | 3 × 8–12 | 19 × 18 | Variable, spacing 10 |

On Bukkit, use `/iris goto cave shapes/frozen/shard-vaults` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/frost-shards-child` uses `procedural/formations/frozen/glacial-cave-iceberg`, `procedural/formations/frozen/glacial-cave-fissure`, `procedural/formations/frozen/glacial-cave-spiral`, `procedural/formations/frozen/glacial-cave-overhang`, `procedural/formations/frozen/glacial-cave-arch`, `procedural/formations/frozen/glacial-cave-needle`, `procedural/formations/frozen/glacial-cave-shard-fan`, `procedural/formations/frozen/glacial-cave-hanging-needle`.
- **Both packs** · `carving/frost-shards` uses `procedural/formations/frozen/glacial-cave-iceberg`, `procedural/formations/frozen/glacial-cave-fissure`, `procedural/formations/frozen/glacial-cave-spiral`, `procedural/formations/frozen/glacial-cave-overhang`, `procedural/formations/frozen/glacial-cave-arch`, `procedural/formations/frozen/glacial-cave-needle`, `procedural/formations/frozen/glacial-cave-shard-fan`, `procedural/formations/frozen/glacial-cave-hanging-needle`.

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

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:snow_block`, `minecraft:packed_ice`, `minecraft:deepslate`, `minecraft:calcite`. Decorator blocks: `minecraft:pointed_dripstone`, `minecraft:glow_lichen`. Object set: `clutter/rock1`, `clutter/rock2`, `clutter/rock3`, `clutter/rock4`, `clutter/boulder1`, `clutter/boulder2`, `clutter/boulder3`, `clutter/boulder4`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:basalt`. Decorator blocks: `minecraft:basalt`, `minecraft:glowstone`. Object set: `underworld/soul/clutter/rock1`, `underworld/soul/clutter/rock2`, `underworld/soul/clutter/rock3`, `underworld/soul/clutter/rock4`, `underworld/soul/clutter/boulder1`, `underworld/soul/clutter/boulder2`, `underworld/soul/clutter/boulder3`, `underworld/soul/clutter/boulder4`. Custom registered biome id: `underworld_carving_frost_shards_a5b9c59b`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/frost-shards-child` | Child-only | Frost Shards Child; `minecraft:snow_block`, `minecraft:packed_ice`, `minecraft:ice`, `minecraft:deepslate`, `minecraft:calcite`, and 1 more | Underworld Frost Shards Child; `minecraft:soul_soil`, `minecraft:basalt` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/frost-shards
/iris what biome
/iris edit biome carving/frost-shards
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
