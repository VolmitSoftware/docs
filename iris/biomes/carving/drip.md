---
title: "Dripstone Cavern — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/drip"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/drip` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Dripstone Cavern in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-drip.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-drip.webp) | [![Dripstone Cavern in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-drip.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-drip.webp) |

## Closing Jaws

Opposing teeth crowd the sides of a low passage that opens into a high chamber with shorter formations.

Use `/iris goto cave closing-jaws` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `JAWS` within world Y `-154..-30`. Its secondary passages use `carving/drip-child`. The structural block is `minecraft:dripstone_block` in Overworld and `minecraft:blackstone` in Underworld.

## Named caves

For the noise passages, `drip` uses `thresholdBias` of `0.1384`. `drip-child` uses `thresholdBias` of `0.146`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `drip` | `noise/shared/stone/ravine-chambers` | `shapes/stone/dripstone-cathedral` |
| `drip-child` | `noise/shared/stone/warped-ravine-chambers` | `shapes/stone/stalactite-thicket` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/dripstone-cathedral` | 5 × 6–8 | 72 × 42 | Variable, thickness 5, spacing 17 |
| `shapes/stone/stalactite-thicket` | 3 × 5–7 | 38 × 26 | Variable, thickness 5, spacing 13 |

On Bukkit, use `/iris goto cave shapes/stone/dripstone-cathedral` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions), except that only Overworld lists this root in the Hot region. Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `hot` (Overworld) | `carving/drip` | 450 | 2750 |
| `temperate` | `carving/drip` | 450 | 2750 |
| `estranged` | `carving/drip` | 450 | 2750 |
| `tropical` | `carving/drip` | 400 | 2750 |
| `swamp` | `carving/drip` | 250 | 1400 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Pointed dripstone stacks stop at four blocks in the parent and seven in the thicket.

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:tuff`, `minecraft:granite`, `minecraft:dripstone_block`. Decorator blocks: `minecraft:pointed_dripstone`. Registered biome: `overworld:carving_drip`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:smooth_basalt`. Decorator blocks: `minecraft:basalt`. Registered biome: `underworld:underworld_carving_drip_2597caf8`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/drip` | Overworld | `#8B7567` | `#5B4539` | `#7E6750` | `#302214` | `#8C8956` | `#727645` |
| `carving/drip-child` | Overworld | `#847060` | `#554032` | `#736046` | `#2A1E0E` | `#828454` | `#697143` |
| `carving/drip` | Underworld | `#0F151A` | `#274C3F` | `#6C96A1` | `#294448` | `#5B6A6D` | `#7F9597` |
| `carving/drip-child` | Underworld | `#131A1F` | `#254B3F` | `#5D838E` | `#264148` | `#6E8689` | `#687B7D` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/drip`, `carving/drip-child` | Rocks | `procedural/rocks/cavern/dripstone-spikes`, `procedural/rocks/cavern/dripstone-rubble` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/drip-child` | Child-only | Dripstone Cavern Child; `minecraft:tuff`, `minecraft:granite`, `minecraft:dripstone_block`, `minecraft:stone` | Underworld Dripstone Cavern Child; `minecraft:basalt`, `minecraft:smooth_basalt` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/drip-child` | [![Dripstone Cavern Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-drip-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-drip-child.webp) | [![Dripstone Cavern Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-drip-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-drip-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave drip
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
