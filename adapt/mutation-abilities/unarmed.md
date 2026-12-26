---
title: "Mutation Abilities - Unarmed"
description: "The abilities of every mutation Unarmed leads"
published: true
date: 2026-12-23T18:48:43.000Z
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

### Updraft Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Updraft Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles.570b482cc463-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Updraft Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles.aebe4f06acf0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Updraft Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles-pack.c70f923cf00f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Updraft Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles-pack.71efb50c038d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Updraft Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles-plain.7eae28f0765d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Updraft Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-updraft-knuckles-plain.813811a17ab4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Punches you land in the air hold you up and give back Skyrunner charges, so a fight can stay off the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftTicksByLevel` | `12, 16, 20` | Ticks each airborne hit holds you up at levels 1, 2 and 3. |
| `gravityCut` | `0.7` | Share of gravity taken off while you hang. |
| `targetLiftByLevel` | `0.35, 0.45, 0.55` | Upward speed given to an airborne mob you hit at levels 1, 2 and 3. |
| `hitsPerChargeByLevel` | `2, 2, 1` | Airborne hits per Skyrunner charge given back at levels 1, 2 and 3. |
| `airBudgetMillisByLevel` | `3000, 4000, 5000` | Time off the ground the effects work for at levels 1, 2 and 3, in milliseconds. |
| `maxLiftsPerTarget` | `3` | Most times one mob is lifted per airtime. |

### Hook Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hook Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide.b8ef32d7bc64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hook Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide.c759d180f420-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hook Slide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide-pack.1404fba5fba9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hook Slide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide-pack.60dafb00e867-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hook Slide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide-plain.2f236418a67c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hook Slide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-hook-slide-plain.8aafea7f7cb7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream) and [Titan Fists](/adapt/upgrades/unarmed#titan-fists-upgraded-unarmed-titan-fists).

A Slipstream slide into a creature sweeps it off its feet with a sprint punch. From level 2 it ends in your grip, ready to throw.

How to use: Slide into a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `1.2` | Blocks from your feet a creature is swept, in blocks. |
| `footHeight` | `0.6` | Most height between your feet and a creature's feet for the slide to reach it, in blocks. |
| `downTicksByLevel` | `20, 30, 40` | Ticks a mob stays knocked down at levels 1, 2 and 3. |
| `tripsByLevel` | `1, 1, 3` | Creatures one slide trips at levels 1, 2 and 3. |
| `grabLevel` | `2` | Level from which the first creature ends the slide in Seismic Throw's grip. |
| `maxSweepTicks` | `30` | Ticks of a slide that can trip, at most. |
| `playerSlowTicks` | `15` | Ticks a tripped player stays slowed. |
| `playerSlowAmplifier` | `1` | Slowness amplifier on a tripped player; 1 is Slowness II. |
| `mobSlowAmplifier` | `3` | Slowness amplifier on a mob a daze cannot hold; 3 is Slowness IV. |

### Running Count

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count.91a00fa773e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count.3bb78d012ec6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Count, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count-pack.a05355f82b3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Count, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count-pack.df1ae0cb9fe6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Count, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count-plain.3327198a7efe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Count, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-running-count-plain.adbef2f3d1f0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

Wall jumps, air dashes, slides and dodged arrows add Unbroken Combo stacks and keep the combo alive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `3, 5, 7` | Most combo stacks moves can build at levels 1, 2 and 3. |
| `belowMax` | `3` | Stacks below Unbroken Combo's maximum that moves always stop at. |
| `intervalMillisByLevel` | `500, 400, 300` | Least time between two move stacks at levels 1, 2 and 3, in milliseconds. |
| `dodgeStacks` | `2` | Stacks a dodged projectile adds. |
| `foeRange` | `12` | Blocks within which a hostile mob or a player you may hurt must be for a move to count. |
| `minTravel` | `2` | Blocks of ground a movement must cover since the last move stack. |

## Architect {#architect .pt-4 .pt-md-0}

