---
title: "Mutation Abilities - Architect"
description: "The abilities of every mutation Architect leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Agility](/adapt/mutation-abilities/agility) · [All mutations](/adapt/mutation-abilities) · [Axes →](/adapt/mutation-abilities/axes)

Choose a partner below to see the three abilities you get when **Architect** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/architect/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/architect/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Architect leading Agility makes the **Fleet Mason**. [Swap lead to Agility](/adapt/mutation-abilities/agility#architect)

[← Previous](/adapt/mutation-abilities/agility#unarmed "Iron-Fisted Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#axes "Cleaving Mason")

### Free Climb

<div class="adapt-demo">
<video aria-label="First-person demonstration of Free Climb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb.699b0df02021-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Free Climb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb.31aaa21de1d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Free Climb, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb-pack.47e170f21417-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Free Climb, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb-pack.1ad4d2982aa2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Free Climb, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb-plain.42bb9ee7600b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Free Climb, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/1-free-climb-plain.c1e0980b2c49-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you placed are holds. Cling to them in mid-air, build from the wall while you hang, then kick off with your mid-air charges back.

How to use: Sneak in the air beside a block you placed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hangMillisByLevel` | `3000, 5000, 8000` | Longest one latch holds you at levels 1, 2 and 3, in milliseconds. |
| `budgetMillisByLevel` | `8000, 12000, 20000` | Hang time per airtime at levels 1, 2 and 3, in milliseconds; standing on the ground refills it. |
| `holdMinAgeMillis` | `10000` | How old a block you placed must be before it holds you, in milliseconds. |
| `launchBonusByLevel` | `0.2, 0.35, 0.5` | Share added to the kick off the wall at levels 1, 2 and 3. |
| `reachBonusByLevel` | `1, 2, 3` | Extra block reach while hanging at levels 1, 2 and 3, in blocks. |
| `launchSpeed` | `0.625` | Upward speed of a kick before the bonus, in blocks per tick. |
| `faceReach` | `0.6` | Most gap between your body and the wall face that still latches, in blocks. |
| `refreshTicks` | `20` | Ticks between refreshes of the hover where the server has no gravity attribute. |
| `latchChips` | `6` | Block chips shown at your hands on a latch for players without the client mod. |
| `launchRingPoints` | `10` | Dust points in the ring left on the wall by a kick, for players without the client mod. |

### Skirmisher's Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skirmisher&#x27;s Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick.841ad6e8e45b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skirmisher&#x27;s Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick.1578510dc0f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skirmisher&#x27;s Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick-pack.c446e20297cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skirmisher&#x27;s Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick-pack.886a047eb5a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skirmisher&#x27;s Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick-plain.ec3dae8e6d28-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skirmisher&#x27;s Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/2-skirmishers-brick-plain.ec055c819656-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Brickbat](/adapt/12-skill-architect#brickbat-architect-brickbat).

Running lets you throw blocks harder and more often. At full speed the wait is halved. An airborne hit restores a mid-air charge and Air Dash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `topMultiplierByLevel` | `1.5, 2, 2.5` | Damage multiplier at full Slipstream speed or in the air after an Air Dash, at levels 1, 2 and 3. |
| `damageCap` | `24` | Most damage one multiplied throw deals. |
| `refundsPerAirtime` | `3` | Charge refunds per airtime from mid-air hits. |
| `playerMultiplierCap` | `1.5` | Highest multiplier against players, where Brickbat may hit players. |
| `sprintSpeed` | `0.28` | Run speed in blocks per tick where the bonus starts without Slipstream. |
| `topSpeed` | `0.42` | Run speed in blocks per tick that gives the full bonus without Slipstream. |
| `waitShareAtTop` | `0.5` | Share of the normal Brickbat wait at top speed. |
| `runHoldMillis` | `600` | How long a throw keeps Slipstream's build-up through the swing, in milliseconds. |
| `refundSparks` | `6` | White sparks at your feet on a refund, for players without the client mod. |

### Slide Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall.4a6e788b3ee4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall.3613b8d494bb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slide Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall-pack.79fa4012d876-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slide Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall-pack.548cb9314f67-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slide Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall-plain.0367d42a5e0a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slide Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-agility/3-slide-wall-plain.8aee02a6a6cc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

Slide while holding blocks and a wall of them rises behind you, then folds back into your pack a few seconds later.

How to use: Sprint, then tap sneak, with blocks in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 5, 5` | Wall width in blocks at levels 1, 2 and 3. |
| `heightByLevel` | `2, 2, 3` | Wall height in blocks at levels 1, 2 and 3. |
| `lastsMillisByLevel` | `6000, 9000, 12000` | How long the wall stands at levels 1, 2 and 3, in milliseconds. |
| `behindBlocks` | `2` | Blocks behind you the wall rises. |
| `riseDelayTicks` | `6` | Ticks after the slide input before the wall rises. |
| `sprintGraceMillis` | `350` | How long after a sprint ends the sneak still counts as the slide input, in milliseconds. |
| `playerGap` | `1` | Cells within this many blocks of another player stay open. |
| `pushClearance` | `0.05` | Extra gap between a pushed mob and the wall's far face, in blocks. |
| `leaseGraceTicks` | `20` | Ticks the blocks stay held past the fold, so the fold always runs first. |

## Axes {#axes .pt-4 .pt-md-0}

Architect leading Axes makes the **Cleaving Mason**. [Swap lead to Axes](/adapt/mutation-abilities/axes#architect)

[← Previous](/adapt/mutation-abilities/architect#agility "Fleet Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#blocking "Shielded Mason")

### Felling Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line.76fcc35c80af-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line.5635f1caef8d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felling Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line-pack.50fec2f21912-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felling Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line-pack.a0cdbcd0ad3f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felling Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line-plain.6b8afb1555fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felling Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/1-felling-line-plain.b5b685742b39-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Timberfall](/adapt/upgrades/axes#timberfall-upgraded-axes-timberfall).

Fell a tree in the stance Timberfall leaves free and it falls along your aim, landing as a log beam that bridges gaps and crushes what it lands on.

How to use: Break a natural log with an axe in the stance Timberfall does not use (standing, by default).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beamLengthByLevel` | `12, 20, 32` | Longest beam in logs at levels 1, 2 and 3; the rest of the tree goes to your inventory. |
| `crushPerLogByLevel` | `2, 3, 4` | Damage per log that lands on a creature, from where it stands to the crown, at levels 1, 2 and 3. |
| `crushCapByLevel` | `16, 24, 32` | Most crush damage one creature takes at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Share of the crush damage a player takes. |
| `playerCap` | `8` | Most crush damage a player takes. |
| `sunderStacks` | `1` | Sunder stacks a crushed creature gets. |
| `flatTicks` | `20` | Ticks a crushed creature is knocked flat (Slowness). |
| `flatAmplifier` | `3` | Slowness amplifier while knocked flat (3 is Slowness IV). |
| `tipTicks` | `10` | Ticks the trunk takes to tip over before it lands. |
| `maxTreeLogs` | `256` | Most logs one toppled tree is scanned for. |

### Stake Ring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stake Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring.0439911eb4cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stake Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring.05d622f9aada-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stake Ring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring-pack.d080539502b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stake Ring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring-pack.cea74ff6ac74-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stake Ring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring-plain.ff726d18cbed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stake Ring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/2-stake-ring-plain.05541adbda11-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Where your thrown axe lands, a ring of log stakes bursts up and pens the mobs inside. Mobs knocked into a stake are hurt and sundered.

How to use: Throw your axe with logs in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Ring radius in blocks at levels 1, 2 and 3. |
| `standMillisByLevel` | `6000, 8000, 10000` | How long the stakes stand at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `4000, 5000, 6000` | How long the ring pulls escaping mobs inside at levels 1, 2 and 3, in milliseconds. |
| `stakeDamageByLevel` | `4, 5, 6` | Damage a mob knocked into a stake takes at levels 1, 2 and 3. |
| `sunderStacks` | `1` | Sunder stacks a stake hit adds. |
| `stakeHeight` | `2` | Stake height in blocks. |
| `stakesPerLog` | `2` | Stake blocks one log pays for. |
| `playerGap` | `2` | Cells within this many blocks of a player stay open, and the axe must land at least this far past the ring from you. |
| `knockWindowTicks` | `15` | Ticks after your blow during which a mob hitting a stake counts as knocked into it. |
| `stakeGateTicks` | `20` | Ticks between stake hits on the same mob. |
| `checkTicks` | `5` | Ticks between stake contact checks. |
| `touchReach` | `0.1` | How close a mob's body must come to a stake to touch it, in blocks. |
| `leaseGraceTicks` | `20` | Ticks the stakes stay held past the fold, so the fold always runs first. |

### Clearcut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clearcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut.5d874dcabf05-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clearcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut.806313f4da71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clearcut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut-pack.2e6467714a73-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clearcut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut-pack.5da48bb91280-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clearcut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut-plain.ccb665f8c13b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clearcut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-axes/3-clearcut-plain.8f2644bdf9c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Fell one tree inside your chalk guide and every tree standing in it comes down, logs straight to your pack.

How to use: Sneak-break a log inside a finished chalk guide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `treesByLevel` | `8, 16, 32` | Most trees one clearcut fells at levels 1, 2 and 3. |
| `blocksPerTickByLevel` | `32, 48, 64` | Blocks broken per tick at levels 1, 2 and 3. |
| `maxFootprint` | `64` | Widest guide footprint scanned for trunks, in blocks per side. |
| `verticalReach` | `8` | Blocks above and below the chopped log searched for trunk bases. |
| `maxLogsPerTree` | `256` | Most logs one tree is scanned for. |
| `durabilityPerLog` | `1` | Axe durability spent per log. |
| `leashBlocks` | `48` | The clearing stops when you move this many blocks from where it started. |

## Blocking {#blocking .pt-4 .pt-md-0}

Architect leading Blocking makes the **Shielded Mason**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#architect)

[← Previous](/adapt/mutation-abilities/architect#axes "Cleaving Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#brewing "Distilled Mason")

### Planted Rampart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart.a9484be194a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Planted Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart.a669d5364f4c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Planted Rampart, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart-pack.d702551fb5a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Planted Rampart, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart-pack.0ac27b88c107-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Planted Rampart, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart-plain.acb5db050b56-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Planted Rampart, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/1-planted-rampart-plain.e586e0178a08-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall).

Living Wall plants a rampart of the block in your hotbar instead of glass: bigger, lasting longer, following your chalk guide, and sending shots back. Sneak-punch it to fold it back into your inventory.

How to use: Plant Living Wall with blocks in your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Rampart width in blocks at levels 1, 2 and 3. |
| `heightByLevel` | `3, 3, 4` | Rampart height in blocks at levels 1, 2 and 3. |
| `lastsMillisByLevel` | `30000, 45000, 60000` | How long the rampart stands at levels 1, 2 and 3, in milliseconds. |
| `guideRange` | `8` | Farthest a chalk guide may run from you for the rampart to follow it, in blocks. |
| `playerReflectShare` | `0.5` | Share of its damage a player's shot keeps when the rampart sends it back. |
| `playerReflectCap` | `6` | Most damage a sent back shot deals a player. |
| `minReflectSpeed` | `1.2` | Least speed a sent back shot flies at, in blocks per tick. |
| `reflectClearance` | `0.3` | How far off the face a sent back shot starts, in blocks. |
| `reflectTrackMillis` | `10000` | How long a shot sent back at a player keeps its damage rule, in milliseconds. |
| `playerGap` | `1` | Cells within this many blocks of another player stay open. |
| `leaseGraceTicks` | `20` | Ticks the blocks stay held past the fold, so the fold always runs first. |

### Bastion Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step.8c046455a3e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bastion Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step.959ab593d9c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bastion Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step-pack.96806c34c663-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bastion Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step-pack.a89cd404524c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bastion Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step-plain.098222880346-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bastion Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/2-bastion-step-plain.df402e966f1c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3, counted from when it ends.

Each perfect block raises a step of your blocks under you, up to three high, and shoves back the mobs beside it.

How to use: Perfect Guard a melee hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxHeightByLevel` | `2, 3, 3` | Tallest the step grows at levels 1, 2 and 3, in blocks. |
| `standMillisByLevel` | `8000, 10000, 12000` | How long the step stands after its last rise at levels 1, 2 and 3, in milliseconds. |
| `shoveBlocksByLevel` | `2, 2, 3` | How far mobs beside the column are shoved at levels 1, 2 and 3, in blocks. |
| `rangedRisesByLevel` | `0, 0, 1` | Whether a blocked shot while on the step raises it too, at levels 1, 2 and 3 (1 on, 0 off). |
| `sinkTicksPerBlock` | `5` | Ticks between each block the step sinks. |
| `pvpHeight` | `1` | Tallest a step raised by a guard against a player grows, in blocks. |
| `pvpStandMillis` | `3000` | How long a step raised against a player stands, in milliseconds. |
| `liftVelocity` | `0.42` | Upward speed the rise gives you, in blocks per tick. |
| `placeDelayTicks` | `5` | Ticks after the lift before the block sets under you. |
| `shoveReach` | `1.2` | How far from the column's side mobs are shoved, in blocks. |
| `playerGap` | `1` | The step stays open while another player stands within this many blocks. |
| `watchTicks` | `2` | Ticks between checks of a standing step. |
| `leaseGraceTicks` | `40` | Ticks the blocks stay held past their longest stand, so the sink always runs first. |

### Counter Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Counter Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley.21e022761e6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Counter Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley.f6f7dbb0c644-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Counter Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley-pack.5cd0036c0d7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Counter Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley-pack.6f2c099d76e4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Counter Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley-plain.5b892f63c7a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Counter Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-blocking/3-counter-volley-plain.5e913749be4d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit your shield blocks loads a brick from your hotbar; a perfect guard, or a block at full load, fires them all back at the attacker. Stone volleys hit for about 7 to 17, obsidian up to 60.

How to use: Block hits with your shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLoadByLevel` | `3, 4, 5` | Most bricks loaded at levels 1, 2 and 3. |
| `heftMultiplierByLevel` | `1.2, 1.4, 1.6` | Brick damage per point of Brickbat heft at levels 1, 2 and 3. |
| `maxDamagePerBrick` | `12` | Most damage one brick deals. |
| `playerVolleyCap` | `8` | Most damage a whole volley deals a player. |
| `range` | `24` | Farthest attacker a volley reaches, in blocks. |
| `loadDecayMillis` | `6000` | How long a load lasts without another block, in milliseconds. |
| `recentStackMillis` | `10000` | A hotbar stack built from within this many milliseconds is never thrown. |
| `spacingTicks` | `2` | Ticks between the bricks of one volley. |

## Brewing {#brewing .pt-4 .pt-md-0}

Architect leading Brewing makes the **Distilled Mason**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#architect)

[← Previous](/adapt/mutation-abilities/architect#blocking "Shielded Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#chronos "Timeless Mason")

### Tinctured Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tinctured Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar.23fd321bd7dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tinctured Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar.51dda5427781-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tinctured Mortar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar-pack.332c69355112-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tinctured Mortar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar-pack.d088ca830919-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tinctured Mortar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar-plain.45d7be3f6d63-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tinctured Mortar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/1-tinctured-mortar-plain.4681a09a9a14-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you build with a splash or lingering potion in your off hand take in the brew. Helpful effects reach you, other players and pets standing on them; harmful ones reach hostile mobs. A creature the brew kills drops nothing.

How to use: Sneak-place blocks with a splash or lingering potion in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 8` | Blocks one potion sets into at levels 1, 2 and 3. |
| `lastsMillisByLevel` | `20000, 40000, 60000` | How long a block keeps the brew at levels 1, 2 and 3, in milliseconds. |
| `refreshMillis` | `2000` | How often creatures on a block get its effect again, in milliseconds. |
| `maxBlocks` | `256` | Most brewed blocks on the server at once. |
| `instantSpacingMillis` | `6000` | Least time between two Healing or Harming doses on one creature, in milliseconds. |

### Bell Jar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bell Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar.17ba2990ffe3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bell Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar.bd70c2eba5b3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bell Jar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar-pack.c6e3ef316ebc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bell Jar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar-pack.4ab6454c644e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bell Jar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar-plain.445796a70070-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bell Jar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/2-bell-jar-plain.419419d1ce18-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A potion you throw lands under a glass ring that keeps mobs inside the splash and makes a lingering cloud last longer. A harmful splash lands once more on the mobs still inside.

How to use: Throw a splash or lingering potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `standMillisByLevel` | `6000, 8000, 10000` | How long the glass stands and holds the mobs at levels 1, 2 and 3, in milliseconds. |
| `cloudMultiplierByLevel` | `1.5, 2, 2.5` | How many times as long a lingering cloud under the glass lasts at levels 1, 2 and 3. |
| `reapplyShare` | `0.5` | Share of a harmful splash's duration it lands again with on hostiles still inside. |
| `reapplyDelayMillis` | `3000` | Time after the splash the harmful brew lands again, in milliseconds. |
| `splashRadius` | `4` | Splash radius in blocks before Witch's Shelf widens it. |
| `cloudRadius` | `3` | Ring radius for a lingering cloud when the server cannot read the cloud's size. |
| `height` | `3` | Glass height in blocks. |
| `playerGap` | `2` | Glass cells within this many blocks of any player stay open, and the ring shrinks to keep this far from the thrower. |
| `minRadius` | `2` | Smallest ring radius worth raising when the thrower stands close. |

### Distillery Row

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distillery Row" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row.f3d192685fa1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Distillery Row" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row.e459d7237b8f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Distillery Row, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row-pack.8ab68a03e172-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Distillery Row, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row-pack.0a59485c9013-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Distillery Row, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row-plain.f6160285a9a8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Distillery Row, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-brewing/3-distillery-row-plain.889c5cd40ad6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Brewing stands you placed in a row brew together: one ingredient in one stand brews every stand's bottles.

How to use: Start a brew in one stand of a row you built.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rowSizeByLevel` | `4, 6, 8` | Most stands in a row at levels 1, 2 and 3, the source included. |
| `linkGap` | `2` | Most blocks between one stand of a row and the next. |
| `startWindowTicks` | `3` | Ticks a shared stand gets to start brewing before its share is taken back. |

## Chronos {#chronos .pt-4 .pt-md-0}

Architect leading Chronos makes the **Timeless Mason**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#architect)

[← Previous](/adapt/mutation-abilities/architect#brewing "Distilled Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#crafting "Forged Mason")

### Build Memory

<div class="adapt-demo">
<video aria-label="First-person demonstration of Build Memory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory.a4f55e50231f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Build Memory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory.647d6033e088-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Build Memory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory-pack.3ae550d70bee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Build Memory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory-pack.8bc679af2a5a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Build Memory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory-plain.299f5e1ca986-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Build Memory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/1-build-memory-plain.ec13a4ff507e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blocks you placed that are blown up, burned or torn out by mobs grow back where they were a few seconds later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `delayMillisByLevel` | `20000, 12000, 6000` | Delay before a lost block comes back at levels 1, 2 and 3, in milliseconds. |
| `blocksPerEventByLevel` | `128, 256, 512` | Most blocks one explosion or fire restores per owner at levels 1, 2 and 3. |
| `blocksPerTick` | `64` | Blocks put back per tick. |
| `restorePlayerTnt` | `false` | Whether TNT a player lit, TNT minecarts and End crystals are also undone. |
| `maxRestoresPerPositionPerWindow` | `2` | How many times one position may be restored within the restore window before it is left alone. |
| `restoreWindowMillis` | `60000` | The window the restore count per position covers, in milliseconds. |
| `playerFireRadius` | `8` | How near a fire a player lit must be for a burn to count as theirs, in blocks. |
| `playerFireMemoryMillis` | `60000` | How long a fire a player lit counts as theirs, in milliseconds. |
| `fireRetryTicks` | `20` | Ticks between checks whether the fire beside a burned block is out. |
| `fireWaitTicks` | `1200` | Longest a burned block waits for the fire beside it to go out, in ticks. |
| `shownPerEvent` | `24` | Lost blocks per event that show their outline and return effect. |
| `returnTicks` | `10` | How long the return effect plays, in ticks. |
| `mobTypes` | `"minecraft:enderman", "minecraft:ravager", "minecraft:wither", "minecraft:wither_skull", "minecraft:silverfish", "minecraft:zombie", "minecraft:zombie_villager", "minecraft:husk", "minecraft:drowned", "minecraft:vindicator", "minecraft:ender_dragon"` | Mob types whose block changes are refused on your blocks. |

### Echo Mason

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason.0ca6b2aafe57-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason.43a4dbd818f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Mason, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason-pack.445c7f6663f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Mason, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason-pack.a32f06815609-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Mason, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason-plain.f70c7cbcbc5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Mason, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/2-echo-mason-plain.9ed345035d22-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Record a build with your clock, then replay it anywhere: your echo places the same blocks in the same order, paid from your supplies. Stored time makes it instant.

How to use: Sneak and swap hands with a clock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `placementsByLevel` | `128, 512, 2048` | Placements one recording keeps at levels 1, 2 and 3. |
| `replayPaceMultiplier` | `4` | How many times faster than you built it a replay lays the blocks. |
| `blocksPerStoredSecond` | `16` | Blocks one stored second of Time in a Bottle rushes. |
| `fastBlocksPerTick` | `64` | Blocks a rushed replay lays per tick, and the most any replay lays per tick. |
| `repeatAlongGuideLevel` | `3` | Level from which a replay aimed at a finished chalk guide repeats along it. |
| `maxGuideCopies` | `16` | Most copies one replay lays along a chalk guide. |
| `aimReach` | `8` | How far you can aim the replay, in blocks. |
| `mirrorPitch` | `80` | Pitch above which you look down far enough to mirror the replay, in degrees. |
| `shadeLingerTicks` | `20` | Ticks the echo shade stays after the last block. |
| `markTicks` | `10` | Ticks the record start, stop and placement marks play. |
| `erasableReplays` | `8` | How many of your latest replays Mason's Eraser can take back whole. |

### Held Moment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment.a42ba5d1e0b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment.46f9315434df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Held Moment, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment-pack.fd070188a889-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Held Moment, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment-pack.e30eae9ec1ac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Held Moment, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment-plain.c8a5ad43e2d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Held Moment, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-chronos/3-held-moment-plain.a5b0c9c1e66d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Place a block close to a monster and everything hostile beside it is frozen in time for a moment, arrows included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `triggerRange` | `3` | How close to a hostile mob the placed block must be, in blocks. |
| `radiusByLevel` | `2, 3, 3` | Radius around the placed block that freezes, at levels 1, 2 and 3, in blocks. |
| `freezeMillisByLevel` | `2000, 2500, 3000` | How long a mob stays frozen at levels 1, 2 and 3, in milliseconds. |
| `perEntityImmunityMillis` | `15000` | How long a frozen creature cannot be frozen again, in milliseconds. |
| `slowTicks` | `20` | How long players and bosses in range are slowed instead, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier for players and bosses in range; 1 is Slowness II. |
| `shotScanTicks` | `2` | Ticks between checks for shots passing a frozen mob. |

## Crafting {#crafting .pt-4 .pt-md-0}

Architect leading Crafting makes the **Forged Mason**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#architect)

[← Previous](/adapt/mutation-abilities/architect#chronos "Timeless Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#discovery "Wayfaring Mason")

### Cutting on the Fly

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutting on the Fly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/1-cutting-on-the-fly.e79c329aea64-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cutting on the Fly, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/1-cutting-on-the-fly-pack.39bb6aaa2db4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cutting on the Fly, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/1-cutting-on-the-fly-plain.02f520b214af-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Builds and placements that run short of stairs, slabs, walls and other cut or crafted blocks cut them from the base blocks you carry, then your bags, then your nearby chests.

| Key | Default | What it does |
|---|---|---|
| `carriedLevel` | `2` | Level from which base blocks are also taken from carried bundles, backpacks and shulker boxes. |
| `placedLevel` | `3` | Level from which base blocks are also taken from containers you placed near you. |
| `placedRange` | `24` | Blocks around you within which containers you placed are read. |
| `handPieces` | `16` | Pieces cut for an empty hand when a placement runs out of its stack. |
| `scanMillis` | `1000` | Milliseconds a list of placed containers is reused before it is read again. |
| `cueGapMillis` | `250` | Least milliseconds between two cutting cues for one player. |

### Breakdown Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breakdown Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge.7a59bb2b9407-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breakdown Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge.23ed322a1e89-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breakdown Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge-pack.0be12c88ed58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breakdown Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge-pack.068e4e663c6b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breakdown Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge-plain.a72033a346f4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breakdown Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/2-breakdown-charge-plain.d6741704ef61-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

In a fight, break down a crafted block you placed and its parts burst across the nearby mobs.

How to use: Sneak-punch a crafted block you placed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 8, 12` | Farthest block that can be punched at levels 1, 2 and 3, in blocks. |
| `radiusByLevel` | `3, 4, 5` | Blocks around the unmade block the burst reaches at levels 1, 2 and 3. |
| `baseDamageByLevel` | `4, 6, 8` | Damage the burst deals before the block's weight and shape are added, at levels 1, 2 and 3. |
| `handReach` | `4.5` | Blocks from the eyes within which a punch counts as a click and not a swing at range. |
| `combatWindowMillis` | `6000` | Milliseconds after a hit dealt or taken that still count as a fight. |
| `playerShare` | `0.5` | Share of the damage a player in the burst takes; players are never knocked back. |
| `knockbackSpeed` | `0.5` | Horizontal speed a struck mob is thrown away at. |
| `knockbackLift` | `0.15` | Upward speed added to the knockback. |
| `slabMultiplier` | `1` | Damage multiplier for a slab. |
| `blockMultiplier` | `1.25` | Damage multiplier for a full block. |
| `stairsMultiplier` | `1.5` | Damage multiplier for stairs. |
| `thinMultiplier` | `1.75` | Damage multiplier for walls, lanterns, panes, fences, bars and chains. |

### Workshop Walls

<div class="adapt-demo">
<video aria-label="First-person demonstration of Workshop Walls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/3-workshop-walls.32550a9eb883-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Workshop Walls, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/3-workshop-walls-pack.e57e526cc578-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Workshop Walls, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-crafting/3-workshop-walls-plain.c3561060e893-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A room you built with a crafting table becomes your workshop: recipe book crafts anywhere take what they are missing from its chests.

How to use: Place a crafting table inside a room you built.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `containersByLevel` | `16, 32, 64` | Most containers a workshop feeds from at levels 1, 2 and 3. |
| `rangeByLevel` | `64, 256, -1` | Blocks from the table a workshop reaches at levels 1, 2 and 3; below zero means anywhere in the same world. |
| `workshopsByLevel` | `1, 1, 2` | Workshops kept at levels 1, 2 and 3; a new one past the cap replaces the oldest. |
| `maxRoomCells` | `4096` | Largest room, in open cells, that counts as a workshop. |
| `cellsPerTick` | `128` | Open cells the room check explores per tick. |
| `ownedShellShare` | `0.5` | Share of the room's closing blocks that must be your own placements. |
| `scanMillis` | `1000` | Milliseconds a list of workshop containers is reused before it is read again. |

## Discovery {#discovery .pt-4 .pt-md-0}

Architect leading Discovery makes the **Wayfaring Mason**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#architect)

[← Previous](/adapt/mutation-abilities/architect#crafting "Forged Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#enchanting "Runic Mason")

### Salvage Rights

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Rights" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/1-salvage-rights.13989a9cadfe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Salvage Rights, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/1-salvage-rights-pack.a32ee4a2fc5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Salvage Rights, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/1-salvage-rights-plain.e21abab38786-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When you enter a structure for the first time, for a while its blocks come away instantly as themselves, a whole run at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `600000, 1200000, 1800000` | How long a structure stays open to salvage after your first visit at levels 1, 2 and 3, in milliseconds. |
| `runByLevel` | `16, 32, 64` | Most touching blocks of one type one break takes at levels 1, 2 and 3, the struck block included. |
| `blocksPerTick` | `8` | Blocks a run takes per tick. |
| `scanMillis` | `1000` | Milliseconds between looks for structures around a moving player. |
| `rememberedStructures` | `256` | Structures remembered per player, at most 256; the oldest is forgotten past this. |
| `excluded` | `"minecraft:spawner", "minecraft:trial_spawner", "minecraft:vault", "minecraft:chest", "minecraft:trapped_chest", "minecraft:barrel", "minecraft:dispenser", "minecraft:dropper", "minecraft:hopper", "minecraft:decorated_pot", "minecraft:suspicious_sand", "minecraft:suspicious_gravel", "minecraft:bedrock", "minecraft:end_portal_frame", "minecraft:end_portal", "minecraft:end_gateway", "minecraft:reinforced_deepslate", "minecraft:budding_amethyst", "minecraft:barrier", "minecraft:light", "minecraft:structure_block", "minecraft:structure_void", "minecraft:jigsaw", "minecraft:command_block", "minecraft:nether_portal", "minecraft:petrified_oak_slab"` | Blocks never salvaged: spawners, vaults, loot containers, suspicious blocks and blocks no tool can obtain. |

### Field Sketches

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Sketches" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/2-field-sketches.bb199603d15b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Sketches, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/2-field-sketches-pack.771c8ef6c907-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Sketches, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/2-field-sketches-plain.8150dcb2447f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Structures you discover add their pieces to your sketchbook. Load one into your Mason's Template and stamp it, paid from your supplies.

How to use: Sneak and swap hands with a Mason's Template.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `structuresLevel1` | `"minecraft:village_plains", "minecraft:village_desert", "minecraft:village_savanna", "minecraft:village_snowy", "minecraft:village_taiga", "minecraft:igloo", "minecraft:ruined_portal", "minecraft:ruined_portal_desert", "minecraft:ruined_portal_jungle", "minecraft:ruined_portal_swamp", "minecraft:ruined_portal_mountain", "minecraft:ruined_portal_ocean", "minecraft:ruined_portal_nether", "minecraft:shipwreck", "minecraft:shipwreck_beached", "minecraft:trail_ruins"` | Structure types sketched from level 1. |
| `structuresLevel2` | `"minecraft:pillager_outpost", "minecraft:desert_pyramid", "minecraft:jungle_pyramid", "minecraft:swamp_hut", "minecraft:ocean_ruin_cold", "minecraft:ocean_ruin_warm", "minecraft:monument"` | Structure types added at level 2. |
| `structuresLevel3` | `"minecraft:bastion_remnant", "minecraft:fortress", "minecraft:end_city", "minecraft:ancient_city", "minecraft:mansion", "minecraft:trial_chambers"` | Structure types added at level 3. |
| `sectionsPerStructure` | `4` | Sections kept per structure type. |
| `sectionSide` | `16` | Blocks per side of one sketched section. |
| `minimumBlocks` | `24` | Fewest blocks a section must hold to be kept. |
| `scanMillis` | `1000` | Milliseconds between looks for structures around a moving player. |
| `sketchbookBytes` | `131072` | Largest stored sketchbook, in bytes. |
| `terrain` | `"minecraft:grass_block", "minecraft:dirt", "minecraft:coarse_dirt", "minecraft:podzol", "minecraft:mycelium", "minecraft:rooted_dirt", "minecraft:mud", "minecraft:stone", "minecraft:deepslate", "minecraft:tuff", "minecraft:granite", "minecraft:diorite", "minecraft:andesite", "minecraft:calcite", "minecraft:sand", "minecraft:red_sand", "minecraft:gravel", "minecraft:clay", "minecraft:snow", "minecraft:snow_block", "minecraft:powder_snow", "minecraft:ice", "minecraft:packed_ice", "minecraft:netherrack", "minecraft:soul_sand", "minecraft:soul_soil", "minecraft:end_stone", "minecraft:short_grass", "minecraft:grass", "minecraft:tall_grass", "minecraft:fern", "minecraft:large_fern", "minecraft:dead_bush", "minecraft:seagrass", "minecraft:tall_seagrass", "minecraft:kelp", "minecraft:kelp_plant", "minecraft:sculk", "minecraft:sculk_vein"` | Natural terrain left out of sketches. |
| `excluded` | `"minecraft:spawner", "minecraft:trial_spawner", "minecraft:vault", "minecraft:reinforced_deepslate", "minecraft:end_portal_frame", "minecraft:budding_amethyst", "minecraft:bedrock", "minecraft:structure_void", "minecraft:jigsaw", "minecraft:infested_stone", "minecraft:infested_stone_bricks", "minecraft:infested_cracked_stone_bricks", "minecraft:infested_mossy_stone_bricks", "minecraft:infested_chiseled_stone_bricks", "minecraft:infested_cobblestone", "minecraft:infested_deepslate"` | Blocks never sketched: blocks with no item and blocks a stamp could never pay for. |

### Village Founder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Village Founder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder.8b3038536d7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Village Founder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder.2c4cd5076335-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Village Founder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder-pack.987ec009d8ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Village Founder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder-pack.c32b2a8a7b22-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Village Founder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder-plain.12b9f585994b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Village Founder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-discovery/3-village-founder-plain.f5baf3360a76-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Villagers whose bed and workstation you placed give you hero prices every time you trade, and restock more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heroAmplifierByLevel` | `2, 3, 4` | Hero of the Village amplifier your prices match at levels 1, 2 and 3; 2 is Hero III. |
| `restocksByLevel` | `3, 3, 4` | Restocks a work day your villagers get at levels 1, 2 and 3, vanilla's included. |
| `vanillaRestocks` | `2` | Restocks a work day vanilla already gives. |
| `restockCheckMillis` | `10000` | Milliseconds between checks for an extra restock. |
| `restockGapMillis` | `60000` | Least milliseconds between two extra restocks of one villager. |
| `workStartTick` | `2000` | Time of day in ticks villagers start work. |
| `workEndTick` | `9000` | Time of day in ticks villagers stop work. |
| `openMillis` | `2000` | Milliseconds a trade window you open keeps your prices for the price hook. |
| `jobSiteReach` | `2` | Blocks from a villager its workstation may stand. |
| `bedReach` | `8` | Blocks across from a villager the nearest bed is looked for. |
| `bedReachY` | `3` | Blocks up and down from a villager the nearest bed is looked for. |
| `cueHeight` | `2.1` | Blocks above the villager's feet the greeting shows. |
| `workstations` | `"minecraft:composter", "minecraft:lectern", "minecraft:barrel", "minecraft:smoker", "minecraft:blast_furnace", "minecraft:brewing_stand", "minecraft:cartography_table", "minecraft:fletching_table", "minecraft:grindstone", "minecraft:loom", "minecraft:smithing_table", "minecraft:stonecutter", "minecraft:cauldron", "minecraft:water_cauldron", "minecraft:lava_cauldron", "minecraft:powder_snow_cauldron"` | Job-site blocks a villager can work at. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Architect leading Enchanting makes the **Runic Mason**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#architect)

[← Previous](/adapt/mutation-abilities/architect#discovery "Wayfaring Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#excavation "Earthen Mason")

### Grand Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grand Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/1-grand-library.3ad2c4ee6f4e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grand Library, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/1-grand-library-pack.8388b93a072d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grand Library, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/1-grand-library-plain.79a92410044f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An enchanting table in a library you built enchants at full power and adds extra enchantments that fit the item.

How to use: Enchant at a table inside your library.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shelvesByLevel` | `24, 32, 48` | Bookshelves you placed that the table's room must hold at levels 1, 2 and 3; a chiseled bookshelf counts while it holds a book. |
| `extraByLevel` | `1, 1, 2` | Extra enchantments added to every enchant at levels 1, 2 and 3. |
| `minExtraLevelByLevel` | `1, 1, 2` | Lowest level of an extra enchantment that has more than one level, at levels 1, 2 and 3. |
| `maxRoomCells` | `32768` | Largest room, in open cells, the library check accepts. |
| `fillCellsPerTick` | `4096` | Open cells the room check explores per tick. |
| `retryMillis` | `5000` | Milliseconds before a table that is not in a closed room is checked again. |

### Enchanted Paving

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Paving" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving.f7ab912e494b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Enchanted Paving" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving.c5e74c9abd0e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Enchanted Paving, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving-pack.6f58fdf8c83b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Enchanted Paving, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving-pack.7081c9fb9ec7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Enchanted Paving, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving-plain.75c631d2294f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Enchanted Paving, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/2-enchanted-paving-plain.68139488c164-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Bind a boots book to a stack of blocks at an anvil. Paths you lay from it give its effect to anyone walking or riding on them.

How to use: Combine blocks with a boots book in an anvil.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerBookByLevel` | `64, 128, 256` | Blocks one book binds at levels 1, 2 and 3. |
| `soulSpeedBonusByBookLevel` | `0.2, 0.35, 0.5` | Movement speed Soul Speed paving adds at book levels I, II and III, as a share of base speed. |
| `frostRadiusByBookLevel` | `1, 2` | Blocks around Frost Walker paving that freeze, at book levels I and II. |
| `dolphinsGraceTicks` | `60` | Ticks of Dolphin's Grace Depth Strider paving gives where the water speed attribute does not exist. |
| `anvilLevelCost` | `1` | Experience levels the anvil charges to bind a book. |

### Inscribed Halls

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inscribed Halls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls.7c563ac1bf36-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Inscribed Halls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls.9ee57249945b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Inscribed Halls, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls-pack.985153f4465a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Inscribed Halls, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls-pack.a33af2fcc36a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Inscribed Halls, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls-plain.4c45a8bd5dde-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Inscribed Halls, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-enchanting/3-inscribed-halls-plain.a3e362ae60d8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Bind an enchanted book into a lectern in a room you built and the whole room carries its enchantment for you, your pets and players who may build there.

How to use: Sneak-right-click your lectern with an enchanted book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hallWidthByLevel` | `24, 32, 48` | Widest hall, inside, in blocks across, at levels 1, 2 and 3. |
| `hallHeightByLevel` | `16, 24, 32` | Tallest hall, inside, in blocks, at levels 1, 2 and 3. |
| `booksPerHallByLevel` | `1, 2, 3` | Books one hall holds at levels 1, 2 and 3. |
| `hallsByLevel` | `1, 2, 3` | Halls you may keep at levels 1, 2 and 3. |
| `refreshMillis` | `2000` | Milliseconds between the hall's effect pulses. |
| `effectSlackTicks` | `40` | Ticks each pulse's effects outlast the next pulse. |
| `fillCellsPerTick` | `4096` | Open cells the room check explores per tick. |
| `ownedShellShare` | `0.5` | Share of the room's closing blocks that must be your own placements. |
| `projectileDamageShare` | `0.5` | Share of projectile damage Projectile Protection lets through inside. |
| `thornsDamageCap` | `3` | Most damage a Thorns wall deals a hostile per pulse. |

## Excavation {#excavation .pt-4 .pt-md-0}

Architect leading Excavation makes the **Earthen Mason**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#architect)

[← Previous](/adapt/mutation-abilities/architect#enchanting "Runic Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#golemancy "Clockwork Mason")

### Spoil Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spoil Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/1-spoil-line.59066935f2f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spoil Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/1-spoil-line-pack.80bfb8c392fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spoil Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/1-spoil-line-plain.afb2200c5305-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a chalk guide on your wand, soil you dig with a shovel flies to the guide and builds it, instead of dropping.

How to use: Dig soft ground with a chalk guide on your wand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `64, 96, 128` | Farthest a guide cell may be from the dug block at levels 1, 2 and 3, in blocks. |
| `wallHeightByLevel` | `2, 4, 6` | Layers a wall guide fills at Master Builder levels 1, 2 and 3. |
| `flightTicks` | `8` | Ticks a dug block flies before it is laid. |
| `blocksPerTick` | `16` | Most dug blocks laid per tick. |

### Cut and Fill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cut and Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill.03b7c876ed20-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cut and Fill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill.02587a794c2f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cut and Fill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill-pack.8de07b33eafc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cut and Fill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill-pack.decb081d5430-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cut and Fill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill-plain.17ada21cb73d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cut and Fill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/2-cut-and-fill-plain.84db1efe3c55-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Grade the ground inside your chalk guide to its level: high ground is dug away and the low ground filled with it.

How to use: Sneak-right-click the ground in a chalk guide with a shovel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `256, 640, 1280` | Most blocks one grade cuts and fills together at levels 1, 2 and 3. |
| `blocksPerTickByLevel` | `32, 48, 64` | Blocks cut or filled per tick at levels 1, 2 and 3. |
| `maxAcross` | `96` | Widest guide, in blocks across, that can be graded. |
| `cutHeight` | `24` | Blocks above the level searched for ground to cut. |
| `fillDepth` | `16` | Blocks at and below the level searched for hollows to fill. |
| `durabilityPerBlock` | `1` | Shovel durability charged per cut block. |
| `leashBlocks` | `48` | Blocks you may walk from where you started before the grade stops. |
| `fillSoils` | `"minecraft:dirt", "minecraft:coarse_dirt", "minecraft:rooted_dirt", "minecraft:gravel", "minecraft:sand", "minecraft:red_sand", "minecraft:mud", "minecraft:soul_soil", "minecraft:soul_sand"` | Soil items the fill is paid with, after what the cut dug up. |

### Berm Wave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Berm Wave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave.5f9880fc7b10-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Berm Wave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave.035c00327901-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Berm Wave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave-pack.a6025217c80c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Berm Wave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave-pack.0a76ace4fdf4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Berm Wave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave-plain.4d8b2b634c38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Berm Wave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-excavation/3-berm-wave-plain.357e7b398c48-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your Earth Mover wave raises a berm of earth where it ends. Mobs it throws hit the berm, get hurt and slowed, and stay behind it.

How to use: Send an Earth Mover wave.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Berm width across the wave at levels 1, 2 and 3, in blocks. |
| `heightByLevel` | `2, 2, 3` | Berm height at levels 1, 2 and 3, in blocks. |
| `standMillisByLevel` | `8000, 10000, 12000` | How long a berm stands at levels 1, 2 and 3, in milliseconds. |
| `impactDamageByLevel` | `3, 4, 5` | Damage a thrown mob takes slamming into the berm at levels 1, 2 and 3. |
| `impactWindowTicks` | `10` | Ticks after the wave in which a thrown mob can slam into the berm. |
| `impactReach` | `0.6` | How near a thrown mob's body must come to a berm block to slam into it, in blocks. |
| `slowTicks` | `40` | Ticks of Slowness a slammed mob gets. |
| `slowAmplifier` | `2` | Slowness amplifier a slammed mob gets; 2 is Slowness III. |
| `playerGap` | `2` | Berm cells within this many blocks of a player stay open. |
| `groundReach` | `3` | Blocks up or down from the wave's end searched for ground to raise each column on. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Architect leading Golemancy makes the **Clockwork Mason**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#architect)

[← Previous](/adapt/mutation-abilities/architect#excavation "Earthen Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#herbalism "Verdant Mason")

### Stonebound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonebound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/1-stonebound.eef2bd753db8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stonebound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/1-stonebound-pack.05805aa770e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stonebound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/1-stonebound-plain.794ec5a465f7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

Build a golem from any four solid blocks of one type and a carved pumpkin. It binds to you with no core, as tough as the stone it is made of, heals from its body block and drops only those blocks when it dies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageReductionByLevel` | `0.1, 0.15, 0.25` | Share of damage a golem built this way ignores at levels 1, 2 and 3. |
| `healByLevel` | `0.15, 0.25, 0.35` | Share of its health one body block heals at levels 1, 2 and 3. |
| `buildWindowMillis` | `10000` | How soon after you place the four blocks the pumpkin must go on, in milliseconds. |
| `healthBase` | `88` | Health of a golem built from a block with no heft. |
| `healthPerHeft` | `5.1` | Health added per point of block heft. |
| `healthCap` | `140` | Most health a built golem has. |
| `armorFreeHeft` | `2` | Heft a block must pass before it gives armor. |
| `armorPerHeft` | `1.5` | Armor added per point of heft above the free heft. |
| `armorCap` | `12` | Most armor a built golem has. |
| `attackBase` | `12` | Attack damage of a golem built from a block with no heft. |
| `attackPerHeft` | `0.6` | Attack damage added per point of block heft. |
| `referenceHealth` | `100` | Base health of a golem before this ability changes it. |
| `referenceAttack` | `15` | Base attack of a golem before this ability changes it. |
| `bodyBlocks` | `4` | Body blocks a dead golem drops. |

### Journeyman Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Journeyman Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem.712404f26f22-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Journeyman Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem.e9e63bfb02cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Journeyman Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem-pack.d263cca0da2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Journeyman Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem-pack.dfe72e0e8d63-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Journeyman Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem-plain.b07d08ee9384-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Journeyman Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/2-journeyman-golem-plain.ff547fa858bc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Give a golem a chalk guide or a Mason's Template and it builds it from its linked chest while you stay within 64 blocks.

How to use: Right-click a bound golem with a Chalk Wand or Mason's Template.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerSecondByLevel` | `2, 4, 8` | Blocks one golem lays per second at levels 1, 2 and 3. |
| `maxJobByLevel` | `512, 2048, 8192` | Most blocks one job lays at levels 1, 2 and 3. |
| `buildersByLevel` | `1, 2, 3` | Golems that can build at once at levels 1, 2 and 3. |
| `ownerRange` | `64` | Blocks from its golem you may be before the job waits for you. |
| `cellReach` | `5` | Blocks a cell may be from the golem when it is laid. |
| `buildBlocksPerTick` | `4` | Most blocks one golem lays in one tick. |
| `repathTicks` | `10` | Ticks between a walking golem's path requests. |
| `saveEvery` | `32` | Blocks laid between saves of a job's progress. |
| `chalkHeight` | `3` | Layers a chalk wall guide stacks when a golem fills it. |
| `previewSeconds` | `60` | Seconds after a template click during which a golem can be given that stamp. |

### Masonry Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masonry Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating.3dc9de0d8c20-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masonry Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating.782d0810a75a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Masonry Plating, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating-pack.869bd76159ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Masonry Plating, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating-pack.5a53ed7ce606-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Masonry Plating, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating-plain.e1b4d66fb363-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Masonry Plating, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-golemancy/3-masonry-plating-plain.c27293121fea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Bolt building blocks onto your golems as armor plates. Harder blocks protect more, four plates stop knockback, obsidian or blackstone stops fire, and a heavy hit knocks a plate off.

How to use: Right-click your golem with blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `platesByLevel` | `4, 6, 8` | Plates one golem wears at levels 1, 2 and 3. |
| `armorCapByLevel` | `10, 15, 20` | Most armor the plates give at levels 1, 2 and 3. |
| `armorPerRootHardness` | `1.6` | Armor per square root of a block's hardness. |
| `plateArmorCap` | `6` | Most armor one plate gives. |
| `knockbackPlates` | `4` | Plates a golem wears before knockback no longer moves it. |
| `plateBreakDamage` | `5` | Damage of one hit that knocks a plate off. |
| `fireproofMarkers` | `"obsidian", "blackstone"` | Block path fragments that make a plate fireproof. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Architect leading Herbalism makes the **Verdant Mason**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#architect)

[← Previous](/adapt/mutation-abilities/architect#golemancy "Clockwork Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#hunter "Feral Mason")

### Field Plan

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Plan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan.56a4d9209f30-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Plan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan.29f54f18897c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Plan, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan-pack.1b310189011b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Plan, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan-pack.00761914b827-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Plan, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan-plain.42ad86b131b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Plan, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/1-field-plan-plain.124104504334-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Harvest Moon](/adapt/upgrades/herbalism#harvest-moon-upgraded-herbalism-harvest-moon).

Chalk a field and one hoe stroke tills, waters and sows it. After that, a Harvest Moon swing anywhere in it reaps and replants the whole field.

How to use: Sneak-right-click with a hoe inside a chalk guide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fieldsByLevel` | `2, 3, 4` | Fields kept at levels 1, 2 and 3; a new one past the count replaces the oldest. |
| `plotsByLevel` | `441, 1024, 2304` | Most plots in one field at levels 1, 2 and 3. |
| `waterSpacing` | `9` | Blocks between the water sources set in a field. |
| `waterReach` | `4` | Blocks around a spot within which existing water counts as in reach. |
| `plotsPerTick` | `64` | Plots worked per tick. |
| `seeds` | `"wheat_seeds=wheat", "carrot=carrots", "potato=potatoes", "beetroot_seeds=beetroots", "torchflower_seeds=torchflower_crop"` | Seed item and the crop block it sows, as item=block. |

### Bramble Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw.04d4b45d54b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw.95b2681fceb4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bramble Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw-pack.ccb542d2d7a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bramble Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw-pack.ab5e5deaba44-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bramble Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw-plain.a9203fed1ef5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bramble Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/2-bramble-throw-plain.2768db4d253a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3. Requires [Brickbat](/adapt/12-skill-architect#brickbat-architect-brickbat).

Throw a sweet berry and a bramble snare springs up around the target and the mobs beside it. Players are only slowed.

How to use: Left-click the air with sweet berries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `2000, 3000, 4000` | How long the bramble holds at levels 1, 2 and 3, in milliseconds. |
| `areaByLevel` | `0, 1, 2` | Blocks around the creature hit within which hostiles are also held, at levels 1, 2 and 3. |
| `perEntityImmunityMillis` | `8000` | Milliseconds a creature, once held, cannot be held again. |
| `playerSlowTicks` | `30` | Ticks a player or boss hit is slowed instead of held. |
| `playerSlowAmplifier` | `1` | Slowness amplifier for a player or boss hit; 1 is Slowness II. |
| `throwSpeed` | `1.4` | Throw speed in blocks per tick. |

### Greenhouse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Greenhouse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse.acbfb7254566-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Greenhouse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse.92c4b3a21ed0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Greenhouse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse-pack.bf9b106c86b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Greenhouse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse-pack.30203ebf1f44-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Greenhouse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse-plain.28cba1f65c45-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Greenhouse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-herbalism/3-greenhouse-plain.1b6aa8957aa5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A room you built with a glass roof becomes a greenhouse: its plants keep growing while you are nearby, and one hoe harvest reaps the whole greenhouse.

How to use: Build a room with a glass roof and plant inside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeXzByLevel` | `24, 32, 48` | Longest side of the greenhouse, in blocks, at levels 1, 2 and 3. |
| `sizeYByLevel` | `12, 16, 24` | Tallest the greenhouse may be, in blocks, at levels 1, 2 and 3. |
| `pulseSpotsByLevel` | `16, 32, 48` | Random growable spots given a growth step every two seconds, at levels 1, 2 and 3. |
| `harvestCapByLevel` | `256, 512, 1024` | Most ripe crops one hoe harvest takes, at levels 1, 2 and 3. |
| `greenhousesByLevel` | `1, 2, 3` | Greenhouses kept at levels 1, 2 and 3; a new one past the count replaces the oldest. |
| `ownerRange` | `48` | Blocks from the greenhouse's middle you must be within for it to grow. |
| `activeMillis` | `60000` | Milliseconds after your last move, build, break or harvest that you still count as active. |
| `roofGlassShare` | `0.5` | Share of the roof's blocks that must be glass you placed. |
| `ownedShellShare` | `0.5` | Share of the room's closing blocks that must be your own placements. |
| `seedSearchDepth` | `12` | Blocks below a placed glass block searched for a crop to start the room check from. |
| `cellsPerTick` | `512` | Open cells the room check explores per tick. |
| `recheckMillis` | `60000` | Milliseconds between full checks that the room still holds. |
| `indexCellsPerPulse` | `8192` | Cells read per pulse while the greenhouse's crops are listed. |
| `harvestCellsPerTick` | `4096` | Cells read per tick while a harvest sweeps the greenhouse. |
| `maxStages` | `3` | Most growth stages a spot gets from one pulse when Wildgrowth runs. |
| `shownPerPulse` | `4` | Grown spots drawn per pulse. |
| `pulseAllowList` | `"wheat", "carrots", "potatoes", "beetroots", "nether_wart", "torchflower_crop", "pitcher_crop", "sweet_berry_bush"` | Plants that get the growth pulse; row crops and berry bushes only. |

## Hunter {#hunter .pt-4 .pt-md-0}

Architect leading Hunter makes the **Feral Mason**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#architect)

[← Previous](/adapt/mutation-abilities/architect#herbalism "Verdant Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#kinetics "Kinetic Mason")

### Headwall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headwall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/1-headwall.2dcff158b328-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Headwall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/1-headwall-pack.e7ac4f278545-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Headwall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/1-headwall-plain.de808694936e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

A mob you hit that runs or backs away meets a wall of the ground raised across its path. It is slowed and stopped there, and your next melee hit keeps your hunt going.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chainWindowMillis` | `4000` | How long a hit keeps a mob tracked, in milliseconds. |
| `minDistance` | `5` | Least distance from you before a fleeing mob is walled, in blocks. |
| `widthByLevel` | `3, 4, 5` | Wall width in blocks at levels 1, 2 and 3. |
| `heightBlocks` | `2` | Wall height in blocks. |
| `standMillisByLevel` | `3000, 4000, 5000` | How long the wall stands at levels 1, 2 and 3, in milliseconds. |
| `plainBonusByLevel` | `0.25, 0.35, 0.5` | Damage bonus of your next melee hit when you hold no Apex Predator or Predator Focus, at levels 1, 2 and 3. |
| `perMobCooldownMillis` | `10000` | Time one mob must wait before it can be walled again, in milliseconds. |
| `aheadBlocks` | `1.5` | How far ahead of the mob the wall rises, in blocks. |
| `nextHitMillis` | `3000` | Time you have for the follow-up hit after the wall rises, in milliseconds. |
| `rampStacks` | `1` | Ramp stacks the follow-up hit adds. |
| `slownessTicks` | `30` | Ticks of Slowness on the walled mob. |
| `slownessAmplifier` | `1` | Slowness amplifier on the walled mob; 1 is Slowness II. |
| `awayStepBlocks` | `0.25` | Least distance a mob must cover between looks to count as running, in blocks. |
| `awayAlignment` | `0.5` | How directly away from you the mob must move, from 0 to 1. |
| `playerGap` | `1` | Cells within this many blocks of another player stay open. |
| `maxTracked` | `8` | Most mobs tracked per player. |
| `stepDown` | `2` | How far below the mob's feet a wall column may find ground, in blocks. |
| `leaseGraceTicks` | `20` | Ticks the blocks stay held past the fold, so the fold always runs first. |

### Trophy Hall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Hall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/2-trophy-hall.f7795013be9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Hall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/2-trophy-hall-pack.ab89fd574735-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Hall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/2-trophy-hall-plain.bad28579cdef-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A head or signature drop of a mob in an item frame you placed, inside a room you built, makes you hit that species harder and take less from it, wherever you are. A head counts double.

How to use: Put a head or a drop of that mob in an item frame in your hall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.1, 0.15, 0.2` | Extra damage you deal each mounted species, and damage it deals you less, at levels 1, 2 and 3. |
| `speciesByLevel` | `6, 10, 16` | Most species that count at levels 1, 2 and 3. |
| `headMultiplier` | `2` | Multiplier on the bonus when the trophy is the mob's head. |
| `maxReduction` | `0.6` | Most share of an incoming hit a trophy species may cut. |
| `ownedShellShare` | `0.5` | Share of the room's walls, floor and roof that must be blocks you placed. |
| `roomMaxCells` | `4096` | Largest room that counts as a hall, in cells. |
| `cellsPerTick` | `512` | Room cells checked per tick. |

### Marking Stone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marking Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/3-marking-stone.f9a0aefe93ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marking Stone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/3-marking-stone-pack.fb150baefd4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marking Stone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-hunter/3-marking-stone-plain.25cce6bb785d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Brickbat hit marks the mob: it glows for you alone and a blood trail starts on it. Your hunting ramp on it starts several stacks up, or your hits on it deal more when you hold no ramp.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `startStacksByLevel` | `3, 4, 5` | Stacks your Apex Predator or Predator Focus ramp on the mob starts at, at levels 1, 2 and 3. |
| `fallbackBonusByLevel` | `0.15, 0.2, 0.25` | Extra damage your hits on the marked mob deal when you hold no ramp, at levels 1, 2 and 3. |
| `markMillis` | `20000` | How long the mark, its glow and its ramp head start last, in milliseconds. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Architect leading Kinetics makes the **Kinetic Mason**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#architect)

[← Previous](/adapt/mutation-abilities/architect#hunter "Feral Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#nether "Infernal Mason")

### Bounce Pad

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bounce Pad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad.10f95f176277-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bounce Pad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad.c47bd6552773-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bounce Pad, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad-pack.afffb2d319c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bounce Pad, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad-pack.3819d95ab737-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bounce Pad, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad-plain.4469f78eb67d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bounce Pad, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/1-bounce-pad-plain.e04e2f2348e6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mace and spear hits bounce creatures into the air. Strike one against a wall to crush and daze it. Tinted foundation glass also catches your fall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `knockback` | `0.9` | Horizontal force of a mace or spear launch. |
| `lift` | `0.8` | Upward speed of a full strength rebound. |
| `wallDamageByLevel` | `5, 8, 12` | Damage added by crushing a creature against a wall. |
| `dazeTicks` | `30` | Ticks a crushed monster is dazed. |
| `bounceByLevel` | `0.6, 0.8, 1` | Share of the fall height bounced back at levels 1, 2 and 3. |
| `mobReach` | `16` | How near you a mob must land on glass to bounce, in blocks. |
| `maxSpeed` | `2.5` | Most upward speed a bounce gives, in blocks per tick. |

### Momentum Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick.b69d34feb34c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick.cf5e47b83b0d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Momentum Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick-pack.1456a748f940-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Momentum Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick-pack.472beadac31a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Momentum Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick-plain.d6fe905051da-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Momentum Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/2-momentum-brick-plain.88e070e4c220-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Running throws drive creatures backward. Hit one against a wall to double the speed bonus and daze it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wallMultiplier` | `2` | Multiplier to the speed bonus when the target is against a wall. |
| `pushPerDamage` | `0.28` | Horizontal force for each bonus damage point. |
| `dazeTicks` | `40` | Ticks creatures stay dazed after a wall impact. |
| `speedPerDamageByLevel` | `2, 1.5, 1` | Blocks a second of your speed per point of damage at levels 1, 2 and 3. |
| `maxDamageByLevel` | `3, 4, 5` | Most damage speed adds at levels 1, 2 and 3. |

### Braced Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block.ab8ee6d7da37-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Braced Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block.38bc71062fbe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Braced Block, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block-pack.523d1f595e8a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Braced Block, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block-pack.208657736ee0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Braced Block, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block-plain.e374487c60d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Braced Block, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-kinetics/3-braced-block-plain.458e4da08a7c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mace smashes throw nearby monsters into the air and reinforce your walls against explosions. Built floors launch monsters higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLiftedByLevel` | `3, 5, 8` | Most monsters lifted by a landed smash. |
| `launchByLevel` | `0.6, 0.75, 0.9` | Upward force of a smash under nearby monsters. |
| `builtMultiplier` | `1.5` | Launch multiplier on built floors. |
| `shove` | `0.3` | Horizontal force of a floor impact. |
| `blocksByLevel` | `4, 6, 8` | Blocks braced by a smash at levels 1, 2 and 3, nearest first. |
| `radiusByLevel` | `3, 4, 5` | How far from the smash placed blocks are braced at levels 1, 2 and 3, in blocks. |
| `bracedMillisByLevel` | `20000, 30000, 40000` | How long a braced block holds at levels 1, 2 and 3, in milliseconds. |

## Nether {#nether .pt-4 .pt-md-0}

Architect leading Nether makes the **Infernal Mason**. [Swap lead to Nether](/adapt/mutation-abilities/nether#architect)

[← Previous](/adapt/mutation-abilities/architect#kinetics "Kinetic Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#pickaxes "Deep Mason")

### Lava Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing.95b918b4c683-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing.fed6c9919b32-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Footing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing-pack.2f3cfeeaa7a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Footing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing-pack.809aef972117-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Footing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing-plain.f8a93ffdd64b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Footing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/1-lava-footing-plain.3aa794129841-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Magic Foundation](/adapt/12-skill-architect#magic-foundation-architect-foundation).

Passive: while you sneak with Skyhook's temporary floor (glass that forms under you while you sneak), lava under your feet turns to smooth basalt instead, which costs none of the glass. Standing on the basalt keeps you from burning, and it melts back to lava a while after you step off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `12, 24, 36` | Most basalt blocks laid per foundation use at levels 1, 2 and 3. |
| `meltMillis` | `20000` | How long after you step off the basalt melts back, in milliseconds. |

### Magma Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magma Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/2-magma-brick.4d27e0f4b47b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Magma Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/2-magma-brick-pack.74b4ccb8e1d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Magma Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/2-magma-brick-plain.f809f9a8b5f8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a magma block you throw with Brickbat (punch a mob with a block in hand to throw it) sets the target it hits on fire, and thrown netherrack lights a fire where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `3500, 5000, 7000` | How long a magma hit burns at levels 1, 2 and 3, in milliseconds. |

### Ghast Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark.e7f7501b3fc2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghast Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark.8b7775d22dc7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ghast Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark-pack.2b1b4582bc80-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ghast Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark-pack.259bf7ddf48a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ghast Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark-plain.42eac5c0ed0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ghast Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-nether/3-ghast-bulwark-plain.d351d6a765a7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Ghast Ward](/adapt/24-skill-nether#ghast-ward-nether-ghast-ward).

With Ghast Ward, the blocks you place while a ghast is hunting you are blast proof for a while, so you can wall it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 24` | Most blocks set blast proof per window at levels 1, 2 and 3. |
| `proofMillisByLevel` | `20000, 40000, 60000` | How long the blocks stay blast proof at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `10000` | How long one window of blast-proof placements lasts, in milliseconds. |
| `huntMillis` | `10000` | How long after a ghast locks onto or fires at you you count as hunted, in milliseconds. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Architect leading Pickaxes makes the **Deep Mason**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#architect)

[← Previous](/adapt/mutation-abilities/architect#nether "Infernal Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#ranged "Far-Sighted Mason")

### Face Carver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Face Carver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/1-face-carver.a5c42d7831f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Face Carver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/1-face-carver-pack.35df83c23198-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Face Carver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/1-face-carver-plain.96ea3e0983b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Builder's Wand](/adapt/12-skill-architect#builders-wand-architect-placement).

Sneak and left-click a block while holding the same block in your main hand and a pickaxe in your off hand to mine it and the matching blocks around it on that face, one layer deep. Drops go straight to your inventory, ore as ingots when you have Motherlode, and each block costs pickaxe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `9, 16, 25` | Most blocks one carve mines at levels 1, 2 and 3. |
| `durabilityByLevel` | `2, 2, 1` | Pickaxe durability spent per block at levels 1, 2 and 3. |

### Cobble Foundation

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cobble Foundation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation.c55bf5ff6385-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cobble Foundation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation.61fb0465118c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cobble Foundation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation-pack.a5c1701c64e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cobble Foundation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation-pack.fa94499bdb2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cobble Foundation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation-plain.d4190ca9a106-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cobble Foundation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/2-cobble-foundation-plain.2f80e4aa2d58-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Magic Foundation](/adapt/12-skill-architect#magic-foundation-architect-foundation).

Passive: when you sneak with air under your feet, cobblestone or cobbled deepslate from your inventory is laid there as a real block before Skyhook's temporary floor (glass that forms under you while you sneak) would form. Each sneak lays a limited number, then the glass takes over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most stone blocks laid per foundation use at levels 1, 2 and 3. |

### Kiln Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kiln Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/3-kiln-eraser.5e8a4fb77990-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kiln Eraser, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/3-kiln-eraser-pack.c67eb1713e79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kiln Eraser, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-pickaxe/3-kiln-eraser-plain.f7077509d6eb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Mason's Eraser](/adapt/12-skill-architect#masons-eraser-architect-demolition).

Passive: with Wrecking Hand's quick break, blocks you placed moments ago break almost at once and come back to you. While you hold a pickaxe, a block it takes back comes back fired as in a furnace: sand as glass, cobblestone as stone, clay as terracotta, and a few others.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerMinuteByLevel` | `32, 64, 128` | Most blocks fired a minute at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long a placement counts for the kiln, in milliseconds; keep it near Mason's Eraser's window. |

## Ranged {#ranged .pt-4 .pt-md-0}

Architect leading Ranged makes the **Far-Sighted Mason**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#architect)

[← Previous](/adapt/mutation-abilities/architect#pickaxes "Deep Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#rift "Rifted Mason")

### Masonry Bolt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masonry Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/1-masonry-bolt.4dd43a80adfa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Masonry Bolt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/1-masonry-bolt-pack.435a49e3458d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Masonry Bolt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/1-masonry-bolt-plain.894cbac3acb9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s, 2 s, 1 s at levels 1, 2 and 3.

Draw a bow fully with a placeable block in your off hand to fire one block instead of an arrow. The block is placed where it lands if that spot is open and you could build there, and drops as an item if it lands out of range or cannot be placed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `32, 48, 64` | Farthest a fired block can be placed at levels 1, 2 and 3, in blocks. |
| `fullDraw` | `0.95` | Least bow draw, 0 to 1, that fires a block. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

### Arrow Slit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Slit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/2-arrow-slit.2bfd019d5499-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arrow Slit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/2-arrow-slit-pack.7e6493418457-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arrow Slit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/2-arrow-slit-plain.f1ffccbc9e08-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an arrow you shoot through a one block gap between two blocks you placed, within a couple of blocks in front of you, deals bonus damage, and you see a line showing its path.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageBonusByLevel` | `0.2, 0.3, 0.45` | Damage added to a shot through a slit at levels 1, 2 and 3. |
| `reach` | `2` | How far from the bow the slit may be, in blocks. |
| `pathLength` | `16` | Length of the shown shot path, in blocks. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"*"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Signal Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Signal Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow.9ef2c1187b8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Signal Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow.78003c64b771-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Signal Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow-pack.167f251593ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Signal Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow-pack.62883b2a9446-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Signal Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow-plain.d6b1d932ba28-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Signal Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-ranged/3-signal-arrow-plain.11d596b3cfc7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Shoot a lever or stone button you placed and it fires a Wireless Redstone pulse, as your Redstone Remote would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `40, 64, 96` | Farthest lever or button a shot can fire at levels 1, 2 and 3, in blocks. |

## Rift {#rift .pt-4 .pt-md-0}

Architect leading Rift makes the **Rifted Mason**. [Swap lead to Rift](/adapt/mutation-abilities/rift#architect)

[← Previous](/adapt/mutation-abilities/architect#ranged "Far-Sighted Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#seaborne "Tidal Mason")

### Far Elevator

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator.8a04bdb1dcb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Far Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator.4240222c97b1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Far Elevator, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator-pack.b3a4aa67173f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Far Elevator, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator-pack.bd4d73c7c8b5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Far Elevator, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator-plain.d0044fb0afc2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Far Elevator, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/1-far-elevator-plain.0f126ff5c9d7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s, 1.5 s, 1 s at levels 1, 2 and 3.

Passive: your two newest Elevators (crafted blocks you jump on to go up and sneak on to go down) link as a pair when they stand in different columns. Sneak on one to teleport onto the other, keeping the way you face, as long as they are close enough and the other has room above it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 1500, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `32, 64, 128` | Farthest apart a linked pair can be at levels 1, 2 and 3, in blocks. |

### Pocket Wand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/2-pocket-wand.3d47f6ac815c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pocket Wand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/2-pocket-wand-pack.f59916748246-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pocket Wand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/2-pocket-wand-plain.f4daa2553e63-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Builder's Wand](/adapt/12-skill-architect#builders-wand-architect-placement).

Passive: when you start a Master Builder face fill (sneak while placing a block onto the same block) without enough of that block in your hand, the shortfall is pulled into your hand from your ender chest, up to a cap per fill. You do not need the chest with you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `32, 48, 64` | Most blocks pulled from the ender chest per fill at levels 1, 2 and 3. |

### Rift Placement

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Placement" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement.c42b14cc6504-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Placement" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement.de54c25a29d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Placement, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement-pack.401136999c58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Placement, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement-pack.d19b44194582-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Placement, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement-plain.6e1ee620f469-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Placement, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-rift/3-rift-placement-plain.2283b99abc6a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hold an ender pearl in your off hand and right-click the air with a block to place it on the block you look at, past your normal reach. Every few blocks placed this way use up one pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Farthest a rift placement reaches at levels 1, 2 and 3, in blocks. |
| `blocksPerPearlByLevel` | `16, 32, 64` | Blocks placed per ender pearl at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Architect leading Seaborne makes the **Tidal Mason**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#architect)

[← Previous](/adapt/mutation-abilities/architect#rift "Rifted Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#stealth "Silent Mason")

### Dry Caisson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Caisson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/1-dry-caisson.8e6707e84ce8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dry Caisson, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/1-dry-caisson-pack.40c551b4187a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dry Caisson, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/1-dry-caisson-plain.4d0e48dda1ca-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 10 s, 5 s at levels 1, 2 and 3. Requires [Builder's Wand](/adapt/12-skill-architect#builders-wand-architect-placement).

Sneak and place a block in water to close in the water around you, and a moment later that water is pumped out, leaving a dry room, if the enclosed water is small enough. From level 2 you also get Haste for a while to dig inside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 10000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `waterByLevel` | `32, 48, 64` | Most water blocks pumped out at levels 1, 2 and 3; a bigger body of water is left alone. |
| `settleTicks` | `20` | Ticks after the fill before the room is pumped, so the wand can finish. |
| `hasteTicks` | `400` | Ticks of Turtle Miner's haste given inside the dried room from level 2. |

### Breathing Scaffold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breathing Scaffold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold.e816fcebcdde-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breathing Scaffold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold.b2f746f5bc21-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breathing Scaffold, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold-pack.e45011f57146-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breathing Scaffold, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold-pack.dbd3b2d38b2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breathing Scaffold, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold-plain.f5840ff630f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breathing Scaffold, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/2-breathing-scaffold-plain.1987fa9a4d6b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and place scaffolding underwater to make an air pocket. Keep up to eight pockets and refill your entire air bar in one pulse at top rank.

How to use: Sneak-place scaffolding underwater.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `3, 5, 10` | Air bubbles refilled each second at levels 1, 2 and 3. |
| `pocketsByLevel` | `2, 4, 8` | Most air pockets at once at levels 1, 2 and 3. |
| `lastsMillis` | `120000` | How long a pocket holds air, in milliseconds. |
| `reach` | `2` | How near a pocket you must swim, in blocks. |

### Sea Elevator

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator.ce682f4b0001-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sea Elevator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator.b0427c0f89ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sea Elevator, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator-pack.5caa2dc3aaca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sea Elevator, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator-pack.a5cc055078a4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sea Elevator, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator-plain.0c9652af7208-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sea Elevator, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-seaborne/3-sea-elevator-plain.f2ad077b97b2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: an Elevator ride (crafted blocks you jump on to go up and sneak on to go down) that starts or ends in water refills your air bar completely.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `waterByLevel` | `16, 24, 32` | Longest water ride that refills your air at levels 1, 2 and 3, in blocks. |

## Stealth {#stealth .pt-4 .pt-md-0}

Architect leading Stealth makes the **Silent Mason**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#architect)

[← Previous](/adapt/mutation-abilities/architect#seaborne "Tidal Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#swords "Bladed Mason")

### Hide Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall.a1cc5ca3f1d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hide Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall.f3da5dcad225-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hide Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall-pack.6ca2c0075fa0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hide Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall-pack.e45d1f357ac2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hide Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall-plain.d141db363b13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hide Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/1-hide-wall-plain.bdc4f089f40f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Sneak and place a block right between you and a mob that is after you, blocking its view of you, and it loses you for a moment. Your first hit on it before it can find you again deals bonus damage. A mob counts as after you while it targets you and for a few seconds after it last tried to, so mobs Silent Step keeps off you while you sneak count too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `1000, 2000, 3000` | How long the mob cannot find you again at levels 1, 2 and 3, in milliseconds. |
| `hiddenHitBonus` | `0.5` | Share added to your first hit on a mob that lost you. |
| `reach` | `16` | How far from you hunting mobs are checked, in blocks. |
| `huntMemoryMillis` | `3000` | How long after a mob last tried to target you it still counts as hunting you, in milliseconds. |

### Mortar Dust

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Dust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust.89db96c26d0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Dust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust.58305319ab1a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mortar Dust, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust-pack.742413d015f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mortar Dust, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust-pack.642509e0796b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mortar Dust, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust-plain.d9379a879a0e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mortar Dust, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/2-mortar-dust-plain.47e93413fbe6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3. Requires [Mason's Eraser](/adapt/12-skill-architect#masons-eraser-architect-demolition).

Passive: when Wrecking Hand's quick break (your recent blocks break at once and come back to you) takes back a block you placed, it throws up a puff of mortar dust. Mobs in the dust that are after you lose you and cannot target you again for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lostMillisByLevel` | `2000, 3000, 4000` | How long a mob in the dust cannot target you again at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2.5, 3.5, 4.5` | Blocks around the erased block the dust reaches at levels 1, 2 and 3. |
| `mostMobs` | `8` | Most mobs one puff of dust can catch. |
| `windowMillis` | `60000` | How long a placement counts as yours to erase, in milliseconds; keep it near Mason's Eraser's window. |

### Thrown Distraction

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Distraction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction.aaeb818e6acb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thrown Distraction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction.04419f3cf1ac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thrown Distraction, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction-pack.114213f7c557-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thrown Distraction, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction-pack.2cdcfed11420-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thrown Distraction, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction-plain.8686dccdaa7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thrown Distraction, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-stealth/3-thrown-distraction-plain.5c920b24d04b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 5 s, 3 s at levels 1, 2 and 3.

Passive: when a Brickbat (punch a mob with a block in hand to throw it) throw misses and lands without hitting a mob, it makes a noise, and hostile mobs near the spot that are not after you walk over to look.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lureByLevel` | `8, 12, 16` | How far the noise lures hostiles at levels 1, 2 and 3, in blocks. |
| `maxLured` | `8` | Most hostiles one throw lures. |
| `investigateTicks` | `160` | Ticks a lured hostile spends walking to the noise and looking around it, where mobs take custom goals. |

## Swords {#swords .pt-4 .pt-md-0}

Architect leading Swords makes the **Bladed Mason**. [Swap lead to Swords](/adapt/mutation-abilities/swords#architect)

[← Previous](/adapt/mutation-abilities/architect#stealth "Silent Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#taming "Wild Mason")

### Sharp Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sharp Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/1-sharp-masonry.cabaa810de9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sharp Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/1-sharp-masonry-pack.ade8860e8039-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sharp Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/1-sharp-masonry-plain.b39887624ae2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a block you throw with Brickbat (punch a mob with a block in hand to throw it) makes the target bleed (lose a little health every half second) for a moment. A thrown glass block also shatters and bleeds the hostile mobs around where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bleedMillisByLevel` | `2000, 3500, 5000` | How long the bleed lasts at levels 1, 2 and 3, in milliseconds. |
| `shatterRadiusByLevel` | `1.5, 2, 2.5` | How far glass shatters at levels 1, 2 and 3, in blocks. |
| `damagePerProc` | `0.5` | Damage each half second of bleeding. |

### High Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of High Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground.4f6ffbfe098a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of High Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground.6c40a6db5f67-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of High Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground-pack.78f926ee7def-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of High Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground-pack.64f8f0cba483-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of High Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground-plain.df9aa36c9bd5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of High Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/2-high-ground-plain.a9f26cd17e38-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Passive: while you stand on a block you placed while sneaking, your sword hits on a target well below you deal bonus damage, and a sweep cuts the hostile mobs around it for part of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.3, 0.4, 0.5` | Share added to a hit from your pillar at levels 1, 2 and 3. |
| `heightAbove` | `2` | How far below you the target must be, in blocks. |
| `sweepShare` | `0.4` | Share of the hit dealt to each mob around the target. |
| `sweepRadius` | `2.5` | Blocks around the target the swing cuts. |

### Iron Bar Pikes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Bar Pikes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes.0baedddc9501-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Bar Pikes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes.70bcad33a80d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Bar Pikes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes-pack.99ec1af2bddc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Bar Pikes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes-pack.5c627efb73f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Bar Pikes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes-plain.3bf25d17ed6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Bar Pikes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-swords/3-iron-bar-pikes-plain.42eee0121a58-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: iron bars you place hurt any hostile mob touching them and make it bleed (lose a little health every half second) for a moment, once per mob every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 5, 7` | Damage a cut deals at levels 1, 2 and 3. |
| `bleedMillis` | `2000` | How long the bleed after a cut lasts, in milliseconds. |
| `bleedPerProc` | `0.5` | Damage each half second of bleeding. |
| `perMobMillis` | `3000` | Time before the same mob can be cut again, in milliseconds. |
| `maxBarsChecked` | `64` | Most of your newest bars checked each round. |

## Taming {#taming .pt-4 .pt-md-0}

Architect leading Taming makes the **Wild Mason**. [Swap lead to Taming](/adapt/mutation-abilities/taming#architect)

[← Previous](/adapt/mutation-abilities/architect#swords "Bladed Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#tragoul "Sanguine Mason")

### Hod Carrier

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hod Carrier" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier.d4a046f1b697-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hod Carrier" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier.2f0bde0d3ff3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hod Carrier, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier-pack.e6cad288d2ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hod Carrier, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier-pack.c41f8122c406-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hod Carrier, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier-plain.03a579af29e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hod Carrier, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/1-hod-carrier-plain.16314fe0b595-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s.

When your last block runs out, your chested donkey, mule or llama nearby restocks your hand from its packs, sending the same block over to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 24` | Blocks to the farthest pack animal that restocks you at levels 1, 2 and 3. |
| `blocksByLevel` | `16, 32, 64` | Most blocks one restock brings at levels 1, 2 and 3. |
| `waitTicks` | `3` | Ticks to wait after the placement, so Supply Line refills first. |

### Kennel Yard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kennel Yard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard.efc5a461be12-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kennel Yard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard.65b5fe0bd73a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kennel Yard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard-pack.ad972f3b1bc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kennel Yard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard-pack.17b36f469cf3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kennel Yard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard-plain.d8a92ab1cd9a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kennel Yard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/2-kennel-yard-plain.645607ec2275-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your pets sitting near a bed you placed heal a little every few seconds while you are far from it. A pet that stands up there gets Speed for a while. Only the last few beds you placed count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 4, 6` | Health each resting pet regains per round at levels 1, 2 and 3. |
| `speedMillisByLevel` | `20000, 45000, 90000` | Speed a pet gets on standing up at levels 1, 2 and 3, in milliseconds. |
| `healEveryMillis` | `5000` | Time between healing rounds, in milliseconds. |
| `radius` | `6` | Blocks around the bed a pet may sit. |
| `awayDistance` | `24` | Blocks from the bed you must be for it to count as away. |

### Chalk Leash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chalk Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash.a2f4c093f82f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chalk Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash.68e86c021f9b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chalk Leash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash-pack.e4abac07d507-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Chalk Leash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash-pack.0e0d1fe6f073-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chalk Leash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash-plain.f641d179a6fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Chalk Leash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-taming/3-chalk-leash-plain.173ed5477faf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Tie a pet to a fence post and it guards a chalk-ringed yard around it, going after hostiles that cross the line.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `diameterByLevel` | `12, 20, 32` | Width of the yard a tied pet guards at levels 1, 2 and 3, in blocks across. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Architect leading TragOul makes the **Sanguine Mason**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#architect)

[← Previous](/adapt/mutation-abilities/architect#taming "Wild Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#unarmed "Iron-Fisted Mason")

### Thorned Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorned Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry.abe8022e897c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorned Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry.29b9fadaf061-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thorned Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry-pack.cb5c7a47b006-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thorned Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry-pack.e98632d8054e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thorned Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry-plain.1d0ed726e365-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thorned Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/1-thorned-masonry-plain.f07c3906119c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: blocks you placed recently carry thorns. Once a second, every hostile mob touching one takes damage, and you heal a share of the health it loses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `60000, 120000, 180000` | How long a placed block carries thorns at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 1.5, 2` | Damage a second to a touching hostile at levels 1, 2 and 3. |
| `healShareByLevel` | `0.25, 0.4, 0.5` | Share of the damage you heal at levels 1, 2 and 3. |
| `maxBlocksChecked` | `48` | Most of your newest blocks checked each second. |

### Marrow Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry.48dab2173ac7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry.ac97f510be8a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marrow Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry-pack.b17c04c6d076-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marrow Masonry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry-pack.5dd62535a20a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marrow Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry-plain.a8907bb485f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marrow Masonry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/2-marrow-masonry-plain.99aba9ec1762-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Magic Foundation](/adapt/12-skill-architect#magic-foundation-architect-foundation).

When Magic Foundation runs out of glass, build a crossing from bone blocks. Stored blood pays before spare health. The block allowance recovers every 90 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerHealthByLevel` | `4, 8, 16` | Bone blocks laid for each point of stored blood or health at levels 1, 2 and 3. |
| `stopHeartsByLevel` | `3, 2, 1` | Hearts left at which it stops at levels 1, 2 and 3. |
| `blocksPerWindow` | `32` | Most bone blocks laid within one window. |
| `windowMillis` | `90000` | Length of the bone block window, in milliseconds, counted from its first block. |

### Splintering Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splintering Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/3-splintering-brick.e31419e5866f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splintering Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/3-splintering-brick-pack.6455d14c28a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splintering Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-tragoul/3-splintering-brick-plain.446b5d8e98c5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a block you throw with Brickbat (punch a mob with a block in hand to throw the block at it) hits a mob, it splinters. A few hostile mobs near the target each take a share of the hit plus some extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `3, 5, 7` | Most nearby hostiles sharing the hit at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Damage added to each shared splinter at levels 1, 2 and 3. |
| `sharedRatio` | `0.3` | Share of the brick's own hit each splinter carries. |
| `radius` | `4` | Blocks around the struck creature splinters reach. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Architect leading Unarmed makes the **Iron-Fisted Mason**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#architect)

[← Previous](/adapt/mutation-abilities/architect#tragoul "Sanguine Mason") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#agility "Fleet Reaver")

### Knuckle Eraser

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser.23b6632fc1d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knuckle Eraser" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser.57906c1b89fb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knuckle Eraser, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser-pack.d3408f26410d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Knuckle Eraser, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser-pack.4be17c5ee611-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knuckle Eraser, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser-plain.3cebb2495770-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Knuckle Eraser, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/1-knuckle-eraser-plain.d0900977c6c1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and punch a block you placed recently to break it at once and get it back in your inventory. Every few blocks cleared this way add an Unbroken Combo stack (bonus damage built by your unarmed hits), up to a cap, and the stacks fade as a combo does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `4, 3, 2` | Blocks cleared per Combo Chain stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `3, 4, 5` | Most stacks clearing can build at levels 1, 2 and 3. |
| `windowMillis` | `120000` | How long a placement can be punched out, in milliseconds. |

### Brick Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/2-brick-fists.e345755b5fbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brick Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/2-brick-fists-pack.f573ab545ba9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brick Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/2-brick-fists-plain.819827800aee-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Brickbat hits (punch a mob with a block in hand to throw the block at it) add Unbroken Combo stacks (bonus damage built by your unarmed hits) just as punches do. Every few Brickbat hits also give the target Slowness that stacks up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pressureEveryByLevel` | `3, 2, 1` | Brickbat hits per Pressure Point Slowness at levels 1, 2 and 3. |
| `maxSlownessAmplifier` | `2` | Highest Slowness amplifier brick hits stack to. |
| `slownessTicks` | `60` | Ticks the Slowness lasts. |

### Hand Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel.10be879cd956-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hand Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel.2f554d49d0fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hand Chisel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel-pack.b79899f84f89-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hand Chisel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel-pack.431f8b60fa90-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hand Chisel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel-plain.c9e17353f3df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hand Chisel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/architect-unarmed/3-hand-chisel-plain.cf169d9c18e5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Punch a stone block you placed, with an empty hand and not sneaking, to turn it into the next shape of its family in place, such as stone to stone bricks to chiseled stone bricks. It works on stone, deepslate, sandstone, blackstone, tuff, quartz, copper and similar blocks, up to a number of shapes past what you placed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsByLevel` | `1, 2, 3` | Shapes deep a punched block can go from what you placed at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Architect's Fuel takes 4 blocks from your hand. The settings are in `adaptations/adapt/architect/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `4` | Blocks taken from the held stack per use. |

## See also

[← Agility](/adapt/mutation-abilities/agility) · [All mutations](/adapt/mutation-abilities) · [Axes →](/adapt/mutation-abilities/axes)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Architect upgrades](/adapt/upgrades/architect). Skill: [Architect](/adapt/12-skill-architect).
