---
title: "Mutation Abilities - Axes"
description: "The abilities of every mutation Axes leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Architect](/adapt/mutation-abilities/architect) · [All mutations](/adapt/mutation-abilities) · [Blocking →](/adapt/mutation-abilities/blocking)

Choose a partner below to see the three abilities you get when **Axes** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/axes/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/axes/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Axes leading Agility makes the **Fleet Reaver**. [Swap lead to Agility](/adapt/mutation-abilities/agility#axes)

[← Previous](/adapt/mutation-abilities/architect#unarmed "Iron-Fisted Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#architect "Stonewrought Reaver")

### Momentum Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash.1562929cd3a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash.14cb7fa3999b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Momentum Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash-pack.30431b1200cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Momentum Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash-pack.dd0fd9371ff6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Momentum Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash-plain.7ccff41b330b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Momentum Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash-plain.91b40c62520f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 7 s, 6 s at levels 1, 2 and 3.

Land a dash with an axe in hand and it becomes a forward smash: harder the faster you were moving, throwing everything down your line while you keep running.

How to use: Dash in the air with an axe in your main hand and land with creatures ahead of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 7000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `5, 7, 9` | Smash damage at your feet at levels 1, 2 and 3. |
| `edgeRatio` | `0.4` | Share of the damage left at the far edge of the cone. |
| `coneDepthByLevel` | `4, 5, 6` | How far the cone reaches in blocks at levels 1, 2 and 3. |
| `coneDegrees` | `120` | Width of the forward cone in degrees. |
| `bonusByLevel` | `0.25, 0.5, 0.75` | Extra damage at sprint speed or faster at levels 1, 2 and 3. |
| `playerBonusCap` | `0.25` | Most extra damage a player target takes from speed. |
| `walkSpeed` | `0.216` | Walking speed in blocks per tick, where the speed bonus starts. |
| `sprintSpeed` | `0.281` | Sprinting speed in blocks per tick, where the full bonus and the shorter cooldown start. |
| `speedCapOfSprint` | `2` | Fastest speed sampled, as a multiple of sprinting speed. |
| `throwBlocksByLevel` | `5, 7, 9` | Blocks struck creatures are thrown along your run at levels 1, 2 and 3. |
| `velocityPerBlock` | `0.12` | Launch speed per block of throw, in blocks per tick. |
| `lift` | `0.35` | Upward speed given to thrown creatures. |
| `speedSecondsByLevel` | `1, 1.5, 2` | Seconds of Speed I after the smash at levels 1, 2 and 3. |
| `halveCooldownAtSprint` | `true` | Halve the cooldown when you land at sprint speed or faster. |
| `landingWindowTicks` | `20` | Ticks after a dash starts in which a landing still smashes. |

### Hatchet Tether

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hatchet Tether" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether.c274cf9cef22-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hatchet Tether" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether.bb897b57112c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hatchet Tether, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether-pack.811e15f8417d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hatchet Tether, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether-pack.c4e395b1d911-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hatchet Tether, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether-plain.351d9c75fa07-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hatchet Tether, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether-plain.9e0969abc0fa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Sneak and throw your axe into a block to be pulled to it, axe back in hand. In the air the pull spends a dash charge.

How to use: Sneak and left-click with an axe so it sticks in a block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `10, 14, 18` | Farthest pull in blocks at levels 1, 2 and 3. |
| `speedPerBlock` | `0.16` | Pull speed per block of distance, in blocks per tick. |
| `maxSpeed` | `2.4` | Fastest pull, in blocks per tick. |
| `lift` | `0.3` | Upward speed added to the pull. |

### Headlong

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headlong" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong.5cf16519e529-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Headlong" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong.f8e29e7d7182-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Headlong, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong-pack.e1fa03d63194-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Headlong, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong-pack.d5811b1e37a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Headlong, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong-plain.7ea05dea6bce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Headlong, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong-plain.727b222e964d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Dash at a creature with an axe to arrive swinging. An axe kill in the air gives a dash charge back.

How to use: Look at a creature and dash at it in the air with an axe in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Extra damage on the arrival swing at levels 1, 2 and 3. |
| `refundIntervalMillisByLevel` | `2000, 1500, 1000` | Shortest time between charge refunds at levels 1, 2 and 3, in milliseconds. |
| `arrivalReach` | `3` | Blocks from the creature at which the dash lands the swing. |
| `coneDegrees` | `15` | Width of the look cone a target must stand in, in degrees. |
| `aimReach` | `10` | Blocks from the eyes a target may stand when the dash starts. |
| `dashTicks` | `20` | Ticks after a dash starts in which it can still arrive. |

## Architect {#architect .pt-4 .pt-md-0}

Axes leading Architect makes the **Stonewrought Reaver**. [Swap lead to Architect](/adapt/mutation-abilities/architect#axes)

[← Previous](/adapt/mutation-abilities/axes#agility "Fleet Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#blocking "Shielded Reaver")

### Transplant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Transplant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant.fb850380f83b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Transplant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant.b6abf6e8b8a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Transplant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant-pack.188d513c5317-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Transplant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant-pack.fe9b59fa6861-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Transplant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant-plain.a0800633c040-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Transplant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant-plain.df7af16a5c54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s.

Natural trees you fell are remembered with their canopy. Sneak and right-click the ground with an axe to set one down again, paid log for log from what you carry.

How to use: Fell a natural tree with Timberfall, then sneak and right-click the top of a block with an axe; click again within 2 seconds to pick another tree.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shapesByLevel` | `1, 2, 3` | Tree shapes remembered at levels 1, 2 and 3. |
| `logsByLevel` | `80, 112, 144` | Most logs a remembered tree keeps at levels 1, 2 and 3, as Timberfall's limits. |
| `leavesByLevel` | `192, 256, 320` | Most leaves a remembered tree keeps at levels 1, 2 and 3, as Timberfall's limits. |
| `maxBlocks` | `464` | Most blocks one remembered tree keeps. |
| `captureTicks` | `100` | Ticks after a fell during which its leaves are banked. |
| `windowTicks` | `40` | Ticks a shown tree waits for another click to pick the next one before it is set down. |
| `riseTicks` | `60` | Ticks the tree takes to rise, base first. |
| `maxLayerSounds` | `12` | Most place sounds played while a tree rises. |

### Thrown Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall.2c0d2c148576-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thrown Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall.88a1a698730e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thrown Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall-pack.bde0d12882ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thrown Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall-pack.941740b87a76-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thrown Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall-plain.9223757a0421-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thrown Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall-plain.ee193e2aa50d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Sneak and throw your axe with a block in your off hand to raise a temporary wall of it where the axe lands. The blocks come back to you.

How to use: Sneak and throw your axe at a block with a full block in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Wall width in blocks at levels 1, 2 and 3. |
| `heightByLevel` | `3, 3, 4` | Wall height in blocks at levels 1, 2 and 3. |
| `secondsByLevel` | `20, 30, 45` | Seconds the wall stands at levels 1, 2 and 3. |
| `groundReach` | `4` | Blocks searched up or down from the impact for the ground. |
| `columnStep` | `2` | Blocks each column may step up or down to follow uneven ground. |

### Throwline

<div class="adapt-demo">
<video aria-label="First-person demonstration of Throwline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline.e92be8774a7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Throwline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline.50277d3ba82f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Throwline, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline-pack.053962145482-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Throwline, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline-pack.f4a6e93fe9dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Throwline, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline-plain.087f4ef57f16-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Throwline, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline-plain.c59485e61a9c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Throw your axe with a block in your off hand to lay a straight line of it from your feet to where the axe sticks.

How to use: Throw your axe at a block without sneaking, with a block in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 36, 48` | Longest line in blocks at levels 1, 2 and 3. |
| `layTicks` | `4` | Ticks the line takes to lay, from the thrower outward. |
| `lookUpDegrees` | `30` | Degrees above level the thrower must look for the line to start at their eyes. |

## Blocking {#blocking .pt-4 .pt-md-0}

Axes leading Blocking makes the **Shielded Reaver**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#axes)

[← Previous](/adapt/mutation-abilities/axes#architect "Stonewrought Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#brewing "Distilled Reaver")

### Axe and Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe and Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board.18534667d5db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Axe and Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board.4d7e355a2d3f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Axe and Board, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board-pack.ff642f491931-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Axe and Board, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board-pack.a7b7a3686b70-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Axe and Board, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board-plain.488cfd25fb53-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Axe and Board, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board-plain.e40553304779-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hits you block with a shield are stored in your axe. Your next axe swing adds them to the target and every creature in the arc.

How to use: Block hits with a shield in your off hand, then swing your axe within 3 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `20, 30, 40` | Most damage stored at levels 1, 2 and 3. |
| `releaseShareByLevel` | `0.5, 0.75, 1` | Share of the store each struck creature takes on the release at levels 1, 2 and 3. |
| `windowMillis` | `3000` | How long the store lasts after the last block, in milliseconds. |
| `releaseShredStacks` | `1` | Extra Sundering Cleave shred stacks each released creature takes. |
| `releaseTicks` | `14` | How long the release swing's chips show, in ticks. |
| `plainChips` | `8` | Wood chips a full store shows to players without the Adapt client. |
| `plainReach` | `24` | How far away players without the Adapt client see the store chips, in blocks. |
| `plainReleaseReach` | `2.5` | Radius of the chip arc players without the Adapt client see on a release, in blocks. |

### Bulwark Rush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush.e8b21bae9d28-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush.f838f488da22-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulwark Rush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush-pack.724afe0dd4ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulwark Rush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush-pack.7a70b527b4ea-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulwark Rush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush-plain.da3f1d50e6b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulwark Rush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush-plain.0d9276e09eef-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 7 s, 6 s at levels 1, 2 and 3.

Brace behind your shield while sneaking, then lower it and swing your axe to rush forward. Frontal hits are cancelled during the rush, and it ends in a full cleave.

How to use: Sneak still with your shield raised for half a second, lower it and swing your axe within half a second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 7000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 5, 6` | Rush distance in blocks at levels 1, 2 and 3. |
| `pathDamageByLevel` | `2, 3, 4` | Damage each creature in the path takes at levels 1, 2 and 3. |
| `endBonus` | `0.5` | Bonus on the closing axe swing, as a share of its damage. |
| `braceTicks` | `10` | Ticks the shield must be raised while sneaking still before lowering it arms the rush. |
| `swingWindowTicks` | `10` | Ticks after lowering the shield in which an axe swing starts the rush. |
| `rushTicks` | `8` | How long the rush runs, in ticks. |
| `frontalDegrees` | `60` | Degrees either side of your facing within which hits are cancelled during the rush. |
| `shieldCost` | `10` | Shield durability the rush costs. |
| `pathRadius` | `1.3` | How far from you a creature counts as in the path, in blocks. |
| `endReach` | `3.5` | How far ahead the closing swing reaches, in blocks. |
| `shoveSpeed` | `0.7` | Sideways speed creatures in the path are shoved at. |
| `shoveLift` | `0.25` | Upward speed of the shove. |
| `stillTolerance` | `0.05` | Most horizontal movement per move that still counts as standing still while bracing, in blocks. |

### Splinter Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splinter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard.584723870885-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splinter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard.cb640c88a028-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splinter Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard-pack.0bfa07f80336-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splinter Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard-pack.7debfea7a68b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splinter Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard-plain.93c74d2e1f4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splinter Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard-plain.e13392dec392-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Block a melee hit just as you raise your shield to fully shred the attacker's armor. Mobs reel; a player's weapon is knocked out of rhythm.

How to use: Raise your shield just before a melee hit lands, with an axe in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `400` | How long after raising the shield a hit still counts as timed, in milliseconds. Mirror Guard's window is used when longer. |
| `reelSecondsByLevel` | `2, 2.5, 3` | Reel time for mobs in seconds at levels 1, 2 and 3. |
| `playerCooldownSecondsByLevel` | `1, 1.5, 2` | Seconds a player attacker's main-hand item goes on cooldown at levels 1, 2 and 3. |
| `perAttackerMillis` | `4000` | Time before the same attacker can be splintered again, in milliseconds. |
| `slownessAmplifier` | `3` | Slowness amplifier on a reeling mob; 3 is Slowness IV. |
| `weaknessAmplifier` | `1` | Weakness amplifier on a reeling mob; 1 is Weakness II. |
| `shredTicks` | `120` | How long the full shred lasts, in ticks. |
| `minFacingAlignment` | `0.15` | Least alignment between your look and the attacker for the timed block to count. |

## Brewing {#brewing .pt-4 .pt-md-0}

Axes leading Brewing makes the **Distilled Reaver**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#axes)

[← Previous](/adapt/mutation-abilities/axes#blocking "Shielded Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#chronos "Timeless Reaver")

### Steeped Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge.7ff08a528b7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge.9a361f436b94-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steeped Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge-pack.ab0ad5060fbf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steeped Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge-pack.28d3e594daa4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steeped Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge-plain.e0a6bd93cdf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steeped Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge-plain.bc60d4039ace-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Right-click with a harmful splash or lingering potion in your off hand to coat your axe. Every swing, every creature in the arc and every throw carries the brew.

How to use: Right-click the air holding an axe, with the potion in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swingsByLevel` | `16, 24, 32` | Swings a coat lasts at levels 1, 2 and 3; a swing that strikes several creatures counts once. |
| `durationShareByLevel` | `0.25, 0.35, 0.5` | Share of the potion's duration each creature keeps at levels 1, 2 and 3. |
| `maxApplySeconds` | `8` | Most seconds one application lasts on a creature. |
| `playerMaxAmplifier` | `1` | Highest amplifier a hit gives a player, 1 being level II. |
| `playerMaxApplySeconds` | `4` | Most seconds one application lasts on a player. |
| `instantDamageByLevel` | `2, 3, 4` | Magic damage each hit deals for a coat of Instant Damage at levels 1, 2 and 3. |

### Drawn Venom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drawn Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom.4ccabd70ed81-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drawn Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom.7557c290cab7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drawn Venom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom-pack.8e5d34c545ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Drawn Venom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom-pack.7677ac4c2ea1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drawn Venom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom-plain.09060b52d12e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Drawn Venom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom-plain.39a5a3d584c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Harmful effects that land on you are drawn off into your axe and carried by its next swings.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swingsByLevel` | `8, 12, 16` | Swings a drawn coat lasts at levels 1, 2 and 3. |
| `applySecondsByLevel` | `4, 6, 8` | Seconds the drawn effect lasts on each creature the axe strikes at levels 1, 2 and 3. |
| `playerMaxAmplifier` | `1` | Highest amplifier a hit gives a player, 1 being level II. |
| `playerMaxApplySeconds` | `4` | Most seconds one application lasts on a player. |

### Sundered Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sundered Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew.98fdcb523a5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sundered Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew.5fd2d05dd20e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sundered Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew-pack.68fbe1a53cf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sundered Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew-pack.87b9b1bf3337-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sundered Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew-plain.ab8f734d3fab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sundered Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew-plain.97c07174397e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Axe hits on a fully shredded target deepen its harmful effects and tear its buffs away; at level 3 a torn buff turns against it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.15, 0.2, 0.25` | Share of each good effect's remaining time a hit takes at levels 1, 2 and 3. |
| `clearLevel` | `2` | Level from which a hit clears the longest good effect. |
| `invertLevel` | `3` | Level from which a cleared effect comes back as its opposite. |
| `deepenIntervalMillis` | `3000` | Shortest time between deepenings of one effect on one creature, in milliseconds. |
| `deepenSeconds` | `2` | Seconds a deepening adds to the effect. |
| `maxAmplifier` | `2` | Highest amplifier a deepening reaches, 2 being level III. |
| `invertSeconds` | `4` | Seconds the opposite of a cleared effect lasts. |
| `invertMaxAmplifier` | `1` | Highest amplifier the opposite effect takes, 1 being level II. |

## Chronos {#chronos .pt-4 .pt-md-0}

Axes leading Chronos makes the **Timeless Reaver**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#axes)

[← Previous](/adapt/mutation-abilities/axes#brewing "Distilled Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#crafting "Forged Reaver")

### Hanging Moment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hanging Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment.c972a71dae98-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hanging Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment.028623306d83-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hanging Moment, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment-pack.05300f20fc6d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hanging Moment, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment-pack.aadc2bb8709e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hanging Moment, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment-plain.63693e874bad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hanging Moment, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment-plain.7a9a15232e68-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Your thrown axe's smash launches creatures around it and they hang frozen at the top of their arc. Your hits on them land harder. Players are only slowed, bosses are never launched.

How to use: Throw your axe so it lands on a block or a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Blocks around the impact whose creatures are launched, at levels 1, 2 and 3. |
| `launchHeight` | `2.5` | Blocks a creature is thrown up before it hangs. |
| `apexTicks` | `8` | Most ticks to wait for the top of the arc before the hang starts. |
| `hangMillisByLevel` | `1500, 2000, 2500` | How long launched creatures hang at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Extra damage your hits deal to a hanging creature at levels 1, 2 and 3, as a fraction. |
| `bossMaxHealth` | `100` | Maximum health above which a creature counts as a boss and is never launched. |
| `playerSlowAmplifier` | `1` | Slowness amplifier a player in the radius gets instead of hanging. |
| `playerSlowTicks` | `20` | Ticks of the slowness a player in the radius gets. |

### Slowing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slowing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet.c778afad4e1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slowing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet.de4d5219fc18-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slowing Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet-pack.749ca47c61c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slowing Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet-pack.b1db39a3fec1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slowing Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet-plain.115864cc8f43-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slowing Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet-plain.e17c3f02ee81-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Thrown axes slow what they hit; enough stacks root it. A rooted creature cannot be rooted again for a few seconds, players are rooted at most once in a while, and bosses are only slowed.

How to use: Throw your axe at a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Stacks one throw lands at levels 1, 2 and 3. |
| `rootStacks` | `4` | Stacks that root the target in place. |
| `tickSlowPerStack` | `0.35` | Tick-rate cut per stack on modded servers, where a creature's whole clock slows. |
| `stackMillis` | `4000` | Milliseconds stacks last after the last throw. |
| `rootMillis` | `2000` | How long a root holds a creature, in milliseconds. |
| `rootAmplifier` | `6` | Slowness amplifier of a root on a creature. |
| `mobRootImmunityMillis` | `6000` | Milliseconds after a root ends before the same creature can be rooted again. |
| `playerRootIntervalMillis` | `8000` | Milliseconds between roots on the same player, counted from the root. |
| `playerRootAmplifier` | `3` | Slowness amplifier of a root on a player. |
| `playerRootTicks` | `20` | Ticks a root on a player lasts. |
| `playerStackMaxAmplifier` | `1` | Highest slowness amplifier that stacks put on a player. |
| `bossMaxHealth` | `100` | Maximum health above which a creature counts as a boss and is never rooted. |
| `bossMaxAmplifier` | `1` | Highest slowness amplifier that stacks put on a boss. |
| `maxTracked` | `256` | Most slowed creatures remembered at once. |

### Growth Rings

<div class="adapt-demo">
<video aria-label="First-person demonstration of Growth Rings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings.5def33a4c2cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Growth Rings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings.38c67ad55da9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Growth Rings, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings-pack.f6e9b3668443-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Growth Rings, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings-pack.2dcaf33a5048-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Growth Rings, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings-plain.4a2a4e04db44-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Growth Rings, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings-plain.ffab2fc188ea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Part of every hit you take with an axe in hand is deferred as debt and paid back over a few seconds. Each axe kill erases part of the debt before it comes due.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferShareByLevel` | `0.2, 0.3, 0.4` | Share of every hit after armor that is deferred at levels 1, 2 and 3. |
| `erasePerKillByLevel` | `4, 6, 8` | Points of outstanding debt each axe kill erases at levels 1, 2 and 3. |
| `paybackSeconds` | `6` | Seconds the deferred damage is paid back over, one payment each second. |

## Crafting {#crafting .pt-4 .pt-md-0}

Axes leading Crafting makes the **Forged Reaver**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#axes)

[← Previous](/adapt/mutation-abilities/axes#chronos "Timeless Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#discovery "Wayfaring Reaver")

### Salvage Sunder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder.6839495bbd5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Salvage Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder.2a69ca7d3a08-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Salvage Sunder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder-pack.8c902a6f3c88-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Salvage Sunder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder-pack.23a832a605e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Salvage Sunder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder-plain.09e3bc54f63c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Salvage Sunder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder-plain.861a8ae53675-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Every Sunder stack your axe lands adds armor to you for a few seconds. Geared mobs at full Sunder lose armor pieces or their weapon, unmade into materials in your inventory. Players never lose armor this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorPerStackByLevel` | `0.5, 0.75, 1` | Armor points each Sunder stack lands adds to you, at levels 1, 2 and 3. |
| `armorCapByLevel` | `6, 9, 12` | Most armor points the plating can hold, at levels 1, 2 and 3. |
| `toughnessShare` | `0.5` | Armor toughness the plating adds, as a share of its armor points. |
| `durationTicks` | `120` | Ticks the plating lasts after the last Sunder stack or capped hit. |
| `stripChanceByLevel` | `0.3, 0.5, 0.7` | Chance a capped hit knocks one armor piece or the held weapon off a mob, at levels 1, 2 and 3. |

### Spare Hatchets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Hatchets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets.1058f9eabdbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Hatchets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets.506a037ba1c1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spare Hatchets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets-pack.f7ab89c2af21-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spare Hatchets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets-pack.0d007bd7e477-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spare Hatchets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets-plain.0b2a2eb65750-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spare Hatchets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets-plain.1d1219263b5d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 0.75 s. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

While your axe is out, throw again to craft and throw a spare hatchet from a log you carry. Each spare crumbles where it lands.

How to use: Left-click the air while your thrown axe is away, with a log in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.6, 0.8, 1` | Share of your axe's throw damage and impact smash a spare deals, at levels 1, 2 and 3. |
| `maxSparesByLevel` | `1, 2, 3` | Spares that can be in the air at once, at levels 1, 2 and 3. |
| `sharpnessBase` | `0.5` | Damage a spare adds for the first Sharpness level on your axe. |
| `sharpnessPerLevel` | `0.5` | Damage a spare adds for each Sharpness level on your axe. |
| `airTicks` | `60` | Ticks a spare counts as flying when it never reports a landing. |
| `awayTicks` | `100` | Ticks after a real throw during which the axe still counts as away while spares fly. |
| `spacingMillis` | `750` | Milliseconds between two spare throws. |

### Honed Bit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honed Bit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit.48198bb20dee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Honed Bit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit.5654de77d815-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Honed Bit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit-pack.5ffef38f26db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Honed Bit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit-pack.e2cf1dae9125-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Honed Bit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit-plain.902d79379858-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Honed Bit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit-plain.d854f79ec00a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Sneak and right-click with an axe to spend one of its repair material: the next swings hit harder, cost no durability and shred twice.

How to use: Sneak and right-click the air with an axe and its repair material in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `32, 48, 64` | Swings a hone lasts at levels 1, 2 and 3. |
| `damageByLevel` | `3, 4, 5` | Extra damage each honed swing deals at levels 1, 2 and 3. |
| `extraStacks` | `1` | Extra Sunder stacks each honed swing adds. |

## Discovery {#discovery .pt-4 .pt-md-0}

Axes leading Discovery makes the **Wayfaring Reaver**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#axes)

[← Previous](/adapt/mutation-abilities/axes#crafting "Forged Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#enchanting "Runic Reaver")

### Weak Grain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Grain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain.087173a7ab9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Weak Grain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain.583a89727145-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weak Grain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain-pack.1fcce1c2a63b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Weak Grain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain-pack.4059f369d46b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weak Grain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain-plain.979a7a55393f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Weak Grain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain-plain.6a038c5d3c91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your first axe hit on each creature of a species you have notes on fully shreds it and hits harder.

How to use: Hit a creature you have Field Notes on with an axe, by swing or arc, for the first time in a fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.25, 0.5, 0.75` | Extra damage of the opening hit at levels 1, 2 and 3, as a fraction. |
| `combatResetMillis` | `10000` | How long a creature must go without trading hits with you before it can be opened again, in milliseconds. |
| `shredTicks` | `120` | How long the full shred of an opening lasts, in ticks. |
| `arcWindowTicks` | `2` | Ticks an arc target's raise waits for its arc strike. |
| `crackTick` | `10` | Tick of the cue at which the grain line cracks. |

### Long Look

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Look" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look.7846d65c17c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Look" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look.c4d080cddff2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Look, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look-pack.acec566e0299-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Long Look, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look-pack.47740dd37874-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Look, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look-plain.56b391d57c23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Long Look, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look-plain.82565e0126ad-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Your thrown axe sees for you: mobs, loot chests and spawners around where it lands show through walls.

How to use: Throw your axe with Worldsplitter and let it land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Blocks around the impact that are revealed at levels 1, 2 and 3. |
| `secondsByLevel` | `10, 15, 20` | Seconds the reveal lasts at levels 1, 2 and 3. |
| `maxMobs` | `48` | Most mobs revealed by one throw. |
| `maxBlocks` | `32` | Most blocks revealed by one throw. |
| `outwardBlocksPerTick` | `4` | How fast the outlines spread out from the impact, in blocks per tick. |
| `ringTicks` | `30` | Ticks the eye ring stays at the impact. |

### Hackles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hackles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles.a1c07f481d3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hackles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles.d724f0e40870-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hackles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles-pack.6d4713585f17-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hackles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles-pack.ce8f77d3c4c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hackles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles-plain.e3fa55709fe6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hackles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles-plain.dd779a6a0445-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Creatures that target you from out of sight are outlined. Your next throw at one bends onto it and hits harder.

How to use: Hold an axe; when one is outlined, turn to it and throw within 3 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `outlineSecondsByLevel` | `4, 6, 8` | Seconds an unseen attacker stays outlined at levels 1, 2 and 3. |
| `bonusByLevel` | `0.5, 0.75, 1` | Extra damage of the snapped throw's hit at levels 1, 2 and 3, as a fraction. |
| `bendDegrees` | `25` | Most degrees between your throw and the attacker for the throw to bend onto it. |
| `turnDegreesPerTick` | `5` | Most degrees the snapped axe turns in one tick. |
| `snapWindowMillis` | `3000` | How long after you first turn toward the attacker the throw may still snap, in milliseconds. |
| `viewHalfDegrees` | `60` | Half the width of your view cone, in degrees; attackers outside it are unseen. |
| `drawRange` | `32` | Farthest a player drawing a bow on you is noticed, in blocks. |
| `aimDegrees` | `10` | Most degrees between an archer's aim and you for the draw to count as aimed at you. |
| `owedMillis` | `4000` | How long the snapped throw's raise waits for its hit, in milliseconds. |
| `growlDistance` | `3` | Blocks from you toward the attacker where the growl sounds. |
| `pulseTicks` | `16` | Ticks the warning pulse stays on screen. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Axes leading Enchanting makes the **Runic Reaver**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#axes)

[← Previous](/adapt/mutation-abilities/axes#discovery "Wayfaring Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#excavation "Earthen Reaver")

### Arcane Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arcane Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge.9edb8534821c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arcane Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge.aff0d472e201-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arcane Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge-pack.588315697f9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arcane Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge-pack.b7052a129859-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arcane Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge-plain.19ddefc2fb4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arcane Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge-plain.470327a9638e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each axe hit burns a little experience for bonus damage that grows with every enchantment level on the axe.

How to use: Hit a creature with an axe, or land a Worldsplitter throw, with more experience than your reserve.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLevelByLevel` | `0.2, 0.3, 0.4` | Bonus damage per counted enchantment level at levels 1, 2 and 3. |
| `pointsPerHit` | `3` | Experience points each boosted hit spends. |
| `maxCountedLevels` | `20` | Most enchantment levels counted on one axe. |

### Spellbark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spellbark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark.040214a342bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spellbark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark.6f965c4fac44-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spellbark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark-pack.cd592f8157f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spellbark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark-pack.bea8cdfb153b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spellbark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark-plain.4cca5dbe2f61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spellbark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark-plain.10c48e9492ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3. Requires [Bark Hide](/adapt/13-skill-axes#bark-hide-axe-bark-hide).

When your bark is gone and you are hit with an axe in hand, experience grows a fresh layer of bark.

How to use: Take a hit with an axe in hand and no Bark Hide left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pointsByLevel` | `8, 6, 5` | Experience points a layer costs at levels 1, 2 and 3. |
| `capByLevel` | `3, 4, 5` | Most Bark Hide stacks this ability lets you carry at levels 1, 2 and 3, never past Bark Hide's own cap. |
| `holdMillis` | `8000` | How long a grown layer holds after your last axe hit, in milliseconds. |

### Inscribed Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inscribed Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground.12cffef8a5f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Inscribed Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground.c8b801d9ffac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Inscribed Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground-pack.884a0c1010d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Inscribed Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground-pack.92b0636e3989-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Inscribed Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground-plain.a83a6141478e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Inscribed Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground-plain.039ce8fa4b5e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 25 s, 20 s, 15 s at levels 1, 2 and 3. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Sneak and right-click the ground to spend levels on a glyph circle. Your axe swings strike everything inside it.

How to use: Sneak and right-click the ground with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Circle radius in blocks at levels 1, 2 and 3. |
| `secondsByLevel` | `6, 8, 10` | How long the circle lasts in seconds at levels 1, 2 and 3. |
| `levelCost` | `2` | Experience levels a circle costs. |
| `maxTargets` | `12` | Most circle targets one swing strikes. |
| `playerMaxDamage` | `4` | Most damage a player inside the circle takes from one echoed swing. |
| `strikeWindowTicks` | `2` | Ticks an echoed strike may lag behind its swing and still count. |
| `plainPulseTicks` | `20` | Ticks between redraws of the ring for players without the Adapt client. |

## Excavation {#excavation .pt-4 .pt-md-0}

Axes leading Excavation makes the **Earthen Reaver**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#axes)

[← Previous](/adapt/mutation-abilities/axes#enchanting "Runic Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#golemancy "Clockwork Reaver")

### Sapper's Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sapper&#x27;s Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw.471d011ddb0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sapper&#x27;s Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw.d19adfb8491e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sapper&#x27;s Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw-pack.3c56f371a666-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sapper&#x27;s Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw-pack.e593921fdd7c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sapper&#x27;s Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw-plain.cecd3da3da4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sapper&#x27;s Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw-plain.8dcd595832e9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 7 s, 6 s, 5 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

A thrown axe that lands in soft ground digs a tunnel onward and bursts up under the nearest enemy at the end.

How to use: Throw your axe into dirt, sand, gravel or clay.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `8, 12, 16` | Tunnel length in blocks at levels 1, 2 and 3. |
| `eruptReach` | `3` | Blocks around the tunnel's end in which an enemy is struck. |
| `smashBonusByLevel` | `0.5, 0.75, 1` | Share of the Worldsplitter smash added to the eruption at levels 1, 2 and 3. |
| `fallbackSmash` | `6` | Smash damage used when Worldsplitter is not registered. |
| `clodsByLevel` | `3, 5, 7` | Clods thrown by the eruption at levels 1, 2 and 3. |
| `clodDamageByLevel` | `3, 4, 5` | Damage each other creature near the eruption takes at levels 1, 2 and 3. |
| `clodRadius` | `3` | Blocks around the eruption in which other creatures take clod damage. |
| `liftBlocks` | `2` | Blocks the struck creature is thrown up. |
| `playerLiftBlocks` | `1` | Blocks a struck player is thrown up. |
| `blocksPerDurability` | `4` | Blocks dug for each point of axe durability. |
| `columnsPerTick` | `2` | Tunnel columns the axe bores each tick. |
| `buildBlocksPerTick` | `64` | Most blocks broken in one tick. |
| `surfaceDrop` | `2` | Blocks the tunnel floor drops below the surface when the axe lands from above. |
| `topFaceHeight` | `0.9` | Height above a block's base at which an impact counts as landing on its top face. |
| `minHeading` | `0.001` | Smallest horizontal speed of the throw that still gives a heading. |
| `standTolerance` | `0.6` | How far above or below the top of a block a creature may stand and count as standing on it. |
| `footLift` | `0.1` | Height above the creature's feet the eruption's line of sight aims at. |
| `sightStep` | `0.5` | Spacing of the line-of-sight checks in blocks. |
| `returnSpeed` | `1.2` | Return flight speed in blocks per tick. |
| `minReturnTicks` | `4` | Fewest ticks the return flight takes. |
| `maxReturnTicks` | `14` | Most ticks the return flight takes. |

### Uproot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Uproot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot.ff8f55e418b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Uproot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot.4fda547dcbdc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Uproot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot-pack.eb91cefe8b02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Uproot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot-pack.5eb97387317c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Uproot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot-plain.c69e63f35d93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Uproot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot-plain.d1c13947c584-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

An axe hit that fully shreds a creature on soft ground sinks it into the earth, holding it and leaving it open.

How to use: Land the hit that fills Sunder on a creature standing on dirt, grass or sand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdSecondsByLevel` | `1, 1.5, 2` | Seconds a mob stays sunk at levels 1, 2 and 3. |
| `damageBonus` | `0.2` | Extra axe damage a sunk mob takes. |
| `perTargetMillis` | `6000` | Milliseconds before the same creature can be sunk again. |
| `slowAmplifier` | `6` | Slowness amplifier on a sunk mob. |
| `playerSlowSeconds` | `1` | Seconds a struck player is slowed instead of sunk. |
| `playerSlowAmplifier` | `2` | Slowness amplifier on a struck player. |
| `sinkBlocks` | `0.4` | Blocks a mob sinks into the ground. |
| `sinkShare` | `0.4` | Largest share of a mob's height it may sink. |

### Riven Earth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riven Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth.e971c0614579-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riven Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth.65ffdb1cc840-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Riven Earth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth-pack.4c078148269d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Riven Earth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth-pack.3a81c2fce44f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Riven Earth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth-plain.b5752387329b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Riven Earth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth-plain.72c8f2c63908-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Right-click soft ground with an axe to split the earth in a line, launching and shredding everything on it.

How to use: Right-click the top of dirt, grass or sand with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `10, 14, 18` | Fissure length in blocks at levels 1, 2 and 3. |
| `damageByLevel` | `6, 8, 10` | Damage to each creature on the line at levels 1, 2 and 3. |
| `blocksPerTick` | `1.5` | Blocks the fissure runs each tick; 1.5 is 30 blocks a second. |
| `hitRadius` | `1.5` | Blocks either side of the line in which a creature is struck. |
| `hitHeight` | `2.5` | Blocks above the ground in which a creature is struck. |
| `launchBlocks` | `1.5` | Blocks a struck creature is thrown up. |
| `sunderStacks` | `1` | Sunder stacks each struck creature takes. |
| `minLook` | `0.1` | Smallest horizontal look that gives a direction. |
| `settleTicks` | `8` | Ticks the drawn fissure holds after it ends. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Axes leading Golemancy makes the **Clockwork Reaver**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#axes)

[← Previous](/adapt/mutation-abilities/axes#excavation "Earthen Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#herbalism "Verdant Reaver")

### Iron Echo Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Echo Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam.0c6a9d56819c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Echo Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam.4ef29fce2b73-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Echo Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam-pack.7f815794c36e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Echo Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam-pack.226d244eaaff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Echo Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam-plain.29544de3ef85-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Echo Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam-plain.403eae6bf868-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Your thrown axe calls your following and guardian golems: they leap to where it lands and slam the ground, shredding everything they hit.

How to use: Throw your axe with Worldsplitter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `2, 3, 4` | Most golems that answer a throw at levels 1, 2 and 3. |
| `reachByLevel` | `16, 20, 24` | Blocks around you whose golems answer at levels 1, 2 and 3. |
| `radiusByLevel` | `3, 4, 5` | Radius of each golem's slam at levels 1, 2 and 3, in blocks. |
| `damageByLevel` | `6, 8, 10` | Damage each slam deals at its center at levels 1, 2 and 3. |
| `edgeRatio` | `0.4` | Share of the center damage a slam deals at its edge. |
| `force` | `0.6` | Knockback of a slam at its center. |
| `landRing` | `1.5` | Blocks from the impact each golem lands at. |
| `leapApex` | `3` | Blocks above the higher end of the leap the arc peaks at. |
| `scanUp` | `2` | Blocks above the impact searched for ground to land on. |
| `scanDown` | `6` | Blocks below the impact searched for ground to land on. |

### Ironbark Bond

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ironbark Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond.8fac8400820e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ironbark Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond.b488deeaef56-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ironbark Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond-pack.ae198b7cf270-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ironbark Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond-pack.0670fb2f0ce7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ironbark Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond-plain.92f2abd3332a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ironbark Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond-plain.9cc25ac37471-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your golems wear your bark: while one stands near you, blows that reach you are split onto its iron hide, and every axe kill heals the crew.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of each hit you take that moves to the nearest golem at levels 1, 2 and 3. |
| `healByLevel` | `4, 6, 8` | Health each golem near you heals per axe kill at levels 1, 2 and 3. |
| `hideRatio` | `0.5` | Share of the moved damage the golem takes. |
| `range` | `12` | Blocks around you the nearest golem is found in. |
| `healRange` | `16` | Blocks around you whose golems an axe kill heals. |
| `floor` | `0.25` | Share of its health a golem must keep to take moved damage. |
| `leaveHealth` | `1` | Health a golem is left with at least when it takes moved damage. |
| `cueSpacingMillis` | `400` | Milliseconds before the same golem shows its bark again. |
| `trackedGolems` | `64` | Most golems whose bark spacing is remembered before it is reset. |

### Carpenter's Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carpenter&#x27;s Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend.ab0f471fb15f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Carpenter&#x27;s Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend.7aab171f118b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Carpenter&#x27;s Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend-pack.261a58679eb0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Carpenter&#x27;s Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend-pack.40d08499f0c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Carpenter&#x27;s Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend-plain.3aa7ac7d1ae9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Carpenter&#x27;s Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend-plain.56b41a49e5b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your axe mends your golems: swing at one of your own and it is patched with bark and fresh plating mid-fight. Your golems add to the Sunder stacks you have on what they hit.

How to use: Swing your axe at your own golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `0.2, 0.3, 0.4` | Share of its maximum health a mended golem regains at levels 1, 2 and 3. |
| `absorption` | `6` | Absorption points a mended golem gains. |
| `absorptionTicks` | `200` | Ticks the absorption lasts. |
| `absorptionPerPlate` | `4` | Absorption points one bark plate on the golem stands for. |
| `spacingMillisByLevel` | `6000, 5000, 4000` | Milliseconds before the same golem can be mended again at levels 1, 2 and 3. |
| `golemHitStacks` | `1` | Sunder stacks one hit of your golem adds on a creature that already carries your Sunder. |
| `trackedGolems` | `64` | Most golems whose mend spacing is remembered before it is reset. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Axes leading Herbalism makes the **Verdant Reaver**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#axes)

[← Previous](/adapt/mutation-abilities/axes#golemancy "Clockwork Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#hunter "Feral Reaver")

### Forest Keeper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forest Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper.f7e2a4a2436c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Forest Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper.07e2d6de3ddb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Forest Keeper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper-pack.69ec9232cfd9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Forest Keeper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper-pack.5096dbc6a1fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Forest Keeper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper-plain.4f5b0752e4e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Forest Keeper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper-plain.482795f4c4ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each natural tree you fell replants itself, and young saplings nearby grow into full trees. The stump is replanted from a sapling you carry; saplings within 12 blocks grow, one a tick. Trees grown this way give no XP and grow nothing when felled.

How to use: Fell a natural tree with Timberfall.

| Key | Default | What it does |
|---|---|---|
| `treesByLevel` | `1, 2, 3` | Saplings grown into full trees per natural fell at levels 1, 2 and 3. |
| `radius` | `12` | Blocks around the stump searched for saplings. |
| `heightRange` | `2` | Blocks above and below the stump searched for saplings. |
| `maxSearched` | `4096` | Most blocks read while searching for saplings after one fell. |
| `maxTreeBlocks` | `512` | Most blocks one grown tree may place; larger trees are skipped. |
| `ticksPerTree` | `1` | Ticks between two trees growing. |
| `delayTicks` | `3` | Ticks after the first log before the stump is replanted, once the tree has fallen. |
| `cooldownMillis` | `0` | Cooldown after a tree is tended, in milliseconds. |

### Green Sap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Green Sap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap.50c0a417e75f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Green Sap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap.1ba375b2df81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Green Sap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap-pack.015d2255b85d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Green Sap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap-pack.0f1fe8f3438c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Green Sap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap-plain.b876f8f6cac2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Green Sap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap-plain.7a09570801b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 0.5 s.

Full-strength axe hits heal you, paid for in food. Each heal costs one food point, saturation first, at most twice a second, and only while you are hurt and have more than 6 food.

How to use: Hit a creature with a fully charged axe swing while hurt.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `500, 500, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 1.5, 2` | Health healed per qualifying hit at levels 1, 2 and 3. |
| `foodCost` | `1` | Food points one heal costs; saturation pays first. |
| `minFood` | `6` | Food level at or below which hits stop healing. |
| `minCharge` | `0.9` | Attack charge from 0 to 1 a hit needs to heal. |
| `eatVolume` | `0.2` | Volume of the soft bite heard on each heal. |

### Briar Haft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Briar Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft.44bd63893f5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Briar Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft.b069a51faea0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Briar Haft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft-pack.3c0caf070270-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Briar Haft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft-pack.0e0f7f6b3882-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Briar Haft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft-plain.6e2249806caf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Briar Haft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft-plain.e2efc2ae40dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Your thrown axe sprouts a ring of thorny berry bushes where it lands. They grow on soil, slow and prick whatever walks through, drop nothing and wither away when the time is up.

How to use: Throw your axe with Worldsplitter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 2.5, 3` | Radius of the bush ring in blocks at levels 1, 2 and 3. |
| `secondsByLevel` | `6, 8, 10` | Seconds the bushes stand at levels 1, 2 and 3. |
| `riseTicks` | `4` | Ticks the bushes take to grow from sprouts to full. |
| `groundReach` | `4` | Blocks searched up or down from the impact for the ground. |
| `columnStep` | `2` | Blocks each bush may step up or down to follow uneven ground. |

## Hunter {#hunter .pt-4 .pt-md-0}

Axes leading Hunter makes the **Feral Reaver**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#axes)

[← Previous](/adapt/mutation-abilities/axes#herbalism "Verdant Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#kinetics "Kinetic Reaver")

### Blood Up

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up.3a641bdc73c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up.5f2a58e70aa4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Up, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up-pack.d57b707d181a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood Up, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up-pack.fe0edcc68adc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Up, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up-plain.fd28cfa0457f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood Up, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up-plain.9cf9933f90c9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every axe swing or Worldsplitter throw that lands builds a damage ramp that holds 3.5 seconds after your last hit and does not reset when you switch targets. With Apex Predator, its ramp stops resetting on a switch too while you hold an axe.

How to use: Keep landing axe swings and throws.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `6, 8, 10` | Most stacks at levels 1, 2 and 3. |
| `perStackByLevel` | `0.06, 0.08, 0.1` | Axe damage each stack adds at levels 1, 2 and 3, as a share. |
| `holdMillis` | `3500` | Milliseconds the stacks hold after the last hit. |

### Culling Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Culling Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw.9a5ab670008b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Culling Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw.a3ac32c22e12-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Culling Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw-pack.dca5473f9ee8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Culling Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw-pack.55109438b1ff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Culling Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw-plain.964be4d4908f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Culling Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw-plain.90b73c2c1852-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

A thrown axe kills a badly wounded mob outright and leaps on to the next wounded hostile. Bosses, named mobs and players are never culled; a wounded player takes extra throw damage instead.

How to use: Throw your axe at a badly wounded mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thresholdByLevel` | `0.25, 0.3, 0.35` | Health share at or under which a struck mob is culled at levels 1, 2 and 3. |
| `maxHealthByLevel` | `60, 80, 100` | Most max health a culled mob may have at levels 1, 2 and 3. |
| `chainsByLevel` | `1, 2, 3` | Leaps to further wounded hostiles after a cull at levels 1, 2 and 3. |
| `chainRange` | `8` | Blocks a leap reaches for the next wounded hostile. |
| `chainHealthShare` | `0.5` | Health share at or under which a hostile can be leapt to. |
| `playerThreshold` | `0.3` | Health share at or under which a struck player takes the bonus. |
| `playerBonus` | `0.4` | Extra throw damage a wounded player takes, as a share of the axe's damage. |
| `cullMargin` | `2` | Cull damage as a multiple of the remaining health, so resistance cannot leave it standing. |

### Brought Low

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brought Low" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low.df12bcdda61e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brought Low" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low.6b3fafe6c946-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brought Low, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low-pack.8293c79ba4ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brought Low, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low-pack.e31dc0ec706f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brought Low, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low-plain.9f14ceb14a22-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brought Low, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low-plain.06aec7e1c56b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Fully shredding big game stops its special attack for a few seconds, slows it, and doubles the Apex Predator ramp you build on it. Bosses are only slowed.

How to use: Shred big game to the full Sunder cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lockSecondsByLevel` | `4, 6, 8` | Seconds the special attack stays locked at levels 1, 2 and 3. |
| `slownessByLevel` | `0, 1, 1` | Slowness amplifier at levels 1, 2 and 3; 0 is Slowness I. |
| `perMobCooldownMillisByLevel` | `12000, 10000, 8000` | Milliseconds before the same creature can be locked again at levels 1, 2 and 3. |
| `apexStepScale` | `2` | How many times faster Apex Predator's ramp builds on a locked creature. |
| `outlineTicks` | `10` | Ticks the dull red outline shows on a locked creature. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Axes leading Kinetics makes the **Kinetic Reaver**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#axes)

[← Previous](/adapt/mutation-abilities/axes#hunter "Feral Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#nether "Infernal Reaver")

### Momentum Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw.2b89af02c147-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw.a0bc9da8ed0a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Momentum Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw-pack.489b86e46d45-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Momentum Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw-pack.4dc590f8b20a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Momentum Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw-plain.40461c234484-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Momentum Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw-plain.44e09a6413db-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Throw while moving fast: your speed adds to the axe's damage and flight, and its landing blasts creatures away.

How to use: Throw with Worldsplitter while sprinting or moving fast.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumSpeed` | `0.12` | Slowest horizontal speed, in blocks per tick, a throw needs to carry momentum. |
| `speedFactorByLevel` | `1.5, 2, 2.5` | Damage share gained per block per tick of speed at levels 1, 2 and 3. |
| `capByLevel` | `1, 1.25, 1.5` | Most damage share a throw can gain at levels 1, 2 and 3. |
| `maxFlightBoost` | `0.5` | Flight speed share added at the damage cap; less below it. |
| `forceByLevel` | `1.5, 2, 2.5` | Landing smash knockback multiplier at levels 1, 2 and 3. |

### Timber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber.ee8225766382-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Timber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber.3d1d0c93c0e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Timber, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber-pack.6c8292e0e59f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Timber, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber-pack.17d64e303339-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Timber, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber-plain.8c0f4ec93bce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Timber, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber-plain.428d035f28f7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Creatures you kill with the axe are flung along your swing, hitting and knocking down whatever they strike.

How to use: Kill a creature with an axe swing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.2, 1.6, 2` | Speed the body is flung at, in blocks per tick, at levels 1, 2 and 3. |
| `sprintScale` | `1.5` | Fling speed multiplier while sprinting. |
| `struckByLevel` | `4, 6, 8` | Most creatures one body strikes at levels 1, 2 and 3. |
| `bonusByLevel` | `4, 6, 8` | Damage added to the overkill each struck creature takes, at levels 1, 2 and 3. |
| `reachBlocks` | `6` | Blocks from the death spot the body can strike within. |
| `flightTicks` | `20` | Ticks the body is tracked for strikes. |
| `knockdownTicks` | `20` | Ticks of slowness a struck creature is knocked down for. |
| `knockdownAmplifier` | `1` | Slowness amplifier of the knockdown; 1 is Slowness II. |
| `knockback` | `0.5` | Push along the path a struck creature takes, in blocks per tick. |
| `lift` | `0.2` | Upward lift on the flung body and struck creatures. |

### Counterweight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Counterweight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight.7e5d9a6223c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Counterweight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight.8a524d7f8e34-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Counterweight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight-pack.7dc22d3b83b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Counterweight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight-pack.42293b8c1f4f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Counterweight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight-plain.2852d9605f36-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Counterweight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight-plain.48b80a390195-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With an axe in hand you resist knockback, and each shove you resist adds damage to your next axe hit.

How to use: Hold an axe while taking knockback, then hit with it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistByLevel` | `0.5, 0.75, 1` | Share of knockback resisted at levels 1, 2 and 3. |
| `damagePerChargeByLevel` | `2, 3, 4` | Damage each stored charge adds to the next axe hit, at levels 1, 2 and 3. |
| `maxCharges` | `3` | Most charges held at once. |
| `pushForce` | `0.6` | Windburst push strength of a release with one charge. |
| `pushForcePerCharge` | `0.2` | Push strength added per charge spent. |
| `lift` | `0.3` | Upward part of the fallback push, as a share of its strength. |
| `blastWindowMillis` | `100` | Milliseconds an explosion's damage is matched to the knockback that follows it. |

## Nether {#nether .pt-4 .pt-md-0}

Axes leading Nether makes the **Infernal Reaver**. [Swap lead to Nether](/adapt/mutation-abilities/nether#axes)

[← Previous](/adapt/mutation-abilities/axes#kinetics "Kinetic Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#pickaxes "Deep Reaver")

### Withering Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite.903193e0753c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite.593900c1c7d9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Withering Bite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite-pack.00aa07b5aaa9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Withering Bite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite-pack.1ae457b54ee6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Withering Bite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite-plain.805ba8c30924-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Withering Bite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite-plain.d71b4915dde3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Axe hits wither your target and every creature caught in Sundering Cleave. At full Sunder stacks, a withered target cannot heal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `amplifierByLevel` | `0, 0, 1` | Wither amplifier at levels 1, 2 and 3; 0 is Wither I. |
| `secondsByLevel` | `3, 4, 5` | Seconds the wither lasts at levels 1, 2 and 3; each hit refreshes it, never stacks it. |

### Soulfire Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulfire Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw.6f7278b84311-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulfire Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw.f07765252696-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soulfire Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw-pack.628ad42b18ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soulfire Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw-pack.747cf015cc5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soulfire Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw-plain.ccbb6f3b47f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soulfire Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw-plain.6bbc0c6c2e54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Worldsplitter leaves a ring of soul fire where it lands. The fire burns even fireproof mobs. Stand inside for Speed and Fire Resistance.

How to use: Throw your axe with Worldsplitter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius of the soul fire circle at levels 1, 2 and 3, in blocks. |
| `secondsByLevel` | `5, 6, 7` | Seconds the circle burns at levels 1, 2 and 3. Keep it below the cooldown so circles never overlap. |
| `dpsByLevel` | `2, 3, 4` | Soul-fire damage per second to creatures inside at levels 1, 2 and 3; fire immunity and Fire Resistance do not stop it. |
| `playerDpsByLevel` | `1, 1.5, 2` | Fire damage per second to other players inside at levels 1, 2 and 3; armor reduces it and Fire Resistance stops it. |
| `searTicks` | `20` | Ticks a creature keeps burning after its last pulse inside the circle. |
| `buffTicks` | `30` | Ticks of Fire Resistance and Speed I each pulse gives the thrower standing inside. |

### Slag Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slag Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst.12c04eb1ea13-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slag Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst.d0a327b9b619-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slag Burst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst-pack.d65615c5cf0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slag Burst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst-pack.e37b25dc587b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slag Burst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst-plain.3212d494576c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slag Burst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst-plain.7e3e1a2bd108-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Kill a target at full Sunder stacks with your axe to shower nearby enemies in molten slag. The burst burns them, strips armor and deals damage based on the slain target’s maximum health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius of the burst at levels 1, 2 and 3, in blocks. |
| `healthShareByLevel` | `0.25, 0.35, 0.45` | Share of the killed creature's maximum health dealt as fire damage at levels 1, 2 and 3. |
| `minDamage` | `3` | Least fire damage the burst deals to a creature. |
| `maxDamageByLevel` | `8, 10, 12` | Most fire damage the burst deals to a creature at levels 1, 2 and 3. |
| `burnSecondsByLevel` | `3, 4, 5` | Seconds creatures in the burst burn at levels 1, 2 and 3. |
| `shredStacks` | `2` | Sunder stacks each creature in the burst takes. |
| `spacingMillis` | `1000` | Milliseconds between two bursts of one player. |
| `playerMaxDamage` | `4` | Most fire damage a player in the burst takes. |
| `playerBurnSeconds` | `2` | Seconds a player in the burst burns. |
| `playerShredStacks` | `1` | Sunder stacks a player in the burst takes. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Axes leading Pickaxes makes the **Deep Reaver**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#axes)

[← Previous](/adapt/mutation-abilities/axes#nether "Infernal Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#ranged "Far-Sighted Reaver")

### Floor Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Floor Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker.eeecdd9484a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Floor Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker.332292478b56-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Floor Breaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker-pack.63117f86f64f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Floor Breaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker-pack.83bea5ad458f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Floor Breaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker-plain.a72542e5286d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Floor Breaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker-plain.af845957c441-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Fight with a pickaxe to cleave and shred like an axe. Ground Smashes crack nearby rock into your inventory, smelt ore and hit harder for every broken block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 1, 2` | Blocks of floor cracked around you at levels 1, 2 and 3. |
| `damagePerBlockByLevel` | `0.5, 0.75, 1` | Damage added to the smash per block broken at levels 1, 2 and 3. |
| `maxExtraDamage` | `8` | Most damage the broken floor may add. |
| `pickShare` | `0.85, 0.9, 0.95` | Pickaxe share of the equivalent axe's sustained damage. |

### Ore Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/2-ore-hatchet.22666041a597-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/2-ore-hatchet-pack.74699b127832-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/2-ore-hatchet-plain.b92f83941472-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Hurl your axe into an ore vein to mine connected blocks at the tier of your axe. The ore flies straight into your inventory, smelted where possible.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 8, 16` | Ore blocks split per throw at levels 1, 2 and 3. |

### Quarry Swing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Swing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing.65144a8f7c06-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Swing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing.56403a3b42f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quarry Swing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing-pack.d47e4bd0e2f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quarry Swing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing-pack.ba84791c181b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quarry Swing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing-plain.d42c1955f2e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quarry Swing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing-plain.83ef9e78767a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when one axe hit and Sundering Cleave's arc together strike two or more targets, you gain a hardening stack, up to a cap. Every few stacks raise your Resistance by one level, and the stacks fade a while after your last such swing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `2, 3, 4` | Most Stone Skin stacks cleaves can build at levels 1, 2 and 3. |
| `stacksPerTier` | `2` | Stacks per tier of Resistance, as Stone Skin counts them. |
| `creaturesNeeded` | `2` | Creatures one swing must catch, the main target included. |
| `stackMillis` | `8000` | Milliseconds a stack lasts after the last cleave that added one. |
| `effectTicks` | `160` | Ticks the resistance lasts after each stack. |

## Ranged {#ranged .pt-4 .pt-md-0}

Axes leading Ranged makes the **Far-Sighted Reaver**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#axes)

[← Previous](/adapt/mutation-abilities/axes#pickaxes "Deep Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#rift "Rifted Reaver")

### Ranger's Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ranger's Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/1-rangers-hatchet.926c9e9cee83-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ranger's Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/1-rangers-hatchet-pack.e28081aeb5aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ranger's Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/1-rangers-hatchet-plain.2bc8a978d3b5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: axes you throw with Worldsplitter (left-click the air with an axe) fly faster. From level 2, an axe that hits a target also strikes the next target just behind it, and from level 3, one that hits a block strikes the nearest target near that spot, each for part of the axe's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedBonus` | `0.3` | Speed bonus used when Force Shot is not registered, as a share of the throw. |
| `pierceLevel` | `2` | Level from which the axe pierces one more creature. |
| `bounceLevel` | `3` | Level from which a block hit bounces into a creature. |
| `extraHitShare` | `0.5` | Share of the axe's melee damage a pierce or bounce hit deals. |
| `pierceReach` | `6` | Blocks past the first creature a pierce reaches. |
| `bounceReach` | `5` | Blocks around a block hit the bounce seeks a creature in. |
| `maxTracked` | `256` | Most throws remembered at once. |
| `moddedGravityShare` | `0.4` | Share of normal gravity a modded thrown axe keeps, for a flatter arc. |

### Recoil Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw.cfb9b3649211-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recoil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw.0636378a4503-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Recoil Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw-pack.2e98caf979e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Recoil Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw-pack.d605ff7637c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Recoil Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw-plain.87bbd14083b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Recoil Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw-plain.590e34bd8b6c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Arrows apply Sundering Cleave. Hit fully shredded prey to send a fan of splinters through enemies behind it. A midair axe throw kicks you backwards.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushShareByLevel` | `0.5, 0.75, 1` | Share of Lunge Shot's push at levels 1, 2 and 3. |
| `push` | `1` | Push in blocks per tick when Lunge Shot is not registered. |
| `splits` | `2, 3, 4` | Additional targets behind fully sundered prey. |
| `splitShare` | `0.5, 0.7, 0.9` | Fraction of the arrow hit each secondary target takes. |
| `reach` | `8` | Maximum distance behind the first target, in blocks. |

### Felling Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow.05bbb7469153-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow.17b99c0ac2d5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felling Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow-pack.89beee0f7d6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felling Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow-pack.9be1811a9812-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felling Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow-plain.d36ee40242f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felling Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow-plain.d5aa4fb7ccce-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 5 s, 4 s, 3 s at levels 1, 2 and 3.

Draw a bow with an axe on your hotbar to chop nearby monsters away without lowering your aim. An axe hit slams levitating foes or airborne targets marked by your arrows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slamByLevel` | `3, 5, 7` | Damage the slam deals on landing at levels 1, 2 and 3. |
| `slamSpeed` | `1.5` | Downward speed of the slam, in blocks per tick. |
| `maxWaitTicks` | `60` | Most ticks to wait for the mob to land before the slam is dealt where it is. |
| `markMillis` | `4000` | How long an arrow's mark on a creature in the air lasts, in milliseconds. |
| `guardTicks` | `80, 60, 40` | Ticks between defensive axe strikes while drawing a bow. |
| `guardPush` | `0.86, 1.04, 1.22` | Speed of the defensive knockback in blocks per tick. |

## Rift {#rift .pt-4 .pt-md-0}

Axes leading Rift makes the **Rifted Reaver**. [Swap lead to Rift](/adapt/mutation-abilities/rift#axes)

[← Previous](/adapt/mutation-abilities/axes#ranged "Far-Sighted Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#seaborne "Tidal Reaver")

### Homing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/1-homing-hatchet.07d985940512-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Homing Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/1-homing-hatchet-pack.e434eb8c9fb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Homing Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/1-homing-hatchet-plain.4449123015c0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a mob or player not too far from you, the target is dragged a few blocks toward you and the axe drops straight into your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnRangeByLevel` | `24, 36, 48` | Farthest a hit may be from you for the axe to come back, in blocks, at levels 1, 2 and 3. |
| `dragBlocksByLevel` | `3, 4, 6` | Blocks a struck creature is dragged toward you at levels 1, 2 and 3. |
| `velocityPerBlock` | `0.22` | Launch speed per block of drag, in blocks per tick. |
| `lift` | `0.2` | Upward speed added to the drag so targets clear the ground. |

### Long Chop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Chop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/2-long-chop.ffe0bd48e1f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Chop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/2-long-chop-pack.c816bef4f97f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Chop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/2-long-chop-plain.46a219112807-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s, 1.5 s, 1 s at levels 1, 2 and 3.

Sundering Cleave reaches distant enemies through open space. Right-click a distant log column with an axe to take the top log through the rift.

How to use: Right-click the air at a distant log with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 1500, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach to the log in blocks at levels 1, 2 and 3. |
| `columnHeight` | `32` | Most logs climbed to find the top of a column. |
| `cleaveReach` | `5, 7, 9` | Sundering Cleave radius through open space in blocks. |

### Splitting Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink.d45b2d1f7a26-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink.d3b9a75b0a44-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splitting Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink-pack.d346c6888eb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splitting Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink-pack.422050f8f188-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splitting Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink-plain.e28421603761-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splitting Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink-plain.c140f7e56a2a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 7 s, 5 s, 3 s at levels 1, 2 and 3.

An axe blow against a raised shield or a crouched strike on your pursuer pushes the target through a short rift. Walls, flames and protected land stop the blink.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocks the target is blinked back at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Axes leading Seaborne makes the **Tidal Reaver**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#axes)

[← Previous](/adapt/mutation-abilities/axes#rift "Rifted Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#stealth "Silent Reaver")

### Tidebound Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidebound Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/1-tidebound-axe.ca6905a3aad8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tidebound Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/1-tidebound-axe-pack.1e172ad9d0e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tidebound Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/1-tidebound-axe-plain.614532ba649b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

A thrown axe returns faster when wet. In rain the impact calls lightning. Nearby mobs take half the strike and gain a Sunder stack. Being wet halves the time between bolts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1.2` | Return speed of the axe in blocks per tick while dry. |
| `wetSpeedByLevel` | `1.25, 1.5, 2` | Return speed multiplier while you are wet at levels 1, 2 and 3. |
| `maxReturnTicks` | `40` | Most ticks a return may take, however far the axe flew. |
| `lightningLevel` | `1` | Level from which Storm Strike calls lightning where the axe lands in rain. |
| `boltDamage` | `6, 8, 10` | Lightning damage without Storm Strike at each level. |
| `boltRadius` | `2` | Distance from the impact that catches nearby creatures. |
| `boltTicks` | `240, 180, 120` | Ticks between bolts, halved when wet. |

### Jet Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave.dd65a01643ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Jet Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave.c179fa73cdda-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Jet Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave-pack.51831aea4c56-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Jet Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave-pack.f428b9a868aa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Jet Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave-plain.34441c4bd916-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Jet Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave-plain.40d1f0eca08c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3. Requires [Hydro Jet](/adapt/28-skill-seaborne#hydro-jet-seaborne-hydro-jet).

Hydro Jet cuts through up to eight creatures along your path. Each takes a full axe hit and one Sunder stack if learned. Follow with an axe swing for a circular cleave.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | How long after the jet the hit still counts at levels 1, 2 and 3, in milliseconds. |
| `radius` | `3` | Reach of the ring without Sundering Cleave, in blocks. |
| `damageShare` | `0.5` | Share of the hit dealt to each mob in the ring without Sundering Cleave. |
| `maxTargets` | `8` | Most mobs the ring strikes. |
| `pathRadius` | `2` | Reach of the axe along the jet path. |
| `sweepTicks` | `8` | Ticks to watch the jet path. |

### Driftwood Hide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Driftwood Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide.f51b10f0b640-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Driftwood Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide.3a7fe88b969b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Driftwood Hide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide-pack.300fa1526d9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Driftwood Hide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide-pack.e79cec7d0775-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Driftwood Hide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide-plain.46d2d2084cec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Driftwood Hide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide-plain.2a621760525e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Tidal Ward](/adapt/28-skill-seaborne#tidal-ward-seaborne-pressure-diver).

Axe blows drench you in spray, activating Seaborne skills even on dry ground. Chop a log while wet to build extra Tidal Ward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardPerLogByLevel` | `1, 1.5, 2` | Ward points added per log at levels 1, 2 and 3. |
| `sprayMillis` | `4000, 6000, 8000` | Milliseconds you count as wet after landing an axe blow. |

## Stealth {#stealth .pt-4 .pt-md-0}

Axes leading Stealth makes the **Silent Reaver**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#axes)

[← Previous](/adapt/mutation-abilities/axes#seaborne "Tidal Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#swords "Bladed Reaver")

### Silent Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet.109489c2c4fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet.852af7e38f78-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet-pack.7d8d002cb7d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Silent Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet-pack.67da814675f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet-plain.4fcb146e602d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Silent Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet-plain.8faf0350d704-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a mob that is not hunting you and is facing away or cannot see you, it deals bonus damage, as an unseen strike. At higher levels, if that mob dies, the axe comes straight back to your hand, ready to throw again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `assassinateByLevel` | `0.6, 0.8, 1` | Share of Assassinate's strike the throw lands at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2.5` | Assassinate's damage multiplier on the axe's melee damage. |
| `returnLevel` | `2` | Level from which a kill brings the axe straight back. |
| `killWindowMillis` | `1000` | Milliseconds after the hit a death still counts as the throw's kill. |

### Leaf Curtain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leaf Curtain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/2-leaf-curtain.1076b23821af-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leaf Curtain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/2-leaf-curtain.370e02044d91-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Leaf Curtain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/2-leaf-curtain-pack.936392e57a1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Leaf Curtain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/2-leaf-curtain-plain.0b85d3965cd9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 18 s, 14 s, 10 s at levels 1, 2 and 3.

Sneak and break leaves with an axe. Leaves fall from the branch as you and your gear vanish. Mobs chasing you lose track of you, and other mobs cannot target you until the effect ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 14000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `4000, 6500, 9000` | How long you stay hidden at levels 1, 2 and 3, in milliseconds. |
| `curtainRadius` | `2.5` | Radius of the falling-leaf curtain on modded servers, in blocks. |

### Blinding Splinter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blinding Splinter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter.5d61424cf667-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blinding Splinter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter.5d9d12b09180-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blinding Splinter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter-pack.d196c8480870-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blinding Splinter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter-pack.8a45345f5e92-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blinding Splinter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter-plain.b92ecf28d657-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blinding Splinter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter-plain.1b6e3a0341b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

An axe hit from behind strikes harder and fully shreds a mob with Sundering Cleave. Throw your axe at a creature that just spotted you to blind it and slip away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindMillisByLevel` | `2000, 3000, 4000` | How long the mob stays blind at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `2000` | Milliseconds after a mob spots you that a throw at it counts. |
| `meldTicks` | `60` | Ticks of Shadowmeld concealment the splinters give you. |
| `maxTracked` | `256` | Most mobs remembered as having spotted someone at once. |
| `rearBonus` | `0.3, 0.5, 0.7` | Extra melee damage from behind at each level. |

## Swords {#swords .pt-4 .pt-md-0}

Axes leading Swords makes the **Bladed Reaver**. [Swap lead to Swords](/adapt/mutation-abilities/swords#axes)

[← Previous](/adapt/mutation-abilities/axes#stealth "Silent Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#taming "Wild Reaver")

### Red Arc

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/1-red-arc.246fd694b9c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Red Arc, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/1-red-arc-pack.342be93179e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Red Arc, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/1-red-arc-plain.fc484a3aeaef-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your axe hits a target, up to a few of the side targets Sundering Cleave's arc also strikes start to bleed, taking small hits of damage for a few seconds. The bleed is weaker than a sword's Witherblade bleed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `3, 4, 6` | Cleaved mobs that start bleeding per swing at levels 1, 2 and 3. |
| `strengthByLevel` | `0.5, 0.7, 0.9` | Strength of the bleed next to a sword's own at levels 1, 2 and 3. |
| `damagePerPulse` | `1` | Damage of a full-strength bleed pulse. |
| `durationMillis` | `3000` | Bleed length in milliseconds when Bloody Blade is not registered. |

### Axe Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte.5e230a6028f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Axe Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte.4088d05b4cec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Axe Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte-pack.d0ce44ea0820-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Axe Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte-pack.f28d6fc08166-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Axe Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte-plain.60aff6c3c65a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Axe Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte-plain.b32fcd148d1f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Riposte Window](/adapt/30-skill-swords#riposte-window-sword-riposte-window).

Counter with an axe after blocking to strip armor. A critical axe hit also opens a bleeding cut across the whole arc for four seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Sunder stacks the riposte puts on at levels 1, 2 and 3. |
| `criticalBonus` | `3.5, 5, 6.5` | Extra damage to creatures in a critical arc at each level. |
| `criticalTicks` | `120, 100, 80` | Ticks between critical arcs at each level. |
| `intervalTicks` | `5` | Ticks between bleed pulses. |
| `pulses` | `16` | Bleed pulses after the initial cut. |
| `bleedDamage` | `0.6` | Damage per bleed pulse. |

### Flowing Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flowing Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe.748d2212a402-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flowing Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe.fc073a48c28b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flowing Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe-pack.6798dded82c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flowing Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe-pack.65cfa52478e9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flowing Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe-plain.9ed83072ea60-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flowing Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe-plain.dad041d34746-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each axe hit adds a stack of attack speed, up to a cap. The stacks reset when you go a few seconds without an axe hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerStackByLevel` | `0.04, 0.06, 0.08` | Attack speed added per stack at levels 1, 2 and 3, as a share of base speed. |
| `capByLevel` | `3, 4, 5` | Most stacks at levels 1, 2 and 3. |
| `windowMillis` | `3000` | Milliseconds a stack holds after the last axe hit. |

## Taming {#taming .pt-4 .pt-md-0}

Axes leading Taming makes the **Wild Reaver**. [Swap lead to Taming](/adapt/mutation-abilities/taming#axes)

[← Previous](/adapt/mutation-abilities/axes#swords "Bladed Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#tragoul "Sanguine Reaver")

### Fetch the Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fetch the Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet.878d50701e6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fetch the Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet.7ae02df1158c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fetch the Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet-pack.77f7a171ba15-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fetch the Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet-pack.dc0c53752454-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fetch the Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet-plain.a38716e258f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fetch the Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet-plain.365f8b554206-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

An idle wolf fetches your thrown axe and the others chase what it hit. With Sundering Cleave, every pet bite strips armor and deals extra damage for each Sunder stack already on the target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wolfRangeByLevel` | `12, 16, 24` | Blocks around you a wolf and your pets are found in, at levels 1, 2 and 3. |
| `markMillisByLevel` | `4000, 6000, 8000` | How long the struck creature stays marked at levels 1, 2 and 3, in milliseconds. |
| `runSpeed` | `1.4` | Wolf running speed as a path speed. |
| `blocksPerTick` | `0.35` | Blocks a wolf covers per tick, used to time the fetch. |
| `maxFetchTicks` | `100` | Longest a fetch may take, in ticks. |
| `bitePerStack` | `0.1, 0.15, 0.2` | Bonus bite damage per Sunder stack at each level. |

### Launch and Snap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Launch and Snap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap.0c8e2cb43573-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Launch and Snap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap.5d85c3f50359-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Launch and Snap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap-pack.3fcc22bdc4a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Launch and Snap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap-pack.5373003b0b9e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Launch and Snap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap-plain.d8659975b2ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Launch and Snap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap-plain.d352fd4c793c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pets leap at creatures thrown by Ground Smash. A bite on a shredded mob pins it, giving you and your pets 25% more damage against it. Players are slowed briefly and bosses resist the pin.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRangeByLevel` | `6, 8, 10` | Blocks around you pets join from at levels 1, 2 and 3. |
| `biteByLevel` | `1.2, 1.35, 1.5` | Multiplier on each pet's bite at levels 1, 2 and 3. |
| `biteDamage` | `3` | Bite damage for a pet without an attack damage attribute. |
| `leapSpeed` | `0.9` | Leap speed toward the prey, in blocks per tick. |
| `leapLift` | `0.45` | Upward speed of the leap. |
| `biteDelayTicks` | `4` | Ticks between the leap and the bite. |
| `pinTicks` | `30, 40, 50` | Ticks held down after a bite on a shredded mob at each level. |
| `damageShare` | `0.25` | Extra damage share for the owner and pack while the mob is pinned. |
| `lockoutTicks` | `160` | Ticks before the same target can be held again. |

### Bark Coat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Coat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat.f6e153fe117d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bark Coat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat.cd9b655527b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bark Coat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat-pack.bfee5d989e3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bark Coat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat-pack.ef93f90dee49-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bark Coat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat-plain.69bb6a214564-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bark Coat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat-plain.b764fba3c675-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Axe hits grow bark on your nearest pets. Each stack absorbs two hearts and lasts 30 seconds after the last blow. Felling logs still coats the closest pet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most bark stacks a pet holds at levels 1, 2 and 3; each is two hearts. |
| `logsPerStackByLevel` | `8, 6, 4` | Logs per stack at levels 1, 2 and 3. |
| `petRange` | `16` | Blocks around you the pet is found in. |
| `holdTicks` | `1200` | Ticks the coat's ceiling lasts after the last stack. |
| `combatPets` | `1, 2, 3` | Nearby pets coated by each axe blow at each level. |
| `combatStacks` | `2, 3, 4` | Maximum bark stacks per pet in combat at each level. |
| `combatTicks` | `600` | Time in ticks before combat bark wears off. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Axes leading TragOul makes the **Sanguine Reaver**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#axes)

[← Previous](/adapt/mutation-abilities/axes#taming "Wild Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#unarmed "Iron-Fisted Reaver")

### Blood Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave.9b7155c73717-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave.c0ef727a62fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave-pack.f79c798f01cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave-pack.c4247683785d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave-plain.a2f41c335716-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave-plain.a2748493f54c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Every extra creature in the axe arc restores health. A cleaved kill sends a lance into the nearest enemy, scaling with the swing. Another lance can fire half a second later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healPerTargetByLevel` | `0.5, 0.75, 1` | Health healed per extra mob cleaved at levels 1, 2 and 3. |
| `healCapByLevel` | `3, 4, 5` | Most health one swing heals at levels 1, 2 and 3. |
| `lanceCooldownMillisByLevel` | `500, 500, 500` | Time between corpse lances at levels 1, 2 and 3, in milliseconds. |
| `lanceDamage` | `4` | Damage a corpse lance deals. |
| `lanceRange` | `8` | Blocks from the body a lance seeks an enemy in. |
| `killWindowMillis` | `1000` | Milliseconds after a cleave a death still counts as its kill. |
| `maxTracked` | `256` | Most cleaved mobs remembered at once. |
| `lanceMultiplier` | `1.25, 1.5, 2` | Lance damage as a multiple of the cleave hit, limited by victim health. |
| `lanceCap` | `24` | Maximum lance damage. |

### Grave Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/2-grave-hatchet.bd51589ac0aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grave Hatchet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/2-grave-hatchet-pack.22a2593ae078-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grave Hatchet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/2-grave-hatchet-plain.2949ae2d2743-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) kills its target, it bounces off the body into the nearest hostile mob nearby for part of its damage. At higher levels a bounce that kills can bounce again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceRangeByLevel` | `6, 8, 10` | Blocks from the corpse a bounce seeks a hostile mob in at levels 1, 2 and 3. |
| `bouncesByLevel` | `1, 2, 3` | Most bounces per kill at levels 1, 2 and 3; a bounce that kills may bounce again. |
| `damageShare` | `0.5` | Share of the axe's melee damage each bounce deals. |
| `killWindowMillis` | `1000` | Milliseconds after the hit a death still counts as the throw's kill. |
| `maxTracked` | `256` | Most struck mobs remembered at once. |

### Bone Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark.28be190ae400-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark.0f4363fcedd3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Bark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark-pack.7ed1f42ac933-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bone Bark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark-pack.f735b2941787-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Bark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark-plain.5bb3a1bb05c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bone Bark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark-plain.9f9cdb8a6150-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Bark Hide](/adapt/13-skill-axes#bark-hide-axe-bark-hide).

Each axe kill grows a bone plate and refreshes your other plates. A blow of four damage or more cracks one plate to soften the hit. When the plates run out, Bark Hide pays instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorbByLevel` | `0.35, 0.45, 0.55` | Share of a heavy hit the plate or spent bark takes at levels 1, 2 and 3. |
| `heavyHit` | `4` | Damage a hit must reach to count as heavy. |
| `chargeMillis` | `6000` | How long an axe kill's bone plate lasts, in milliseconds. |
| `maxPlates` | `1, 2, 3` | Bone plates held at each level. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Axes leading Unarmed makes the **Iron-Fisted Reaver**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#axes)

[← Previous](/adapt/mutation-abilities/axes#tragoul "Sanguine Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#agility "Fleet Bulwark")

### Haft Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Haft Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/1-haft-shove.e3be41020149-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Haft Shove, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/1-haft-shove-pack.7ace7e3a50ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Haft Shove, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/1-haft-shove-plain.754027871291-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your axe hits a target, every side target Sundering Cleave's arc strikes is shoved back and up. A mob you hit directly may also lose the item in its main hand, which drops only at that slot's own death drop chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shoveShareByLevel` | `0.5, 0.75, 1` | Share of Shockwave Clap's shove at levels 1, 2 and 3. |
| `disarmChanceByLevel` | `0.25, 0.4, 0.6` | Chance the main target drops its weapon at levels 1, 2 and 3. |
| `shove` | `0.9` | Outward shove at full strength, in blocks per tick. |
| `lift` | `0.4` | Upward shove at full strength, in blocks per tick. |

### Empty Handed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Empty Handed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed.2980b9b3497f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Empty Handed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed.d05c0ee3cc8d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Empty Handed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed-pack.a3462ae75510-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Empty Handed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed-pack.a9a9513f4c0c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Empty Handed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed-plain.fa280d91ebb6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Empty Handed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed-plain.a9077cbaa0df-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: for a few seconds after you throw an axe with Worldsplitter (left-click the air with an axe), your punches with an empty main hand add Sundering Cleave shred stacks, as axe hits do. An axe that comes back in that time goes to a free inventory slot, leaving your hand empty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `6000, 9000, 12000` | How long after a throw bare hand hits Sunder, at levels 1, 2 and 3, in milliseconds. |

### Splinter Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splinter Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles.874e4360b8bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splinter Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles.4fd520726abb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splinter Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles-pack.e91ef4e639fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splinter Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles-pack.ddb0faf430f9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splinter Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles-plain.ef17ad9910e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splinter Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles-plain.e4f8a88b66af-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Every barehanded hit adds a Sunder stack and deals extra damage for each existing stack. Punch while your axe is in flight to strike the whole Sundering Cleave arc.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Bare hand damage added per Sunder stack on the target at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Axes's Fuel takes 5 durability from your axe. The settings are in `adaptations/adapt/axes/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the axe. |

## See also

[← Architect](/adapt/mutation-abilities/architect) · [All mutations](/adapt/mutation-abilities) · [Blocking →](/adapt/mutation-abilities/blocking)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Axes upgrades](/adapt/upgrades/axes). Skill: [Axes](/adapt/13-skill-axes).