Unarmed leading Architect makes the **Stonewrought Brawler**. [Swap lead to Architect](/adapt/mutation-abilities/architect#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#agility "Fleet Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#axes "Cleaving Brawler")

### Brick Ring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring.d7a6036685e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brick Ring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring.d241fe5c4581-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brick Ring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring-pack.15b2d9b4896e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brick Ring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring-pack.07e564bc7372-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brick Ring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring-plain.db7023f32551-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brick Ring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-brick-ring-plain.9f0c68ec8d89-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 45 s, 40 s, 35 s at levels 1, 2 and 3.

Raise a ring of tinted glass around you and the creature you look at. Nothing inside gets out, nothing outside gets in.

How to use: Right-click the air with empty hands at a creature; sneak to ring yourself.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 40000, 35000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Ring radius at levels 1, 2 and 3, in blocks. |
| `height` | `3` | Ring height in blocks. |
| `secondsByLevel` | `8, 10, 12` | How long the ring stands at levels 1, 2 and 3, in seconds. |
| `targetRange` | `8` | How far the creature you look at may be, in blocks. |
| `aimWidth` | `0.3` | Width of the look ray that finds the creature, in blocks. |
| `insideMargin` | `1.5` | Blocks inside the ring kept between its edge and you and the creature, when they stand farther apart than the radius allows. |
| `reachMargin` | `1` | Blocks past the radius from which a player can still punch a ring block out. |
| `playerGap` | `1` | Blocks of ring left open round other players. |
| `buildBlocksPerTick` | `64` | Most ring blocks placed in one tick. |
| `riseTicks` | `4` | Ticks the rising glass takes to sweep round the ring in the effect. |
| `snapUp` | `2` | Blocks above the center a ring column may stand. |
| `snapDown` | `4` | Blocks below the center a ring column may stand. |

### Backstop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Backstop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop.a27d3884016c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Backstop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop.60603c1f397a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Backstop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop-pack.cf26d29f0145-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Backstop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop-pack.fe16c2f1c933-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Backstop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop-plain.abfbf66edb4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Backstop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-backstop-plain.3f154c90f23c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 7 s, 6 s at levels 1, 2 and 3.

Your clap raises a glass wall behind the creature in front of you. It stops arrows, and your punches slam creatures into it.

How to use: Sneak and punch the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 7000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 5, 7` | Wall width at levels 1, 2 and 3, in blocks. |
| `height` | `3` | Wall height in blocks. |
| `secondsByLevel` | `6, 8, 10` | How long the wall stands at levels 1, 2 and 3, in seconds. |
| `behind` | `1` | Blocks behind the creature's back the wall rises. |
| `fallbackDistance` | `3` | Blocks ahead the wall rises when no creature is in front. |
| `playerGap` | `1` | Blocks of wall left open round other players. |
| `snapUp` | `2` | Blocks above the spot a wall column may stand. |
| `snapDown` | `4` | Blocks below the spot a wall column may stand. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

### Hard Walls

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hard Walls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls.261c863bcc1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hard Walls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls.7868b680ca53-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hard Walls, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls-pack.4cf630a03400-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hard Walls, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls-pack.e550b19a2ebe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hard Walls, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls-plain.9912bc40649f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hard Walls, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-hard-walls-plain.6f79fdbea983-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A creature you knock into a built block or one of your glass walls takes a crushing impact and reels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perSpeed` | `2.5` | Impact damage per block per tick of the creature's speed when it hits. |
| `minByLevel` | `5, 7, 9` | Least impact damage at levels 1, 2 and 3. |
| `maxByLevel` | `10, 14, 18` | Most impact damage at levels 1, 2 and 3. |
| `dazeTicksByLevel` | `30, 40, 50` | Ticks the creature stays dazed at levels 1, 2 and 3. |
| `slownessAmplifier` | `3` | Slowness amplifier of the daze on mobs; 3 is Slowness IV. |
| `weaknessAmplifier` | `1` | Weakness amplifier of the daze on mobs; 1 is Weakness II. |
| `playerSlownessAmplifier` | `1` | Slowness amplifier of the daze on players; 1 is Slowness II. |
| `spacingMillis` | `1500` | Milliseconds before the same creature can take the impact again. |
| `playerScale` | `0.5` | Share of the impact damage players take. |
| `followTicks` | `30` | Ticks a creature is followed after you send it flying. |
| `minSpeed` | `0.3` | Least speed, in blocks per tick, that counts as hitting the wall. |

## Axes {#axes .pt-4 .pt-md-0}

Unarmed leading Axes makes the **Cleaving Brawler**. [Swap lead to Axes](/adapt/mutation-abilities/axes#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#architect "Stonewrought Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#blocking "Shielded Brawler")

### Knife-Hand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knife-Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand.8e9ac05ba7a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knife-Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand.cbaac0c3f9bd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knife-Hand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand-pack.201c93c229bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Knife-Hand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand-pack.4679dc6464a9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knife-Hand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand-plain.a54058c00d6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Knife-Hand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knife-hand-plain.3328084474b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Your punches count as axe hits for Sundering Cleave: they shred armor and cleave the creatures beside your target.

How to use: Punch a creature with empty hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.5, 0.6` | Share of the punch each cleaved creature takes at levels 1, 2 and 3, before attack strength. |
| `capByLevel` | `4, 6, 8` | Most creatures one cleave strikes at levels 1, 2 and 3. |
| `cleaveSpacingMillis` | `500` | Least time between two cleaves from one player, in milliseconds. |
| `playerShare` | `0.5` | Share of the cleave damage players caught in the arc take. |

### Bark Plunder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Plunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder.b6ac40d785c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bark Plunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder.8b5899eb2963-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bark Plunder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder-pack.4ea5411b2ec2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bark Plunder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder-pack.9e9334b8117d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bark Plunder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder-plain.5f7c9b352557-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bark Plunder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-bark-plunder-plain.7d47438ee7da-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Armor you strip from creatures with your fists is yours for the fight. It fades soon after you stop hitting.

How to use: Punch an armored creature with empty hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perHitByLevel` | `1, 1.5, 2` | Armor points one bare-hand hit takes at levels 1, 2 and 3. |
| `capByLevel` | `6, 9, 12` | Most armor points you hold at levels 1, 2 and 3. |
| `perTargetCapByLevel` | `6, 9, 12` | Most armor points one creature loses to you while its strip lasts, at levels 1, 2 and 3. |
| `playerScale` | `0.5` | Share of the take and the per-target cap that applies to players. |
| `stripMillis` | `6000` | Milliseconds a target's armor stays taken after your last hit on it. |
| `holdMillis` | `4000` | Milliseconds without a gain before your plunder starts to fade. |
| `decayPerSecond` | `1` | Armor points your plunder loses each second once it fades. |

### Chopping Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chopping Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block.a7742608b590-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chopping Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block.e4313bc4510d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chopping Block, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block-pack.ecd1938d2ab1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Chopping Block, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block-pack.0fe73ed63a5d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chopping Block, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block-plain.e78652e89684-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Chopping Block, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-chopping-block-plain.c61a7a811620-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Seismic Throw](/adapt/upgrades/unarmed#seismic-throw-upgraded-unarmed-seismic-throw).

A creature you throw splits the ground where it lands. Everything on the crack is cut, thrown up and fully shredded.

How to use: Throw a creature with Seismic Throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `6, 8, 10` | Blocks the crack runs on from the landing at levels 1, 2 and 3. |
| `width` | `1.5` | Width of the crack in blocks. |
| `damageByLevel` | `6, 8, 10` | Damage to each creature on the crack at levels 1, 2 and 3, before Worldsplitter's multiplier. |
| `lift` | `0.6` | Upward speed given to creatures on the crack, in blocks per tick. |
| `fullShredMillis` | `6000` | Milliseconds the full shred lasts. |
| `fullShredBonus` | `0.15` | Extra share of damage your bare-hand hits deal to a creature you fully shredded. |
| `playerStacks` | `2` | Shred stacks a player on the crack takes instead of the full shred. |
| `heightReach` | `1.5` | Most blocks above or below the landing a creature may stand and still be on the crack. |
| `maxFlightTicks` | `60` | Longest a thrown creature is watched for its landing, in ticks. |

## Blocking {#blocking .pt-4 .pt-md-0}

Unarmed leading Blocking makes the **Shielded Brawler**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#axes "Cleaving Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#brewing "Distilled Brawler")

### Iron Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard.d7f917bd06e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard.42c85df0b217-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard-pack.a9c226ed7ebd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard-pack.5539da4b0129-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard-plain.5933350df415-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/1-iron-guard-plain.bc836e73de03-observer.webm" muted loop playsinline controls preload="none"></video>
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

### Turning Palm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Turning Palm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm.eb096132a07d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Turning Palm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm.76acd6149a1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Turning Palm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm-pack.ba1b58d61874-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Turning Palm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm-pack.51c0d67c704b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Turning Palm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm-plain.67244d5768cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Turning Palm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/2-turning-palm-plain.052790a22ba6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Your clap turns every arrow, trident and fireball in front of you back at whoever fired it. Archers in front of you lose their bows for a few seconds.

How to use: Sneak and punch the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reflectShareWithoutMirror` | `1` | Share of a turned shot's damage when you do not have Mirror Guard. |
| `playerShotShare` | `0.5` | Extra share applied to a shot a player fired, on top of the damage share. |
| `guardDownSecondsByLevel` | `3, 4, 5` | Seconds a mob's bow stays out of its hand at levels 1, 2 and 3. |
| `playerShieldLockSecondsByLevel` | `1, 1.5, 2` | Seconds a player's shield is locked after a turned shot strikes them at levels 1, 2 and 3. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

### Loaded Palms

<div class="adapt-demo">
<video aria-label="First-person demonstration of Loaded Palms" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms.144ff84814ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Loaded Palms" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms.667159ba16f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Loaded Palms, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms-pack.53ecfabbc6e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Loaded Palms, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms-pack.3e7e94c427a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Loaded Palms, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms-plain.aacbd3407562-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Loaded Palms, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-loaded-palms-plain.12b44003e7b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

An Iron Guard parry adds combo stacks and readies your finisher. A finisher soon after hits with the damage you caught.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacks` | `3` | Unbroken Combo stacks one parry adds. |
| `windowMillis` | `3000` | Time after a parry the finisher still returns the caught damage, in milliseconds. |
| `multiplierByLevel` | `1, 1.5, 2` | Share of the caught damage the finisher returns at levels 1, 2 and 3. |
| `storedCap` | `20` | Most damage one parry stores, before the multiplier. |
| `resetSpacingMillis` | `8000` | Least time between two finisher resets from parried mobs, in milliseconds. |
| `playerScale` | `0.5` | Share of the returned damage dealt to players. |
| `knockdownTicks` | `20` | Ticks the target is knocked down. |
| `playerSlowAmplifier` | `1` | Slowness amplifier on a knocked down player; 1 is Slowness II. |
| `mobSlowAmplifier` | `3` | Slowness amplifier on a mob a daze cannot hold; 3 is Slowness IV. |

## Brewing {#brewing .pt-4 .pt-md-0}

Unarmed leading Brewing makes the **Distilled Brawler**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#blocking "Shielded Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#chronos "Timeless Brawler")

### Stolen Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic.959728e0e2fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stolen Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic.072145406191-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stolen Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic-pack.a7707481fb32-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stolen Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic-pack.2b6422325119-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stolen Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic-plain.87729e1ef973-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stolen Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic-plain.c297a687c43d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 11 s, 7 s at levels 1, 2 and 3.

A sprint punch rips one effect off the target. A buff is stolen as it is; Slowness, Poison, Mining Fatigue or Blindness is brewed into its opposite at level I, so the combo's Slowness becomes Speed. Lingering Brew stretches both.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 11000, 7000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxTicksByLevel` | `600, 900, 1200` | Most ticks of the effect you take at levels 1, 2 and 3. |
| `brewedTicksByLevel` | `160, 260, 400` | Ticks of the brewed opposite you get at levels 1, 2 and 3, whatever the target carried. |

### Still Water

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water.29a6575843db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water.f1e73e004e20-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Still Water, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water-pack.b3df6ceeedd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Still Water, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water-pack.c3a1204dbcd2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Still Water, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water-plain.bb78fef96fff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Still Water, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water-plain.c6f09cac6609-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation).

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat), harmful effects on you, such as Poison, Wither or Slowness, run out faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decayByLevel` | `2, 3, 4` | How many times as fast harmful effects run out at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |

### Gust Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/3-gust-dose.c7a8f37626ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gust Dose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/3-gust-dose-pack.adddd5b14ee1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gust Dose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/3-gust-dose-plain.cc1ca8732f93-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap blows your last harmful splash potion, or a lingering cloud, forward along its cone. Mobs it throws carry the potion's lasting effect for a few seconds.

How to use: Sneak and punch the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `effectTicksByLevel` | `100, 160, 240` | Ticks of the potion's effect thrown creatures carry at levels 1, 2 and 3. |
| `blowBlocks` | `4` | Blocks the clap blows the cloud forward. |
| `splashWindowMillis` | `8000` | How long a splash potion you threw stays ready for the clap, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

## Chronos {#chronos .pt-4 .pt-md-0}

Unarmed leading Chronos makes the **Timeless Brawler**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#brewing "Distilled Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#crafting "Forged Brawler")

### Echo Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles.1aee4d29c1de-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles.db8e72edd37a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles-pack.5a84e7ea3140-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles-pack.40660fe6b8eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles-plain.277cf04861b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles-plain.180cf88315c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

Every combo punch echoes a second later, striking again for part of the damage. The echo slows your target and keeps the combo alive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoShareByLevel` | `0.3, 0.4, 0.5` | Share of the punch's damage the echo deals at levels 1, 2 and 3. |
| `everyPunches` | `1` | Every how many combo stacks a punch echoes. |
| `delayTicks` | `20` | Ticks after the punch the echo lands. |
| `slowTicks` | `40` | Ticks of Slowness the echo adds, as Aberrant Touch does. |

