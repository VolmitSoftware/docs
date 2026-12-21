---
title: "Flux Crystal Caverns — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/flux-crystal-caverns"
published: true
date: 2026-12-21T01:13:32.481Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/flux-crystal-caverns` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Amethyst clutter keeps its authored scale in both packs so each bud retains its solid support. Other clutter keeps its configured scale.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `flux-crystal-caverns` | `noise/biomes/carving/flux-crystal-caverns` | `shapes/magnetic/flux-columns` |
| `flux-crystal-caverns-child` | `noise/biomes/carving/flux-crystal-caverns` | `shapes/magnetic/crystal-bridges` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/magnetic/flux-columns` | 5 × 7–9 | 37 × 28 | Continuous, spacing 15 |
| `shapes/magnetic/crystal-bridges` | 6–8 × 4 | 28 × 12 | Variable, spacing 12 |

On Bukkit, use `/iris goto cave shapes/magnetic/flux-columns` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/flux-crystal-caverns` uses `procedural/formations/carving/flux-mineral-fissure`, `procedural/crystals/carving/flux-hanging-crystal`.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `magnetics` (1/3 slots; region rarity 15, weight `1/15`) | `1` | `1/1` |
| Underworld | `magnetics` (1/3 slots; region rarity 15, weight `1/15`) | `1` | `1/1` |

The `crystal-faults` dimension feature also selects this biome at world Y `-160..-48`. Placement uses spacing `1536` and probability `0.18`. The room has radius `10`, height `39`, `shapeWarp` of `0.87` and a formation fraction of `0.24`. The dry fault runs 200 blocks between shelves of deepslate in Overworld and blackstone in Underworld.

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..680`; sample step `2`; surface clearance `12`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `12`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..680`; sample step `2`; surface clearance `12`; surface breaking `disabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `12`.

## Overworld treatment

Derivative `minecraft:dripstone_caves`; vanilla derivative `minecraft:dripstone_caves`. Primary cave palette: `minecraft:calcite`, `minecraft:smooth_basalt`, `minecraft:amethyst_block`, `minecraft:tuff`. Object set: `clutter/amethyst-cluster1`, `clutter/amethyst-cluster2`, `clutter/amethyst-cluster3`, `clutter/amethyst-cluster4`, `clutter/amethyst-cluster5`, `clutter/stoneboulder1`, `clutter/stoneboulder2`, `clutter/stoneboulder3`, and 3 more.

Sparse hanging amethyst clusters carry two to four shards, each two to four blocks long. Their chunk placement chance is `0.09` with one attempt. Short calcite fractures use chance `0.055`, two irregular pieces and a fixed height range of 3–5 blocks. Both use twenty variants and retain their scale in large rooms.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:quartz_block`, `minecraft:smooth_basalt`, `minecraft:crying_obsidian`, `minecraft:blackstone`. Object set: `underworld/basalt/clutter/amethyst-cluster1`, `underworld/basalt/clutter/amethyst-cluster2`, `underworld/basalt/clutter/amethyst-cluster3`, `underworld/basalt/clutter/amethyst-cluster4`, `underworld/basalt/clutter/amethyst-cluster5`, `underworld/basalt/clutter/stoneboulder1`, `underworld/basalt/clutter/stoneboulder2`, `underworld/basalt/clutter/stoneboulder3`, and 3 more.

The hanging clusters use crying obsidian on obsidian bases. Short fractures use blackstone. Shard dimensions, spacing and fixed formation heights match the Overworld treatment.

## Child and floating variants

`carving/flux-crystal-caverns-child` is selected through its parent. Its Overworld walls use `amethyst_block`, `calcite`, `smooth_basalt`, `budding_amethyst`. Underworld walls use `quartz_block`, `blackstone`, `smooth_basalt`, `crying_obsidian`. Both use `procedural/crystals/carving/flux-hanging-crystal`.

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/flux-crystal-caverns
/iris find subterrain crystal-faults radius=8192 teleport=false
/iris what biome
/iris edit biome carving/flux-crystal-caverns
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
