---
title: "Chalk Gardens — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/chalk-gardens"
published: true
date: 2026-12-24T16:25:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/chalk-gardens` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Overworld cave pools use water above Y −114 and lava at or below it unless a fluid policy applies. Underworld cave pools use lava. The profiles retain their separate deep-lava permission.

Amethyst clutter keeps its authored scale in both packs so each bud retains its solid support. Other clutter keeps its configured scale.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `chalk-gardens` | `noise/shared/stone/veined-caverns` | `shapes/stone/terraced-gardens` |
| `chalk-gardens-child` | `noise/biomes/carving/chalk-gardens-child` | `shapes/stone/chalk-courts` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/terraced-gardens` | 6–8 × 4 | 54 × 17 | Continuous, spacing 22 |
| `shapes/stone/chalk-courts` | 4 × 4–6 | 36 × 16 | Continuous, spacing 17 |

On Bukkit, use `/iris goto cave shapes/stone/terraced-gardens` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/chalk-gardens` uses `procedural/formations/carving/travertine-banks`, `procedural/formations/carving/travertine-pendants`, `procedural/fungi/carving/bank-fungi`, `procedural/fungi/carving/small-bank-fungi`, `procedural/crystals/carving/calcite-blossoms`.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `estranged` | `carving/chalk-gardens` | 400 | 2750 |
| `temperate` | `carving/chalk-gardens` | 400 | 2750 |
| `terralost` | `carving/chalk-gardens` | 300 | 1300 |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:calcite`, `minecraft:clay`, `minecraft:diorite`, `minecraft:deepslate`. Decorator blocks: `minecraft:small_dripleaf`, `minecraft:glow_lichen`. Object set: `clutter/stoneclutt4`, `clutter/stoneclutt5`, `clutter/amethyst-cluster4`, `clutter/amethyst-cluster1`, `clutter/amethyst-cluster2`, `clutter/amethyst-cluster3`, `clutter/amethyst-cluster5`.

The root uses the [Travertine Gardens formations](/iris/biomes/carving/travertine-gardens#decoration-settings): calcite banks 2 to 5 blocks high, hanging calcite pendants, mushrooms and calcite clusters. They keep their size in ordinary noise caves and in authored rooms.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:soul_soil`, `minecraft:quartz_block`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:glowstone`. Object set: `underworld/soul/clutter/stoneclutt4`, `underworld/soul/clutter/stoneclutt5`, `underworld/soul/clutter/amethyst-cluster4`, `underworld/soul/clutter/amethyst-cluster1`, `underworld/soul/clutter/amethyst-cluster2`, `underworld/soul/clutter/amethyst-cluster3`, `underworld/soul/clutter/amethyst-cluster5`. Custom registered biome id: `underworld_carving_chalk_gardens_d73335c3`.

The corresponding root formations use quartz and calcite, with warped nylium and warped fungi. Their chances and sizes match the Overworld forms.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/chalk-gardens-child` | Child-only | Chalk Gardens Child; `minecraft:calcite`, `minecraft:clay`, `minecraft:sandstone`, `minecraft:diorite`, `minecraft:deepslate`, and 1 more | Underworld Chalk Gardens Child; `minecraft:basalt`, `minecraft:soul_soil`, `minecraft:smooth_basalt`, `minecraft:quartz_block` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave chalk-gardens
/iris what biome
/iris edit biome carving/chalk-gardens
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