### Hung Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hung Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw.f08a46f6350d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hung Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw.16569bfd5bc8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hung Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw-pack.7c1d2d2472bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hung Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw-pack.ac466bea8797-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hung Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw-plain.52587d1f3924-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hung Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw-plain.7afb4f4de66a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) stops at the top of its arc and hangs in the air for a moment before it drops. You can keep hitting it while it hangs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the creature hangs at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for the top of its arc, in ticks. |

### Quiet Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours.c62de408763a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours.5f49efa83bc3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiet Hours, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours-pack.b482e54e4f9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quiet Hours, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours-pack.88fa4ad9a068-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiet Hours, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours-plain.2b78228a9e84-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quiet Hours, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours-plain.5c4f8c32e704-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation).

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat), the cooldown of Second Chance's rewind runs down faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `2, 2.5, 3` | How many times as fast the cooldown runs at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |

## Crafting {#crafting .pt-4 .pt-md-0}

Unarmed leading Crafting makes the **Forged Brawler**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#chronos "Timeless Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#discovery "Wayfaring Brawler")

### Scrap Temper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper.9d7b7bc240c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scrap Temper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper.ece200730c7f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scrap Temper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper-pack.a0feee25c463-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Scrap Temper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper-pack.122e4edba14b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scrap Temper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper-plain.5d8d5a73c388-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Scrap Temper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-scrap-temper-plain.46a9324aa8fa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Break down weapons, tools and armor into Temper. Your punches burn it for extra damage that bites through armor.

How to use: Sneak and press swap-hands twice with the item in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `64, 128, 192` | Most Temper you can hold at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Damage one Temper adds to a bare-hand hit at levels 1, 2 and 3. |
| `armorCutByLevel` | `0.25, 0.35, 0.5` | Share of the target's armor a Temper hit ignores at levels 1, 2 and 3. |
| `temperByTier` | `2, 3, 4, 6, 10` | Temper one piece gives by material tier: leather, wood and gold; stone and chainmail; iron and copper; diamond; netherite. |
| `perEnchantLevel` | `1` | Temper added for each enchantment level on the broken piece. |
| `spendPerPunch` | `1` | Temper one punch spends. |
| `confirmMillis` | `2000` | Milliseconds the second press has to follow the first. |
| `playerScale` | `0.5` | Share of the damage bonus and the armor bite that works on players. |

### Stripped for Parts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stripped for Parts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts.4ed6ca4f5047-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stripped for Parts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts.f47783e6b811-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stripped for Parts, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts-pack.d8022cd5d4ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stripped for Parts, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts-pack.89d0a4a9ab5d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stripped for Parts, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts-plain.1edbaeaecb9b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stripped for Parts, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-stripped-for-parts-plain.775d3821f10f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Seismic Throw](/adapt/upgrades/unarmed#seismic-throw-upgraded-unarmed-seismic-throw).

A mob you throw or finish loses its armor and weapon. The pieces hit everything near it and feed your Temper.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Blocks around the mob the shrapnel reaches at levels 1, 2 and 3. |
| `shrapnelByTier` | `2, 3, 4, 6, 8` | Shrapnel damage one piece deals by material tier: leather, wood and gold; stone and chainmail; iron and copper; diamond; netherite. |
| `temperShareByLevel` | `0.5, 1, 1` | Share of each piece's Scrap Temper value you keep at levels 1, 2 and 3. |
| `maxFlightTicks` | `100` | Most ticks a thrown mob is watched for its landing. |

### Tailored Fit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tailored Fit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit.3b3d6ecc8c10-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tailored Fit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit.a027260868a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tailored Fit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit-pack.ee005ee4cff7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tailored Fit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit-pack.8b2a73acefc4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tailored Fit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit-plain.924b283faa4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tailored Fit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-tailored-fit-plain.5a0a49bd006d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Titan Fists](/adapt/upgrades/unarmed#titan-fists-upgraded-unarmed-titan-fists).

