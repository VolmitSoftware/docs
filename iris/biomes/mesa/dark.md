---
title: "Biome Atlas — Mesa Dark"
description: "Iris biome atlas entry for mesa/dark in Overworld and Underworld"
published: true
date: 2026-12-24T16:25:00.000Z
tags: "iris, biome-atlas"
editor: markdown
dateCreated: 2026-08-27T00:00:00.000Z
---
`mesa/dark` is a directly selected land biome in the Overworld and Underworld packs. Overworld and Underworld use the same terrain with different materials, Minecraft biome identities, decorations, and ecology.

## Selection and weighting

The percentage is this biome's weighted share after Iris selects its region and the land role. Region distribution and selection noise still control world-scale coverage.

| Pack | Region | List occurrences | Rarity divisor | Combined raw weight | Effective land-list share |
|---|---|---:|---:|---:|---:|
| Overworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |
| Underworld | `hot` (Hot) | 1 | 1 | 1 | 5.83% |

Each repeated entry contributes another `1 / rarity` weight.

This biome also appears twice in [`mesa/mesa`](/iris/biomes/mesa/mesa) child list, where the repeated entries contribute `4` of `19` immediate child slots (21.05%). That child share is evaluated only after `mesa/mesa` wins root selection; it is separate from `mesa/dark` own direct `hot` region-list occurrence and conditional share above.

## Shared terrain

The terrain generators use `surfaceDetail: 0.5` to smooth small surface variations. See [Generators and noise](/iris/14-generators-noise).

Both packs use the same generator links: `highplains` (50..70), `mountain` (73..101); combined authored contribution `123..171` blocks relative to fluid height.

Biome identity scatter uses `SIMPLEX` noise in the Overworld configuration. Generator minima and maxima are contributions relative to each dimension fluid height; stacked links add together.

## 3D terrain

Overworld and Underworld share these `terrain3D` settings. Amplitude, feature scales, and crack dimensions use blocks.
The slope gate uses rise divided by horizontal distance. Strength reaches its configured value at the start slope plus the fade range.

| Biome | Treatment | Amplitude | Horizontal / vertical scale | Crack depth / width / scale | Slope start / fade | Density noise / Crack noise |
|---|---|---:|---|---|---|---|
| `mesa/dark` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.28 / 0.4 | `PERLIN` / `PERLIN` |
| `mesa/blue` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.28 / 0.4 | `PERLIN` / `PERLIN` |
| `mesa/cliffs` | Mesa | 42 | 160 / 44 | 5 / 2 / 392 | 0.28 / 0.38 | `PERLIN` / `PERLIN` |
| `mesa/green` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.28 / 0.4 | `PERLIN` / `PERLIN` |
| `mesa/red` | Mesa | 38 | 176 / 44 | 4 / 2 / 392 | 0.28 / 0.4 | `PERLIN` / `PERLIN` |

Mesa density uses unwarped Perlin noise in both packs.

The table lists each profile’s density and crack noise. Active deformation starts above fluid level plus 8 blocks and fades across 24 blocks of base elevation.
Each pack retains its own materials, decoration, objects, and ores. Floating islands keep their separate shape settings.

## Overworld treatment

- **Minecraft identity:** derivative `minecraft:windswept_savanna`; native-structure derivative `minecraft:eroded_badlands`; no custom or scatter identities.
- **Surface:** 2-3 block(s): `minecraft:terracotta`; 2-3 block(s): `minecraft:brown_terracotta`; 2-3 block(s): `minecraft:gray_terracotta`; 2-3 block(s): `minecraft:black_terracotta`; 2-3 block(s): `minecraft:gray_terracotta`; 2-3 block(s): `minecraft:brown_terracotta`. Wall palette: `minecraft:brown_terracotta`, `minecraft:gray_terracotta`, `minecraft:black_terracotta`.
- **Content:** 3 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:stone_button`, `minecraft:dead_bush`, `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:air`.

## Underworld treatment

- **Minecraft identity:** derivative `minecraft:basalt_deltas`; native-structure derivative `minecraft:basalt_deltas`; custom identities `underworld_mesa_dark_fb4fe10e`.
- **Surface:** 2-3 block(s): `minecraft:netherrack`; 2-3 block(s): `minecraft:soul_soil`; 2-3 block(s): `minecraft:polished_blackstone`; 2-3 block(s): `minecraft:blackstone`; 2-3 block(s): `minecraft:polished_blackstone`; 2-3 block(s): `minecraft:soul_soil`. Wall palette: `minecraft:soul_soil`, `minecraft:polished_blackstone`, `minecraft:blackstone`.
- **Content:** 4 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:polished_blackstone_button`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:air`.
- **Entity spawners:** `nether/surface/basalt-deltas`, `nether/cave`.

Underworld keeps the terrain links but uses its Nether derivative, materials, objects, and surface/cave spawners.

## Children

### Mesa Cliffs (`mesa/cliffs`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

**Shared terrain:** `mountain` (9..30), `plain-cliffs` (41..110); combined authored contribution `50..140` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 4-2 block(s): `minecraft:terracotta`; 2-3 block(s): `minecraft:brown_terracotta`; 2-3 block(s): `minecraft:gray_terracotta`; 2-3 block(s): `minecraft:black_terracotta`; 2-3 block(s): `minecraft:gray_terracotta`; 2-3 block(s): `minecraft:brown_terracotta`; 3 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:stone_button`, `minecraft:dead_bush`, `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:air`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 4-2 block(s): `minecraft:netherrack`; 2-3 block(s): `minecraft:soul_soil`; 2-3 block(s): `minecraft:polished_blackstone`; 2-3 block(s): `minecraft:blackstone`; 2-3 block(s): `minecraft:polished_blackstone`; 2-3 block(s): `minecraft:soul_soil`; 4 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:polished_blackstone_button`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:air`.

