---
title: "Biome Atlas — Taxodium Stand"
description: "Iris biome atlas entry for estranged/taxodium in Overworld and Underworld"
published: true
date: 2026-12-28T00:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/taxodium` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/surface/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack.

| Overworld | Underworld |
|---|---|
| [![Taxodium Stand in the Overworld pack](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-taxodium.webp)](https://media.volmitsoftware.com/iris-assets/biomes/overworld/estranged-taxodium.webp) | [![Taxodium Stand in the Underworld pack](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-taxodium.webp)](https://media.volmitsoftware.com/iris-assets/biomes/underworld/estranged-taxodium.webp) |

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |
| Underworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

`fen` makes level shelves with small soft mounds. `rare-hills` adds a few steep hills on otherwise level ground. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `fen` (5..15), `rare-hills` (0..36); combined authored contribution `5..51` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/taxodium` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `estranged/taxodium`: Wetland floors and tree supports keep their height-based terrain.

The procedural trees use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to five blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:savanna`; native-structure derivative `minecraft:savanna`; custom identities `estranged_taxodium`.
- **Surface:** 1 block: `minecraft:grass_block`, `minecraft:coarse_dirt`, `minecraft:gravel`, `minecraft:podzol`; 2-3 blocks: `minecraft:dirt`, `minecraft:coarse_dirt`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:cobblestone`.
- **Ground cover:** `minecraft:short_grass`, `minecraft:short_dry_grass`, `minecraft:leaf_litter`, `minecraft:dead_bush`, `minecraft:bush`, `minecraft:brown_mushroom`, `minecraft:firefly_bush`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_taxodium_218d7d2e`.
- **Surface:** 1 block: `minecraft:warped_nylium`, `minecraft:netherrack`, `minecraft:gravel`; 2-3 blocks: `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:basalt`, `minecraft:blackstone`.
- **Ground cover:** `minecraft:nether_sprouts`, `minecraft:crimson_roots`, `minecraft:crimson_fungus`, `minecraft:brown_mushroom`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Colors

The `customDerivitives` of each [biome file](/iris/13-biomes) set these colors.

| Pack | Sky | Fog | Water | Water fog | Grass | Foliage |
|---|---|---|---|---|---|---|
| Overworld | `#CCB19F` | `#E1CEB5` | `#766747` | `#39301A` | `#9A8B52` | `#8C7B4A` |
| Underworld | `#052021` | `#250818` | `#2E887E` | `#0A504A` | `#2F8985` | `#358F8D` |

## Procedural objects

Both packs place these [procedural objects](/iris/17-procedural-objects) under the same keys, each in its own blocks.

| Kind | Objects |
|---|---|
| Trees | `procedural/trees/estranged/taxodium` |
| Undergrowth | `procedural/undergrowth/swamp/cypress-knees` |
| Rocks | `procedural/rocks/woodland/river-stones` |
| Ground | `procedural/ground/gravel-patch` |

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/taxodium
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
