---
title: "Ice Caves - Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/ice-caves and its Ice Cave Hollows child"
published: true
date: 2026-12-21T05:13:56.000Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-12-10T00:00:00.000Z
---

`carving/ice-caves` is a direct cave root in the Overworld and Underworld packs, with Ice Cave Hollows (`carving/ice-caves-hollows`) as its only child. Overworld builds it from packed ice, calcite, snow and blue ice with icicles and ice crystals. Underworld keeps the same cave geometry and swaps in soul soil, quartz, soul sand and bone.

Both packs disable standalone cave aquifers in this family. The shared cave profile still permits deep lava.

## Forest of Ice

Flared trunks surround a clearing. In the hollows, the middle of each support breaks away into two teeth.

Use `/iris goto cave forest-of-ice` on Bukkit. The [gallery](/iris/15b-subterrain-features#design-a-gallery) uses `ICE_FOREST` within world Y `-112..3`. Its secondary passages use `carving/ice-caves-hollows`. The structural block is `minecraft:packed_ice` in Overworld and `minecraft:basalt` in Underworld.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `ice-caves` | `noise/shared/frozen/shard-caverns` / `noise/shared/caverns/ice-fbm-y620` | `shapes/frozen/ice-caves` |
| `ice-caves-hollows` | `noise/shared/frozen/shard-caverns` / `noise/shared/caverns/ice-fbm-y620` | `shapes/frozen/ice-caves-hollows` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/frozen/ice-caves` | 4 × 7–9 | 38 × 24 | Continuous, thickness 6–8, spacing 9–15 |
| `shapes/frozen/ice-caves-hollows` | 5 × 4 | 26 × 10 | Variable, thickness 4–6, spacing 8–12 |

On Bukkit, use `/iris goto cave shapes/frozen/ice-caves` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/ice-caves-hollows` uses `procedural/formations/frozen/ice-caves-hanging-icefalls`, `procedural/formations/frozen/ice-caves-rising-icefalls`.
- **Both packs** · `carving/ice-caves` uses `procedural/formations/frozen/ice-caves-hanging-icefalls`, `procedural/formations/frozen/ice-caves-rising-icefalls`.

The `procedural/fungi/carving/rime-caps` recipe grows a two- to three-block stalk. Overworld uses snow with blue, packed and brittle ice caps. Underworld uses soul soil, warped blocks and shroomlight. The main cave rolls at `0.46` for three floor attempts and the hollows roll at `0.94` for six.

## Selection role and weight

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `frozen` | `carving/ice-caves` | 225 | 3686 |
| `frozen` | `carving/ice-caves-hollows` | 746 | 3686 |
| `tundra` | `carving/ice-caves` | 225 | 3686 |
| `tundra` | `carving/ice-caves-hollows` | 746 | 3686 |

The root selects its child with `SIMPLEX` noise at zoom `0.62` and child shrink factor `1.3`.

## Terrain and generator

No surface generator band is declared; this root supplies biome treatment to an already selected carved volume.

The two named noise profiles use the same density settings.

| Setting | Both packs |
|---|---|
| Declared vertical range | `6..620` |
| Base density | `FRACTAL_FBM_SIMPLEX`, zoom `0.74` |
| Sample step | `2` |
| Surface clearance | `7` |
| Surface breaking | Enabled |
| Aquifers | Disabled |
| Lava | Allowed |
| Minimum biome depth below surface | `12` |
| Minimum object depth below surface | `18` |

## Overworld treatment

Brittle ice can break through to hidden water beneath the floor. The [crevasse chance](/iris/13-biomes) per exposed brittle ice block is 0.055 in the main cave and 0.047 in the hollows. The shelf needs space for a connected pocket with solid sides and a solid bottom.

Derivative `minecraft:ice_caves`; vanilla derivative `minecraft:ice_caves`. The family uses Minecraft 26.4 blocks. The Overworld also allows native large icicles, icicle clusters, ice crystals and ice crevasses in eligible vanilla ice caves. On 26.1.2 through 26.3 the dimension's [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) table turns icicles and ice crystals into air and brittle ice into ice.

| Surface | Ice Caves palette (weight) | Ice Cave Hollows palette (weight) |
|---|---|---|
| Walls | packed ice 7, calcite 3, snow block 2, blue ice 1 | calcite 2, packed ice 5, blue ice 4, snow block 2 |
| Floor top layer | snow block 5, packed ice 4, brittle ice 3, calcite 2 | packed ice 4, brittle ice 3, brittle ice at age 1 with weight 1, snow block 3, blue ice 2 |
| Floor second layer | packed ice 6, calcite 3, stone 1 | packed ice 5, blue ice 3, calcite 2 |
| Ceiling | packed ice 7, blue ice 2, calcite 2 | calcite 6, packed ice 5, blue ice 2 |

Snow layers one to three deep cover snow, packed ice and calcite floors. In the main cave, icicles hang singly, in pairs and in three- to four-block strands from the ceiling, and short icicles rise from the floor. Ice crystals grow on packed ice and blue ice. The hollows have single hanging icicles and also grow crystals on calcite and blue ice. A separate floor pass on packed ice, blue ice and snow rolls at `0.062` in the main cave and `0.12` in the hollows.

Two procedural formations from `snippet/procedural-objects/frozen/ice-caves` add icefalls: hanging packed-ice spires capped with blue ice, and shorter rising packed-ice spires.

## Underworld treatment

Derivative `minecraft:soul_sand_valley`; vanilla derivative `minecraft:soul_sand_valley`. Every block in the family exists in Minecraft 26.1.2.

| Overworld block | Underworld block |
|---|---|
| Packed ice | Soul soil |
| Calcite | Quartz block |
| Snow block | Soul sand |
| Blue ice | Bone block |
| Brittle ice | Magma block |
| Stone | Blackstone |

Underworld uses its own palette weights. Nether sprouts and warped roots replace the snow layers. Bone blocks hang singly from the ceiling, and pairs, longer strands and floor spikes use polished basalt shafts with bone block tips. Soul fire replaces the floor ice crystals and shroomlight replaces the ceiling crystals. The hollows add soul fire on quartz and bone floors, with soul soil placed underneath so the fire stays lit.

`snippet/procedural-objects/frozen/soul-caves` keeps both icefall formations in soul soil, with bone block caps on the hanging spires.

Custom registered biome ids: `underworld_carving_ice_caves_ab143b9b` and `underworld_carving_ice_caves_hollows_fd19729e`. Both use white ash particles and a dark teal fog.

## Decoration settings

Decorator `chance` controls the scatter rate with `STATIC` and acts as a noise threshold with `SIMPLEX`. Support, clearance and the decorator whitelist still limit placement.

| Overworld decorator | Underworld decorator | Surface | Chance | Height |
|---|---|---|---:|---|
| `ice/snow-layers-cave-c0-3` | `soul/soul-layers-cave-c0-3` | Floor | `0.3` (`SIMPLEX`, zoom `4`) | 1 block |
| `ice/icicle-hanging-c0-1` | `soul/bone-spike-hanging-c0-1` | Ceiling | `0.1` | 1 block |
| `ice/icicle-hanging-pair-c0-06` | `soul/bone-spike-hanging-pair-c0-06` | Ceiling | `0.06` | 2 blocks |
| `ice/icicle-hanging-long-c0-025` | `soul/bone-spike-hanging-long-c0-025` | Ceiling | `0.025` | 3 to 4 blocks |
| `ice/icicle-rising-c0-02` | `soul/bone-spike-rising-c0-02` | Floor | `0.02` | 1 to 2 blocks |
| `ice/ice-crystal-floor-c0-02` | `soul/soul-crystal-floor-c0-02` | Floor | `0.02` | 1 block |
| `ice/crystal-canopy` | `soul/soul-crystal-ceiling-c0-015` | Ceiling | Overworld `0.055`, Underworld `0.015` | 1 block |
| Hollows inline crystal pass | Hollows inline soul fire pass | Floor | `0.03` | 1 block |

Procedural `chance` is a per-chunk placement roll; `density` is the number of attempts after that roll succeeds.

| Formation | Kind | Mode | Chance | Density | Authored size |
|---|---|---|---:|---:|---|
| `ice-caves-hanging-icefalls` | SPIRE | Ceiling hang | `0.125` | `1` | 4 to 9 blocks high, base 1 to 3 wide |
| `ice-caves-rising-icefalls` | SPIRE | Floor | `0.018` | `1` | 3 to 7 blocks high, base 1 to 2 wide |

The table gives the main cave rates. Overworld hollows use only the single hanging icicle decorator. Underworld hollows omit hanging bone spikes. Their `ice-caves-hollows` and `soul-caves-hollows` snippets set the hanging formation chance to `0.012` and the rising formation chance to `0.085`.

## Ores

Overworld adds ten ice-cave ore passes for coal, iron, copper, gold, redstone, lapis and diamond. Underworld has no ice-cave ore passes; its ores follow the vanilla Nether rules described on the [Underworld](/iris/biomes/underworld) page.

## Ecology

Overworld inherits the native `minecraft:ice_caves` spawn table, including frostbite. Underworld inherits the native `minecraft:soul_sand_valley` spawn table. Minecraft controls population limits, light, placement and spawning conditions.

## Child and floating variants

The region can also select the child directly.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/ice-caves-hollows` | Regional and child | Ice Cave Hollows; `minecraft:calcite`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:brittle_ice`, `minecraft:snow_block` | Underworld Ice Cave Hollows; `minecraft:quartz_block`, `minecraft:soul_soil`, `minecraft:bone_block`, `minecraft:magma_block`, `minecraft:soul_sand` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave ice-caves
/iris goto cave ice-caves-hollows teleport=false
/iris what biome
/iris edit biome carving/ice-caves
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
