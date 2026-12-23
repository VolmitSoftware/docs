---
title: "Sulfur Galleries — Cave Biome"
description: "Sulfur Galleries and Sulfur Hollows, with sulfur pools, banded spires, short mineral drips and native cube ecology"
published: true
date: 2026-12-21T04:15:19.000Z
tags: "iris, biome-atlas, cave, sulfur"
editor: markdown
dateCreated: 2026-09-03T00:00:00.000Z
---

`carving/sulfur` is a regional cave root in the Overworld and Underworld packs, with `carving/sulfur-hollows` as its child. Both require Minecraft 26.2.

Overworld permits aquifers in both sulfur noise profiles. The shaped passages allow floor-supported water up to Y `-48` at least 18 blocks below the surface. Deep lava has its own level. Underworld uses lava pools. The dimension-selected mineral chamber has a lava basin in both packs.

## Named caves

Open the [cave designs](/iris/15-caves-carving) under `caves/`. Paired values list Overworld first and Underworld second.

| Biome under `carving/` | Noise profile | Additional shapes |
|---|---|---|
| `sulfur` | `noise/biomes/carving/sulfur` | `shapes/volcanic/sulfur-galleries` |
| `sulfur-hollows` | `noise/biomes/carving/sulfur-hollows` | `shapes/volcanic/sulfur-hollows` |

Tunnel width and height, chamber size and height, and approximate pillar spacing are in blocks. Variable pillars can lean or break off.

| Shape | Tunnel | Chamber | Pillars |
|---|---|---|---|
| `shapes/volcanic/sulfur-galleries` | 5–7 × 5 | 33 × 15 | Continuous, spacing 16 |
| `shapes/volcanic/sulfur-hollows` | 4 × 4 | 18 × 12 | Variable, spacing 10 |

## Procedural objects

Use the [named recipe](/iris/17-procedural-objects) in the corresponding pack to change a shape. Edit the placement in the biome or region to change its frequency.

- **Both packs** · `carving/sulfur-hollows` uses `procedural/formations/carving/sulfur-hollows-banded-spires`, `procedural/formations/carving/sulfur-hollows-hanging-mineral-drips`.
- **Both packs** · `carving/sulfur` uses `procedural/formations/carving/sulfur-banded-spires`, `procedural/formations/carving/sulfur-hanging-mineral-drips`.

## Selection and shape

Both packs use the same [regional cave weights](/iris/12-regions). Each weight sets the width of a range in the regional noise selector. Noise values cluster near the middle, so the share of the range differs from the share of caves in a world.

| Region | Cave key | Weight | Total in region |
|---|---|---:|---:|
| `estranged` | `carving/sulfur` | 225 | 3686 |
| `estranged` | `carving/sulfur-hollows` | 746 | 3686 |
| `hot` | `carving/sulfur` | 92 | 3401 |
| `hot` | `carving/sulfur-hollows` | 624 | 3401 |
| `temperate` | `carving/sulfur` | 225 | 3686 |
| `temperate` | `carving/sulfur-hollows` | 746 | 3686 |
| `tropical` | `carving/sulfur` | 230 | 3770 |
| `tropical` | `carving/sulfur-hollows` | 763 | 3770 | The root has one child selected with Simplex noise at zoom `0.62` and shrink factor `1.3`.

The `sulfur-colonnades` dimension feature also selects this root independently of regional cave slots. It places an irregular chamber within radius `32` and height `36`, inside absolute world Y `-156..-52`, with spacing `1280`, probability `0.16` and `shapeWarp: 0.96`. A three-block lava basin follows uneven mineral banks. Continuous pillars and built-in roof formations are disabled. Yellow terracotta supplies the solid chamber boundary.

Both caves use dripstone-derived profiles with a declared engine-local vertical range `12..620`, sample step `2`, minimum surface depth `18`, surface clearance `12`, and surface breaks disabled. The root retains the larger dripstone profile; the hollows use the companion child profile. Child layout, regional selectors, formation dimensions and pool silhouettes match across both packs.

## Overworld treatment

Sulfur supplies the dominant yellow rock, cinnabar introduces red mineral patches and spire bands, and tuff and smooth basalt break up the palette. The shared `expressions/sulfur-strata.json` cycles sulfur, cinnabar, sulfur and smooth basalt in two-block horizontal bands on the spires. Small banded spires coexist with sparse, short, irregular sulfur drips anchored to the ceiling. Ceiling drips retain their fixed height in both authored rooms and ordinary noise caves. Placement still requires cave support and clearance.

