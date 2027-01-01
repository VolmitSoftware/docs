---
title: "Biome Atlas — Savanna"
description: "Iris biome atlas entry for savanna/savanna in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`savanna/savanna` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Savanna in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-savanna.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-savanna.webp) | [![Savanna in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-savanna.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-savanna.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`prairie` makes level shelves with long low ridges. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `prairie` (8..34); combined authored contribution `8..34` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `savanna/savanna` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `savanna/cliff` | Cliff | 38 | 160 / 48 | 3 / 2.25 / 336 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |
| `savanna/cliff-extended` | Cliff | 44 | 192 / 48 | 5 / 2.25 / 336 | 0.2 / 1 | `NOWHERE` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:savanna`; native-structure derivative `minecraft:savanna`; custom identities `savanna_savanna`; underground scatter `minecraft:savanna`, `minecraft:desert`; sky scatter `minecraft:desert`, `minecraft:savanna`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:granite`; 3-5 blocks at slope >= 4.6: `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:coarse_dirt`, `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: `minecraft:stone`, `minecraft:andesite`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:tall_dry_grass`, `minecraft:tall_grass`, `minecraft:orange_tulip`, `minecraft:dandelion`, `minecraft:dead_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_savanna_savanna_45d027e0`.
- **Surface:** 3-5 blocks at slope >= 6.9: `minecraft:magma_block`; 3-5 blocks at slope >= 4.6: `minecraft:netherrack`, `minecraft:gravel`; 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `savanna/savanna` | Overworld | `#93BED9` | `#DFD8BA` | `#4F948F` | `#214C49` | `#CEC55E` | `#B8A13E` |
| `savanna/cliff` | Overworld | `#93BAD8` | `#E0D3B7` | `#518F91` | `#22494A` | `#C9B866` | `#B59843` |
| `savanna/cliff-extended` | Overworld | `#9CBDDC` | `#E1D8BD` | `#599491` | `#284C4A` | `#D3BD70` | `#BE9D4F` |
| `savanna/savanna` | Underworld | `#2E0C0B` | `#3B1614` | `#E86008` | `#751908` | `#6E3420` | `#8D5739` |
| `savanna/cliff` | Underworld | `#310509` | `#35120C` | `#EB6306` | `#661106` | `#793A1E` | `#813F2B` |
| `savanna/cliff-extended` | Underworld | `#2C0D0C` | `#3D1A0F` | `#E54608` | `#5F0E00` | `#7F3A23` | `#934F37` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `savanna/savanna` | Trees | `procedural/trees/savanna/umbrella-thorn`, `procedural/trees/savanna/young-umbrella-thorn` |
|  | Undergrowth | `procedural/undergrowth/savanna/thorn-parasol` |
|  | Rocks | `procedural/rocks/savanna/kopje`, `procedural/rocks/savanna/termite-mound` |
| `savanna/cliff` | Trees | `procedural/trees/savanna/cliff-fig`, `procedural/trees/savanna/leaning-cliff-fig` |
|  | Undergrowth | `procedural/undergrowth/hot/agave` |
|  | Rocks | `procedural/rocks/desert/hoodoos`, `procedural/rocks/desert/desert-stones` |
| `savanna/cliff-extended` | Trees | `procedural/trees/savanna/cliff-fig`, `procedural/trees/savanna/leaning-cliff-fig` |
|  | Undergrowth | `procedural/undergrowth/hot/tumbleweed` |
|  | Rocks | `procedural/rocks/desert/window-arch`, `procedural/rocks/desert/mushroom-rock` |

## Children

### Savanna Cliffs (`savanna/cliff`)

This child-only biome is selected from `savanna/savanna`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `2` slots (50.00%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Savanna Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/savanna-cliff.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-cliff.webp) | [![Savanna Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/savanna-cliff.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-cliff.webp) |

**Shared terrain:** `mesa` (10..70); combined authored contribution `10..70` blocks relative to fluid height. `mesa` makes flat steps with steep risers.

- **Overworld:** `minecraft:savanna` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:sandstone`, `minecraft:sand`; 3-5 blocks at slope >= 4.6: `minecraft:sand`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_dry_grass`, `minecraft:short_grass`, `minecraft:tall_dry_grass`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:dead_bush`, `minecraft:cactus`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:smooth_basalt`, `minecraft:netherrack`; 3-5 blocks at slope >= 4.6: `minecraft:netherrack`, `minecraft:gravel`; 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:crimson_stem`.

Direct-root children continue on their own pages: [`savanna/acacia-denmyre`](/iris/biomes/savanna/acacia-denmyre).

### Savanna Cliffs (`savanna/cliff-extended`)

This child-only biome is selected from `savanna/cliff`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `3` slots (33.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Savanna Cliffs in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/savanna-cliff-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/savanna-cliff-extended.webp) | [![Savanna Cliffs in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/savanna-cliff-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/savanna-cliff-extended.webp) |

**Shared terrain:** `mesa` (10..100); combined authored contribution `10..100` blocks relative to fluid height.

- **Overworld:** `minecraft:savanna` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:sandstone`, `minecraft:sand`; 3-5 blocks at slope >= 4.6: `minecraft:sand`, `minecraft:coarse_dirt`, `minecraft:gravel`; 1 block: `minecraft:grass_block`; 2-4 blocks: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:short_dry_grass`, `minecraft:short_grass`, `minecraft:tall_dry_grass`, `minecraft:bush`, `minecraft:leaf_litter`, `minecraft:dead_bush`, `minecraft:cactus`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 3-5 blocks at slope >= 6.9: `minecraft:smooth_basalt`, `minecraft:netherrack`; 3-5 blocks at slope >= 4.6: `minecraft:netherrack`, `minecraft:gravel`; 1 block: `minecraft:crimson_nylium`, `minecraft:netherrack`; 2-4 blocks: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:crimson_stem`.

Direct-root children continue on their own pages: [`savanna/acacia-denmyre`](/iris/biomes/savanna/acacia-denmyre).

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome savanna/savanna
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
