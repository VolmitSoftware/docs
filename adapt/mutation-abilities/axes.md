---
title: "Mutation Abilities - Axes"
description: "The abilities of every mutation Axes leads"
published: true
date: 2026-12-23T15:26:21.395Z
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

**Headlong**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headlong" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong.5ea4f0652764-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Headlong" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-headlong.cb0ac2e3e1e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Momentum Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash.4f70191796d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash.c27f1af2ba10-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. Landing out of a sprint or a long fall makes it hit harder and throws everything it hits forward along your run.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.4, 0.6` | Most extra smash damage at full momentum, at levels 1, 2 and 3. |
| `throwBlocksByLevel` | `4, 6, 8` | Blocks launched mobs are thrown forward at full momentum, at levels 1, 2 and 3. |
| `fullSpeed` | `0.28` | Sprinting speed in blocks per tick that counts as full momentum. |
| `fullFall` | `6` | Blocks fallen that count as full momentum, as from a Super Jump. |
| `velocityPerBlock` | `0.12` | Launch speed per block of throw, in blocks per tick. |
| `lift` | `0.35` | Upward speed given to thrown mobs. |

### Hatchet Tether

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hatchet Tether" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether.fa721628253e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hatchet Tether" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether.c91f48ee3402-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a block within range, you are pulled to that spot and the axe drops into your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `10, 14, 18` | Farthest pull in blocks at levels 1, 2 and 3. |
| `speedPerBlock` | `0.16` | Pull speed per block of distance, in blocks per tick. |
| `maxSpeed` | `2.4` | Fastest pull, in blocks per tick. |
| `lift` | `0.3` | Upward speed added to the pull. |

### Chase Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chase Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-chase-down.02d03543dcf4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Passive: when your axe hits a target that already carries several shred stacks from Sundering Cleave, you gain Speed and start sprinting for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksNeeded` | `3` | Sunder stacks the target must already carry. |
| `holdMillisByLevel` | `3000, 4000, 5000` | How long the top speed holds at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifier` | `1` | Speed effect amplifier that stands for Wind Up's top stage; 1 is Speed II. |

## Architect {#architect .pt-4 .pt-md-0}

Axes leading Architect makes the **Stonewrought Reaver**. [Swap lead to Architect](/adapt/mutation-abilities/architect#axes)

[← Previous](/adapt/mutation-abilities/axes#agility "Fleet Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#blocking "Shielded Reaver")

**Thrown Wall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall.649f46a5c175-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thrown Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-thrown-wall.20a0ece95de6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Throwline**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Throwline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline.995684e9e2f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Throwline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-throwline.6626ba7b8c2d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Transplant**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Transplant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant.3281e0a80ac5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Transplant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-transplant.22c5da2cb280-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Timber Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/1-timber-frame.e66c75292067-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: the logs a Timberfall felling drops (sneak and break a log with an axe) come out stripped, up to a cap per tree. From level 2 you can choose to get them as planks instead, four planks for each log.

| Key | Default | What it does |
|---|---|---|
| `logsAtFirstLevel` | `32` | Logs shaped per felled tree at level 1. |
| `logsAtTopLevel` | `160` | Logs shaped per felled tree at the top level. |
| `planksLevel` | `2` | Level from which the felled-logs choice can cut planks. |
| `fellWindowTicks` | `4` | Ticks after the first log during which the tree's drops are shaped. |
| `cooldownMillis` | `0` | Cooldown after a tree is shaped, in milliseconds. |

### Wrecking Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wrecking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-wrecking-throw.de969be8c6d1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a block you placed in the last few minutes, that block and up to a few matching blocks you placed touching it break and go back into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `2, 4, 6` | Matching placements broken past the one hit, at levels 1, 2 and 3. |

### Felled Bridge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felled Bridge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-felled-bridge.3a7f174096c6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you fell a tree with Timberfall (sneak and break a log with an axe) at the edge of a drop or water, its logs are laid as a straight bridge across the gap, away from you. Each bridge block uses one felled log from your inventory, and Wrecking Throw can take the bridge back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `6, 9, 12` | Longest bridge in blocks at levels 1, 2 and 3. |
| `delayTicks` | `3` | Ticks after the fell before the bridge is laid, once the logs are in. |

## Blocking {#blocking .pt-4 .pt-md-0}

Axes leading Blocking makes the **Shielded Reaver**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#axes)

[← Previous](/adapt/mutation-abilities/axes#architect "Stonewrought Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#brewing "Distilled Reaver")

**Bulwark Rush**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush.73b68da55faa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bulwark-rush.5e3bede612cf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Splinter Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splinter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard.0989b58eb906-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splinter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-splinter-guard.e9ea9320ba91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Axe and Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe and Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board.fbac6da781a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Axe and Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board.ce27ab4ef5ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hit with an axe while a shield is in your off hand to add guard stacks, up to a cap, which fade a while after the last one. Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash: it damages and knocks back everything around you and spends every stack for extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `3, 4, 5` | Most Counter Guard stacks at levels 1, 2 and 3. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Damage each spent stack adds to every launched creature at levels 1, 2 and 3. |

### Bark Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bark-board.a06c4366c6f2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you carry Bark Hide stacks, hits you block with a shield cost the shield no durability. Every few blocked hits use up one bark stack instead, and that stack mends the shield a little.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `3, 2, 1` | Blocked hits per Bark Hide stack spent at levels 1, 2 and 3. |
| `mendByLevel` | `2, 3, 4` | Durability each spent stack mends at levels 1, 2 and 3. |

### Board Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Board Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/3-board-catch.0230e63349b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a target close to you, it flies back to you. Raise your shield as it arrives to catch it for a guard stack, which Axe and Board's smash spends. A catch also cuts the cooldown before your next throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `4, 6, 8` | Farthest a hit may be for the axe to bounce back, in blocks, at levels 1, 2 and 3. |
| `cooldownCutByLevel` | `0.25, 0.35, 0.5` | Share of the axe's throw cooldown a catch removes at levels 1, 2 and 3. |
| `returnSpeed` | `1` | Return speed of the bouncing axe in blocks per tick. |
| `guardCap` | `5` | Most Counter Guard stacks catches can build. |

## Brewing {#brewing .pt-4 .pt-md-0}

Axes leading Brewing makes the **Distilled Reaver**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#axes)

[← Previous](/adapt/mutation-abilities/axes#blocking "Shielded Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#chronos "Timeless Reaver")

**Steeped Edge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge.e4fcff80a38b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-steeped-edge.f739823631c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Drawn Venom**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drawn Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom.02c3d5d2cb5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drawn Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-drawn-venom.c9a9b72d56bf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Flask Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flask Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-flask-axe.d013535324db-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a splash or lingering potion in your off hand and left-click the air with an axe to throw it with Worldsplitter. The axe takes one potion along and breaks it where it hits. Extra effects added to a potion, such as those of mixed brews, last only part of their time at lower levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationShareByLevel` | `0.5, 0.75, 1` | Share of the potion's added effect time it keeps at levels 1, 2 and 3. |
| `extraCooldownMillisByLevel` | `2000, 1000, 0` | Throw cooldown added by carrying a potion at levels 1, 2 and 3, in milliseconds. |
| `maxTracked` | `256` | Most potion throws remembered at once. |

