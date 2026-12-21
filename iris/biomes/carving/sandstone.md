---
title: "Sandstone Oasis Caverns — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/sandstone"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/sandstone` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `sandstone` | `noise/shared/sand/open-hollows` / `noise/shared/hollows/sand-shallow-y700` | `shapes/sand/sandstone-arches` |
| `sandstone-child` | `noise/biomes/carving/sandstone-child` | `shapes/sand/honeycomb` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/sand/sandstone-arches` | 5–7 × 6 | 34 × 17 | Continuous, spacing 16 |
| `shapes/sand/honeycomb` | 4 × 4 | 16 × 13 | Continuous, spacing 10 |

On Bukkit, use `/iris goto cave shapes/sand/sandstone-arches` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `hot` (1/7 slots; region rarity 3, weight `1/3`) | `1` | `1/1` |
| Underworld | `hot` (1/7 slots; region rarity 3, weight `1/3`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:cut_sandstone`, `minecraft:red_sandstone`, `minecraft:smooth_red_sandstone`, and 1 more. Decorator blocks: `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dead_bush`. Object set: `clutter/jungleclutt11`, `clutter/jungleclutt12`, `clutter/jungleclutt13`, `clutter/junglestone1`, `clutter/junglestone2`, `clutter/rdesertpost1`, `clutter/rdesertpost2`, `clutter/rdesertpost3`, and 8 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt`. Decorator blocks: `minecraft:soul_fire`, `minecraft:nether_sprouts`. Object set: `underworld/soul/clutter/jungleclutt11`, `underworld/soul/clutter/jungleclutt12`, `underworld/soul/clutter/jungleclutt13`, `underworld/soul/clutter/junglestone1`, `underworld/soul/clutter/junglestone2`, `underworld/soul/clutter/rdesertpost1`, `underworld/soul/clutter/rdesertpost2`, `underworld/soul/clutter/rdesertpost3`, and 8 more. Custom registered biome id: `underworld_carving_sandstone_afdadce1`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/sand-hollows` | Also a direct root; [open its page](/iris/biomes/carving/sand-hollows) | Sunken Oasis Hollows; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sunken Oasis Hollows; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |
| `carving/mixed-sandstone` | Also a direct root; [open its page](/iris/biomes/carving/mixed-sandstone) | Sandstone Cavern; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sandstone Cavern; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |
| `carving/sandstone-child` | Child-only | Sandstone Oasis Caverns Child; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sandstone Oasis Caverns Child; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/sandstone
/iris what biome
/iris edit biome carving/sandstone
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
