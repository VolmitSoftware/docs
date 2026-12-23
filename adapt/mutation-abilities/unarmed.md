---
title: "Mutation Abilities - Unarmed"
description: "The abilities of every mutation Unarmed leads"
published: true
date: 2026-12-23T15:48:44.907Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← TragOul](/adapt/mutation-abilities/tragoul) · [All mutations](/adapt/mutation-abilities) · [Agility →](/adapt/mutation-abilities/agility)

Choose a partner below to see the three abilities you get when **Unarmed** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/unarmed/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/unarmed/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Unarmed leading Agility makes the **Fleet Brawler**. [Swap lead to Agility](/adapt/mutation-abilities/agility#unarmed)

[← Previous](/adapt/mutation-abilities/tragoul#unarmed "Iron-Fisted Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#architect "Stonewrought Brawler")

**Updraft Knuckles**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Updraft Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles.570b482cc463-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Updraft Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles.aebe4f06acf0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hook Slide**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hook Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide.b8ef32d7bc64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hook Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide.c759d180f420-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Running Count**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count.91a00fa773e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count.3bb78d012ec6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Rebound Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rebound Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-rebound-charge.217eb5b28a9d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Sprint and punch a mob or player with an empty main hand to spring back up and away from it. You take no fall damage when you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reboundByLevel` | `2, 2.5, 3` | Blocks you spring back at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Launch speed per block of rebound. |
| `lift` | `0.55` | Upward speed of the rebound. |
| `softLandingMillis` | `3000` | Time after the rebound a fall does no damage, in milliseconds. |

### Grapple Vault

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grapple Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-grapple-vault.35c4eef58be9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Throw a mob or player with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) while you are in the air to push off it. You launch up and back, away from where you look, and your fall so far is cleared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchShareByLevel` | `0.6, 0.8, 1` | Share of a wall launch you get at levels 1, 2 and 3. |
| `wallJumpPush` | `0.8` | Sideways push of a full wall launch. |
| `wallJumpLift` | `0.7` | Upward speed of a full wall launch. |

### Calm Before Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Calm Before Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-calm-before-sprint.2ff0885b97bd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: after you Meditate (sneak and stand still with both hands empty, out of combat) long enough to build some absorption, start sprinting within a few seconds of stopping to get a short burst of extra speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `windUpByLevel` | `0.4, 0.7, 1` | Share of Wind Up's top speed you start with at levels 1, 2 and 3. |
| `absorptionNeededByLevel` | `3, 2, 1` | Absorption the Meditation must have built at levels 1, 2 and 3. |
| `windUpTop` | `0.3` | Wind Up's top speed bonus, as a share of your walking speed. |
| `sprintTicks` | `60` | Ticks the built speed lasts once you sprint. |
| `primedMillis` | `5000` | Time after Meditation the sprint stays primed, in milliseconds. |

## Architect {#architect .pt-4 .pt-md-0}

Unarmed leading Architect makes the **Stonewrought Brawler**. [Swap lead to Architect](/adapt/mutation-abilities/architect#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#agility "Fleet Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#axes "Cleaving Brawler")

**Backstop**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Backstop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop.a27d3884016c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Backstop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop.60603c1f397a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hard Walls**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hard Walls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls.261c863bcc1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hard Walls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls.7868b680ca53-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Brick Ring**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring.d7a6036685e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brick Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring.d241fe5c4581-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Boxed In

<div class="adapt-demo">
<video aria-label="First-person demonstration of Boxed In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-boxed-in.93aaa8bdc1ca-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Passive: when a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) hits a wall, blocks from your hotbar box it in on every side and above. After a few seconds the box vanishes and the blocks return to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 80` | Ticks the box holds at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for a wall, in ticks. |

### Breach Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-breach-charge.f41399d7adbd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s.

Sprint and punch a placed block with an empty main hand to smash through the wall: placed blocks in a short, two-high line in front of you break and go into your inventory. Natural blocks are not affected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 4, 5` | Blocks one charge breaks at levels 1, 2 and 3. |
| `depth` | `2` | How many blocks deep past the punched one the charge reaches. |

### Quiet Room

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-quiet-room.5857178264a7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Meditation (sneak and stand still with both hands empty, out of combat) builds absorption faster while placed blocks close you in within a few blocks on enough sides, counting the four walls and the roof.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `speedByLevel` | `1.5, 1.75, 2` | How many times as fast Meditation builds inside at levels 1, 2 and 3. |
| `sidesByLevel` | `4, 4, 3` | Sides, out of four walls and the roof, that must be placed blocks at levels 1, 2 and 3. |
| `reach` | `3` | Blocks away a wall may stand and still close you in. |
| `meditationGain` | `0.5` | Absorption Meditation builds per second on its own, which this multiplies. |

## Axes {#axes .pt-4 .pt-md-0}

Unarmed leading Axes makes the **Cleaving Brawler**. [Swap lead to Axes](/adapt/mutation-abilities/axes#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#architect "Stonewrought Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#blocking "Shielded Brawler")

**Knife-Hand**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knife-Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand.8e9ac05ba7a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knife-Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand.cbaac0c3f9bd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bark Plunder**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Plunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder.b6ac40d785c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bark Plunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder.8b5899eb2963-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Chopping Block**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chopping Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block.a7742608b590-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chopping Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block.e4313bc4510d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Knuckle Felling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Felling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knuckle-felling.747532ae600e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Punch the bottom log of a tree with an empty main hand to pull a few logs off it per punch, from the top down, straight into your inventory. Trees over a size limit are left alone, and logs players placed stay.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsPerPunchByLevel` | `1, 2, 3` | Logs one punch takes at levels 1, 2 and 3. |
| `treeSizeByLevel` | `16, 32, 48` | Most logs a tree may have to be felled at levels 1, 2 and 3. |

### Stolen Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-stolen-hatchet.40be6cfa7a47-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) knocks an axe out of a mob's hand, the mob takes extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `4, 6, 8` | Damage of the flung axe at levels 1, 2 and 3. |

### Clap Shake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clap Shake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-clap-shake.d0b7789961a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while facing natural leaves within a few blocks. The leaves in front of you break and drop what they normally drop, and a shockwave knocks back the targets in a cone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `leavesByLevel` | `8, 16, 24` | Leaves one clap strips at levels 1, 2 and 3. |
| `leafReach` | `5` | Blocks from your eyes the clap strips leaves. |

## Blocking {#blocking .pt-4 .pt-md-0}

Unarmed leading Blocking makes the **Shielded Brawler**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#axes "Cleaving Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#brewing "Distilled Brawler")

**Loaded Palms**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Loaded Palms" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms.144ff84814ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Loaded Palms" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms.667159ba16f0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Turning Palm**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Turning Palm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm.eb096132a07d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Turning Palm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm.76acd6149a1e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Iron Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard.d7f917bd06e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard.42c85df0b217-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

Right-click with both hands empty just before a hit lands, facing the attacker, to parry it. The hit is cancelled, the attacker is pushed back with Slowness and Weakness, a melee attacker takes back a share of the damage and a projectile flies back. Your next punch within a few seconds deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `windowMillisAtFirstLevel` | `175` | Time after raising empty hands that a hit is still parried at level 1, in milliseconds; half of Mirror Guard's. |
| `windowMillisAtTopLevel` | `275` | Parry window at the top level, in milliseconds. |
| `minFacingAlignment` | `0.15` | Lowest dot product between your view and the attacker's direction that still counts as facing it. |
| `reflectShare` | `0.5` | Share of a parried hit sent back to the attacker or on the returned projectile. |
| `staggerTicksAtFirstLevel` | `20` | Ticks a parried attacker is slowed and weakened at level 1. |
| `staggerTicksAtTopLevel` | `40` | Ticks a parried attacker is slowed and weakened at the top level. |
| `knockback` | `0.45` | Push given to a parried attacker. |
| `riposteBonusAtFirstLevel` | `0.25` | Extra damage on the first bare-hand hit after a parry at level 1. |
| `riposteBonusAtTopLevel` | `0.55` | Extra damage on the first bare-hand hit after a parry at the top level. |
| `riposteWindowMillis` | `3000` | Time after a parry that the counter stays loaded, in milliseconds. |
| `cooldownMillisAtFirstLevel` | `3000` | Time between parries at level 1, in milliseconds. |
| `cooldownMillisAtTopLevel` | `2000` | Time between parries at the top level, in milliseconds. |

### Shield Cracker Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Cracker Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-shield-cracker-clap.bd73b787a19e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while a mob or player in front of you holds up a shield. You clap a shockwave that knocks back everything in a cone in front of you, and each player in it with a raised shield has the shield put on cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `shieldDownTicksByLevel` | `40, 60, 80` | Ticks a clapped shield stays down at levels 1, 2 and 3. |

### Guarded Stillness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-guarded-stillness.cdf76b4d8684-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and stand still, out of combat, with a shield in your off hand and nothing in your main hand to meditate and build absorption (extra hearts), up to a higher cap than Meditation's. Raise the shield while you meditate to build it faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `extraCapByLevel` | `2, 4, 6` | Absorption cap added on top of Meditation's at levels 1, 2 and 3. |
| `raisedBonusByLevel` | `0.25, 0.5, 0.75` | Extra build speed while the shield is raised at levels 1, 2 and 3. |
| `meditationGain` | `0.5` | Absorption gained each second, as Meditation builds it. |
| `calmMillis` | `8000` | Time after a fight before the shield meditation starts, in milliseconds. |
| `stillSquared` | `0.01` | Squared distance you may drift and still count as still. |

## Brewing {#brewing .pt-4 .pt-md-0}

Unarmed leading Brewing makes the **Distilled Brawler**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#blocking "Shielded Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#chronos "Timeless Brawler")

### Stolen Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic.959728e0e2fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stolen Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic.072145406191-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sprint and punch a mob or player with an empty main hand to steal its beneficial effect with the most time left. It loses the effect and you get it at the same level, up to a time cap, stretched further if you have Master Distiller.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxTicksByLevel` | `600, 900, 1200` | Most ticks of the effect you take at levels 1, 2 and 3. |

### Still Water

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water.29a6575843db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water.f1e73e004e20-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat), harmful effects on you, such as Poison, Wither or Slowness, run out faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `decayByLevel` | `1.5, 2, 2.5` | How many times as fast harmful effects run out at levels 1, 2 and 3. |

### Gust Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/3-gust-dose.c7a8f37626ac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, next to or facing a lingering potion cloud. The cloud is blown a few blocks forward, a shockwave knocks back the targets in a cone, and each target it pushes gets the cloud's effects for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `effectTicksByLevel` | `60, 100, 160` | Ticks of the cloud's effect thrown creatures carry at levels 1, 2 and 3. |
| `blowBlocks` | `4` | Blocks the clap blows the cloud forward. |

## Chronos {#chronos .pt-4 .pt-md-0}

Unarmed leading Chronos makes the **Timeless Brawler**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#brewing "Distilled Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#crafting "Forged Brawler")

### Echo Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles.1aee4d29c1de-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles.db8e72edd37a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: every few Unbroken Combo stacks you build (each punch without a melee weapon adds one), that punch lands again a moment later for a share of its damage. The echo gives the target Slowness and restarts your combo timer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoShareByLevel` | `0.3, 0.4, 0.5` | Share of the punch's damage the echo deals at levels 1, 2 and 3. |
| `everyPunches` | `4` | Every how many combo stacks a punch echoes. |
| `delayTicks` | `20` | Ticks after the punch the echo lands. |
| `slowTicks` | `40` | Ticks of Slowness the echo adds, as Aberrant Touch does. |

### Hung Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hung Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw.f08a46f6350d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hung Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw.16569bfd5bc8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 12 s, 10 s at levels 1, 2 and 3.

Passive: a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) stops at the top of its arc and hangs in the air for a moment before it drops. You can keep hitting it while it hangs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the creature hangs at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for the top of its arc, in ticks. |

### Quiet Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours.c62de408763a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours.5f49efa83bc3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat), the cooldown of Second Chance's rewind runs down faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `speedByLevel` | `1.5, 2, 2.5` | How many times as fast the cooldown runs at levels 1, 2 and 3. |

## Crafting {#crafting .pt-4 .pt-md-0}

Unarmed leading Crafting makes the **Forged Brawler**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#chronos "Timeless Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#discovery "Wayfaring Brawler")

**Tailored Fit**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tailored Fit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit.3b3d6ecc8c10-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tailored Fit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit.a027260868a2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Stripped for Parts**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stripped for Parts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts.4ed6ca4f5047-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stripped for Parts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts.f47783e6b811-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Scrap Temper**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper.9d7b7bc240c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scrap Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper.ece200730c7f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Knuckle Breakdown

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Breakdown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-knuckle-breakdown.0f9df175aa68-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 0.5 s.

Left-click the air with an empty main hand while looking at a dropped item to break it into a share of the material it was mostly made from, as Unmaker does with shears. Titan Fists makes it return more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `500, 500, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnByLevel` | `0.3, 0.4, 0.5` | Share of the item's main material returned at levels 1, 2 and 3. |
| `ironFistsByLevel` | `0.1, 0.15, 0.25` | Share added while you hold Titan Fists, which took in Iron Fists, at levels 1, 2 and 3. |
| `reach` | `3.5` | How far a punch reaches a dropped item, in blocks. |

### Mindful Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mindful Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-mindful-craft.e0bb457d4da1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Meditate (sneak and stand still with both hands empty, out of combat) within a few blocks of a crafting table a player placed to charge it. The next tool or armor you craft near that table gets extra maximum durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `secondsByLevel` | `10, 8, 5` | Seconds of Meditation that charge the table at levels 1, 2 and 3. |
| `bonusByLevel` | `0.1, 0.2, 0.3` | Extra maximum durability the charged craft gets at levels 1, 2 and 3. |
| `tableReach` | `3` | Blocks around you searched for your crafting table, and how near it you must craft. |

### Padded Cannon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Padded Cannon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-padded-cannon.e32464b8e215-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Titan Fists, whose punches are far stronger with no armor on, wearing only leather armor keeps a share of that no-armor bonus. It works up to a set number of leather pieces, and any other armor piece turns it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.65, 0.8` | Share of Glass Cannon's bare-skin bonus kept in leather at levels 1, 2 and 3. |
| `piecesByLevel` | `2, 3, 4` | Most leather pieces worn that still count at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks one firing keeps the bonus working before it fires again. |

## Discovery {#discovery .pt-4 .pt-md-0}

Unarmed leading Discovery makes the **Wayfaring Brawler**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#crafting "Forged Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#enchanting "Runic Brawler")

### Knocking Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knocking Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/1-knocking-fist.5a0cf041a614-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Punch stone, deepslate, andesite, diorite, granite or tuff with an empty main hand to sound out the rock behind it. Chests, spawners and the first open cave along your line of sight sparkle for you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `6, 9, 12` | Blocks behind the punched face the knock reaches at levels 1, 2 and 3. |
| `glowPulses` | `3` | Seconds a find glows. |
| `maxFinds` | `8` | Most finds one knock shows. |

### Still Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass.3e3ce17a4064-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass.9a6cee473429-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you start to Meditate (sneak and stand still with both hands empty, out of combat), your chat lists every structure within range, each with its direction and distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `rangeByLevel` | `64, 96, 128` | Blocks around you the listing reaches at levels 1, 2 and 3. |
| `searchStepsPerSecond` | `10` | Search steps run each second. |

### Sifting Fists

<div class="adapt-demo">
<video aria-label="Sifting Fists turns sand into bricks on a successful sift and leaves sand on a miss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists.c4510b1cd351-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sifting Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists.6667f5ea82dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Break naturally generated gravel, sand, red sand, dirt, coarse dirt or rooted dirt with an empty main hand. On a successful sift, one or two bricks, clay balls, bones, flint, string or coal replace the normal drop. A missed sift leaves the drop unchanged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.03, 0.04` | Chance per block at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Unarmed leading Enchanting makes the **Runic Brawler**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#discovery "Wayfaring Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#excavation "Earthen Brawler")

### Stripping Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stripping Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow.3501da0d040e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stripping Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow.6c5282537609-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) knocks an enchanted item out of a mob's hand, its highest-level enchantment has a chance to come off and drop beside it as an enchanted book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance the best enchantment comes off as a book at levels 1, 2 and 3. |

### Knockout Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knockout Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore.e1541cb91046-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knockout Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore.0e25a63a175b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a sprinting punch with an empty main hand kills a mob that wears or holds enchanted gear, experience orbs drop at your feet, more for each enchantment on its gear.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `siphonTimesByLevel` | `1.5, 2, 2.5` | How many times Arcane Siphon's experience drops at levels 1, 2 and 3. |
| `xpPerEnchant` | `12` | Experience per enchantment, as Arcane Siphon pays it. |

### Unwritten Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unwritten Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip.eeb3c2d5f75d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unwritten Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip.7895f83de579-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 10 s, 12 s at levels 1, 2 and 3.

Passive: once your Unbroken Combo has enough stacks, a punch with no tool in either hand on a mob removes the highest enchantment from the item in its main hand. The enchantment returns after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 10000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `5, 4, 3` | Combo stacks needed at levels 1, 2 and 3. |
| `ticksByLevel` | `160, 200, 240` | Ticks the enchantment stays off at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Unarmed leading Excavation makes the **Earthen Brawler**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#enchanting "Runic Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#golemancy "Clockwork Brawler")

**Six Feet Under**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Six Feet Under" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under.34760d7e5075-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Six Feet Under" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under.d66de6ea4015-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sod Skin**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sod Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin.54ecf75b3ca5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sod Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin.35c77a2c7fec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Earth Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earth Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap.01efaf5995b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earth Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap.33cb802c933a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while standing on dirt, sand, gravel or other soft ground. A few natural soft blocks in front of you tear loose and drop, each one hits a target in the cone for damage, and a shockwave knocks the cone back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `blocksByLevel` | `2, 4, 6` | Blocks torn out at levels 1, 2 and 3. |
| `clodShareByLevel` | `0.5, 0.75, 1` | Share of a Clod Hurler clod's damage each clod deals at levels 1, 2 and 3. |
| `clodDamage` | `4` | Damage of one Clod Hurler clod. |
| `tearReach` | `3` | Blocks ahead the clap tears ground from. |

### Planted Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-planted-throw.e61e6db69f63-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) that lands on dirt, sand, gravel or other soft ground is rooted (stopped in place) for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks the mob stays rooted at levels 1, 2 and 3. |
| `slowAmplifier` | `6` | Slowness amplifier while rooted. |
| `maxFlightTicks` | `60` | Longest a thrown mob is watched for its landing, in ticks. |

### Grave Brawler

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Brawler" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-grave-brawler.17d22b8219f1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: digging any dirt, grass block, podzol or mycelium with a shovel may open a grave, raising a zombie or skeleton that attacks you. Graves you open have a cooldown. When you kill a mob raised from any grave with no tool in either hand, it may drop all its loot twice.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `chanceByLevel` | `0.3, 0.6, 1` | Chance of the second roll at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Unarmed leading Golemancy makes the **Clockwork Brawler**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#excavation "Earthen Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#herbalism "Verdant Brawler")

**Golem Catch**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch.04d9c8e480cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch.3fdc50bd07e9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Squad Finisher**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Squad Finisher" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher.65af1c7e7f67-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Squad Finisher" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher.f532dc107a25-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tag Team

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tag Team" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-tag-team.e0e27a407762-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) flies past one of your bound iron golems, the golem slams it upward for a share of its attack damage. The slam adds a stack to your Unbroken Combo.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slamShareByLevel` | `0.5, 0.75, 1` | Share of the golem's attack the slam deals at levels 1, 2 and 3. |
| `catchRadius` | `2.5` | Blocks from your golem the thrown creature must pass to be caught. |
| `fallbackAttack` | `15` | Attack used when the golem's attack cannot be read. |
| `slamLift` | `0.6` | Upward speed of the slam. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched, in ticks. |

### Shared Calm

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Shared Calm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-shared-calm.3f2569a8a2c7-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat), your bound golems nearby heal a little every second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `healByLevel` | `1, 2, 3` | Health each golem gets back per second at levels 1, 2 and 3. |
| `radius` | `6` | Blocks around you golems must be to share the calm. |

