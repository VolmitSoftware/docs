---
title: "Prismatic Caves"
description: "Paired atlas entry for the 16 direct prismatic cave roots"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

The Prismatic region selects 16 color-specific cave roots, each with its own weight, in both Overworld and Underworld. Each color has its own tunnel and chamber layout. Each child also has a separate design, giving the region 32 layouts.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Amethyst clutter keeps its authored scale in both packs so each bud retains its solid support. Other clutter keeps its configured scale.

The `shapes/prismatic/cobalt-trenches` shape has 23 × 18 block chambers. Its columns are roughly 13–19 blocks apart and 4–6 blocks thick at the waist. Changes with height let the pillars lean or split.

The `shapes/prismatic/silver-geodes` shape has 18 × 17 block chambers. Its columns are roughly 11–17 blocks apart and 3–5 blocks thick at the waist. The columns run continuously from floor to ceiling.

## Prismatic galleries

Use `/iris goto cave drowned-windows` to visit the blue gallery. Add `type=feature` to select a particular gallery. Substitute the ID from this table for a different color. Each layout uses the corresponding child biome for its secondary areas.

| Feature ID | Layout | Shape |
|---|---|---|
| `drowned-windows` | `WINDOWS` | Look through high windows from the dry gallery. In Overworld, swim beneath the second divider into an air pocket. Underworld separates lava pools and lowers part of the dry path. |
| `prismatic-black` | `SPIRES` | Broken spires rise from the floor. The child adds descending teeth that interlock with them. |
| `prismatic-brown` | `SEDIMENT` | Long sediment beds fold over one another. The child divides the lower passages with narrow ribs. |
| `prismatic-cyan` | `FLUTES` | Vertical tubes open into ring passages at successive heights. |
| `prismatic-gray` | `SLABS` | Stepped slabs flank a diagonal cut through several flights. |
| `prismatic-green` | `ARCHES` | A row of stone arches crosses the floor. The child opens small passages through the feet of the arches. |
| `prismatic-light-blue` | `CROSSINGS` | Thin crossings run at different heights above the lower floor. Look up between them to see the staggered spans. |
| `prismatic-light-gray` | `FOLDS` | Wavy folds line the gallery. Small rounded pockets break up the folds in the child. |
| `prismatic-lime` | `CHUTES` | Sloping channels descend into a central bowl. Thin fins separate the winding lanes at the bottom. |
| `prismatic-magenta` | `VAULTS` | Tall rounded vaults open into small raised side pockets. |
| `prismatic-orange` | `VEINS` | Branching fissures follow a vein of shroomlight. Narrow vents rise above the forks. |
| `prismatic-pink` | `PETALS` | Overlapping domes meet at low waists. Side alcoves fan out in the child. |
| `prismatic-purple` | `ORGAN` | Upright pipes rise on one side of the gallery and uneven pendants hang opposite them. |
| `prismatic-red` | `GORGE` | A steep gorge bends around exposed cuts. Small bays widen the winding route. |
| `prismatic-white` | `WELLS` | Pale shafts narrow towards shroomlight ceilings above a chain of low connected rooms. |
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
| `shapes/prismatic/broken-spires` | 4 × 8–10 | 29 × 31 | Variable, thickness 3, spacing 13 |
| `shapes/prismatic/obsidian-teeth` | 3 × 4–6 | 21 × 14 | Variable, thickness 2, spacing 9 |
| `shapes/prismatic/cobalt-trenches` | 5 × 12–16 | 23 × 18 | Variable, spacing 13–19 |
| `shapes/prismatic/lapis-sills` | 7–9 × 3 | 25 × 8 | — |
| `shapes/prismatic/amber-beds` | 8–12 × 5 | 39 × 13 | Continuous, thickness 6, spacing 22 |
| `shapes/prismatic/umber-maze` | 4 × 4 | — | — |
| `shapes/prismatic/prism-flutes` | 4 × 8–12 | 25 × 21 | Continuous, thickness 3, spacing 11 |
| `shapes/prismatic/turquoise-rings` | 5–7 × 5 | 20 × 12 | Continuous, thickness 4, spacing 10 |
| `shapes/prismatic/graphite-stacks` | 5–7 × 6 | 31 × 18 | Continuous, thickness 4, spacing 11 |
| `shapes/prismatic/charcoal-faults` | 3 × 11–15 | — | — |
| `shapes/prismatic/jade-arches` | 7–9 × 7 | 37 × 23 | Continuous, thickness 5, spacing 19 |
| `shapes/prismatic/jade-roots` | 4 × 4–6 | 19 × 13 | — |
| `shapes/prismatic/sky-bridges` | 8–10 × 4 | 33 × 17 | Variable, thickness 3, spacing 15 |
| `shapes/prismatic/sky-shafts` | 3 × 8–10 | 16 × 27 | — |
| `shapes/prismatic/silver-folds` | 5–7 × 4 | — | — |
| `shapes/prismatic/silver-geodes` | 4 × 3 | 18 × 17 | Continuous, spacing 11–17 |
| `shapes/prismatic/peridot-chutes` | 5 × 9–13 | 21 × 26 | — |
| `shapes/prismatic/peridot-fins` | 4 × 4–6 | 24 × 15 | Continuous, thickness 2, spacing 9 |
| `shapes/prismatic/orchid-vaults` | 5–7 × 6 | 35 × 26 | Variable, thickness 4, spacing 16 |
| `shapes/prismatic/orchid-buds` | 3 × 4 | 17 × 14 | Variable, thickness 2, spacing 9 |
| `shapes/prismatic/sunstone-veins` | 5 × 5–7 | 26 × 13 | — |
| `shapes/prismatic/sunstone-vents` | 3 × 6–8 | 17 × 24 | Variable, thickness 2, spacing 10 |
| `shapes/prismatic/rose-domes` | 5–7 × 4 | 32 × 23 | — |
| `shapes/prismatic/rose-petals` | 6–8 × 3 | 22 × 10 | Continuous, thickness 3, spacing 11 |
| `shapes/prismatic/violet-organ` | 4 × 10–14 | 29 × 33 | Continuous, thickness 3, spacing 12 |
| `shapes/prismatic/violet-chimes` | 3 × 6–8 | 19 × 19 | Variable, thickness 2, spacing 9 |
| `shapes/prismatic/garnet-gorges` | 6 × 13–19 | — | — |
| `shapes/prismatic/garnet-niches` | 4 × 4 | 20 × 13 | Continuous, thickness 3, spacing 12 |
| `shapes/prismatic/light-wells` | 5 × 7–9 | 26 × 35 | Continuous, thickness 3, spacing 16 |
| `shapes/prismatic/pearl-strings` | 4 × 4 | 18 × 16 | — |
| `shapes/prismatic/golden-courts` | 6–8 × 6 | 43 × 17 | Continuous, thickness 4, spacing 18 |
| `shapes/prismatic/golden-combs` | 4 × 4–6 | 21 × 14 | Continuous, thickness 3, spacing 9 |

