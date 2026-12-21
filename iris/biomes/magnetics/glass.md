---
title: "Biome Atlas — Magnetics Glass"
description: "Iris biome atlas entry for magnetics/glass in Overworld and Underworld"
published: true
date: 2026-12-20T21:00:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`magnetics/glass` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `magnetics/glass-shard` uses `procedural/formations/magnetics/glacial-needle`, `procedural/formations/magnetics/glacial-leaning-lance`, `procedural/formations/magnetics/glacial-shard-fan`.
- **Overworld** · `magnetics/glass` uses `procedural/formations/magnetics/glacial-needle-magical-glass-spikes-surface`, `procedural/formations/magnetics/glacial-leaning-lance-magical-glass-spikes-surface`, `procedural/formations/magnetics/glacial-shard-fan-magical-glass-spikes-surface`.
- **Underworld** · `magnetics/glass` uses `procedural/formations/magnetics/glacial-needle-magical-glowstone-spikes-surface`, `procedural/formations/magnetics/glacial-leaning-lance-magical-glowstone-spikes-surface`, `procedural/formations/magnetics/glacial-shard-fan-magical-glowstone-spikes-surface`.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |
| Underworld | `magnetics` (The Magnetics) | 1 | 1 | 1 | 16.67% |

Each repeated entry contributes another `1 / rarity` weight.

## Shared terrain

The terrain generators use `surfaceDetail: 0.5` to smooth small surface variations. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `magnetics/glass` (-3..16); combined authored contribution `-3..16` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the full slope.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / full | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `magnetics/glass` | Magnetic | 24 | 224 / 24 | None | 0.18 / 0.5 | `HEXAGON` / None |
| `magnetics/glass-shard` | Protected | 0 | None | None | None | None / None |

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

- `magnetics/glass-shard`: This floating-only child uses only its floating-island geometry.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:meadow`; native-structure derivative `minecraft:meadow`; no custom or scatter identities.
- **Surface:** 1 block(s): `minecraft:calcite`, `minecraft:smooth_quartz`; 1-3 block(s): `minecraft:quartz_block`, `minecraft:smooth_quartz`, `minecraft:calcite`; 3-6 block(s): `minecraft:calcite`, `minecraft:andesite`, `minecraft:stone`; 6-16 block(s): `minecraft:stone`, `minecraft:andesite`, `minecraft:calcite`, `minecraft:deepslate`. Wall palette: `minecraft:calcite`, `minecraft:smooth_quartz`, `minecraft:quartz_block`, `minecraft:andesite`.
- **Content:** 2 object placement rule(s) drawing from 10 object key(s), including `clutter/amethyst-cluster1`, `clutter/amethyst-cluster2`, `clutter/amethyst-cluster3`, `clutter/amethyst-cluster4`, `clutter/amethyst-cluster5`, `clutter/stoneboulder1`, `clutter/stoneboulder2`, and 3 more. 1 decorator rule(s) using `minecraft:amethyst_cluster`, `minecraft:small_amethyst_bud`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_magnetics_glass_670bb5e0`.
- **Surface:** 1 block(s): `minecraft:blackstone`, `minecraft:smooth_quartz`; 1-3 block(s): `minecraft:quartz_block`, `minecraft:smooth_quartz`, `minecraft:blackstone`; 3-6 block(s): `minecraft:blackstone`, `minecraft:basalt`; 6-16 block(s): `minecraft:blackstone`, `minecraft:basalt`. Wall palette: `minecraft:blackstone`, `minecraft:smooth_quartz`, `minecraft:quartz_block`, `minecraft:basalt`.
- **Content:** 2 object placement rule(s) drawing from 10 object key(s), including `underworld/basalt/clutter/amethyst-cluster1`, `underworld/basalt/clutter/amethyst-cluster2`, `underworld/basalt/clutter/amethyst-cluster3`, `underworld/basalt/clutter/amethyst-cluster4`, `underworld/basalt/clutter/amethyst-cluster5`, `underworld/basalt/clutter/stoneboulder1`, `underworld/basalt/clutter/stoneboulder2`, and 3 more. 2 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:crying_obsidian`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

No ordinary child biomes are declared.

## Floating variants

- **Overworld: `magnetics/glass-shard`:** rarity `1`, altitude `125..175` blocks above the surface, top mode `NOISE`, maximum thickness `76`, carving biome `carving/amethyst-child`; decorators inherit and objects do not inherit.
- **Underworld: `magnetics/glass-shard`:** rarity `1`, altitude `125..175` blocks above the surface, top mode `NOISE`, maximum thickness `76`, carving biome `carving/amethyst-child`; decorators inherit and objects do not inherit.

Overworld places all five amethyst clutter objects on glass-shard islands at native block size (`objectShrinkFactor: 1.0`). Each bud and cluster retains its adjacent amethyst support block.

### Magnetics Glass Shard (`magnetics/glass-shard`)

This biome is reached as a floating-island target, not from a region list. Its rarity is `1`.

**Shared terrain:** `plain` (0..8); combined authored contribution `0..8` blocks relative to fluid height.

- **Overworld:** `minecraft:plains` identity; surface 1 block(s): `minecraft:light_blue_stained_glass`; 1-3 block(s): `minecraft:glass`, `minecraft:light_blue_stained_glass`; 3-5 block(s): `minecraft:tinted_glass`, `minecraft:glass`; 5-12 block(s): `minecraft:glass`, `minecraft:light_blue_stained_glass`, `minecraft:tinted_glass`; 1 object placement rule(s) drawing from 5 object key(s), including `clutter/amethyst-cluster1`, `clutter/amethyst-cluster2`, `clutter/amethyst-cluster3`, `clutter/amethyst-cluster4`, `clutter/amethyst-cluster5`. 1 decorator rule(s) using `minecraft:amethyst_cluster`, `minecraft:large_amethyst_bud`, `minecraft:medium_amethyst_bud`, `minecraft:small_amethyst_bud`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 1 block(s): `minecraft:glowstone`; 1-3 block(s): `minecraft:crying_obsidian`, `minecraft:glowstone`; 3-5 block(s): `minecraft:crying_obsidian`; 5-12 block(s): `minecraft:crying_obsidian`, `minecraft:glowstone`; 1 object placement rule(s) drawing from 5 object key(s), including `underworld/basalt/clutter/amethyst-cluster1`, `underworld/basalt/clutter/amethyst-cluster2`, `underworld/basalt/clutter/amethyst-cluster3`, `underworld/basalt/clutter/amethyst-cluster4`, `underworld/basalt/clutter/amethyst-cluster5`. 2 decorator rule(s) (1 shared snippet reference(s)) using `minecraft:crying_obsidian`.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome magnetics/glass
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