### Golem Toss

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Toss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss.4fb0f509c186-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Toss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss.616856c909b6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Sneak and right-click your own copper or frost golem with both hands empty to throw it where you look. It damages the first mob or player it hits and gives it Slowness, and it takes no fall damage when it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 4, 5` | Damage the landing golem deals at levels 1, 2 and 3. |
| `force` | `1.4` | Hurl force. |
| `upward` | `0.4` | Upward part of the hurl. |
| `hitRadius` | `1.3` | Blocks from the flying golem a creature is struck. |
| `slowTicks` | `60` | Ticks of Slowness on the struck creature. |
| `safeMillis` | `4000` | Time the tossed golem takes no fall damage, in milliseconds. |
| `maxFlightTicks` | `40` | Longest the toss is followed, in ticks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Unarmed leading Herbalism makes the **Verdant Brawler**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#golemancy "Clockwork Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#hunter "Feral Brawler")

### Thresher's Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thresher's Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/1-threshers-fist.cbe907427d19-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Punch a fully grown crop with an empty main hand to harvest and replant it, along with grown crops right beside it, a few per punch. Each harvest also restarts your Unbroken Combo timer, so the combo does not run out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsByLevel` | `1, 3, 5` | Crops one punch harvests at levels 1, 2 and 3. |

### Field Snack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack.eb8fcbd6c87a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack.099b115f3d0e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you kill a mob with no tool in either hand while you are not full, you eat one crop from your inventory, such as a carrot, potato or wheat, for extra hunger points. This comes on top of what Second Wind (a bare-hand kill restores hunger) gives.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodByLevel` | `2, 3, 4` | Extra food the eaten crop gives at levels 1, 2 and 3. |

