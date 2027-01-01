---
title: "Biome Atlas — Cherry Grove"
description: "Iris biome atlas entry for vanilla/cherry_grove in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`vanilla/cherry_grove` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Cherry Grove in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-cherry_grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/vanilla-cherry_grove.webp) | [![Cherry Grove in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-cherry_grove.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/vanilla-cherry_grove.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |
| Underworld | `temperate` (Temperate) | 1 | 1 | 1 | 6.15% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`dales` makes wide bowls with level floors and soft rims. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `dales` (7..52); combined authored contribution `7..52` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `vanilla/cherry_grove` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `magnetics/glass-shard` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `magnetics/glass-shard`: This floating-only child uses only its floating-island geometry.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:cherry_grove`; native-structure derivative `minecraft:cherry_grove`; custom identities `vanilla_cherry_grove`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:calcite`, `minecraft:smooth_quartz`; 1-3 blocks: `minecraft:quartz_block`, `minecraft:smooth_quartz`, `minecraft:calcite`; 3-6 blocks: `minecraft:calcite`, `minecraft:andesite`, `minecraft:stone`; 6-16 blocks: `minecraft:stone`, `minecraft:andesite`, `minecraft:calcite`, `minecraft:deepslate`. Wall palette: `minecraft:calcite`, `minecraft:smooth_quartz`, `minecraft:quartz_block`, `minecraft:andesite`.
- **Ground cover:** `minecraft:pink_petals`, `minecraft:short_grass`, `minecraft:amethyst_cluster`, `minecraft:small_amethyst_bud`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_vanilla_cherry_grove_bf20030b`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:basalt`, `minecraft:smooth_quartz`; 1-3 blocks: `minecraft:quartz_block`, `minecraft:smooth_quartz`, `minecraft:basalt`; 3-6 blocks: `minecraft:basalt`; 6-16 blocks: `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:smooth_quartz`, `minecraft:quartz_block`.
- **Ground cover:** `minecraft:warped_roots`, `minecraft:warped_fungus`, `minecraft:nether_sprouts`, `minecraft:glowstone`.
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `vanilla/cherry_grove` | Overworld | `#A8C1F2` | `#EFDAE7` | `#5DB7EF` | `#2C7096` | `#B6DB61` | `#A6CC5A` |
| `magnetics/glass-shard` | Overworld | `#95C4E7` | `#BCDDF2` | `#64B3D9` | `#205972` | `#8FC1CB` | `#79AEBD` |
| `vanilla/cherry_grove` | Underworld | `#10161A` | `#244E48` | `#528488` | `#223940` | `#5E6C71` | `#819699` |
| `magnetics/glass-shard` | Underworld | `#161313` | `#47657C` | `#A84C0C` | `#4D190E` | `#5F524E` | `#645C58` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `vanilla/cherry_grove` | Trees | `procedural/trees/vanilla/grove-cherry` |
|  | Rocks | `procedural/rocks/chalk/needles` |
|  | Formations | `procedural/formations/glass/glass-needle`, `procedural/formations/glass/leaning-glass-lance`, `procedural/formations/glass/glass-shard-fan` |
|  | Crystals | `procedural/crystals/geodes/geode`, `procedural/crystals/geodes/rose-quartz-seam`, `procedural/crystals/geodes/amethyst-shards` |
| `magnetics/glass-shard` | Formations | `procedural/formations/glass/large-glass-needle`, `procedural/formations/glass/large-leaning-glass-lance`, `procedural/formations/glass/large-glass-shard-fan` |
|  | Crystals | `procedural/crystals/surface/amethyst-cluster`; `procedural/crystals/geodes/amethyst-shards`, `procedural/crystals/geodes/great-geode` |
| `vanilla/cherry_grove` islands | Crystals | `procedural/crystals/surface/amethyst-cluster`; `procedural/crystals/geodes/amethyst-shards` |

## Children

No ordinary child biomes are declared.

## Floating variants

- **Overworld: `magnetics/glass-shard`:** rarity `1`, altitude `125..175` blocks above the surface, top mode `NOISE`, maximum thickness `40`, carving biome `carving/amethyst-child`; decorators inherit and objects do not inherit.
- **Underworld: `magnetics/glass-shard`:** rarity `1`, altitude `125..175` blocks above the surface, top mode `NOISE`, maximum thickness `40`, carving biome `carving/amethyst-child`; decorators inherit and objects do not inherit.

Amethyst clusters and shards grow on top of the glass-shard islands at their full size (`objectShrinkFactor: 1.0`) in both packs.

### Magnetics Glass Shard (`magnetics/glass-shard`)

This biome is reached as a floating-island target, not from a region list. Its rarity is `1`.

**Shared terrain:** `plain` (0..8); combined authored contribution `0..8` blocks relative to fluid height. `plain` makes broad level shelves joined by gentle ramps.

- **Overworld:** `minecraft:plains` identity; surface 1 block: `minecraft:light_blue_stained_glass`; 1-3 blocks: `minecraft:glass`, `minecraft:light_blue_stained_glass`; 3-5 blocks: `minecraft:tinted_glass`, `minecraft:glass`; 5-12 blocks: `minecraft:glass`, `minecraft:light_blue_stained_glass`, `minecraft:tinted_glass`; ground cover `minecraft:amethyst_cluster`, `minecraft:large_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:small_amethyst_bud`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block: `minecraft:glowstone`; 1-3 blocks: `minecraft:crying_obsidian`, `minecraft:glowstone`; 3-5 blocks: `minecraft:crying_obsidian`; 5-12 blocks: `minecraft:crying_obsidian`, `minecraft:glowstone`; ground cover `minecraft:crying_obsidian`.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome vanilla/cherry_grove
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
