---
title: "Jungle Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/jungle"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/jungle` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Both packs use `density: 2` for the tree placement in the root and child, with `scale.size: 0.375`. Underworld uses its corresponding Nether object assets.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `jungle` | `noise/shared/lush/overgrown-caverns` / `noise/shared/caverns/lush-open-y700` | `shapes/lush/root-galleries` |
| `jungle-child` | `noise/biomes/carving/jungle-child` | `shapes/lush/root-knots` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/lush/root-galleries` | 6–8 × 7 | 30 × 21 | Variable, spacing 17 |
| `shapes/lush/root-knots` | 4 × 4–6 | 18 × 12 | Continuous, spacing 10 |

On Bukkit, use `/iris goto cave shapes/lush/root-galleries` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `tropical` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `tropical` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:grass_block`, `minecraft:jungle_wood`, `minecraft:stripped_jungle_wood`, `minecraft:rooted_dirt`, `minecraft:coarse_dirt`. Decorator blocks: `minecraft:big_dripleaf`, `minecraft:cave_vines`, `minecraft:jungle_sapling`, `minecraft:tall_grass`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:azalea`, `minecraft:flowering_azalea`, and 4 more. Object set: `clutter/jungleclutt11`, `clutter/jungleclutt12`, `clutter/jungleclutt13`, `clutter/jungleclutt4`, `trees/jungle/mgeneric1`, `trees/jungle/mgeneric2`, `trees/jungle/mgeneric3`, `trees/jungle/mgeneric4`, and 16 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:warped_hyphae`, `minecraft:stripped_warped_hyphae`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:twisting_vines`, `minecraft:warped_fungus`, `minecraft:soul_fire`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, `minecraft:shroomlight`. Object set: `underworld/soul/clutter/jungleclutt11`, `underworld/soul/clutter/jungleclutt12`, `underworld/soul/clutter/jungleclutt13`, `underworld/soul/clutter/jungleclutt4`, `underworld/soul/trees/jungle/mgeneric1`, `underworld/soul/trees/jungle/mgeneric2`, `underworld/soul/trees/jungle/mgeneric3`, `underworld/soul/trees/jungle/mgeneric4`, and 16 more. Custom registered biome id: `underworld_carving_jungle_4c175ea7`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss-pillars` | Also a direct root; [open its page](/iris/biomes/carving/moss-pillars) | Moss Pillars; `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:mossy_cobblestone` | Underworld Moss Pillars; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:blackstone` |
| `carving/sand-hollows` | Also a direct root; [open its page](/iris/biomes/carving/sand-hollows) | Sunken Oasis Hollows; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, and 4 more | Underworld Sunken Oasis Hollows; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt` |
| `carving/jungle-child` | Child-only | Jungle Cavern Child; `minecraft:grass_block`, `minecraft:moss_block`, `minecraft:jungle_wood`, `minecraft:stripped_jungle_wood`, `minecraft:jungle_planks`, and 2 more | Underworld Jungle Cavern Child; `minecraft:soul_soil`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, `minecraft:stripped_warped_hyphae`, `minecraft:warped_planks` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/jungle
/iris what biome
/iris edit biome carving/jungle
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