### Snaring Finish

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snaring Finish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish.1fe8fe0c1787-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snaring Finish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish.2b6f9abd11c2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) hits a target standing on a grass block, a cobweb grows at its feet and holds it there for a moment, then disappears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the cobweb holds at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

Unarmed leading Hunter makes the **Feral Brawler**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#herbalism "Verdant Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#kinetics "Kinetic Brawler")

### Ground and Pound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground and Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound.14603b2ee8b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground and Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound.bc26f4ff1ea2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) is marked where it lands. Your next punch on it within a few seconds deals bonus damage, and from level 2 it glows for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Predator Focus stacks the landing gives at levels 1, 2 and 3. |
| `perStackBonus` | `0.07` | Damage each stack adds, as Predator Focus ramps. |
| `markMillis` | `5000` | Time the stacks wait for your punch, in milliseconds. |
| `trailLevel` | `2` | Level from which the landing also starts a Blood Trail. |
| `trailTicks` | `200` | Ticks the Blood Trail marks the mob. |
| `maxFlightTicks` | `60` | Longest a thrown mob is watched for its landing, in ticks. |

### Wounded Calm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Calm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm.0730a5469c37-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wounded Calm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm.fc419d594923-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while your health is low, Meditation (sneak and stand still with both hands empty, out of combat) builds absorption faster. It still stops at Meditation's usual cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `speedByLevel` | `1.5, 2, 2.5` | How many times as fast Meditation builds absorption when hurt, at levels 1, 2 and 3. |
| `meditationGain` | `0.5` | Absorption Meditation builds per second on its own, which this multiplies. |
| `woundedShare` | `0.5` | Share of your maximum health below which you count as hurt. |

