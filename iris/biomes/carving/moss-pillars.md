---
title: "Moss Pillars — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/moss-pillars"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/moss-pillars` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Both packs use `density: 2` for the tree placement in the root and child, with `scale.size: 0.75`. Underworld uses its corresponding Nether object assets.

## Fallen Colossus

A sloping broken column connects two banks. Pass underneath in Overworld or cross the basalt span above lava in Underworld.

Use `/iris goto cave fallen-colossus` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `FALLEN_COLUMN` within world Y `-154..-30`. Its secondary passages use `carving/moss-pillars-child`. The structural block is `minecraft:mossy_cobblestone` in Overworld and `minecraft:basalt` in Underworld.

## Named caves

In Overworld, look for short grass around the bases and hanging leaves and vines between the columns. The child has denser ground cover. For the noise passages, `moss-pillars` uses `thresholdBias` of `0.156`. `moss-pillars-child` uses `thresholdBias` of `0.156`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `moss-pillars` | `noise/shared/lush/overgrown-caverns` / `noise/shared/caverns/lush-open-y700` | `shapes/lush/moss-pillars` |
| `moss-pillars-child` | `noise/biomes/carving/moss-pillars-child` | `shapes/lush/moss-stools` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/lush/moss-pillars` | 5 × 5–7 | 43 × 29 | Continuous, thickness 5, spacing 17 |
| `shapes/lush/moss-stools` | 4–6 × 4 | 25 × 10 | Variable, thickness 6, spacing 12 |

On Bukkit, use `/iris goto cave shapes/lush/moss-pillars` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `estranged` | `carving/moss-pillars` | 347 | 3686 |
| `forests` | `carving/moss-pillars` | 242 | 822 |
| `mushroom` | `carving/moss-pillars` | 191 | 1366 |
| `swamp` | `carving/moss-pillars` | 376 | 1366 |
| `temperate` | `carving/moss-pillars` | 347 | 3686 |
| `tropical` | `carving/moss-pillars` | 355 | 3770 |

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
/iris goto cave moss-pillars
/iris what biome
/iris edit biome carving/moss-pillars
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
