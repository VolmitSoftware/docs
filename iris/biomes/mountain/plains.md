---
title: "Biome Atlas — Mountain Plains"
description: "Iris biome atlas entry for mountain/plains in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mountain/plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Mountain Plains in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-plains.webp) | [![Mountain Plains in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-plains.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-plains.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Overworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Overworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |
| Underworld | `forests` (Forests) | 1 | 1 | 1 | 11.46% |
| Underworld | `tundra` (Tundra) | 1 | 1 | 1 | 6.12% |
| Underworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`upland` makes broad level shelves with small bumps. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `upland` (25..53); combined authored contribution `25..53` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mountain/plains` | Hills | 22 | 256 / 30 | None | 1 / 1.6 | `SIMPLEX` / None |
| `mountain/mplain-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |
| `mountain/plain-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:old_growth_spruce_taiga`; native-structure derivative `minecraft:old_growth_spruce_taiga`; custom identities `mountain_plains`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:grass_block`; 2-4 blocks at slope >= 4: `minecraft:gravel`, `minecraft:cyan_terracotta`; 2-4 blocks at slope >= 4: `minecraft:stone`, `minecraft:cobblestone`; 1 block at slope <= 4: `minecraft:grass_block`; 3 blocks at slope <= 3: `minecraft:dirt`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`, `minecraft:cyan_terracotta`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:wildflowers`, `minecraft:poppy`, `minecraft:cornflower`, `minecraft:tall_grass`, `minecraft:wheat`, `minecraft:bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mountain_plains_fdad7c68`.
- **Surface:** 1 block at slope <= 3.3: `minecraft:basalt`; 2-4 blocks at slope >= 4: `minecraft:gravel`, `minecraft:warped_nylium`; 2-4 blocks at slope >= 4: `minecraft:blackstone`; 1 block at slope <= 4: `minecraft:basalt`; 3 blocks at slope <= 3: `minecraft:blackstone`. Wall palette: `minecraft:blackstone`, `minecraft:basalt`, `minecraft:gravel`, `minecraft:warped_nylium`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `mountain/plains` | Overworld | `#90B5DC` | `#BBD1E3` | `#5390A4` | `#1F4653` | `#8DAE6A` | `#6C9856` |
| `mountain/plain-extended` | Overworld | `#94B9D8` | `#BFD5E2` | `#5A909C` | `#24464E` | `#9CA96B` | `#7B8F55` |
| `mountain/mplain-extended` | Overworld | `#93BED9` | `#C1D9E4` | `#4E8B96` | `#1C444A` | `#A7AA62` | `#839248` |
| `mountain/plains` | Underworld | `#181414` | `#456273` | `#CD4814` | `#4D2010` | `#5D504D` | `#6B625E` |
| `mountain/plain-extended` | Underworld | `#161213` | `#49636F` | `#B64724` | `#4B1710` | `#554B46` | `#5F5753` |
| `mountain/mplain-extended` | Underworld | `#181414` | `#486570` | `#C35413` | `#4F2211` | `#635853` | `#6E6562` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `mountain/plains` | Trees | `procedural/trees/mountain/pollard-ash`, `procedural/trees/mountain/cut-pollard-ash` |
|  | Undergrowth | `procedural/undergrowth/mountain/gorse`, `procedural/undergrowth/mountain/heath-cushions` |
|  | Rocks | `procedural/rocks/highland/balanced-rock` |
| `mountain/plain-extended` | Trees | `procedural/trees/mountain/bristlecone-pine` |
|  | Undergrowth | `procedural/undergrowth/mountain/heath-cushions` |
|  | Rocks | `procedural/rocks/woodland/fieldstones`; `procedural/rocks/highland/tor` |
| `mountain/mplain-extended` | Trees | `procedural/trees/mountain/ponderosa-pine`, `procedural/trees/mountain/young-ponderosa-pine` |
|  | Undergrowth | `procedural/undergrowth/mountain/gorse` |
|  | Rocks | `procedural/rocks/woodland/bare-rock` |

## Children

### Mountain Plains Hills (`mountain/plain-extended`)

This child-only biome is selected from `mountain/plains`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mountain Plains Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mountain-plain-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-plain-extended.webp) | [![Mountain Plains Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mountain-plain-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-plain-extended.webp) |

**Shared terrain:** `upland` (25..53); combined authored contribution `25..53` blocks relative to fluid height.

- **Overworld:** `minecraft:plains` identity; surface 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:short_dry_grass`, `minecraft:short_grass`, `minecraft:stone_button`, `minecraft:azure_bluet`, `minecraft:white_tulip`, `minecraft:dead_bush`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block: `minecraft:basalt`; 2 blocks: `minecraft:blackstone`; 1 block: `minecraft:blackstone`; ground cover `minecraft:crimson_roots`, `minecraft:polished_blackstone_button`, `minecraft:bone_block`, `minecraft:fire`.

### Mountain Plains Hills (`mountain/mplain-extended`)

This child-only biome is selected from `mountain/plains`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Mountain Plains Hills in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/mountain-mplain-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/mountain-mplain-extended.webp) | [![Mountain Plains Hills in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/mountain-mplain-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/mountain-mplain-extended.webp) |

**Shared terrain:** `upland` (25..53); combined authored contribution `25..53` blocks relative to fluid height.

- **Overworld:** `minecraft:plains` identity; surface 1 block: `minecraft:grass_block`; 2 blocks: `minecraft:dirt`; 1 block: `minecraft:dirt`, `minecraft:stone`; ground cover `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:orange_tulip`, `minecraft:red_tulip`, `minecraft:spruce_button`, `minecraft:bush`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block: `minecraft:basalt`; 2 blocks: `minecraft:blackstone`; 1 block: `minecraft:blackstone`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:polished_blackstone_button`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mountain/plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
