---
title: "Deep Lukewarm Ocean — Sea Biome"
description: "Paired Overworld and Underworld atlas entry for vanilla/deep_lukewarm_ocean"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas, sea"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---

`vanilla/deep_lukewarm_ocean` is a direct sea root in the Overworld and Underworld packs. The packs preserve its spatial identity while changing materials, registered biome effects and ecology for their respective dimensions.

| Overworld | Underworld |
|---|---|
| [![Deep Lukewarm Ocean in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-deep_lukewarm_ocean.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-deep_lukewarm_ocean.webp) | [![Deep Lukewarm Ocean in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-deep_lukewarm_ocean.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-deep_lukewarm_ocean.webp) |

[![Below the surface of Deep Lukewarm Ocean in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-deep_lukewarm_ocean-under.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-deep_lukewarm_ocean-under.webp)

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `tropical` (1/5 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `tropical` (1/5 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

## Terrain and generator

`underwater` makes soft hills and hollows on the bottom. See [Generators and noise](/iris/14-generators-noise).

`underwater` maps to `-32..-10` relative to the dimension fluid height. It makes soft hills and hollows on the bottom.

## Overworld treatment

Derivative `minecraft:deep_lukewarm_ocean`; vanilla derivative `minecraft:deep_lukewarm_ocean`. Primary sea palette: `minecraft:sand`, `minecraft:clay`, `minecraft:gravel`, `minecraft:dirt`, `minecraft:coarse_dirt`, `minecraft:smooth_sandstone`, `minecraft:red_sand`, `minecraft:smooth_red_sandstone`. Decorator blocks: `minecraft:soul_sand`, `minecraft:magma_block`, `minecraft:seagrass`, `minecraft:tube_coral`, `minecraft:brain_coral`, `minecraft:bubble_coral`, `minecraft:fire_coral`, `minecraft:horn_coral`, `minecraft:tube_coral_fan`, `minecraft:bubble_coral_fan`, and 3 more. Registered biome: `overworld:vanilla_deep_lukewarm_ocean`.

## Underworld treatment

Derivative `minecraft:basalt_deltas`; vanilla derivative `minecraft:basalt_deltas`. Primary sea palette: `minecraft:blackstone`, `minecraft:gravel`, `minecraft:smooth_basalt`. Decorator blocks: `minecraft:soul_sand`, `minecraft:magma_block`, `minecraft:lava`, `minecraft:glowstone`. Entity spawners: `nether/lava`, `nether/cave`. Registered biome: `underworld:underworld_vanilla_deep_lukewarm_ocean_af8536f0`.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `vanilla/deep_lukewarm_ocean` | Overworld | `#91C0EC` | `#BEDDEE` | `#3498C3` | `#014159` | `#8EB971` | `#71A74D` |
| `hot/sea/ocean-cliffs` | Overworld | `#8FC3DD` | `#E1D6C2` | `#2799AC` | `#004E5A` | `#ABAD60` | `#8F9A4F` |
| `vanilla/deep_lukewarm_ocean` | Underworld | `#181414` | `#46647B` | `#BF4822` | `#571910` | `#5C4F4C` | `#5F5754` |
| `hot/sea/ocean-cliffs` | Underworld | `#171313` | `#426775` | `#B44313` | `#5E291B` | `#564C48` | `#726863` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `vanilla/deep_lukewarm_ocean` | Rocks | `procedural/rocks/seabed/seabed-stones` |
|  | Reef | `procedural/reef/coral-head`, `procedural/reef/tube-sponge` |
|  | Wrecks and sunken ruins | `procedural/shipwrecks/sunken-junk`, `procedural/shipwrecks/sunken-galleon`, `procedural/shipwrecks/sunken-cog`; `procedural/sunken-ruins/warm-town`, `procedural/sunken-ruins/warm-hamlet` |
| `hot/sea/ocean-cliffs` | Rocks | `procedural/rocks/seabed/black-smoker`, `procedural/rocks/seabed/seabed-stones` |
|  | Reef | `procedural/reef/tube-sponge` |

## Child and floating variants

These variants are reached through the root; they are not additional regional slots unless marked as direct roots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `hot/sea/ocean-cliffs` | Child-only | Hot Ocean Cliffs; `minecraft:sand`, `minecraft:clay`, `minecraft:gravel`, `minecraft:dirt`, `minecraft:coarse_dirt` | Underworld Hot Ocean Cliffs; `minecraft:blackstone`, `minecraft:gravel` |

| Biome | Overworld | Underworld |
|---|---|---|
| `hot/sea/ocean-cliffs` | [![Hot Ocean Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/hot-sea-ocean-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/hot-sea-ocean-cliffs.webp) | [![Hot Ocean Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/hot-sea-ocean-cliffs.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/hot-sea-ocean-cliffs.webp) |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris find biome vanilla/deep_lukewarm_ocean
/iris what biome
```

`find` locates the biome and normally teleports on Bukkit; `what biome` confirms the biome at the current position. Cave roots may require descending into the carved volume after `find`. `edit` opens the active pack JSON on Bukkit; on modded, use the current-biome form where appropriate.
