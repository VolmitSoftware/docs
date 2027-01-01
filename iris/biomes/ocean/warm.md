---
title: "Ocean Warm — Sea Biome"
description: "Paired Overworld and Underworld atlas entry for ocean/warm"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, sea"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`ocean/warm` is a direct sea root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

| Overworld | Underworld |
|---|---|
| [![Ocean Warm in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/ocean-warm.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/ocean-warm.webp) | [![Ocean Warm in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/ocean-warm.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/ocean-warm.webp) |

[![Below the surface of Ocean Warm in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/ocean-warm-under.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/ocean-warm-under.webp)

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `estranged` (1/6 slots; region rarity 1, weight `1/1`); `temperate` (1/6 slots; region rarity 1, weight `1/1`) | `1` | `1/1` |
| Underworld | `estranged` (1/6 slots; region rarity 1, weight `1/1`); `temperate` (1/6 slots; region rarity 1, weight `1/1`) | `1` | `1/1` |

## Terrain and generator

`underwater` makes soft hills and hollows on the bottom. See [Generators and noise](/iris/14-generators-noise).

`underwater` maps to `-32..-10` relative to the dimension fluid height. It makes soft hills and hollows on the bottom.

## Overworld treatment

Procedural objects build the `large-branch-coral`, `large-brain-coral` and `fan-coral` forms in both packs. Overworld uses coral blocks with living coral on them. Underworld keeps the shapes in magma and blackstone with shroomlights.

Derivative `minecraft:warm_ocean`; vanilla derivative `minecraft:warm_ocean`. Primary sea palette: `minecraft:sand`, `minecraft:clay`, `minecraft:gravel`, `minecraft:dirt`. Decorator blocks: `minecraft:kelp_plant`, `minecraft:seagrass`, `minecraft:tall_seagrass`. Registered biome: `overworld:ocean_warm`.

## Underworld treatment

Derivative `minecraft:basalt_deltas`; vanilla derivative `minecraft:basalt_deltas`. Primary sea palette: `minecraft:blackstone`, `minecraft:gravel`. Decorator blocks: `minecraft:lava`. Entity spawners: `nether/lava`, `nether/cave`. Registered biome: `underworld:underworld_ocean_warm_11ab4f7c`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `ocean/warm` | Overworld | `#8BC7E5` | `#C3E1E9` | `#52C8CF` | `#136E73` | `#9CB767` | `#84A559` |
| `ocean/warm-bottom` | Overworld | `#88C9E2` | `#C2E1E7` | `#31B6B8` | `#036364` | `#A0B664` | `#89A455` |
| `ocean/warm` | Underworld | `#171414` | `#426971` | `#A73414` | `#4D1E14` | `#554845` | `#6B645F` |
| `ocean/warm-bottom` | Underworld | `#181314` | `#42696F` | `#C96219` | `#5D2617` | `#5C514C` | `#645B58` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `ocean/warm` | Reef | `procedural/coral/large-branch-coral`, `procedural/coral/large-brain-coral`, `procedural/coral/fan-coral`; `procedural/reef/`: `coral-ridge`, `coral-head`, `table-coral`, `tube-sponge` |
|  | Wrecks and sunken ruins | `procedural/shipwrecks/sunken-junk`, `procedural/shipwrecks/sunken-galleon`, `procedural/shipwrecks/sunken-cog`; `procedural/sunken-ruins/warm-town`, `procedural/sunken-ruins/warm-hamlet` |
| `ocean/warm-bottom` | Reef | `procedural/reef/coral-ridge`, `procedural/reef/coral-head`, `procedural/reef/tube-sponge`; `procedural/coral/large-branch-coral` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `ocean/warm-bottom` | Child-only | Ocean Warm Bottom; `minecraft:sand` | Underworld Ocean Warm Bottom; `minecraft:blackstone` |

| Biome | Overworld | Underworld |
|---|---|---|
| `ocean/warm-bottom` | [![Ocean Warm Bottom in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/ocean-warm-bottom.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/ocean-warm-bottom.webp) | [![Ocean Warm Bottom in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/ocean-warm-bottom.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/ocean-warm-bottom.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris find biome ocean/warm
/iris what biome
```

`find` locates the biome and normally teleports on Bukkit; `what biome` confirms the biome at the current position. Cave roots may require descending into the carved volume after `find`. `edit` opens the active pack JSON on Bukkit; on modded, use the current-biome form where appropriate.
