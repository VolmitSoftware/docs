---
title: "Tropical Ocean — Sea Biome"
description: "Paired Overworld and Underworld atlas entry for tropical/sea/ocean"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, sea"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`tropical/sea/ocean` is a direct sea root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

| Overworld | Underworld |
|---|---|
| [![Tropical Ocean in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-sea-ocean.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-sea-ocean.webp) | [![Tropical Ocean in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-sea-ocean.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-sea-ocean.webp) |

[![Below the surface of Tropical Ocean in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-sea-ocean-under.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-sea-ocean-under.webp)

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `tropical` (1/5 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `tropical` (1/5 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

## Terrain and generator

`underwater` makes soft hills and hollows on the bottom. See [Generators and noise](/iris/14-generators-noise).

`underwater` maps to `-78..-20` relative to the dimension fluid height. It makes soft hills and hollows on the bottom.

## Overworld treatment

Overworld aquatic mobs follow the native derivative spawn tables of this biome and its coral-ocean children. See [Tropical ecology](/iris/biomes/tropical#ecology).

Derivative `minecraft:deep_ocean`; vanilla derivative `minecraft:warm_ocean`. Primary sea palette: `minecraft:sand`, `minecraft:dirt`, `minecraft:gravel`, `minecraft:clay`, `minecraft:suspicious_gravel`, `minecraft:suspicious_sand`, `minecraft:coarse_dirt`, `minecraft:tube_coral_block`, and 4 more. Decorator blocks: `minecraft:tube_coral_block`, `minecraft:brain_coral_block`, `minecraft:fire_coral_block`, `minecraft:horn_coral_block`, `minecraft:bubble_coral_block`, `minecraft:soul_sand`, `minecraft:magma_block`, `minecraft:seagrass`, `minecraft:kelp_plant`, `minecraft:tube_coral`, and 10 more. Registered biome: `overworld:tropical_sea_ocean`.

## Underworld treatment

Derivative `minecraft:basalt_deltas`; vanilla derivative `minecraft:basalt_deltas`. Primary sea palette: `minecraft:blackstone`, `minecraft:gravel`, `minecraft:magma_block`. Decorator blocks: `minecraft:magma_block`, `minecraft:soul_sand`, `minecraft:lava`, `minecraft:glowstone`. Entity spawners: `nether/lava`, `nether/cave`. Registered biome: `underworld:underworld_tropical_sea_ocean_06023820`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `tropical/sea/ocean` | Overworld | `#84C4E5` | `#B8DFDE` | `#0795B3` | `#015E72` | `#8AB54A` | `#6A9D3F` |
| `tropical/sea/coral-ocean` | Overworld | `#86CDE7` | `#BFE5E2` | `#47C7C8` | `#2E7F7F` | `#98BA4A` | `#78A23E` |
| `tropical/sea/coral-ocean-cliffs` | Overworld | `#85C8E6` | `#BCE2E0` | `#27AFBB` | `#1A6F76` | `#91B74A` | `#71A03E` |
| `tropical/sea/ocean` | Underworld | `#181313` | `#436677` | `#C45419` | `#522417` | `#524844` | `#605754` |
| `tropical/sea/coral-ocean` | Underworld | `#151111` | `#436A70` | `#A84710` | `#5D1E12` | `#524743` | `#726764` |
| `tropical/sea/coral-ocean-cliffs` | Underworld | `#191515` | `#426872` | `#AE531E` | `#572615` | `#5E534E` | `#615856` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `tropical/sea/ocean` | Rocks | `procedural/rocks/seabed/seabed-stones`; `procedural/rocks/coast/sea-stack` |
|  | Wrecks and sunken ruins | `procedural/shipwrecks/sunken-junk`, `procedural/shipwrecks/sunken-galleon`, `procedural/shipwrecks/sunken-cog`; `procedural/sunken-ruins/warm-town`, `procedural/sunken-ruins/warm-hamlet` |
| `tropical/sea/coral-ocean` | Reef | `procedural/reef/coral-ridge`, `procedural/reef/coral-head`, `procedural/reef/table-coral` |
| `tropical/sea/coral-ocean-cliffs` | Rocks | `procedural/rocks/seabed/seabed-stones` |
|  | Reef | `procedural/reef/tube-sponge`, `procedural/reef/table-coral` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `tropical/sea/coral-ocean` | Child-only | Tropical Coral Ocean; `minecraft:sand`, `minecraft:dirt`, `minecraft:coarse_dirt` | Underworld Tropical Coral Ocean; `minecraft:blackstone` |
| `tropical/sea/coral-ocean-cliffs` | Child-only | Tropical Coral Ocean Cliffs; `minecraft:sand`, `minecraft:dirt`, `minecraft:coarse_dirt` | Underworld Tropical Coral Ocean Cliffs; `minecraft:blackstone` |

| Biome | Overworld | Underworld |
|---|---|---|
| `tropical/sea/coral-ocean` | [![Tropical Coral Ocean in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-sea-coral-ocean.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-sea-coral-ocean.webp) | [![Tropical Coral Ocean in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-sea-coral-ocean.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-sea-coral-ocean.webp) |
| `tropical/sea/coral-ocean-cliffs` | [![Tropical Coral Ocean Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/tropical-sea-coral-ocean-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/tropical-sea-coral-ocean-cliffs.webp) | [![Tropical Coral Ocean Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/tropical-sea-coral-ocean-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/tropical-sea-coral-ocean-cliffs.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris find biome tropical/sea/ocean
/iris what biome
```

`find` locates the biome and normally teleports on Bukkit; `what biome` confirms the biome at the current position. Cave roots may require descending into the carved volume after `find`. `edit` opens the active pack JSON on Bukkit; on modded, use the current-biome form where appropriate.