Armor you crafted or smithed yourself counts as no armor for Titan Fists. Higher levels cover heavier armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `firstLevelTiers` | `"leather", "chainmail", "golden"` | Armor materials your own work counts as no armor from the first level. |
| `secondLevelTiers` | `"iron", "copper", "turtle"` | Armor materials added at the second level. |
| `thirdLevelTiers` | `"diamond", "netherite"` | Armor materials added at the third level. |
| `cueGapTicks` | `20` | Ticks between two seam glints for one player. |

## Discovery {#discovery .pt-4 .pt-md-0}

Unarmed leading Discovery makes the **Wayfaring Brawler**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#crafting "Forged Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#enchanting "Runic Brawler")

### Knocking Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knocking Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/1-knocking-fist.5a0cf041a614-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knocking Fist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/1-knocking-fist-pack.a48c72df5745-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knocking Fist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/1-knocking-fist-plain.ae2be9d8f476-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s, 4 s, 3 s at levels 1, 2 and 3.

Punch stone, deepslate, andesite, diorite, granite or tuff with an empty main hand to sound out the rock behind it. Chests, spawners and the first open cave along your line of sight sparkle for you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `8, 12, 16` | Blocks behind the punched face the knock reaches at levels 1, 2 and 3. |
| `glowPulses` | `3` | Seconds a find glows. |
| `maxFinds` | `8` | Most finds one knock shows. |

### Still Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass.3e3ce17a4064-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass.9a6cee473429-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Still Compass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass-pack.13b3478a9803-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Still Compass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass-pack.9b8dd0860277-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Still Compass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass-plain.b61295261a67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Still Compass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/2-still-compass-plain.85db20de989b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation).

Passive: when you start to Meditate (sneak and stand still with both hands empty, out of combat), your chat lists every structure within range, each with its direction and distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `96, 144, 192` | Blocks around you the listing reaches at levels 1, 2 and 3. |
| `searchStepsPerSecond` | `10` | Search steps run each second. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |

### Sifting Fists

<div class="adapt-demo">
<video aria-label="Sifting Fists turns sand into bricks on a successful sift and leaves sand on a miss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists.c4510b1cd351-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sifting Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists.6667f5ea82dc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Sifting Fists turns sand into bricks on a successful sift and leaves sand on a miss, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists-pack.63e80628fe7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sifting Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists-pack.82ac08428b1a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Sifting Fists turns sand into bricks on a successful sift and leaves sand on a miss, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists-plain.87a1455f5f55-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sifting Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists-plain.bf67d848afcc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Break naturally generated gravel, sand, red sand, dirt, coarse dirt or rooted dirt with an empty main hand. On a successful sift, one or two bricks, clay balls, bones, flint, string or coal replace the normal drop. A missed sift leaves the drop unchanged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance per block at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Unarmed leading Enchanting makes the **Runic Brawler**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#discovery "Wayfaring Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#excavation "Earthen Brawler")

### Stripping Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stripping Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow.3501da0d040e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stripping Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow.6c5282537609-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stripping Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow-pack.18804d088070-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stripping Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow-pack.0235090633b8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stripping Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow-plain.5f4cf0b65fce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stripping Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow-plain.55858d1227c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

Unbroken Combo's finisher strips experience out of a mob. It drops a few points at the mob's feet, once per mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experienceByLevel` | `5, 10, 15` | Experience points the finisher strips out of a mob at levels 1, 2 and 3. |

### Knockout Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knockout Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore.e1541cb91046-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knockout Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore.0e25a63a175b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knockout Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore-pack.bcda6c451d9b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Knockout Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore-pack.6b1cf9cad6cc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knockout Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore-plain.43a50ca20495-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Knockout Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore-plain.8c5384ab7aaf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A bare-hand knockout feeds the enchantments on your armor. Each enchanted piece you wear mends a little.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `4, 8, 12` | Durability each enchanted armor piece mends per kill at levels 1, 2 and 3. |

### Unwritten Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unwritten Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip.eeb3c2d5f75d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unwritten Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip.7895f83de579-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unwritten Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip-pack.6922b0d1dbeb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unwritten Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip-pack.299f7343d5f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unwritten Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip-plain.75238b56d354-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unwritten Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip-plain.a4b4f4c187a8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

At a high Unbroken Combo, your bare hands hit harder for every experience level you carry unspent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `4, 3, 2` | Combo stacks the combo must already hold at levels 1, 2 and 3. |
| `damagePerLevelByLevel` | `0.03, 0.04, 0.05` | Damage each carried experience level adds at levels 1, 2 and 3. |
| `maxBonusByLevel` | `1, 1.25, 1.5` | Most damage one punch gains at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Unarmed leading Excavation makes the **Earthen Brawler**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#enchanting "Runic Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#golemancy "Clockwork Brawler")

### Earth Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earth Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap.01efaf5995b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earth Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap.33cb802c933a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earth Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap-pack.cc33d473d96e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earth Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap-pack.fc154783d440-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earth Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap-plain.52c94d4dea9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earth Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap-plain.806da060c2e7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

Digging soft ground stores Earth. Your clap hurls 6 Earth as clods that hit everything in front of you.

How to use: Sneak and punch the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `earthPerBlock` | `1` | Earth stored per natural soft block dug. |
| `perClap` | `6` | Earth one clap spends. |
| `capByLevel` | `64, 96, 128` | Most Earth stored at levels 1, 2 and 3. |
| `damageByLevel` | `6, 8, 10` | Damage to each creature the clap hits at levels 1, 2 and 3. |
| `maxTargetsByLevel` | `6, 8, 10` | Most creatures one clap hits at levels 1, 2 and 3. |
| `slowMillis` | `2000` | Milliseconds the slowness on a hit creature lasts. |
| `slowAmplifier` | `1` | Slowness amplifier on a hit creature; 1 is Slowness II. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

### Six Feet Under

<div class="adapt-demo">
<video aria-label="First-person demonstration of Six Feet Under" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under.34760d7e5075-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Six Feet Under" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under.d66de6ea4015-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Six Feet Under, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under-pack.8d456522a76d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Six Feet Under, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under-pack.6d6ea1d04f89-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Six Feet Under, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under-plain.039bf896a7bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Six Feet Under, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-six-feet-under-plain.6b2442457a32-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Seismic Throw](/adapt/upgrades/unarmed#seismic-throw-upgraded-unarmed-seismic-throw).

A wounded creature you throw is buried where it lands and dies. A healthier one is stuck in the ground for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thresholdByLevel` | `0.2, 0.3, 0.4` | Health share at or under which a landing buries the creature, at levels 1, 2 and 3. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks a healthier creature is stuck in the ground at levels 1, 2 and 3. |
| `playerRootTicks` | `10` | Ticks a thrown player is held. |
| `playerSlowAmplifier` | `6` | Slowness amplifier that holds a player, or a mob the root cannot take. |
| `overkill` | `25` | Times the creature's health the burying blow deals, so armor cannot stop it. |
| `maxFlightTicks` | `60` | Longest a thrown creature is watched for its landing, in ticks. |

### Sod Skin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sod Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin.54ecf75b3ca5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sod Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin.35c77a2c7fec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sod Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin-pack.a55e05ce6941-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sod Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin-pack.0a64120ab127-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sod Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin-plain.53207b394320-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sod Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-sod-skin-plain.cee4c5c01656-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 0.5 s.