| Formation | Galleries chance | Galleries authored height | Galleries vault fraction | Hollows chance | Hollows authored height | Hollows vault fraction |
|---|---:|---|---:|---:|---|---:|
| Small banded spires | `0.035` | 6–12 blocks | Fixed | `0.015` | 3–6 blocks | Fixed |
| Hanging mineral drips | `0.11` | 3–6 blocks | Fixed | `0.065` | 3–6 blocks | Fixed |

Each passing formation chance produces one placement attempt.

Native sulfur spikes require sulfur or cinnabar support. Ordinary short spikes use `STATIC` style; secondary taller clusters use `SIMPLEX` at zoom `0.7`. All four decorators use fixed block ranges with `scaleStack: false`. The table lists configured chances and heights; support and available cave space still constrain placement.

| Spike decorator | Style | Galleries chance | Galleries height | Hollows chance | Hollows height |
|---|---|---|---|---|---|
| Ordinary floor | `STATIC` | `0.12` | 1–3 | `0.065` | 1–2 |
| Ordinary ceiling | `STATIC` | `0.17` | 1–4 | `0.10` | 1–3 |
| Clustered floor | `SIMPLEX`, zoom `0.7` | `0.025` | 4–6 | `0.012` | 3–4 |
| Clustered ceiling | `SIMPLEX`, zoom `0.7` | `0.04` | 4–7 | `0.02` | 3–5 |

Sparse floor glow lichen provides light. Registered biomes `overworld:sulfur_galleries` and `overworld:sulfur_hollows` tint water yellow-green (`#a6ba42`) with olive underwater fog (`#535d21`) and muted mineral fog (`#777a48`). Native `minecraft:sulfur_caves` supplies the derivative and spawn table.

### Pools and geysers

Three authored objects provide sealed, irregular mineral pools. The ordinary pockets expose five or nine source-water cells in a single shallow layer; the larger geyser bowl has stepped depths of one or two blocks. Each includes a solid floor and rim, sparse sulfur spikes around the edge, and one potent sulfur block under the water.

| Object | Dimensions (width × height × depth) | Source-water cells | Water depth | Use |
|---|---|---|---|---|
| `carving/sulfur/pool-1` | 5 × 5 × 5 | 5 | 1 | Tiny irregular pocket |
| `carving/sulfur/pool-2` | 7 × 5 × 5 | 9 | 1 | Elongated shallow pocket |
| `carving/sulfur/pool-3` | 11 × 5 × 9 | 55 | 1–2 | Magma-heated geyser bowl |

Ordinary pools roll at `0.78` for three attempts in galleries and `0.94` for four in hollows. Geyser bowls roll at `0.34` for one attempt and `0.52` for two, respectively. Pools anchor to dry cave floors with `bottom: false` and `translate.y: -2`. The rim sits one block below the anchor. Continuous potent sulfur vents on sulfur or cinnabar floors have chances of `0.014` in galleries and `0.026` in hollows.

The ordinary bowls store potent sulfur in its native `wet` state. The magma-backed bowl stores it in `dormant`, which allows the native countdown to begin. Minecraft supplies the gas, nausea and geyser behavior. Underlying source water is contained by the object even when its surrounding cave opens into a larger space.

### Sulfur cubes

Both cave variants inherit the native sulfur-cave spawn table, including sulfur cubes and cave spiders. Natural spawning still obeys Minecraft's mob caps, difficulty, light and placement rules.

Feeding, block absorption, shearing, buckets, splitting and physics are the native Minecraft behaviors.

## Underworld treatment

The same cave geometry and spike distributions use sulfur, cinnabar, blackstone and smooth basalt, sparse shroomlights, and sealed source-lava pools. The object keys are `underworld/carving/sulfur/pool-1` through `pool-3`; their dimensions and occupied coordinates match the Overworld objects, with lava replacing every water cell. Potent sulfur becomes magma, so this half has lava hazards rather than water geysers.

The derivative is `minecraft:basalt_deltas`, retaining native Nether ecology including magma cubes. Custom ids are `underworld:underworld_sulfur_galleries` and `underworld:underworld_sulfur_hollows`, with warm brown fog.

## Inspect in game

Use these commands on a Minecraft 26.2 server:

```none
/iris goto cave sulfur
/iris goto cave sulfur-colonnades radius=8192 teleport=false
/iris what biome
/iris edit biome carving/sulfur
```

On Bukkit, `goto cave` looks for a safe floor inside the cave. Use `/iris what biome` to confirm the biome at your feet.

For the general placement and ecology contracts, see [15 - Caves & Carving](/iris/15-caves-carving), [16 - Surfaces, Decorators, Deposits](/iris/16-surfaces-decorators-deposits), and [23b - Entities & Spawners](/iris/23b-entities-spawners).