On Bukkit, use `/iris goto cave shapes/prismatic/broken-spires` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/prismatic-light-blue-child` uses `procedural/formations/frozen/glacial-cave-iceberg`, `procedural/formations/frozen/glacial-cave-fissure`, `procedural/formations/frozen/glacial-cave-spiral`, `procedural/formations/frozen/glacial-cave-overhang`, `procedural/formations/frozen/glacial-cave-arch`, `procedural/formations/frozen/glacial-cave-needle`, `procedural/formations/frozen/glacial-cave-shard-fan`, `procedural/formations/frozen/glacial-cave-hanging-needle`.
- **Both packs** · `carving/prismatic-light-blue` uses `procedural/formations/frozen/glacial-cave-iceberg`, `procedural/formations/frozen/glacial-cave-fissure`, `procedural/formations/frozen/glacial-cave-spiral`, `procedural/formations/frozen/glacial-cave-overhang`, `procedural/formations/frozen/glacial-cave-arch`, `procedural/formations/frozen/glacial-cave-needle`, `procedural/formations/frozen/glacial-cave-shard-fan`, `procedural/formations/frozen/glacial-cave-hanging-needle`.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `prismatics` | `carving/prismatic-white` | 976 | 5038 |
| `prismatics` | `carving/prismatic-orange` | 109 | 5038 |
| `prismatics` | `carving/prismatic-magenta` | 167 | 5038 |
| `prismatics` | `carving/prismatic-light-blue` | 231 | 5038 |
| `prismatics` | `carving/prismatic-yellow` | 229 | 5038 |
| `prismatics` | `carving/prismatic-lime` | 273 | 5038 |
| `prismatics` | `carving/prismatic-pink` | 266 | 5038 |
| `prismatics` | `carving/prismatic-gray` | 268 | 5038 |
| `prismatics` | `carving/prismatic-light-gray` | 268 | 5038 |
| `prismatics` | `carving/prismatic-cyan` | 266 | 5038 |
| `prismatics` | `carving/prismatic-purple` | 273 | 5038 |
| `prismatics` | `carving/prismatic-blue` | 229 | 5038 |
| `prismatics` | `carving/prismatic-brown` | 231 | 5038 |
| `prismatics` | `carving/prismatic-green` | 167 | 5038 |
| `prismatics` | `carving/prismatic-red` | 109 | 5038 |
| `prismatics` | `carving/prismatic-black` | 976 | 5038 |

## Shared carving design

**Overworld.** Enabled local cave profile with declared vertical range `6..760`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `18`.

**Underworld.** Enabled local cave profile with declared vertical range `6..760`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `18`.

No member declares a surface generator band. The selected root paints the cave volume with its own wall, ceiling and floor palettes, decorators and child patch.

## The 16 direct roots

| Direct key | Overworld primary palette | Underworld primary palette | Child-only key |
|------------|---------------------------|----------------------------|----------------|
| `carving/prismatic-black` | `minecraft:blackstone`, `minecraft:polished_blackstone`, `minecraft:black_concrete_powder`, `minecraft:basalt`, `minecraft:black_concrete`, `minecraft:obsidian`, `minecraft:crying_obsidian` | `minecraft:blackstone`, `minecraft:polished_blackstone`, `minecraft:basalt`, `minecraft:obsidian`, `minecraft:crying_obsidian` | `carving/prismatic-black-child` |
| `carving/prismatic-blue` | `minecraft:blue_terracotta`, `minecraft:blue_concrete_powder`, `minecraft:blue_glazed_terracotta`, `minecraft:packed_ice`, `minecraft:blue_concrete`, `minecraft:blue_ice` | `minecraft:warped_wart_block`, `minecraft:crying_obsidian`, `minecraft:soul_soil` | `carving/prismatic-blue-child` |
| `carving/prismatic-brown` | `minecraft:packed_mud`, `minecraft:mud_bricks`, `minecraft:rooted_dirt`, `minecraft:brown_concrete_powder`, `minecraft:clay`, `minecraft:brown_concrete` | `minecraft:soul_soil`, `minecraft:nether_bricks` | `carving/prismatic-brown-child` |
| `carving/prismatic-cyan` | `minecraft:prismarine`, `minecraft:dark_prismarine`, `minecraft:cyan_concrete_powder`, `minecraft:prismarine_bricks`, `minecraft:cyan_concrete`, `minecraft:cyan_terracotta` | `minecraft:quartz_bricks`, `minecraft:warped_nylium` | `carving/prismatic-cyan-child` |
| `carving/prismatic-gray` | `minecraft:basalt`, `minecraft:polished_basalt`, `minecraft:gray_concrete_powder`, `minecraft:tuff`, `minecraft:gray_concrete`, `minecraft:smooth_basalt` | `minecraft:basalt`, `minecraft:polished_basalt`, `minecraft:polished_blackstone`, `minecraft:smooth_basalt` | `carving/prismatic-gray-child` |
| `carving/prismatic-green` | `minecraft:moss_block`, `minecraft:green_terracotta`, `minecraft:green_concrete_powder`, `minecraft:rooted_dirt`, `minecraft:green_concrete` | `minecraft:warped_wart_block`, `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:magma_block` | `carving/prismatic-green-child` |
| `carving/prismatic-light-blue` | `minecraft:light_blue_concrete_powder`, `minecraft:packed_ice`, `minecraft:snow_block`, `minecraft:light_blue_concrete`, `minecraft:blue_ice` | `minecraft:warped_wart_block`, `minecraft:soul_soil` | `carving/prismatic-light-blue-child` |
| `carving/prismatic-light-gray` | `minecraft:calcite`, `minecraft:light_gray_concrete_powder`, `minecraft:smooth_sandstone`, `minecraft:bone_block`, `minecraft:light_gray_concrete` | `minecraft:basalt`, `minecraft:quartz_bricks`, `minecraft:smooth_basalt`, `minecraft:bone_block` | `carving/prismatic-light-gray-child` |
| `carving/prismatic-lime` | `minecraft:moss_block`, `minecraft:lime_concrete_powder`, `minecraft:lime_terracotta`, `minecraft:rooted_dirt`, `minecraft:lime_concrete` | `minecraft:warped_wart_block`, `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:magma_block` | `carving/prismatic-lime-child` |
| `carving/prismatic-magenta` | `minecraft:magenta_terracotta`, `minecraft:purpur_pillar`, `minecraft:magenta_concrete_powder`, `minecraft:magenta_concrete`, `minecraft:purpur_block`, `minecraft:crying_obsidian` | `minecraft:nether_wart_block`, `minecraft:polished_basalt`, `minecraft:crying_obsidian` | `carving/prismatic-magenta-child` |
| `carving/prismatic-orange` | `minecraft:orange_terracotta`, `minecraft:orange_concrete_powder`, `minecraft:smooth_sandstone`, `minecraft:red_sandstone`, `minecraft:orange_concrete`, `minecraft:smooth_red_sandstone`, `minecraft:terracotta` | `minecraft:magma_block`, `minecraft:blackstone` | `carving/prismatic-orange-child` |
| `carving/prismatic-pink` | `minecraft:pink_terracotta`, `minecraft:white_terracotta`, `minecraft:pink_concrete_powder`, `minecraft:pink_concrete` | `minecraft:crimson_nylium` | `carving/prismatic-pink-child` |
| `carving/prismatic-purple` | `minecraft:purple_terracotta`, `minecraft:magenta_terracotta`, `minecraft:purple_concrete_powder`, `minecraft:obsidian`, `minecraft:purple_concrete`, `minecraft:crying_obsidian` | `minecraft:crying_obsidian`, `minecraft:glowstone`, `minecraft:obsidian` | `carving/prismatic-purple-child` |
| `carving/prismatic-red` | `minecraft:red_terracotta`, `minecraft:red_concrete_powder`, `minecraft:magma_block`, `minecraft:red_concrete`, `minecraft:netherrack`, `minecraft:nether_bricks` | `minecraft:nether_bricks`, `minecraft:magma_block`, `minecraft:netherrack` | `carving/prismatic-red-child` |
| `carving/prismatic-white` | `minecraft:calcite`, `minecraft:white_concrete_powder`, `minecraft:diorite`, `minecraft:snow_block`, `minecraft:white_concrete`, `minecraft:smooth_sandstone` | `minecraft:basalt`, `minecraft:polished_basalt`, `minecraft:soul_soil`, `minecraft:smooth_basalt` | `carving/prismatic-white-child` |
| `carving/prismatic-yellow` | `minecraft:yellow_terracotta`, `minecraft:sandstone`, `minecraft:smooth_sandstone`, `minecraft:yellow_concrete_powder`, `minecraft:yellow_concrete` | `minecraft:obsidian`, `minecraft:crying_obsidian`, `minecraft:glowstone` | `carving/prismatic-yellow-child` |

The light-blue root also uses `snippet/procedural-objects/frozen/magical-ice-cave` in Overworld and `snippet/procedural-objects/frozen/magical-soul-cave` in Underworld.

## Paired treatment

The green caves use moss and terracotta with scattered slime on the floor at a chance of `0.006`. Blue uses glazed terracotta and pink uses white terracotta as a lighter accent in Overworld.

Overworld members use ordinary stone/deepslate cave foundations and their named color through concrete, concrete powder, terracotta, glass or related accents. Underworld members retain the corresponding color identity while replacing the foundation and decorations with Nether-native blackstone, basalt, magma, glowstone, quartz and pack-specific Underworld objects. Each Underworld root also declares Nether cave spawners and a custom registered Nether biome treatment.

Each root owns one matching `-child` key. Those 16 child-only patches inherit the family identity and are selected only through their corresponding parent; none occupies another region slot.

## Inspect a member in game

Substitute any key from the table:

```none
/iris goto cave prismatic-blue
/iris what biome
/iris edit biome carving/prismatic-blue
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
