---
title: "Dripstone Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/drip"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/drip` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

## Closing Jaws

Opposing teeth crowd the sides of a low passage that opens into a high chamber with shorter formations.

Use `/iris goto cave closing-jaws` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `JAWS` within world Y `-154..-30`. Its secondary passages use `carving/drip-child`. The structural block is `minecraft:dripstone_block` in Overworld and `minecraft:blackstone` in Underworld.

## Named caves

For the noise passages, `drip` uses `thresholdBias` of `0.1384`. `drip-child` uses `thresholdBias` of `0.146`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `drip` | `noise/shared/stone/ravine-chambers` / `noise/shared/ravines/drip-deep-y700` | `shapes/stone/dripstone-cathedral` |
| `drip-child` | `noise/shared/stone/warped-ravine-chambers` / `noise/shared/ravines/drip-high-warp-y700` | `shapes/stone/stalactite-thicket` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/dripstone-cathedral` | 5 × 6–8 | 42 × 32 | Variable, thickness 4, spacing 21 |
| `shapes/stone/stalactite-thicket` | 3 × 5–7 | 25 × 20 | Variable, thickness 4, spacing 10 |

On Bukkit, use `/iris goto cave shapes/stone/dripstone-cathedral` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `estranged` | `carving/drip` | 525 | 3686 |
| `swamp` | `carving/drip` | 191 | 1366 |
| `temperate` | `carving/drip` | 525 | 3686 |
| `tropical` | `carving/drip` | 537 | 3770 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Pointed dripstone stacks stop at four blocks in the parent and seven in the thicket.

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:tuff`, `minecraft:granite`, `minecraft:dripstone_block`. Decorator blocks: `minecraft:pointed_dripstone`. Object set: `clutter/stoneclutt4`, `clutter/stoneclutt5`, `clutter/stoneclutt6`, `clutter/stoneclutt1`, `clutter/stoneclutt2`, `clutter/stoneclutt3`, `clutter/rock1`, `clutter/rock2`, and 9 more.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:magma_block`. Decorator blocks: `minecraft:basalt`. Object set: `underworld/soul/clutter/stoneclutt4`, `underworld/soul/clutter/stoneclutt5`, `underworld/soul/clutter/stoneclutt6`, `underworld/soul/clutter/stoneclutt1`, `underworld/soul/clutter/stoneclutt2`, `underworld/soul/clutter/stoneclutt3`, `underworld/soul/clutter/rock1`, `underworld/soul/clutter/rock2`, and 9 more. Custom registered biome id: `underworld_carving_drip_2597caf8`.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/drip-child` | Child-only | Dripstone Cavern Child; `minecraft:tuff`, `minecraft:granite`, `minecraft:dripstone_block`, `minecraft:stone` | Underworld Dripstone Cavern Child; `minecraft:basalt`, `minecraft:magma_block` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave drip
/iris what biome
/iris edit biome carving/drip
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
