---
title: "Chalk Gardens — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/chalk-gardens"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/chalk-gardens` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Amethyst clutter keeps its authored scale in both packs so each bud retains its solid support. Other clutter keeps its configured scale.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `chalk-gardens` | `noise/shared/stone/veined-caverns` / `noise/shared/caverns/deep-perlin-y700` | `shapes/stone/terraced-gardens` |
| `chalk-gardens-child` | `noise/biomes/carving/chalk-gardens-child` | `shapes/stone/chalk-courts` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/stone/terraced-gardens` | 6–8 × 4 | 38 × 14 | Continuous, spacing 18 |
| `shapes/stone/chalk-courts` | 4 × 4–6 | 24 × 12 | Continuous, spacing 13 |

On Bukkit, use `/iris goto cave shapes/stone/terraced-gardens` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/chalk-gardens` uses `procedural/formations/carving/travertine-weathered-banks`, `procedural/formations/carving/travertine-short-pendants`, `procedural/fungi/carving/travertine-bank-fungi`, `procedural/fungi/carving/travertine-small-fungi`, `procedural/crystals/carving/travertine-calcite-blossoms`.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `estranged` (1/6 slots; region rarity 1, weight `1/1`); `temperate` (1/6 slots; region rarity 1, weight `1/1`); `terralost` (1/5 slots; region rarity 5, weight `1/5`) | `1` | `1/1` |
| Underworld | `estranged` (1/6 slots; region rarity 1, weight `1/1`); `temperate` (1/6 slots; region rarity 1, weight `1/1`); `terralost` (1/5 slots; region rarity 5, weight `1/5`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:calcite`, `minecraft:clay`, `minecraft:diorite`, `minecraft:deepslate`. Decorator blocks: `minecraft:small_dripleaf`, `minecraft:glow_lichen`. Object set: `clutter/stoneclutt4`, `clutter/stoneclutt5`, `clutter/amethyst-cluster4`, `clutter/amethyst-cluster1`, `clutter/amethyst-cluster2`, `clutter/amethyst-cluster3`, `clutter/amethyst-cluster5`.

The root uses the [Travertine Gardens formation palette](/iris/biomes/carving/travertine-gardens): ceiling mineral curtains, moss-capped pinched columns, irregular bank arches and low rounded rocks. In ordinary noise caves, curtains use authored heights of 5–14 blocks, columns and arches 6–12, and rounded rocks 2–4. Authored rooms size the same forms to vault fractions `0.30`, `0.26`, `0.28` and `0.10` respectively. These formations add mineral silhouettes around the existing ground and object treatment.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:basalt`, `minecraft:soul_soil`, `minecraft:quartz_block`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:glowstone`. Object set: `underworld/soul/clutter/stoneclutt4`, `underworld/soul/clutter/stoneclutt5`, `underworld/soul/clutter/amethyst-cluster4`, `underworld/soul/clutter/amethyst-cluster1`, `underworld/soul/clutter/amethyst-cluster2`, `underworld/soul/clutter/amethyst-cluster3`, `underworld/soul/clutter/amethyst-cluster5`. Custom registered biome id: `underworld_carving_chalk_gardens_d73335c3`.

The corresponding root formations use quartz, basalt and soul soil, with warped-nylium caps. Their silhouette, chances, authored height ranges and vault fractions match the Overworld forms.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/chalk-gardens-child` | Child-only | Chalk Gardens Child; `minecraft:calcite`, `minecraft:clay`, `minecraft:sandstone`, `minecraft:diorite`, `minecraft:deepslate`, and 1 more | Underworld Chalk Gardens Child; `minecraft:basalt`, `minecraft:soul_soil`, `minecraft:smooth_basalt`, `minecraft:quartz_block` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/chalk-gardens
/iris what biome
/iris edit biome carving/chalk-gardens
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