Hits on you spend stored Earth to land softer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `500, 500, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorbByLevel` | `0.3, 0.4, 0.5` | Share of a hit absorbed at levels 1, 2 and 3. |
| `damagePerEarth` | `2` | Damage one Earth absorbs. |
| `minDamage` | `2` | Smallest hit, after armor, that spends Earth. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Unarmed leading Golemancy makes the **Clockwork Brawler**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#excavation "Earthen Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#herbalism "Verdant Brawler")

### Golem Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch.04d9c8e480cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch.3fdc50bd07e9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch-pack.dc14afe64c76-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch-pack.75e12f05ec33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch-plain.ac1a2608212b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-golem-catch-plain.cbe7ebd93146-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Seismic Throw](/adapt/upgrades/unarmed#seismic-throw-upgraded-unarmed-seismic-throw).

A creature you throw with Seismic Throw curves to your nearest combat golem, which catches it, holds it for a moment and slams it down. The slam sets off Seismic Throw's landing shockwave at the golem and adds 2 combo stacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | Blocks around you a combat golem must be within to catch a throw, at levels 1, 2 and 3. |
| `slamByLevel` | `1, 1.5, 2` | Share of the golem's attack the slam deals at levels 1, 2 and 3. |
| `steer` | `0.35` | Most radians per tick the flight bends toward the golem. |
| `catchRadius` | `1.5` | Blocks across from the golem the creature must come to be caught. |
| `catchReach` | `3` | Blocks above or below the golem the creature may pass and still be caught. |
| `holdTicks` | `12` | Ticks the golem holds the caught creature before the slam. |
| `stacks` | `2` | Combo stacks the slam adds to you. |
| `waveScale` | `1` | Size of Seismic Throw's landing wave at the golem, as a share of its normal radius and damage. |
| `maxFlightTicks` | `40` | Longest a throw is steered, in ticks. |
| `fallbackAttack` | `15` | Attack used when the golem's attack cannot be read. |

### Squad Finisher

<div class="adapt-demo">
<video aria-label="First-person demonstration of Squad Finisher" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher.65af1c7e7f67-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Squad Finisher" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher.f532dc107a25-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Squad Finisher, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher-pack.598754443843-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Squad Finisher, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher-pack.d8e44a42a269-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Squad Finisher, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher-plain.79c832f082ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Squad Finisher, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-squad-finisher-plain.b35204a7b394-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

Your Unbroken Combo finisher makes every combat golem of yours nearby slam the creature it is fighting, or your target, at the same moment, weakening and slowing it. Each golem hit on a creature adds a combo stack to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slamByLevel` | `1.5, 2, 2.5` | Share of each golem's attack its slam deals at levels 1, 2 and 3. |
| `golemCap` | `4` | Most golems that slam on one finisher. |
| `range` | `16` | Blocks around you golems must be within to slam, and the farthest a golem's own target may be from it. |
| `playerScale` | `0.5` | Share of the slam a player takes where player fighting is allowed. |
| `weaknessMaxAmplifier` | `1` | Highest Weakness amplifier a slam leaves; 0 is Weakness I. |
| `weaknessTicks` | `100` | Weakness duration after a slam, in ticks. |
| `slownessMaxAmplifier` | `2` | Highest Slowness amplifier a slam leaves; 0 is Slowness I. |
| `slownessTicks` | `60` | Slowness duration after a slam, in ticks. |
| `fallbackAttack` | `15` | Attack used when a golem's attack cannot be read. |

### Golem Toss

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Toss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss.4fb0f509c186-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Toss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss.616856c909b6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Toss, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss-pack.1e372b27ec4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Toss, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss-pack.7ef76fa92186-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Toss, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss-plain.ccf9df01bfa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Toss, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/3-golem-toss-plain.195cd940225f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Lift your own golem and throw it. It lands with a quake that hurts and flings every creature around it, takes no fall damage and gets straight back to work.

How to use: Sneak and right-click your golem with empty hands, then stop sneaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Blocks around the landing the quake reaches at levels 1, 2 and 3. |
| `factorByLevel` | `1, 1.25, 1.5` | Share of the golem's attack the quake deals at levels 1, 2 and 3. |
| `maxMassByLevel` | `520, 640, 760` | Heaviest golem the lift can hold at levels 1, 2 and 3, where real holds exist; an iron golem weighs about 465. |
| `lift` | `0.6` | Upward speed the quake gives creatures it hits, players excepted. |
| `force` | `1.4` | Throw force. |
| `upward` | `0.4` | Upward part of the throw. |
| `holdTicks` | `100` | Ticks the golem can be held before it is dropped. |
| `carryLift` | `0.3` | Blocks above your head the golem rides, where real holds do not exist. |
| `safeMillis` | `6000` | Time the golem takes no fall damage after a lift or throw, in milliseconds. |
| `maxFlightTicks` | `40` | Longest the throw is followed, in ticks, where real holds do not exist. |
| `fallbackAttack` | `15` | Attack used when the golem's attack cannot be read. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Unarmed leading Herbalism makes the **Verdant Brawler**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#golemancy "Clockwork Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#hunter "Feral Brawler")

### Thresher's Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thresher's Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/1-threshers-fist.cbe907427d19-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thresher's Fist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/1-threshers-fist-pack.8e32151e4348-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thresher's Fist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/1-threshers-fist-plain.5bcf0eaf3eb0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Punch a ripe crop bare-handed to reap a patch around it, replant from the drops and keep your combo. At full rank one blow covers a nine by nine field.

How to use: Punch a ripe crop with an empty hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsByLevel` | `1, 25, 81` | Crops one punch harvests at levels 1, 2 and 3. |

### Field Snack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack.eb8fcbd6c87a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack.099b115f3d0e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Snack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack-pack.d8fc67704ee4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Snack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack-pack.b4c62de36166-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Snack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack-plain.2c2d617269b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Snack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack-plain.6df9088ab35e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you kill a mob with no tool in either hand while you are not full, you eat one crop from your inventory, such as a carrot, potato or wheat, for extra hunger points. This comes on top of what Second Wind (a bare-hand kill restores hunger) gives.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodByLevel` | `4, 6, 8` | Extra food the eaten crop gives at levels 1, 2 and 3. |

### Snaring Finish

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snaring Finish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish.1fe8fe0c1787-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snaring Finish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish.2b6f9abd11c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snaring Finish, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish-pack.be1bbcd17874-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snaring Finish, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish-pack.21a629454bc2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snaring Finish, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish-plain.ed68ebb1a4a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snaring Finish, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish-plain.18ff12ffbefd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 7 s, 5.5 s, 4 s at levels 1, 2 and 3.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) hits a target standing on a grass block, a cobweb grows at its feet and holds it there for a moment, then disappears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 5500, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the cobweb holds at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

Unarmed leading Hunter makes the **Feral Brawler**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#herbalism "Verdant Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#kinetics "Kinetic Brawler")

### Ground and Pound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground and Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound.14603b2ee8b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground and Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound.bc26f4ff1ea2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ground and Pound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound-pack.2aad99ef88f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ground and Pound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound-pack.d03a2d863f72-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ground and Pound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound-plain.6c07f8018a5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ground and Pound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound-plain.7d3e9f3721b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) is marked where it lands. Your next punch on it within a few seconds deals bonus damage, and from level 2 it glows for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Predator Focus stacks the landing gives at levels 1, 2 and 3. |
| `perStackBonus` | `0.07` | Damage each stack adds, as Predator Focus ramps. |
| `markMillis` | `5000` | Time the stacks wait for your punch, in milliseconds. |
| `trailLevel` | `2` | Level from which the landing also starts a Blood Trail. |
| `trailTicks` | `200` | Ticks the Blood Trail marks the mob. |
| `maxFlightTicks` | `60` | Longest a thrown mob is watched for its landing, in ticks. |

