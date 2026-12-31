---
title: "Prismatic Caves"
description: "Paired atlas entry for the 16 direct prismatic cave roots"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

The Prismatic region selects 16 color-specific cave roots, each with its own weight, in both Overworld and Underworld. Each color has its own tunnel and chamber layout. Each child also has a separate design, giving the region 32 layouts.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

The `shapes/prismatic/cobalt-trenches` shape has 34 × 23 block chambers. Its columns are roughly 17–25 blocks apart and 5–8 blocks thick at the waist. Changes with height let the pillars lean or split.

The `shapes/prismatic/silver-geodes` shape has 27 × 22 block chambers. Its columns are roughly 14–22 blocks apart and 4–6 blocks thick at the waist. The columns run continuously from floor to ceiling.

## Prismatic galleries

Use `/iris goto cave prismatic-light-blue` to visit the light blue gallery. Add `type=feature` to select a particular gallery. Substitute the ID from this table for a different color. Each layout uses the corresponding child biome for its secondary areas.

| Feature ID | Layout | Shape |
|---|---|---|
| `drowned-windows` (Underworld) | `WINDOWS` | Look through high windows from the dry gallery. The windows separate lava pools, and part of the dry path lies lower. |
| `prismatic-black` | `SPIRES` | Broken spires rise from the floor. The child adds descending teeth that interlock with them. |
| `prismatic-brown` | `SEDIMENT` | Long sediment beds fold over one another. The child divides the lower passages with narrow ribs. |
| `prismatic-cyan` | `FLUTES` | Vertical tubes open into ring passages at successive heights. |
| `prismatic-gray` | `SLABS` | Stepped slabs flank a diagonal cut through several flights. |
| `prismatic-green` | `ARCHES` | A row of stone arches crosses the floor. The child opens small passages through the feet of the arches. |
| `prismatic-light-blue` | `CROSSINGS` | Thin crossings run at different heights above the lower floor. Look up between them to see the staggered spans. |
| `prismatic-light-gray` | `FOLDS` | Wavy folds line the gallery. Small rounded pockets break up the folds in the child. |
| `prismatic-lime` | `CHUTES` | Sloping channels descend into a central bowl. Thin fins separate the winding lanes at the bottom. |
| `prismatic-magenta` | `VAULTS` | Tall rounded vaults open into small raised side pockets. |
| `prismatic-orange` | `WAVE` | A curved slab rises from the floor and curls back overhead. You can walk under it and on top of it. |
| `prismatic-pink` | `PETALS` | Overlapping domes meet at low waists. Side alcoves fan out in the child. |
| `prismatic-purple` | `ORGAN` | Upright pipes rise on one side of the gallery and uneven pendants hang opposite them. |
| `prismatic-red` | `BROKEN_STAIR` | Ledges stick out from both walls above a deep floor, with gaps along the walls. |
| `prismatic-white` | `WELLS` | Pale shafts narrow upward above a chain of low connected rooms. |
| `prismatic-yellow` | `HONEYCOMB` | Vaulted courts open through low doorways. A honeycomb of small chambers perforates one wall. |

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `prismatic-black` | `noise/biomes/carving/prismatic-black` | `shapes/prismatic/broken-spires` |
| `prismatic-black-child` | `noise/biomes/carving/prismatic-black-child` | `shapes/prismatic/obsidian-teeth` |
| `prismatic-blue` | `noise/biomes/carving/prismatic-blue` | `shapes/prismatic/cobalt-trenches` |
| `prismatic-blue-child` | `noise/biomes/carving/prismatic-blue-child` | `shapes/prismatic/lapis-sills` |
| `prismatic-brown` | `noise/biomes/carving/prismatic-brown` | `shapes/prismatic/amber-beds` |
| `prismatic-brown-child` | `noise/biomes/carving/prismatic-brown-child` | `shapes/prismatic/umber-maze` |
| `prismatic-cyan` | `noise/biomes/carving/prismatic-cyan` | `shapes/prismatic/prism-flutes` |
| `prismatic-cyan-child` | `noise/biomes/carving/prismatic-cyan-child` | `shapes/prismatic/turquoise-rings` |
| `prismatic-gray` | `noise/biomes/carving/prismatic-gray` | `shapes/prismatic/graphite-stacks` |
| `prismatic-gray-child` | `noise/biomes/carving/prismatic-gray-child` | `shapes/prismatic/charcoal-faults` |
| `prismatic-green` | `noise/biomes/carving/prismatic-green` | `shapes/prismatic/jade-arches` |
| `prismatic-green-child` | `noise/biomes/carving/prismatic-green-child` | `shapes/prismatic/jade-roots` |
| `prismatic-light-blue` | `noise/biomes/carving/prismatic-light-blue` | `shapes/prismatic/sky-bridges` |
| `prismatic-light-blue-child` | `noise/biomes/carving/prismatic-light-blue-child` | `shapes/prismatic/sky-shafts` |
| `prismatic-light-gray` | `noise/biomes/carving/prismatic-light-gray` | `shapes/prismatic/silver-folds` |
| `prismatic-light-gray-child` | `noise/biomes/carving/prismatic-light-gray-child` | `shapes/prismatic/silver-geodes` |
| `prismatic-lime` | `noise/biomes/carving/prismatic-lime` | `shapes/prismatic/peridot-chutes` |
| `prismatic-lime-child` | `noise/biomes/carving/prismatic-lime-child` | `shapes/prismatic/peridot-fins` |
| `prismatic-magenta` | `noise/biomes/carving/prismatic-magenta` | `shapes/prismatic/orchid-vaults` |
| `prismatic-magenta-child` | `noise/biomes/carving/prismatic-magenta-child` | `shapes/prismatic/orchid-buds` |
| `prismatic-orange` | `noise/biomes/carving/prismatic-orange` | `shapes/prismatic/sunstone-veins` |
| `prismatic-orange-child` | `noise/biomes/carving/prismatic-orange-child` | `shapes/prismatic/sunstone-vents` |
| `prismatic-pink` | `noise/biomes/carving/prismatic-pink` | `shapes/prismatic/rose-domes` |
| `prismatic-pink-child` | `noise/biomes/carving/prismatic-pink-child` | `shapes/prismatic/rose-petals` |
| `prismatic-purple` | `noise/biomes/carving/prismatic-purple` | `shapes/prismatic/violet-organ` |
| `prismatic-purple-child` | `noise/biomes/carving/prismatic-purple-child` | `shapes/prismatic/violet-chimes` |
| `prismatic-red` | `noise/biomes/carving/prismatic-red` | `shapes/prismatic/garnet-gorges` |
| `prismatic-red-child` | `noise/biomes/carving/prismatic-red-child` | `shapes/prismatic/garnet-niches` |
| `prismatic-white` | `noise/biomes/carving/prismatic-white` | `shapes/prismatic/light-wells` |
| `prismatic-white-child` | `noise/biomes/carving/prismatic-white-child` | `shapes/prismatic/pearl-strings` |
| `prismatic-yellow` | `noise/biomes/carving/prismatic-yellow` | `shapes/prismatic/golden-courts` |
| `prismatic-yellow-child` | `noise/biomes/carving/prismatic-yellow-child` | `shapes/prismatic/golden-combs` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/prismatic/broken-spires` | 4 × 8–10 | 55 × 39 | Variable, thickness 4, spacing 20 |
| `shapes/prismatic/obsidian-teeth` | 3 × 4–6 | 32 × 18 | Variable, thickness 3, spacing 12 |
| `shapes/prismatic/cobalt-trenches` | 5 × 12–16 | 34 × 23 | Variable, spacing 17–25 |
| `shapes/prismatic/lapis-sills` | 7–9 × 3 | 38 × 10 | — |
| `shapes/prismatic/amber-beds` | 8–12 × 5 | 58 × 17 | Continuous, thickness 8, spacing 29 |
| `shapes/prismatic/umber-maze` | 4 × 4 | — | — |
| `shapes/prismatic/prism-flutes` | 4 × 8–12 | 38 × 27 | Continuous, thickness 4, spacing 14 |
| `shapes/prismatic/turquoise-rings` | 5–7 × 5 | 30 × 16 | Continuous, thickness 5, spacing 13 |
| `shapes/prismatic/graphite-stacks` | 5–7 × 6 | 46 × 23 | Continuous, thickness 5, spacing 14 |
| `shapes/prismatic/charcoal-faults` | 3 × 11–15 | — | — |
| `shapes/prismatic/jade-arches` | 7–9 × 7 | 56 × 30 | Continuous, thickness 6, spacing 25 |
| `shapes/prismatic/jade-roots` | 4 × 4–6 | 28 × 17 | — |
| `shapes/prismatic/sky-bridges` | 8–10 × 4 | 50 × 22 | Variable, thickness 4, spacing 20 |
| `shapes/prismatic/sky-shafts` | 3 × 8–10 | 24 × 35 | — |
| `shapes/prismatic/silver-folds` | 5–7 × 4 | — | — |
| `shapes/prismatic/silver-geodes` | 4 × 3 | 27 × 22 | Continuous, spacing 14–22 |
| `shapes/prismatic/peridot-chutes` | 5 × 9–13 | 32 × 34 | — |
| `shapes/prismatic/peridot-fins` | 4 × 4–6 | 36 × 20 | Continuous, thickness 3, spacing 12 |
| `shapes/prismatic/orchid-vaults` | 5–7 × 6 | 52 × 34 | Variable, thickness 5, spacing 21 |
| `shapes/prismatic/orchid-buds` | 3 × 4 | 26 × 18 | Variable, thickness 3, spacing 12 |
| `shapes/prismatic/sunstone-veins` | 5 × 5–7 | 39 × 17 | — |
| `shapes/prismatic/sunstone-vents` | 3 × 6–8 | 26 × 31 | Variable, thickness 3, spacing 13 |
| `shapes/prismatic/rose-domes` | 5–7 × 4 | 48 × 30 | — |
| `shapes/prismatic/rose-petals` | 6–8 × 3 | 33 × 13 | Continuous, thickness 4, spacing 14 |
| `shapes/prismatic/violet-organ` | 4 × 10–14 | 44 × 43 | Continuous, thickness 4, spacing 16 |
| `shapes/prismatic/violet-chimes` | 3 × 6–8 | 28 × 25 | Variable, thickness 3, spacing 12 |
| `shapes/prismatic/garnet-gorges` | 6 × 13–19 | — | — |
| `shapes/prismatic/garnet-niches` | 4 × 4 | 30 × 17 | Continuous, thickness 4, spacing 16 |
| `shapes/prismatic/light-wells` | 5 × 7–9 | 39 × 45 | Continuous, thickness 4, spacing 19 |
| `shapes/prismatic/pearl-strings` | 4 × 4 | 27 × 21 | — |
| `shapes/prismatic/golden-courts` | 6–8 × 6 | 64 × 22 | Continuous, thickness 5, spacing 23 |
| `shapes/prismatic/golden-combs` | 4 × 4–6 | 32 × 18 | Continuous, thickness 4, spacing 12 |

On Bukkit, use `/iris goto cave shapes/prismatic/broken-spires` to visit this shape. Add `teleport=false` to print coordinates.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `prismatics` | `carving/prismatic-white` | 300 | 3400 |
| `prismatics` | `carving/prismatic-orange` | 200 | 3400 |
| `prismatics` | `carving/prismatic-magenta` | 200 | 3400 |
| `prismatics` | `carving/prismatic-light-blue` | 200 | 3400 |
| `prismatics` | `carving/prismatic-yellow` | 200 | 3400 |
| `prismatics` | `carving/prismatic-lime` | 200 | 3400 |
| `prismatics` | `carving/prismatic-pink` | 200 | 3400 |
| `prismatics` | `carving/prismatic-gray` | 200 | 3400 |
| `prismatics` | `carving/prismatic-light-gray` | 200 | 3400 |
| `prismatics` | `carving/prismatic-cyan` | 200 | 3400 |
| `prismatics` | `carving/prismatic-purple` | 200 | 3400 |
| `prismatics` | `carving/prismatic-blue` | 200 | 3400 |
| `prismatics` | `carving/prismatic-brown` | 200 | 3400 |
| `prismatics` | `carving/prismatic-green` | 200 | 3400 |
| `prismatics` | `carving/prismatic-red` | 200 | 3400 |
| `prismatics` | `carving/prismatic-black` | 300 | 3400 |

## Shared carving design

**Overworld.** Enabled local cave profile with declared vertical range `6..760`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `18`.

**Underworld.** Enabled local cave profile with declared vertical range `6..760`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `18`.

No member declares a surface generator band. The selected root paints the cave volume with its own wall, ceiling and floor palettes, decorators and child patch.

## The 16 direct roots

| Direct key | Overworld primary palette | Underworld primary palette | Child-only key |
|------------|---------------------------|----------------------------|----------------|
| `carving/prismatic-black` | `minecraft:blackstone`, `minecraft:deepslate`, `minecraft:obsidian`, `minecraft:smooth_basalt`, `minecraft:black_terracotta` | `minecraft:blackstone`, `minecraft:obsidian`, `minecraft:basalt`, `minecraft:black_terracotta` | `carving/prismatic-black-child` |
| `carving/prismatic-blue` | `minecraft:blue_terracotta`, `minecraft:sculk`, `minecraft:blue_ice` | `minecraft:blue_terracotta`, `minecraft:sculk`, `minecraft:blue_ice` | `carving/prismatic-blue-child` |
| `carving/prismatic-brown` | `minecraft:packed_mud`, `minecraft:rooted_dirt`, `minecraft:mud`, `minecraft:dripstone_block`, `minecraft:clay`, `minecraft:brown_terracotta`, `minecraft:granite` | `minecraft:soul_soil`, `minecraft:packed_mud`, `minecraft:dripstone_block`, `minecraft:brown_terracotta` | `carving/prismatic-brown-child` |
| `carving/prismatic-cyan` | `minecraft:prismarine`, `minecraft:warped_wart_block`, `minecraft:cyan_terracotta` | `minecraft:warped_nylium`, `minecraft:warped_wart_block`, `minecraft:prismarine` | `carving/prismatic-cyan-child` |
| `carving/prismatic-gray` | `minecraft:smooth_basalt`, `minecraft:tuff`, `minecraft:deepslate`, `minecraft:cobbled_deepslate`, `minecraft:basalt` | `minecraft:basalt`, `minecraft:smooth_basalt`, `minecraft:tuff`, `minecraft:deepslate` | `carving/prismatic-gray-child` |
| `carving/prismatic-green` | `minecraft:moss_block`, `minecraft:green_terracotta`, `minecraft:rooted_dirt`, `minecraft:tuff` | `minecraft:moss_block`, `minecraft:green_terracotta`, `minecraft:soul_soil` | `carving/prismatic-green-child` |
| `carving/prismatic-light-blue` | `minecraft:packed_ice`, `minecraft:snow_block`, `minecraft:blue_ice` | `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:clay`, `minecraft:light_blue_terracotta` | `carving/prismatic-light-blue-child` |
| `carving/prismatic-light-gray` | `minecraft:diorite`, `minecraft:andesite`, `minecraft:clay`, `minecraft:stone` | `minecraft:diorite`, `minecraft:andesite`, `minecraft:clay`, `minecraft:tuff` | `carving/prismatic-light-gray-child` |
| `carving/prismatic-lime` | `minecraft:moss_block`, `minecraft:lime_terracotta`, `minecraft:rooted_dirt` | `minecraft:moss_block`, `minecraft:lime_terracotta`, `minecraft:soul_soil` | `carving/prismatic-lime-child` |
| `carving/prismatic-magenta` | `minecraft:magenta_terracotta`, `minecraft:purple_terracotta`, `minecraft:pink_terracotta`, `minecraft:amethyst_block` | `minecraft:magenta_terracotta`, `minecraft:purple_terracotta`, `minecraft:nether_wart_block`, `minecraft:amethyst_block` | `carving/prismatic-magenta-child` |
| `carving/prismatic-orange` | `minecraft:orange_terracotta`, `minecraft:red_sandstone`, `minecraft:terracotta` | `minecraft:orange_terracotta`, `minecraft:red_sandstone`, `minecraft:terracotta` | `carving/prismatic-orange-child` |
| `carving/prismatic-pink` | `minecraft:pink_terracotta`, `minecraft:white_terracotta`, `minecraft:granite`, `minecraft:calcite` | `minecraft:pink_terracotta`, `minecraft:white_terracotta`, `minecraft:crimson_nylium`, `minecraft:calcite` | `carving/prismatic-pink-child` |
| `carving/prismatic-purple` | `minecraft:purple_terracotta`, `minecraft:amethyst_block`, `minecraft:smooth_basalt`, `minecraft:calcite` | `minecraft:purple_terracotta`, `minecraft:amethyst_block`, `minecraft:obsidian` | `carving/prismatic-purple-child` |
| `carving/prismatic-red` | `minecraft:red_terracotta`, `minecraft:netherrack`, `minecraft:cinnabar` | `minecraft:red_terracotta`, `minecraft:crimson_nylium`, `minecraft:cinnabar`, `minecraft:nether_wart_block`, `minecraft:netherrack` | `carving/prismatic-red-child` |
| `carving/prismatic-white` | `minecraft:calcite`, `minecraft:diorite`, `minecraft:snow_block`, `minecraft:white_terracotta` | `minecraft:calcite`, `minecraft:diorite`, `minecraft:smooth_basalt`, `minecraft:white_terracotta` | `carving/prismatic-white-child` |
| `carving/prismatic-yellow` | `minecraft:yellow_terracotta`, `minecraft:sulfur`, `minecraft:sandstone` | `minecraft:yellow_terracotta`, `minecraft:sulfur`, `minecraft:potent_sulfur` | `carving/prismatic-yellow-child` |

| Biome | Overworld | Underworld |
|---|---|---|
| `carving/prismatic-black` | [![Prismatic Black Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-black.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-black.webp) | [![Prismatic Black Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-black.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-black.webp) |
| `carving/prismatic-black-child` | [![Prismatic Black Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-black-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-black-child.webp) | [![Prismatic Black Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-black-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-black-child.webp) |
| `carving/prismatic-blue` | [![Prismatic Blue Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-blue.webp) | [![Prismatic Blue Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-blue.webp) |
| `carving/prismatic-blue-child` | [![Prismatic Blue Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-blue-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-blue-child.webp) | [![Prismatic Blue Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-blue-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-blue-child.webp) |
| `carving/prismatic-brown` | [![Prismatic Brown Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-brown.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-brown.webp) | [![Prismatic Brown Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-brown.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-brown.webp) |
| `carving/prismatic-brown-child` | [![Prismatic Brown Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-brown-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-brown-child.webp) | [![Prismatic Brown Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-brown-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-brown-child.webp) |
| `carving/prismatic-cyan` | [![Prismatic Cyan Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-cyan.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-cyan.webp) | [![Prismatic Cyan Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-cyan.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-cyan.webp) |
| `carving/prismatic-cyan-child` | [![Prismatic Cyan Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-cyan-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-cyan-child.webp) | [![Prismatic Cyan Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-cyan-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-cyan-child.webp) |
| `carving/prismatic-gray` | [![Prismatic Gray Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-gray.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-gray.webp) | [![Prismatic Gray Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-gray.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-gray.webp) |
| `carving/prismatic-gray-child` | [![Prismatic Gray Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-gray-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-gray-child.webp) | [![Prismatic Gray Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-gray-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-gray-child.webp) |
| `carving/prismatic-green` | [![Prismatic Green Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-green.webp) | [![Prismatic Green Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-green.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-green.webp) |
| `carving/prismatic-green-child` | [![Prismatic Green Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-green-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-green-child.webp) | [![Prismatic Green Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-green-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-green-child.webp) |
| `carving/prismatic-light-blue` | [![Prismatic Light Blue Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-light-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-light-blue.webp) | [![Prismatic Light Blue Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-light-blue.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-light-blue.webp) |
| `carving/prismatic-light-blue-child` | [![Prismatic Light Blue Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-light-blue-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-light-blue-child.webp) | [![Prismatic Light Blue Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-light-blue-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-light-blue-child.webp) |
| `carving/prismatic-light-gray` | [![Prismatic Light Gray Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-light-gray.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-light-gray.webp) | [![Prismatic Light Gray Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-light-gray.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-light-gray.webp) |
| `carving/prismatic-light-gray-child` | [![Prismatic Light Gray Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-light-gray-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-light-gray-child.webp) | [![Prismatic Light Gray Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-light-gray-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-light-gray-child.webp) |
| `carving/prismatic-lime` | [![Prismatic Lime Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-lime.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-lime.webp) | [![Prismatic Lime Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-lime.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-lime.webp) |
| `carving/prismatic-lime-child` | [![Prismatic Lime Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-lime-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-lime-child.webp) | [![Prismatic Lime Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-lime-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-lime-child.webp) |
| `carving/prismatic-magenta` | [![Prismatic Magenta Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-magenta.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-magenta.webp) | [![Prismatic Magenta Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-magenta.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-magenta.webp) |
| `carving/prismatic-magenta-child` | [![Prismatic Magenta Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-magenta-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-magenta-child.webp) | [![Prismatic Magenta Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-magenta-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-magenta-child.webp) |
| `carving/prismatic-orange` | [![Prismatic Orange Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-orange.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-orange.webp) | [![Prismatic Orange Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-orange.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-orange.webp) |
| `carving/prismatic-orange-child` | [![Prismatic Orange Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-orange-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-orange-child.webp) | [![Prismatic Orange Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-orange-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-orange-child.webp) |
| `carving/prismatic-pink` | [![Prismatic Pink Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-pink.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-pink.webp) | [![Prismatic Pink Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-pink.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-pink.webp) |
| `carving/prismatic-pink-child` | [![Prismatic Pink Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-pink-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-pink-child.webp) | [![Prismatic Pink Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-pink-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-pink-child.webp) |
| `carving/prismatic-purple` | [![Prismatic Purple Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-purple.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-purple.webp) | [![Prismatic Purple Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-purple.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-purple.webp) |
| `carving/prismatic-purple-child` | [![Prismatic Purple Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-purple-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-purple-child.webp) | [![Prismatic Purple Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-purple-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-purple-child.webp) |
| `carving/prismatic-red` | [![Prismatic Red Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-red.webp) | [![Prismatic Red Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-red.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-red.webp) |
| `carving/prismatic-red-child` | [![Prismatic Red Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-red-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-red-child.webp) | [![Prismatic Red Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-red-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-red-child.webp) |
| `carving/prismatic-white` | [![Prismatic White Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-white.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-white.webp) | [![Prismatic White Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-white.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-white.webp) |
| `carving/prismatic-white-child` | [![Prismatic White Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-white-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-white-child.webp) | [![Prismatic White Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-white-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-white-child.webp) |
| `carving/prismatic-yellow` | [![Prismatic Yellow Caves in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-yellow.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-yellow.webp) | [![Prismatic Yellow Caves in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-yellow.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-yellow.webp) |
| `carving/prismatic-yellow-child` | [![Prismatic Yellow Caves Child in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/carving-prismatic-yellow-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/carving-prismatic-yellow-child.webp) | [![Prismatic Yellow Caves Child in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/carving-prismatic-yellow-child.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/carving-prismatic-yellow-child.webp) |

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `carving/prismatic-black` | Overworld | `#47474F` | `#23232B` | `#2D2D36` | `#0C0C11` | `#46474D` | `#3A3A41` |
| `carving/prismatic-black-child` | Overworld | `#424149` | `#1F1E25` | `#26252E` | `#08080C` | `#424247` | `#35343B` |
| `carving/prismatic-blue` | Overworld | `#5E76AD` | `#374D84` | `#3B58A6` | `#0F1E48` | `#5582BE` | `#446AB1` |
| `carving/prismatic-blue-child` | Overworld | `#5F6EA6` | `#39457D` | `#3D4D9C` | `#111742` | `#577AB7` | `#4862A8` |
| `carving/prismatic-brown` | Overworld | `#8F7460` | `#674C38` | `#7A533A` | `#301C0E` | `#9D7852` | `#8C613E` |
| `carving/prismatic-brown-child` | Overworld | `#886F59` | `#5F4831` | `#704C2F` | `#2A1808` | `#94744D` | `#835D37` |
| `carving/prismatic-cyan` | Overworld | `#609F9F` | `#317576` | `#259596` | `#023A3B` | `#53B1A7` | `#2F9B98` |
| `carving/prismatic-cyan-child` | Overworld | `#5A989D` | `#2A6F74` | `#148B92` | `#033438` | `#4EAAA5` | `#2B9496` |
| `carving/prismatic-gray` | Overworld | `#6A7073` | `#43494C` | `#51595F` | `#1B2023` | `#717D7D` | `#5F6C6C` |
| `carving/prismatic-gray-child` | Overworld | `#656A6E` | `#3E4347` | `#495157` | `#171B1E` | `#6C7778` | `#596667` |
| `carving/prismatic-green` | Overworld | `#6D8967` | `#45613F` | `#467A48` | `#132F15` | `#629257` | `#457E46` |
| `carving/prismatic-green-child` | Overworld | `#638465` | `#3B5C3D` | `#357246` | `#072B13` | `#578C58` | `#397947` |
| `carving/prismatic-light-blue` | Overworld | `#6DA8BF` | `#3F7E95` | `#53AED1` | `#114658` | `#71BFCF` | `#56ACC4` |
| `carving/prismatic-light-blue-child` | Overworld | `#6AA1BC` | `#3D7692` | `#50A3CB` | `#0F4055` | `#6FB7CB` | `#56A4C0` |
| `carving/prismatic-light-gray` | Overworld | `#94999C` | `#6B6F72` | `#858E92` | `#323739` | `#9DA7A6` | `#899595` |
| `carving/prismatic-light-gray-child` | Overworld | `#8F9396` | `#656A6D` | `#7D8589` | `#2D3234` | `#97A1A1` | `#838F8F` |
| `carving/prismatic-lime` | Overworld | `#99AD7A` | `#6F834F` | `#8FB355` | `#354813` | `#9CC466` | `#7DB04E` |
| `carving/prismatic-lime-child` | Overworld | `#8DA978` | `#637E4D` | `#7BAC54` | `#2A4414` | `#8EBF69` | `#6EAB54` |
| `carving/prismatic-magenta` | Overworld | `#AD78A5` | `#824E7B` | `#AC5AA2` | `#481C43` | `#C67AB4` | `#B261A9` |
| `carving/prismatic-magenta-child` | Overworld | `#AA7199` | `#7F4770` | `#A75091` | `#441639` | `#C274A7` | `#AE5B9C` |
| `carving/prismatic-orange` | Overworld | `#BA8E6D` | `#8F6442` | `#CA7D44` | `#562D0C` | `#D3914F` | `#C8793A` |
| `carving/prismatic-orange-child` | Overworld | `#B18965` | `#87603A` | `#BD7633` | `#4E2901` | `#C88E48` | `#BD7731` |
| `carving/prismatic-pink` | Overworld | `#C993A5` | `#9E687B` | `#DB8DA7` | `#5D3442` | `#E99FB0` | `#D7859F` |
| `carving/prismatic-pink-child` | Overworld | `#C48C9A` | `#996270` | `#D38497` | `#582E39` | `#E29AA4` | `#D18093` |
| `carving/prismatic-purple` | Overworld | `#8A6FA8` | `#62467F` | `#774EA7` | `#2E1747` | `#9C75BF` | `#835BB1` |
| `carving/prismatic-purple-child` | Overworld | `#88689F` | `#603F76` | `#754398` | `#2C113F` | `#9A6EB3` | `#8254A4` |
| `carving/prismatic-red` | Overworld | `#AB6D6B` | `#814442` | `#AA4844` | `#481312` | `#B96558` | `#AD4B47` |
| `carving/prismatic-red-child` | Overworld | `#A56860` | `#7A3F38` | `#A04132` | `#420E08` | `#B0614E` | `#A5483B` |
| `carving/prismatic-white` | Overworld | `#B8BFC3` | `#8C9497` | `#BACFD5` | `#495457` | `#C6D4D5` | `#B0C2C4` |
| `carving/prismatic-white-child` | Overworld | `#B2B8BD` | `#868D92` | `#B1C5CD` | `#444E52` | `#C0CDCF` | `#AABBBE` |
| `carving/prismatic-yellow` | Overworld | `#B8AB78` | `#8E804C` | `#D1B655` | `#564810` | `#D0BF5E` | `#C8AC45` |
| `carving/prismatic-yellow-child` | Overworld | `#AEA673` | `#847C47` | `#C0AF4D` | `#4D440A` | `#C2BC5E` | `#BBA945` |
| `carving/prismatic-black` | Underworld | `#10161A` | `#111117` | `#5A9196` | `#27464B` | `#6E8588` | `#7D9298` |
| `carving/prismatic-black-child` | Underworld | `#131B20` | `#0D0C12` | `#507983` | `#264147` | `#728588` | `#778D90` |
| `carving/prismatic-blue` | Underworld | `#131B20` | `#1A2950` | `#538089` | `#28444B` | `#5D6E73` | `#71868B` |
| `carving/prismatic-blue-child` | Underworld | `#10171C` | `#1A224B` | `#629596` | `#28424B` | `#6B8082` | `#7C9295` |
| `carving/prismatic-brown` | Underworld | `#10191C` | `#3D2919` | `#67959F` | `#294346` | `#617176` | `#748B8E` |
| `carving/prismatic-brown-child` | Underworld | `#121B1F` | `#372413` | `#699B9E` | `#22383C` | `#6D8084` | `#6E8385` |
| `carving/prismatic-cyan` | Underworld | `#10171B` | `#104040` | `#567E80` | `#273C41` | `#5B696D` | `#798D94` |
| `carving/prismatic-cyan-child` | Underworld | `#11191C` | `#083A3E` | `#578182` | `#294347` | `#5B6B70` | `#6E8487` |
| `carving/prismatic-gray` | Underworld | `#131B20` | `#30363B` | `#508486` | `#253B3D` | `#667C7E` | `#76888E` |
| `carving/prismatic-gray-child` | Underworld | `#0F161A` | `#2B3136` | `#57878C` | `#21383C` | `#6B7B80` | `#6D8187` |
| `carving/prismatic-green` | Underworld | `#141B1F` | `#1F3720` | `#4D7A81` | `#273D43` | `#5C6E72` | `#708386` |
| `carving/prismatic-green-child` | Underworld | `#10151A` | `#17321E` | `#598389` | `#213A3F` | `#5D7073` | `#708086` |
| `carving/prismatic-light-blue` | Underworld | `#121C20` | `#1B4557` | `#577A83` | `#263F48` | `#5D6B6F` | `#6A7B7E` |
| `carving/prismatic-light-blue-child` | Underworld | `#0F171B` | `#193F53` | `#5E888D` | `#274249` | `#6B7A80` | `#74878B` |
| `carving/prismatic-light-gray` | Underworld | `#10161A` | `#4A5156` | `#537982` | `#21393E` | `#728389` | `#657A7C` |
| `carving/prismatic-light-gray-child` | Underworld | `#11191E` | `#454B50` | `#6995A0` | `#21363D` | `#6E8387` | `#73848A` |
| `carving/prismatic-lime` | Underworld | `#10181C` | `#3D4B26` | `#65969F` | `#20363D` | `#5A6A6E` | `#7B9496` |
| `carving/prismatic-lime-child` | Underworld | `#10181C` | `#344624` | `#608D99` | `#2C4349` | `#728789` | `#7C9597` |
| `carving/prismatic-magenta` | Underworld | `#10171A` | `#4A2145` | `#568187` | `#243E40` | `#6B7F82` | `#67787D` |
| `carving/prismatic-magenta-child` | Underworld | `#131A1E` | `#461B3C` | `#55868A` | `#244042` | `#5A696F` | `#6F8588` |
| `carving/prismatic-orange` | Underworld | `#10181D` | `#5A3117` | `#669598` | `#25383D` | `#6E8386` | `#71838A` |
| `carving/prismatic-orange-child` | Underworld | `#10181C` | `#522E0D` | `#608E96` | `#283F46` | `#6F8489` | `#6F8788` |
| `carving/prismatic-pink` | Underworld | `#111A20` | `#613645` | `#5F9093` | `#2A3F47` | `#5E7072` | `#798F96` |
| `carving/prismatic-pink-child` | Underworld | `#141B20` | `#5C303C` | `#56848B` | `#2B4249` | `#6B7D83` | `#6F8288` |
| `carving/prismatic-purple` | Underworld | `#111B1F` | `#36234C` | `#609094` | `#264047` | `#65797D` | `#697A7E` |
| `carving/prismatic-purple-child` | Underworld | `#10171B` | `#341D44` | `#5F8890` | `#253C43` | `#5F7076` | `#667679` |
| `carving/prismatic-red` | Underworld | `#0F161A` | `#4A191A` | `#59858F` | `#29444A` | `#67787D` | `#6C8082` |
| `carving/prismatic-red-child` | Underworld | `#10171B` | `#441410` | `#507D81` | `#243A40` | `#6B7C83` | `#768B8E` |
| `carving/prismatic-white` | Underworld | `#11191C` | `#626A6F` | `#5D8C8E` | `#254247` | `#5A6B6F` | `#667A7D` |
| `carving/prismatic-white-child` | Underworld | `#0F171B` | `#5D6469` | `#6B9EA1` | `#23393C` | `#6F8086` | `#7D9096` |
| `carving/prismatic-yellow` | Underworld | `#111A1E` | `#564921` | `#639195` | `#284448` | `#5F7275` | `#7E9296` |
| `carving/prismatic-yellow-child` | Underworld | `#141B20` | `#4E451C` | `#648F9B` | `#223B42` | `#5A696E` | `#7C9597` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `carving/prismatic-black`, `carving/prismatic-black-child` | Rocks | `procedural/rocks/prismatic/black-spikes`, `procedural/rocks/prismatic/black-rubble` |
|  | Crystals | `procedural/crystals/prismatic/black-shards`, `procedural/crystals/prismatic/black-prisms` |
| `carving/prismatic-blue`, `carving/prismatic-blue-child` | Rocks | `procedural/rocks/prismatic/blue-rubble` |
|  | Crystals | `procedural/crystals/prismatic/blue-prisms`, `procedural/crystals/prismatic/blue-shards` |
| `carving/prismatic-brown`, `carving/prismatic-brown-child` | Undergrowth | `procedural/undergrowth/cave/fungus-stump` |
|  | Rocks | `procedural/rocks/prismatic/brown-rubble` |
|  | Crystals | `procedural/crystals/prismatic/brown-shards`, `procedural/crystals/prismatic/brown-prisms` |
| `carving/prismatic-cyan`, `carving/prismatic-cyan-child` | Crystals | `procedural/crystals/prismatic/cyan-shards`, `procedural/crystals/prismatic/cyan-prisms` |
| `carving/prismatic-gray`, `carving/prismatic-gray-child` | Rocks | `procedural/rocks/prismatic/gray-spikes`, `procedural/rocks/prismatic/gray-rubble` |
|  | Crystals | `procedural/crystals/prismatic/gray-prisms` |
| `carving/prismatic-green`, `carving/prismatic-green-child` | Undergrowth | `procedural/undergrowth/cave/green-fiddleheads`, `procedural/undergrowth/cave/moss-pillows` |
|  | Rocks | `procedural/rocks/prismatic/green-rubble` |
|  | Crystals | `procedural/crystals/prismatic/green-shards`, `procedural/crystals/prismatic/green-prisms` |
| `carving/prismatic-light-blue`, `carving/prismatic-light-blue-child` | Rocks | `procedural/rocks/prismatic/light-blue-rubble` |
|  | Formations | `procedural/formations/ice/`: `cave-iceberg`, `cave-ice-fissure`, `cave-ice-spiral`, `cave-ice-overhang`, `cave-ice-arch`, `ice-needle`, `cave-ice-shard-fan`, `hanging-ice-needle` |
|  | Crystals | `procedural/crystals/prismatic/light-blue-shards` |
| `carving/prismatic-light-gray`, `carving/prismatic-light-gray-child` | Rocks | `procedural/rocks/prismatic/light-gray-rubble` |
|  | Crystals | `procedural/crystals/prismatic/light-gray-shards`, `procedural/crystals/prismatic/light-gray-prisms` |
| `carving/prismatic-lime`, `carving/prismatic-lime-child` | Undergrowth | `procedural/undergrowth/cave/lime-fiddleheads` |
|  | Rocks | `procedural/rocks/prismatic/lime-rubble` |
|  | Crystals | `procedural/crystals/prismatic/lime-shards`, `procedural/crystals/prismatic/lime-prisms` |
| `carving/prismatic-magenta`, `carving/prismatic-magenta-child` | Rocks | `procedural/rocks/prismatic/magenta-rubble` |
|  | Crystals | `procedural/crystals/prismatic/magenta-shards`, `procedural/crystals/prismatic/magenta-prisms` |
| `carving/prismatic-orange`, `carving/prismatic-orange-child` | Rocks | `procedural/rocks/prismatic/orange-rubble` |
|  | Crystals | `procedural/crystals/prismatic/orange-prisms`, `procedural/crystals/prismatic/orange-shards` |
| `carving/prismatic-pink`, `carving/prismatic-pink-child` | Undergrowth | `procedural/undergrowth/cave/pink-fiddleheads` |
|  | Rocks | `procedural/rocks/prismatic/pink-rubble` |
|  | Crystals | `procedural/crystals/prismatic/pink-shards` |
| `carving/prismatic-purple`, `carving/prismatic-purple-child` | Crystals | `procedural/crystals/prismatic/purple-shards`, `procedural/crystals/prismatic/purple-prisms`; `procedural/crystals/geodes/geode` |
| `carving/prismatic-red`, `carving/prismatic-red-child` | Rocks | `procedural/rocks/prismatic/red-spikes`, `procedural/rocks/prismatic/red-rubble` |
|  | Crystals | `procedural/crystals/prismatic/red-shards`, `procedural/crystals/prismatic/red-prisms` |
| `carving/prismatic-white`, `carving/prismatic-white-child` | Rocks | `procedural/rocks/prismatic/white-rubble` |
|  | Crystals | `procedural/crystals/prismatic/white-prisms`, `procedural/crystals/prismatic/white-shards` |
| `carving/prismatic-yellow`, `carving/prismatic-yellow-child` | Rocks | `procedural/rocks/prismatic/yellow-rubble` |
|  | Crystals | `procedural/crystals/prismatic/yellow-prisms`, `procedural/crystals/prismatic/yellow-shards` |

## Paired treatment

In Overworld the green caves mix moss and green terracotta. Blue is mostly sculk with some blue terracotta and blue ice, and pink uses white terracotta as a lighter accent.

Both packs build the floor, walls and ceiling of each cave from natural blocks in its own color: terracotta, stone, moss, ice, sulfur or amethyst. Underworld adds Nether ground where the color fits, such as crimson nylium and nether wart blocks for red, warped nylium and warped wart blocks for cyan, and soul soil for brown. Each Underworld root also declares Nether cave spawners.

Each root owns one matching `-child` key. Those 16 child-only patches inherit the family identity and are selected only through their corresponding parent; none occupies another region slot.

## Inspect a member in game

Substitute any key from the table:

```none
/iris goto cave prismatic-blue
/iris what biome
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
