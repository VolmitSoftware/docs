---
title: "Crystalized Overgrown — Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/crystalized-overgrown"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`carving/crystalized-overgrown` is a direct cave root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

The noise profiles in this family disable standalone cave aquifers. Cave pools and the surface water above the caves are water in Overworld and lava in Underworld. The profiles retain their separate deep-lava permission.

Amethyst clutter keeps its authored scale in both packs so each bud retains its solid support. Other clutter keeps its configured scale.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `crystalized-overgrown` | `noise/shared/crystal/geode-caverns` / `noise/shared/caverns/crystal-billow-y620` | `shapes/crystal/hanging-gardens` |
| `crystalized-overgrown-child` | `noise/biomes/carving/crystalized-overgrown-child` | `shapes/crystal/bloom-pockets` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/crystal/hanging-gardens` | 5–7 × 6 | 36 × 25 | Variable, spacing 16 |
| `shapes/crystal/bloom-pockets` | 4 × 3 | 20 × 12 | — |

On Bukkit, use `/iris goto cave shapes/crystal/hanging-gardens` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/crystalized-overgrown-child` uses `procedural/crystals/carving/crystalized-overgrown-child-canopy-crystal`.

The hanging root overhang in `carving/crystalized-overgrown-child` uses an inline formation with `roomHeightFraction` set to 0.18. Its height adapts to the cave opening.

- **Both packs** · `carving/crystalized-overgrown` uses `procedural/crystals/carving/crystalized-overgrown-canopy-crystal`.

The hanging root overhang in `carving/crystalized-overgrown` uses an inline formation with `roomHeightFraction` set to 0.18. Its height adapts to the cave opening.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `mushroom` (1/5 slots; region rarity 15, weight `1/15`) | `1` | `1/1` |
| Underworld | `mushroom` (1/5 slots; region rarity 15, weight `1/15`) | `1` | `1/1` |

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..620`; sample step `2`; surface clearance `6`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `10`.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:amethyst_block`, `minecraft:jungle_leaves`. Decorator blocks: `minecraft:small_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:large_amethyst_bud`, `minecraft:jungle_leaves`. Object set: `clutter/amethyst-cluster1`, `clutter/amethyst-cluster2`, `clutter/amethyst-cluster3`, `clutter/amethyst-cluster4`, `clutter/amethyst-cluster5`, `clutter/rock1`, `clutter/rock2`, `clutter/rock3`, and 5 more.

The root and child also carry patchy ceiling leaf curtains, bounded berry-vine strands, hanging amethyst rosettes and small moss root overhangs. Curtains scale to 15–35% of the local opening with a ten-block cap; vines scale to 10–30% with a twelve-block cap. Ceiling rosettes use three to six shards of length 3–6 and sparse sea-lantern tips, with chunk chance `0.16` and two attempts. Root overhangs use chance `0.07`, reach four blocks and curl down by two; in authored rooms their height uses `0.18` of the vault. The Overworld ceiling treatment remains one block thick.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Primary cave palette: `minecraft:obsidian`, `minecraft:crying_obsidian`, `minecraft:glowstone`. Decorator blocks: `minecraft:warped_wart_block`. Object set: `underworld/soul/clutter/amethyst-cluster1`, `underworld/soul/clutter/amethyst-cluster2`, `underworld/soul/clutter/amethyst-cluster3`, `underworld/soul/clutter/amethyst-cluster4`, `underworld/soul/clutter/amethyst-cluster5`, `underworld/soul/clutter/rock1`, `underworld/soul/clutter/rock2`, `underworld/soul/clutter/rock3`, and 5 more. Custom registered biome id: `underworld_carving_crystalized_overgrown_faafdba5`.

Matching canopy rosettes use crying obsidian on obsidian bases with sparse shroomlight tips. Warped-wart overhangs replace moss roots, and Nether canopy and vine materials retain the same scale limits.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/crystalized-overgrown-child` | Child-only | Crystalized Overgrown Child; `minecraft:amethyst_block`, `minecraft:budding_amethyst`, `minecraft:jungle_leaves`, `minecraft:moss_block` | Underworld Crystalized Overgrown Child; `minecraft:obsidian`, `minecraft:crying_obsidian`, `minecraft:glowstone` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/crystalized-overgrown
/iris what biome
/iris edit biome carving/crystalized-overgrown
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
