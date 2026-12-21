---
title: "Swamp Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/swamp"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/swamp` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Both packs use `density: 2` for the tree placement in the root and child, with `scale.size: 0.75`. Underworld uses its corresponding Nether object assets.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `swamp` | `noise/biomes/carving/swamp` | `shapes/wet/sumps` |
| `swamp-child` | `noise/biomes/carving/swamp-child` | `shapes/wet/reed-beds` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/wet/sumps` | 6–8 × 4 | 32 × 12 | Continuous, spacing 19 |
| `shapes/wet/reed-beds` | 4 × 4 | 23 × 10 | Continuous, spacing 10 |

On Bukkit, use `/iris goto cave shapes/wet/sumps` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `swamp` (1/5 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `swamp` (1/5 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..690`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..690`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:grass_block`, `minecraft:podzol`, `minecraft:dark_oak_wood`, `minecraft:spruce_wood`, `minecraft:rooted_dirt`, `minecraft:coarse_dirt`. Decorator blocks: `minecraft:short_grass`, `minecraft:fern`, `minecraft:brown_mushroom`, `minecraft:red_mushroom`. Object set: `clutter/jungleclutt11`, `clutter/jungleclutt12`, `clutter/jungleclutt13`, `clutter/jungleclutt5`, `trees/darkoak/medgeneric5`, `trees/darkoak/medgeneric6`, `trees/darkoak/medgeneric7`, `trees/darkoak/medgeneric8`, and 13 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_soil`, `minecraft:warped_hyphae`. Decorator blocks: `minecraft:soul_fire`, `minecraft:warped_fungus`. Object set: `underworld/soul/clutter/jungleclutt11`, `underworld/soul/clutter/jungleclutt12`, `underworld/soul/clutter/jungleclutt13`, `underworld/soul/clutter/jungleclutt5`, `underworld/soul/trees/darkoak/medgeneric5`, `underworld/soul/trees/darkoak/medgeneric6`, `underworld/soul/trees/darkoak/medgeneric7`, `underworld/soul/trees/darkoak/medgeneric8`, and 13 more. Custom registered biome id: `underworld_carving_swamp_6594342d`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/lush` | Also a direct root; [open its page](/iris/biomes/carving/lush) | Lush Cavern; `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:grass_block`, `minecraft:mossy_cobblestone` | Underworld Lush Cavern; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:warped_nylium`, `minecraft:blackstone` |
| `carving/moss-pillars` | Also a direct root; [open its page](/iris/biomes/carving/moss-pillars) | Moss Pillars; `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:mossy_cobblestone` | Underworld Moss Pillars; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:blackstone` |
| `carving/swamp-child` | Child-only | Swamp Cavern Child; `minecraft:grass_block`, `minecraft:podzol`, `minecraft:dark_oak_wood`, `minecraft:spruce_wood`, `minecraft:rooted_dirt`, and 2 more | Underworld Swamp Cavern Child; `minecraft:soul_soil`, `minecraft:warped_hyphae`, `minecraft:warped_wart_block` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/swamp
/iris what biome
/iris edit biome carving/swamp
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
