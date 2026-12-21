---
title: "Biome Atlas — Hilly Plains"
description: "Iris biome atlas entry for frozen/fields/hilly-plains in Overworld and Underworld"
published: true
date: 2026-12-20T21:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`frozen/fields/hilly-plains` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

Both packs use matching compact crooked spires, drift boulders, shard fans, frost blooms, and sprigs. Placement chances, variant seeds, dimensions, and support settings match. Large formations use continuous organic supports with a 96-block terrain scan. Underworld uses soul soil and bone for these forms.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Overworld** · `frozen/fields/hilly-plains` uses `procedural/formations/frozen/glacial-iceberg-magical-ice-surface`, `procedural/formations/frozen/glacial-fissure-magical-ice-surface`, `procedural/formations/frozen/glacial-spiral-magical-ice-surface`, `procedural/formations/frozen/glacial-overhang-magical-ice-surface`, `procedural/formations/frozen/glacial-arch-magical-ice-surface`, `procedural/formations/frozen/glacial-crooked-spire-magical-ice-surface`, `procedural/formations/frozen/glacial-drift`, `procedural/formations/frozen/glacial-shard-fan-magical-ice-surface`, `procedural/crystals/frozen/glacial-frost-bloom`, `procedural/crystals/frozen/glacial-frost-sprigs`.
- **Underworld** · `frozen/fields/hilly-plains` uses `procedural/formations/frozen/glacial-iceberg-magical-soul-surface`, `procedural/formations/frozen/glacial-fissure-magical-soul-surface`, `procedural/formations/frozen/glacial-spiral-magical-soul-surface`, `procedural/formations/frozen/glacial-overhang-magical-soul-surface`, `procedural/formations/frozen/glacial-arch-magical-soul-surface`, `procedural/formations/frozen/glacial-crooked-spire-magical-soul-surface`, `procedural/formations/frozen/glacial-drift-magical-soul-surface`, `procedural/formations/frozen/glacial-shard-fan-magical-soul-surface`, `procedural/crystals/frozen/glacial-frost-bloom-magical-soul-surface`, `procedural/crystals/frozen/glacial-frost-sprigs-magical-soul-surface`.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |
| Underworld | `frozen` (Frozen) | 1 | 1 | 1 | 5.69% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

The terrain generators use `surfaceDetail: 0.5` to smooth small surface variations. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `prototype/rivers` (-5..10); combined authored contribution `-5..10` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `frozen/fields/hilly-plains` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `frozen/fields/hilly-plains`: Low river-shaped terrain keeps its height-based channels.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:snowy_plains`; native-structure derivative `minecraft:snowy_plains`; custom identities `winter_mountain_forest1`, `winter_mountain_forest2`, `winter_mountain_forest3`.
- **Surface:** 1 block(s) at slope 0-3.3: `minecraft:snow_block`; 3 block(s) at slope 0-3: `minecraft:dirt`; 3 block(s) at slope 0-3: `minecraft:dirt`, `minecraft:stone`. Wall palette: `minecraft:stone`, `minecraft:andesite`, `minecraft:gravel`.
- **Content:** 1 object placement rule(s) drawing from 3 object key(s), including `clutter/sbush1`, `clutter/sbush2`, `clutter/sbush3`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:soul_sand_valley`; native-structure derivative `minecraft:soul_sand_valley`; custom identities `underworld_frozen_fields_hilly_plains_85504a5f`.
- **Surface:** 1 block(s) at slope 0-3.3: `minecraft:soul_soil`; 3 block(s) at slope 0-3: `minecraft:soul_soil`; 3 block(s) at slope 0-3: `minecraft:soul_soil`, `minecraft:basalt`. Wall palette: `minecraft:basalt`, `minecraft:soul_sand`.
- **Content:** 1 object placement rule(s) drawing from 3 object key(s), including `underworld/soul/clutter/sbush1`, `underworld/soul/clutter/sbush2`, `underworld/soul/clutter/sbush3`. 1 decorator rule(s) (1 shared snippet reference(s)).
- **Entity spawners:** `nether/surface/soul-sand-valley`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

No ordinary child biomes are declared.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome frozen/fields/hilly-plains
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
