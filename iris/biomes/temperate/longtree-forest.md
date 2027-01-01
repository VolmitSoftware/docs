---
title: "Biome Atlas — Long tree forest"
description: "Iris biome atlas entry for temperate/longtree-forest in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`temperate/longtree-forest` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

| Overworld | Underworld |
|---|---|
| [![Long tree forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-longtree-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-longtree-forest.webp) | [![Long tree forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-longtree-forest.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-longtree-forest.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `temperate` (Temperate) | 1 | 7 | 0.1429 | 0.88% |
| Underworld | `temperate` (Temperate) | 1 | 7 | 0.1429 | 0.88% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`woodland` makes broad level shelves with soft hills on top. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `woodland` (7..29); combined authored contribution `7..29` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `temperate/longtree-forest` | Lowland | 10 | 192 / 24 | None | 1 / 1.6 | `SIMPLEX` / None |
| `temperate/longtree-forest-extended` | Forest | 30 | 280 / 36 | None | 1 / 1.6 | `SIMPLEX` / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:forest`; native-structure derivative `minecraft:forest`; custom identities `temperate_longtree_forest`.
- **Surface:** 1 block: `minecraft:moss_block`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`. Wall palette: none.
- **Ground cover:** `minecraft:fern`, `minecraft:large_fern`, `minecraft:short_grass`, `minecraft:moss_carpet`, `minecraft:lilac`, `minecraft:rose_bush`, `minecraft:bamboo`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:nether_wastes`; native-structure derivative `minecraft:nether_wastes`; custom identities `underworld_temperate_longtree_forest_7c38d192`.
- **Surface:** 1 block: `minecraft:nether_wart_block`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`. Wall palette: none.
- **Ground cover:** `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:crimson_stem`, `minecraft:fire`.
- **Entity spawners:** `nether/surface/nether-wastes`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Biome | Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|---|
| `temperate/longtree-forest` | Overworld | `#85B9D7` | `#B9D5DC` | `#3D8D9B` | `#11454D` | `#5DAC44` | `#5E992F` |
| `temperate/longtree-forest-extended` | Overworld | `#8FBCDC` | `#BFD8E1` | `#46929A` | `#17484D` | `#70B048` | `#6F9D35` |
| `temperate/longtree-forest` | Underworld | `#2D0704` | `#340F14` | `#EB5E0E` | `#691F03` | `#783525` | `#905736` |
| `temperate/longtree-forest-extended` | Underworld | `#290A07` | `#361114` | `#D46304` | `#781A08` | `#722D1C` | `#8B5034` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Biome | Kind | Objects |
|---|---|---|
| `temperate/longtree-forest` | Trees | `procedural/trees/temperate/long-tree`, `procedural/trees/temperate/young-long-tree` |
|  | Undergrowth | `procedural/undergrowth/temperate/mossy-log`, `procedural/undergrowth/temperate/bramble-thicket` |
|  | Rocks | `procedural/rocks/woodland/boulder-nest`, `procedural/rocks/woodland/fieldstones` |
| `temperate/longtree-forest-extended` | Trees | `procedural/trees/temperate/long-tree`, `procedural/trees/temperate/young-long-tree` |
|  | Undergrowth | `procedural/undergrowth/temperate/coppice-stool`, `procedural/undergrowth/temperate/windthrown-oak` |
|  | Rocks | `procedural/rocks/woodland/split-boulder`, `procedural/rocks/woodland/outcrop` |

## Children

### Long tree forest (`temperate/longtree-forest-extended`)

This child-only biome is selected from `temperate/longtree-forest`, not from a region list. Its rarity is `3`.
In that immediate child choice it contributes `5` of `6` slots (83.33%); later child hops are resolved separately.

| Overworld | Underworld |
|---|---|
| [![Long tree forest in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/small/temperate-longtree-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/temperate-longtree-forest-extended.webp) | [![Long tree forest in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/small/temperate-longtree-forest-extended.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/temperate-longtree-forest-extended.webp) |

**Shared terrain:** `woodland` (7..29), `old-hills` (0..96); combined authored contribution `7..125` blocks relative to fluid height. `old-hills` makes wide, smooth hills.

- **Overworld:** `minecraft:forest` identity; surface 1 block: `minecraft:moss_block`, `minecraft:grass_block`; 1 block: `minecraft:dirt`; 6-18 blocks: `minecraft:stone`, `minecraft:andesite`; ground cover `minecraft:fern`, `minecraft:large_fern`, `minecraft:short_grass`, `minecraft:moss_carpet`, `minecraft:lilac`, `minecraft:rose_bush`, `minecraft:bamboo`.
- **Underworld:** `minecraft:nether_wastes` identity; surface 1 block: `minecraft:nether_wart_block`, `minecraft:crimson_nylium`, `minecraft:netherrack`; 1 block: `minecraft:netherrack`; 6-18 blocks: `minecraft:netherrack`, `minecraft:basalt`; ground cover `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:nether_sprouts`, `minecraft:crimson_stem`, `minecraft:fire`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome temperate/longtree-forest
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
