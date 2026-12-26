---
title: "Mutation Abilities - Seaborne"
description: "The abilities of every mutation Seaborne leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Rift](/adapt/mutation-abilities/rift) · [All mutations](/adapt/mutation-abilities) · [Stealth →](/adapt/mutation-abilities/stealth)

Choose a partner below to see the three abilities you get when **Seaborne** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/seaborne/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/seaborne/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Seaborne leading Agility makes the **Fleet Tidecaller**. [Swap lead to Agility](/adapt/mutation-abilities/agility#seaborne)

[← Previous](/adapt/mutation-abilities/rift#unarmed "Iron-Fisted Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#architect "Stonewrought Tidecaller")

### Storm Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash.db0c44e70e58-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash.e08c7e06d5d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Storm Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash-pack.9f72ed129b45-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Storm Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash-pack.0de9b8dd6507-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Storm Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash-plain.713f17556426-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Storm Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash-plain.9c13faf3b223-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Storm Strike](/adapt/28-skill-seaborne#storm-strike-seaborne-storm-strike).

Air Dashes and slides call lightning on the creatures you pass, wet or dry.

How to use: Air Dash or slide past creatures.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 1, 1.25` | Share of Storm Strike's damage each bolt deals at levels 1, 2 and 3. |
| `targetsByLevel` | `2, 3, 4` | Most creatures one dash or slide strikes at levels 1, 2 and 3. |
| `reach` | `1.5` | How close the move must pass a creature, in blocks. |
| `targetGapMillis` | `2000` | Shortest time between two bolts of this ability on one creature, in milliseconds. |
| `playerShare` | `0.75` | Share of the bolt a player takes, where Storm Strike may strike players. |
| `playerGapMillis` | `4000` | Shortest time between two bolts of this ability on one player, in milliseconds. |
| `dashTicks` | `8` | Ticks of a dash's path that are watched. |
| `slideTicks` | `12` | Ticks of a slide's path that are watched. |
| `knockAside` | `0.6` | Sideways push on the first creature struck each move, in blocks per tick; about 1.5 blocks. |
| `knockLift` | `0.2` | Upward push with the sideways one, in blocks per tick. |

### Javelin Run

<div class="adapt-demo">
<video aria-label="First-person demonstration of Javelin Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run.5ea8d64bdcab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Javelin Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run.39961ac3f5d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Javelin Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run-pack.09113e37da6b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Javelin Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run-pack.37bd6459604f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Javelin Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run-plain.87d0e9ee3c5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Javelin Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run-plain.c8040df97860-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A trident thrown at full sprint or right after an Agility move flies faster, hits harder and, at the top level, pierces. A kill with it gives back an Air Dash.

How to use: Throw a trident at full sprint or within moments of an Agility move.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `0.3, 0.5, 0.75` | Extra damage of a moving throw at levels 1, 2 and 3, as a share of its own damage. |
| `piercesByLevel` | `0, 0, 1` | Creatures a moving throw passes through before it stops, at levels 1, 2 and 3. |
| `speedMultiplier` | `1.5` | How much faster a moving throw leaves the hand. |
| `gravityScale` | `0.5` | Gravity on a moving throw, as a share of a trident's own. |
| `windowMillis` | `1500` | How long after an Agility move a throw still counts as moving, in milliseconds. |
| `tridentDamage` | `8` | Damage of a thrown trident before the bonus, dealt to a creature the throw passes through. |
| `knockback` | `0.5` | Extra knockback of a moving throw, in blocks per tick. |
| `knockLift` | `0.2` | Least upward push with the extra knockback, in blocks per tick. |
| `flightMillis` | `4000` | How long a moving throw stays boosted in flight, in milliseconds. |
| `killWindowMillis` | `1000` | How long after a moving throw's hit a death counts as its kill, in milliseconds. |

### Sky Current

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sky Current" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current.2cab79076e99-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sky Current" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current.96724a7570cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sky Current, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current-pack.c3f9cf61e178-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sky Current, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current-pack.53db32416641-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sky Current, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current-plain.eeca7600d879-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sky Current, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current-plain.2ae6e9198d52-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Sneak in mid-air after an Agility move to jet along your look, a few times per jump. A jet out of the water throws you up into the same chain.

How to use: Sneak in mid-air, away from walls, after an Agility move.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `airJetsByLevel` | `2, 3, 4` | Air jets per airtime at levels 1, 2 and 3; landing or entering water refills them. |
| `forceShare` | `0.7` | Share of the water jet's force an air jet pushes with. |
| `jetForce` | `1.3` | Water jet force the share is taken from, Maelstrom's at level 1. |
| `windowMillis` | `2000` | How long after an Agility move or a sprint-jump an air jet can start, in milliseconds. |
| `liftByLevel` | `4, 6, 8` | Height in blocks a water jet that breaks the surface throws you, at levels 1, 2 and 3. |
| `breachTicks` | `20` | Ticks after a water jet within which leaving the water counts as a breach. |
| `hungerCost` | `1.5` | Hunger exhaustion each air jet costs. |
| `trailTicks` | `6` | Ticks the water trail follows an air jet. |

## Architect {#architect .pt-4 .pt-md-0}

Seaborne leading Architect makes the **Stonewrought Tidecaller**. [Swap lead to Architect](/adapt/mutation-abilities/architect#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#agility "Fleet Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#axes "Cleaving Tidecaller")

### Floodgate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Floodgate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate.b3660be0ad25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Floodgate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate.32a6df0f89c3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Floodgate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate-pack.6f7e9a540a91-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Floodgate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate-pack.d6949089b1d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Floodgate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate-plain.e5f3bf12419c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Floodgate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate-plain.2e7b2398c728-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Requires [Chalk Line](/adapt/12-skill-architect#chalk-line-architect-chalk-line).

Sneak and use an empty bucket inside a Chalk Line rectangle to pump the water out of it, walling the open edges with the block in your off hand. Use a water bucket to flood it instead.

How to use: Mark a rectangle with Chalk Line, then sneak and use a bucket inside it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `footprintByLevel` | `16, 24, 32` | Widest footprint side in blocks at levels 1, 2 and 3. |
| `depthByLevel` | `12, 20, 32` | Deepest water drained or flooded, in blocks, at levels 1, 2 and 3. |
| `cooldownAfterJobMillis` | `30000` | Cooldown after a job finishes, in milliseconds. |
| `blocksPerTick` | `64` | Cells drained, flooded or walled per tick, before the server-wide buildBlocksPerTick cap. |
| `leastCueTicks` | `20` | Fewest ticks the draining look runs. |
| `mostCueTicks` | `200` | Most ticks the draining look runs. |

### Mason's Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mason&#x27;s Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident.6e48e3998fbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mason&#x27;s Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident.044c04c2fadf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mason&#x27;s Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident-pack.4a8ddf121320-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mason&#x27;s Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident-pack.2570444dc69b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mason&#x27;s Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident-plain.8587c6176024-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mason&#x27;s Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident-plain.6d0dbe9f3c73-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s, 1.5 s, 1 s at levels 1, 2 and 3. Requires [Builder's Wand](/adapt/12-skill-architect#builders-wand-architect-placement).

Throw your trident with a building block in your off hand: where it hits, a square of that block is placed on the face.

How to use: Hold blocks in the off hand and throw the trident at a wall or floor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 1500, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sideByLevel` | `3, 4, 5` | Side of the square laid on the face, in blocks, at levels 1, 2 and 3. |
| `blocksPerTick` | `8` | Blocks laid per tick, before the server-wide buildBlocksPerTick cap. |

### Pier Driver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pier Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver.5d8b93ba474d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pier Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver.78b8c364a8cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pier Driver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver-pack.7c8ca36d1caf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pier Driver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver-pack.993063b892d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pier Driver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver-plain.658bb102d120-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pier Driver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver-plain.931a12db962d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Builder's Wand](/adapt/12-skill-architect#builders-wand-architect-placement).

Builder's Wand placements aimed at water drive a column of your block from the seabed up to the surface at every point of the preview.

How to use: Aim the Builder's Wand at water and place as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pilesByLevel` | `4, 9, 16` | Most piles one wand placement drives at levels 1, 2 and 3. |
| `depthByLevel` | `24, 40, 64` | Tallest pile in blocks, surface spot included, at levels 1, 2 and 3. |
| `bubbleColumnCap` | `12` | Most bubbles drawn up a pile in the plain look. |

## Axes {#axes .pt-4 .pt-md-0}

Seaborne leading Axes makes the **Cleaving Tidecaller**. [Swap lead to Axes](/adapt/mutation-abilities/axes#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#architect "Stonewrought Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#blocking "Shielded Tidecaller")

### Breaching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breaching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident.c463fc3713bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breaching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident.dd9077eaf6d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breaching Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident-pack.782a1771a628-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breaching Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident-pack.1a6c6b85019c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breaching Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident-plain.2e5d1803aa8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breaching Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident-plain.279674798e9a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a trident to strip armor and disable a raised shield. Your next axe hit spends the cracks for extra damage and launches the target with a Heavy Blow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksPerHit` | `2` | Sunder stacks one thrown trident hit lays. |
| `launchStacks` | `2` | Sunder stacks an axe must spend to launch the target with a Heavy Blow. |
| `stacksByLevel` | `2, 3, 4` | Most Sunder stacks thrown tridents build on one target at levels 1, 2 and 3. |
| `armorPerStack` | `2` | Armor points each stack takes away. |
| `toughnessRatio` | `0.5` | Armor toughness taken per stack, as a share of the armor taken. |
| `durationTicks` | `160` | Ticks the stripped armor stays off after the last hit. |
| `shieldTicksByLevel` | `40, 60, 80` | Ticks a struck player's raised shield stays disabled at levels 1, 2 and 3. |
| `consumeDamageByLevel` | `2, 2.5, 3` | Extra damage each stack adds to your next axe hit on the target, at levels 1, 2 and 3. |
| `maxTracked` | `256` | Targets tracked before stale stack records are pruned. |

### Timber Tide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Tide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/2-timber-tide.2d10e3cc873f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Timber Tide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/2-timber-tide-pack.081828027324-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Timber Tide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/2-timber-tide-plain.868a3f40f0e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

A thrown trident that strikes a natural tree trunk fells the tree as your axe would, and the logs come back to you.

How to use: Keep an axe on your hotbar and throw the trident at a trunk.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `48, 96, 160` | Most logs one felling breaks at levels 1, 2 and 3. |
| `radius` | `24` | Farthest a log may lie from the struck one and still fall, in blocks. |
| `logsPerTick` | `32` | Logs broken each tick while a tree comes down. |
| `wearPerLog` | `1` | Axe durability spent for each log felled. |

### Storm Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet.6e7f39af4033-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet.44086ac9fd51-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Storm Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet-pack.f9622c777bd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Storm Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet-pack.0ded53581e34-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Storm Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet-plain.885c387657ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Storm Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet-plain.f5a50738b5e2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Thrown axes hit like your trident: Maelstrom's damage bonus, Storm Strike lightning on mobs wet or dry, and a burst of the Sunder stacks your trident left. At level 3 a burst of three stacks forks a bolt to nearby hostiles.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `2, 2.5, 3` | Extra damage each Sunder stack adds to a thrown axe hit at levels 1, 2 and 3. |
| `arcLevel` | `3` | Level from which a hit that spends enough stacks forks a bolt to nearby hostiles. |
| `arcStacks` | `3` | Sunder stacks a hit must spend to fork a bolt. |
| `arcTargets` | `2` | Most extra hostile creatures a fork strikes. |
| `arcRadius` | `4` | Radius around the struck creature a fork reaches, in blocks. |

## Blocking {#blocking .pt-4 .pt-md-0}

Seaborne leading Blocking makes the **Shielded Tidecaller**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#axes "Cleaving Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#brewing "Distilled Tidecaller")

### Trident Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard.90934ebd8ef4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trident Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard.d2178994ce4c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trident Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard-pack.08bddfa7f428-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trident Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard-pack.fdb71955338c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trident Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard-plain.75592cf8809a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trident Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard-plain.3d61091fac7a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a shield in your off hand, drawing your trident blocks like a raised shield. Each hit you block loads the throw with more damage and a lightning strike.

How to use: Shield in the off hand, hold right-click with the trident to guard, release to throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargesByLevel` | `2, 3, 3` | Most charges one draw holds at levels 1, 2 and 3. |
| `damagePerChargeByLevel` | `0.4, 0.5, 0.6` | Extra throw damage per charge at levels 1, 2 and 3, as a share of the throw. |
| `chargeExpireMillis` | `4000` | How long charges last after the draw ends without a throw, in milliseconds. |
| `axeDisableTicks` | `100` | Ticks an axe hit on the guard puts the shield on cooldown, as on a raised shield. |
| `knockdownLevel` | `3` | Level from which a full throw knocks down what it hits. |
| `knockdownCharges` | `3` | Charges a throw needs to knock down. |
| `knockdownTicks` | `20` | Ticks the knockdown slows its target. |
| `mobSlowAmplifier` | `2` | Slowness amplifier a knocked down mob takes; 2 is Slowness III. |
| `playerSlowAmplifier` | `0` | Slowness amplifier a knocked down player takes; 0 is Slowness I. |
| `playerSlowGapMillis` | `8000` | Shortest time between two knockdowns on one player, in milliseconds. |
| `flightMillis` | `10000` | How long a loaded throw is remembered in flight, in milliseconds. |
| `trailTicks` | `40` | Ticks the spark trail follows a loaded throw. |

### Spray Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spray Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield.fdaf50965f86-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spray Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield.1de6954d538b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spray Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield-pack.3976d928cbf5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spray Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield-pack.6dc95e08cdba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spray Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield-plain.e4a361617c4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spray Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield-plain.46747a5d7432-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each hit you block soaks you for a few seconds: your ward builds, you heal and your hits call lightning as if you stood in rain.

How to use: Block a hit from a mob or a player.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `soakMillisByLevel` | `5000, 7000, 10000` | How long one blocked hit soaks you at levels 1, 2 and 3, in milliseconds. |
| `regenStep` | `-1` | Regeneration levels added to Leviathan's wet regeneration while soaked; -1 is one level lower. |
| `plainSpray` | `10` | Splash particles players without the Adapt client see on each block. |
| `plainReach` | `24` | How far away players without the Adapt client see the drips, in blocks. |

### Lightning Rod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lightning Rod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod.0245e0a4e187-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lightning Rod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod.4c460667f338-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lightning Rod, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod-pack.ab117d0ced90-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lightning Rod, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod-pack.45b94ebb63a4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lightning Rod, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod-plain.eb18b2860682-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lightning Rod, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod-plain.32c410adf75c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Storm Strike](/adapt/28-skill-seaborne#storm-strike-seaborne-storm-strike).

Hits you block call lightning on the attacker, and arrows you block call it on the archer.

How to use: Block a hit or a shot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyByLevel` | `3, 2, 2` | Blocked melee hits between strikes on one attacker after the first, at levels 1, 2 and 3. |
| `rangeByLevel` | `16, 24, 32` | Farthest a shooter can stand and still be struck at levels 1, 2 and 3, in blocks. |
| `shooterGapMillis` | `2000` | Shortest time between two strikes on one shooter, in milliseconds. |
| `playerGapMillis` | `3000` | Shortest time between two strikes on one player, in milliseconds. |
| `perfectLevel` | `3` | Level from which a Perfect Guard always strikes. |
| `tallyResetMillis` | `10000` | How long a melee attacker's block count lasts without a new block, in milliseconds. |

## Brewing {#brewing .pt-4 .pt-md-0}

Seaborne leading Brewing makes the **Distilled Tidecaller**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#blocking "Shielded Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#chronos "Timeless Tidecaller")

### Rain Dilution

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Dilution" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution.22fa2c68ea29-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rain Dilution" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution.7f20f0cbc224-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rain Dilution, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution-pack.fa21d2e7a404-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rain Dilution, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution-pack.652583cdc1dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rain Dilution, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution-plain.8667ad86d183-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rain Dilution, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution-plain.0b73b2e9d186-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are wet, harmful effects on you run down faster, and at the top level effects from mobs and the world wash off at once. Effects from potions you brewed and drank gain time, stop running down from level 2, and at the top level rise one level after a long soak.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1.5, 2, 3` | How many times as fast harmful effects wear off while wet at levels 1, 2 and 3. |
| `gainByLevel` | `0.25, 0.5, 1` | Seconds your own brewed effects gain for each second you stay wet, at levels 1, 2 and 3. |
| `holdFromLevel` | `2` | First level at which your own brewed effects stop running down while you are wet. |
| `cleanseFromLevel` | `3` | First level at which harmful effects from mobs and the world are removed while wet; effects from players still run down. |
| `riseFromLevel` | `3` | First level at which your own brewed buffs rise one level after a long soak. |
| `riseAfterMillis` | `10000` | Milliseconds you must stay wet before your brewed buffs rise a level. |
| `resistanceMaxAmplifier` | `1` | Highest amplifier Resistance can rise to; 1 is Resistance II. |
| `maxTicks` | `9600` | Longest an effect can be stretched to, in ticks. |
| `untouchedEffects` | `"minecraft:bad_omen", "minecraft:raid_omen", "minecraft:trial_omen", "minecraft:hero_of_the_village"` | Effects this ability never changes, such as Bad Omen. |
| `unraisedEffects` | `"minecraft:invisibility"` | Brewed buffs that never rise a level. |

### Tipped Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipped Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident.7f4c6d378b52-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tipped Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident.516b056af585-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tipped Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident-pack.0dd8a767c5a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tipped Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident-pack.d91e14aa1c47-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tipped Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident-plain.3d777b7aae28-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tipped Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident-plain.4ad0dc48d476-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw your trident with a potion you brewed in your off hand to coat it. Its next hits, across many throws, splash that potion around what they strike.

How to use: Hold a brewed potion in your off hand and throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `6, 9, 12` | Hits one coat lasts at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 2.5, 3` | Blocks round the struck creature the splash reaches at levels 1, 2 and 3. |
| `maxEffects` | `4` | Most effects one coat carries. |
| `playerInstantGapMillis` | `4000` | Milliseconds a player must wait between coat splashes of instant effects such as Harming or Healing; they apply at the first level only. |

### Cloudburst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cloudburst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst.8084d946bd63-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cloudburst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst.93f8f37ff632-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cloudburst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst-pack.4b876e63884a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cloudburst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst-pack.871b19019569-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cloudburst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst-plain.507885be7137-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cloudburst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst-plain.7438616cda91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

A splash potion you brewed bursts into a raincloud. You and your allies in it count as standing in rain, and the potion falls again on what stands inside.

How to use: Throw a splash potion you brewed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `5, 6, 8` | Radius of the cloud in blocks at levels 1, 2 and 3. |
| `durationMillisByLevel` | `20000, 30000, 45000` | Milliseconds the cloud stays at levels 1, 2 and 3. |
| `pulseTicks` | `60` | Ticks between rounds of the potion falling again. |
| `reapplyShare` | `0.5` | Share of each effect's duration a round gives; instant effects are never re-applied. |

## Chronos {#chronos .pt-4 .pt-md-0}

Seaborne leading Chronos makes the **Timeless Tidecaller**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#brewing "Distilled Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#crafting "Forged Tidecaller")

### Echo Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident.973a3dd20c5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident.115f6f7a4fe2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident-pack.f4a636ab8e60-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident-pack.c65756338866-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident-plain.40a6dcd59b7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident-plain.c4c0e3d3650f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a moment after a trident you throw hits a target, the hit repeats for a share of its damage. From level 2, while you are wet (in water, or with rain falling on you), the repeat also calls lightning for Maelstrom's lightning damage, once every few seconds per target at most.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of the hit the echo deals at levels 1, 2 and 3. |
| `delayTicks` | `10` | Ticks between the hit and its echo. |
| `stormLevel` | `2` | Level from which the echo calls Storm Strike's lightning while you are wet. |
| `stormGapMillis` | `3000` | Shortest time between two echo bolts on one target, in milliseconds. |

### Frozen Bolt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt.068790658b61-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt.82109df936b7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Frozen Bolt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt-pack.528856bb32c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Frozen Bolt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt-pack.ec7c8150d998-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Frozen Bolt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt-plain.5e8da6700aa0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Frozen Bolt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt-plain.59e2e8e66e8d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A thrown trident hit freezes the creature in a Stasis Field. While you are wet, hostile mobs around it freeze too. Players are slowed instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 80` | Ticks the struck mob is held at levels 1, 2 and 3. |
| `wetRadius` | `3` | Radius in blocks round the struck mob in which hostile mobs are held too while you are wet. |
| `bossShare` | `0.5` | Share of the hold a boss gets. |
| `playerSlowTicks` | `30` | Ticks a struck player is slowed. |
| `playerSlowAmplifier` | `1` | Slowness amplifier on a struck player; 1 is Slowness II. |

### Undertow Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Undertow Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour.e29b32dffead-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Undertow Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour.6e7b1a4d5f1c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Undertow Hour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour-pack.dee23c442663-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Undertow Hour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour-pack.d192b865e534-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Undertow Hour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour-plain.3455c148cc4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Undertow Hour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour-plain.937a9d082a21-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Double-tap sneak on land, or jet in water, to dash away and leave a field where creatures crawl and arrows hang in the air.

How to use: Double-tap sneak on land; jet as usual in water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `landDistanceByLevel` | `8, 10, 12` | Blocks the land dash carries you at levels 1, 2 and 3. |
| `radiusByLevel` | `6, 8, 10` | Radius of the field in blocks at levels 1, 2 and 3. |
| `durationTicksByLevel` | `60, 80, 100` | How long the field lasts at levels 1, 2 and 3, in ticks. |
| `landChargeCost` | `2` | Jet charges the land dash costs. |
| `doubleTapMillis` | `350` | Most time between the two sneak presses of the land double tap, in milliseconds. |
| `slownessAmplifier` | `4` | Slowness amplifier on creatures in the field; 4 leaves them a quarter of their speed. |
| `playerSlowAmplifier` | `2` | Slowness amplifier on enemy players in the field; 2 leaves them about half their speed. |
| `effectRefreshTicks` | `40` | Ticks each slowness refresh lasts. |
| `pulseMillis` | `500` | Time between scans of the field for creatures and projectiles, in milliseconds, held between 200 and 500 by the Stasis Field. |

## Crafting {#crafting .pt-4 .pt-md-0}

Seaborne leading Crafting makes the **Forged Tidecaller**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#chronos "Timeless Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#discovery "Wayfaring Tidecaller")

### Gutting Table

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gutting Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table.1a0bf3d14248-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gutting Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table.a500e0085227-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gutting Table, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table-pack.15ff6451ea48-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gutting Table, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table-pack.e689db13074a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gutting Table, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table-plain.c5aa5e53a44b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gutting Table, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table-plain.18a03f325a28-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each fish you catch has a chance to come with a second one. Boots, bowls, fishing rods, bows, tripwire hooks and glass bottles you reel in come up already broken into their materials, enchanted bows and rods included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `portionChanceByLevel` | `0.5, 0.75, 1` | Chance a caught fish brings an extra portion at levels 1, 2 and 3. |

### Tide Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/2-tide-mending.b2030816977e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/2-tide-mending.b16c61a14dbb-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tide Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/2-tide-mending-pack.a75455cd807d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tide Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/2-tide-mending-plain.ce5700951a75-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Every damaging throw can use a prismarine shard to repair your trident. Shards wait for a full repair's worth of wear unless you crouch at impact.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `8, 12, 20` | Durability restored per prismarine shard at levels 1, 2 and 3. |

### Salvager's Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvager's Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/3-salvagers-kit.8a11eab31019-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Salvager's Kit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/3-salvagers-kit-pack.8b97848c2a57-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Salvager's Kit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/3-salvagers-kit-plain.7bb72ae5edc3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Restore every worn tool and piece of armor in a sunken chest the first time you open it. Rank III brings the entire haul back to full durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `0.5, 0.75, 1` | Share of the lost durability restored at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Seaborne leading Discovery makes the **Wayfaring Tidecaller**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#crafting "Forged Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#enchanting "Runic Tidecaller")

### Sonar Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sonar Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident.d92737eb0a01-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sonar Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident.2a8ee12e04af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sonar Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident-pack.b713a4998d61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sonar Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident-pack.6ecc78d2d01c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sonar Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident-plain.1d1c7ad1b958-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sonar Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident-plain.7b9e6859d14e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Where your thrown trident lands, every creature nearby glows for you through walls, and chests and spawners show Keen Eye's outline. Other players show only when hit or close and in plain view.

How to use: Throw the trident into the area to scout.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Radius around the impact that is revealed, in blocks, at levels 1, 2 and 3. |
| `glowTicksByLevel` | `120, 160, 200` | How long a revealed creature or container stays outlined, in ticks, at levels 1, 2 and 3. |
| `playerRevealRadius` | `6` | How close to the impact another player must stand, in plain view of it, to be revealed. A player the trident hit is always revealed. |
| `containerLimit` | `8` | Most chests and spawners outlined per throw, nearest the impact first. |

### Tide of Knowledge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide of Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge.61f34a099bf0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide of Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge.cfab7af20df5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tide of Knowledge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge-pack.465cd83896e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tide of Knowledge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge-pack.41827aa7faef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tide of Knowledge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge-plain.7845e5474513-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tide of Knowledge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge-plain.33b0b4ef1473-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Tidal Ward](/adapt/28-skill-seaborne#tidal-ward-seaborne-pressure-diver).

Experience you collect fills your Tidal Ward, wet or dry, even mid-fight. With enough levels your ward holds more, and it does not drain while you keep collecting.

How to use: Collect experience orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Ward points added per experience point collected, at levels 1, 2 and 3. |
| `capBonusByLevel` | `4, 6, 8` | Points added to the ward cap while you hold the level threshold, at levels 1, 2 and 3. |
| `levelThreshold` | `30` | Experience levels you must hold for the ward cap bonus. |
| `maxPointsPerSecond` | `4` | Most ward points experience can add per second. |
| `holdMillis` | `10000` | How long after the last orb the ward stops draining, in milliseconds. |
| `cueGapMillis` | `400` | Least time between two shimmers on the absorption hearts, in milliseconds. |

### Taught Tines

<div class="adapt-demo">
<video aria-label="First-person demonstration of Taught Tines" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines.3f59359d60b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Taught Tines" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines.bdadfa71c28f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Taught Tines, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines-pack.e9fc0aa0f20d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Taught Tines, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines-pack.13b3104ec8b0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Taught Tines, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines-plain.bfb265e1113e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Taught Tines, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines-plain.08dfe6662a5f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Field Notes](/adapt/18-skill-discovery#field-notes-discovery-field-notes).

Thrown tridents deal your Field Notes bonus several times over against every species you have studied, and your first throw at one each fight is a critical hit.

How to use: Throw the trident at a creature you have Field Notes for.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `2, 2.5, 3` | Times your banked Field Notes bonus a thrown trident deals in all against a studied species, Field Notes' own share included, at levels 1, 2 and 3. |
| `criticalMultiplier` | `1.5` | Damage multiplier of the first thrown hit on a studied creature in a fight. |
| `criticalMemoryMillis` | `30000` | Time without a thrown hit on a creature after which its next thrown hit is critical again, in milliseconds. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Seaborne leading Enchanting makes the **Runic Tidecaller**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#discovery "Wayfaring Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#excavation "Earthen Tidecaller")

### Deep Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome.bb0cb3a45f59-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome.bb57d08a458a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Tome, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome-pack.5f0b7fdae19b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Deep Tome, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome-pack.f1a8bda2eeff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Tome, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome-plain.12fe99a0c408-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Deep Tome, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome-plain.3765135c34c8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you catch something while holding an enchanted fishing rod or trident, you may also get an enchanted book with one of that item's enchantments at the same level. At level 3 the book is one level higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.16, 0.25` | Chance a catch brings up a book at levels 1, 2 and 3. |
| `extraLevelsByLevel` | `0, 0, 1` | Levels the book holds above your rod's enchantment at levels 1, 2 and 3. |

### Drowned Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/2-drowned-siphon.2af5c2576428-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drowned Siphon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/2-drowned-siphon-pack.296192bbee72-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drowned Siphon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/2-drowned-siphon-plain.e665d664b98c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you kill a drowned that holds a trident, using a trident thrown or in hand, it has a chance to drop that trident with its enchantments and at least half its durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.6` | Chance the drowned drops its trident at levels 1, 2 and 3. |

### Brine Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend.1ddbd06e8ebd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend.fc70be0e692e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brine Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend-pack.7f446c7dd9fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brine Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend-pack.de2adf1fe40e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brine Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend-plain.ec2dd9551671-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brine Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend-plain.cdf74feae355-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Brine Skin](/adapt/28-skill-seaborne#brine-skin-seaborne-brine-skin).

With Brine Skin, each heart you regenerate in water repairs Mending gear in both hands and, at higher ranks, your armor too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `2, 4, 6` | Maximum pieces of worn Mending gear restored together. |
| `durabilityPerHeartByLevel` | `1, 3, 5` | Durability mended per heart healed at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Seaborne leading Excavation makes the **Earthen Tidecaller**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#enchanting "Runic Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#golemancy "Clockwork Tidecaller")

### Seabed Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seabed Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore.cf2bfa46e04a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seabed Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore.98fadbe207b5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seabed Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore-pack.005196fea5ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seabed Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore-pack.a2a5ccd1f4bc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seabed Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore-plain.7af1652fdd32-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seabed Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore-plain.f7185fb5c95c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Passive: when Maelstrom's jet (sneak while swimming) runs you into sand, gravel, clay or mud, it bores a short tunnel straight through those blocks, and what they drop goes into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 9` | Blocks one jet bores at levels 1, 2 and 3. |
| `reach` | `1.2` | Distance ahead of you checked for soft ground, in blocks. |
| `watchTicks` | `10` | Ticks after the jet that soft ground can still be reached. |

### Muddy Waters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Muddy Waters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters.ed3117d6aaf1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Muddy Waters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters.fa64167de4f4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Muddy Waters, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters-pack.da7c73fde4b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Muddy Waters, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters-pack.575f7a828c7f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Muddy Waters, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters-plain.4f646f6a4abd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Muddy Waters, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters-plain.e34481247a05-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you fish over a bottom of sand, gravel, clay or mud, a catch may be swapped for buried treasure: bone, flint, clay, a pottery sherd or, rarely, an emerald.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.16, 0.25` | Chance a catch over a soft bottom is treasure at levels 1, 2 and 3. |

### Trident Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/3-trident-spade.17e5f32f5dec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trident Spade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/3-trident-spade-pack.c31f95c23376-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trident Spade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/3-trident-spade-plain.d6fb4d7910ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Throw a trident into sand, gravel, clay or mud to bring the drops back. Crouch at impact for a cross at rank II or a three-by-three pit at rank III.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Blocks dug straight down from the hit at levels 1, 2 and 3. |
| `returnTicks` | `10` | Ticks after the hit before the drops reach your inventory. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Seaborne leading Golemancy makes the **Clockwork Tidecaller**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#excavation "Earthen Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#herbalism "Verdant Tidecaller")

### Storm Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge.2370547719aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge.3f26649be163-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Storm Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge-pack.acbd061efef4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Storm Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge-pack.baf97181858f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Storm Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge-plain.ff9d6015e573-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Storm Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge-plain.fa232cdb95a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Storm Strike](/adapt/28-skill-seaborne#storm-strike-seaborne-storm-strike).

Hits your bound golems land on hostile mobs call your Storm Strike bolt on them, wet or dry, and each bolt charges the golem. Copper golems strike on every hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyByLevel` | `3, 2, 2` | Hits a golem lands on hostile mobs for each bolt at levels 1, 2 and 3; copper golems strike on every hit. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Storm Strike damage each golem bolt deals at levels 1, 2 and 3. |
| `buffTicksByLevel` | `160, 240, 360` | Ticks a golem stays charged after calling a bolt at levels 1, 2 and 3. |
| `maxBoltsPerSecond` | `4` | Most golem bolts per second across all golems of one owner. |
| `attackBonus` | `0.5` | Extra attack damage a charged golem deals, as a share. |
| `speedAmplifier` | `1` | Speed amplifier of a charged golem; 1 is Speed II. |

### Riptide Muster

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riptide Muster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster.4a49fa5e124f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riptide Muster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster.32a2fdc5149b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Riptide Muster, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster-pack.c0f94eeca8a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Riptide Muster, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster-pack.69d048fdf213-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Riptide Muster, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster-plain.a40edec0a289-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Riptide Muster, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster-plain.da22ac6756f7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

When your thrown trident hits a creature, your golems nearby surge to it in a rush of water, land beside it with a shove and attack it.

How to use: Throw your trident at a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 40` | How far from you golems answer the throw at levels 1, 2 and 3, in blocks. |
| `surgeTicks` | `20` | Ticks a golem's surge takes from launch to landing. |
| `shoveRadius` | `3` | Radius of the shove ring where a golem lands, in blocks. |
| `shoveSpeed` | `0.5` | Horizontal speed the shove gives mobs, in blocks per tick; 0.5 is about 3 blocks. |
| `shoveLift` | `0.25` | Upward speed the shove gives mobs, in blocks per tick. |
| `landBlocks` | `2` | How far from the target a golem lands, in blocks. |
| `holdMillis` | `6000` | How long golems keep to the target after the call, in milliseconds. |

### Bosun's Heave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bosun&#x27;s Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave.5501f7c0278c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bosun&#x27;s Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave.51b899559c4b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bosun&#x27;s Heave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave-pack.b9e863166bea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bosun&#x27;s Heave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave-pack.602b693c01d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bosun&#x27;s Heave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave-plain.823b89bc1993-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bosun&#x27;s Heave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave-plain.64981265e88f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Your iron golem hurls you along your look in a Riptide spin, wet or dry, and the landing hits what is around you with your trident's damage. You take no fall damage from the throw.

How to use: Sneak and right click your iron golem with a trident in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `12, 18, 24` | Distance in blocks the throw carries you along your look at levels 1, 2 and 3. |
| `wetFactor` | `1.25` | Multiplier on the throw's distance while you are wet or in rain. |
| `damageShareByLevel` | `1, 1.25, 1.5` | Share of your trident's melee damage the landing ring deals at levels 1, 2 and 3. |
| `ringRadius` | `2.5` | Radius of the landing ring in blocks. |
| `playerShare` | `0.5` | Share of the ring's damage a player takes. |
| `knockback` | `0.4` | Horizontal speed the ring gives mobs, in blocks per tick; 0.4 is about 2 blocks. |
| `playerKnockback` | `0.2` | Horizontal speed the ring gives players, in blocks per tick; 0.2 is about 1 block. |
| `knockbackLift` | `0.25` | Upward speed the ring gives everything it hits, in blocks per tick. |
| `windupTicks` | `8` | Ticks between the golem's swing and the throw. |
| `airDrag` | `0.91` | Horizontal drag per tick the throw's speed is sized against; 0.91 is the air's. |
| `groundLift` | `0.4` | Upward speed in blocks per tick a throw from the ground gets at least, as Riptide pops you off the floor. |
| `spinTicks` | `20` | Ticks the Riptide spin pose lasts where the platform draws it. |
| `minFlightTicks` | `3` | Ticks after the throw before touching ground or a creature counts as the landing. |
| `maxFlightTicks` | `80` | Most ticks a throw lasts before it lands wherever you are. |
| `contactReach` | `1.2` | How close in blocks the flight must pass a creature for it to count as a landing. |
| `guardMillis` | `4000` | How long the fall guard lasts at most, in milliseconds. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Seaborne leading Herbalism makes the **Verdant Tidecaller**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#golemancy "Clockwork Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#hunter "Feral Tidecaller")

### Kelp Garden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kelp Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/1-kelp-garden.2c76f803a58e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kelp Garden, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/1-kelp-garden-pack.4522f89e58fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kelp Garden, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/1-kelp-garden-plain.b22261a147dd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s.

Passive: while you are in water, kelp, sea pickles and coral fans around you grow, and so does the sea bed by your nearby Tide Shrines. Each growth costs a little hunger and stops when your food runs low. Right-click kelp or sea pickles with a hoe to harvest the sea bed around it, leaving each kelp root and one pickle to grow back.

| Key | Default | What it does |
|---|---|---|
| `growthRadiusAtFirstLevel` | `4` | Radius of the underwater growth pulse at level 1, in blocks. |
| `growthRadiusAtTopLevel` | `8` | Radius of the underwater growth pulse at the top level, in blocks. |
| `samplesAtFirstLevel` | `3` | Spots tried each second at level 1. |
| `samplesAtTopLevel` | `8` | Spots tried each second at the top level. |
| `foodCost` | `0.15` | Hunger spent per growth stage, as Wildgrowth. |
| `foodFloor` | `6` | Food level growth never takes you under. |
| `shrineReach` | `48` | How near you must be for a Tide Shrine to count as a field, in blocks. |
| `fieldRadiusAtFirstLevel` | `3` | Radius of a sea bed harvest at level 1, in blocks. |
| `fieldRadiusAtTopLevel` | `6` | Radius of a sea bed harvest at the top level, in blocks. |
| `maxHarvestedColumns` | `48` | Most kelp stands one harvest cuts. |
| `harvestCooldownMillis` | `3000` | Time between harvests, in milliseconds; Harvest Moon's hoe cooldown. |

### Chummed Water

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chummed Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water.fed06c8ea4c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chummed Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water.bb31e33db5b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chummed Water, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water-pack.e1fa0b3df8c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Chummed Water, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water-pack.e70a6a6e6c8d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chummed Water, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water-plain.b1b823e52ce3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Chummed Water, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water-plain.19eddb4d2d5c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with seeds, wheat, bread, a carrot, a potato or a beetroot in your off hand, each catch you reel in uses one as bait and has a chance to bring a bonus catch: an extra fishing item, mostly fish, with experience orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChance` | `0.25` | Bonus catch chance per baited catch before the multiplier, as Fisher's Fantasy rolls it. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Times the bonus catch chance bait gives at levels 1, 2 and 3. |
| `vanillaXp` | `2` | Vanilla XP dropped with each bonus catch. |

### Air Pockets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Pockets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/3-air-pockets.77d10f199936-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Air Pockets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/3-air-pockets-pack.e5692fb409cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Air Pockets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/3-air-pockets-plain.c4a95f98d039-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Cut wild kelp or seagrass underwater to recover air and gain Water Breathing. Rank III refills ten bubbles and gives you fifteen seconds to explore.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `breathTicksByLevel` | `100, 200, 300` | Ticks of Water Breathing after recovering air from a plant. |
| `bubblesByLevel` | `3, 6, 10` | Air bubbles given back per sea plant at levels 1, 2 and 3; a full bar holds 10. |

## Hunter {#hunter .pt-4 .pt-md-0}

Seaborne leading Hunter makes the **Feral Tidecaller**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#herbalism "Verdant Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#kinetics "Kinetic Tidecaller")

### Trident Harpoon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Harpoon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/1-trident-harpoon.f2c751a7b689-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trident Harpoon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/1-trident-harpoon-pack.7d9c1a1459d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trident Harpoon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/1-trident-harpoon-plain.c3b7b9436363-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your thrown trident hooks what it hits: as it recalls, the creature is dragged toward you. In water it also leaves a blood trail only you can see.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 9` | Blocks the hooked creature is dragged at levels 1, 2 and 3. |
| `recallTicks` | `8` | Ticks after the hit before the drag, as the trident recalls. |
| `speedPerBlock` | `0.22` | Pull speed per block of drag, in blocks per tick. |
| `maxSpeed` | `1.4` | Fastest pull in blocks per tick. |
| `lift` | `0.3` | Upward lift of the pull. |
| `trailTicks` | `200` | Ticks a creature hooked in water leaves a blood trail only you see. |

### Ink Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape.f299bf14b385-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape.bfd6bf05dda6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ink Escape, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape-pack.9c31fc68ece5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ink Escape, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape-pack.05a70fd6721c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ink Escape, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape-plain.652dcd6a3088-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ink Escape, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape-plain.2bb693e6aaa5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you take damage in water and Ink Veil (kept at level 1) bursts its ink cloud, the hostile mobs it blinds drop you as a target and cannot target you again for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `60, 100, 140` | Ticks the blinded monsters cannot target you at levels 1, 2 and 3. |
| `maxTracked` | `256` | Most monsters kept off you at once. |

### Bitten Luck

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bitten Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck.08f3ccbef71c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bitten Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck.811d74ae0d7f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bitten Luck, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck-pack.b15e2f4917fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bitten Luck, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck-pack.7b3f9cbcf029-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bitten Luck, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck-plain.a7ecc7391ec3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bitten Luck, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck-plain.bfa25fb9d7cd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hunt a wild monster or survive a hit to double your Luck for the next catch. You get a point to double even if you started at zero.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `600, 1000, 1500` | Ticks the doubled Luck lasts after a hit at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Seaborne leading Kinetics makes the **Kinetic Tidecaller**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#hunter "Feral Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#nether "Infernal Tidecaller")

### Jet Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance.45c6fca893bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Jet Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance.4b18ed12b7bc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Jet Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance-pack.e07f8d747d01-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Jet Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance-pack.a833e0906f62-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Jet Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance-plain.b59677146f74-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Jet Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance-plain.6d44387bd9e6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Passive: with a trident or spear in your main hand, Maelstrom's jet (sneak while swimming) drives it into the first mob or player you reach, dealing damage and knocking it back the way you are heading.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeDamage` | `8` | Damage of a Charge Lance hit at full running speed. |
| `speedShareByLevel` | `0.75, 1, 1.25` | Share of full running speed a jet counts as at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a mob. |
| `watchTicks` | `12` | Ticks after the jet that a creature can still be reached. |
| `knockback` | `1.2` | Knockback of the lance in blocks per tick. |

### Breach Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap.270198757dc5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breach Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap.ec030e17deba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breach Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap-pack.9308e034cd1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breach Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap-pack.8c0f249b73cf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breach Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap-plain.dc633f6a3321-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breach Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap-plain.19503571e5b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Passive: when you sprint-swim up and out of the water, you leap a few blocks higher into the air, enough to land on a dock or a boat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `2, 3, 4` | Extra height of the leap in blocks at levels 1, 2 and 3. |
| `riseSpeed` | `0.1` | Upward speed in blocks per tick that marks you as rising out of the water. |
| `gravity` | `0.08` | Gravity used to turn height into speed, in blocks per tick squared. |
| `leapGravity` | `0.4` | Share of gravity during a predicted leap, where the client predicts movement. |

### Gust Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident.dbfae372a3fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gust Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident.449836d8f058-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gust Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident-pack.4e610037a396-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gust Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident-pack.4b89e207e976-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gust Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident-plain.8eb1d0dc0ffd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gust Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident-plain.47627083c316-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a trident you throw hits a target, a gust pushes the mobs around that target away from it. Players are never pushed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 5, 6` | Push radius around the target in blocks at levels 1, 2 and 3. |
| `mobsByLevel` | `4, 6, 8` | Most mobs pushed at levels 1, 2 and 3. |
| `strength` | `1.2` | Sideways push strength in blocks per tick. |
| `lift` | `0.4` | Upward push in blocks per tick. |

## Nether {#nether .pt-4 .pt-md-0}

Seaborne leading Nether makes the **Infernal Tidecaller**. [Swap lead to Nether](/adapt/mutation-abilities/nether#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#kinetics "Kinetic Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#pickaxes "Deep Tidecaller")

### Quenching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quenching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/1-quenching-trident.f7d662345168-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quenching Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/1-quenching-trident-pack.7d32aa444869-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quenching Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/1-quenching-trident-plain.2ff4fe138e51-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a trident you throw hits a target that is on fire, it puts the fire out in a burst of steam that adds damage to the hit and gives Blindness to the hostile mobs nearby. Each target can be quenched once every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 5, 7` | Extra damage of the quenching hit at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 3, 4` | Radius in blocks the steam blinds monsters in at levels 1, 2 and 3. |
| `blindTicks` | `60` | Ticks of blindness the steam gives. |
| `perTargetMillis` | `10000` | Shortest time between two quenches of the same target, in milliseconds. |

### Lava Jet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Jet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet.320110ad2e0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Jet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet.97c685ad6345-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Jet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet-pack.704d20358a6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Jet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet-pack.78d18b48364a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Jet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet-plain.93fe8ca6c870-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Jet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet-plain.21baa8209292-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Passive: while you have Fire Resistance, sneak in lava to jet forward where you look, as Maelstrom's jet does in water, at part of its strength. Each lava jet costs hunger.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `jetForce` | `1.3` | Force of a full jet in lava, as Maelstrom's jet. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the jet's push in lava at levels 1, 2 and 3. |
| `hungerCost` | `1.5` | Hunger exhaustion each lava jet costs. |

### Lava Fishing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Fishing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/3-lava-fishing.0e058ce841ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Fishing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/3-lava-fishing.97543bc75efd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Fishing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/3-lava-fishing-pack.5551c0e5343b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Fishing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/3-lava-fishing-pack.a2c27632ed8b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Fishing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/3-lava-fishing-plain.01f93d707427-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Fishing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/3-lava-fishing-plain.23a7e47b4d9f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 16 s, 12 s, 8 s at levels 1, 2 and 3.

Fish lava in the Nether, or use Fire Resistance elsewhere. Let the bobber settle for two seconds before reeling in quartz, magma cream, blaze rods or other Nether loot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChance` | `0.5` | Chance a lava cast catches something, before the level multiplier. |
| `multiplierByLevel` | `1.25, 1.6, 2` | Times the catch chance at levels 1, 2 and 3. |
| `waitTicks` | `40` | Ticks the bobber must sit in lava before a reel can catch. |
| `vanillaXp` | `2` | Vanilla XP dropped with each lava catch. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Seaborne leading Pickaxes makes the **Deep Tidecaller**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#nether "Infernal Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#ranged "Far-Sighted Tidecaller")

### Deep Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line.6e99a1a99dba-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line.88f2031b2061-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line-pack.c2b36025cfa7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Deep Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line-pack.0c31cfd98927-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line-plain.c97c112cfd18-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Deep Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line-plain.3c357bd28253-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Fish in natural water below Y 48 to haul up metal, lapis or an occasional diamond. Every catch brings ore at rank III. Autosmelt refines it on the line.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusChance` | `1` | Chance of a bonus roll on each deep catch. |
| `oreShareByLevel` | `0.5, 0.75, 1` | Share of bonus rolls that come up as ore at levels 1, 2 and 3. |
| `belowY` | `48` | Height the bobber must be below for ore to bite; sea level is 63. |

### Deep Water Core

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Water Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/2-deep-water-core.4691f75978ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Water Core, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/2-deep-water-core-pack.b8673f637040-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Water Core, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/2-deep-water-core-plain.9f2a0e7d92f0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Deep Core](/adapt/25-skill-pickaxes#deep-core-pickaxe-deep-core).

Passive: in water, mining deepslate and deepslate ores with a pickaxe gets an extra speed boost on top of Turtle Miner (kept at level 1). It needs Earthshaker.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coreBonus` | `1` | Extra block break speed of full Deep Core on deepslate underwater, as a share of base speed. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Deep Core's speed you keep underwater at levels 1, 2 and 3. |
| `boostTicks` | `40` | Ticks each boost lasts after a swing. |

### Prospector's Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector's Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/3-prospectors-trident.9fcc93b67874-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Prospector's Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/3-prospectors-trident-pack.0be67d5f6b5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Prospector's Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/3-prospectors-trident-plain.3d34117b2e41-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 5 s, 3 s at levels 1, 2 and 3.

Passive: when a trident you throw hits an ore block, the ore breaks as if mined by a fitting pickaxe from your inventory, and the drops land in your inventory a moment later. You need such a pickaxe with you, and with Motherlode raw metals come as ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnTicks` | `10` | Ticks after the hit before the drop reaches your inventory. |

## Ranged {#ranged .pt-4 .pt-md-0}

Seaborne leading Ranged makes the **Far-Sighted Tidecaller**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#pickaxes "Deep Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#rift "Rifted Tidecaller")

### Seeking Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/1-seeking-trident.76130acaf8b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seeking Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/1-seeking-trident-pack.4f1981b0f402-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seeking Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/1-seeking-trident-plain.6f3fba974e52-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a trident you throw hits a target, a mob just behind it takes a share of the hit too. From level 2 another mob nearby also takes a share, and from level 3 a trident thrown while you look at a target steers itself toward it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pierceShare` | `0.5` | Share of the hit the pierced mob behind the target takes. |
| `pierceReach` | `3` | How far behind the target a mob can be to be pierced, in blocks. |
| `ricochetLevel` | `2` | Level from which the trident ricochets to another nearby mob. |
| `ricochetShare` | `0.5` | Share of the hit a ricochet deals. |
| `ricochetReach` | `6` | Reach of a ricochet in blocks. |
| `homingLevel` | `3` | Level from which thrown tridents home on the creature you look at. |
| `homingRange` | `32` | How far you can lock onto a creature, in blocks. |
| `homingTicks` | `30` | Ticks a thrown trident keeps homing. |
| `homingSpeed` | `2` | Least speed of a homing trident in blocks per tick. |

### Pinning Hook

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinning Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/2-pinning-hook.595f0c7facff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pinning Hook, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/2-pinning-hook-pack.c13d75c2f0d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pinning Hook, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/2-pinning-hook-plain.f2dbac445e06-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a mob or player you hook with your fishing rod gets Slowness while your line holds it, and keeps it for a few seconds after you reel in or the line breaks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `afterTicksByLevel` | `60, 90, 120` | Ticks the slow lasts after the hook lets go at levels 1, 2 and 3. |
| `amplifier` | `2` | Slowness amplifier; 0 is Slowness I. |
| `checkTicks` | `10` | Ticks between checks that the line still holds. |
| `maxHoldTicks` | `600` | Most ticks one hook keeps a mob slowed. |
| `minimumLine` | `3` | Shortest line a hooked mob is tethered on, in blocks. |
| `maxPull` | `0.6` | Strongest pull back toward you per tick when a hooked mob strains past the line. |

### Rain Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver.d0fafc72d271-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rain Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver.0e5de223adf9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rain Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver-pack.224623ec50d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rain Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver-pack.bacdfb11ffc3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rain Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver-plain.6f7f5038a615-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rain Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver-plain.09a8226a8f63-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you are in water or standing in the rain, a hit with a plain arrow gives you an extra chance to recover it. Rain Quiver and Arrow Recovery can return that arrow only once between them. Only arrows you could pick up qualify. Infinity shots and the extra arrows from Multishot give nothing back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `recoveryChance` | `0.3` | Arrow Recovery's chance this multiplies, per hit. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Times Arrow Recovery's chance while wet at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Seaborne leading Rift makes the **Rifted Tidecaller**. [Swap lead to Rift](/adapt/mutation-abilities/rift#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#ranged "Far-Sighted Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#stealth "Silent Tidecaller")

### Rift Hook

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook.34c97be045f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook.939233055999-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Hook, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook-pack.95082f175b1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Hook, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook-pack.058286bc71e9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Hook, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook-plain.c0e76eec2e49-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Hook, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook-plain.233f1d584688-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when you reel in a mob hooked on your fishing rod, it teleports right in front of you instead of being dragged. Mobs with too much max health are dragged as usual, and players are never teleported.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxHealthByLevel` | `20, 40, 60` | Most max health a hooked mob can have at levels 1, 2 and 3. |
| `doorwayTicks` | `20` | Ticks the rift stays open for the hooked mob to be pulled through, where rifts can stand. |

### Pearl Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/2-pearl-trident.461580d50ae2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/2-pearl-trident.a992f53b9737-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pearl Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/2-pearl-trident-pack.0f670d8d87ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pearl Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/2-pearl-trident-plain.17f65bc6e151-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 8 s, 5 s at levels 1, 2 and 3.

Throw a trident with an ender pearl in your off hand to spend the pearl and teleport to wherever the trident lands, on a block or a target. At level 1 you must throw from water, and from level 2 it works anywhere.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dryLevel` | `2` | Level from which the throw works out of water. |
| `maxRideTicks` | `100` | Longest ride on a thrown trident in ticks, where the owner can ride it. |

### Ender Creel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Creel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel.11c4967efd7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ender Creel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel.06dcff9196b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ender Creel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel-pack.6e71ab976de7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ender Creel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel-pack.0cf39900482d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ender Creel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel-plain.023769affe0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ender Creel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel-plain.ca5208576c79-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a catch would not fit in your inventory, it goes into your ender chest instead of landing on the ground. At level 1 this covers fish, from level 2 also treasure such as books and name tags, and at level 3 every catch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

## Stealth {#stealth .pt-4 .pt-md-0}

Seaborne leading Stealth makes the **Silent Tidecaller**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#rift "Rifted Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#swords "Bladed Tidecaller")

### Ink Shroud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud.588362c14ce1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud.b1214e4b0675-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ink Shroud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud-pack.b90f03fcd301-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ink Shroud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud-pack.c5d0d51c2858-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ink Shroud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud-plain.66f48ae761ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ink Shroud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud-plain.3c29a0616e9f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 22 s, 16 s, 10 s at levels 1, 2 and 3.

Passive: when you take damage in water and Ink Veil (kept at level 1) bursts its blinding ink cloud, you turn invisible for a few seconds, and every mob near you that was targeting you drops you as its target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `22000, 16000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `60, 90, 120` | Ticks you stay invisible at levels 1, 2 and 3. |
| `radius` | `6` | Radius of the cloud in which mobs lose you, in blocks. |
| `shroudRadius` | `2.5` | Radius of the ink that hides you, in blocks, where the cloud blocks sight. |

### Jet Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy.49bdcf00878a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Jet Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy.032b570e8855-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Jet Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy-pack.1c549a5d735e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Jet Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy-pack.ea59a2643d01-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Jet Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy-plain.859dd60a91ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Jet Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy-plain.dbeb0769063b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 18 s, 13 s, 9 s at levels 1, 2 and 3. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Sneak while swimming to use Maelstrom’s jet. A double stays behind and draws nearby mobs while you swim away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 13000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `70, 100, 140` | Ticks the decoy lasts at levels 1, 2 and 3. |
| `radius` | `12` | Radius in blocks in which the decoy pulls mobs off you. |

### Silent Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident.0362cad3dae3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident.0207e2e5e06e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident-pack.5f9cccc4bc4e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Silent Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident-pack.de1b9f24e17a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident-plain.b836915c1568-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Silent Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident-plain.df7aa89309d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 8.5 s, 6 s at levels 1, 2 and 3.

Sneak, or be invisible, and throw a trident while no mob near you is targeting you: its first hit deals bonus damage, unless the target was already targeting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8500, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `assassinateBonus` | `1` | Extra damage of a full Assassinate hit, as a share of the hit. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the Assassinate bonus a silent throw deals at levels 1, 2 and 3. |
| `watchRadius` | `16` | Radius in blocks checked for mobs hunting you when you throw. |

## Swords {#swords .pt-4 .pt-md-0}

Seaborne leading Swords makes the **Bladed Tidecaller**. [Swap lead to Swords](/adapt/mutation-abilities/swords#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#stealth "Silent Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#taming "Wild Tidecaller")

### Riptide Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riptide Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/1-riptide-cut.b50f2f10ab8e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riptide Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/1-riptide-cut.dec91c973fa9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Riptide Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/1-riptide-cut-pack.0ded2b790b29-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Riptide Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/1-riptide-cut-pack.7338c8b1de33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Riptide Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/1-riptide-cut-plain.fd40f723a40c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Riptide Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/1-riptide-cut-plain.620c489fb7df-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Passive: with a sword in your main hand, Maelstrom's jet (sneak while swimming) cuts the first few targets you pass close to, each for a share of your sword's damage. It also starts a bleed on them: a little damage several times a second for a moment. The jet keeps going.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your sword's hit each cut deals at levels 1, 2 and 3. |
| `mobsByLevel` | `2, 4, 6` | Most mobs one jet cuts at levels 1, 2 and 3. |
| `reach` | `2.5` | Distance in blocks at which the jet cuts a mob, Lunge Strike's reach. |
| `watchTicks` | `12` | Ticks after the jet that mobs can still be cut. |
| `bleedPerPulse` | `0.5` | Damage of each bleed pulse a cut starts; pulses land every 5 ticks. |
| `bleedMillis` | `2000` | How long the bleed lasts, in milliseconds. |

### Tidal Edge Ward

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Edge Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/2-tidal-edge-ward.d9314c3d5b6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tidal Edge Ward, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/2-tidal-edge-ward-pack.ec50e620b949-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tidal Edge Ward, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/2-tidal-edge-ward-plain.06b290239b65-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you are wet (in water, or with rain falling on you), each kill you make in melee with a sword refills some of Leviathan's Tidal Ward (absorption hearts that build while you are wet), even right after you took a hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardByLevel` | `3, 5, 7` | Absorption points added per kill at levels 1, 2 and 3; 2 points are a heart. |

### Bleeding Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/3-bleeding-trident.cdcf555638f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bleeding Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/3-bleeding-trident-pack.8704a029b186-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bleeding Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/3-bleeding-trident-plain.d1c8719cbf4e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a trident you throw starts a bleed on what it hits: the target takes a little damage several times a second for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of a full Bloody Blade bleed a thrown hit starts at levels 1, 2 and 3. |
| `damagePerPulse` | `0.5` | Damage of each bleed pulse at full share; pulses land every 5 ticks. |
| `bleedMillis` | `3000` | How long a bleed lasts, in milliseconds. |

## Taming {#taming .pt-4 .pt-md-0}

Seaborne leading Taming makes the **Wild Tidecaller**. [Swap lead to Taming](/adapt/mutation-abilities/taming#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#swords "Bladed Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#tragoul "Sanguine Tidecaller")

### Pod Leader

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pod Leader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/1-pod-leader.60a8c45b88a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pod Leader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/1-pod-leader.22e37762e77a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pod Leader, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/1-pod-leader-pack.0a98ae452a5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pod Leader, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/1-pod-leader-pack.0249934d5762-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pod Leader, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/1-pod-leader-plain.3a60303d952d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pod Leader, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/1-pod-leader-plain.03adeaef5be6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click a dolphin with raw cod or salmon to feed it one and make it follow you for a few minutes. It attacks whatever hits you, and with Alpha it gains extra health and attack damage. You lead one dolphin at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesByLevel` | `6, 12, 20` | Minutes the dolphin stays with you at levels 1, 2 and 3. |
| `healthPerLevel` | `4` | Max health the dolphin gains per Tame Health level. |
| `damagePerLevel` | `1` | Attack damage the dolphin gains per Tame Damage level. |
| `followDistance` | `6` | Distance in blocks past which the dolphin swims back to you. |
| `followSpeed` | `1.4` | Speed the dolphin swims back at. |

### Storm Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack.b4aa688a610b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack.18355f448510-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Storm Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack-pack.ef886cfcf26e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Storm Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack-pack.e57151d61b55-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Storm Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack-plain.d18e4842cd62-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Storm Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack-plain.245eebd355d2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Storm Strike](/adapt/28-skill-seaborne#storm-strike-seaborne-storm-strike).

Your pets call lightning on the creatures they bite, even on dry ground. In rain they need one fewer bite for each bolt.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyByLevel` | `4, 3, 2` | Bites from one bolt to the next at levels 1, 2 and 3. |
| `maxTrackedPets` | `256` | Most pets whose bites are counted at once. |

### Ship's Cat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ship's Cat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat.5a4a619b8c54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ship&#x27;s Cat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat.cea98fc6b80e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ship's Cat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat-pack.2444926384a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ship&#x27;s Cat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat-pack.34241aacdcba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ship's Cat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat-plain.dd93e1c73e93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ship&#x27;s Cat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat-plain.255794945bf1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A pet about to drop below 40% health escapes the hit in a burst of ink. Your pack strikes blinded monsters harder. A cat near your fishing spot also brings a catch of its own.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `8` | How near your cat must be while you fish, in blocks. |
| `giftMillisByLevel` | `60000, 45000, 30000` | Minimum time between gifts from a fishing cat at each level. |
| `threshold` | `0.4` | Health fraction after an incoming hit that triggers a rescue. |
| `leash` | `24` | Farthest distance from the owner for an ink rescue. |
| `radiusByLevel` | `3, 4, 5` | Radius of an ink burst at each level, plus one block in water. |
| `blindTicksByLevel` | `40, 60, 80` | Ticks the ink protects the pack. |
| `packBonusByLevel` | `0.2, 0.3, 0.4` | Extra pet damage against enemies caught in the ink. |
| `rescueMillisByLevel` | `30000, 24000, 18000` | Minimum milliseconds between rescues of the same pet. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Seaborne leading TragOul makes the **Sanguine Tidecaller**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#taming "Wild Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#unarmed "Iron-Fisted Tidecaller")

### Leeching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leeching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident.71b763e5d1e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leeching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident.aef1231ab897-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Leeching Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident-pack.7e506e4e035b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Leeching Trident, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident-pack.1a07702573ae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Leeching Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident-plain.30306a2f7164-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Leeching Trident, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident-plain.32cf8dfb0fea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a trident you throw damages a target while you are hurt, you heal a share of that damage, up to a cap per hit, and more while rain falls on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.15, 0.2, 0.3` | Share of a thrown hit's damage healed at levels 1, 2 and 3. |
| `rainMultiplier` | `2` | Healing multiplier while rain falls on you. |
| `maxHealPerHit` | `6` | Most health one hit can heal. |

### Cursed Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cursed Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink.7617fd731b0e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cursed Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink.8694d11b9bb6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cursed Ink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink-pack.6deb7ae3cb25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cursed Ink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink-pack.6e95593e3efe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cursed Ink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink-plain.281f3b654584-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cursed Ink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink-plain.f6ebbd7f080e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you take damage in water and Ink Veil (kept at level 1) bursts its blinding ink cloud, the hostile mobs it blinds also get Weakness and Slowness for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `80, 110, 140` | Ticks the curse lasts at levels 1, 2 and 3. |

### Thunder Pyre

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Pyre" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/3-thunder-pyre.c73e63fda95f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thunder Pyre, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/3-thunder-pyre-pack.a8a23a76bbc5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thunder Pyre, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/3-thunder-pyre-plain.42304198856e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Storm Strike](/adapt/28-skill-seaborne#storm-strike-seaborne-storm-strike).

Passive: when a mob dies within a moment of Maelstrom's lightning (the lightning your hits call in water or rain) striking it, its corpse explodes, damaging the mobs around it for a share of its max health. Players are never hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `3` | Blast radius before the multiplier, in blocks, as Corpse Explosion's. |
| `radiusMultiplierByLevel` | `1.5, 1.75, 2` | Times the blast radius at levels 1, 2 and 3. |
| `damageShareOfMaxHealth` | `0.25` | Blast damage as a share of the dead mob's max health. |
| `minimumDamage` | `3` | Least blast damage. |
| `maxTargets` | `8` | Most mobs one blast hits. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Seaborne leading Unarmed makes the **Iron-Fisted Tidecaller**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#tragoul "Sanguine Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#agility "Fleet Shade")

### Jet Punch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/1-jet-punch.0e84d418e514-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Jet Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/1-jet-punch.56a15dfb461e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Jet Punch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/1-jet-punch-pack.bcdc319b4b02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Jet Punch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/1-jet-punch-pack.5ec76e372d2f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Jet Punch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/1-jet-punch-plain.782d63b01266-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Jet Punch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/1-jet-punch-plain.de76f4aafc82-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Passive: with nothing in your main hand, Maelstrom's jet (sneak while swimming) lands a punch on the first mob or player you reach, dealing damage and knocking it back the way you are heading.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchDamage` | `4` | Damage of the punch before the jet bonus. |
| `bonusByLevel` | `0.35, 0.5, 0.75` | Extra punch damage at jet speed at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a creature. |
| `watchTicks` | `12` | Ticks after the jet that a creature can still be reached. |
| `knockback` | `1.2` | Knockback of the punch in blocks per tick. |

### Thunder Knuckle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Knuckle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle.2d89043cb915-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thunder Knuckle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle.1d0c74c4017b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thunder Knuckle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle-pack.ff0646be1c58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thunder Knuckle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle-pack.374d0f664425-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thunder Knuckle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle-plain.9add43751a4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thunder Knuckle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle-plain.f795afd5074e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s, 1.5 s, 1 s at levels 1, 2 and 3. Requires [Storm Strike](/adapt/28-skill-seaborne#storm-strike-seaborne-storm-strike).

Finish a chain of punches to call Storm Strike even on dry ground. In rain or water the bolt hits harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 1500, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `comboHits` | `4` | Punches in a row that make a full Combo Chain. |
| `comboGapMillis` | `1500` | Longest gap between two punches of one chain, in milliseconds. |
| `wetBonus` | `0.25, 0.5, 1` | Extra lightning damage when wet. |

### Tide Meditation

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Meditation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation.894e76a5e920-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide Meditation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation.4dc2af48da4a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tide Meditation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation-pack.9257a4fab436-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tide Meditation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation-pack.63a955eaf052-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tide Meditation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation-plain.219435582451-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tide Meditation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation-plain.9c9d9a755808-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation) and [Tidal Ward](/adapt/28-skill-seaborne#tidal-ward-seaborne-pressure-diver).

Meditate in water or rain to fill your Tidal Ward and store up to four extra hearts. Carry them onto dry land for up to thirty seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryMillisByLevel` | `10000, 20000, 30000` | Time in milliseconds the extra ward holds after wet meditation. |
| `capByLevel` | `4, 6, 8` | Extra ward absorption room at levels 1, 2 and 3, in hearts doubled: 2 points are a heart. |
| `wardPerSecond` | `1` | Ward points meditation adds per second while you are wet. |
| `gainPerSecond` | `2` | Extra points gained per second while you meditate wet. |
| `stillDistance` | `0.15` | Farthest you may drift in half a second and still meditate, in blocks. |
| `drainPerSecond` | `2` | Extra points lost per second once dry. |

## Fuel

An upgrade that overcharges with Seaborne's Fuel takes 3 air bubbles and 2 points of hunger. The settings are in `adaptations/adapt/seaborne/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `bubbles` | `3` | Air bubbles taken per use; a full breath bar holds 10. |
| `hunger` | `2` | Hunger points taken per use. |

## See also

[← Rift](/adapt/mutation-abilities/rift) · [All mutations](/adapt/mutation-abilities) · [Stealth →](/adapt/mutation-abilities/stealth)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Seaborne upgrades](/adapt/upgrades/seaborne). Skill: [Seaborne](/adapt/28-skill-seaborne).
