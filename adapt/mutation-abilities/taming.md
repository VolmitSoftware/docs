---
title: "Mutation Abilities - Taming"
description: "The abilities of every mutation Taming leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Swords](/adapt/mutation-abilities/swords) · [All mutations](/adapt/mutation-abilities) · [TragOul →](/adapt/mutation-abilities/tragoul)

Choose a partner below to see the three abilities you get when **Taming** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/taming/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/taming/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Taming leading Agility makes the **Fleet Packmaster**. [Swap lead to Agility](/adapt/mutation-abilities/agility#taming)

[← Previous](/adapt/mutation-abilities/swords#unarmed "Iron-Fisted Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#architect "Stonewrought Packmaster")

### Quickstep Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickstep Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack.a7c3c9d2645d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickstep Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack.0cbf0bd97f32-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quickstep Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack-pack.6c1029f0c057-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quickstep Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack-pack.5ba309546b53-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quickstep Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack-plain.2cbdb5dbe08f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quickstep Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/1-quickstep-pack-plain.1cc5f5c29472-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Untouchable](/adapt/upgrades/agility#untouchable-upgraded-agility-untouchable) and [Blood Bond](/adapt/upgrades/taming#blood-bond-upgraded-taming-blood-bond).

Passive: your running pets sidestep arrows at your Untouchable dodge rate and never take falls Untouchable would roll for you. Blood Bond takes a shot for you from farther away, still once a second, and every save or nearby dodge sends you sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dodgeShareByLevel` | `0.6, 0.8, 1` | Share of your Untouchable dodge chance a running pet gets, at levels 1, 2 and 3. |
| `reachBlocksByLevel` | `16, 20, 24` | How far a pet can take a shot for you, in blocks, at levels 1, 2 and 3. |
| `runSpeed` | `0.12` | Horizontal speed in blocks per tick from which a pet counts as running. |
| `nudge` | `0.4` | Sideways push a dodging pet gets. |
| `leapStrength` | `1.2` | Strength of a far intercept's leap. |
| `dodgeBurstRadius` | `16` | How near a dodging pet must be to you for the dodge to give you Untouchable's speed burst, in blocks. |

### Ankle Biters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ankle Biters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters.1b586ab80bc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ankle Biters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters.b4a1d27d8aa2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ankle Biters, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters-pack.88a81093001f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ankle Biters, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters-pack.75b717df833a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ankle Biters, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters-plain.842648bf49df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ankle Biters, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/2-ankle-biters-plain.5b2dba5afab9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

A Slipstream slide trips the hostile creatures it passes. Your pets leap at the nearest tripped creature and their next bite lands much harder.

How to use: Slide through creatures with your pets nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tripTicksByLevel` | `20, 30, 40` | How long a tripped mob is slowed, in ticks, at levels 1, 2 and 3. |
| `biteBonusByLevel` | `0.6, 0.9, 1.2` | Extra damage of a pet's next bite as a share of its attack damage, at levels 1, 2 and 3. |
| `maxTrippedByLevel` | `4, 6, 8` | Most creatures one slide trips, at levels 1, 2 and 3. |
| `knockUp` | `0.35` | Upward velocity a tripped mob is thrown with. |
| `playerSlowTicks` | `10` | Slowness a tripped player gets, in ticks. Players are never thrown up. |
| `retripMillis` | `4000` | Time before the same creature can be tripped again, in milliseconds. |
| `reach` | `2` | How close a creature must be to the slide's path to be tripped, in blocks. |
| `petRadius` | `16` | Radius around you in which pets join the pounce, in blocks. |
| `maxPets` | `12` | Most pets that pounce after one slide. |
| `biteWindowMillis` | `3000` | How long a pet's marked bite stays ready, in milliseconds. |
| `playerBiteShare` | `0.5` | Share of the bite bonus a bitten player takes. |
| `fallbackBiteDamage` | `4` | Attack damage assumed for a pet that reports none. |
| `leapStrength` | `1` | Strength of a pet's leap at its prey. |
| `fallbackSlideTicks` | `30` | Ticks the sweep follows when Slipstream's slide length is unknown. |

### Pack Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line.612bf435c8bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line.7d810017295a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line-pack.53cdafcecd43-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line-pack.65d26f46955b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line-plain.e3990bbad88e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-agility/3-pack-line-plain.9f213af7cd63-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Your Grappling Line carries the pack. Pets near you are thrown after you, land beside where you land and pounce on the nearest hostile, their first bite landing harder on mobs. Hook one of your own pets to reel yourself to it and sprint off.

How to use: Use your Grappling Line, or hook one of your pets with it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 20, 24` | How far from you pets are thrown after your grapple, in blocks, at levels 1, 2 and 3. |
| `biteBonusByLevel` | `0.5, 0.75, 1` | Extra damage of a landed pet's first bite as a share of its attack damage, at levels 1, 2 and 3. |
| `maxPets` | `8` | Most pets one grapple carries. |
| `pounceRadius` | `8` | How far from a landed pet it looks for something to pounce on, in blocks. |
| `pounceStrength` | `0.9` | Strength of the pounce leap at the prey. |
| `biteWindowMillis` | `5000` | How long a landed pet's marked bite stays ready, in milliseconds. |
| `fallbackBiteDamage` | `4` | Attack damage assumed for a pet that reports none. |
| `maxLaunchSpeed` | `2.6` | Fastest a pet is thrown, in blocks per tick. |
| `flightTicks` | `100` | Ticks a flight is watched before the pet counts as landed. |
| `firstSpread` | `0.8` | Distance from your landing point to the first pet's landing point, in blocks. |
| `spreadStep` | `0.3` | Distance added for each further pet, in blocks. |
| `maxSpread` | `2.5` | Farthest a pet lands from your landing point, in blocks. |
| `anchorRadius` | `0.75` | How close the line's anchor must be to a pet's middle to count as hooking it, in blocks. |
| `arriveRadius` | `2.5` | How close to a hooked pet you must get for Untouchable's burst, in blocks. |
| `arriveWatchTicks` | `60` | Ticks the reel to a pet is watched for your arrival. |

## Architect {#architect .pt-4 .pt-md-0}

Taming leading Architect makes the **Stonewrought Packmaster**. [Swap lead to Architect](/adapt/mutation-abilities/architect#taming)

[← Previous](/adapt/mutation-abilities/taming#agility "Fleet Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#axes "Cleaving Packmaster")

### Hoofed Road

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoofed Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road.76edc217ebcc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hoofed Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road.923fe5285e84-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hoofed Road, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road-pack.aebdccb488cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hoofed Road, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road-pack.ad524e0e684d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hoofed Road, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road-plain.90bc5c8cf6fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hoofed Road, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/1-hoofed-road-plain.c4eb445a1ed0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Skyhook](/adapt/upgrades/architect#skyhook-upgraded-architect-skyhook) and [Alpha](/adapt/upgrades/taming#alpha-upgraded-taming-alpha).

With Road mode on, your bonded mount lays temporary glass under its hooves over gaps, water and lava, and climbs a glass ramp when you look up, up to a height above the ground.

How to use: Swap hands while riding your bonded mount to turn Road mode on or off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the road in blocks, at levels 1, 2 and 3. |
| `lifeTicksByLevel` | `200, 300, 400` | Ticks each road block stands before it goes away, at levels 1, 2 and 3. |
| `budgetByLevel` | `64, 128, 256` | Road blocks that can be laid before the mount must stand on real ground again, at levels 1, 2 and 3. |
| `refillPerSecond` | `8` | Road blocks the budget regains each second while the mount stands on real ground. |
| `climbPitch` | `30` | Degrees above or below level the rider must look to ramp the road up, or to lay nothing. |
| `maxHeightByLevel` | `8, 12, 16` | Highest the road may stand above the ground beneath it, in blocks, at levels 1, 2 and 3. |
| `raiseEveryBlocks` | `2` | Blocks the mount must travel between two one-block rises of the road. |
| `lookahead` | `1` | How far ahead of the mount the next road row is laid, in blocks, before its speed is added. |
| `blocksPerTick` | `3` | Most road blocks laid in one tick. |
| `minSpeed` | `0.02` | Slowest the mount may move and still lay road, in blocks per tick. |

### Home Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Home Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard.317afa027633-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Home Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard.a60167627547-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Home Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard-pack.73971e67c921-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Home Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard-pack.904c33d21184-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Home Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard-plain.461939462896-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Home Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/2-home-guard-plain.e2164c783a45-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [One Mind](/adapt/upgrades/taming#one-mind-upgraded-taming-one-mind) and [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder).

Your guard pets watch a much wider ground and keep your aura while you are away. Near a guard, containers and signs you placed survive explosions and other blocks you placed are rebuilt.

How to use: Set a pet to guard a spot with the Beastmaster's Whistle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `24, 32, 48` | Radius a spot guard watches and protects around its spot, in blocks, at levels 1, 2 and 3. |
| `spotsByLevel` | `2, 3, 4` | Guard spots that get this ability, at levels 1, 2 and 3. |
| `rebuildDelayTicks` | `60` | Ticks between a blast and the first rebuilt layer. |
| `layerGapTicks` | `2` | Ticks between two rebuilt layers. |
| `rebuildPerTick` | `64` | Most blocks rebuilt in one tick. |
| `budgetBlocks` | `256` | Blocks one guard spot may rebuild in each budget window. |
| `budgetWindowMillis` | `600000` | Length of the rebuild budget window, and how long blocks taken while you are away wait for you, in milliseconds. |
| `speedShare` | `0.3` | Share of base movement speed a guard gains. |
| `scanRadius` | `96` | Radius around you in which guard pets are enlisted each second, in blocks. |

### Pack Pen

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Pen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen.54c5c2a9cbda-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Pen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen.7df87333e4e0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Pen, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen-pack.9e732291ab44-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Pen, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen-pack.00a3b42a51ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Pen, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen-plain.cb033e5967e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Pen, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-architect/3-pack-pen-plain.0e6a07792b91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3. Requires [Skyhook](/adapt/upgrades/architect#skyhook-upgraded-architect-skyhook) and [One Mind](/adapt/upgrades/taming#one-mind-upgraded-taming-one-mind).

With Pen on send turned on, a whistle send at a mob raises a glass pen around it and the pets you sent, keeping the rest out. Penned pets take less damage from it.

How to use: Turn on Pen on send in the whistle's menu, then send your pack at a mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `marginBlocks` | `3` | Blocks between the target's hitbox and the ring. |
| `heightBlocks` | `3` | Height of the ring in blocks. |
| `lifeTicksByLevel` | `120, 160, 200` | Ticks the pen stands, at levels 1, 2 and 3. |
| `damageCutByLevel` | `0.2, 0.3, 0.4` | Share of the penned target's damage your pets inside are spared, at levels 1, 2 and 3. |
| `maxBlocks` | `64` | Most glass blocks one pen raises. |
| `delayTicks` | `30` | Ticks after the send before the pen rises, so the pets reach the target. |
| `retargetRadius` | `16` | Blocks past the ring in which mobs after a penned pet are turned away. |

## Axes {#axes .pt-4 .pt-md-0}

Taming leading Axes makes the **Cleaving Packmaster**. [Swap lead to Axes](/adapt/mutation-abilities/axes#taming)

[← Previous](/adapt/mutation-abilities/taming#architect "Stonewrought Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#blocking "Shielded Packmaster")

### Outrider

<div class="adapt-demo">
<video aria-label="First-person demonstration of Outrider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider.c4866f1159e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Outrider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider.98f6e63e3f21-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Outrider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider-pack.6a1880249a3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Outrider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider-pack.4f6183ebe067-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Outrider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider-plain.5909ff70a7d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Outrider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/1-outrider-plain.0245312ff72f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

While you ride a mount you own, axe swings cleave both of its flanks, harder the faster it runs.

How to use: Swing an axe at a creature while riding your mount.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `flankLengthByLevel` | `4, 5, 6` | How far each flank cut reaches out from the mount, in blocks, at levels 1, 2 and 3. |
| `flankWidth` | `3` | How wide each flank cut is along the mount's length, in blocks. |
| `shareByLevel` | `0.7, 0.85, 1` | Share of the swing's damage each flank hit deals, at levels 1, 2 and 3. 1.0 is the full swing. |
| `speedBonusPerBps` | `0.12` | Damage added per block per second the mount runs above the floor speed, as a share of the swing. |
| `speedFloorBps` | `4` | Mount speed in blocks per second below which speed adds nothing. |
| `speedCapByLevel` | `0.4, 0.6, 0.8` | Most damage speed adds, as a share of the swing, at levels 1, 2 and 3. |
| `maxPerSide` | `8` | Most creatures struck on each flank. |
| `playerShare` | `0.5` | Share of the flank damage a player takes. |
| `durabilityCost` | `1` | Axe durability a swing costs when its flanks hit anything. |
| `gallopKnockback` | `0.8` | Sideways push on creatures struck at a gallop, in blocks per tick. |
| `gallopLift` | `0.25` | Upward push on creatures struck at a gallop, in blocks per tick. |

### Bloodied Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bloodied Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe.f32d986188ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bloodied Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe.33481462baf3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bloodied Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe-pack.b606a03fe5b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bloodied Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe-pack.30643b61991e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bloodied Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe-plain.6500a705270f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bloodied Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/2-bloodied-axe-plain.7644ae72ba4a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave) and [Alpha](/adapt/upgrades/taming#alpha-upgraded-taming-alpha).

Axe hits on a creature your pets are biting heal those pets and keep its armor shredded. Your Sundering Cleave arc refreshes Battle Bond on every pet within 8 blocks.

How to use: Hit what your pack is biting with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healShareByLevel` | `0.25, 0.35, 0.45` | Share of the swing's damage healed into the pets biting the target, split between them, at levels 1, 2 and 3. |
| `biteWindowMillis` | `4000` | How recently a pet must have bitten the target to be healed, in milliseconds. |
| `bondRadius` | `8` | How far from you pets get Battle Bond when your cleave arc lands, in blocks. |
| `bondTicks` | `60` | Ticks of Battle Bond a cleave arc gives each pet. |
| `bondAmplifier` | `0` | Battle Bond tier a cleave arc gives, 0 for the first. |

### Hurled Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hurled Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound.c14be701cee0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hurled Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound.2afba82753df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hurled Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound-pack.8c57ed24d3aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hurled Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound-pack.0411323832f6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hurled Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound-plain.d5f9e6d0abe7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hurled Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-axes/3-hurled-hound-plain.983548dc7339-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Sneak and throw with an axe while a wolf, cat or fox is beside you: the pet flies instead of the axe, lands with a ground smash and bites hard.

How to use: Sneak + left-click the air with an axe beside your pet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 28, 32` | How far you can throw the pet, in blocks, at levels 1, 2 and 3. |
| `smashShareByLevel` | `0.7, 0.85, 1` | Share of Worldsplitter's smash damage the landing deals, at levels 1, 2 and 3. |
| `smashEdgeRatio` | `0.4` | Share of the smash's centre damage dealt at its edge. |
| `smashForce` | `1` | Knockback at the centre of the landing smash. |
| `firstBiteBonus` | `1` | Extra damage of the landed pet's first bite as a share of its attack damage. |
| `fallbackBiteDamage` | `4` | Attack damage assumed for a pet that reports none. |
| `biteWindowMillis` | `5000` | How long the landed pet's first-bite bonus waits for its bite, in milliseconds. |
| `speedTicks` | `80` | Ticks of Speed the pet gets on landing. |
| `speedAmplifier` | `1` | Speed amplifier the pet gets on landing, 1 for Speed II. |
| `petRadius` | `3` | How close to you a pet must stand to be thrown, in blocks. |
| `maxLaunchSpeed` | `3.2` | Fastest the pet is thrown, in blocks per tick. |
| `flightTicks` | `40` | Ticks a throw is watched before the pet counts as landed. |
| `pounceRadius` | `8` | How far from a landed pet it looks for a hostile to attack, in blocks. |
| `wallStandOff` | `0.6` | How far short of a wall the throw aims, in blocks. |

## Blocking {#blocking .pt-4 .pt-md-0}

Taming leading Blocking makes the **Shielded Packmaster**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#taming)

[← Previous](/adapt/mutation-abilities/taming#axes "Cleaving Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#brewing "Distilled Packmaster")

### Living Shields

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields.24a52f6168d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Living Shields" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields.3e7dba88456f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Living Shields, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields-pack.37f203c89309-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Living Shields, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields-pack.19878148ce42-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Living Shields, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields-plain.23c5b6ec2f09-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Living Shields, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/1-living-shields-plain.aac66dd9aa2d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Blood Bond](/adapt/upgrades/taming#blood-bond-upgraded-taming-blood-bond) and [Mirror Guard](/adapt/upgrades/blocking#mirror-guard-upgraded-blocking-mirror-guard).

When a pet takes a shot for you, the shot flies back at the shooter harder than it came and your shield regains durability. A shooter hit twice in 5 seconds is pinned with Slowness III for 1 second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 1.25, 1.5` | Damage of the returned shot as a share of its own, at levels 1, 2 and 3. |
| `repairByLevel` | `2, 3, 4` | Shield durability put back per shot from a natural mob or player, at levels 1, 2 and 3. |
| `pinTicks` | `20` | Ticks a pinned shooter is slowed. |
| `pinAmplifier` | `2` | Slowness amplifier of the pin. 2 is Slowness III. |
| `pinWindowMillis` | `5000` | Time within which a second returned shot on the same creature pins it, in milliseconds. |

### Phalanx

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Phalanx" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/2-phalanx.e99ceafa818f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Phalanx, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/2-phalanx-pack.1c99128ce354-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Phalanx, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/2-phalanx-plain.c26d7932ddbd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall).

While your shield is up, pets near you take much less damage and no knockback. Planting your wall pulls the pack behind it.

How to use: Hold up your shield near your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.4, 0.55, 0.7` | Share of damage taken off covered pets at levels 1, 2 and 3. |
| `radiusByLevel` | `8, 10, 12` | How far from you a pet is covered while your shield is up, in blocks, at levels 1, 2 and 3. |
| `pullRadius` | `16` | How far a pet can be and still be pulled behind a planted wall or covered while it stands, in blocks. |
| `maxPulled` | `12` | Most pets one plant pulls. |
| `behindDepth` | `1.5` | How far behind the wall the first row of pets is set down, in blocks. |
| `perRow` | `4` | Pets set down side by side in one row. |
| `braceMillis` | `250` | How long after a covered hit knockback is cancelled, in milliseconds. |
| `linkIdleRuns` | `2` | Link checks in a row with no covered pet before the links stop. |

### Answering Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Answering Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack.7cc02ba4aaab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Answering Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack.006f0e0038fb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Answering Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack-pack.3f751ef2b6be-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Answering Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack-pack.60a7b59576f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Answering Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack-plain.3a0fe3caa04f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Answering Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-blocking/3-answering-pack-plain.5b77f8a3bde1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Mirror Guard](/adapt/upgrades/blocking#mirror-guard-upgraded-blocking-mirror-guard).

Every hit you cancel with Mirror Guard sends your pack leaping at the attacker, biting harder for a few seconds.

How to use: Parry a hit with your shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | How far from you pets answer the parry, in blocks, at levels 1, 2 and 3. |
| `biteBonusByLevel` | `0.5, 0.75, 1` | Extra damage of each bite as a share of the pet's attack damage, at levels 1, 2 and 3. |
| `focusTicks` | `80` | How long the pack keeps its Battle Bond and bite bonus on the quarry, in ticks. |
| `bondAmplifier` | `0` | Battle Bond amplifier the pets get. 0 is tier I. |
| `staggerTicks` | `20` | Slowness II time on a melee attacker that is a mob, in ticks. |
| `playerStaggerTicks` | `10` | Slowness I time on a melee attacker that is a player, in ticks. |
| `playerBiteShare` | `0.5` | Share of the bite bonus a bitten player takes. |
| `fallbackBiteDamage` | `4` | Attack damage assumed for a pet that reports none. |
| `leapStrength` | `1` | Strength of each pet's leap at the quarry. |

## Brewing {#brewing .pt-4 .pt-md-0}

Taming leading Brewing makes the **Distilled Packmaster**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#taming)

[← Previous](/adapt/mutation-abilities/taming#blocking "Shielded Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#chronos "Timeless Packmaster")

### Dosed Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dosed Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite.76bb09e24461-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dosed Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite.37aff91abac8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dosed Bite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite-pack.e23678abe49d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dosed Bite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite-pack.d8f72d943cd7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dosed Bite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite-plain.ad8b17fe4843-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dosed Bite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/1-dosed-bite-plain.a3514434c117-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click one of your pets with a drinkable potion to feed it to the pet, leaving you the empty bottle. A harmful potion coats its next few bites, each giving the target that effect for a few seconds, and a helpful one stays on the pet for a few minutes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bitesByLevel` | `2, 4, 6` | Bites a harmful potion rides at levels 1, 2 and 3. |
| `helpfulTicksByLevel` | `1200, 2400, 4800` | Ticks a helpful potion stays on the pet at levels 1, 2 and 3. |
| `biteTicksCap` | `100` | Longest effect one dosed bite gives, in ticks. |

### Second Pour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour.25a5b79b8078-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Second Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour.7a1861cdadaa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Second Pour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour-pack.b8eebf0f4f18-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Second Pour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour-pack.9b7690aba170-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Second Pour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour-plain.ad3b5b6968c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Second Pour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/2-second-pour-plain.e37da5ede8bd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Apothecary](/adapt/upgrades/brewing#apothecary-upgraded-brewing-apothecary).

A helpful splash or lingering potion that touches your pets stays on them. Each kill they make bursts the potion again from the corpse on you and your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryTicks` | `600` | Ticks a thrown potion stays on a pet it touched. |
| `radiusByLevel` | `5, 6, 7` | Radius around the corpse a burst reaches you and your pets, at levels 1, 2 and 3, in blocks. |
| `durationShareByLevel` | `0.5, 0.65, 0.8` | Share of the thrown length a burst gives, at levels 1, 2 and 3. |
| `burstsByLevel` | `3, 4, 5` | Bursts one throw can make, at levels 1, 2 and 3. |
| `instantHealShare` | `0.5` | Share of the thrown Instant Health a burst heals. |

### Carrier Fangs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carrier Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs.effc0e528e7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Carrier Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs.42c3a7670a82-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Carrier Fangs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs-pack.73103dfa401c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Carrier Fangs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs-pack.266e4ed13a7d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Carrier Fangs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs-plain.a54389066839-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Carrier Fangs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-brewing/3-carrier-fangs-plain.06b1309e0b53-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Witch's Shelf](/adapt/upgrades/brewing#witchs-shelf-upgraded-brewing-witchs-shelf).

Your pets' bites spread your harmful potion effects from the bitten creature to the hostile creatures around it, at the same level and the time they have left.

How to use: Throw a harmful potion, then let the pack fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadTargetsByLevel` | `2, 3, 4` | Most creatures one bite spreads to, at levels 1, 2 and 3. |
| `spreadRadius` | `4` | Radius around the bitten creature a spread reaches, in blocks. |
| `reinfectMillis` | `10000` | Milliseconds before a creature can catch the same effect from a spread again, and before a caught effect spreads on. |

## Chronos {#chronos .pt-4 .pt-md-0}

Taming leading Chronos makes the **Timeless Packmaster**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#taming)

[← Previous](/adapt/mutation-abilities/taming#brewing "Distilled Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#crafting "Forged Packmaster")

### Pack Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt.1be0885e978c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt.2eeb52599a4f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt-pack.341c0e0de5e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt-pack.cc3b0915183d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt-plain.db54dc67c3fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/1-pack-debt-plain.bcd828497ad1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Borrowed Time](/adapt/16-skill-chronos#borrowed-time-chronos-borrowed-time).

Passive: when Blood Bond moves part of a hit you take onto your pets, each pet takes that damage slowly instead of all at once, up to a cap. It loses a little health each second until the debt is paid, never below half a heart, and healing the pet pays the debt first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `6, 9, 12` | Most debt one pet carries at levels 1, 2 and 3, in health. |
| `paybackPerSecond` | `1` | Health a pet pays back each second. |

### Frozen Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry.b65d5c9c149f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry.2561f6948623-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Frozen Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry-pack.cfd2d0f228c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Frozen Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry-pack.e7c1f195b9c9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Frozen Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry-plain.50e78464124d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Frozen Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/2-frozen-quarry-plain.d2d4d7ca97f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Aberrant Touch](/adapt/16-skill-chronos#aberrant-touch-chronos-aberrant-touch).

Send your pets at a mob with the Beastmaster's Whistle (One Mind's right-click), and the first bite on it within a few seconds roots it (stops it in place) for a moment. Works only while you hold Frozen Moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks the marked creature is rooted at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Slowness amplifier of the root. |
| `markMillis` | `10000` | How long a sent mark waits for the first bite, in milliseconds. |
| `markRange` | `32` | Farthest creature the whistle marks by looking at it, in blocks. |

### Lingering Aura

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lingering Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura.7440cb3924ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lingering Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura.61f6b8eeb680-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lingering Aura, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura-pack.838614277d5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lingering Aura, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura-pack.8121d95db891-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lingering Aura, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura-plain.14b5ef8e8fbf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lingering Aura, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-chronos/3-lingering-aura-plain.6976ca0fe33e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Alpha, a pet that leaves your aura keeps the aura's Speed and Regeneration for a few seconds afterward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingerTicksByLevel` | `300, 600, 1200` | Ticks the aura's effects linger at levels 1, 2 and 3. |

## Crafting {#crafting .pt-4 .pt-md-0}

Taming leading Crafting makes the **Forged Packmaster**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#taming)

[← Previous](/adapt/mutation-abilities/taming#chronos "Timeless Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#discovery "Wayfaring Packmaster")

### Saddlebag Pets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Saddlebag Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets.4cfff2fa4a87-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Saddlebag Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets.5722adf4903d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Saddlebag Pets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets-pack.5ece5dfb7cc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Saddlebag Pets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets-pack.1fd3e81139fe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Saddlebag Pets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets-plain.b11b2b41a4b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Saddlebag Pets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/1-saddlebag-pets-plain.7c5a0151e315-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [A Boutilier's Backpacks](/adapt/17-skill-crafting#a-boutiliers-backpacks-crafting-backpacks) and [Fetch](/adapt/31-skill-taming#fetch-tame-fetch).

Right-click a wolf, llama, horse, donkey or mule you own with an empty Boutilier backpack to strap it on as a saddlebag. Sneak and right-click the pet with an empty hand to open the bag. While you hold One Mind, a bagged wolf puts the drops it fetches near you into its bag. Contents are lost if the pet dies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `9, 18, 27` | Slots in the saddlebag at levels 1, 2 and 3. |
| `range` | `9` | Range around you in which a bagged wolf fetches drops, in blocks, as Fetch's own range. |
| `wolfRadius` | `24` | Radius around you searched for bagged wolves, in blocks. |
| `maxTrips` | `3` | Most drops sent for each pass. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |

### Hunting Spoils

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunting Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils.c0f886894623-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunting Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils.0eeca9c1aeab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hunting Spoils, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils-pack.84a5a0b6b37c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hunting Spoils, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils-pack.585df2f6c834-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hunting Spoils, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils-plain.ef2d1f1798fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hunting Spoils, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/2-hunting-spoils-plain.0d5ad91be038-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Craftable Leather](/adapt/17-skill-crafting#craftable-leather-crafting-leather).

When your pets hunt, cooked meat heals every nearby pet once per kill. At full level all raw meat drops cook. Hide animals can drop extra leather.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cookedShareByLevel` | `0.5, 0.75, 1` | Chance each raw meat drop comes out cooked, at levels 1, 2 and 3. |
| `leatherChanceByLevel` | `0.25, 0.5, 0.75` | Chance a hide animal drops one extra leather, at levels 1, 2 and 3. |
| `packHealByLevel` | `2, 4, 8` | Health each nearby pet regains per kill that cooks meat. |
| `packRadius` | `16` | Range of a shared meal in blocks. |

### Armored Interception

<div class="adapt-demo">
<video aria-label="First-person demonstration of Armored Interception" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception.8e08a39d5759-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Armored Interception" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception.445c51092c08-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Armored Interception, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception-pack.641290a2722e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Armored Interception, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception-pack.0eee96ffae81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Armored Interception, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception-plain.42a493af1187-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Armored Interception, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-crafting/3-armored-interception-plain.fa065842dff6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a pet wearing Masterwork body armor leaps in front of a shot for you through Blood Bond, the armor loses durability instead of the pet losing health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `10, 8, 6` | Armor durability spent per shot at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Taming leading Discovery makes the **Wayfaring Packmaster**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#taming)

[← Previous](/adapt/mutation-abilities/taming#crafting "Forged Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#enchanting "Runic Packmaster")

### Pedigree Breeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pedigree Breeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding.f4dfb9a7c684-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pedigree Breeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding.bc477dfc946c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pedigree Breeding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding-pack.2a370caa327c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pedigree Breeding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding-pack.f8960ba34782-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pedigree Breeding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding-plain.d34093eb1086-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pedigree Breeding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/1-pedigree-breeding-plain.3e5941e13654-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Insight](/adapt/18-skill-discovery#insight-discovery-insight).

Passive: while you hold Omniscience, a baby from animals you breed gets its speed, jump and health raised toward the better parent's, closing part of the gap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gapShareByLevel` | `0.5, 0.75, 1` | Share of the gap to the better parent the young close, at levels 1, 2 and 3. |

### Relic Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound.0f5a1f9e6c07-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Relic Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound.51d717dc098e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Relic Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound-pack.bab14720c4cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Relic Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound-pack.9d4395ace36e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Relic Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound-plain.5de487431660-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Relic Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/2-relic-hound-plain.6f817d1e7f76-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Fetch](/adapt/31-skill-taming#fetch-tame-fetch) and [Archaeologist](/adapt/18-skill-discovery#archaeologist-discovery-archaeologist).

Stand a wolf up empty-handed to search for buried relics immediately. Idle wolves also search on their own and leave the relic for your brush.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Radius around the wolf searched for suspicious blocks at levels 1, 2 and 3, in blocks. |
| `sniffDepth` | `6` | How many blocks below a wolf's feet it sniffs for buried relics. |
| `triedMillis` | `300000` | How long a relic a wolf was sent for is skipped afterwards, in milliseconds. |
| `digMillisByLevel` | `60000, 45000, 30000` | Time between two digs at levels 1, 2 and 3, in milliseconds. |
| `rareChance` | `0.1` | Chance a find is one of Archaeologist's rare rewards. |
| `wolfRadius` | `16` | Radius around you searched for an idle wolf, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |

### Scout Mount

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout Mount" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount.10e27756edc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scout Mount" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount.303d2f914260-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scout Mount, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount-pack.fffd4d20f96e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Scout Mount, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount-pack.e6686f4bba3a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scout Mount, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount-plain.9b2a16e8d940-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Scout Mount, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-discovery/3-scout-mount-plain.837a39483b27-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Trailblazer](/adapt/18-skill-discovery#trailblazer-discovery-trailblazer).

Passive: while you hold Explorer's Luck and ride a mount you own, any Speed effect on you is shared with the mount, up to a Speed level that rises with this ability's level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedCapByLevel` | `0, 1` | Highest Speed amplifier the mount gets at levels 1 and 2, 0 for Speed I; level 3 matches your reward. |
| `holdTicks` | `40` | Ticks each refresh of the mount's Speed lasts. |
| `paceScale` | `2.2` | Blocks per tick a mount covers per point of its movement speed attribute. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Taming leading Enchanting makes the **Runic Packmaster**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#taming)

[← Previous](/adapt/mutation-abilities/taming#discovery "Wayfaring Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#excavation "Earthen Packmaster")

### Pet Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon.b6b1d3a2bd60-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon.cea9c93c1a0e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pet Siphon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon-pack.0d273063e83b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pet Siphon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon-pack.8f6d032b5ab0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pet Siphon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon-plain.b8ebada88979-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pet Siphon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/1-pet-siphon-plain.02ccbe48e396-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Arcane Siphon](/adapt/19-skill-enchanting#arcane-siphon-enchanting-arcane-siphon).

Your pets recover Arcane Siphon experience and the strongest enchantment as a book. Enough different enchantments guarantee the book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `payoutByLevel` | `0.5, 0.75, 1` | Share of the siphoned experience paid at levels 1, 2 and 3. |
| `experiencePerEnchant` | `3` | Experience points dropped per enchantment on the victim's gear at the full payout. |
| `bookOneInByLevel` | `20, 15, 10` | One kill in this many drops an enchanted book, at levels 1, 2 and 3. |
| `guaranteedAtByLevel` | `4, 3, 2` | Different enchantments on a victim needed for one guaranteed book. |

### Orb Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch.74ce0af9e81a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orb Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch.6550c0ac99ce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Orb Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch-pack.343bf3e2d4a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Orb Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch-pack.2ba008c8fa1a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Orb Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch-plain.ec183f8bd8f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Orb Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/2-orb-fetch-plain.c49e5c01a121-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Fetch](/adapt/31-skill-taming#fetch-tame-fetch).

Idle wolves carry distant experience orbs to you. Stand a wolf up empty-handed to send it for an orb immediately.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `pickupReach` | `3` | Distance in blocks within which orbs are left for you to pick up. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Warded Guardian

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Guardian" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian.a691728a7f5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warded Guardian" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian.64fcbc85b3cb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Warded Guardian, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian-pack.251a1ca8f0b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Warded Guardian, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian-pack.d455cc952989-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Warded Guardian, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian-plain.c35a83506686-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Warded Guardian, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-enchanting/3-warded-guardian-plain.573e3074dbb6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a pet leaps in front of a shot for you through Blood Bond, it takes less damage for each level of Protection on the armor you wear, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerLevelByLevel` | `0.02, 0.03, 0.04` | Share of the pet's damage cut per Protection level on your armor, at levels 1, 2 and 3. |
| `maxCut` | `0.8` | Largest share of the pet's damage the Protection cuts. |

## Excavation {#excavation .pt-4 .pt-md-0}

Taming leading Excavation makes the **Earthen Packmaster**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#taming)

[← Previous](/adapt/mutation-abilities/taming#enchanting "Runic Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#golemancy "Clockwork Packmaster")

### Truffle Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Truffle Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound.a9640c59570f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Truffle Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound.bc9478fec79c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Truffle Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound-pack.f8a98b403ff6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Truffle Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound-pack.40b33390f71d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Truffle Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound-plain.d340dc8f982a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Truffle Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/1-truffle-hound-plain.cdcd9fd6e5c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Fetch](/adapt/31-skill-taming#fetch-tame-fetch) and [Treasure Hunter](/adapt/20-skill-excavation#treasure-hunter-excavation-treasure-hunter).

Stand a wolf up empty-handed to dig for treasure in nearby soft ground. Idle wolves also dig on their own.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `digMillisByLevel` | `60000, 45000, 30000` | Time between two digs at levels 1, 2 and 3, in milliseconds. |
| `wolfRadius` | `16` | Radius around you searched for an idle wolf, in blocks. |
| `digRadius` | `6` | Radius around the wolf searched for soft ground, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |

### Pack Mule

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Mule" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/2-pack-mule.174b691e89bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Mule, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/2-pack-mule-pack.4bfa2780e9ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Mule, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/2-pack-mule-plain.ae783fd8ffac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Shovel Drop to Inventory](/adapt/20-skill-excavation#shovel-drop-to-inventory-excavation-drop-to-inventory).

Passive: when you dig with a shovel and a drop does not fit in your inventory, a donkey, mule or llama of yours nearby catches it in its saddlebag instead. Sneak and right-click the animal with an empty hand to take everything out. Contents are lost if it dies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest the pack animal can be from you at levels 1, 2 and 3, in blocks. |
| `slots` | `15` | Slots in the pack animal's saddlebag. |
| `digMillis` | `1000` | How long after a shovel break its spilled drops are caught, in milliseconds. |

### Dirt Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield.e7f3a8b1035e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dirt Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield.420f46ebe598-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dirt Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield-pack.82e2acb20167-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dirt Shield, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield-pack.02e4d83db4a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dirt Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield-plain.d15a485cfec0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dirt Shield, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-excavation/3-dirt-shield-plain.144f9e5be2ba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Clod Hurler](/adapt/20-skill-excavation#clod-hurler-excavation-clod-hurler).

Passive: when a pet leaps in front of a shot for you through Blood Bond, it kicks a clod of dirt back at the shooter, damaging it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clodDamageByLevel` | `2, 3, 4` | Damage of the clod at levels 1, 2 and 3. |
| `reach` | `32` | Farthest shooter the clod reaches, in blocks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Taming leading Golemancy makes the **Clockwork Packmaster**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#taming)

[← Previous](/adapt/mutation-abilities/taming#excavation "Earthen Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#herbalism "Verdant Packmaster")

### Pack of Iron

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack of Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/1-pack-of-iron.986542ac4456-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack of Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/1-pack-of-iron.326f0159dc68-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack of Iron, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/1-pack-of-iron-pack.71f4e5e81984-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack of Iron, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/1-pack-of-iron-plain.8ac4c82682f4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Passive: your golems count as pets. In Alpha's aura they hit harder, have more health and get its Speed and Regeneration, and with Blood Bond part of each hit you take moves onto nearby golems. Right-click a mob with the Beastmaster's Whistle to send nearby golems at it, or sneak and right-click to call them to you.

| Key | Default | What it does |
|---|---|---|
| `buffAtFirstLevel` | `0.15` | Golem damage and health bonus inside Alpha's aura at level 1. 0.15 is 15%. |
| `buffAtTopLevel` | `0.35` | Golem damage and health bonus inside Alpha's aura at the top level. |
| `shareAtFirstLevel` | `0.1` | Share of each hit you take moved to your golems at level 1, with Blood Bond, at most Blood Bond's own share. |
| `shareAtTopLevel` | `0.2` | Share of each hit you take moved to your golems at the top level, with Blood Bond, at most Blood Bond's own share. |
| `maxSharers` | `2` | Most golems that share one hit. |
| `golemHealthFloor` | `0.25` | Share of its maximum health a golem keeps before it stops sharing. 0.25 is 25%. |
| `minimumShared` | `1` | Smallest hit that is shared. |
| `whistleRangeAtFirstLevel` | `16` | Reach of the whistle's command and recall at level 1, in blocks. |
| `whistleRangeAtTopLevel` | `32` | Reach of the whistle's command and recall at the top level, in blocks. |
| `commandMillis` | `15000` | How long a whistled golem attacks before it returns to its work, in milliseconds. |
| `cooldownMillis` | `2000` | Cooldown between two whistle commands to golems, in milliseconds. |

### Iron Steed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Steed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed.cadd41fefa2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Steed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed.7fbeae244aa7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Steed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed-pack.9b934dc06e03-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Steed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed-pack.bb89380ca0d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Steed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed-plain.c30d7f064e6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Steed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/2-iron-steed-plain.8685c15b37b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Requires [Iron Frame](/adapt/34-skill-golemancy#iron-frame-golem-iron-frame) and [Alpha](/adapt/upgrades/taming#alpha-upgraded-taming-alpha).

Ride a saddled iron golem you own. Steer it directly at horse speed, and it throws creatures it runs into.

How to use: Right-click your iron golem with a saddle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.9, 1.05, 1.2` | Riding speed as a share of a horse's at levels 1, 2 and 3. 0.9 is 90%. |
| `horseBlocksPerTick` | `0.485` | A horse's walking speed in blocks per tick. |
| `horsePathSpeed` | `1.6` | A horse's walking speed in the golem's path speed units, used where movement is not predicted. |
| `pathStride` | `4` | Blocks ahead the golem walks toward each step where movement is not predicted. |
| `stepHeight` | `1.5` | Height in blocks the golem steps up while ridden. |
| `trampleCooldownMillis` | `2000` | Minimum milliseconds between tramples of the same creature. |
| `trampleReach` | `1` | How far in front of the golem it tramples, in blocks. |
| `trampleLeeway` | `0.25` | Blocks above and below the golem's body that the trample box also reaches. |
| `fallbackAttack` | `15` | Attack damage assumed for a golem that reports none; the throw deals half of it plus up to all of it. |
| `pushForward` | `0.5` | Horizontal push of a trampled creature, in blocks per tick. |
| `lift` | `0.5` | Upward speed of a trampled creature, in blocks per tick. |
| `strideVolume` | `0.9` | Volume of each footfall. |
| `gateCap` | `256` | Trample entries kept before expired ones are dropped. |

### Iron Ward

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward.2440eeb91125-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward.c40b25320e3b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Ward, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward-pack.8ecd38970e63-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Ward, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward-pack.b89b98345e06-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Ward, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward-plain.a19c74b57f97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Ward, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-golemancy/3-iron-ward-plain.efbb60eec80e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Creatures that hit your pets near one of your golems turn on the golem instead, and hurt pets heal beside your golems.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadius` | `16` | How far from the pet a golem of yours still guards it, in blocks. |
| `tauntTicksByLevel` | `100, 140, 180` | How long the attacker is held on the golem, in ticks, at levels 1, 2 and 3. |
| `regenByLevel` | `2, 3, 4` | Health a hurt pet regenerates each second beside a golem, at levels 1, 2 and 3. |
| `healRadius` | `4` | How close to a golem a pet must stand to regenerate, in blocks. |
| `healThreshold` | `0.5` | Share of its maximum health a pet must be below to regenerate. 0.5 is half. |
| `perAttackerMillis` | `5000` | Minimum milliseconds between taunts of the same attacker. |
| `gateCap` | `256` | Attacker entries kept before expired ones are dropped. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Taming leading Herbalism makes the **Verdant Packmaster**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#taming)

[← Previous](/adapt/mutation-abilities/taming#golemancy "Clockwork Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#hunter "Feral Packmaster")

### Full Bellies

<div class="adapt-demo">
<video aria-label="First-person demonstration of Full Bellies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies.697792083d08-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Full Bellies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies.430110106e78-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Full Bellies, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies-pack.598d35db50b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Full Bellies, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies-pack.e4620d22061c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Full Bellies, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies-plain.182db776db9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Full Bellies, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/1-full-bellies-plain.8b851955b56a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

Part of the damage your pets take within reach comes out of your food and saturation instead, using Iron Stomach's absorb. It stops when your food would fall below the floor, so you can still sprint.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.35, 0.5, 0.65` | Share of a pet's hit paid from your food and saturation at levels 1, 2 and 3. |
| `radius` | `24` | Farthest a pet can be from you for its hits to be paid from your food, in blocks. |
| `foodFloor` | `7` | Food and saturation your bar never drops below to pay for a pet. |
| `cueGapMillis` | `400` | Least time between two absorb cues for one owner, in milliseconds. |
| `bellyHeight` | `0.9` | Height above your feet the absorb ribbon starts from, in blocks. |

### Grazing Herd

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grazing Herd" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd.386a08183c7d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grazing Herd" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd.abd80be9e611-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grazing Herd, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd-pack.4fb2e665c82a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grazing Herd, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd-pack.b7f0b88fb22f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grazing Herd, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd-plain.3aec0024203a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grazing Herd, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/2-grazing-herd-plain.e6feb5122f62-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Wildgrowth](/adapt/upgrades/herbalism#wildgrowth-upgraded-herbalism-wildgrowth).

Each Wildgrowth pulse ages baby animals in its reach and shortens the breeding wait of adults. Animals bred inside your Wildgrowth aura can come with a twin. Other players' tamed animals are skipped, and nothing happens in a crowded herd.

This ability is passive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ageSecondsByLevel` | `20, 40, 60` | Seconds each pulse ages a baby and takes off an adult's breeding wait, at levels 1, 2 and 3. |
| `twinChanceByLevel` | `0.25, 0.5, 0.75` | Chance an animal bred inside your aura comes with a twin, at levels 1, 2 and 3. |
| `herdCap` | `24` | Animals within the herd radius at which the ability stops working. |
| `herdRadius` | `16` | Radius around you in which animals count toward the herd cap, in blocks. |
| `babyAgeTicks` | `-24000` | Age a twin is born with, in ticks; negative is a baby. |
| `cueCap` | `8` | Most animals that show the growth cue per pulse. |

### Fed for War

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed for War" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war.709de0617905-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fed for War" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war.8519f21581f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fed for War, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war-pack.246480320fd5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fed for War, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war-pack.f883ad8fef10-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fed for War, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war-plain.dbccfc053cbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fed for War, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-herbalism/3-fed-for-war-plain.0ed5f2da90c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Food you eat heals the pets near you by twice its hunger value and gives them Strength and Speed. A new meal refreshes the effects, and each pet can be fed again after a short wait.

How to use: Eat near your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healMultiplier` | `2` | Health a pet gets per point of the food's hunger value. |
| `strengthByLevel` | `0, 1, 1` | Strength amplifier at levels 1, 2 and 3; 0 is Strength I, 1 is Strength II. |
| `speedAmplifier` | `0` | Amplifier of the Speed effect; 0 is Speed I. |
| `durationTicksByLevel` | `400, 600, 900` | How long the effects last at levels 1, 2 and 3, in ticks. |
| `petGapMillisByLevel` | `10000, 8000, 6000` | Time before the same pet is fed again, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `24` | Farthest a pet can be from you when you eat, in blocks. |
| `mouthHeight` | `1.4` | Height above your feet the crumbs start from, in blocks. |

## Hunter {#hunter .pt-4 .pt-md-0}

Taming leading Hunter makes the **Feral Packmaster**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#taming)

[← Previous](/adapt/mutation-abilities/taming#herbalism "Verdant Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#kinetics "Kinetic Packmaster")

### Hound's Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hound's Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry.1214ce399c95-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hound&#x27;s Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry.33817c5c8cec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hound's Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry-pack.200a186c251f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hound&#x27;s Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry-pack.d52c68885bda-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hound's Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry-plain.34ab164e0b74-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hound&#x27;s Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/1-hounds-quarry-plain.b3ce44eb77f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your pet's bite leaves a mob badly wounded, the mob leaves Stalker's Trail's blood trail that only you can see. Mobs your pets kill may also drop its trophies, such as extra leather, bones or a head. Works only while you hold Stalker's Trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `woundShareByLevel` | `0.5, 0.6, 0.75` | Health share at or below which a pet's bite starts the blood trail, at levels 1, 2 and 3. |
| `trophyRollByLevel` | `0.33, 0.66, 1` | Chance a pet's kill rolls your trophies as a precise kill, at levels 1, 2 and 3. |

### Long Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch.3e6f03b77b7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch.e87b6745dd1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch-pack.8fe200c1c598-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Long Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch-pack.acd63c20b7d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch-plain.91ec091298c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Long Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/2-long-fetch-plain.bcb8105b0d9e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Fetch](/adapt/31-skill-taming#fetch-tame-fetch).

Passive: while you hold One Mind, when you kill a mob too far away for One Mind's fetch, such as with a bow, your idle wolves run out to its drops and bring them back to your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 36, 48` | Farthest kill whose drops are fetched at levels 1, 2 and 3, in blocks. |
| `fetchRange` | `9` | Distance within which Fetch already brings drops, so these are left to it, in blocks. |
| `maxWolves` | `3` | Most wolves sent for one kill. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `20000` | Longest one trip may take before it is given up, in milliseconds. |

### Wounded Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack.8365e0a7bb4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wounded Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack.0f06de9cb3a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wounded Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack-pack.04a17f9efeb8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wounded Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack-pack.f56af510653e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wounded Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack-plain.52930c58ea9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wounded Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-hunter/3-wounded-pack-plain.29830ae38050-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Blood Frenzy, when Blood Bond saves one of your pets from death, your melee hits deal extra damage for a few seconds, as if Blood Frenzy had set off at low health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `millisByLevel` | `6000, 8000, 10000` | How long the Adrenaline lasts at levels 1, 2 and 3, in milliseconds. |
| `healthShare` | `0.5` | Health share the Adrenaline counts you at. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Taming leading Kinetics makes the **Kinetic Packmaster**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#taming)

[← Previous](/adapt/mutation-abilities/taming#hunter "Feral Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#nether "Infernal Packmaster")

### Bouncing Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bouncing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack.51c97b9c625f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bouncing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack.74b36151b0df-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bouncing Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack-pack.990c276c5f10-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bouncing Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack-pack.a3e96c886173-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bouncing Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack-plain.d9734b8d5406-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bouncing Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/1-bouncing-pack-plain.7079103db0e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Rubber Soul](/adapt/23-skill-kinetics#rubber-soul-kinetics-rubber-soul).

Passive: while you hold Featherweight, your pets take less fall damage and bounce when they land. A pet that bites while dropping from a few blocks up hits harder, like a small mace smash. It needs the bounciness attribute and is left out on server versions without it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of a pet's fall damage taken away at levels 1, 2 and 3. |
| `pounceBlocksByLevel` | `3, 5, 7` | Fall height in blocks a pounce counts as, at levels 1, 2 and 3. |
| `pounceHeight` | `3` | Height in blocks a pet must drop from for its bite to count as a pounce. |
| `smashShare` | `0.4` | Share of a full mace smash a pounce deals, so a pet's smash stays small. |
| `bounce` | `0.35` | Upward speed a pet bounces with after a fall. |

### Catapult Recall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catapult Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall.8d7500eef32a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catapult Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall.24ab026296ff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Catapult Recall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall-pack.604b7dbd6e53-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Catapult Recall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall-pack.9ce85857d4cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Catapult Recall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall-plain.56bada9a22bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Catapult Recall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/2-catapult-recall-plain.3e4b71578d87-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Windburst](/adapt/23-skill-kinetics#windburst-kinetics-windburst).

Sneak and right-click with the Beastmaster's Whistle to recall your nearest pet within range (One Mind's recall). The pet lands beside you with a gust that throws hostile mobs near you away. Works only while you hold Comet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 36, 48` | Farthest pet the recall brings back at levels 1, 2 and 3, in blocks. |
| `landedWithin` | `4` | Distance in blocks within which the recalled pet counts as already beside you. |
| `burstRadius` | `4` | Radius of the landing Windburst, in blocks. |
| `burstStrength` | `1.1` | Outward push of the Windburst. |
| `burstLift` | `0.4` | Upward lift of the Windburst. |
| `petHop` | `0.35` | Hop the landing pet makes. |

### Lunging Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lunging Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard.bdecb526e005-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lunging Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard.755c4304dbaa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lunging Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard-pack.5c6d705b05b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lunging Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard-pack.a7acd09d0d7c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lunging Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard-plain.ad1c8c913861-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lunging Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-kinetics/3-lunging-guard-plain.23a5fae3a069-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Lunge Conductor](/adapt/23-skill-kinetics#lunge-conductor-kinetics-lunge-conductor).

Passive: while you hold Blood Bond, a shot that no pet leapt in front of gets a second roll at Blood Bond's intercept chance, and this time a pet from farther away can dash in and take it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `3, 5, 8` | Blocks added to Guardian Instinct's reach at levels 1, 2 and 3. |
| `dashStrength` | `1.4` | Strength of the pet's dash toward you. |

## Nether {#nether .pt-4 .pt-md-0}

Taming leading Nether makes the **Infernal Packmaster**. [Swap lead to Nether](/adapt/mutation-abilities/nether#taming)

[← Previous](/adapt/mutation-abilities/taming#kinetics "Kinetic Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#pickaxes "Deep Packmaster")

### Hoglin Tamer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hoglin Tamer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/1-hoglin-tamer.2ad7ff14fd22-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hoglin Tamer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/1-hoglin-tamer-pack.fba05e9ae223-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hoglin Tamer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/1-hoglin-tamer-plain.ecaad8140580-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Wild Empathy](/adapt/31-skill-taming#wild-empathy-tame-wild-empathy).

Right-click a hoglin with crimson fungus to try to bond it, using one fungus per try. A bonded hoglin follows you, never attacks you or your pets, and fights mobs that hurt you or that you hit. Like any hoglin, it turns into a zoglin outside the Nether.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.45, 0.7, 1` | Chance one fungus bonds the hoglin at levels 1, 2 and 3. |
| `maxByLevel` | `1, 2, 3` | Most bonded hoglins near you at levels 1, 2 and 3. |
| `countRadius` | `64` | Radius in which your bonded hoglins are counted, in blocks. |
| `followRadius` | `32` | Radius around you in which bonded creatures follow, in blocks. |
| `followGap` | `6` | Distance from you past which a bonded creature walks back, in blocks. |
| `followSpeed` | `1.2` | Walking speed of a following creature. |

### Lava Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch.884bac8f8d25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch.8b42e24316bd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch-pack.e86c438b292e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch-pack.d592fadbe473-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch-plain.805c8fff8abd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/2-lava-fetch-plain.1442f9368872-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Fetch](/adapt/31-skill-taming#fetch-tame-fetch) and [Fire Resistance](/adapt/24-skill-nether#fire-resistance-nether-fire-resist).

Wolves can cross lava to rescue burning drops. Stand a wolf up empty-handed to search immediately. Fire protection on a drop lasts only during the rescue.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 20, 32` | Horizontal reach of the fetch at levels 1, 2 and 3, in blocks. |
| `verticalReach` | `3` | How far above or below your feet a burning drop may be, in blocks. |
| `wadeHeight` | `2` | How far above or below the drop a wolf may stand to be sent, in blocks. |
| `wolfRadius` | `16` | Radius around you searched for idle wolves, in blocks. |
| `maxWolves` | `2` | Most wolves sent each second. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `30000` | Longest one trip may take before it is given up, in milliseconds. |

### Pack Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest.cc876e581ab5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest.3756d73f26ef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest-pack.de74ec556a74-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest-pack.1605cf642327-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest-plain.f1f1a6db6b84-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-nether/3-pack-harvest-plain.34662b6c6f79-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: wither skeletons your pets kill drop part of Wither King's harvest: extra bones and coal, and a chance at a skull. Works only while you hold Wither King. Wither King itself does not pay for your pets' kills, so this share is all a pet kill drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Wither Harvest bonus bones, coal and skull chance at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Taming leading Pickaxes makes the **Deep Packmaster**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#taming)

[← Previous](/adapt/mutation-abilities/taming#nether "Infernal Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#ranged "Far-Sighted Packmaster")

### Stonebacked Pets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonebacked Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets.4d80724a04bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stonebacked Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets.7a81f28d7ff2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stonebacked Pets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets-pack.0782e82e4ae3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stonebacked Pets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets-pack.179c09604f00-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stonebacked Pets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets-plain.ee5d3cc43641-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stonebacked Pets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/1-stonebacked-pets-plain.7dc34ca58648-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Alpha, a pet of yours hit while standing on stone, deepslate or similar rock heals extra on top of Alpha's heal. From level 3, your pets deep underground near you also have Resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healMultiplierByLevel` | `1.75, 2, 2.5` | Multiplier on Tame Regeneration's heal while a pet stands on stone, at levels 1, 2 and 3. |
| `healGapMillis` | `6000` | Time between two extra heals of the same pet, in milliseconds, matching Tame Regeneration. |
| `resistanceLevel` | `3` | Ability level from which deep pets have Resistance I. |
| `resistanceBelowY` | `40` | Height below which pets have Resistance I. |
| `resistanceRadius` | `48` | Radius around you in which deep pets are protected, in blocks. |
| `resistanceTicks` | `60` | Ticks each Resistance refresh lasts. |

### Cave Warning

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Warning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/2-cave-warning.0e9d5bda9fcd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cave Warning, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/2-cave-warning-pack.d980c29ff9dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cave Warning, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/2-cave-warning-plain.495f057b1e03-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: for a few seconds after you break a block with a pickaxe, a creeper coming near you makes your nearest wolf growl, and the creeper glows red for you for a moment. Needs one of your wolves nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | How close a creeper comes before the warning, at levels 1, 2 and 3, in blocks. |
| `miningMillis` | `10000` | How long after breaking a block with a pickaxe you count as mining, in milliseconds. |
| `wolfRadius` | `16` | Farthest the warning wolf can be from you, in blocks. |
| `rewarnMillis` | `10000` | Time before the same creeper is warned about again, in milliseconds. |
| `glowTicks` | `80` | Ticks the creeper glows for you. |

### Den Strength

<div class="adapt-demo">
<video aria-label="First-person demonstration of Den Strength" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength.0354eb535db4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Den Strength" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength.2e2d13021ccf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Den Strength, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength-pack.8738c56812df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Den Strength, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength-pack.603178d986c7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Den Strength, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength-plain.364f997ec5a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Den Strength, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-pickaxe/3-den-strength-plain.4e697ab7c712-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stone Skin](/adapt/25-skill-pickaxes#stone-skin-pickaxe-stone-skin).

Passive: when one of your pets kills a mob deep underground, you gain a stack, and every few stacks raise your Resistance by a level, up to a cap. The stacks fade a few seconds after the last such kill. Works only while you hold Eternal Pick.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `3, 4, 5` | Most Stone Skin stacks pet kills build at levels 1, 2 and 3. |
| `stacksPerTier` | `2` | Stacks that make one Resistance tier. |
| `stackMillis` | `8000` | How long stacks last without another pet kill, in milliseconds. |
| `effectTicks` | `100` | Ticks the Resistance lasts after each pet kill. |
| `belowY` | `50` | Height below which a kill counts as below ground. |

## Ranged {#ranged .pt-4 .pt-md-0}

Taming leading Ranged makes the **Far-Sighted Packmaster**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#taming)

[← Previous](/adapt/mutation-abilities/taming#pickaxes "Deep Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#rift "Rifted Packmaster")

### Llama Artillery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Llama Artillery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery.8ff9f28d1256-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Llama Artillery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery.11fc15ea3931-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Llama Artillery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery-pack.b39d02d98c51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Llama Artillery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery-pack.629baba422db-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Llama Artillery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery-plain.ea1834134dbf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Llama Artillery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/1-llama-artillery-plain.ec5a5ff3fc02-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your llamas within 32 blocks come to your side when you fight and spit at whatever you shoot or whatever hurts you. The spit slows, harder with Pinning Shot, and floats with Floaters at level 3.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spitMillisByLevel` | `3000, 2000, 1250` | Time between two spits of one llama at levels 1, 2 and 3, in milliseconds. |
| `spitRange` | `16` | Radius around you in which your llamas spit, in blocks. |
| `rallyRadius` | `32` | Radius around you from which your unleashed llamas walk over when you fight, in blocks. |
| `rallyStartDistance` | `6` | How far from you a llama must be before it walks over, in blocks. |
| `rallyMillis` | `10000` | Shortest time between two walks of one llama, in milliseconds. |
| `rallySpeed` | `1.2` | Walking speed of a llama coming to you. |
| `baseSlowTicks` | `20` | Ticks of Slowness the spit gives without Pinning Shot. |
| `baseSlowAmplifier` | `0` | Amplifier of the spit's Slowness without Pinning Shot, 0 for Slowness I. |
| `pinTicks` | `40` | Ticks of Slowness the spit's Pinning Shot gives. |
| `pinAmplifier` | `1` | Amplifier of the spit's Slowness, 0 for Slowness I. |
| `floatTicks` | `30` | Ticks of Levitation the spit's Floaters gives. |
| `floatersLevel` | `3` | Ability level from which the spit carries Floaters. |
| `spitSpeed` | `1.5` | Launch speed of a llama's spit bolt, in blocks per tick. |
| `spitGravity` | `0.06` | Downward pull on a llama's spit bolt each tick. |

### Arrow Hounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds.835aef09b0b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds.5da4c9d996ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arrow Hounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds-pack.88bc2e5874e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arrow Hounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds-pack.ea6250060dc9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arrow Hounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds-plain.90d81cce219a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arrow Hounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/2-arrow-hounds-plain.dbe0a88df80e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Fetch](/adapt/31-skill-taming#fetch-tame-fetch).

Idle wolves retrieve missed arrows. Stand a wolf up empty-handed to send it for your arrow immediately.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 24` | Reach of the fetch at levels 1, 2 and 3, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Pack Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley.481f49028628-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley.6c44ab1c3c2d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley-pack.9fe9fab73fd2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley-pack.f32f9c3c85c0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley-plain.be85bb61dd8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-ranged/3-pack-volley-plain.3adf4c6860e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each mob one of your pets kills charges your next arrows, and each charged arrow you shoot pierces through one more mob. A new pet kill refills the charges instead of adding to them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `2, 4, 6` | Arrows charged by one pet kill at levels 1, 2 and 3; a new kill refills, it does not add. |

## Rift {#rift .pt-4 .pt-md-0}

Taming leading Rift makes the **Rifted Packmaster**. [Swap lead to Rift](/adapt/mutation-abilities/rift#taming)

[← Previous](/adapt/mutation-abilities/taming#ranged "Far-Sighted Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#seaborne "Tidal Packmaster")

### Blinking Pets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blinking Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets.bcb13aff3789-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blinking Pets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets.1895c24ec96d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blinking Pets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets-pack.60d59a5a8b8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blinking Pets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets-pack.4cd55a128cd6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blinking Pets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets-plain.1d1417716b72-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blinking Pets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/1-blinking-pets-plain.8d14b88cf781-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Rift Blink](/adapt/27-skill-rift#rift-blink-rift-blink).

Passive: while you hold Phase Step, a pet of yours that is far from the mob it is chasing, or lagging behind you, teleports a short way toward it and arrives with Resistance for a moment. Sitting pets stay put.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkByLevel` | `6, 8, 10` | Longest blink at levels 1, 2 and 3, in blocks. |
| `petGapMillisByLevel` | `6500, 4500, 3000` | Time between two blinks of the same pet at levels 1, 2 and 3, in milliseconds. |
| `targetGap` | `6` | Distance from its target past which a pet blinks toward it, in blocks. |
| `lagGap` | `8` | Distance from you past which a pet blinks after you, in blocks. Keep it under 12, where the game already teleports a following pet to you. |
| `stopShort` | `2` | Blocks a blink stops short of its goal. |
| `watchRadius` | `48` | Radius around you in which pets are watched, in blocks. |
| `resistanceTicks` | `40` | Ticks of Resistance a pet arrives with. |

### Void Fetch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch.8430e5fe392e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch.f023ef1a27a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch-pack.d80c82719f10-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch-pack.e65c653fa487-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch-plain.963d54d7f8d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/2-void-fetch-plain.476ea8c4f553-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Fetch](/adapt/31-skill-taming#fetch-tame-fetch) and [Void Magnet](/adapt/27-skill-rift#void-magnet-rift-void-magnet).

Wolves carry nearby drops into your ender chest. Stand a wolf up empty-handed to send it out immediately.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsPerMinuteByLevel` | `8, 16, 32` | Most items sent to your ender chest each minute at levels 1, 2 and 3. |
| `range` | `9` | Range around you in which drops are fetched, in blocks, as Fetch's own range. |
| `wolfRadius` | `24` | Radius around you searched for idle wolves, in blocks. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `15000` | Longest one trip may take before it is given up, in milliseconds. |
| `maxTrips` | `3` | Most trips running for one player at a time. |

### Gate Home

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gate Home" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home.64621ee5375f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gate Home" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home.789d3dd44b2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gate Home, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home-pack.4476cad1cbf5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gate Home, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home-pack.f0a346fc335e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gate Home, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home-plain.608e9f627ae4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gate Home, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-rift/3-gate-home-plain.8af6d0222481-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Blood Bond saves one of your pets from death, the pet is sent on to the spot your bound Rift Gate recall gate leads to, out of the fight. You must carry a bound gate, which is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petGapMillisByLevel` | `300000, 180000, 120000` | Time before the same pet is sent home again, at levels 1, 2 and 3, in milliseconds. |
| `delayTicks` | `3` | Ticks after the save the pet is sent, so it lands after Last Breath's own recall. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Taming leading Seaborne makes the **Tidal Packmaster**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#taming)

[← Previous](/adapt/mutation-abilities/taming#rift "Rifted Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#stealth "Silent Packmaster")

### Sea Legs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Legs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs.df9d5acb8712-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sea Legs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs.e6b2d217ac79-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sea Legs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs-pack.d2d674bf8313-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sea Legs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs-pack.a2c08edb96e4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sea Legs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs-plain.a13a0b43eb6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sea Legs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/1-sea-legs-plain.f9ca3b7a7e7a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a horse, donkey, mule or camel you own swims where you look while you ride it in water, and does not throw you off unless you sneak. While you hold Leviathan, from level 2 your pets in water never run out of air, and from level 3 they also regenerate there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swimShareByLevel` | `0.5, 0.75, 1` | Swim speed as a share of the full swim speed at levels 1, 2 and 3. |
| `swimSpeed` | `0.3` | Full swim speed of a mount, in blocks per tick. |
| `floatSpeed` | `0.05` | Upward speed that keeps a swimming mount's head above water. |
| `breathLevel` | `2` | Ability level from which pets breathe underwater. |
| `regenLevel` | `3` | Ability level from which pets in water get Brine Skin's regeneration. |
| `regenTicks` | `40` | Ticks each refresh of the regeneration lasts. |
| `petRadius` | `24` | Radius around you in which pets breathe and heal, in blocks. |

### Tide Empathy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Empathy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/2-tide-empathy.7696a9d5cd03-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tide Empathy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/2-tide-empathy-pack.39878511601b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tide Empathy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/2-tide-empathy-plain.f17dbe062768-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Wild Empathy](/adapt/31-skill-taming#wild-empathy-tame-wild-empathy).

Right-click an axolotl with a bucket of tropical fish, or a turtle with seagrass, to try to bond it. Each try uses the fish (you keep a water bucket) or one seagrass. A bonded axolotl or turtle follows you around.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.45, 0.7, 1` | Chance one feeding bonds the creature at levels 1, 2 and 3. |
| `followRadius` | `32` | Radius around you in which bonded creatures follow, in blocks. |
| `followGap` | `6` | Distance from you past which a bonded creature walks back, in blocks. |
| `followSpeed` | `1.2` | Walking speed of a following creature. |

### Drowned Glory

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Glory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory.3ac679341792-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drowned Glory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory.c85a919f5f0b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drowned Glory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory-pack.17fbc2bc0dad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Drowned Glory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory-pack.c891bb88eafa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drowned Glory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory-plain.12998dbec83a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Drowned Glory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-seaborne/3-drowned-glory-plain.86d74ed4e196-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A pet kill in water gives you Dolphin's Grace and Conduit Power. Your nearby pets gain Water Breathing and Speed II.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `100, 160, 240` | Duration of both effects at levels 1, 2 and 3, in ticks. |
| `packRadius` | `16` | Range in blocks for the pack's breathing and speed effects. |

## Stealth {#stealth .pt-4 .pt-md-0}

Taming leading Stealth makes the **Silent Packmaster**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#taming)

[← Previous](/adapt/mutation-abilities/taming#seaborne "Tidal Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#swords "Bladed Packmaster")

### Flanking Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flanking Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack.ee62e9a52697-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flanking Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack.1daa868d1327-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flanking Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack-pack.14f22fc909d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flanking Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack-pack.376209f53e64-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flanking Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack-plain.446f143e353b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flanking Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/1-flanking-pack-plain.02cfc4811720-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold Death Mark, a mob bitten by one of your pets loses track of you for a moment. Your next melee hit on it counts as an unseen Death Mark strike even if you are not sneaking: it kills a mob under the health cap outright, or steals an item from a tougher one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openMillisByLevel` | `1000, 2000, 3000` | How long after a bite your hit counts as unseen, at levels 1, 2 and 3, in milliseconds. |
| `targetGapMillisByLevel` | `8000, 6000, 4000` | Time before the same mob can be flanked again, at levels 1, 2 and 3, in milliseconds. |

### Cutpurse Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutpurse Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound.8701dc8fd49b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cutpurse Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound.c3cd4870a711-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cutpurse Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound-pack.faf6178a450b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cutpurse Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound-pack.4b7b241e405b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cutpurse Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound-plain.11d76d0f01e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cutpurse Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/2-cutpurse-hound-plain.44d835148b5f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold Death Mark, your pet's first bite on a pillager, vindicator, evoker, piglin or piglin brute may steal an item from that mob's loot, and the pet carries it back to you. Each mob can be robbed only once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.75, 0.9, 1` | Chance the first bite steals, at levels 1, 2 and 3. |
| `lootQuality` | `1` | Loot quality of the steal, as Cutpurse rolls it. |
| `walkSpeed` | `1.3` | Walking speed of a fetching wolf. |
| `tripMillis` | `20000` | Longest one trip may take before it is given up, in milliseconds. |

### Covering Smoke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Covering Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke.58b8b27112f4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Covering Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke.984a0f0d85ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Covering Smoke, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke-pack.4e3839f95608-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Covering Smoke, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke-pack.30c99f235d71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Covering Smoke, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke-plain.b0b784e7ca0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Covering Smoke, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-stealth/3-covering-smoke-plain.380ed0a758a9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3. Requires [Smoke Pellet](/adapt/29-skill-stealth#smoke-pellet-stealth-smoke-pellet).

Passive: while you hold Phantom Decoy, when a pet leaps in front of a shot for you through Blood Bond, it bursts into smoke. You turn invisible for a few seconds, and mobs hunting you nearby lose track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudTicksByLevel` | `40, 60, 80` | Ticks you stay hidden at levels 1, 2 and 3. |
| `loseRadius` | `16` | Radius in which mobs hunting you lose track of you, in blocks. |

## Swords {#swords .pt-4 .pt-md-0}

Taming leading Swords makes the **Bladed Packmaster**. [Swap lead to Swords](/adapt/mutation-abilities/swords#taming)

[← Previous](/adapt/mutation-abilities/taming#stealth "Silent Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#tragoul "Sanguine Packmaster")

### Blade Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blade Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack.534b0558a5b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blade Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack.9faa66382adf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blade Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack-pack.205b466e1425-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blade Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack-pack.f3388f74ae3a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blade Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack-plain.bfb9aad6d4f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blade Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/1-blade-pack-plain.88de5b75eefb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your pets' bites slow a target that is running away. While you hold Duelist's Verdict, their bites also deal extra damage to a target at low health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.7, 0.85, 1` | Share of your Swords strength the bites carry at levels 1, 2 and 3. |
| `hamstringTicks` | `60` | Slowness ticks a bite gives a fleeing target at the full share. |
| `hamstringAmplifier` | `1` | Amplifier of the bite's Slowness, 0 for Slowness I. |
| `fleeSpeed` | `0.18` | Horizontal speed in blocks per tick from which a target counts as fleeing. |
| `executeHealthShare` | `0.3` | Health share at or below which a target counts as wounded. |
| `executeBonus` | `0.4` | Extra bite damage on a wounded target at the full share. 0.4 is 40%. |

### Flowing Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flowing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack.44d2cc54f5ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flowing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack.6c4505feb1a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flowing Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack-pack.9ef372871519-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flowing Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack-pack.731c0dce0e8b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flowing Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack-plain.215ed85a0d16-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flowing Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/2-flowing-pack-plain.0b3a682e3c7b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Tempest Flow stacks (built by your sword hits), each bite from your pets near you deals extra damage for every stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Radius around you in which pets share your flow at levels 1, 2 and 3, in blocks. |
| `stackShareByLevel` | `0.5, 0.75, 1` | Share of your stacks the pets get at levels 1, 2 and 3. |
| `bonusPerStack` | `0.06` | Extra bite damage per shared stack. 0.06 is 6%. |

### Whetted Fangs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetted Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs.434ae87f4417-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Whetted Fangs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs.a40878fb4dba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Whetted Fangs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs-pack.6ebf7e71b9d9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Whetted Fangs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs-pack.28fa0338126a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Whetted Fangs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs-plain.7dde4d19b486-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Whetted Fangs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-swords/3-whetted-fangs-plain.88842899cc61-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Whetstone Ritual](/adapt/30-skill-swords#whetstone-ritual-sword-whetstone-ritual).

Sharpen the bites of nearby pets for ten minutes with a placed or carried grindstone. Higher ranks cost fewer levels.

How to use: Sneak and use a bone on a grindstone or in the air with a grindstone in your pack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Bite damage added at levels 1, 2 and 3. |
| `levelCostByLevel` | `3, 2, 1` | Experience levels the sharpening costs at levels 1, 2 and 3. |
| `sharpTicks` | `12000` | How long the sharpening lasts, in ticks. |
| `radius` | `24` | Radius around you in which pets are sharpened, in blocks. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Taming leading TragOul makes the **Sanguine Packmaster**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#taming)

[← Previous](/adapt/mutation-abilities/taming#swords "Bladed Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#unarmed "Iron-Fisted Packmaster")

### Pack Carrion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Carrion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion.1516208b0c23-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Carrion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion.980df86258ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Carrion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion-pack.e3b40fe28667-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Carrion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion-pack.d38580e17126-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Carrion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion-plain.2809fb95a8c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Carrion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/1-pack-carrion-plain.439b33192902-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when one of your pets kills a mob, the body bursts in Plague Nova's blood nova (a blast that hurts hostile mobs around it) at part of its damage. The pet heals by part of the damage the blast deals. Works only while you hold Plague Nova; Plague Nova's own nova does not fire on your pets' kills.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blastShareByLevel` | `0.5, 0.75, 1` | Share of your Corpse Explosion damage at levels 1, 2 and 3. |
| `healShareByLevel` | `0.5, 0.75, 1` | Share of the blast's damage the pet heals at levels 1, 2 and 3. |

### Bone Collar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar.f76d654e50d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar.1dad1c273293-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Collar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar-pack.5ac69b52141c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bone Collar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar-pack.870b55ddf175-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Collar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar-plain.8418351bdfe7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bone Collar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/2-bone-collar-plain.10d129235786-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Skeletal Servant](/adapt/32-skill-tragoul#skeletal-servant-tragoul-skeletal-servant).

Passive: while you hold Blood Bond, when one of your pets dies anyway (its Blood Bond save was still on cooldown), a skeletal servant rises where it fell and fights for you for a while. Each pet can rise at most once every several minutes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `riseTicksByLevel` | `600, 900, 1200` | Ticks the risen servant lasts at levels 1, 2 and 3. |
| `petGapMillis` | `600000` | Time before the same pet can rise again, in milliseconds. |

### Frailty Bite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frailty Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite.973537f334ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frailty Bite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite.4b1d6880b5ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Frailty Bite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite-pack.3cc46382290c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Frailty Bite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite-pack.f986b42864a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Frailty Bite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite-plain.dfefff63ab95-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Frailty Bite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-tragoul/3-frailty-bite-plain.0aaeac4ed335-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Curse of Frailty](/adapt/32-skill-tragoul#curse-of-frailty-tragoul-curse-of-frailty).

Your pets weaken what they bite. Biting a weakened hostile mob heals the pet. At level 3 bites also slow the target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weaknessTicksByLevel` | `40, 60, 80` | Weakness ticks a bite gives at levels 1, 2 and 3. |
| `slownessLevel` | `3` | Ability level from which bites also give Slowness. |
| `healByLevel` | `1, 2, 4` | Health regained by a pet biting an already weakened hostile mob. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Taming leading Unarmed makes the **Iron-Fisted Packmaster**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#taming)

[← Previous](/adapt/mutation-abilities/taming#tragoul "Sanguine Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#agility "Fleet Bloodbinder")

### Brawling Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawling Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack.ae1be62357b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brawling Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack.3733b02f986d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brawling Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack-pack.95d2bda1e761-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brawling Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack-pack.0487868961f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brawling Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack-plain.43e55eff5eb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brawling Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/1-brawling-pack-plain.0f1acd26f4d9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Disarm](/adapt/33-skill-unarmed#disarm-unarmed-disarm).

Passive: while you hold Unbroken Combo, your pets' bites may knock the held item out of a mob's hand; it drops only at that slot's own death drop chance. From level 2 each bite also slows the target, building up to a stronger Slowness, and from level 3 each pet's repeated bites on one target deal more damage with every bite.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `disarmChanceByLevel` | `0.1, 0.15, 0.2` | Chance a bite knocks a mob's held item away at levels 1, 2 and 3. |
| `disarmPickupDelayTicks` | `60` | Ticks before a disarmed mob can pick its item up again. |
| `pressureLevel` | `2` | Ability level from which bites press a Pressure Point. |
| `pressureMaxAmplifier` | `1` | Highest Slowness amplifier pressure points stack to. |
| `pressureTicks` | `40` | Ticks each pressure point's Slowness lasts. |
| `comboLevel` | `3` | Ability level from which each pet builds a combo. |
| `comboMaxStacks` | `5` | Most combo stacks one pet builds on a target. |
| `comboDamagePerStack` | `0.08` | Extra bite damage per combo stack past the first. 0.08 is 8%. |
| `comboWindowMillis` | `3000` | Longest gap between two bites that keeps the combo, in milliseconds. |

### Shared Stillness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness.56394f4f700b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness.e7bd4f54022d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Stillness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness-pack.3fd73b95b20b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shared Stillness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness-pack.1617d5a06086-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Stillness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness-plain.388119a900c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shared Stillness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/2-shared-stillness-plain.b151414c82ca-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak and have absorption hearts, such as from Meditation, your pets near you get Absorption worth a share of yours, lasting a few seconds after you stop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 1, 1.25` | Share of your absorption your pets gain at levels 1, 2 and 3. |
| `radius` | `8` | Radius around you in which pets share it, in blocks. |
| `holdTicks` | `60` | Ticks each refresh of the pets' absorption lasts. |

### Avenged Pet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Avenged Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet.97057a48e670-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Avenged Pet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet.39a065a29ef4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Avenged Pet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet-pack.3667c9eb7158-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Avenged Pet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet-pack.3445066d3548-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Avenged Pet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet-plain.263929397384-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Avenged Pet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/taming-unarmed/3-avenged-pet-plain.fe5c88eccb81-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Sucker Punch](/adapt/33-skill-unarmed#sucker-punch-unarmed-sucker-punch).

Passive: while you hold Titan Fists, when Blood Bond saves one of your pets from death, your next punch with an empty main hand within a few seconds deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 1.75, 2` | Damage multiplier of the charged punch at levels 1, 2 and 3. |
| `windowMillis` | `5000` | How long the charge waits for your punch, in milliseconds. |

## Fuel

An upgrade that overcharges with Taming's Fuel takes 1 bone or piece of meat. The settings are in `adaptations/adapt/taming/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `1` | Bones or pieces of meat taken per use, all of one kind. |

## See also

[← Swords](/adapt/mutation-abilities/swords) · [All mutations](/adapt/mutation-abilities) · [TragOul →](/adapt/mutation-abilities/tragoul)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Taming upgrades](/adapt/upgrades/taming). Skill: [Taming](/adapt/31-skill-taming).
