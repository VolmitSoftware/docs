---
title: "Moss Pillars — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/moss-pillars"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/moss-pillars` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Both packs use `density: 2` for the tree placement in the root and child, with `scale.size: 0.75`. Underworld uses its corresponding Nether object assets.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `moss-pillars` | `noise/shared/lush/overgrown-caverns` / `noise/shared/caverns/lush-open-y700` | `shapes/lush/moss-pillars` |
| `moss-pillars-child` | `noise/biomes/carving/moss-pillars-child` | `shapes/lush/moss-stools` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/lush/moss-pillars` | 5 × 5–7 | 43 × 29 | Continuous, spacing 17 |
| `shapes/lush/moss-stools` | 4–6 × 4 | 25 × 13 | Continuous, spacing 11 |

On Bukkit, use `/iris goto cave shapes/lush/moss-pillars` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `estranged` (1/6 slots; region rarity 1, weight `1/1`); `forests` (1/4 slots; region rarity 1, weight `1/1`); `mushroom` (1/5 slots; region rarity 15, weight `1/15`); `swamp` (1/5 slots; region rarity 2, weight `1/2`); `temperate` (1/6 slots; region rarity 1, weight `1/1`); `tropical` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `estranged` (1/6 slots; region rarity 1, weight `1/1`); `forests` (1/4 slots; region rarity 1, weight `1/1`); `mushroom` (1/5 slots; region rarity 15, weight `1/15`); `swamp` (1/5 slots; region rarity 2, weight `1/2`); `temperate` (1/6 slots; region rarity 1, weight `1/1`); `tropical` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:mossy_cobblestone`. Decorator blocks: `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:fern`, `minecraft:large_fern`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:glow_lichen`, `minecraft:jungle_leaves`, and 4 more. Object set: `clutter/jungleclutt11`, `clutter/jungleclutt12`, `clutter/jungleclutt13`, `clutter/jungleclutt4`, `trees/jungle/mgeneric1`, `trees/jungle/mgeneric2`, `trees/jungle/mgeneric3`, `trees/jungle/mgeneric4`, and 16 more.

## Underworld treatment

Derivative `minecraft:warped_forest`; vanilla derivative `minecraft:warped_forest`. Primary cave palette: `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:blackstone`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:warped_roots`, `minecraft:glowstone`, `minecraft:warped_wart_block`, `minecraft:weeping_vines`. Object set: `underworld/warped/clutter/jungleclutt11`, `underworld/warped/clutter/jungleclutt12`, `underworld/warped/clutter/jungleclutt13`, `underworld/warped/clutter/jungleclutt4`, `underworld/warped/trees/jungle/mgeneric1`, `underworld/warped/trees/jungle/mgeneric2`, `underworld/warped/trees/jungle/mgeneric3`, `underworld/warped/trees/jungle/mgeneric4`, and 16 more. Custom registered biome id: `underworld_carving_moss_pillars_346272e5`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss-pillars-child` | Child-only | Moss Pillars Child; `minecraft:moss_block`, `minecraft:clay`, `minecraft:grass_block`, `minecraft:deepslate`, `minecraft:mossy_cobblestone`, and 1 more | Underworld Moss Pillars Child; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:warped_nylium`, `minecraft:blackstone` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/moss-pillars
/iris what biome
/iris edit biome carving/moss-pillars
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
