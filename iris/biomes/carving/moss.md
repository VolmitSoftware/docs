---
title: "Moss Galleries - Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/moss: five child caves with dripleaf pools, hanging gardens and mushroom grottos"
published: true
date: 2026-12-24T16:25:00.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-12-24T16:25:00.000Z
---

`carving/moss` is a direct cave root in the Overworld and Underworld packs. Six regions select it. Narrow galleries connect large halls, and five child biomes divide the halls into rooms with their own floor, pillars and plants.

Overworld builds the family from moss, rooted dirt and stone. Underworld keeps the same cave shapes and grows them from warped nylium, warped wart blocks and warped hyphae over blackstone and basalt.

## Children

- `carving/moss/dripleaf-pools` fills much of the floor with shallow pools and dripleaves.
- `carving/moss/pillar-forest` stands pillars 5 to 13 blocks thick in rooms up to 44 blocks high.
- `carving/moss/hanging-garden` hangs vines and leaves from the ceiling. Its Underworld version follows the crimson forest.
- `carving/moss/lantern-grotto` is a low room of moss and red fungi with shroomlights in the ceiling.
- `carving/moss/fallen-colossus` has the thickest pillars of the small rooms and rubble between them.

`carving/moss/overgrowth` appears only on pillars.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `moss` | `noise/shared/lush/overgrown-caverns` | `shapes/moss/galleries`, `shapes/moss/hall` |
| `moss/dripleaf-pools` | `noise/moss/shallow` | `shapes/moss/dripleaf-pools`, `shapes/moss/hall` |
| `moss/pillar-forest` | `noise/moss/shallow` | `shapes/moss/pillar-forest`, `shapes/moss/hall` |
| `moss/hanging-garden` | `noise/moss/shallow` | `shapes/moss/hanging-garden`, `shapes/moss/hall` |
| `moss/lantern-grotto` | `noise/moss/shallow` | `shapes/moss/lantern-grotto`, `shapes/moss/hall` |
| `moss/fallen-colossus` | `noise/moss/shallow` | `shapes/moss/fallen-colossus`, `shapes/moss/hall` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Shaped pillars follow a list of forms such as `HOURGLASS` or `ROOTED`.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/moss/galleries` | 3–6 × 4–7 | 36 × 17 | Shaped, thickness 3–6, spacing 18 |
| `shapes/moss/hall` | — | 220 × 96 | Shaped, thickness 9–22, spacing 36 |
| `shapes/moss/dripleaf-pools` | — | 88 × 30 | Shaped, thickness 4–8, spacing 23 |
| `shapes/moss/pillar-forest` | — | 88 × 44 | Shaped, thickness 5–13, spacing 19 |
| `shapes/moss/hanging-garden` | — | 66 × 42 | Shaped, thickness 4–10, spacing 17 |
| `shapes/moss/lantern-grotto` | — | 48 × 18 | Shaped, thickness 3–6, spacing 16 |
| `shapes/moss/fallen-colossus` | — | 86 × 36 | Shaped, thickness 8–15, spacing 26 |

On Bukkit, use `/iris goto cave shapes/moss/galleries` to visit this shape. Add `teleport=false` to print coordinates.

## Authored rooms

| Gallery ID | Layout | Biomes | World Y | Radius × height × length | Overworld blocks | Underworld blocks |
|---|---|---|---|---|---|---|
| `upside-down-garden` | `HANGING_GARDEN` | `carving/moss`, `carving/moss/hanging-garden` | `-98..0` | 29 × 31 × 113 | `minecraft:moss_block`, `minecraft:clay` | `minecraft:nether_wart_block`, `minecraft:netherrack` |
| `fallen-colossus` | `FALLEN_COLUMN` | `carving/moss`, `carving/moss/fallen-colossus` | `-154..-30` | 30 × 34 × 115 | `minecraft:mossy_cobblestone`, `minecraft:moss_block` | `minecraft:blackstone`, `minecraft:warped_wart_block` |
| `lantern-grottos` | `CENOTE` | `carving/moss/lantern-grotto` | `-110..-24` | 28 × 28 | `minecraft:moss_block` | `minecraft:warped_wart_block` |

`upside-down-garden` belongs to the Forests, Swamp and Tropical regions. `fallen-colossus` belongs to those three and to Estranged, Mushroom and Temperate. Both are dry. `lantern-grottos` has no region restriction and holds a basin three blocks deep, with water in Overworld and lava in Underworld. See [Authored Subterrain Features](/iris/15b-subterrain-features).

## Pools

A child inherits the [cave pool](/iris/36b-river-policy#cavepools) values it does not set. Pool density is the number of candidate sites per chunk. Overworld pools hold water and Underworld pools hold lava.

| Biome under `carving/` | Pool density | Pool area | Depth |
|---|---:|---|---:|
| `moss` | 0.8 | 16–260 | 3 |
| `moss/dripleaf-pools` | 8 | 18–700 | 2 |
| `moss/lantern-grotto` | 2.5 | 12–140 | 3 |

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/moss` uses `procedural/fungi/carving/moss-fungi`, `procedural/formations/carving/mossy-rubble`.
- **Both packs** · `carving/moss/dripleaf-pools` uses `procedural/crystals/carving/calcite-growth`.
- **Both packs** · `carving/moss/pillar-forest` uses `procedural/fungi/carving/moss-fungi`, `procedural/formations/carving/mossy-rubble`.
- **Both packs** · `carving/moss/hanging-garden` uses `procedural/formations/carving/mossy-rubble`, `procedural/fungi/carving/moss-fungi`.
- **Both packs** · `carving/moss/lantern-grotto` uses `procedural/fungi/carving/moss-fungi`, `procedural/fungi/carving/red-fungi`, `procedural/formations/carving/mossy-rubble`.
- **Both packs** · `carving/moss/fallen-colossus` uses `procedural/formations/carving/mossy-rubble`.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `estranged` | `carving/moss` | 500 | 2750 |
| `forests` | `carving/moss` | 550 | 1000 |
| `mushroom` | `carving/moss` | 200 | 1300 |
| `swamp` | `carving/moss` | 550 | 1400 |
| `temperate` | `carving/moss` | 500 | 2750 |
| `tropical` | `carving/moss` | 700 | 2750 |

