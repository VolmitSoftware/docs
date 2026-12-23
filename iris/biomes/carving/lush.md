---
title: "Lush Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/lush"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/lush` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Both packs use `density: 2` for the tree placement in the root and child, with `scale.size: 0.75`. Underworld uses its corresponding Nether object assets.

## Upside-Down Garden

Walk on clay beneath moss and ribbons of glow berries. The child has longer, denser curtains. Underworld uses weeping vines over blackstone.

Use `/iris goto cave upside-down-garden` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `HANGING_GARDEN` within world Y `-98..0`. Its secondary passages use `carving/lush-child`. The structural block is `minecraft:moss_block` in Overworld and `minecraft:crimson_nylium` in Underworld.

## Named caves

In Overworld the child favors thicker patches of grass and azaleas under hanging cave vines. Underworld uses warped fungus and nether sprouts. For the noise passages, `lush` uses `thresholdBias` of `0.156`. `lush-child` uses `thresholdBias` of `0.156`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `lush` | `noise/shared/lush/overgrown-caverns` / `noise/shared/caverns/lush-open-y700` | `shapes/lush/fern-banks` |
| `lush-child` | `noise/biomes/carving/lush-child` | `shapes/lush/hanging-bowers` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/lush/fern-banks` | 7–9 × 5 | 38 × 16 | Continuous, thickness 5, spacing 22 |
| `shapes/lush/hanging-bowers` | 4 × 5–7 | 21 × 22 | Variable, thickness 3, spacing 13 |

On Bukkit, use `/iris goto cave shapes/lush/fern-banks` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `forests` | `carving/lush` | 169 | 822 |
| `swamp` | `carving/lush` | 191 | 1366 |
| `tropical` | `carving/lush` | 355 | 3770 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `8`.

## Overworld treatment

The lush cave floor uses clay and moss. Moss and rooted dirt support cave vines, glow berries and spore blossoms. The parent caps vine length at seven blocks and its child at twelve.

## Underworld treatment

The warped forest uses blackstone and basalt under a crimson ceiling of wart blocks, weeping vines and shroomlights. The registered biome ID is `underworld_carving_lush_15cd2878`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss-pillars` | Also a direct root; [open its page](/iris/biomes/carving/moss-pillars) | Moss Pillars; `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:mossy_cobblestone` | Underworld Moss Pillars; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:blackstone` |
| `carving/lush-child` | Child-only | Lush Cavern Child; `minecraft:moss_block`, `minecraft:clay`, `minecraft:deepslate`, `minecraft:grass_block`, `minecraft:coarse_dirt`, and 3 more | Underworld Lush Cavern Child; `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:warped_nylium`, `minecraft:smooth_basalt`, `minecraft:blackstone` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave lush
/iris what biome
/iris edit biome carving/lush
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