### Snatched Weapon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snatched Weapon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon.f6315b0e9009-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snatched Weapon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon.67795e8c8f1c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) knocks an item out of a mob's hand, the item goes into your inventory. When that mob dies, it has a chance to drop an extra item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRollByLevel` | `0.2, 0.35, 0.5` | Chance of an extra loot roll when the disarmed mob dies, at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Unarmed leading Kinetics makes the **Kinetic Brawler**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#hunter "Feral Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#nether "Infernal Brawler")

### Falling Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Falling Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap.6a83d3e4bad2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Falling Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap.680d6671fe8f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while falling from a height to send a shockwave in all directions that knocks back mobs and players around you. The fall damage you take on landing in the next few seconds is reduced.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `radiusByLevel` | `3, 4, 5` | Radius of the slam around you at levels 1, 2 and 3. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of the fall damage cut at levels 1, 2 and 3. |
| `minFall` | `4` | Blocks you must have fallen before the clap slams. |
| `cushionMillis` | `4000` | Time after the clap the fall cut waits for the landing, in milliseconds. |

### Running Ram

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram.cb1e278b86e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram.71e418182673-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint and punch a mob or player with an empty main hand for bonus damage that grows with your speed, up to a cap. Plain sprinting gives only a small part of it, and faster movement, such as from Speed or ice, gives more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBonusByLevel` | `2, 3, 4` | Most extra damage at full speed at levels 1, 2 and 3. |
| `walkSpeed` | `0.2` | Blocks per tick that count as walking, with no bonus. |
| `topSpeed` | `0.6` | Blocks per tick that give the full bonus. |
| `freshMillis` | `750` | Time a speed sample stays fresh, in milliseconds. |

### Iron Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace.011f5a54d8bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace.96217bd34eff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s.

Passive: when a mob or player hits you while your Unbroken Combo has a few stacks, you brace and take no knockback for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceTicksByLevel` | `40, 60, 80` | Ticks the brace lasts at levels 1, 2 and 3. |
| `minStacks` | `3` | Combo stacks you need when the hit lands. |
| `resistance` | `1` | Knockback resistance the brace adds. |