The root selects its children with `snippet/style/cave-rooms`. It is also a child of [Jungle](/iris/biomes/carving/jungle) and [Swamp](/iris/biomes/carving/swamp).

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved or floating volume.

**Overworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `14`.

**Underworld carving.** Enabled local cave profile with declared vertical range `6..700`; sample step `2`; surface clearance `5`; surface breaking `enabled`; aquifers `disabled`; lava `allowed`; a minimum depth below surface of `14`.

The children use `noise/moss/shallow`, which has the same density settings from Y `282` upward in engine-local coordinates.

## Overworld treatment

Derivative `minecraft:lush_caves`; vanilla derivative `minecraft:lush_caves`. Primary cave palette: `minecraft:moss_block`, `minecraft:rooted_dirt`, `minecraft:stone`, `minecraft:mossy_cobblestone`, `minecraft:tuff`, `minecraft:andesite`. Decorator blocks: `minecraft:moss_carpet`, `minecraft:azalea`, `minecraft:flowering_azalea`, `minecraft:fern`, `minecraft:short_grass`, `minecraft:tall_grass`, `minecraft:large_fern`, `minecraft:glow_lichen`, `minecraft:hanging_roots`, `minecraft:cave_vines_plant`, `minecraft:spore_blossom`, `minecraft:vine`. Registered biome id: `overworld:moss_galleries`.

## Underworld treatment

Derivative `minecraft:warped_forest`; vanilla derivative `minecraft:warped_forest`. Primary cave palette: `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, `minecraft:blackstone`, `minecraft:basalt`, `minecraft:smooth_basalt`. Decorator blocks: `minecraft:nether_sprouts`, `minecraft:warped_fungus`, `minecraft:crimson_fungus`, `minecraft:warped_roots`, `minecraft:twisting_vines`, `minecraft:glow_lichen`, `minecraft:weeping_vines`, `minecraft:weeping_vines_plant`, `minecraft:shroomlight`. Registered biome id: `underworld:underworld_moss_galleries`.

## Ecology

Overworld inherits the native `minecraft:lush_caves` spawn table. Underworld inherits `minecraft:warped_forest`, and `carving/moss/hanging-garden` inherits `minecraft:crimson_forest`. In Underworld, `carving/moss/lantern-grotto` also uses the `carving/lantern-grotto` spawner for striders and endermen. It caps each chunk at four entities and allows one attempt per chunk every 45 seconds at light levels `0..15`. Minecraft controls population limits, light, placement and spawning conditions.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/moss/pillar-forest` | Child-only | Pillar Forest; `minecraft:moss_block`, `minecraft:podzol`, `minecraft:rooted_dirt`, `minecraft:tuff`, `minecraft:mossy_cobblestone`, and 2 more | Underworld Pillar Forest; `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, `minecraft:basalt`, and 2 more |
| `carving/moss/hanging-garden` | Child-only | Hanging Garden; `minecraft:moss_block`, `minecraft:grass_block`, `minecraft:rooted_dirt`, `minecraft:packed_mud`, `minecraft:mossy_cobblestone` | Underworld Hanging Garden; `minecraft:crimson_nylium`, `minecraft:netherrack`, `minecraft:nether_wart_block`, `minecraft:crimson_hyphae`, `minecraft:blackstone` |
| `carving/moss/lantern-grotto` | Child-only | Lantern Grotto; `minecraft:moss_block`, `minecraft:mud`, `minecraft:rooted_dirt`, `minecraft:packed_mud`, `minecraft:mossy_cobblestone` | Underworld Lantern Grotto; `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, `minecraft:blackstone` |
| `carving/moss/fallen-colossus` | Child-only | Fallen Colossus; `minecraft:moss_block`, `minecraft:mossy_cobblestone`, `minecraft:podzol`, `minecraft:stone`, `minecraft:andesite` | Underworld Fallen Colossus; `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:warped_wart_block`, `minecraft:blackstone`, `minecraft:smooth_basalt`, and 1 more |
| `carving/moss/dripleaf-pools` | Child-only | Dripleaf Pools; `minecraft:moss_block`, `minecraft:mud`, `minecraft:clay`, `minecraft:rooted_dirt`, `minecraft:calcite`, and 1 more | Underworld Dripleaf Pools; `minecraft:warped_nylium`, `minecraft:soul_soil`, `minecraft:smooth_basalt`, `minecraft:warped_wart_block`, `minecraft:warped_hyphae`, and 1 more |

`carving/moss/hanging-garden` also carves floating islands in [Magnetics Plains](/iris/biomes/magnetics/plains).

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave moss
/iris goto cave hanging-garden
/iris goto cave upside-down-garden radius=8192 teleport=false
/iris what biome
/iris edit biome carving/moss
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
