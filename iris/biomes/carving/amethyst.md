---
title: "Amethyst Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/amethyst"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/amethyst` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Amethyst clutter keeps its authored scale in both packs so each bud retains its solid support. Other clutter keeps its configured scale.

Ordinary Overworld geodes come from [vanilla placed features](/iris/35-vanilla-passthrough). Look for smooth basalt around calcite and budding amethyst. These small geodes can form outside Terralost. The cave command below locates the large Terralost gallery.

## Hollow Geode

Follow the narrow breach into a large spherical shell and a smaller side geode. Amethyst clusters point inward in Overworld. Underworld has a quartz lining and a crying obsidian core.

Use `/iris goto cave hollow-geode` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `GEODE` within world Y `-154..-30`. Its secondary passages use `carving/amethyst-child`. The structural block is `minecraft:calcite` in Overworld and `minecraft:crying_obsidian` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `amethyst` | `noise/shared/crystal/geode-caverns` / `noise/shared/caverns/crystal-billow-y620` | `shapes/crystal/geode-galleries` |
| `amethyst-child` | `noise/biomes/carving/amethyst-child` | `shapes/crystal/crystal-needles` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/crystal/geode-galleries` | 4 × 4 | 26 × 24 | — |
| `shapes/crystal/crystal-needles` | 4 × 5 | 20 × 29 | Variable, thickness 2, spacing 11 |

On Bukkit, use `/iris goto cave shapes/crystal/geode-galleries` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `terralost` | `carving/amethyst` | 376 | 1366 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:amethyst_block`, `minecraft:budding_amethyst`, `minecraft:deepslate`. Decorator blocks: `minecraft:amethyst_cluster`, `minecraft:small_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:large_amethyst_bud`. Object set: `clutter/amethyst-cluster1`, `clutter/amethyst-cluster2`, `clutter/amethyst-cluster3`, `clutter/amethyst-cluster4`, `clutter/amethyst-cluster5`, `clutter/rock1`, `clutter/rock2`, `clutter/rock3`, and 5 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:obsidian`, `minecraft:crying_obsidian`, `minecraft:glowstone`. Object set: `underworld/soul/clutter/amethyst-cluster1`, `underworld/soul/clutter/amethyst-cluster2`, `underworld/soul/clutter/amethyst-cluster3`, `underworld/soul/clutter/amethyst-cluster4`, `underworld/soul/clutter/amethyst-cluster5`, `underworld/soul/clutter/rock1`, `underworld/soul/clutter/rock2`, `underworld/soul/clutter/rock3`, and 5 more. Custom registered biome id: `underworld_carving_amethyst_c079f51d`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/amethyst-child` | Child-only | Amethyst Cavern Child; `minecraft:amethyst_block`, `minecraft:budding_amethyst`, `minecraft:calcite`, `minecraft:deepslate`, `minecraft:tuff` | Underworld Amethyst Cavern Child; `minecraft:obsidian`, `minecraft:crying_obsidian`, `minecraft:glowstone` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave amethyst
/iris what biome
/iris edit biome carving/amethyst
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