### Sap Bottling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sap Bottling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-sap-bottling.a4086c7593f1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Break logs with an axe while holding an empty glass bottle in your off hand. Every few logs, one bottle fills with sap and becomes a Bottled Absorption potion, which gives Absorption when you drink it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsPerBottleByLevel` | `16, 12, 8` | Logs per filled bottle at levels 1, 2 and 3. |
| `absorptionTicks` | `1200` | Ticks of Absorption the sap potion gives, as Bottled Absorption does. |

### Sundered Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sundered Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew.2ab1329ef937-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sundered Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew.43c3abda0ff7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your axe hits on a target carrying shred stacks from Sundering Cleave cut the remaining time of its beneficial potion effects. From level 2, a hit on a target at the shred cap also removes its longest beneficial effect.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerStackByLevel` | `0.1, 0.15, 0.2` | Share of each good effect's remaining time a hit takes at levels 1, 2 and 3. |
| `clearLevel` | `2` | Level from which a hit at full Sunder stacks clears the longest good effect. |

## Chronos {#chronos .pt-4 .pt-md-0}

Axes leading Chronos makes the **Timeless Reaver**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#axes)

[← Previous](/adapt/mutation-abilities/axes#brewing "Distilled Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#crafting "Forged Reaver")

### Hanging Moment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hanging Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment.a88127c61311-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hanging Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment.966a3f059407-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 14 s, 12 s, 10 s at levels 1, 2 and 3.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. Everything it hits then freezes in midair near the top of its flight for a moment, so you can strike it again before it falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hangMillisByLevel` | `1000, 1500, 2000` | How long launched creatures hang at levels 1, 2 and 3, in milliseconds. |
| `apexTicks` | `6` | Ticks after the smash the creatures reach the top of the arc. |

### Slowing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slowing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet.ac5bc375e885-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slowing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet.a83fb7ada9d7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each time an axe you throw with Worldsplitter (left-click the air with an axe) hits a mob or player, it adds a few slow stacks, each one level of Slowness, which fade a few seconds after the last hit. At enough stacks the target is rooted (stopped in place) for a moment and the stacks reset.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Stacks one throw lands at levels 1, 2 and 3. |
| `rootStacks` | `4` | Stacks that root the target in place. |
| `stackMillis` | `4000` | Milliseconds stacks last after the last throw. |
| `rootMillis` | `2000` | How long a root holds, in milliseconds. |
| `rootAmplifier` | `6` | Slowness amplifier of a root. |
| `maxTracked` | `256` | Most slowed creatures remembered at once. |

### Growth Rings

<div class="adapt-demo">
<video aria-label="First-person demonstration of Growth Rings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings.89f4d9ced932-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Growth Rings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings.40836ee8c7b3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s.

Passive: when a hit breaks your last Bark Hide stack, part of the damage left after the absorption is delayed and dealt to you a little at a time over the next few seconds instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferByLevel` | `0.3, 0.4, 0.5` | Share of the rest of the hit deferred at levels 1, 2 and 3. |
| `paybackPulses` | `6` | Pulses the deferred damage is paid back over. |

## Crafting {#crafting .pt-4 .pt-md-0}

Axes leading Crafting makes the **Forged Reaver**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#axes)

[← Previous](/adapt/mutation-abilities/axes#chronos "Timeless Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#discovery "Wayfaring Reaver")

**Honed Bit**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honed Bit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit.474a74d1c9f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Honed Bit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-honed-bit.3aea2ad577a7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spare Hatchets**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Hatchets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets.03f2869f71e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Hatchets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-spare-hatchets.7e55abf4304b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Salvage Sunder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder.54fd638dda6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Salvage Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder.dde19dc245d6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: once Sundering Cleave's shred stacks (armor-lowering stacks your axe hits add) reach their cap on an armored mob, each further axe hit may knock a piece of armor off it. The piece breaks into its crafting materials on the ground, or drops whole. Players never lose armor this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.55` | Chance a hit at the Sunder cap knocks a piece off, at levels 1, 2 and 3. |

### Mill Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mill Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-mill-cut.5089da51f5a1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: every log a Timberfall swing fells (sneak and break a log with an axe to fell the whole tree) comes to your inventory as planks of its wood instead. Some logs also add a few sticks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `planksPerLog` | `4` | Planks each log becomes. |
| `logsPerSticksByLevel` | `6, 5, 4` | One log in this many adds sticks, at levels 1, 2 and 3. |
| `sticksPerRoll` | `2` | Sticks a lucky log adds. |

### Tinkered Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tinkered Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-tinkered-edge.c53f4c341414-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Combine two axes of the same kind into one, the vanilla repair craft, and the new axe is marked. Once a target has as many shred stacks as Sundering Cleave allows, hits with a marked axe add a few extra stacks that lower its armor further and fade a few seconds after your last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraStacksByLevel` | `1, 2, 3` | Extra Sunder stacks a marked axe can add past the cap at levels 1, 2 and 3. |
| `durationTicks` | `120` | Ticks the extra stacks last after the last hit that added one. |

## Discovery {#discovery .pt-4 .pt-md-0}

Axes leading Discovery makes the **Wayfaring Reaver**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#axes)

[← Previous](/adapt/mutation-abilities/axes#crafting "Forged Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#enchanting "Runic Reaver")

**Hackles**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hackles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles.a1c07f481d3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hackles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-hackles.d724f0e40870-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Long Look**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Look" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look.7846d65c17c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Look" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-long-look.c4d080cddff2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Weak Grain**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Grain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain.087173a7ab9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Weak Grain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-weak-grain.583a89727145-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Clearing Sight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clearing Sight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-clearing-sight.2fb939595461-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Passive: when you fell a tree with Timberfall (sneak and break a log with an axe), up to a few chests and spawners near the stump glow for you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Blocks around the stump searched at levels 1, 2 and 3. |
| `glowMillisByLevel` | `5000, 8000, 10000` | How long the glow lasts at levels 1, 2 and 3, in milliseconds. |
| `maxHighlights` | `8` | Most blocks lit per fell, at most Keen Eye's own limit. |

### Scout's Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout's Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-scouts-hatchet.a028f1fa2eb0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a mob or player within range, your action bar tracks it for a few seconds: its health, its armor, and how far away it is and in which direction.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `readoutMillisByLevel` | `6000, 10000, 15000` | How long the readout stays at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest a hit counts at levels 1, 2 and 3, in blocks. |
| `refreshTicks` | `10` | Ticks between readout refreshes. |

### Forest Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forest Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-forest-armor.c0400735977f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: logs and leaves around you give you bonus armor, more the thicker the trees, up to a cap. The bonus updates every couple of seconds while you move.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxArmorByLevel` | `2, 4, 6` | Most armor from nearby trees at levels 1, 2 and 3. |
| `armorPerBlock` | `0.25` | Armor each sampled log or leaf block adds. |
| `reach` | `4` | Blocks around you sampled in each direction. |
| `intervalMillis` | `2000` | Milliseconds between samples for one player. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Axes leading Enchanting makes the **Runic Reaver**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#axes)

[← Previous](/adapt/mutation-abilities/axes#discovery "Wayfaring Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#excavation "Earthen Reaver")

**Spellbark**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spellbark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark.040214a342bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spellbark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-spellbark.4e0d833a1a63-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Arcane Edge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arcane Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge.fdfad46c8785-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arcane Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-arcane-edge.9c20c2c14cbb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Inscribed Ground**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inscribed Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground.12cffef8a5f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Inscribed Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-inscribed-ground.c8b801d9ffac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Borrowed Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-borrowed-edge.2a38642b7065-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Hold an enchanted book in your off hand and left-click the air with an axe to throw it with Worldsplitter. The throw carries up to a few of the book's weapon enchantments (Sharpness, Smite, Bane of Arthropods, Fire Aspect, Knockback, Looting) to what it hits. The book is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Weapon enchantments a throw carries at levels 1, 2 and 3. |
| `maxTracked` | `512` | Most throws and struck mobs remembered at once. |

### Unwritten Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unwritten Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-unwritten-armor.2728123a7d91-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your axe hits ignore one level of Protection on the target's armor for each shred stack Sundering Cleave has put on it (armor-lowering stacks from axe hits), up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxIgnoredByLevel` | `1, 2, 3` | Most Protection levels ignored at levels 1, 2 and 3. |
| `protectionCap` | `20` | Protection levels that count at most, as vanilla caps the reduction. |

### Linked Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Linked Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-linked-throw.50d0238718e7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a Worldsplitter throw (left-click the air with an axe) would break an axe you linked with Soulforged (sneak and right-click an anvil holding it), the axe survives with one durability left. It comes back to your hand after a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnMillisByLevel` | `4000, 3000, 2000` | How long before the saved axe comes back at levels 1, 2 and 3, in milliseconds. |

## Excavation {#excavation .pt-4 .pt-md-0}

Axes leading Excavation makes the **Earthen Reaver**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#axes)

[← Previous](/adapt/mutation-abilities/axes#enchanting "Runic Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#golemancy "Clockwork Reaver")

**Sapper's Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sapper&#x27;s Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw.7a5eec6607be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sapper&#x27;s Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-sappers-throw.6ce9121046c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Uproot**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Uproot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot.097cd3e6fef5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Uproot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-uproot.5256150845a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Riven Earth**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riven Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth.a067a9c0d39b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riven Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-riven-earth.bff741cdb9ff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Stump Puller

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stump Puller" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-stump-puller.7e541bb00284-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you fell a tree with Timberfall (sneak and break a log with an axe), the soft ground under the stump is dug up into your inventory, a block or more deep. Each time, you also have a chance at one of Gravekeeper's treasures, such as flint, a pottery sherd or an emerald.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Blocks of soil lifted under the stump at levels 1, 2 and 3. |
| `treasureShareByLevel` | `0.5, 0.75, 1` | Share of Treasure Hunter's chance each felled tree rolls with, at levels 1, 2 and 3. |
| `treasureChance` | `0.1` | Treasure chance used when Treasure Hunter is not registered. |

### Rooting Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooting Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-rooting-smash.4abb79d761f0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. On soft ground such as dirt, sand or mud, everything it hits is driven down and rooted (stopped in place) for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stuckMillisByLevel` | `1000, 1500, 2000` | How long struck creatures stay stuck at levels 1, 2 and 3, in milliseconds. |
| `airTicks` | `10` | Ticks added to the hold to cover the time aloft. |
| `slowAmplifier` | `6` | Slowness amplifier that holds creatures in place. |
| `sink` | `0.6` | Downward speed that drives struck creatures into the ground. |

### Spade Haft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spade Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-spade-haft.1f1a45096c2a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your axe digs dirt, grass, podzol, mycelium and mud at a share of the speed of a shovel of the same material, and what it digs goes straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shovelSpeedByLevel` | `0.5, 0.75, 1` | Share of the matching shovel's speed at levels 1, 2 and 3. |
| `hasteTicks` | `20` | Ticks the Haste lasts after each dig starts. |
| `maxHaste` | `50` | Highest Haste amplifier the speed may reach. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Axes leading Golemancy makes the **Clockwork Reaver**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#axes)

[← Previous](/adapt/mutation-abilities/axes#excavation "Earthen Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#herbalism "Verdant Reaver")

**Carpenter's Mend**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carpenter&#x27;s Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend.05ee86bcc2b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Carpenter&#x27;s Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-carpenters-mend.0a11906b0704-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Ironbark Bond**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ironbark Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond.1d582e0bf877-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ironbark Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-ironbark-bond.f7c71b3c43aa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Iron Echo Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Echo Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam.605e180cf1eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Echo Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam.e848f520aa54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. Up to a few of your golems nearby slam the ground with you, hitting what stands around each of them for a share of your smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems that slam with you at levels 1, 2 and 3. |
| `rangeByLevel` | `6, 9, 12` | Blocks around you golems join from at levels 1, 2 and 3. |
| `shareByLevel` | `0.25, 0.35, 0.5` | Share of your smash damage each golem's slam deals at levels 1, 2 and 3. |
| `golemRadius` | `3` | Radius of each golem's slam, in blocks. |

### Overflow Cart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overflow Cart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-overflow-cart.9fdb74c2fcd1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when logs or leaves you break with an axe drop more than your inventory can hold, the extra items land at your nearest Gatherer golem (a golem with a Gatherer core) instead of at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | Blocks around you the Gatherer golem is found in at levels 1, 2 and 3. |

### Bark Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-bark-plating.4a896724248f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each log you break with an axe gives your nearest golem some absorption, up to a cap. It wears off as the golem takes hits, or a while after your last log.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLogByLevel` | `2, 3, 4` | Absorption added to the golem per log at levels 1, 2 and 3. |
| `capByLevel` | `8, 12, 16` | Most absorption a golem holds at levels 1, 2 and 3. |
| `golemRange` | `16` | Blocks around you the golem is found in. |
| `holdTicks` | `1200` | Ticks the plating's ceiling lasts after the last log. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Axes leading Herbalism makes the **Verdant Reaver**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#axes)

[← Previous](/adapt/mutation-abilities/axes#golemancy "Clockwork Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#hunter "Feral Reaver")

**Green Sap**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Green Sap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap.c1c7438155fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Green Sap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-green-sap.ecb71516e10a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Briar Haft**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Briar Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft.b9bc54ac50f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Briar Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-briar-haft.4c061d6d742b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Forest Keeper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forest Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper.2d12521662de-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Forest Keeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/1-forest-keeper.bbadd34f4a46-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you fell a tree with Timberfall (sneak and break a log with an axe), a sapling of its wood from your inventory is planted where the trunk stood. Up to a few young saplings nearby also grow one stage, a step closer to becoming trees.

| Key | Default | What it does |
|---|---|---|
| `saplingsAtFirstLevel` | `4` | Saplings grown one stage per felled tree at level 1. |
| `saplingsAtTopLevel` | `24` | Saplings grown one stage per felled tree at the top level. |
| `radiusAtFirstLevel` | `6` | Blocks around the stump searched for saplings at level 1. |
| `radiusAtTopLevel` | `12` | Blocks around the stump searched for saplings at the top level. |
| `heightRange` | `2` | Blocks above and below the stump searched for saplings. |
| `delayTicks` | `3` | Ticks after the first log before the stump is replanted, once the tree has fallen. |
| `cooldownMillis` | `0` | Cooldown after a tree is tended, in milliseconds. |

### Leaf Litter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leaf Litter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-leaf-litter.ce479d8f87ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: every few leaf blocks you break with an axe, including the canopy a Timberfall felling clears, add one bone meal to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leavesPerMealByLevel` | `16, 12, 8` | Leaves per bone meal at levels 1, 2 and 3. |

### Pollard Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pollard Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-pollard-cut.d2ba38975928-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Left-click with an axe to pick the ripe sweet berries, cocoa pods and glow berries in a wide arc in front of you, up to a few plants per swing. The harvest goes into your inventory and the plants stay to grow again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsByLevel` | `2, 4, 6` | Most plants harvested per swing at levels 1, 2 and 3. |
| `radius` | `3` | Cone reach in blocks without Sundering Cleave. |
| `halfArcDegrees` | `45` | Half the cone's width in degrees without Sundering Cleave. |

## Hunter {#hunter .pt-4 .pt-md-0}

Axes leading Hunter makes the **Feral Reaver**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#axes)

[← Previous](/adapt/mutation-abilities/axes#herbalism "Verdant Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#kinetics "Kinetic Reaver")

**Culling Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Culling Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw.bce09c86a6e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Culling Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-culling-throw.4ea6fccb5aad-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Brought Low**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brought Low" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low.f4a40f9dd68e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brought Low" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-brought-low.d0f009b3d5ba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Blood Up**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up.3a641bdc73c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-blood-up.486fd5ba8b14-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tracking Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tracking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-tracking-throw.5fd92392f48b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a mob, it leaves a blood trail only you can see, at any health, as with Stalker's Trail. Your next axe hit on that mob within a few seconds deals bonus damage, as if Apex Predator's hit stacks were already built up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `6000, 8000, 10000` | How long after the throw the follow-up hit counts at levels 1, 2 and 3, in milliseconds. |
| `rampByLevel` | `0.5, 0.75, 1` | Share of Predator Focus's full ramp the follow-up hit gets at levels 1, 2 and 3. |
| `bonusPerStack` | `0.07` | Damage bonus per ramp stack, as Predator Focus's own per-stack bonus. |

### Rebound Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rebound Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-rebound-slam.6efb09d77631-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. While Hunter's Heights is on you (the Jump Boost you get when you take a hit), the smash reaches wider and hits harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Blocks added to the smash radius at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Damage added to the smash at levels 1, 2 and 3. |

### Spreading Wounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spreading Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-spreading-wounds.51d099461406-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Sundering Cleave's arc (the side targets each axe hit also strikes) catches a target at or below half health, it starts a blood trail on it, as Stalker's Trail does. Later arc hits on a target this has trailed deal extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Extra damage a cleaved mob already on a trail takes at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Axes leading Kinetics makes the **Kinetic Reaver**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#axes)

[← Previous](/adapt/mutation-abilities/axes#hunter "Feral Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#nether "Infernal Reaver")

**Counterweight**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Counterweight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight.87614942be7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Counterweight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-counterweight.01017166fec0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Momentum Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw.42612db4ce2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-momentum-throw.26db1eb80385-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Timber**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber.6caf25f7c72d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Timber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-timber.1d5d0342d9c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Bouncing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bouncing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-bouncing-hatchet.6554ccfc63e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a block, the nearest mob or player near that spot takes part of the axe's damage and is thrown up and away from the impact.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seekByLevel` | `4, 6, 8` | Blocks around the impact the bounce seeks a creature in, at levels 1, 2 and 3. |
| `throwByLevel` | `0.5, 0.75, 1` | Share of Windburst's throw the bounce hit gives at levels 1, 2 and 3. |
| `bounceDamageShare` | `0.5` | Share of the axe's melee damage the bounce hit deals. |
| `force` | `1.2` | Throw strength used when Windburst is not registered. |
| `lift` | `0.5` | Upward part of the throw, as a share of its strength. |

### Felling Dive

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Dive" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-felling-dive.d7b4a9ef8048-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Jump or drop, then hold sneak in midair with an axe in your main hand to dive faster. Land still sneaking for an Axe Ground Smash that damages and knocks back everything around you, reaching wider and hitting harder for every block you fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Blocks added to the smash radius at levels 1, 2 and 3. |
| `damagePerBlockByLevel` | `0.3, 0.4, 0.5` | Damage added per block fallen at levels 1, 2 and 3. |
| `minimumFall` | `2` | Blocks of fall a dive needs before it counts. |
| `maxCountedFall` | `30` | Most blocks of fall counted for damage. |
| `downwardAcceleration` | `0.08` | Downward speed added each move while diving when Meteor Cadence is not registered. |
| `terminalSpeed` | `3` | Fastest dive, in blocks per tick. |

### Barked Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barked Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-barked-footing.ca2b4df7ef04-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Bark Hide stack you carry (two hearts of absorption from breaking logs with an axe) adds knockback resistance, up to a cap. It refreshes each time you break a log with an axe or take a hit, and lasts a while after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.05, 0.08, 0.1` | Knockback resistance per Bark Hide stack at levels 1, 2 and 3. |
| `capByLevel` | `0.4, 0.6, 0.8` | Most knockback resistance at levels 1, 2 and 3. |
| `holdTicks` | `200` | Ticks the resistance holds after the last chop or hit refreshed it. |

## Nether {#nether .pt-4 .pt-md-0}

Axes leading Nether makes the **Infernal Reaver**. [Swap lead to Nether](/adapt/mutation-abilities/nether#axes)

[← Previous](/adapt/mutation-abilities/axes#kinetics "Kinetic Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#pickaxes "Deep Reaver")

**Soulfire Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulfire Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw.5045d071123d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulfire Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-soulfire-throw.ff3dff30ee1d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Withering Bite**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite.81829fae9195-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-withering-bite.ae27e919c3d1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Slag Burst**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slag Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst.4d19c463bae6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slag Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-slag-burst.528f828c5fe5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Stem Feller

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stem Feller" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-stem-feller.9823b4806a2b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and break a crimson or warped stem with an axe to fell the whole huge fungus: its stems, wart blocks, shroomlights and vines. Each stem felled adds a Bark Hide stack (two hearts of absorption) and some Fire Resistance, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireMillisPerStemByLevel` | `2000, 3000, 5000` | Fire Resistance added per stem at levels 1, 2 and 3, in milliseconds. |
| `fireMillisCapByLevel` | `15000, 30000, 45000` | Most Fire Resistance the stems can stack at levels 1, 2 and 3, in milliseconds. |
| `reach` | `8` | Blocks from the cut stem the fungus is followed. |
| `maxBlocks` | `160` | Most blocks felled per fungus. |

### Ash Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-ash-smash.8e72dbf8cabe-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. On Nether ground such as netherrack, basalt or soul soil, everything it reaches also catches fire, and on soul sand it is slowed as well.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `2000, 3000, 4000` | How long launched mobs burn at levels 1, 2 and 3, in milliseconds. |
| `slowMillisByLevel` | `2000, 3000, 4000` | How long mobs launched off soul sand stay slowed after landing at levels 1, 2 and 3, in milliseconds. |
| `airTicks` | `15` | Ticks of slowness added to cover the flight before landing. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

### Charred Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charred Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-charred-bark.cd84024a6a7a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you carry Bark Hide stacks, fire and burning hurt your health directly instead of wearing down your bark absorption. Explosions and fireballs also deal less damage to you, on top of Brimstone's cut.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardMultiplierByLevel` | `1.25, 1.5, 1.75` | Multiplier on Ghast Ward's cut at levels 1, 2 and 3. |
| `baseCut` | `0.2` | Cut used when Ghast Ward is not registered, as a share of the hit. |
| `maxCut` | `0.8` | Largest share of a fireball or blast the cut may take. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Axes leading Pickaxes makes the **Deep Reaver**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#axes)

[← Previous](/adapt/mutation-abilities/axes#nether "Infernal Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#ranged "Far-Sighted Reaver")

### Floor Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Floor Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker.eeecdd9484a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Floor Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker.332292478b56-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. Landing on stone or ore also breaks the floor around your feet into your inventory, with raw ore smelted, and each block broken adds damage to the smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 1, 2` | Blocks of floor cracked around you at levels 1, 2 and 3. |
| `damagePerBlockByLevel` | `0.5, 0.75, 1` | Damage added to the smash per block broken at levels 1, 2 and 3. |
| `maxExtraDamage` | `8` | Most damage the broken floor may add. |

### Ore Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/2-ore-hatchet.e4da83875e09-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits an ore block, the ore breaks into your inventory with raw metal smelted, and from level 2 more of the vein breaks too. An axe of too low a material breaks the ore with no drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `1, 3, 6` | Ore blocks split per throw at levels 1, 2 and 3. |

### Quarry Swing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Swing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing.7594fac9cf14-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Swing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing.48461d0dcbca-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Ranger's Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/1-rangers-hatchet.2aed15d7e4c2-pov.webm" muted loop playsinline controls preload="none"></video>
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

### Recoil Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw.ca94bfc3934e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recoil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw.9d9f98166b96-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: throwing an axe with Worldsplitter (left-click the air with an axe) while you are in midair pushes you backward, away from where you look, so a jump and throw also gets you out of reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushShareByLevel` | `0.5, 0.75, 1` | Share of Lunge Shot's push at levels 1, 2 and 3. |
| `push` | `1` | Push in blocks per tick when Lunge Shot is not registered. |

### Felling Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow.ca8be85f7e71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow.5aea9a58d52c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your axe hits a mob or player that has Levitation, such as one caged by a Hunter's Web Snare Arrow, the Levitation ends and the target is slammed to the ground, taking damage when it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slamByLevel` | `3, 5, 7` | Damage the slam deals on landing at levels 1, 2 and 3. |
| `slamSpeed` | `1.5` | Downward speed of the slam, in blocks per tick. |
| `maxWaitTicks` | `60` | Most ticks to wait for the mob to land before the slam is dropped. |

## Rift {#rift .pt-4 .pt-md-0}

Axes leading Rift makes the **Rifted Reaver**. [Swap lead to Rift](/adapt/mutation-abilities/rift#axes)

[← Previous](/adapt/mutation-abilities/axes#ranged "Far-Sighted Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#seaborne "Tidal Reaver")

### Homing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/1-homing-hatchet.fab57640103b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a mob or player not too far from you, the target is dragged a few blocks toward you and the axe drops straight into your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnRangeByLevel` | `16, 24, 32` | Farthest a hit may be from you for the axe to come back, in blocks, at levels 1, 2 and 3. |
| `dragBlocksByLevel` | `2, 3, 4` | Blocks a struck creature is dragged toward you at levels 1, 2 and 3. |
| `velocityPerBlock` | `0.22` | Launch speed per block of drag, in blocks per tick. |
| `lift` | `0.2` | Upward speed added to the drag so targets clear the ground. |

### Long Chop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Chop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/2-long-chop.71283a85d98f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s, 1.5 s, 1 s at levels 1, 2 and 3.

Right-click the air with an axe while looking at a log beyond arm's reach to break the top log of that trunk from where you stand. The log drops straight into your inventory and costs one point of axe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 1500, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach to the log in blocks at levels 1, 2 and 3. |
| `columnHeight` | `32` | Most logs climbed to find the top of a column. |

### Splitting Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink.0ac1e05c403e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink.9c0e6449b0bc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when your axe hits a mob or player that is blocking with a shield, the target is teleported a few blocks straight back, away from you, to the farthest safe spot in that line.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocks the blocker is blinked back at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Axes leading Seaborne makes the **Tidal Reaver**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#axes)

[← Previous](/adapt/mutation-abilities/axes#rift "Rifted Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#stealth "Silent Reaver")

### Tidebound Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidebound Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/1-tidebound-axe.190ea8f000a3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an axe you throw with Worldsplitter (left-click the air with an axe) flies back to your hand after it lands, faster while you are in water or rain. From level 2, an axe that lands in the rain calls lightning there, and a target it hit takes lightning damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1.2` | Return speed of the axe in blocks per tick while dry. |
| `wetSpeedByLevel` | `1.25, 1.5, 2` | Return speed multiplier while you are wet at levels 1, 2 and 3. |
| `maxReturnTicks` | `40` | Most ticks a return may take, however far the axe flew. |
| `lightningLevel` | `2` | Level from which Storm Strike calls lightning where the axe lands in rain. |

### Jet Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave.dd65a01643ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Jet Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/2-jet-cleave.c179fa73cdda-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak while swimming with an axe in your main hand to jet forward with Maelstrom. Your next axe hit within a moment also strikes every mob around you, not only those in front, for a share of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | How long after the jet the hit still counts at levels 1, 2 and 3, in milliseconds. |
| `jetSpeed` | `0.5` | Speed in blocks per tick that marks a sneak in water as a jet. |
| `radius` | `3` | Reach of the ring without Sundering Cleave, in blocks. |
| `damageShare` | `0.5` | Share of the hit dealt to each mob in the ring without Sundering Cleave. |
| `maxTargets` | `8` | Most mobs the ring strikes. |

### Driftwood Hide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Driftwood Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide.14acb37db06c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Driftwood Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide.4bc674f79c7e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each log you break with an axe while in water or rain adds absorption to Leviathan's tidal ward (absorption you build while wet), up to its cap. This works even in the pause after you take a hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardPerLogByLevel` | `1, 1.5, 2` | Ward points added per log at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Axes leading Stealth makes the **Silent Reaver**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#axes)

[← Previous](/adapt/mutation-abilities/axes#seaborne "Tidal Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#swords "Bladed Reaver")

### Silent Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet.da050c048b43-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet.ea847d43a8e2-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Leaf Curtain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/2-leaf-curtain.c084e485549d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leaf Curtain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/2-leaf-curtain.370e02044d91-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

Sneak and break leaves with an axe. Leaves fall from the branch as you and your gear vanish. Mobs chasing you lose track of you, and other mobs cannot target you until the effect ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `2000, 3000, 4000` | How long you stay hidden at levels 1, 2 and 3, in milliseconds. |

### Blinding Splinter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blinding Splinter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter.ddb03cb5c3a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blinding Splinter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter.be84e02d214c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

When a mob starts targeting you while you hold an axe, hit it within a moment with an axe you throw with Worldsplitter (left-click the air with an axe). It is blinded, and you turn invisible and nearby mobs lose track of you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindMillisByLevel` | `2000, 3000, 4000` | How long the mob stays blind at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `2000` | Milliseconds after a mob spots you that a throw at it counts. |
| `meldTicks` | `60` | Ticks of Shadowmeld concealment the splinters give you. |
| `maxTracked` | `256` | Most mobs remembered as having spotted someone at once. |

## Swords {#swords .pt-4 .pt-md-0}

Axes leading Swords makes the **Bladed Reaver**. [Swap lead to Swords](/adapt/mutation-abilities/swords#axes)

[← Previous](/adapt/mutation-abilities/axes#stealth "Silent Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#taming "Wild Reaver")

### Red Arc

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/1-red-arc.c35df99b07ee-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your axe hits a target, up to a few of the side targets Sundering Cleave's arc also strikes start to bleed, taking small hits of damage for a few seconds. The bleed is weaker than a sword's Witherblade bleed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `2, 3, 4` | Cleaved mobs that start bleeding per swing at levels 1, 2 and 3. |
| `strengthByLevel` | `0.5, 0.7, 0.9` | Strength of the bleed next to a sword's own at levels 1, 2 and 3. |
| `damagePerPulse` | `1` | Damage of a full-strength bleed pulse. |
| `durationMillis` | `3000` | Bleed length in milliseconds when Bloody Blade is not registered. |

### Axe Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte.9d148c6474fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Axe Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte.b1f08adaa5ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Block a hit with a raised shield to arm Riposte Window, a short window for a counterattack. Your first axe hit inside that window deals Riposte Window's bonus damage and adds a few shred stacks from Sundering Cleave to the target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Sunder stacks the riposte puts on at levels 1, 2 and 3. |

### Flowing Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flowing Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe.01f8829c8998-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flowing Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe.ea7d8f7d5537-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Fetch the Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet.65d3374d2c2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fetch the Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet.e165766eb982-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a mob or player, your pets nearby attack it and it glows for a few seconds. If an idle wolf of yours is near, it runs to fetch the axe, which reaches your hand when the wolf's trip ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wolfRangeByLevel` | `12, 16, 24` | Blocks around you a wolf and your pets are found in, at levels 1, 2 and 3. |
| `markMillisByLevel` | `4000, 6000, 8000` | How long the struck creature stays marked at levels 1, 2 and 3, in milliseconds. |
| `runSpeed` | `1.4` | Wolf running speed as a path speed. |
| `blocksPerTick` | `0.35` | Blocks a wolf covers per tick, used to time the fetch. |
| `maxFetchTicks` | `100` | Longest a fetch may take, in ticks. |

### Launch and Snap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Launch and Snap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap.ea992081ee34-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Launch and Snap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap.7c19a5c6a9d4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Jump, then sneak in midair with an axe and land still sneaking for an Axe Ground Smash that damages and knocks back everything around you. Each of your pets nearby then leaps at a different target the smash hit and bites it for extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRangeByLevel` | `6, 8, 10` | Blocks around you pets join from at levels 1, 2 and 3. |
| `biteByLevel` | `1.2, 1.35, 1.5` | Multiplier on each pet's bite at levels 1, 2 and 3. |
| `biteDamage` | `3` | Bite damage for a pet without an attack damage attribute. |
| `leapSpeed` | `0.9` | Leap speed toward the prey, in blocks per tick. |
| `leapLift` | `0.45` | Upward speed of the leap. |
| `biteDelayTicks` | `4` | Ticks between the leap and the bite. |

### Bark Coat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Coat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat.5b81ecf33980-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bark Coat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat.96608047e5b7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every few logs you break with an axe give your nearest pet two hearts of absorption, up to a cap. It wears off as the pet takes hits, or a while after your last log.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most bark stacks a pet holds at levels 1, 2 and 3; each is two hearts. |
| `logsPerStackByLevel` | `8, 6, 4` | Logs per stack at levels 1, 2 and 3. |
| `petRange` | `16` | Blocks around you the pet is found in. |
| `holdTicks` | `1200` | Ticks the coat's ceiling lasts after the last stack. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Axes leading TragOul makes the **Sanguine Reaver**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#axes)

[← Previous](/adapt/mutation-abilities/axes#taming "Wild Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/axes#unarmed "Iron-Fisted Reaver")

### Blood Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave.7f51932829fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave.03ad5902a330-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each extra target Sundering Cleave's arc strikes heals you a little, up to a cap per swing. When an arc target dies right after, a blood lance from its body hits the nearest hostile mob nearby, once per short cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healPerTargetByLevel` | `0.5, 0.75, 1` | Health healed per extra mob cleaved at levels 1, 2 and 3. |
| `healCapByLevel` | `3, 4, 5` | Most health one swing heals at levels 1, 2 and 3. |
| `lanceCooldownMillisByLevel` | `10000, 8000, 6000` | Time between corpse lances at levels 1, 2 and 3, in milliseconds. |
| `lanceDamage` | `4` | Damage a corpse lance deals. |
| `lanceRange` | `8` | Blocks from the body a lance seeks an enemy in. |
| `killWindowMillis` | `1000` | Milliseconds after a cleave a death still counts as its kill. |
| `maxTracked` | `256` | Most cleaved mobs remembered at once. |

### Grave Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/2-grave-hatchet.033038047377-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) kills its target, it bounces off the body into the nearest hostile mob nearby for part of its damage. At higher levels a bounce that kills can bounce again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceRangeByLevel` | `6, 8, 10` | Blocks from the corpse a bounce seeks a hostile mob in at levels 1, 2 and 3. |
| `bouncesByLevel` | `1, 1, 2` | Most bounces per kill at levels 1, 2 and 3; a bounce that kills may bounce again. |
| `damageShare` | `0.5` | Share of the axe's melee damage each bounce deals. |
| `killWindowMillis` | `1000` | Milliseconds after the hit a death still counts as the throw's kill. |
| `maxTracked` | `256` | Most struck mobs remembered at once. |

### Bone Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark.2efa70c61c8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark.27cf09cfc11a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a heavy hit lands on you and you carry no bones for Deathless to spend, one of your Bark Hide stacks is used up instead and takes part of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorbByLevel` | `0.3, 0.4, 0.5` | Share of the hit the spent bark takes at levels 1, 2 and 3. |
| `heavyHit` | `6` | Damage a hit must reach to count as heavy. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Axes leading Unarmed makes the **Iron-Fisted Reaver**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#axes)

[← Previous](/adapt/mutation-abilities/axes#tragoul "Sanguine Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#agility "Fleet Bulwark")

**Splinter Knuckles**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splinter Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles.1d32cb92e40f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splinter Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-splinter-knuckles.611fb0c715f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Haft Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Haft Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/1-haft-shove.27610ddd9951-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your axe hits a target, every side target Sundering Cleave's arc strikes is shoved back and up. A mob you hit directly may also lose the item in its main hand, which drops only at that slot's own death drop chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shoveShareByLevel` | `0.5, 0.75, 1` | Share of Shockwave Clap's shove at levels 1, 2 and 3. |
| `disarmChanceByLevel` | `0.1, 0.15, 0.2` | Chance the main target drops its weapon at levels 1, 2 and 3. |
| `shove` | `0.9` | Outward shove at full strength, in blocks per tick. |
| `lift` | `0.4` | Upward shove at full strength, in blocks per tick. |

### Empty Handed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Empty Handed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed.8f232f519c51-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Empty Handed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed.98ad88c8fc9f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: for a few seconds after you throw an axe with Worldsplitter (left-click the air with an axe), your punches with an empty main hand add Sundering Cleave shred stacks, as axe hits do. An axe that comes back in that time goes to a free inventory slot, leaving your hand empty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How long after a throw bare hand hits Sunder, at levels 1, 2 and 3, in milliseconds. |

### Bark Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-bark-knuckles.6397d60c66a2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Bark Hide stack you carry (two hearts of absorption from breaking logs with an axe) adds damage to your punches with an empty main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.5, 0.75, 1` | Bare hand damage added per Bark Hide stack at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Axes's Fuel takes 5 durability from your axe. The settings are in `adaptations/adapt/axes/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the axe. |

## See also

[← Architect](/adapt/mutation-abilities/architect) · [All mutations](/adapt/mutation-abilities) · [Blocking →](/adapt/mutation-abilities/blocking)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Axes upgrades](/adapt/upgrades/axes). Skill: [Axes](/adapt/13-skill-axes).