### Wounded Calm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Calm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm.0730a5469c37-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wounded Calm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm.fc419d594923-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wounded Calm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm-pack.fa4d40ed6f25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wounded Calm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm-pack.06a91b6ffb1d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wounded Calm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm-plain.e8309843b8e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wounded Calm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm-plain.1df2223b4b2b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation).

Meditate in sight of a hostile mob to build absorption faster before a fight. Below half health the same bonus works anywhere.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `alertRadius` | `10` | Radius in blocks for sensing a visible threat during meditation. |
| `speedByLevel` | `1.5, 2, 2.5` | How many times as fast Meditation builds absorption when hurt, at levels 1, 2 and 3. |
| `meditationGain` | `0.5` | Absorption Meditation builds per second on its own, which this multiplies. |
| `woundedShare` | `0.5` | Share of your maximum health below which you count as hurt. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |

### Snatched Weapon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snatched Weapon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon.f6315b0e9009-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snatched Weapon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon.67795e8c8f1c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snatched Weapon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon-pack.809388f613b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snatched Weapon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon-pack.c9bc04ecaca1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snatched Weapon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon-plain.9b12c50d8f24-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snatched Weapon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon-plain.677cae598dd2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Unbroken Combo's finisher (sneak and punch at full combo stacks) knocks an item out of a mob's hand, the item goes into your inventory. When that mob dies, it has a chance to drop an extra item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRollByLevel` | `0.35, 0.6, 0.85` | Chance of an extra loot roll when the disarmed mob dies, at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Unarmed leading Kinetics makes the **Kinetic Brawler**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#hunter "Feral Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#nether "Infernal Brawler")

### Falling Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Falling Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap.6a83d3e4bad2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Falling Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap.680d6671fe8f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Falling Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap-pack.4b24da7de287-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Falling Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap-pack.04f06669c846-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Falling Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap-plain.47134ade1719-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Falling Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap-plain.1f840b95c85f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 9 s, 7 s, 5 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while falling from a height to send a shockwave in all directions that knocks back mobs and players around you. The fall damage you take on landing in the next few seconds is reduced.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `9000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Radius of the slam around you at levels 1, 2 and 3. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of the fall damage cut at levels 1, 2 and 3. |
| `minFall` | `4` | Blocks you must have fallen before the clap slams. |
| `cushionMillis` | `4000` | Time after the clap the fall cut waits for the landing, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

### Running Ram

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram.cb1e278b86e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram.71e418182673-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Ram, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram-pack.a30b8acacfa4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Ram, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram-pack.33b4bfd04f28-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Ram, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram-plain.a37ec4b1ff97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Ram, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram-plain.5d21a366e9b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint and punch a mob or player with an empty main hand for bonus damage that grows with your speed, up to a cap. Plain sprinting gives only a small part of it, and faster movement, such as from Speed or ice, gives more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBonusByLevel` | `3, 5, 7` | Most extra damage at full speed at levels 1, 2 and 3. |
| `walkSpeed` | `0.2` | Blocks per tick that count as walking, with no bonus. |
| `topSpeed` | `0.6` | Blocks per tick that give the full bonus. |
| `freshMillis` | `750` | Time a speed sample stays fresh, in milliseconds. |

### Iron Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace.011f5a54d8bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace.96217bd34eff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Brace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace-pack.dec671ce41cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Brace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace-pack.e1e4168b59e5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Brace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace-plain.ab67282837af-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Brace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace-plain.64cbd4f8667e-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Flint Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/1-flint-knuckles-pack.a648904355f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flint Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/1-flint-knuckles-plain.5952e38f9309-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: once your Unbroken Combo (each hit without a melee weapon adds a stack) has enough stacks, your next punch with no tool in either hand sets the target on fire. While it burns, every few punches on it restore a little hunger and saturation.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksToIgniteByLevel` | `4, 3, 2` | Combo stacks that set the target on fire at levels 1, 2 and 3. |
| `punchesPerFeedByLevel` | `3, 2, 1` | Punches on a burning target per food refill at levels 1, 2 and 3. |
| `burnTicks` | `80` | Ticks the target burns. |
| `food` | `1` | Food one refill gives, as Blaze Leech does. |
| `saturation` | `0.5` | Saturation one refill gives. |

### Rock Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rock Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker.b147a12be902-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rock Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker.9f41520733b5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rock Breaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker-pack.ffd11fd80f1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rock Breaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker-pack.eca7c49d9127-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rock Breaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker-plain.9ec82f3103f4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rock Breaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker-plain.50e0315dd6c1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with an empty main hand you break netherrack, soul sand and soul soil faster, up to the speed of a stone tool. Netherrack you punch out drops as a block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.75, 1, 1.5` | Share of a stone tool's speed your fists reach at levels 1, 2 and 3. |
| `netherrackToolSpeed` | `13.3` | How many times faster a stone pickaxe breaks netherrack than a bare hand. |
| `soulToolSpeed` | `4` | How many times faster a stone shovel breaks soul sand and soul soil than a bare hand. |
| `hasteTicks` | `20` | Ticks the faster digging lasts after each punch. |
| `windowTicks` | `100` | Ticks one firing keeps the speed working before it fires again. |

### Smothering Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smothering Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/3-smothering-blow.d9bb6acb269f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smothering Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/3-smothering-blow-pack.31ca5f55ac5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smothering Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/3-smothering-blow-plain.be4dfd61b8e3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Finish a wild creature bare-handed to guard against fire before you enter lava. A bare-hand kill while burning also puts you out.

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
<video data-client="pack" aria-label="Knuckle Chisel gives one diamond across two bare-handed punches on the same ore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/1-knuckle-chisel-pack.85bb3ad99bfb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Knuckle Chisel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/1-knuckle-chisel-pack.f0ce7622c58f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Knuckle Chisel gives one diamond across two bare-handed punches on the same ore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/1-knuckle-chisel-plain.4358b67784e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Knuckle Chisel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/1-knuckle-chisel-plain.3fbb0759abdc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s.

Punch natural ore with an empty main hand for a chance to knock off one drop. From level 2, iron, gold and copper come off as ingots. If you miss and the block survives, you can try again after the cooldown. All chisel abilities and players share [one bonus per natural ore](/adapt/25-skill-pickaxes). A miss can still break the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceShareByLevel` | `0.5, 0.75, 1` | Share of Ore Chisel's chance a punch has at levels 1, 2 and 3. |
| `chiselChance` | `0.29` | Ore Chisel's chance at its top level, which the share scales. |
| `smeltLevel` | `2` | Level from which iron, gold and copper come out as ingots. |

### Wall Driver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver.74af78e5d67d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver.ccb7761ca89d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wall Driver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver-pack.3d12bd53a813-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wall Driver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver-pack.6fee27c9f67e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wall Driver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver-plain.1ba9b9be808c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wall Driver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver-plain.1726119a6e01-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a mob or player you throw with Seismic Throw hits a wall of stone, deepslate, netherrack or similar rock, it breaks a hole into the rock and takes extra damage. To throw, sneak and punch to grab it, then punch again or stop sneaking. Blocks players placed are not broken.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 5, 7` | Extra damage the thrown creature takes at levels 1, 2 and 3. |
| `depthByLevel` | `1, 2, 2` | How many blocks deep the hole goes at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for a wall, in ticks. |