### Mesa Red (`mesa/red`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

**Shared terrain:** `highplains` (50..70), `mountain` (70..110); combined authored contribution `120..180` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 block(s): `minecraft:pink_terracotta`; 2-3 block(s): `minecraft:red_terracotta`; 2-3 block(s): `minecraft:terracotta`; 2-3 block(s): `minecraft:light_gray_terracotta`; 2-3 block(s): `minecraft:brown_terracotta`; 3 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:stone_button`, `minecraft:dead_bush`, `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:air`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 block(s): `minecraft:crimson_nylium`; 2-3 block(s): `minecraft:nether_bricks`; 2-3 block(s): `minecraft:netherrack`; 2-3 block(s): `minecraft:quartz_bricks`; 2-3 block(s): `minecraft:soul_soil`; 4 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:polished_blackstone_button`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:air`.

### Mesa Green (`mesa/green`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

**Shared terrain:** `highplains` (50..70), `mountain` (70..110); combined authored contribution `120..180` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 block(s): `minecraft:lime_terracotta`; 2-3 block(s): `minecraft:green_terracotta`; 2-3 block(s): `minecraft:terracotta`; 2-3 block(s): `minecraft:brown_terracotta`; 3 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:stone_button`, `minecraft:dead_bush`, `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:air`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 block(s): `minecraft:warped_nylium`; 2-3 block(s): `minecraft:warped_nylium`; 2-3 block(s): `minecraft:netherrack`; 2-3 block(s): `minecraft:soul_soil`; 4 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:polished_blackstone_button`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:air`.

### Mesa Blue (`mesa/blue`)

This child-only biome is selected from `mesa/dark`, not from a region list. Its rarity is `1`.
In that immediate child choice it contributes `1` of `5` slots (20.00%); later child hops are resolved separately.

**Shared terrain:** `highplains` (50..70), `mountain` (70..110); combined authored contribution `120..180` blocks relative to fluid height.

- **Overworld:** `minecraft:windswept_savanna` identity; surface 2-3 block(s): `minecraft:cyan_terracotta`; 2-3 block(s): `minecraft:blue_terracotta`; 2-3 block(s): `minecraft:light_blue_terracotta`; 2-3 block(s): `minecraft:magenta_terracotta`; 3 decorator rule(s) (2 shared snippet reference(s)) using `minecraft:stone_button`, `minecraft:dead_bush`, `minecraft:tall_dry_grass`, `minecraft:short_dry_grass`, `minecraft:air`.
- **Underworld:** `minecraft:basalt_deltas` identity; surface 2-3 block(s): `minecraft:warped_nylium`; 2-3 block(s): `minecraft:warped_wart_block`; 2-3 block(s): `minecraft:warped_wart_block`; 2-3 block(s): `minecraft:nether_wart_block`; 4 decorator rule(s) (3 shared snippet reference(s)) using `minecraft:polished_blackstone_button`, `minecraft:crimson_fungus`, `minecraft:fire`, `minecraft:air`.

## Floating variants

No floating child biomes are declared.

## Inspect in game

Run these in an Iris world and inspect freshly generated terrain:

```none
/iris find biome mesa/dark
/iris what biome
/iris what region
```

The first command locates the biome. The other commands confirm its load key and region at your position. Pack edits do not change existing chunks.
