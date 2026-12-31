---
title: "Sandstone Oasis Caverns — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/sandstone"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/sandstone` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

| Overworld | Underworld |
|---|---|
| [![Sandstone Oasis Caverns in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sandstone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sandstone.webp) | [![Sandstone Oasis Caverns in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sandstone.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sandstone.webp) |

## Named caves

For the noise passages, `sandstone` uses `thresholdBias` of `0.1306`. `sandstone-child` uses `thresholdBias` of `0.136`.

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `sandstone` | `noise/shared/sand/open-hollows` | `shapes/sand/sandstone-arches` |
| `sandstone-child` | `noise/biomes/carving/sandstone-child` | `shapes/sand/honeycomb` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/sand/sandstone-arches` | 5–7 × 6 | 51 × 22 | Continuous, spacing 21 |
| `shapes/sand/honeycomb` | 4 × 4 | 24 × 17 | Continuous, spacing 13 |

On Bukkit, use `/iris goto cave shapes/sand/sandstone-arches` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `hot` | `carving/sandstone` | 800 | 2750 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `4`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `2`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:cut_sandstone`, `minecraft:red_sandstone`, `minecraft:smooth_red_sandstone`, and 1 more. Decorator blocks: `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:dead_bush`. Registered biome: `overworld:carving_sandstone`.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack`, `minecraft:basalt`. Decorator blocks: `minecraft:nether_sprouts`. Registered biome: `underworld:underworld_carving_sandstone_afdadce1`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/sandstone` | Overworld | `#AB9D7F` | `#7A694C` | `#629F98` | `#133D39` | `#B0AB67` | `#919451` |
| `carving/mixed-sandstone` | Overworld | `#AD9377` | `#7B6046` | `#5F958A` | `#153932` | `#B1A666` | `#939050` |
| `carving/sandstone-child` | Overworld | `#A29879` | `#716547` | `#579693` | `#0B3836` | `#A4A765` | `#869050` |
| `carving/sandstone` | Underworld | `#111B1E` | `#27514C` | `#507D83` | `#27444A` | `#65767B` | `#74878D` |
| `carving/mixed-sandstone` | Underworld | `#10191C` | `#285048` | `#577B82` | `#2B4448` | `#627377` | `#7F9399` |
| `carving/sandstone-child` | Underworld | `#10171A` | `#25504E` | `#5E989D` | `#27474A` | `#5F6F74` | `#657379` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/sandstone`, `carving/sandstone-child` | Undergrowth | `procedural/undergrowth/cave/oasis-palm` |
|  | Rocks | `procedural/rocks/cavern/sand-pillars`, `procedural/rocks/cavern/sandstone-rubble`, `procedural/rocks/cavern/sandstone-slab` |
| `carving/mixed-sandstone` | Rocks | `procedural/rocks/cavern/sand-pillars`, `procedural/rocks/cavern/sandstone-rubble`, `procedural/rocks/cavern/sandstone-slab` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/sand-hollows` | Also a direct root; [open its page](/iris/biomes/carving/sand-hollows) | Sunken Oasis Hollows; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta` | Underworld Sunken Oasis Hollows; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack` |
| `carving/mixed-sandstone` | Child-only; [open its page](/iris/biomes/carving/mixed-sandstone) | Sandstone Cavern; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta` | Underworld Sandstone Cavern; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack` |
| `carving/sandstone-child` | Child-only | Sandstone Oasis Caverns Child; `minecraft:sand`, `minecraft:red_sand`, `minecraft:smooth_sandstone`, `minecraft:sandstone`, `minecraft:terracotta`, `minecraft:cut_sandstone` | Underworld Sandstone Oasis Caverns Child; `minecraft:soul_sand`, `minecraft:smooth_basalt`, `minecraft:netherrack` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/sandstone-child` | [![Sandstone Oasis Caverns Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-sandstone-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-sandstone-child.webp) | [![Sandstone Oasis Caverns Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-sandstone-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-sandstone-child.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave sandstone
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