## Nether {#nether .pt-4 .pt-md-0}

Unarmed leading Nether makes the **Infernal Brawler**. [Swap lead to Nether](/adapt/mutation-abilities/nether#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#kinetics "Kinetic Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#pickaxes "Deep Brawler")

### Flint Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flint Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/1-flint-knuckles.44ade1ed212b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: once your Unbroken Combo (each hit without a melee weapon adds a stack) has enough stacks, your next punch with no tool in either hand sets the target on fire. While it burns, every few punches on it restore a little hunger and saturation.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksToIgniteByLevel` | `4, 4, 3` | Combo stacks that set the target on fire at levels 1, 2 and 3. |
| `punchesPerFeedByLevel` | `3, 2, 1` | Punches on a burning target per food refill at levels 1, 2 and 3. |
| `burnTicks` | `80` | Ticks the target burns. |
| `food` | `1` | Food one refill gives, as Blaze Leech does. |
| `saturation` | `0.5` | Saturation one refill gives. |

### Rock Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rock Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker.b147a12be902-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rock Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker.9f41520733b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with an empty main hand you break netherrack, soul sand and soul soil faster, up to the speed of a stone tool. Netherrack you punch out drops as a block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.5, 0.75, 1` | Share of a stone tool's speed your fists reach at levels 1, 2 and 3. |
| `netherrackToolSpeed` | `13.3` | How many times faster a stone pickaxe breaks netherrack than a bare hand. |
| `soulToolSpeed` | `4` | How many times faster a stone shovel breaks soul sand and soul soil than a bare hand. |
| `hasteTicks` | `20` | Ticks the faster digging lasts after each punch. |
| `windowTicks` | `100` | Ticks one firing keeps the speed working before it fires again. |

### Smothering Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smothering Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/3-smothering-blow.d9bb6acb269f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you kill a mob with no tool in either hand while you are on fire, the fire goes out and you get Fire Resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceTicksByLevel` | `60, 100, 160` | Ticks of Fire Resistance at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Unarmed leading Pickaxes makes the **Deep Brawler**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#nether "Infernal Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#ranged "Far-Sighted Brawler")

### Knuckle Chisel

<div class="adapt-demo">
<video aria-label="Knuckle Chisel gives one diamond across two bare-handed punches on the same ore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/1-knuckle-chisel.85433c7dddc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knuckle Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/1-knuckle-chisel.0f84313334e4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s.

Punch natural ore with an empty main hand for a chance to knock off one drop. From level 2, iron, gold and copper come off as ingots. If you miss and the block survives, you can try again after the cooldown. All chisel abilities and players share [one bonus per natural ore](/adapt/25-skill-pickaxes). A miss can still break the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceShareByLevel` | `0.3, 0.5, 0.7` | Share of Ore Chisel's chance a punch has at levels 1, 2 and 3. |
| `chiselChance` | `0.29` | Ore Chisel's chance at its top level, which the share scales. |
| `smeltLevel` | `2` | Level from which iron, gold and copper come out as ingots. |

### Wall Driver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver.74af78e5d67d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver.ccb7761ca89d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a mob or player you throw with Seismic Throw hits a wall of stone, deepslate, netherrack or similar rock, it breaks a hole into the rock and takes extra damage. To throw, sneak and punch to grab it, then punch again or stop sneaking. Blocks players placed are not broken.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Extra damage the thrown creature takes at levels 1, 2 and 3. |
| `depthByLevel` | `1, 2, 2` | How many blocks deep the hole goes at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for a wall, in ticks. |

### Quarry Rest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Rest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest.1b17aef2f10f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Rest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest.91bc0ff1d0f8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat) with blocks above your head, such as underground, the pickaxes on your hotbar regain durability every second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `repairByLevel` | `1, 2, 3` | Durability each hotbar pickaxe gets back per second at levels 1, 2 and 3. |

## Ranged {#ranged .pt-4 .pt-md-0}

Unarmed leading Ranged makes the **Far-Sighted Brawler**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#pickaxes "Deep Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#rift "Rifted Brawler")

### Living Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow.6fed431ff69f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow.80225ac55d00-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s.

Passive: a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) flies faster and damages the mobs and players it passes. From level 2 it bounces off the first wall it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `piercesByLevel` | `1, 2, 3` | Creatures the thrown body pierces at levels 1, 2 and 3. |
| `bouncesByLevel` | `0, 1, 1` | Times it bounces off a wall at levels 1, 2 and 3. |
| `speed` | `1.5` | How many times faster the throw flies, as Force Shot speeds an arrow. |
| `pierceDamage` | `4` | Damage each pierced creature takes. |
| `hitRadius` | `1.2` | Blocks from the thrown body a creature must be to be pierced. |
| `maxFlightTicks` | `40` | Longest the flight is followed, in ticks. |

### Arrow Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/2-arrow-catch.77bb996cce44-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/2-arrow-catch.3fa74dedb469-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Left-click the air with both hands empty just as an arrow flies at you from the front to catch it. The arrow goes into your inventory instead of hitting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `3` | Blocks from your eyes an arrow can be caught. |
| `coneDot` | `0.6` | Look dot an arrow must be inside to be caught. |

### Banked Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo.32ddb25748ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo.c165cb5749b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Switch to a bow or crossbow while your Unbroken Combo has stacks, then shoot within a few seconds. That shot deals extra damage for each stack you had when you switched.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.04, 0.06, 0.08` | Extra shot damage per banked stack at levels 1, 2 and 3. |
| `holdMillis` | `5000` | Time the stacks stay banked after the switch, in milliseconds. |
| `maxTrackedShots` | `64` | Most banked shots remembered before old ones are dropped. |

## Rift {#rift .pt-4 .pt-md-0}

Unarmed leading Rift makes the **Rifted Brawler**. [Swap lead to Rift](/adapt/mutation-abilities/rift#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#ranged "Far-Sighted Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#seaborne "Tidal Brawler")

### Punt Through

<div class="adapt-demo">
<video aria-label="First-person demonstration of Punt Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through.0d2900c390be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Punt Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through.3dcd7809ae0b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Sprint and punch a mob with an empty main hand to send it through a rift. It teleports several blocks ahead the way you face and drops from a few blocks up. Players and bosses are not sent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 8` | Blocks the mob is sent along your look at levels 1, 2 and 3. |
| `dropBlocks` | `3` | Blocks above the landing the mob comes out, so it takes fall damage. |

### Pocket Disarm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Disarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm.e3984c13bf99-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Disarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm.ce1570e5bdf2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) knocks a weapon, tool or bow out of a mob's hand, it goes into your ender chest instead of onto the ground. From level 2 shields go there too, and from level 3 any held item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shieldLevel` | `2` | Level from which shields go to the ender chest as well as weapons. |
| `anyItemLevel` | `3` | Level from which any held item goes to the ender chest. |

### Blink Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge.3abc5fb5383c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge.ecd1823b501a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sprint and left-click the air with an empty main hand while aiming at a mob or player just beyond punching reach. You blink next to it, and it takes damage and is knocked back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkByLevel` | `2, 3, 4` | Extra blocks the blink closes at levels 1, 2 and 3. |
| `reach` | `3` | Blocks a punch reaches on its own; targets nearer than this need no blink. |
| `stopShort` | `1.2` | Blocks short of the target you arrive. |
| `damage` | `4` | Damage the blinked charge deals. |
| `knockback` | `1` | Push of the blinked charge, as Battering Charge shoves. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Unarmed leading Seaborne makes the **Tidal Brawler**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#rift "Rifted Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#stealth "Silent Brawler")

### Drowning Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip.f2ff529c7c54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drowning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip.b13ad7a3c0a0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Grab a mob or player with Seismic Throw (sneak and punch it with no tool in either hand) while you and it are in water. For a few seconds it is pulled down and loses air every second, even after you let go or throw it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 80` | Ticks the creature is held under at levels 1, 2 and 3. |
| `bubblesByLevel` | `1, 2, 3` | Bubbles of air it loses each second at levels 1, 2 and 3. |
| `sinkSpeed` | `0.15` | Downward speed it is held at. |

### Tidal Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/2-tidal-clap.cce0373ce61c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while you are in water to clap a wave. It knocks the targets in a cone in front of you far back and washes dropped items in the cone toward you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `extraBlocksByLevel` | `2, 3, 4` | Extra blocks of push underwater at levels 1, 2 and 3. |
| `forcePerBlock` | `0.25` | Push added per extra block. |
| `itemPull` | `0.6` | Speed loose items wash back toward you. |
| `maxItems` | `16` | Most items one clap washes back. |

### Breath Taken

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breath Taken" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/3-breath-taken.b07c1ca79c2e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you kill a mob with no tool in either hand while you are in water, your air refills and you get Dolphin's Grace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graceTicksByLevel` | `60, 100, 160` | Ticks of Dolphin's Grace at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Unarmed leading Stealth makes the **Silent Brawler**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#seaborne "Tidal Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#swords "Bladed Brawler")

### Pickpocket Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pickpocket Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab.79cea97b5eb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pickpocket Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab.d4aaada7ecea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) knocks the held item out of a mob that was not targeting you, the item has a chance to go straight into your inventory instead of onto the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.5, 1` | Chance the item goes to your inventory at levels 1, 2 and 3. |

### Nerve Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nerve Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/2-nerve-strike.88089726d9f8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Unbroken Combo, a punch with no tool in either hand on a mob that is not targeting you raises its Slowness by more than one level at once and silences it, so it makes no sound for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsByLevel` | `2, 2, 3` | Slowness steps an unseen hit adds at once at levels 1, 2 and 3. |
| `maxSlownessAmplifier` | `3` | Highest Slowness amplifier the extra steps reach. |
| `slownessTicks` | `60` | Ticks the extra Slowness lasts. |
| `silenceTicks` | `60` | Ticks the mob stays silent. |

### Smoke Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/3-smoke-clap.e599c11341ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoke Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/3-smoke-clap.bbc0e7768120-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while you stand in the smoke cloud left by Phantom Decoy's Shadow Step. You clap a shockwave that knocks back targets in a cone, and a new smoke cloud forms a few blocks ahead, blinding what is inside and hiding players in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `distanceByLevel` | `4, 6, 8` | Blocks ahead the smoke lands at levels 1, 2 and 3. |
| `cloudRadius` | `3` | Radius of the blown cloud in blocks. |
| `cloudPulses` | `8` | Pulses the blown cloud lasts, half a second each. |

## Swords {#swords .pt-4 .pt-md-0}

Unarmed leading Swords makes the **Bladed Brawler**. [Swap lead to Swords](/adapt/mutation-abilities/swords#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#stealth "Silent Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#taming "Wild Brawler")

### Catch Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade.494291b80950-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catch Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade.b2da06c03c54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) knocks a sword out of a mob's hand while your main hand is empty, the sword may land in your hand. Your next sword hit within a few seconds deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.33, 0.66, 1` | Chance the sword lands in your hand at levels 1, 2 and 3. |
| `executeBonus` | `0.5` | Damage bonus of the first hit, as Executioner's Edge at its top level adds. |
| `edgeMillis` | `10000` | Time the execution waits for its hit, in milliseconds. |

### Hand to Hilt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand to Hilt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt.d88fd0bd20b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hand to Hilt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt.e984ddd50741-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Switch to a sword while your Unbroken Combo has stacks to turn them into Tempest Flow stacks (sword-hit stacks that raise your attack speed) at a set rate. The combo ends, but your sword starts at speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `comboPerFlowByLevel` | `2, 1.5, 1` | Combo stacks per Blade Flow stack at levels 1, 2 and 3. |
| `flowWindowMillis` | `4500` | How long the converted Blade Flow stacks last, in milliseconds. |

### Low Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Low Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/3-low-tackle.46b4d1b8f9e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Low Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/3-low-tackle.359d993f21af-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sprint and punch a mob or player with an empty main hand to give it Slowness for a few seconds. A sprinting player you hit also stops sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks of Slowness at levels 1, 2 and 3. |
| `slowAmplifier` | `1` | Slowness amplifier, as Hamstring applies it. |

## Taming {#taming .pt-4 .pt-md-0}

Unarmed leading Taming makes the **Wild Brawler**. [Swap lead to Taming](/adapt/mutation-abilities/taming#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#swords "Bladed Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#tragoul "Sanguine Brawler")

### Pack Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo.8a00e000fa08-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo.92cbab40d983-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while your Unbroken Combo has stacks, each punch with no tool in either hand makes your pets nearby hit harder for a few seconds, more for each stack. From level 2, a punch at high stacks also sends every nearby pet at your target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.04, 0.06, 0.1` | Pet damage added per combo stack at levels 1, 2 and 3. |
| `petRadius` | `8` | Blocks around you pets must be to share the combo. |
| `pounceLevel` | `2` | Level from which a full combo sends the pets at your target. |
| `pounceStacks` | `5` | Combo stacks that send the pets at your target. |
| `windowTicks` | `100` | Ticks one firing keeps the pet bonus working before it fires again. |

### Tossed to the Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tossed to the Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/2-tossed-to-the-pack.627e693dfcba-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you throw a mob or player with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw), your pets nearby attack it, and each pet's first hit on it within a few seconds deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biteBonusByLevel` | `0.3, 0.5, 0.7` | Extra damage of each pet's first bite at levels 1, 2 and 3. |
| `petRadius` | `16` | Blocks around you pets must be to join in. |
| `biteMillis` | `6000` | Time the first bite bonus waits, in milliseconds. |

### Pack Second Wind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Second Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/3-pack-second-wind.0ccf3ee3a7a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Second Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/3-pack-second-wind.7b6c87b0e711-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you kill a mob with no tool in either hand, each hurt pet near you heals a little, on top of what Second Wind (a bare-hand kill restores hunger) gives you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health each pet gets back at levels 1, 2 and 3. |
| `petRadius` | `8` | Blocks around you pets must be to be healed. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Unarmed leading TragOul makes the **Sanguine Brawler**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#taming "Wild Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#architect "Stonewrought Runner")

### Red Haymaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Haymaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker.39f82c1ae25b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Red Haymaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker.f594f6fc6689-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Unbroken Combo's finisher (sneak and punch at full combo stacks) spends blood from Crimson Tide's reservoir (healing past full health, stored as blood), up to a cap, for bonus damage per heart spent. The target then bleeds the same amount again over the next few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerHeartByLevel` | `0.5, 1, 1.5` | Damage each spent heart adds at levels 1, 2 and 3. |
| `heartsByLevel` | `6, 8, 10` | Most hearts one finisher spends at levels 1, 2 and 3. |
| `bleedTicks` | `4` | Seconds the bleed lasts; the same damage again is split over them. |

### Still Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood.267f32c99212-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood.6563da265385-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat), each second adds blood to Crimson Tide's reservoir, the store that healing past full health fills and other abilities spend.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `heartsByLevel` | `0.5, 1, 1.5` | Hearts of blood each pulse stores at levels 1, 2 and 3. |

### Plague Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/3-plague-clap.cb4dfbb169bb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while a target in front of you has Poison or Wither. You clap a shockwave that knocks back the targets in a cone, and each of them gets that effect at the same level for a share of the longest time left on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the remaining Poison or Wither time spread at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Unarmed's Fuel takes 1 point of hunger. The settings are in `adaptations/adapt/unarmed/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `hunger` | `1` | Hunger points taken per use. |

## See also

[← TragOul](/adapt/mutation-abilities/tragoul) · [All mutations](/adapt/mutation-abilities) · [Agility →](/adapt/mutation-abilities/agility)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Unarmed upgrades](/adapt/upgrades/unarmed). Skill: [Unarmed](/adapt/33-skill-unarmed).
