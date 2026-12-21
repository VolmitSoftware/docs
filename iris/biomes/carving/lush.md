---
title: "Lush Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/lush"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/lush` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Both packs use `density: 2` for the tree placement in the root and child, with `scale.size: 0.75`. Underworld uses its corresponding Nether object assets.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `lush` | `noise/shared/lush/overgrown-caverns` / `noise/shared/caverns/lush-open-y700` | `shapes/lush/fern-banks` |
| `lush-child` | `noise/biomes/carving/lush-child` | `shapes/lush/hanging-bowers` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/lush/fern-banks` | 7–9 × 5 | 38 × 16 | Continuous, spacing 22 |
| `shapes/lush/hanging-bowers` | 4 × 5–7 | 21 × 22 | Variable, spacing 13 |

On Bukkit, use `/iris goto cave shapes/lush/fern-banks` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `forests` (1/4 slots; region rarity 1, weight `1/1`); `swamp` (1/5 slots; region rarity 2, weight `1/2`); `tropical` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `forests` (1/4 slots; region rarity 1, weight `1/1`); `swamp` (1/5 slots; region rarity 2, weight `1/2`); `tropical` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:grass_block`, `minecraft:mossy_cobblestone`. Decorator blocks: `minecraft:big_dripleaf`, `minecraft:short_grass`, `minecraft:azalea_leaves`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:flowering_azalea_leaves`, `minecraft:cave_vines`, `minecraft:spore_blossom`, and 2 more. Object set: `clutter/jungleclutt11`, `clutter/jungleclutt12`, `clutter/jungleclutt13`, `clutter/jungleclutt4`, `trees/jungle/mgeneric1`, `trees/jungle/mgeneric2`, `trees/jungle/mgeneric3`, `trees/jungle/mgeneric4`, and 16 more.

## Underworld treatment

Derivative `minecraft:warped_forest`; vanilla derivative `minecraft:warped_forest`. Primary cave palette: `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:warped_nylium`, `minecraft:blackstone`. Decorator blocks: `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:warped_wart_block`, `minecraft:warped_roots`, `minecraft:twisting_vines`, `minecraft:glowstone`. Object set: `underworld/warped/clutter/jungleclutt11`, `underworld/warped/clutter/jungleclutt12`, `underworld/warped/clutter/jungleclutt13`, `underworld/warped/clutter/jungleclutt4`, `underworld/warped/trees/jungle/mgeneric1`, `underworld/warped/trees/jungle/mgeneric2`, `underworld/warped/trees/jungle/mgeneric3`, `underworld/warped/trees/jungle/mgeneric4`, and 16 more. Custom registered biome id: `underworld_carving_lush_15cd2878`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss-pillars` | Also a direct root; [open its page](/iris/biomes/carving/moss-pillars) | Moss Pillars; `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:mossy_cobblestone` | Underworld Moss Pillars; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:blackstone` |
| `carving/lush-child` | Child-only | Lush Cavern Child; `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:grass_block`, `minecraft:coarse_dirt`, and 3 more | Underworld Lush Cavern Child; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:warped_nylium`, `minecraft:smooth_basalt`, `minecraft:blackstone` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/lush
/iris what biome
/iris edit biome carving/lush
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
