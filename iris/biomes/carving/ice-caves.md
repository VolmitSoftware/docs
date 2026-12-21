---
title: "Ice Caves - Cave Biome"
description: "Paired Overworld and Underworld atlas entry for carving/ice-caves and its Ice Cave Hollows child"
published: true
date: 2026-12-21T00:52:24.458Z
tags: "iris, biome-atlas, cave"
editor: markdown
dateCreated: 2026-12-10T00:00:00.000Z
---

`carving/ice-caves` is a direct cave root in the Overworld and Underworld packs, with Ice Cave Hollows (`carving/ice-caves-hollows`) as its only child. Overworld builds it from packed ice, calcite, snow and blue ice with icicles and ice crystals. Underworld keeps the same cave geometry and swaps in soul soil, quartz, soul sand and bone.

Both packs disable standalone cave aquifers in this family. The shared cave profile still permits deep lava.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `ice-caves` | `noise/shared/frozen/shard-caverns` / `noise/shared/caverns/ice-fbm-y620` | `shapes/frozen/ice-caves` |
| `ice-caves-hollows` | `noise/shared/frozen/shard-caverns` / `noise/shared/caverns/ice-fbm-y620` | `shapes/frozen/ice-caves-hollows` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/frozen/ice-caves` | 5 × 7–9 | 38 × 24 | Variable, spacing 17 |
| `shapes/frozen/ice-caves-hollows` | 7–9 × 4 | 26 × 10 | Continuous, spacing 12 |

On Bukkit, use `/iris goto cave shapes/frozen/ice-caves` to visit this shape. Add `teleport=false` to print coordinates.

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/ice-caves-hollows` uses `procedural/formations/frozen/ice-caves-hanging-icefalls`, `procedural/formations/frozen/ice-caves-rising-icefalls`.
- **Both packs** · `carving/ice-caves` uses `procedural/formations/frozen/ice-caves-hanging-icefalls`, `procedural/formations/frozen/ice-caves-rising-icefalls`.

## Selection role and weight

Biome and region `rarity` values contribute relative weight as `1 / rarity`; slot fractions below show this key's entries in each region role list, not a whole-world probability.

| Pack | Role and regional slots | Declared biome rarity | Relative biome weight |
|------|-------------------------|-----------------------|-----------------------|
| Overworld | `frozen` (1/6 slots; region rarity 1, weight `1/1`); `tundra` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |
| Underworld | `frozen` (1/6 slots; region rarity 1, weight `1/1`); `tundra` (1/6 slots; region rarity 2, weight `1/2`) | `1` | `1/1` |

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

Derivative `minecraft:ice_caves`; vanilla derivative `minecraft:ice_caves`. The family uses Minecraft 26.4 blocks. On 26.1.2 through 26.3 the dimension's [`blockFallbacks`](/iris/11-dimensions#version-content-fallbacks-blockfallbacks) table turns icicles and ice crystals into air and brittle ice into ice.

| Surface | Ice Caves palette (weight) | Ice Cave Hollows palette (weight) |
|---|---|---|
| Walls | packed ice 7, calcite 3, snow block 2, blue ice 1 | calcite 6, packed ice 5, blue ice 2, snow block 1 |
| Floor top layer | snow block 5, packed ice 4, calcite 2 | packed ice 5, brittle ice 3, snow block 2, calcite 1 |
| Floor second layer | packed ice 6, calcite 3, stone 1 | packed ice 5, calcite 4, blue ice 1 |
| Ceiling | packed ice 7, blue ice 2, calcite 2 | calcite 6, packed ice 5, blue ice 2 |

Snow layers one to three deep cover snow, packed ice and calcite floors. Icicles hang singly, in pairs and in three- to four-block strands from the ceiling, and short icicles rise from the floor. Ice crystals grow on packed ice and blue ice. The hollows add a second ice crystal pass on calcite and blue ice.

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

The palettes keep the Overworld weights with these blocks in place. Nether sprouts and warped roots replace the snow layers. Bone blocks hang singly from the ceiling, and pairs, longer strands and floor spikes use polished basalt shafts with bone block tips. Soul fire replaces the floor ice crystals and shroomlight replaces the ceiling crystals. The hollows add soul fire on quartz and bone floors, with soul soil placed underneath so the fire stays lit.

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
| `ice/ice-crystal-ceiling-c0-015` | `soul/soul-crystal-ceiling-c0-015` | Ceiling | `0.015` | 1 block |
| Hollows inline crystal pass | Hollows inline soul fire pass | Floor | `0.03` | 1 block |

Procedural `chance` is a per-chunk placement roll; `density` is the number of attempts after that roll succeeds.

| Formation | Kind | Mode | Chance | Density | Authored size |
|---|---|---|---:|---:|---|
| `ice-caves-hanging-icefalls` | SPIRE | Ceiling hang | `0.125` | `1` | 4 to 9 blocks high, base 1 to 3 wide |
| `ice-caves-rising-icefalls` | SPIRE | Floor | `0.018` | `1` | 3 to 7 blocks high, base 1 to 2 wide |

The table gives the main cave rates. The low hollows omit the hanging icicle and bone spike decorators. Their `ice-caves-hollows` and `soul-caves-hollows` snippets set the hanging formation chance to `0.012` and the rising formation chance to `0.085`.

## Ores

Overworld adds ten ice-cave ore passes for coal, iron, copper, gold, redstone, lapis and diamond. Underworld has no ice-cave ore passes; its ores follow the vanilla Nether rules described on the [Underworld](/iris/biomes/underworld) page.

## Ecology

Overworld inherits the native `minecraft:ice_caves` spawn table, including frostbite. Underworld inherits the native `minecraft:soul_sand_valley` spawn table. Minecraft controls population limits, light, placement and spawning conditions.

## Child and floating variants

These variants are reached through the root; they are not additional regional slots.

| Key | Reachability | Overworld treatment | Underworld treatment |
|-----|--------------|---------------------|----------------------|
| `carving/ice-caves-hollows` | Child-only | Ice Cave Hollows; `minecraft:calcite`, `minecraft:packed_ice`, `minecraft:blue_ice`, `minecraft:brittle_ice`, `minecraft:snow_block` | Underworld Ice Cave Hollows; `minecraft:quartz_block`, `minecraft:soul_soil`, `minecraft:bone_block`, `minecraft:magma_block`, `minecraft:soul_sand` |

## Inspect it in game

Run these from a world generated by the relevant pack:

```none
/iris goto cave-biome carving/ice-caves
/iris goto cave-biome carving/ice-caves-hollows teleport=false
/iris what biome
/iris edit biome carving/ice-caves
```

On Bukkit, `goto cave-biome` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.