### Quarry Rest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Rest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest.1b17aef2f10f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Rest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest.91bc0ff1d0f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quarry Rest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest-pack.7f0fdf009ef5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quarry Rest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest-pack.67fb88e91bbb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quarry Rest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest-plain.333f2b015ea9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quarry Rest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest-plain.ff144ac59a78-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation).

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat) with blocks above your head, such as underground, the pickaxes on your hotbar regain durability every second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `3, 6, 10` | Durability each hotbar pickaxe gets back per second at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |

## Ranged {#ranged .pt-4 .pt-md-0}

Unarmed leading Ranged makes the **Far-Sighted Brawler**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#pickaxes "Deep Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#rift "Rifted Brawler")

### Living Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow.6fed431ff69f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow.80225ac55d00-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Living Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow-pack.6cf721cfcde9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Living Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow-pack.a7a8f64e03f2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Living Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow-plain.25b03567ba44-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Living Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow-plain.c0f491765429-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Passive: a mob or player you throw with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw) flies faster and damages the mobs and players it passes. From level 2 it bounces off the first wall it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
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
<video data-client="pack" aria-label="First-person demonstration of Arrow Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/2-arrow-catch-pack.ce4f509f5a95-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arrow Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/2-arrow-catch-pack.f769aec4a9f6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arrow Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/2-arrow-catch-plain.561101db9b5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arrow Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/2-arrow-catch-plain.dbc9350bbd3c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Arrows that fly at you from the front while your main hand is empty are caught bare-handed. The arrow goes into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coneDot` | `0.6` | Look dot the arrow's flight must come from to be caught. |

### Banked Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo.32ddb25748ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo.c165cb5749b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Banked Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo-pack.debf6f575473-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Banked Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo-pack.798d6f292a05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Banked Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo-plain.85f20555c520-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Banked Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo-plain.94342c7dad1b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Switch to a bow or crossbow while your Unbroken Combo has stacks, then shoot within a few seconds. That shot deals extra damage for each stack you had when you switched.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.06, 0.08, 0.1` | Extra shot damage per banked stack at levels 1, 2 and 3. |
| `holdMillis` | `5000` | Time the stacks stay banked after the switch, in milliseconds. |
| `maxTrackedShots` | `64` | Most banked shots remembered before old ones are dropped. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

## Rift {#rift .pt-4 .pt-md-0}

