---
title: "Biome Atlas — Pallid Necropolis"
description: "Iris biome atlas entry for estranged/pallid-necropolis in Overworld and Underworld"
published: true
date: 2026-12-20T21:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`estranged/pallid-necropolis` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

The Estranged region adds Frostspar in caves through `procedural/crystals/regions/frostspar`. A central quartz shard rises between smaller tilted shards. The Overworld base is calcite. Underworld uses netherrack and can add crying obsidian at the tips.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `estranged/pallid-necropolis` uses `procedural/trees/estranged/pallid-willow`, `procedural/trees/estranged/pallid-spindle`, `procedural/ruins/estranged/pallid-marker`, `procedural/formations/estranged/ossuary-spire`.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |
| Underworld | `estranged` (Estranged) | 1 | 4 | 0.25 | 5.28% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

The terrain generators use `surfaceDetail: 0.5` to smooth small surface variations. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `smooth-dunes` (8..20), `vascular-cracked-cliffs` (2..28), `spikes` (0..14); combined authored contribution `10..62` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `estranged/pallid-necropolis` | Sculptural | 38 | 256 / 34 | 8 / 2.25 / 392 | 0.16 / 0.46 | `IRIS_HALF` / `SIMPLEX` |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

The named tree recipes use `heartwood` for ground contact and `crown` for foliage. Roots can extend up to three blocks to meet the terrain.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:dark_forest`; native-structure derivative `minecraft:pale_garden`; custom identities `estranged_pallid_necropolis`.
- **Surface:** 1 block(s): `minecraft:pale_moss_block`, `minecraft:calcite`, `minecraft:diorite`, `minecraft:bone_block`; 2-5 block(s): `minecraft:calcite`, `minecraft:diorite`, `minecraft:rooted_dirt`; 8-20 block(s): `minecraft:tuff`, `minecraft:calcite`, `minecraft:stone`. Wall palette: `minecraft:calcite`, `minecraft:diorite`, `minecraft:tuff`, `minecraft:bone_block`.
- **Content:** 2 object placement rule(s) drawing from 2 object key(s), including `clutter/grave1`, `clutter/genericgrave1`. 2 decorator rule(s) using `minecraft:pale_moss_carpet`, `minecraft:air`, `minecraft:closed_eyeblossom`, `minecraft:open_eyeblossom`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:warped_forest`; native-structure derivative `minecraft:warped_forest`; custom identities `underworld_estranged_pallid_necropolis_8bcbe4bc`.
- **Surface:** 1 block(s): `minecraft:warped_wart_block`, `minecraft:netherrack`, `minecraft:quartz_block`, `minecraft:bone_block`; 2-5 block(s): `minecraft:netherrack`, `minecraft:quartz_block`; 8-20 block(s): `minecraft:netherrack`. Wall palette: `minecraft:netherrack`, `minecraft:quartz_block`, `minecraft:bone_block`.
- **Content:** 2 object placement rule(s) drawing from 2 object key(s), including `underworld/warped/clutter/grave1`, `underworld/warped/clutter/genericgrave1`. 3 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:nether_sprouts`, `minecraft:air`, `minecraft:warped_roots`.
- **Entity spawners:** `nether/surface/warped-forest`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome estranged/pallid-necropolis
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
