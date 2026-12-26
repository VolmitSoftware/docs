---
title: "Mutation Abilities - Agility"
description: "The abilities of every mutation Agility leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Unarmed](/adapt/mutation-abilities/unarmed) · [All mutations](/adapt/mutation-abilities) · [Architect →](/adapt/mutation-abilities/architect)

Choose a partner below to see the three abilities you get when **Agility** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/agility/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/agility/adapt/architect/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Architect {#architect .pt-4 .pt-md-0}

Agility leading Architect makes the **Stonewrought Runner**. [Swap lead to Architect](/adapt/mutation-abilities/architect#agility)

[← Previous](/adapt/mutation-abilities/unarmed#tragoul "Sanguine Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#axes "Cleaving Runner")

### Running Bridge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Bridge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge.cbe2b0a74dd8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Bridge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge.9dd3cbd6a341-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Bridge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge-pack.5cf5178dfb8e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Bridge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge-pack.1e14dc093928-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Bridge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge-plain.972a2dd73773-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Bridge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge-plain.a4ed01d7bae2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Sprint off an edge and a path builds ahead of each step from the block in your off hand, or as short-lived glass when your off hand is empty. Look up or down to build a stair.

How to use: Sprint off an edge without jumping.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `16, 32, 64` | Blocks a permanent path lays at most at levels 1, 2 and 3. |
| `glassLengthByLevel` | `12, 16, 24` | Blocks a glass path lays at most at levels 1, 2 and 3. |
| `glassCooldownMillisByLevel` | `20000, 15000, 10000` | Milliseconds before another glass path at levels 1, 2 and 3, counted from when one ends. |
| `glassGroundDepth` | `24` | Blocks below a glass cell that must hold something solid. |
| `glassLifeTicks` | `120` | Ticks each glass cell stands before it cracks. |
| `rampPitch` | `20` | Degrees of look up or down that build a stair instead of a flat path. |
| `stepsPerRise` | `2` | Cells laid per block of rise or fall on a stair. |
| `stepHeightBonus` | `0.5` | Step height added while a path runs, in blocks. |
| `maxLeadBlocks` | `3` | Most blocks a path is laid ahead of the runner's feet. |
| `fallBlocks` | `2` | Blocks the runner may drop below the path before it ends. |
| `maxLeaveVelocity` | `0.05` | Most upward speed leaving the edge may have and still count, in blocks per tick. |

### Surveyor's Run

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surveyor&#x27;s Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run.6c6152e199ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Surveyor&#x27;s Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run.fcfc614950c1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Surveyor&#x27;s Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run-pack.b21b5b7adad8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Surveyor&#x27;s Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run-pack.197362ccf9fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Surveyor&#x27;s Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run-plain.b6b8a8016654-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Surveyor&#x27;s Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run-plain.497d4d60c3ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint with a chalk wand to draw a chalk guide along your path, then fill it as a path, road or wall.

How to use: Sneak-right-click with a chalk wand to start and finish.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `64, 128, 256` | Cells one survey records at most at levels 1, 2 and 3. |
| `roadWidthByLevel` | `3, 3, 5` | Width of a solid road along a survey at levels 1, 2 and 3, in blocks. |
| `groundSearch` | `4` | Blocks below the feet searched for the ground a step rests on. |
| `fillBlocksByBuilderLevel` | `64, 160, 320` | Most blocks one road fill lays at Master Builder levels 1, 2 and 3, as Master Builder's own fills. |
| `fillsPerWindow` | `3` | Road fills one player may start within the fill window. |
| `fillWindowMillis` | `10000` | Length of the road fill window in milliseconds. |
| `blocksPerTick` | `4` | Road blocks laid per tick, before the server-wide cap. |

### Crow's Nest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crow&#x27;s Nest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest.2214ec07691d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crow&#x27;s Nest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest.d3b9b87f1854-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Crow&#x27;s Nest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest-pack.cfa2010fe0a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Crow&#x27;s Nest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest-pack.364099090900-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crow&#x27;s Nest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest-plain.85fd194d9a0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Crow&#x27;s Nest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest-plain.16c813b8411b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3. Requires [Air Dash](/adapt/11-skill-agility#air-dash-agility-air-dash).

Dash straight up and a block sets under your feet at the top: a perch anywhere, and your air moves come back.

How to use: Air Dash looking up with a block in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `1, 1, 3` | Width of the perch at levels 1, 2 and 3; odd numbers center it under you. |
| `lifetimeSeconds` | `30` | Seconds a perch stands unless you sneak on it to keep it. |
| `upwardPitch` | `45` | Degrees above level the look must be when the dash starts. |
| `apexTicks` | `40` | Ticks after the dash within which the top of the rise sets the perch. |

## Axes {#axes .pt-4 .pt-md-0}

Agility leading Axes makes the **Cleaving Runner**. [Swap lead to Axes](/adapt/mutation-abilities/axes#agility)

[← Previous](/adapt/mutation-abilities/agility#architect "Stonewrought Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#blocking "Shielded Runner")

### Splitting Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash.0ca4b80d624f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash.4bbcd01f0bcc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splitting Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash-pack.e377c6d6aed9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splitting Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash-pack.400fdff87061-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splitting Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash-plain.728d233b5d92-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splitting Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash-plain.97650dcb2408-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An air dash with an axe in your main hand carries you through the crowd. Each creature in the path takes a cleave hit and loses 2 armor for 5 seconds.

How to use: Left-click in the air with an axe and a Skyrunner charge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `creaturesByLevel` | `2, 3, 4` | Creatures one dash cuts through at levels 1, 2 and 3. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Cleave hit as a share of your attack damage at levels 1, 2 and 3. |
| `sunderArmor` | `2` | Armor one sunder takes off a creature. |
| `sunderTicks` | `100` | Ticks a sunder lasts. |
| `sweepTicks` | `10` | Ticks after the dash it still cuts through creatures. |
| `reach` | `1.4` | How close a creature must come to be cut, in blocks. |

### Bark Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint.031f0d2fe30f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bark Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint.953f7b017546-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bark Sprint, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint-pack.93a761204bba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bark Sprint, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint-pack.2f1cb0522267-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bark Sprint, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint-plain.1f989b4622ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bark Sprint, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint-plain.1b49b90b375c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprinting on the ground with an axe in your main hand wraps you in bark, 1 absorption point each second. Every axe kill restores 2 bark, and any bark halves the knockback you take. Putting the axe away sheds it.

How to use: Sprint with an axe in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `barkPerSecond` | `1` | Bark absorption points gained for each second of sprinting. |
| `capByLevel` | `4, 6, 8` | Most bark at levels 1, 2 and 3, in absorption points. |
| `killRefill` | `2` | Bark an axe kill restores, in absorption points. |
| `knockbackResist` | `0.5` | Share of knockback resisted while any bark holds. |
| `resistTicks` | `30` | Ticks a knockback resistance grant lasts before the next check renews it. |
| `layerTicks` | `40` | Ticks the bark layer on the body lasts before the next check renews it. |

### Felling Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow.257e0aadf428-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow.d4c6d5456527-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felling Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow-pack.ebe8af9feadf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felling Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow-pack.dd0d5b4f2d49-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felling Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow-plain.cef7c18c72cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felling Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow-plain.05a278082b39-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

An axe hit that lands while you fall, within 2 seconds of a Skyrunner jump, dash or wall jump, hits harder, fills the target's armor shred at once and knocks a raised shield out for 5 seconds, wearing it twice as fast. Without Sundering Cleave it strips armor for 6 seconds instead.

How to use: Land an axe hit while falling after a Skyrunner move.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageBonusByLevel` | `0.3, 0.45, 0.6` | Extra damage share of the felling hit at levels 1, 2 and 3. |
| `fallbackArmorByLevel` | `4, 6, 8` | Armor taken off at levels 1, 2 and 3 when you do not hold Sundering Cleave. |
| `shredTicks` | `120` | Ticks the shred lasts. |
| `windowTicks` | `40` | Ticks after a Skyrunner move the blow is armed. |
| `shieldTicks` | `100` | Ticks a struck shield stays down. |
| `shieldWearFactor` | `2` | Multiple of the normal shield wear a struck shield takes. |

## Blocking {#blocking .pt-4 .pt-md-0}

Agility leading Blocking makes the **Shielded Runner**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#agility)

[← Previous](/adapt/mutation-abilities/agility#axes "Cleaving Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#brewing "Distilled Runner")

### Running Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard.040d7a4452bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard.97396f206577-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard-pack.fb7ee35a6fde-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard-pack.911324cfde74-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard-plain.3ea6fd74dd97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard-plain.936e0b22f25c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Raise a shield while you sprint, or within half a second of sprinting, and you keep running at most of your speed with your guard up, sprint and all. Slipstream's run keeps its pace while the guard is up, and blocked hits do not stop you. On servers older than 26.x without the Adapt client, only the run's pace is kept.

How to use: Raise a shield while sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.65, 0.8, 1` | Share of your run speed kept with the shield raised at levels 1, 2 and 3. |
| `sprintGraceMillis` | `500` | How long after a sprint ends a raise still counts as at a run, in milliseconds. |
| `guardHoldMillis` | `750` | How long each check of a raised guard keeps Slipstream's ramp, in milliseconds. |
| `plainPuffTicks` | `10` | Ticks between the cloud puffs players without the Adapt client see while the guard runs. |

### Kite Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kite Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield.b0ed1067a6fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kite Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield.bdfd4166e4f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kite Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield-pack.79318a70e742-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kite Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield-pack.42efc569b12e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kite Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield-plain.ea3ba977cfdb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kite Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield-plain.a8a41c683843-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Fight archers from the air: a shot that hits your raised shield while you are off the ground flies back at its shooter harder than it came, and hands you back a Skyrunner charge. Raising the shield in the air keeps your Slipstream run.

How to use: Raise a shield in the air and take a shot on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnByLevel` | `1, 1.25, 1.5` | Damage of a returned shot as a share of what it would have dealt, at levels 1, 2 and 3. |
| `refundSpacingMillisByLevel` | `2000, 1500, 1000` | Least time between Skyrunner charges handed back at levels 1, 2 and 3, in milliseconds. |
| `airHoldMillis` | `1500` | How long a shield raised in the air, or a returned shot, keeps Slipstream's run, in milliseconds. |
| `wearMinimumDamage` | `3` | Shot damage from which the shield wears, as a vanilla block wears it. |

### Slide Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slide Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle.690255b21185-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slide Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle.4b4efa9377a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slide Tackle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle-pack.2062b2fd0bfb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slide Tackle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle-pack.8b202f4f5110-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slide Tackle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle-plain.42f7a9389e34-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slide Tackle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle-plain.fa3bc68cb642-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

A slide into a creature with a shield in your off hand bashes it, harder the faster you ran, and throws everything in front of you back. Mobs are briefly slowed; players are only pushed.

How to use: Slide into a creature with a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseDamage` | `4` | Bash damage of a slide from a standing start. |
| `speedDamage` | `6` | Bash damage added at the top of Slipstream's run, in proportion to how far it had built. |
| `maxDamage` | `10` | Most bash damage one slide deals. |
| `pushBlocksByLevel` | `3, 4, 5` | Blocks the bashed creature and the ones in the cone are thrown back at levels 1, 2 and 3. |
| `blocksPerSpeed` | `2.2` | Blocks a push of one block per tick carries along the ground. |
| `lift` | `0.3` | Upward speed of the throw, in blocks per tick. |
| `coneReach` | `3` | How far ahead the cone reaches, in blocks. |
| `coneDegrees` | `90` | Width of the cone ahead, in degrees. |
| `slowTicks` | `30` | Ticks thrown mobs stay slowed. |
| `slowAmplifier` | `3` | Slowness amplifier on thrown mobs; 3 is Slowness IV. |
| `sweepTicks` | `30` | Ticks of the slide that can tackle. |
| `reach` | `1.4` | How close a creature must come to be tackled, in blocks. |

## Brewing {#brewing .pt-4 .pt-md-0}

Agility leading Brewing makes the **Distilled Runner**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#agility)

[← Previous](/adapt/mutation-abilities/agility#blocking "Shielded Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#chronos "Timeless Runner")

### Running Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose.4db0cd689c01-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose.c697e384483f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Dose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose-pack.9044832b7815-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Dose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose-pack.c483f643dc07-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Dose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose-plain.876d70629049-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Dose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose-plain.55beb6f56944-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you sprint or slide on the ground, effects you got from potions run down much more slowly, and drinking does not stop your sprint.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rateByLevel` | `0.5, 0.35, 0.2` | Share of the normal rate potion effects run down at while you run, at levels 1, 2 and 3. |

### Carried Venom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carried Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom.a5549c22ec29-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Carried Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom.7248beee31b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Carried Venom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom-pack.850623c25c45-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Carried Venom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom-pack.d7159ab7e268-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Carried Venom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom-plain.4fbb79bfef3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Carried Venom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom-plain.8e280c44a5e4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

For a few seconds after you throw a harmful potion, creatures you dash or slide past catch its effects too.

How to use: Throw a harmful potion, then air dash or slide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `8000` | Milliseconds after a harmful throw that dashes and slides still carry it. |
| `durationShareByLevel` | `0.5, 0.75, 1` | Share of the potion's duration a carried copy lasts, at levels 1, 2 and 3. |
| `targetsByLevel` | `3, 5, 7` | Creatures one thrown bottle can reach by carrying, at levels 1, 2 and 3. |
| `reach` | `1.5` | How close a creature must be to your dash or slide path, in blocks. |
| `dashSweepTicks` | `12` | Ticks after an air dash that creatures along the path are checked. |
| `slideSweepTicks` | `30` | Ticks of a slide that creatures along the path are checked. |
| `mostBottles` | `4` | Most thrown bottles carried at once. |

### Apex Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Apex Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley.38190f2e0c09-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Apex Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley.4f4ead295bff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Apex Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley-pack.e570da34a3bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Apex Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley-pack.5c6ff55f6fa6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Apex Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley-plain.38b303f0f55e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Apex Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley-plain.7798208bb0e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A high jump throws potions from your bandolier at the top of the jump, each at a different target. Harmful ones go at hostiles, beneficial ones at your pets and golems, and each bursts wider than a normal throw.

How to use: High jump with potions in your bandolier.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bottlesByLevel` | `1, 2, 3` | Bottles thrown per jump at levels 1, 2 and 3. |
| `rangeByLevel` | `12, 14, 16` | How far a bottle can look for a target at levels 1, 2 and 3, in blocks. |
| `radiusScale` | `1.25` | Burst radius of a volley bottle compared with a normal throw. |
| `dropHeight` | `2.5` | Blocks above its target a bottle starts its fall. |
| `apexTicks` | `40` | Ticks after the jump the top of the arc is still waited for. |

## Chronos {#chronos .pt-4 .pt-md-0}

Agility leading Chronos makes the **Timeless Runner**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#agility)

[← Previous](/adapt/mutation-abilities/agility#brewing "Distilled Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#crafting "Forged Runner")

### Time Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Time Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake.a220c08dcd28-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Time Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake.9d81bf37d714-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Time Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake-pack.f6ef16f3c695-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Time Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake-pack.7a53f0213302-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Time Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake-plain.6b2668eade1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Time Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake-plain.cf8d9ad37a43-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Your air dashes leave a frozen wake: mobs in it are slowed, stop jumping and take more damage, and projectiles hang still.

How to use: Air dash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `2, 2.5, 3` | Width of the wake at levels 1, 2 and 3, in blocks. |
| `ticksByLevel` | `80, 100, 120` | How long a wake stands at levels 1, 2 and 3, in ticks. |
| `maxWakes` | `2` | Most wakes one player has standing; the oldest closes for a new one. |
| `maxPathBlocks` | `12` | Longest dash path a wake follows, in blocks. |
| `sampleTicks` | `10` | Ticks the dash path is followed before the wake is laid. |
| `groundReach` | `3` | Blocks below the dash path searched for ground to sit the wake on. |
| `bodyLift` | `0.9` | Height above the ground of the wake's centre line, in blocks. |
| `rootTicks` | `40` | Root from a melee hit in the wake, in ticks, when you do not hold Frozen Moment. |
| `rootAmplifier` | `6` | Slowness amplifier of that root. |
| `rootCooldownMillis` | `3000` | Time before the same target can be rooted again, in milliseconds. |

### Snapback

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snapback" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback.fb6dbe59cbfc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snapback" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback.121e3f0554c5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snapback, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback-pack.36eb289a0aca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snapback, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback-pack.af36dd5fd983-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snapback, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback-plain.7cb075fa5d37-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snapback, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback-plain.91392d5cde7f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Within a few seconds of an air dash, press swap-hands to snap back to where it began. Every hit you landed since strikes again.

How to use: Press swap-hands after an air dash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | Time after an air dash a swap still snaps back, at levels 1, 2 and 3, in milliseconds. |
| `echoShareByLevel` | `0.5, 0.75, 1` | Share of the damage dealt since the dash that echoes on each creature, at levels 1, 2 and 3. |
| `echoCap` | `20` | Most echo damage one creature takes. |
| `playerEchoShare` | `0.5` | Share of the damage dealt that echoes on a player, at every level. |
| `playerEchoCap` | `6` | Most echo damage one player takes. |

### Banked Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride.9ba76c13912c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride.468a9b126469-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Banked Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride-pack.4fdb10f9730c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Banked Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride-pack.2659fa58ede6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Banked Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride-plain.a20fa3a26655-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Banked Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride-plain.1da817cb89a0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When your run stops, its speed is kept for a while and your next sprint starts there. At top speed your attacks recover faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankMillisByLevel` | `30000, 60000, 120000` | How long a run's speed stays banked at levels 1, 2 and 3, in milliseconds. |
| `attackSpeedByLevel` | `0.2, 0.3, 0.4` | Attack speed added at top speed at levels 1, 2 and 3, as a share of the base. |
| `graceMillis` | `3000` | How long the attack speed lasts after top speed is lost, in milliseconds. |

## Crafting {#crafting .pt-4 .pt-md-0}

Agility leading Crafting makes the **Forged Runner**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#agility)

[← Previous](/adapt/mutation-abilities/agility#chronos "Timeless Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#discovery "Wayfaring Runner")

### Tailored Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tailored Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride.86cd8d2b3415-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tailored Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride.6935246979cf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tailored Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride-pack.9ac4cb00a130-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tailored Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride-pack.ed7748508121-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tailored Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride-plain.1a5b500ff0f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tailored Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride-plain.1056d4e7f01f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Armor you made a Masterwork, by crafting it or reforging it with Grand Artisan, raises Slipstream's ceiling and Armor-Up's plating cap, and the plating holds after you stop sprinting. All four pieces build Slipstream's ramp faster and give one extra Skyrunner charge every airtime.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerPieceByLevel` | `0.05, 0.075, 0.1` | Share of base walking speed each piece adds to Slipstream's ceiling at levels 1, 2 and 3. |
| `platingPerPieceByLevel` | `1, 1.5, 2` | Armor points each piece adds to Armor-Up's plating cap at levels 1, 2 and 3. |
| `holdMillis` | `3000` | Milliseconds the plating holds after you stop sprinting. |
| `fullSetRampByLevel` | `1.5, 1.75, 2` | How many times faster Slipstream's ramp builds with all four pieces at levels 1, 2 and 3. |
| `extraCharges` | `1` | Skyrunner charges a full set adds every airtime. |
| `bankMillis` | `5000` | Milliseconds a banked charge waits for the next take-off. |
| `sampleTicks` | `10` | Ticks between reads of the worn armor. |
| `cueEveryTicks` | `20` | Ticks between stitch cues while you sprint. |

### Forged Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forged Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line.1a2654c3ca75-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Forged Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line.4f705ae8843f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Forged Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line-pack.6e1f3ff264e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Forged Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line-pack.82bc7fb14338-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Forged Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line-plain.7aea516b179a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Forged Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line-plain.9fa6f5c0503e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

A Grappling Line takes its reach and free hooks from the metal you craft it with: iron, gold, diamond, or netherite from a smithing table. A line that rolled Masterwork never wears out. From level 2 the line hooks creatures, and at level 3 you can hook again while reeling.

How to use: Right-click with a Grappling Line.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByTier` | `4, 6, 10, 16` | Extra reach in blocks by line tier: iron, gold, diamond, netherite. |
| `freeHooksByTier` | `0, 0, 1, 2` | Free hooks per airtime by line tier: iron, gold, diamond, netherite. |
| `goldReelBoost` | `0.3` | Extra speed per tick a gold line adds while reeling, about half again the base reel. |
| `boostTicks` | `60` | Most ticks a gold line's extra reel speed runs. |
| `extraHookAtLevel` | `2` | Ability level from which one more free hook is added. |
| `maxFreeHooks` | `3` | Most free hooks one airtime can hold. |
| `creatureHookLevel` | `2` | Ability level from which the line hooks creatures. |
| `rehookLevel` | `3` | Ability level from which a reel can be hooked again. |
| `creatureHookCooldownMillis` | `6000` | Milliseconds before the line can hook another creature. |
| `maxPulledWidth` | `0.8` | Widest creature in blocks that is reeled to your feet instead of reeling you to it. |
| `anchorRadius` | `0.6` | Blocks from the anchor point within which a creature counts as the one hooked. |

### Spare Plates

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Plates" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates.023bc0b2ec7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Plates" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates.a5862d5427da-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spare Plates, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates-pack.a16202b9e997-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spare Plates, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates-pack.9bed21cca4f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spare Plates, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates-plain.4f30b608fe38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spare Plates, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates-plain.97ec1185f4f5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you sprint, slide, or within 2 seconds of an air dash or wall jump, part of each hit is paid from the Reserve on your Masterwork armor instead of your health. Mending and anvils never refill it; a Grand Artisan reforge or a new craft does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of a hit paid from the Reserve at levels 1, 2 and 3. |
| `playerShareByLevel` | `0.2, 0.3, 0.4` | Share of a hit from a player paid from the Reserve at levels 1, 2 and 3. |
| `reservePerDamage` | `10` | Reserve points one point of damage costs. |
| `windowMillis` | `2000` | Milliseconds after an air dash or wall jump that still count as moving. |

## Discovery {#discovery .pt-4 .pt-md-0}

Agility leading Discovery makes the **Wayfaring Runner**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#agility)

[← Previous](/adapt/mutation-abilities/agility#crafting "Forged Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#enchanting "Runic Runner")

### Lookout Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lookout Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap.9c2e93b36800-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lookout Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap.ddfc1e768351-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lookout Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap-pack.60f48caddc7e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lookout Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap-pack.53b7a7a7677b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lookout Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap-plain.1a92cb2bba27-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lookout Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap-plain.b8fc84b3d306-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

A high jump while sprinting marks nearby structures, unopened loot chests and cave mouths for you to see for a while.

How to use: Skyrunner high jump while sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `structureRangeByLevel` | `96, 128, 160` | How far structures are marked from the top of the jump at levels 1, 2 and 3, in blocks. |
| `containerRangeByLevel` | `48, 64, 80` | How far unopened loot chests and barrels are marked at levels 1, 2 and 3, in blocks. |
| `caveRange` | `48` | How far cave mouths are marked, in blocks. |
| `markerTicks` | `600` | Ticks every marker stays up. |
| `containerBlocks` | `"minecraft:chest", "minecraft:trapped_chest", "minecraft:barrel"` | Block types that count as loot containers when their loot has not rolled. |
| `maxStructures` | `12` | Most structures marked by one jump. |
| `maxContainers` | `24` | Most loot containers marked by one jump. |
| `maxCaves` | `8` | Most cave mouths marked by one jump. |
| `caveStep` | `2` | Blocks between the ground columns checked for cave mouths. |
| `caveSpacing` | `8` | Least distance between two marked cave mouths, in blocks. |
| `caveCover` | `3` | Least ground above a cave opening, in blocks, so overhangs and tree shade do not count. |
| `roofHardness` | `0.5` | Least hardness of the roof above a cave opening; stone is 1.5 and leaves 0.2. |
| `beaconHeight` | `48` | Height of a structure beacon, in blocks. |
| `beaconThickness` | `0.3` | Width of a beacon or cave marker, in blocks. |
| `caveMarkerHeight` | `6` | Height of a cave mouth marker, in blocks. |
| `structureBlock` | `minecraft:yellow_stained_glass` | Block a structure beacon is drawn with where the client cannot draw marks. |
| `caveBlock` | `minecraft:light_blue_stained_glass` | Block a cave marker is drawn with where the client cannot draw marks. |
| `apexTicks` | `40` | Ticks after the jump the top of the arc is still waited for. |
| `sprintGraceTicks` | `10` | Ticks after the last sprinting step a high jump still counts as a sprinting one. |
| `ringRadius` | `1.2` | Radius of the ring drawn at the top of the jump on plain clients, in blocks. |

### Waymark Run

<div class="adapt-demo">
<video aria-label="First-person demonstration of Waymark Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run.3e7dec2fd077-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Waymark Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run.e341f89a9aaf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Waymark Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run-pack.f15ecd97f60f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Waymark Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run-pack.861243273926-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Waymark Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run-plain.552cbd47200e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Waymark Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run-plain.82a052319540-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Omniscience](/adapt/upgrades/discovery#omniscience-upgraded-discovery-omniscience).

Sprinting toward a pinned Atlas place, waypoint or search find starts you at top speed, raises your speed, makes dashes free and lets you roll taller falls.

How to use: Sprint toward a pinned Atlas place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `headingDegrees` | `30` | Widest angle between your facing and the destination that still counts as heading there, in degrees. |
| `minDistance` | `64` | Least level distance to the destination for the run to start or hold, in blocks. |
| `ceilingByLevel` | `0.15, 0.25, 0.35` | Slipstream's top speed raised by this share of walking speed during the run, at levels 1, 2 and 3. |
| `rollBonusByLevel` | `0.25, 0.4, 0.6` | Untouchable's tallest rolled fall raised by this share during the run, at levels 1, 2 and 3. |
| `turnAwayMillis` | `3000` | Milliseconds you may face away from the destination before the run ends. |
| `pulseTicks` | `20` | Ticks between heading checks. |
| `inkLength` | `2.5` | Length of the ink line toward the destination drawn on plain clients, in blocks. |

### Studied Dodge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge.61a056fe1dc5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge.bd1db48f7ed1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Studied Dodge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge-pack.4a8c423853df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Studied Dodge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge-pack.5d44ebd455b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Studied Dodge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge-plain.3ab9eb3aa116-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Studied Dodge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge-plain.2f1db2ee5685-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Untouchable](/adapt/upgrades/agility#untouchable-upgraded-agility-untouchable) and [Explorer's Luck](/adapt/upgrades/discovery#explorers-luck-upgraded-discovery-explorers-luck).

Projectiles from species you have hunted miss you more the more of them you have killed, even standing still. Bosses and players only while you sprint.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChanceByLevel` | `0.5, 0.7, 0.9` | Dodge chance against a species whose Explorer's Luck bank is full, while walking or standing, at levels 1, 2 and 3. |
| `sprintMultiplierByLevel` | `1.25, 1.5, 2` | How much the chance rises while you sprint, as a multiple, at levels 1, 2 and 3. |
| `maxChance` | `0.95` | Highest dodge chance this ability gives, so a volley can still land. |
| `fallbackDust` | `6` | Dust specks in the sidestep cloud on plain clients. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Agility leading Enchanting makes the **Runic Runner**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#agility)

[← Previous](/adapt/mutation-abilities/agility#discovery "Wayfaring Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#excavation "Earthen Runner")

### Rune Glide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Glide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide.fd36e65712da-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Glide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide.de0457bf7088-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rune Glide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide-pack.740427a47ebc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rune Glide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide-pack.1a9c02bedaf7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rune Glide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide-plain.7db2b43556a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rune Glide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide-plain.64d598296c8d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

With no air charges left, hold sneak in the air to glide on runes, spending experience as you go. The glide never climbs, takes no fall damage, and ends when you land, get hit, let go or run out of experience.

How to use: Hold sneak in the air with no charges left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallSpeed` | `0.08` | Fastest fall while gliding, in blocks per tick. |
| `forwardByLevel` | `0.4, 0.5, 0.6` | Top forward speed along your look at levels 1, 2 and 3, in blocks per tick. |
| `push` | `0.04` | Forward speed added each push toward your look, in blocks per tick. |
| `ticksPerPointByLevel` | `6, 8, 10` | Ticks of gliding each experience payment buys at levels 1, 2 and 3. |
| `pointsPerPayment` | `1` | Experience points one payment costs. |
| `serverGravityShare` | `0.1` | Share of normal gravity on the server glide, for clients without the kernel. |
| `serverPushTicks` | `2` | Ticks between server velocity top-ups for clients without the kernel. |
| `plainTrailTicks` | `3` | Ticks between glyph puffs on plain clients. |
| `plainTrailGlyphs` | `4` | Enchant glyphs in each plain puff. |
| `plainTrailBack` | `0.6` | Blocks behind the back the plain tail sits. |

### Gathered Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gathered Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes.9da98508dac5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gathered Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes.18ff45ed4aef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gathered Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes-pack.7ed5840120a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gathered Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes-pack.1a7e2ec75c4f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gathered Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes-plain.20c93d6b0207-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gathered Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes-plain.f6f8c86b38db-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Holding top speed charges your weapon; the next hit adds damage for every enchantment level on it, and its Fire Aspect, Knockback, Sweeping Edge and Smite or Bane count two levels higher. Players take half the extra damage and no raised levels. The charge fades a second after you stop sprinting.

How to use: Run at top speed, then hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeTicksByLevel` | `60, 50, 40` | Ticks at Slipstream's top speed that gather the runes at levels 1, 2 and 3. |
| `perLevelByLevel` | `0.5, 0.75, 1` | Extra damage per enchantment level on the weapon at levels 1, 2 and 3. |
| `capByLevel` | `8, 12, 16` | Most extra damage one released hit adds at levels 1, 2 and 3. |
| `virtualBoost` | `2` | Levels Fire Aspect, Knockback, Sweeping Edge, Smite and Bane of Arthropods count higher for the released hit. |
| `virtualCap` | `10` | Highest level a raised enchantment may count at. |
| `pvpShare` | `0.5` | Share of the extra damage that holds against players. |
| `fadeTicks` | `20` | Ticks the gathered runes hold after you stop sprinting. |
| `fireTicksPerLevel` | `80` | Burn ticks per raised Fire Aspect level. |
| `knockbackPerLevel` | `0.5` | Knockback speed per raised Knockback level, in blocks per tick. |
| `sweepReach` | `1` | Blocks around the target the raised sweep reaches, sideways. |
| `sweepHeight` | `0.25` | Blocks around the target the raised sweep reaches, up and down. |
| `sweepFlat` | `1` | Flat damage every swept creature takes before the Sweeping Edge share. |
| `fallbackRingRadius` | `0.6` | Radius of the glyph ring on plain clients, in blocks. |
| `fallbackRingPoints` | `10` | Glyphs in the plain release ring and charge flash. |

### Warded Reflexes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Reflexes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes.477bb74ed42a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warded Reflexes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes.09ec998a243b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Warded Reflexes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes-pack.0e49cb73e9ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Warded Reflexes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes-pack.af0515b6fb60-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Warded Reflexes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes-plain.0b79a666b6b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Warded Reflexes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes-plain.69c09b40dd8d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you move fast, each Protection enchantment level on your armor gives a chance to sidestep a melee hit entirely. Sprinting, sliding, or a recent air dash or wall jump counts as moving fast.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerLevelByLevel` | `0.02, 0.03, 0.04` | Sidestep chance per Protection-family enchantment level on worn armor at levels 1, 2 and 3. |
| `capByLevel` | `0.3, 0.4, 0.5` | Highest sidestep chance against mobs at levels 1, 2 and 3. |
| `playerCapShare` | `0.5` | Share of the cap that holds against player attackers. |
| `windowMillis` | `2000` | Milliseconds after an air dash or wall jump that still count as moving fast. |
| `fallbackGlyphs` | `6` | Enchant glyph particles in the rune flash on plain clients. |

## Excavation {#excavation .pt-4 .pt-md-0}

Agility leading Excavation makes the **Earthen Runner**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#agility)

[← Previous](/adapt/mutation-abilities/agility#enchanting "Runic Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#golemancy "Clockwork Runner")

### Earthswim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthswim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim.a44d62a8b2a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthswim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim.55d26595ac35-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earthswim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim-pack.46e621466b4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earthswim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim-pack.9b24de18ee2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earthswim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim-plain.ebd562d6e49d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earthswim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim-plain.c2da6a35a7ff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Slide on natural soft ground with a shovel in your hotbar to dive into it and surface ahead along your look, hidden and untargetable for 15 ticks. Where you surface, Landshaper's slam erupts: creatures within 2.5 blocks are thrown up, hurt and slowed for 3 seconds. The path stops at any other block, a placed block, a claim or fluid, and each eruption wears your shovel by 4.

How to use: Slide into dirt, sand or gravel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `6, 9, 12` | Farthest the dive surfaces, in blocks, at levels 1, 2 and 3. |
| `minDistance` | `2` | Shortest dive that still surfaces, in blocks. |
| `hiddenTicks` | `15` | Ticks you stay invisible and untargetable after diving. |
| `vetoRadius` | `24` | Range in which mobs lose their target while you are hidden, in blocks. |
| `damageByLevel` | `3, 5, 7` | Damage the eruption deals at levels 1, 2 and 3. |
| `slowTicks` | `60` | Ticks of Slowness II the eruption gives. |
| `radius` | `2.5` | Radius of the eruption, in blocks. |
| `lift` | `0.7` | Upward speed the eruption throws creatures with. |
| `maxTargets` | `12` | Most creatures one eruption can hit. |
| `shovelCost` | `4` | Shovel durability one eruption costs. |

### Rolling Loam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rolling Loam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam.4ed3faa8bfe5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rolling Loam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam.83b04655b00b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rolling Loam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam-pack.fb48540b669c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rolling Loam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam-pack.c33067d54270-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rolling Loam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam-plain.749e06bc0123-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rolling Loam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam-plain.65b01541717b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Slide on natural soft ground with a shovel in your hotbar to roll a ridge of topsoil 3 blocks wide ahead of you for the length of the slide plus extra blocks. Creatures it meets are carried and set down at its end, taking damage that grows with the distance carried and Slowness II. Players are only pushed 1.5 blocks for half damage, and bosses are hurt, not carried. Each slide wears your shovel by 2.

How to use: Slide on dirt, sand or gravel with a shovel in your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraLengthByLevel` | `4, 6, 8` | Blocks the ridge runs on past the end of the slide at levels 1, 2 and 3. |
| `baseDamageByLevel` | `3, 5, 7` | Damage a carried creature takes at levels 1, 2 and 3 before the carry bonus. |
| `carryBonusPerBlock` | `0.5` | Damage added for each block a creature was carried. |
| `carryBonusMax` | `4` | Most damage the carry can add. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks of Slowness II a set-down creature gets at levels 1, 2 and 3. |
| `targetsByLevel` | `4, 6, 8` | Most creatures one slide can take at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Share of the base damage a player takes. |
| `playerPush` | `0.45` | Horizontal speed a player is pushed with, about 1.5 blocks. |
| `playerLift` | `0.1` | Upward speed a pushed player gets. |
| `minSpeed` | `0.3` | Slowest speed the ridge rolls at, in blocks per tick. |
| `maxSpeed` | `0.9` | Fastest speed the ridge rolls at, in blocks per tick. |
| `pullSpeed` | `0.8` | Speed carried creatures are pulled to the crest with, in blocks per tick. |
| `crestLift` | `0.6` | Height of the crest above the ground carried creatures ride at, in blocks. |
| `maxTicks` | `160` | Ticks a ridge can roll at most. |
| `cueEvery` | `2` | Ticks between the ridge's drawn steps. |
| `shovelCost` | `2` | Shovel durability one slide costs. |

### Kicked Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kicked Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt.e280177a792e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kicked Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt.287a8160f819-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kicked Dirt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt-pack.65803c6c5e22-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kicked Dirt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt-pack.e5f3f613ad93-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kicked Dirt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt-plain.dda3aa5f0459-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kicked Dirt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt-plain.5bcad370459f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3. Requires [Clod Hurler](/adapt/20-skill-excavation#clod-hurler-excavation-clod-hurler).

A recovery jump off soft ground after a hit throws a clod at each creature that hit you in the last 3 seconds and stands within 10 blocks. Each clod deals Clod Hurler's damage for your best shovel and blinds mobs. Players take the damage but are not blinded.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `targetsByLevel` | `1, 2, 3` | Most recent attackers one jump answers at levels 1, 2 and 3. |
| `blindTicksByLevel` | `40, 50, 60` | Ticks mobs stay blind at levels 1, 2 and 3. |
| `attackWindowTicks` | `60` | Ticks an attack stays recent enough to be answered. |
| `range` | `10` | Farthest the attacker can be for the clod to reach, in blocks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Agility leading Golemancy makes the **Clockwork Runner**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#agility)

[← Previous](/adapt/mutation-abilities/agility#excavation "Earthen Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#herbalism "Verdant Runner")

### Rally Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rally Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge.b9fadd3dbbfa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rally Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge.4893360398a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rally Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge-pack.298ea0092eb6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rally Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge-pack.2c88e236f511-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rally Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge-plain.30bc609e6222-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rally Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge-plain.f5eff5b2d905-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

An air dash aimed at a creature marks it for 6 seconds. Every combat golem you own in range leaps onto it over gaps and walls and lands with a slam that throws nearby creatures up and stuns mobs for a second. Your golems hit the mark harder until it ends.

How to use: Air dash at a creature within 10 degrees of your aim.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 48` | How far the dash can aim at a creature, and how far golems answer, at levels 1, 2 and 3, in blocks. |
| `aimDegrees` | `10` | Widest angle between the dash and the creature that still marks it, in degrees. |
| `markTicks` | `120` | How long the mark lasts, in ticks. |
| `damageBonus` | `0.25` | Extra damage your golems deal to the mark, as a share. |
| `slamRadius` | `2` | Radius of the landing slam, in blocks. |
| `slamLift` | `0.6` | Upward speed the slam gives creatures, in blocks per tick. |
| `stunTicks` | `20` | How long the slam stuns mobs, in ticks. |
| `apexBlocks` | `3` | Height of a golem's leap above the higher end, in blocks. |
| `landBlocks` | `2` | How far from the mark a golem lands, in blocks. |
| `holdMillis` | `6000` | How long golems chase the mark when Grand Overseer refuses the call, in milliseconds. |

### Iron Exchange

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Exchange" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange.13a86ea4c070-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Exchange" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange.3325f8b49e76-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Exchange, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange-pack.cdfdb5e3c18f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Exchange, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange-pack.501450a726af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Exchange, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange-plain.1ddc1d24c6ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Exchange, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange-plain.a8eeb2e5776e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A recovery jump after a hit swaps you with your nearest combat golem. The mobs that were after you turn on it, and it takes half damage for 4 seconds.

How to use: Take a hit, then jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | How far your combat golem can be at levels 1, 2 and 3, in blocks. |
| `tauntRadius` | `8` | How far from your old spot mobs are turned on the golem, in blocks. |
| `resist` | `0.5` | Share of damage the golem avoids after the swap. |
| `resistTicks` | `80` | How long the golem takes less damage, in ticks. |

### Iron Stampede

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Stampede" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede.44cd474cf638-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Stampede" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede.b443c039ed00-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Stampede, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede-pack.91434794b95e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Stampede, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede-pack.e457693298d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Stampede, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede-plain.438657756d95-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Stampede, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede-plain.0eba3fed642e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you sprint, the combat golems following you run at your speed beside you and strike every hostile creature they pass, knocking it aside. Each golem strikes a creature once every 3 seconds, and the charge ends 2 seconds after you stop.

How to use: Sprint with combat golems set to follow you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `4, 6, 8` | Most golems that run with you at levels 1, 2 and 3. |
| `damageBonusByLevel` | `0.2, 0.35, 0.5` | Extra damage of each strike over the golem's own attack at levels 1, 2 and 3, as a share. |
| `rangeBlocks` | `24` | How far from you a following golem can be and still run with you, in blocks. |
| `strikeBlocks` | `3` | How close a creature must come to an escorting golem to be struck, in blocks. |
| `strikeTicks` | `60` | Ticks before the same golem strikes the same creature again. |
| `graceTicks` | `40` | Ticks the escort keeps running after you stop sprinting. |
| `knockback` | `0.8` | Sideways speed of the knock aside, in blocks per tick. |
| `knockLift` | `0.3` | Upward speed of the knock aside, in blocks per tick. |
| `runnerBlocksPerSpeed` | `43.17` | Blocks per second a player covers for each point of movement speed. |
| `mobBlocksPerSpeed` | `20` | Blocks per second a mob covers for each point of movement speed. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Agility leading Herbalism makes the **Verdant Runner**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#agility)

[← Previous](/adapt/mutation-abilities/agility#golemancy "Clockwork Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#hunter "Feral Runner")

### Grazing Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grazing Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride.7450a4635570-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grazing Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride.30235aa24a00-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grazing Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride-pack.eb3d030174e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grazing Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride-pack.02001bb3c57f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grazing Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride-plain.7c94d6fd0944-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grazing Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride-plain.000ccce8ee35-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sprinting through wild grass, flowers and leaves feeds you a little with each plant you brush.

How to use: Sprint through wild plants.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodPerPlant` | `0.5` | Hunger points one brushed plant restores. |
| `saturationPerPlant` | `0.5` | Saturation one brushed plant restores. |
| `capPerSecondByLevel` | `1, 1.5, 2` | Most hunger points restored in one second at levels 1, 2 and 3. |
| `rememberMillis` | `60000` | Milliseconds before the same plant can feed you again. |
| `rememberedPlants` | `512` | Most plants remembered per player. |
| `blocksPerMove` | `6` | Most blocks checked on one move. |
| `brushReach` | `0.2` | How far past your body a plant still counts as brushed, in blocks. |
| `plantsPerChew` | `3` | Plants eaten between chewing sounds. |
| `shinHeight` | `0.35` | Height above your feet the pollen shows, in blocks. |

### Bramble Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash.088d46912dda-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash.f127c050face-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bramble Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash-pack.1070663bedda-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bramble Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash-pack.05b816947fb2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bramble Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash-plain.04ab950e164b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bramble Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash-plain.4ccb04c77d47-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Dash or slide through a pack and the brambles follow you: everything you pass is caught in thorns.

How to use: Air dash or slide past creatures.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `targetsByLevel` | `4, 6, 8` | Most creatures one dash or slide roots at levels 1, 2 and 3. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks a creature stays rooted at levels 1, 2 and 3. |
| `thornDamage` | `1` | Thorn damage a rooted creature takes each prick. |
| `thornPeriodTicks` | `10` | Ticks between thorn pricks. |
| `reach` | `1.5` | How close to your path a creature must be, in blocks. |
| `dashSweepTicks` | `12` | Ticks after an air dash that creatures along the path are caught. |
| `slideSweepTicks` | `30` | Most ticks of a slide that creatures along the path are caught. |
| `playerSlowTicks` | `20` | Ticks of slowness a player beside your path gets. |
| `playerSlowAmplifier` | `1` | Amplifier of that slowness; 1 is Slowness II. |
| `vineRiseTicks` | `3` | Ticks the plain-view brambles take to grow and to sink. |
| `vineHeight` | `0.8` | Height the plain-view brambles grow to, in blocks. |

### Swarm Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake.b591f8e00c72-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swarm Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake.2a0bff264da0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Swarm Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake-pack.94935c874ee8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Swarm Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake-pack.5385efd6c676-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Swarm Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake-plain.4152bcf3fca5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Swarm Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake-plain.3dbdbb90213c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

While running, creatures you hit or that hit you are chased by a few bees.

How to use: Hit or get hit while running near top speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `2, 3, 4` | Bees that answer at levels 1, 2 and 3. |
| `swarmTicks` | `160` | Ticks the bees chase the target before they fly off. |
| `stingsPerBee` | `2` | Stings each bee lands before it calms down. |
| `perTargetMillis` | `10000` | Milliseconds before the same creature can call another swarm. |
| `runShare` | `0.6` | Share of Slipstream's top speed you must be running at, from 0 to 1. |
| `plantReach` | `4` | How far from you a plant can raise bees, in blocks. |
| `wildReach` | `12` | How far from you wild bees answer, in blocks. |
| `plainMotes` | `6` | Pollen motes in the plain-view stream. |

## Hunter {#hunter .pt-4 .pt-md-0}

Agility leading Hunter makes the **Feral Runner**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#agility)

[← Previous](/adapt/mutation-abilities/agility#herbalism "Verdant Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#kinetics "Kinetic Runner")

### Run It Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run It Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down.32655ef5c0a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run It Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down.570f08bd1873-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Run It Down, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down-pack.955b0548a114-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Run It Down, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down-pack.8136ddd5604e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Run It Down, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down-plain.748a9709897a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Run It Down, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down-plain.73f0a856222e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The last creature you hit is your quarry for 15 seconds. Sprinting at it holds your run at top speed, air dashes aimed near it bend onto it, and a dash that ends in a hit gives its charge back. Your Apex Predator stacks on it do not decay while you are within 24 blocks.

How to use: Hit a creature, then sprint or air dash at it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillis` | `15000` | Milliseconds a creature stays your quarry after you last hit it. |
| `bendDegrees` | `30` | Widest angle in degrees between your look and a creature quarry for an air dash to bend onto it. |
| `playerBendDegrees` | `8` | Most a dash bends toward a player quarry, in degrees, and the widest aim that bends at all. |
| `refundsPerAirtimeByLevel` | `1, 2, 2` | Dashes that end in a hit and give their charge back per airtime at levels 1, 2 and 3. |
| `rampHoldMillisByLevel` | `6000, 9000, 12000` | Milliseconds your damage ramp on the quarry holds without a hit while you are near, at levels 1, 2 and 3. |
| `playerHoldShare` | `0.5` | Share of the ramp hold you get against a player quarry. |
| `followBlocks` | `24` | Distance in blocks within which the chase, the dash bend and the ramp hold work. |
| `dropBlocks` | `64` | Distance in blocks past which the mark is dropped. |
| `chaseDegrees` | `45` | Widest angle in degrees between your sprint and the quarry that counts as chasing it. |
| `chaseHoldMillis` | `400` | Milliseconds each follow step holds top speed. |
| `holdPulseMillis` | `400` | Milliseconds each follow step holds the damage ramp. |
| `homingTicks` | `10` | Ticks a bent dash keeps turning. |
| `turnRadiansPerTick` | `0.35` | Most a dash turns toward a creature quarry each tick, in radians. |
| `meleeReach` | `2.5` | Distance in blocks from a creature quarry at which the bend ends, within melee reach. |
| `refundWindowTicks` | `30` | Ticks after a dash in which a hit on the quarry gives the charge back. |

### Sliding Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sliding Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle.48ccc2317dd2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sliding Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle.43524fb4d239-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sliding Tackle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle-pack.6bc6e64ae91a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sliding Tackle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle-pack.44c037e1b2ae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sliding Tackle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle-plain.fc0635d0d84a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sliding Tackle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle-plain.d420a0c89ce7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

A slide into a creature pins it. A mob is rooted and takes Apex Predator stacks from you at once. A player is only slowed and takes one stack.

How to use: Slide into a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `30, 40, 50` | Ticks a mob is rooted at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Slowness amplifier that roots a mob; 6 is Slowness VII. |
| `stacksByLevel` | `2, 3, 4` | Apex Predator stacks a mob starts with at levels 1, 2 and 3, up to the ramp's cap. |
| `playerSlowTicks` | `20` | Ticks a player is slowed. |
| `playerSlowAmplifier` | `1` | Slowness amplifier on a player; 1 is Slowness II. |
| `playerStacks` | `1` | Apex Predator stacks a player starts with. |
| `sweepTicks` | `30` | Ticks of the slide that can pin. |
| `reach` | `1.4` | How close a creature must come to be pinned, in blocks. |

### Next Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Next Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry.2bc368017377-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Next Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry.2f88a0d6ad83-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Next Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry-pack.c4a5e702f26a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Next Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry-pack.a024a40155fe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Next Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry-plain.c154a142c245-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Next Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry-plain.9de44c66292b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each natural kill refills your air charges and your slide, puts your run at top speed for a few seconds and marks the nearest hostile creature within 16 blocks as your quarry.

How to use: Kill a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `topSpeedMillisByLevel` | `3000, 4000, 5000` | Milliseconds top speed is held after a kill at levels 1, 2 and 3. |
| `markRange` | `16` | Farthest hostile creature a kill marks as the next quarry, in blocks. |
| `cueTicks` | `16` | Ticks the horn cue stays on the hunter. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Agility leading Kinetics makes the **Kinetic Runner**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#agility)

[← Previous](/adapt/mutation-abilities/agility#hunter "Feral Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#nether "Infernal Runner")

### Sideways Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sideways Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash.7065605f6aa5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sideways Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash.14ffdbe2b077-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sideways Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash-pack.62bfb578f154-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sideways Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash-pack.d7ded46a5a2d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sideways Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash-plain.8501ef06570a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sideways Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash-plain.45b175083ae7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

An air dash that ends in a creature while you hold a mace lands as a mace smash from a set height. It throws the crowd around the target and cracks its armor.

How to use: Air dash into a creature with a mace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallBlocksByLevel` | `4, 6, 8` | Fall height the smash counts as, in blocks, at levels 1, 2 and 3. |
| `sweepTicks` | `10` | Ticks after the dash a creature can still be hit. |
| `reach` | `1.4` | How close a creature must come to count as hit, in blocks. |
| `throwRadius` | `3.5` | Radius around the target that the smash throws, in blocks. |
| `throwSpeed` | `0.8` | Horizontal speed the crowd is thrown at, in blocks per tick. |
| `throwLift` | `0.45` | Upward speed the crowd is thrown at, in blocks per tick. |
| `armorCracked` | `4` | Armor taken off the target for a while. |
| `crackTicks` | `100` | Ticks the target's armor stays cracked. |

### Hopscotch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hopscotch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch.c3956d0730b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hopscotch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch.c55f19d715ae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hopscotch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch-pack.82d82b398590-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hopscotch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch-pack.2644785349d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hopscotch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch-plain.9caca5e09eb8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hopscotch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch-plain.35446da777b4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Air dash into a mob and bounce off it like a wall: it is blasted back and you spring up with a dash refilled, ready for the next one.

How to use: Air dash into a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `4, 6, 8` | Damage the creature takes at levels 1, 2 and 3. |
| `knockBlocksByLevel` | `4, 6, 8` | Blocks the creature is thrown at levels 1, 2 and 3. |
| `bouncesByLevel` | `3, 4, 5` | Bounces one airtime allows at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Share of the damage another player takes. |
| `playerKnockBlocks` | `2` | Blocks another player is thrown. |
| `reboundBlocks` | `3` | Blocks you spring back from the creature. |
| `reboundLift` | `0.5` | Upward speed of your rebound, in blocks per tick. |
| `targetLift` | `0.3` | Upward speed given to the creature, in blocks per tick. |
| `speedPerBlock` | `0.12` | Horizontal speed per block of throw, in blocks per tick. |
| `sweepTicks` | `10` | Ticks after the dash a creature can still be hit. |
| `reach` | `1.4` | How close a creature must come to be bounced off, in blocks. |

### Homing Comet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homing Comet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet.f9806d8792fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Homing Comet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet.433d22739ef4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Homing Comet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet-pack.e24fa2833dca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Homing Comet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet-pack.fb360ec15727-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Homing Comet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet-plain.ebe6cc7a10a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Homing Comet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet-plain.524ac5c0ab5c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Comet](/adapt/upgrades/kinetics#comet-upgraded-kinetics-comet).

A Comet dive locks onto the nearest creature below and steers your fall onto it.

How to use: Sneak while falling with a mace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coneByLevel` | `3, 5, 7` | Blocks sideways the cone reaches per 10 blocks of drop at levels 1, 2 and 3. |
| `playerCone` | `2` | Blocks sideways the cone reaches around a player target, whatever the drop. |
| `maxSteerPerTick` | `0.25` | Most horizontal speed the steering adds each tick, in blocks per tick. |
| `playerWarnTicks` | `10` | Ticks before impact that a locked player is warned. |
| `dropUnit` | `10` | Blocks of drop the cone is measured per, the drop that gives the full cone width. |
| `searchDrop` | `40` | Deepest drop below you a creature is looked for, in blocks. |
| `minDrop` | `1` | Least drop below you for a creature to be locked, in blocks. |
| `settleBlocks` | `0.05` | Sideways distance under which the steering stops, in blocks. |

## Nether {#nether .pt-4 .pt-md-0}

Agility leading Nether makes the **Infernal Runner**. [Swap lead to Nether](/adapt/mutation-abilities/nether#agility)

[← Previous](/adapt/mutation-abilities/agility#kinetics "Kinetic Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#pickaxes "Deep Runner")

### Hellbounce

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellbounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce.d559d4f29ba4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellbounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce.530cb097ba32-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellbounce, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce-pack.a65377744021-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellbounce, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce-pack.36ce3fa40167-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellbounce, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce-plain.06b17b66fdb7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellbounce, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce-plain.4c41f66898b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Untouchable](/adapt/upgrades/agility#untouchable-upgraded-agility-untouchable).

Fireballs, wither skulls and burning arrows you sidestep fly back at their shooter, hotter, and set it burning. In the Nether you sidestep them even while walking. Bosses are sidestepped but never answered, and a player's shot comes back at its own damage only while you sprint.

How to use: Sidestep a fire shot with Untouchable.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageMultiplierByLevel` | `1.5, 2, 2.5` | Damage a returned shot deals to a mob, as a multiple of its own, at levels 1, 2 and 3. |
| `playerMultiplier` | `1` | Damage a returned shot deals to a player, as a multiple of its own. |
| `returnTicks` | `200` | Ticks a returned shot can still set its target burning. |
| `plainFlames` | `6` | Flame specks in the sidestep burst on plain clients. |

### Ember Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake.72f31c61d9b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake.aa4f7e5efd92-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ember Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake-pack.76f582f62920-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ember Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake-pack.db510e72685d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ember Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake-plain.1b05c1a36909-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ember Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake-plain.85ea37bc3dbd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Sprinting fast leaves a short burning wake that sets creatures stepping in it on fire. Each creature is caught once every 2 seconds, fire-immune creatures ignore it, and no fire blocks are placed.

How to use: Sprint at 60 percent or more of Slipstream's top speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifeTicksByLevel` | `40, 60, 80` | Ticks each stretch of the wake burns at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Fire damage a creature takes stepping into the wake at levels 1, 2 and 3. |
| `runShare` | `0.6` | Share of Slipstream's top speed you must be running at, from 0 to 1. |
| `maxPoints` | `40` | Most live points in one runner's wake. |
| `spacing` | `0.6` | Blocks between two points of the wake. |
| `touchRadius` | `0.8` | How close to a point a creature must stand to be caught, in blocks. |
| `touchHeight` | `1` | How far above or below a point a creature is still caught, in blocks. |
| `pulseTicks` | `5` | Ticks between checks of the wake. |
| `perTargetTicks` | `40` | Ticks before the same creature can be caught again. |
| `cueEvery` | `2` | Points laid between two drawn patches of the wake. |
| `plainFlames` | `2` | Flame specks per patch on plain clients. |

### Blast Off

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Off" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off.16e39db85b4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Off" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off.69738fec03b8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blast Off, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off-pack.2e5dc0cde211-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blast Off, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off-pack.c909bd8f38f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blast Off, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off-plain.a005182ddbde-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blast Off, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off-plain.9d0b4164e2b7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

A high jump from the ground blasts creatures around you away and sets them on fire as you rocket upward. No blocks break and your own blast does not hurt you.

How to use: Hold sneak on the ground and jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Blocks from the take-off the blast reaches at levels 1, 2 and 3. |
| `damageByLevel` | `4, 6, 8` | Damage each creature in the blast takes at levels 1, 2 and 3. |
| `heightScale` | `1.5` | How much higher the blasting jump goes, as a multiple of the high jump. |
| `knockback` | `1.1` | Sideways throw given to each creature, in blocks per tick. |
| `knockbackLift` | `0.45` | Upward throw given to each creature, in blocks per tick. |
| `plainRingFlames` | `12` | Flames in the take-off ring on plain clients. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Agility leading Pickaxes makes the **Deep Runner**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#agility)

[← Previous](/adapt/mutation-abilities/agility#nether "Infernal Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#ranged "Far-Sighted Runner")

### Bore Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bore Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/1-bore-dash.2618d1454ae8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bore Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/1-bore-dash-pack.4a540846b9b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bore Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/1-bore-dash-plain.879f86c5cdc3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

An air dash with a pickaxe in your main hand into stone, deepslate or ore bores a tunnel along the dash, 1x2, 2x2 or 3x3 and 4, 6 or 8 blocks long at levels 1, 2 and 3. Each block breaks as your pickaxe would break it, with Fortune, Silk Touch and smelting, and wears it by 1. Drops go to your inventory and what does not fit lands at the tunnel's end. Bored blocks pay no Pickaxe XP and roll no Eternal Pick repairs. Placed blocks stay standing, obsidian needs a diamond or netherite pickaxe, and once per airtime.

How to use: Air dash into rock with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `faceByLevel` | `1, 2, 3` | Tunnel width at levels 1, 2 and 3: 1 is 1x2, 2 is 2x2, 3 is 3x3. |
| `depthByLevel` | `4, 6, 8` | Tunnel length in blocks at levels 1, 2 and 3. |
| `maxHardness` | `4.5` | Hardest block a bore breaks; deepslate is 3, deepslate ores 4.5, obsidian needs diamond or netherite. |
| `reachBlocks` | `3` | How far ahead of the dasher rock must start for the dash to bore, in blocks. |
| `layersPerTick` | `2` | Tunnel layers broken each tick. |
| `durabilityPerBlock` | `1` | Pickaxe durability each bored block costs. |

### Ice Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ice Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe.70dd3fa282d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ice Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe.23b29ca23a66-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ice Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe-pack.b26dd40d41a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ice Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe-pack.c26a2ddb4a85-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ice Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe-plain.95f649841711-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ice Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe-plain.38d5054f6200-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Latched on a natural stone, deepslate or ore wall with a pickaxe in hand, the latch never slips and spends no air charge. Look up to climb, look down to slide, look level to hang. Placed blocks and claimed walls never hold you, and every 4 blocks wear the pickaxe by 1.

How to use: Hold sneak on a natural stone wall with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `climbSpeedByLevel` | `0.25, 0.3, 0.35` | Climb speed in blocks per tick at levels 1, 2 and 3. |
| `slideSpeed` | `0.25` | Slide speed in blocks per tick when looking down. |
| `lookBand` | `20` | Degrees of pitch around level inside which you hold still. |
| `blocksPerDurability` | `4` | Blocks climbed or slid for one point of pickaxe durability. |

### Tunnel Runner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunnel Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner.d65f8302c1cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tunnel Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner.e344408a2ee9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tunnel Runner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner-pack.be620aeb3803-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tunnel Runner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner-pack.3343b1c72849-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tunnel Runner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner-plain.db387dee8877-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tunnel Runner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner-plain.a9f07103e8e6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each natural block you break with a pickaxe holds Slipstream's run for 3 seconds as if you still sprinted, so stopping to mine no longer resets it. While held, your block break speed rises by 50, 75 or 100 percent of your current run bonus at levels 1, 2 and 3. Placed blocks, veins and Earthshaker's extra blocks do not refresh it.

How to use: Mine natural stone, deepslate or ore with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `breakShareByLevel` | `0.5, 0.75, 1` | Share of your run bonus added to block break speed at levels 1, 2 and 3. |
| `holdMillis` | `3000` | How long each natural block holds the run and the dig speed, in milliseconds. |

## Ranged {#ranged .pt-4 .pt-md-0}

Agility leading Ranged makes the **Far-Sighted Runner**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#agility)

[← Previous](/adapt/mutation-abilities/agility#pickaxes "Deep Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#rift "Rifted Runner")

### Hang Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hang Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot.ad708f733c65-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hang Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot.127c5ad87ac2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hang Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot-pack.bf65194edcc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hang Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot-pack.443a2fe4cead-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hang Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot-plain.4a73a5b2c394-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hang Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot-plain.1a05df8dfea5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drawing a bow or crossbow in midair holds you in place while you aim, and shots from the hang fly true with no spread. Latching a wall or wall jumping refills the hang. A hit, letting go or the hang running out drops you with no fall damage built up.

How to use: Draw a bow in midair.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hangMillisByLevel` | `1500, 2500, 3500` | Hang time per airtime at levels 1, 2 and 3, in milliseconds. |
| `maxFall` | `0.01` | Fastest fall while hanging, in blocks per tick. |
| `serverGravityShare` | `0` | Share of normal gravity on the server hang, for clients without the kernel. |
| `serverPushTicks` | `2` | Ticks between server velocity updates for clients without the kernel. |
| `drawGraceTicks` | `3` | Ticks after the draw starts before the server checks that the bow is still drawn. |
| `plainPuffTicks` | `6` | Ticks between feather puffs players without the Adapt client see while hanging. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

### Run and Gun

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run and Gun" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun.89eb7f283d8a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run and Gun" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun.0723ce39d5c7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Run and Gun, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun-pack.f341b7dddd3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Run and Gun, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun-pack.5ac0920b8876-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Run and Gun, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun-plain.dd6c95393f96-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Run and Gun, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun-plain.897e2b70fd41-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drawing a bow or crossbow while sprinting, or within half a second of sprinting, keeps most of your run speed and your sprint, and Slipstream's run keeps its pace through the draw. On servers older than 26.x without the Adapt client, only the run's pace is kept.

How to use: Draw a bow while sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.6, 0.8, 1` | Share of your run speed kept while drawing at levels 1, 2 and 3. |
| `sprintGraceMillis` | `500` | How long after a sprint ends a draw still counts as at a run, in milliseconds. |
| `drawHoldMillis` | `750` | How long each check of a draw at speed keeps Slipstream's ramp, in milliseconds. |
| `plainPuffTicks` | `10` | Ticks between the wind puffs players without the Adapt client see while drawing at speed. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

### Return Fire

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire.fa0ca98135c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Return Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire.2bd8912523f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Return Fire, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire-pack.6f594f51180f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Return Fire, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire-pack.0d6100646ab0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Return Fire, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire-plain.e581619aacf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Return Fire, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire-plain.8ad59b1009ca-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Untouchable](/adapt/upgrades/agility#untouchable-upgraded-agility-untouchable).

When you sidestep a shot, its shooter is outlined and your next shot locks onto it with no aim needed, hits harder and pierces one more creature. Player shooters are not outlined through walls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `4000, 6000, 8000` | How long the outline and the answer last after a dodge at levels 1, 2 and 3, in milliseconds. |
| `damageBonus` | `0.5` | Damage added to the answering shot, as a share of its own. |
| `extraPierce` | `1` | Extra creatures the answering arrow passes through. |
| `seekTicks` | `60` | Ticks a seeking arrow steers and keeps its tracer. |
| `turnPerTick` | `0.35` | How much of the turn toward the target an arrow makes each tick, from 0 to 1, when Trueflight does not steer it. |
| `minSpeed` | `1.5` | Least speed a seeking arrow keeps, in blocks per tick. |
| `plainTracerTicks` | `2` | Ticks between tracer puffs players without the Adapt client see. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"*"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

## Rift {#rift .pt-4 .pt-md-0}

Agility leading Rift makes the **Rifted Runner**. [Swap lead to Rift](/adapt/mutation-abilities/rift#agility)

[← Previous](/adapt/mutation-abilities/agility#ranged "Far-Sighted Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#seaborne "Tidal Runner")

### Phase Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash.393393b73338-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phase Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash.fa3948dc6e1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Phase Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash-pack.16bbac4efe7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Phase Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash-pack.9fa82b67b7f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Phase Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash-plain.b4caf73b1597-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Phase Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash-plain.b85ce21cd6ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when you air dash (left-click the air while airborne, for one Skyrunner mid-air charge) at a thin wall just ahead of you, you pass through it and come out on the far side, still moving at dash speed. It needs room to stand on the far side and works once per airtime.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thicknessByLevel` | `1, 2, 3` | Thickest wall a dash passes at levels 1, 2 and 3, in blocks. |
| `searchAhead` | `2` | How far ahead a wall may start and still be phased, in blocks. |

### Rift Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line.b9561586b3b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line.daca3ff64d5b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line-pack.6eb2de848d33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line-pack.9e6139c14de9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line-plain.edd99b1ac734-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line-plain.cf96c2d14a7f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Your Grappling Line becomes a rift. Hook a far point while sneaking and you blink there at once, keeping your momentum, with your Skyrunner charges refilled once per airtime and your next air dash within 2 seconds 50% farther. A small mob you hook is pulled to your feet; a larger one blinks you beside it. Costs 1 ender pearl.

How to use: Sneak and use the Grappling Line.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachBonusByLevel` | `32, 48, 64` | Hook reach added to the Grappling Line while sneaking at levels 1, 2 and 3, in blocks. |
| `dashBonus` | `0.5` | Extra air dash force for the dash that follows a blink, as a share. |
| `dashBonusMillis` | `2000` | How long the stronger air dash lasts after a blink, in milliseconds. |
| `maxPulledWidth` | `1` | Widest mob in blocks that is pulled to you instead of blinking you to it. |
| `maxPulledHeight` | `2.1` | Tallest mob in blocks that is pulled to you instead of blinking you to it. |
| `anchorRadius` | `0.6` | Blocks from the hook point within which a mob counts as the one hooked. |
| `meleeReach` | `1.6` | Blocks from a large mob you arrive at, beside it. |
| `standOff` | `0.7` | Blocks the arrival is drawn back from the hook point along the line of sight. |
| `standDrops` | `1, 0.5, 0, 1.5, -0.5` | Blocks below the drawn back point the feet are tried at, in order, to find room to stand. |

### Return Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift.b29b62506359-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Return Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift.88ee215421ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Return Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift-pack.cd5cf5e4155a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Return Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift-pack.ebfee5f8666f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Return Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift-plain.da4bde90860d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Return Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift-plain.07eec5f1de92-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Untouchable](/adapt/upgrades/agility#untouchable-upgraded-agility-untouchable).

A shot Untouchable makes miss while you sprint goes through a rift and comes out 1.5 blocks behind its shooter, flying at its back for more damage. Boss shots are never returned, and a player's shot comes back at normal damage within 24 blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageMultiplierByLevel` | `1.25, 1.5, 2` | Damage of a returned shot as a multiple of what it would have dealt, at levels 1, 2 and 3. |
| `maxShooterDistance` | `32` | Farthest a mob shooter can be from the sidestepped shot and still be hit, in blocks. |
| `playerMaxDistance` | `24` | Farthest a player shooter can be from the sidestepped shot and still be hit, in blocks. |
| `playerMultiplier` | `1` | Damage multiple of a shot returned to the player who fired it. |
| `behindBlocks` | `1.5` | Blocks behind the shooter the shot comes out. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Agility leading Seaborne makes the **Tidal Runner**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#agility)

[← Previous](/adapt/mutation-abilities/agility#rift "Rifted Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#stealth "Silent Runner")

### Water Runner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Water Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner.00fb7985ce2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Water Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner.ffac2e2bf88c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Water Runner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner-pack.6ae83d765ce0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Water Runner, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner-pack.c8dbc2709176-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Water Runner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner-plain.92faedc8a73a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Water Runner, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner-plain.0df02ad310c7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Sprint onto water fast enough and you keep running on its surface until you stop.

How to use: Sprint onto water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minProgress` | `0.4` | Share of Slipstream's top run speed needed to step onto the water. |
| `leadBlocks` | `3` | Most blocks ahead of the runner the surface is held, for fast runs and high ping. |
| `minLeadBlocks` | `2` | Fewest blocks ahead of the runner the surface is held. |
| `slideSkim` | `true` | Whether a Slipstream slide skims across the water as well. |
| `wetMillisByLevel` | `1500, 2500, 3500` | Milliseconds each second of running keeps you wet at levels 1, 2 and 3. |
| `breakDamage` | `4` | Damage from one hit that breaks the run and drops you in. |
| `footfallBlocks` | `1.2` | Blocks run between two splash footfalls. |

### Harpoon Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harpoon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap.8670bc38b2b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Harpoon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap.c76931f2f73f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Harpoon Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap-pack.6d42b08d9ff1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Harpoon Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap-pack.0969f05318f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Harpoon Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap-plain.3fed0fb9ab22-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Harpoon Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap-plain.3c52d86b0138-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Air Dash](/adapt/11-skill-agility#air-dash-agility-air-dash).

Air dash right after your trident hits to ride its line to the strike point and hit everything there again.

How to use: Throw a trident, then air dash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `30` | Ticks after the trident strikes in which an air dash rides its line. |
| `rangeByLevel` | `24, 32, 40` | Farthest strike point the leap reaches at levels 1, 2 and 3, in blocks. |
| `radiusByLevel` | `2, 2.5, 3` | Radius around the landing that takes the trident's damage again at levels 1, 2 and 3, in blocks. |
| `tridentDamage` | `8` | Damage of the landing when the throw's own damage was not seen, as a thrown trident deals. |
| `leapSpeed` | `1.6` | Speed of the leap along the line, in blocks per tick. |
| `arriveRadius` | `1` | Distance from the strike point that counts as arrived, in blocks. |
| `wallGap` | `0.6` | Gap kept before the first solid block on the line, in blocks. |
| `maxLeapTicks` | `40` | Ticks a leap may fly before an interrupted attempt ends without a hit. |

### Ink Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick.f85540d1a65f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick.8597107a44c7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ink Kick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick-pack.9a9bf21d1f4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ink Kick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick-pack.0eb97abe07a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ink Kick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick-plain.5ce40467a9b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ink Kick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick-plain.46e4d376a646-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Sliding or dashing while wet leaves an ink cloud that blinds creatures and stops their shots.

How to use: Slide or air dash while wet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius of the ink cloud at levels 1, 2 and 3, in blocks. |
| `cloudTicks` | `60` | Ticks the cloud hangs and blinds creatures inside it. |

## Stealth {#stealth .pt-4 .pt-md-0}

Agility leading Stealth makes the **Silent Runner**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#agility)

[← Previous](/adapt/mutation-abilities/agility#seaborne "Tidal Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#swords "Bladed Runner")

### Blur Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blur Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint.54651387e811-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blur Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint.404198847a0c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blur Sprint, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint-pack.2b0e6bdba3dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blur Sprint, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint-pack.b10ccd67c751-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blur Sprint, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint-plain.4d25cafb3c1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blur Sprint, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint-plain.15e6df20d252-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sprint with half the usual mob detection range. Umbral Form keeps you invisible while unseen. At top speed distant mobs lose sight of you, and dodging a shot can shake its shooter.

How to use: Start sprinting out of sight. Attacking or taking a hit breaks Umbral Form.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `watchByLevel` | `8, 12, 16` | Watcher radius for Umbral Form while running, in blocks. |
| `blurBlocksByLevel` | `20, 16, 12` | Distance past which mobs cannot start targeting you at top speed, at levels 1, 2 and 3, in blocks. |
| `searchTicks` | `60` | Ticks a shooter that lost you looks around for you. |

### Shadow Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash.642e7186c009-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash.2770b4000586-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash-pack.412cfe38b9ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shadow Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash-pack.60aa445cebe0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash-plain.6168d6b3cb5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shadow Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash-plain.dc15f3c948ac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Air dash behind a creature to blind it to you and empower one melee hit. A killing backstab resets the dash up to twice in ten seconds.

How to use: Aim at a creature as you dash. Dash away while invisible to shake pursuers instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 14, 16` | Maximum target range for a dash in blocks. |
| `backstabByLevel` | `0.5, 0.75, 1` | Fraction of extra melee damage from behind. |
| `flankMillisByLevel` | `10000, 8000, 6000` | Time between aimed dashes in milliseconds. |
| `behindBlocks` | `1.5` | Distance behind the target to land in blocks. |
| `unseenTicks` | `30` | Backstab window in ticks. |
| `chainResetsPer10s` | `2` | Maximum kill resets in any ten seconds. |
| `dashesByLevel` | `1, 2, 3` | Hidden dashes per stretch of invisibility at levels 1, 2 and 3. |
| `radiusByLevel` | `6, 8, 10` | Radius in which hunters lose you at levels 1, 2 and 3, in blocks. |

### Tuck and Vanish

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tuck and Vanish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish.0e087cf1bb62-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tuck and Vanish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish.decc16f16103-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tuck and Vanish, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish-pack.99ab3db8b369-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tuck and Vanish, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish-pack.03730347c68d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tuck and Vanish, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish-plain.951a8b985e0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tuck and Vanish, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish-plain.a05dbf359e45-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 16 s, 12 s, 8 s at levels 1, 2 and 3.

Slide to turn invisible and shake nearby pursuers. Roll out of a fall to leave a decoy in your place instead.

How to use: Sneak during a sprint with Slipstream or roll with Untouchable.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slideTicksByLevel` | `30, 40, 60` | Invisibility after a slide at each level, in ticks. |
| `slideRadius` | `12` | Radius of the slide in blocks. |
| `searchTicks` | `20` | How long nearby mobs cannot pick the player back up, in ticks. |
| `unseenTicksByLevel` | `20, 30, 40` | Ticks you stay unseen and the decoy stands, at levels 1, 2 and 3. |
| `hunterRadius` | `16` | Radius in which hunters are drawn to the decoy, in blocks. |

## Swords {#swords .pt-4 .pt-md-0}

Agility leading Swords makes the **Bladed Runner**. [Swap lead to Swords](/adapt/mutation-abilities/swords#agility)

[← Previous](/adapt/mutation-abilities/agility#stealth "Silent Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#taming "Wild Runner")

### Wall Spring Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Spring Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut.8d44575cf918-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Spring Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut.e0f6881d5e93-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wall Spring Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut-pack.4e15c4f5e446-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wall Spring Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut-pack.b65875ff6ab0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wall Spring Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut-plain.a4778ee52143-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wall Spring Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut-plain.c8ccfac688fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Agility moves build Tempest Flow and protect your stacks from incoming hits. At full flow every sword swing that lands sweeps nearby creatures.

How to use: Jump off a wall toward a creature to sweep with extra reach even before you fill the meter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `0.5, 1, 1.5` | Extra reach of the armed swing at levels 1, 2 and 3, in blocks. |
| `refillsByLevel` | `0, 1, 1` | Mid-air charges a cut gives back at levels 1, 2 and 3. |
| `windowTicks` | `20` | Ticks after the launch the swing stays armed. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of sword damage dealt to nearby creatures. |
| `radiusByLevel` | `2.5, 3, 3.5` | Radius of a sweeping cut in blocks. |
| `protectMillis` | `1000` | Time each move keeps a hit from breaking flow in milliseconds. |
| `victimCap` | `8` | Maximum additional creatures per cut. |
| `aimRange` | `8` | Farthest a creature can be for the launch to count as toward it, in blocks. |
| `aimCos` | `0.7` | Cosine of the widest angle between your look and the creature. |

### Low Slash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Low Slash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash.ec0acea86cbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Low Slash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash.1c431ae70c91-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Low Slash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash-pack.fd8cd879c6f4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Low Slash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash-pack.ddc82ea9f176-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Low Slash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash-plain.74e1b9acb9c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Low Slash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash-plain.75152d8baee2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Slide with a sword to slow nearby creatures. A midair cut strikes critically and holds you aloft. Each new creature you hit in the air can refund an air charge.

How to use: Jump into a swing. Against players you must give up sprint knockback to gain the critical hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `criticalFactor` | `1.5` | Damage multiplier on an airborne sword hit that was not already critical. |
| `hangsPerAirtime` | `3` | Midair pauses before landing. |
| `hangTicks` | `10` | Length of each pause in ticks. |
| `creaturesByLevel` | `1, 2, 3` | Creatures one slide cuts at levels 1, 2 and 3. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks a cut creature stays slowed at levels 1, 2 and 3. |
| `slowAmplifier` | `1` | Slowness amplifier of the cut, 0 for Slowness I. |
| `sweepTicks` | `30` | Ticks of the slide that cut. |
| `reach` | `1.5` | How close a creature must come to be cut, in blocks. |

### Springback Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Springback Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte.db4a6f267ca1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Springback Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte.691564579e06-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Springback Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte-pack.7043b88fca71-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Springback Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte-pack.03b3ac275248-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Springback Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte-plain.ffca1eb34a73-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Springback Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte-plain.3fab29b57b90-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

After a creature strikes you, spring back at it. Your first airborne sword hit adds damage and opens Riposte Window for that same cut.

How to use: Jump toward the attacker with Untouchable. The lunge protects Tempest Flow for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lungeSpeed` | `0.6` | Speed of the rising lunge toward the attacker, in blocks per tick. |
| `protectMillis` | `1000` | Flow protection after the jump, in milliseconds. |
| `lungeLift` | `0.42` | Least upward speed of the rising lunge, in blocks per tick. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of the riposte bonus dealt at levels 1, 2 and 3. |
| `riposteDamage` | `6` | Full riposte bonus damage. |
| `maxRange` | `8` | Farthest the attacker can be for the jump to count as toward it, in blocks. |
| `aimCos` | `0.5` | Cosine of the widest angle between the jump and the attacker. |

## Taming {#taming .pt-4 .pt-md-0}

Agility leading Taming makes the **Wild Runner**. [Swap lead to Taming](/adapt/mutation-abilities/taming#agility)

[← Previous](/adapt/mutation-abilities/agility#swords "Bladed Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#tragoul "Sanguine Runner")

### Saddle Drop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Saddle Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop.4e9a050d6b26-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Saddle Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop.6af5a660c52d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Saddle Drop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop-pack.ee345a70c517-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Saddle Drop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop-pack.8a9bcf6bf48d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Saddle Drop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop-plain.e02a7a7a0527-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Saddle Drop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop-plain.3536b8bb117f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Land on a saddled mount to ride away with Speed. Dash on your own tamed mount using a separate set of charges. Untouchable also cushions your mount’s falls up to your roll limit.

How to use: Swap hands while riding to dash forward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 1, 1` | Speed amplifier given to the mount at levels 1, 2 and 3, 0 for Speed I. |
| `speedTicksByLevel` | `60, 80, 100` | Ticks of Speed given to the mount at levels 1, 2 and 3. |
| `minFallBlocks` | `2` | Least fall, in blocks, that drops you into the saddle. |
| `catchBlocks` | `1.5` | Highest above the mount's back you can be and still be caught, in blocks. |
| `reachBlocks` | `1.5` | Farthest a sprint jump reaches to a mount ahead, in blocks. |
| `minRunSpeed` | `0.15` | Least horizontal speed, in blocks per tick, that counts as a sprint jump. |
| `facingDot` | `0.5` | How squarely the run must point at the mount, from 0 for anywhere ahead to 1 for straight at it. |
| `dashCharges` | `2, 3, 3` | Mounted charges at each level. |
| `refillTicks` | `80` | Ticks to refill one mounted charge. |
| `dashSpeed` | `1.1, 1.3, 1.5` | Mounted dash speed in blocks per tick at each level. |
| `dashLift` | `0.32` | Small vertical lift on a mounted dash. |

### Running Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack.c090206df5d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack.fe7ae8628bbd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack-pack.f4a3106add8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack-pack.480b70fee90d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack-plain.88822acfb154-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack-plain.54100ab3eabd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Slipstream lets pets keep pace. If a mob hits you while you sprint, slide or jump, nearby combat pets rush it. Each pet’s first bite hits harder and knocks the attacker back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 0, 1` | Speed amplifier given to pets at levels 1, 2 and 3, 0 for Speed I. |
| `startShareByLevel` | `0.7, 0.5, 0.3` | Share of Slipstream's top run speed reached before pets keep pace, at levels 1, 2 and 3. |
| `radius` | `16` | Radius in which pets keep pace, in blocks. |
| `paceTicks` | `20` | Ticks between pace refreshes. |
| `bonusByLevel` | `0.5, 0.75, 1` | Bonus to each pet's first bite at each level. |
| `retortRadius` | `14, 18, 22` | Distance to call pets without Alpha at each level. |
| `retortTicks` | `120, 100, 80` | Ticks between pack counters at each level. |

### Leap Frog

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leap Frog" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog.2131b20e8b12-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leap Frog" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog.b67813664672-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Leap Frog, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog-pack.c75717b885ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Leap Frog, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog-pack.5733e90690d9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Leap Frog, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog-plain.337c2e2a1b8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Leap Frog, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog-plain.b77c7f72ddfa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Use Skyrunner to leap on your mount. On foot, air dash toward a mob to send nearby combat pets leaping after it. Each pet’s first bite deals double damage.

How to use: Jump while riding or aim an air dash at a mob within 24 blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `1, 2, 3` | Blocks added to the mount's leap at levels 1, 2 and 3. |
| `baseBlocks` | `1.5` | Height of the leap before the level's extra blocks, in blocks. |
| `commandRange` | `24` | Maximum distance to the creature in your sights. |
| `packRadius` | `12, 16, 20` | Distance to call combat pets at each level. |
| `biteBonus` | `1` | Extra damage share on the first bite. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Agility leading TragOul makes the **Sanguine Runner**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#agility)

[← Previous](/adapt/mutation-abilities/agility#taming "Wild Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#unarmed "Iron-Fisted Runner")

### Bloodline Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bloodline Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash.0d7adb54201d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bloodline Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash.70ac35c221d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bloodline Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash-pack.2946931f4ee1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bloodline Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash-pack.33a3a67cc6df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bloodline Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash-plain.abf7b164cf02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bloodline Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash-plain.b8195686e058-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you air dash (left-click the air while airborne, for one Skyrunner mid-air charge), each mob your path crosses loses some health and you heal by as much. Draining enough mobs in one dash gives the charge back, once every few seconds. Players and your pets are never drained.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `3, 4.5, 6` | Health drained from each creature at levels 1, 2 and 3. |
| `creaturesByLevel` | `3, 4, 5` | Creatures one dash drains at levels 1, 2 and 3. |
| `refillAfterByLevel` | `3, 3, 3` | Creatures drained in one dash that give the charge back at levels 1, 2 and 3. |
| `refillTicksByLevel` | `80, 80, 80` | Least ticks between two refills at levels 1, 2 and 3. |
| `sweepTicks` | `10` | Ticks after the dash it still drains creatures. |
| `reach` | `1.4` | How close a creature must come to be drained, in blocks. |
| `threadTicks` | `12` | Ticks a blood thread from a drained creature stays drawn. |

### Hamstring Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hamstring Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide.81f6e4250bf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hamstring Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide.e0095882f161-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hamstring Slide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide-pack.4c7f627efc8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hamstring Slide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide-pack.5ca7ea7ba7d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hamstring Slide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide-plain.8d9b78ec943e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hamstring Slide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide-plain.9ab15c6cc8ae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Slide through a group to weaken and slow it. A recovery jump bleeds the creature that just struck you, returning part of the hit over three seconds.

How to use: Jump after taking a hit with Untouchable or slide with Slipstream.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.35, 0.5` | Share of the incoming hit to reclaim on a recovery jump. |
| `recoveryTicks` | `100` | Ticks after a hit in which the recovery jump can reclaim health. |
| `pulses` | `12` | Damage pulses over which the health returns. |
| `spacingTicks` | `5` | Ticks between bleed pulses. |
| `leash` | `16` | Maximum distance to the attacker in blocks. |
| `curseTicksByLevel` | `40, 60, 80` | Ticks the curse lasts at levels 1, 2 and 3. |
| `mobsByLevel` | `2, 3, 4` | Mobs one slide curses at levels 1, 2 and 3. |
| `sweepTicks` | `30` | Ticks of the slide that curse. |
| `reach` | `1.5` | How close a mob must come to be cursed, in blocks. |

### Bone Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll.7600dc2c77fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll.546fa0194e28-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Roll, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll-pack.43f12d58e152-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bone Roll, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll-pack.b912b5e3bf57-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Roll, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll-plain.1f555d38c84e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bone Roll, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll-plain.215a524b6213-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Buy an extra air charge with health when Skyrunner runs out. A bone in your inventory also softens falls too long for a normal roll.

How to use: Swap hands in midair with no charges left. The payment leaves at least two hearts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorbedByLevel` | `0.25, 0.35, 0.5` | Share of the fall a bone takes off at levels 1, 2 and 3. |
| `healthCostByLevel` | `2, 1.5, 1` | Health points paid for a fresh midair charge. |
| `extrasByLevel` | `2, 3, 4` | Extra charges per airtime. |
| `floor` | `4` | Health points left after spending blood. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Agility leading Unarmed makes the **Iron-Fisted Runner**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#agility)

[← Previous](/adapt/mutation-abilities/agility#tragoul "Sanguine Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#agility "Fleet Mason")

### Flying Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flying Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick.926b2ab2f9c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flying Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick.84217c6c3a48-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flying Kick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick-pack.32088a2a1b9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flying Kick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick-pack.d9b557393c91-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flying Kick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick-plain.74d81b9e5cd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flying Kick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick-plain.3129a40d0b90-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Punch right after a slide, air dash or wall jump to launch your target. Speed adds up to 15 damage. Slam them into a wall for another hit.

How to use: Strike barehanded while moving.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `12, 16, 20` | Ticks after the launch a punch still counts at levels 1, 2 and 3. |
| `knockbackCapByLevel` | `1.5, 2, 2.5` | Most the knockback grows with speed at levels 1, 2 and 3, as a multiple. |
| `damagePerSpeed` | `6, 8, 10` | Punch damage per block per tick at each level. |
| `damageCap` | `15` | Maximum bonus damage from motion. |
| `wallDamage` | `4` | Extra damage on a wall impact. |
| `impactTicks` | `20` | Ticks to watch for a wall impact. |
| `knockback` | `0.6` | Knockback before speed scales it, in blocks per tick. |
| `knockLift` | `0.35` | Upward knockback, in blocks per tick. |

### Wall Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick.57863becebb8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick.994f424591d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wall Kick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick-pack.6d263e48911f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wall Kick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick-pack.1babf50abd56-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wall Kick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick-plain.3083910b3e8e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wall Kick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick-plain.8f3ec0f6ca5d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Punch a mob while latched to kick away and slow it. Carry a Seismic Throw grab through an air move to slam the creature on landing and send a stronger shockwave through the pack.

How to use: Keep holding the grab until you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchShareByLevel` | `0.6, 0.8, 1` | Launch as a share of a wall jump at levels 1, 2 and 3. |
| `launchVelocity` | `0.9` | Upward speed of a full launch, in blocks per tick. |
| `awaySpeed` | `0.6` | Speed away from the mob of a full launch, in blocks per tick. |
| `slowTicks` | `40` | Ticks the kicked mob stays slowed. |
| `slowAmplifier` | `1` | Slowness amplifier on the kicked mob, 0 for Slowness I. |
| `damagePerBlock` | `2, 2.5, 3` | Slam damage per block fallen at each level. |
| `minimumDrop` | `4` | Minimum blocks of drop counted on a slam. |
| `damageCap` | `24` | Most damage dealt to a grabbed creature. |
| `waveScale` | `1.2, 1.35, 1.5` | Seismic Throw wave scale at each level. |
| `carryTicks` | `100` | Ticks to wait for the landing. |

### Light Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Light Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/3-light-plating.8caf22622bbc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Light Plating, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/3-light-plating-pack.da198a74798e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Light Plating, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/3-light-plating-plain.af8e58586937-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Titan Fists](/adapt/upgrades/unarmed#titan-fists-upgraded-unarmed-titan-fists).

While Armor-Up is active, Titan Fists ignores 40%, 70% or 100% of your worn armor penalty when you punch.

How to use: Sprint in armor and punch with both hands empty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoredByLevel` | `0.4, 0.7, 1` | Share of your worn armor Glass Cannon ignores while plated at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Agility's Fuel takes your momentum and 2 points of hunger (you stop). The settings are in `adaptations/adapt/agility/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `minStride` | `0.03` | Shortest horizontal step in one movement, in blocks, that counts as moving. |
| `momentumWindowMillis` | `300` | How long after the last step the momentum can still be spent, in milliseconds. |
| `hunger` | `2` | Hunger points taken per use. |

## See also

[← Unarmed](/adapt/mutation-abilities/unarmed) · [All mutations](/adapt/mutation-abilities) · [Architect →](/adapt/mutation-abilities/architect)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Agility upgrades](/adapt/upgrades/agility). Skill: [Agility](/adapt/11-skill-agility).