Unarmed leading Rift makes the **Rifted Brawler**. [Swap lead to Rift](/adapt/mutation-abilities/rift#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#ranged "Far-Sighted Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#seaborne "Tidal Brawler")

### Punt Through

<div class="adapt-demo">
<video aria-label="First-person demonstration of Punt Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through.0d2900c390be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Punt Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through.3dcd7809ae0b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Punt Through, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through-pack.cd798d3d324f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Punt Through, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through-pack.87d5f2a27b9b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Punt Through, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through-plain.800bb97c89cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Punt Through, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through-plain.231ea72bc6be-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 7.5 s, 5 s at levels 1, 2 and 3.

Sprint and punch a mob with an empty main hand to send it through a rift. It teleports several blocks ahead the way you face and drops from a few blocks up. Players and bosses are not sent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 7500, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 8` | Blocks the mob is sent along your look at levels 1, 2 and 3. |
| `dropBlocks` | `3` | Blocks above the landing the mob comes out, so it takes fall damage. |

### Pocket Disarm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Disarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm.e3984c13bf99-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Disarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm.ce1570e5bdf2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pocket Disarm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm-pack.fc28d1a92bbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pocket Disarm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm-pack.33c77c8ff548-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pocket Disarm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm-plain.e55de8b580be-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pocket Disarm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm-plain.4c3fd4806aa9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

Disarm sends eligible drops to your ender chest. If it is full, they go in your pack. Anything that will not fit stays on the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shieldLevel` | `2` | Level from which shields go to the ender chest as well as weapons. |
| `anyItemLevel` | `3` | Level from which any held item goes to the ender chest. |

### Blink Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge.3abc5fb5383c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge.ecd1823b501a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blink Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge-pack.bb78bb34af93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blink Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge-pack.debbeb3f6a39-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blink Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge-plain.775f7ac17b4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blink Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge-plain.d606e8509b09-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Sprint and left-click the air with an empty main hand while aiming at a mob or player just beyond punching reach. You blink next to it, and it takes damage and is knocked back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkByLevel` | `3, 5, 7` | Extra blocks the blink closes at levels 1, 2 and 3. |
| `reach` | `3` | Blocks a punch reaches on its own; targets nearer than this need no blink. |
| `stopShort` | `1.2` | Blocks short of the target you arrive. |
| `damage` | `4` | Damage the blinked charge deals. |
| `knockback` | `1` | Push of the blinked charge, as Battering Charge shoves. |
| `dashTicks` | `3` | Ticks the predicted closing dash takes on modded clients. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Unarmed leading Seaborne makes the **Tidal Brawler**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#rift "Rifted Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#stealth "Silent Brawler")

### Drowning Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip.f2ff529c7c54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drowning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip.b13ad7a3c0a0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drowning Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip-pack.5eec67261697-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Drowning Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip-pack.23b4ca8e3d05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drowning Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip-plain.212962d86605-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Drowning Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip-plain.fdf457a4e7b7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Seismic Throw](/adapt/upgrades/unarmed#seismic-throw-upgraded-unarmed-seismic-throw).

Grapple a submerged creature to pull it under and take its remaining air for yourself. The drain stops when either of you leaves the water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 80` | Ticks the creature is held under at levels 1, 2 and 3. |
| `bubblesByLevel` | `1, 2, 3` | Bubbles of air it loses each second at levels 1, 2 and 3. |
| `sinkSpeed` | `0.15` | Downward speed it is held at. |

### Tidal Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/2-tidal-clap.cce0373ce61c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tidal Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/2-tidal-clap-pack.c9ffeb6bd46f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tidal Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/2-tidal-clap-plain.41db54b1c059-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while you are in water to clap a wave. It knocks the targets in a cone in front of you far back and washes dropped items in the cone toward you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `4, 6, 8` | Extra blocks of push underwater at levels 1, 2 and 3. |
| `forcePerBlock` | `0.25` | Push added per extra block. |
| `itemPull` | `0.6` | Speed loose items wash back toward you. |
| `maxItems` | `16` | Most items one clap washes back. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

### Breath Taken

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breath Taken" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/3-breath-taken.b07c1ca79c2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breath Taken, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/3-breath-taken-pack.9fdc1b6299e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breath Taken, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/3-breath-taken-plain.6d649fae6888-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you kill a mob with no tool in either hand while you are in water, your air refills and you get Dolphin's Grace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graceTicksByLevel` | `120, 240, 400` | Ticks of Dolphin's Grace at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Unarmed leading Stealth makes the **Silent Brawler**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#seaborne "Tidal Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#swords "Bladed Brawler")

### Pickpocket Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pickpocket Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab.79cea97b5eb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pickpocket Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab.d4aaada7ecea-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pickpocket Jab, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab-pack.89f39b59301e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pickpocket Jab, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab-pack.68077a743211-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pickpocket Jab, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab-plain.a67bd1df598a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pickpocket Jab, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab-plain.c2c697cd440c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 5.5 s, 3.5 s at levels 1, 2 and 3.

A sneaking jab on a mob that has not noticed you lifts the item from its hand. It lands in your inventory as often as the mob would have dropped it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 5500, 3500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Nerve Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nerve Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/2-nerve-strike.88089726d9f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Nerve Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/2-nerve-strike-pack.1484267f1052-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Nerve Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/2-nerve-strike-plain.fcf690ea277f-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Smoke Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/3-smoke-clap-pack.55589c85af04-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smoke Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/3-smoke-clap-pack.614e9a64f98d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoke Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/3-smoke-clap-plain.e1fc1db6c7ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smoke Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/3-smoke-clap-plain.099f842f2f29-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak and punch the air or a block, with no tool in either hand, while you stand in the smoke cloud left by Phantom Decoy's Shadow Step. You clap a shockwave that knocks back targets in a cone, and a new smoke cloud forms a few blocks ahead, blinding what is inside and hiding players in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 6, 8` | Blocks ahead the smoke lands at levels 1, 2 and 3. |
| `cloudRadius` | `3` | Radius of the blown cloud in blocks. |
| `cloudPulses` | `8` | Pulses the blown cloud lasts, half a second each. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

## Swords {#swords .pt-4 .pt-md-0}

Unarmed leading Swords makes the **Bladed Brawler**. [Swap lead to Swords](/adapt/mutation-abilities/swords#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#stealth "Silent Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#taming "Wild Brawler")

### Catch Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade.494291b80950-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catch Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade.b2da06c03c54-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Catch Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade-pack.41756db76c02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Catch Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade-pack.a5c194660e7d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Catch Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade-plain.e379fda21c45-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Catch Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade-plain.cd938a9d3551-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 12 s, 8 s at levels 1, 2 and 3. Requires [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

Catch the sword your finisher takes from a mob. Your first strike with that blade within ten seconds hits 50% harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `executeBonus` | `0.5` | Damage bonus of the first hit, as Executioner's Edge at its top level adds. |
| `edgeMillis` | `10000` | Time the execution waits for its hit, in milliseconds. |

### Hand to Hilt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand to Hilt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt.d88fd0bd20b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hand to Hilt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt.e984ddd50741-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hand to Hilt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt-pack.13ff5778e2c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hand to Hilt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt-pack.86707970e359-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hand to Hilt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt-plain.608c0cd16e8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hand to Hilt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt-plain.58517110b5f8-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Low Tackle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/3-low-tackle-pack.7e2f8298b795-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Low Tackle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/3-low-tackle-pack.af20c09ff938-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Low Tackle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/3-low-tackle-plain.379bede78616-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Low Tackle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/3-low-tackle-plain.44469d295d76-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Sprint and punch a mob or player with an empty main hand to give it Slowness for a few seconds. A sprinting player you hit also stops sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks of Slowness at levels 1, 2 and 3. |
| `slowAmplifier` | `1` | Slowness amplifier, as Hamstring applies it. |

## Taming {#taming .pt-4 .pt-md-0}

Unarmed leading Taming makes the **Wild Brawler**. [Swap lead to Taming](/adapt/mutation-abilities/taming#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#swords "Bladed Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#tragoul "Sanguine Brawler")

### Pack Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo.8a00e000fa08-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo.92cbab40d983-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo-pack.afd0a474628a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo-pack.5b99e92c476f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo-plain.47d2aef654f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo-plain.404b6008e4d6-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Tossed to the Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/2-tossed-to-the-pack-pack.622bf42b8d4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tossed to the Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/2-tossed-to-the-pack-plain.58dacf9be0c7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you throw a mob or player with Seismic Throw (sneak and punch to grab it, then punch again or stop sneaking to throw), your pets nearby attack it, and each pet's first hit on it within a few seconds deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biteBonusByLevel` | `0.5, 0.75, 1` | Extra damage of each pet's first bite at levels 1, 2 and 3. |
| `petRadius` | `16` | Blocks around you pets must be to join in. |
| `biteMillis` | `6000` | Time the first bite bonus waits, in milliseconds. |

### Pack Second Wind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Second Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/3-pack-second-wind.0ccf3ee3a7a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Second Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/3-pack-second-wind.7b6c87b0e711-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Second Wind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/3-pack-second-wind-pack.a76db90c287f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Second Wind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/3-pack-second-wind-plain.f35e8d1d793c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you kill a mob with no tool in either hand, each hurt pet near you heals a little, on top of what Second Wind (a bare-hand kill restores hunger) gives you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health each pet gets back at levels 1, 2 and 3. |
| `petRadius` | `8` | Blocks around you pets must be to be healed. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Unarmed leading TragOul makes the **Sanguine Brawler**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#unarmed)

[← Previous](/adapt/mutation-abilities/unarmed#taming "Wild Brawler") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#architect "Stonewrought Runner")

### Red Haymaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Haymaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker.39f82c1ae25b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Red Haymaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker.f594f6fc6689-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Red Haymaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker-pack.64e052ce19f1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Red Haymaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker-pack.6fd2b64c5c1a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Red Haymaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker-plain.4561aff4fbc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Red Haymaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker-plain.48117a3d7fdf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Unbroken Combo's finisher (sneak and punch at full combo stacks) spends blood from Crimson Tide's reservoir (healing past full health, stored as blood), up to a cap, for bonus damage per heart spent. The target then bleeds the same amount again over the next few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerHeartByLevel` | `0.5, 1, 1.5` | Damage each spent heart adds at levels 1, 2 and 3. |
| `heartsByLevel` | `6, 8, 10` | Most hearts one finisher spends at levels 1, 2 and 3. |
| `bleedSeconds` | `4` | Seconds the bleed lasts; the same damage again is split over them. |

### Still Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood.267f32c99212-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood.6563da265385-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Still Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood-pack.93319118d4ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Still Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood-pack.ef2577d5e5ff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Still Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood-plain.07c0760b8b2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Still Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood-plain.dc414bf86b24-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Meditation](/adapt/33-skill-unarmed#meditation-unarmed-meditation).

Passive: while you Meditate (sneak and stand still with both hands empty, out of combat), each second adds blood to Crimson Tide's reservoir, the store that healing past full health fills and other abilities spend.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsByLevel` | `1, 1.5, 2.5` | Hearts of blood each pulse stores at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |

### Plague Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/3-plague-clap.cb4dfbb169bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Plague Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/3-plague-clap-pack.af770ae2b995-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Plague Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/3-plague-clap-plain.747229c87538-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A Shockwave Clap breathes plague over its cone. It spreads the Poison or Wither already there, or infects clean creatures, Wither for the undead.

How to use: Sneak and punch the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 0.9, 1` | Share of the remaining Poison or Wither time spread at levels 1, 2 and 3. |
| `seedTicksByLevel` | `60, 80, 100` | Ticks of Poison I, or Wither I on the undead, a clean cone gets at levels 1, 2 and 3. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |

## Fuel

An upgrade that overcharges with Unarmed's Fuel takes 1 point of hunger. The settings are in `adaptations/adapt/unarmed/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `hunger` | `1` | Hunger points taken per use. |

## See also

[← TragOul](/adapt/mutation-abilities/tragoul) · [All mutations](/adapt/mutation-abilities) · [Agility →](/adapt/mutation-abilities/agility)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Unarmed upgrades](/adapt/upgrades/unarmed). Skill: [Unarmed](/adapt/33-skill-unarmed).
