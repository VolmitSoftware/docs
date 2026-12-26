---
title: "Mutation Abilities - Rift"
description: "The abilities of every mutation Rift leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Ranged](/adapt/mutation-abilities/ranged) · [All mutations](/adapt/mutation-abilities) · [Seaborne →](/adapt/mutation-abilities/seaborne)

Choose a partner below to see the three abilities you get when **Rift** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/rift/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/rift/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Rift leading Agility makes the **Fleet Voidwalker**. [Swap lead to Agility](/adapt/mutation-abilities/agility#rift)

[← Previous](/adapt/mutation-abilities/ranged#unarmed "Iron-Fisted Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#architect "Stonewrought Voidwalker")

### Running Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink.12ccfafc1fbc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink.ee97b23e45e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Running Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink-pack.46b25c1f30fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Running Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink-pack.078ec756d371-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Running Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink-plain.453d8a5554b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Running Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink-plain.7658be30b887-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Blink, pearl or step through an anchor while sprinting and you land sprinting at Slipstream's full speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fullHoldTicksByLevel` | `120, 160, 200` | How long Slipstream's full speed is held while you keep sprinting, in ticks, at levels 1, 2 and 3. |
| `carryShareByLevel` | `0.75, 1, 1` | Share of your run speed kept along the blink at levels 1, 2 and 3. |
| `sprintGraceMillis` | `500` | How soon after the last sprint a blink still counts as taken at a run, in milliseconds. |
| `minSpeed` | `0.1` | Least kept speed, in blocks per tick, worth carrying; slower runs keep the blink's own push. |

### Slip Through

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slip Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through.21f108846947-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slip Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through.f9a2dbb91fd5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slip Through, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through-pack.3fa60b9a5f2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slip Through, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through-pack.3bab0b41b4bf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slip Through, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through-plain.528ee5668977-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slip Through, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through-plain.15e2b7d7d870-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

While you sprint, a melee hit passes through you and you flicker a step ahead. It recharges between phases.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobCooldownMillisByLevel` | `4000, 3000, 2000` | Time between phases against mobs, in milliseconds, at levels 1, 2 and 3. |
| `playerCooldownMillis` | `6000` | Time between phases against players, in milliseconds, at every level. |
| `shiftBlocks` | `1.5` | How far the flicker moves you along your run, in blocks. |

### Skywalk

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skywalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk.b0f7bb1fcbbe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skywalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk.a24ad81631cc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skywalk, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk-pack.f21dd6254c21-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skywalk, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk-pack.b532540baf97-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skywalk, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk-plain.703d7827fa82-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skywalk, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk-plain.bd50588d2442-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Phase Step](/adapt/upgrades/rift#phase-step-upgraded-rift-phase-step) and [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

In mid-air, Phase Step recharges at once after each blink, a few times before you must land, and every blink refills your air charges.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chainBlinksByLevel` | `2, 3, 4` | Blinks after the first of an airtime that skip Phase Step's recharge, at levels 1, 2 and 3. |
| `minGapMillis` | `400` | Least time between chained blinks, in milliseconds. |

## Architect {#architect .pt-4 .pt-md-0}

Rift leading Architect makes the **Stonewrought Voidwalker**. [Swap lead to Architect](/adapt/mutation-abilities/architect#rift)

[← Previous](/adapt/mutation-abilities/rift#agility "Fleet Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#axes "Cleaving Voidwalker")

### Sky Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sky Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing.4abd4dff6376-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sky Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing.029cb2ab9c35-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sky Footing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing-pack.3984597524a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sky Footing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing-pack.87bc9d1c4bae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sky Footing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing-plain.3f54676b3563-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sky Footing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing-plain.57c8387e0131-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Blink into open air and you land on a glass floor that holds you for a while. Build from it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `3, 3, 5` | Floor width in blocks at levels 1, 2 and 3; odd numbers center it on you. |
| `holdTicksByLevel` | `400, 800, 1200` | How long the floor lasts once you have left it, in ticks, at levels 1, 2 and 3. |
| `groundScanDepth` | `5` | Blocks under your feet searched for ground; any found means no floor. |
| `leaveDistance` | `8` | Distance from the floor in blocks that counts as having left it at once. |
| `offFloorGraceTicks` | `60` | Ticks off the floor before its timer starts. |
| `warnTicks` | `60` | Ticks the floor shows as cracked white glass before it goes. |
| `rejoinSlowFallTicks` | `200` | Ticks of Slow Falling given on your next login when you logged out standing on the floor. |
| `checkTicks` | `10` | Ticks between checks of whether you stand on the floor. |
| `attachedLimit` | `512` | Most blocks built off the floor that are tracked as part of it. |

### Mortar Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark.eea256ca53ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark.dde8d465aa49-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mortar Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark-pack.4a89c19c55ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mortar Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark-pack.cf9a23712106-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mortar Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark-plain.420e4bdfe6cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mortar Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark-plain.882f19b76a53-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Phase Step](/adapt/upgrades/rift#phase-step-upgraded-rift-phase-step) and [Brickbat](/adapt/12-skill-architect#brickbat-architect-brickbat).

Brickbat hits tag the creature for Phase Step, so your next blink swaps with it from farther away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusRangeByLevel` | `0, 8, 16` | Blocks added to Phase Step's swap range for a Brickbat tag, at levels 1, 2 and 3. |
| `slowTicksByLevel` | `30, 40, 50` | Slowness on a mob after a swap, in ticks, at levels 1, 2 and 3. |
| `slowAmplifier` | `2` | Slowness amplifier on a swapped mob; 2 is Slowness III. |
| `tagMillis` | `30000` | How long a Brickbat tag waits for your blink, in milliseconds. |
| `minPhaseStepLevel` | `2` | Phase Step level needed before a Brickbat hit tags. |

### Beat the Bounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Beat the Bounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds.9e4b3f7ec3c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Beat the Bounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds.5b46fb3535b7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Beat the Bounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds-pack.fa434f7dcb44-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Beat the Bounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds-pack.5667da08647a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Beat the Bounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds-plain.8c5ae9e17e86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Beat the Bounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds-plain.ea22ed143bba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Chalk Line](/adapt/12-skill-architect#chalk-line-architect-chalk-line).

Raise a chalk guide as a ward: hostile mobs that cross it are moved back outside.

How to use: Sneak and swap hands holding a chalk wand with a finished guide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Largest ward radius, or box half width, in blocks, at levels 1, 2 and 3. |
| `durationMillisByLevel` | `600000, 900000, 1200000` | How long the ward stands, in milliseconds, at levels 1, 2 and 3. |
| `movesPerSecondByLevel` | `2, 3, 4` | Most mobs moved out each second, at levels 1, 2 and 3. |
| `ownerRange` | `64` | How far you may go from the ward's center before it ends, in blocks. |
| `recastMillis` | `60000` | Wait after a ward ends before you can raise another, in milliseconds. |
| `slowTicks` | `60` | Slowness on a moved mob, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier on a moved mob; 1 is Slowness II. |
| `outsideBlocks` | `3` | Blocks past the line where a moved mob is set down. |
| `pushSpeed` | `1.2` | Speed of the push given to a mob that has no spot to be moved to. |
| `pushLift` | `0.35` | Upward speed of that push. |
| `scanTicks` | `10` | Ticks between scans for mobs inside the ward. |
| `wardDepth` | `4` | Blocks below the guide that still count as inside. |
| `wardHeight` | `24` | Blocks above the guide that still count as inside. |
| `lineTicks` | `40` | Ticks between redraws of the ward's line. |
| `lineSpacing` | `2` | Blocks between the motes of the ward's line. |
| `lineMaxPoints` | `128` | Most motes in the ward's line. |

## Axes {#axes .pt-4 .pt-md-0}

Rift leading Axes makes the **Cleaving Voidwalker**. [Swap lead to Axes](/adapt/mutation-abilities/axes#rift)

[← Previous](/adapt/mutation-abilities/rift#architect "Stonewrought Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#blocking "Shielded Voidwalker")

### Splitting Arrival

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival.0663945592aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival.a9f65de8e15c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splitting Arrival, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival-pack.610fa66ad3aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splitting Arrival, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival-pack.37737fca6a6d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splitting Arrival, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival-plain.c6f8b935fc00-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splitting Arrival, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival-plain.f61c7270e4e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl with an axe in your main hand, you smash the ground on arrival. Targets around you take damage, less at the edge, are launched, and have their armor shredded (armor points removed) for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2.5, 3, 4` | Smash radius in blocks at levels 1, 2 and 3. |
| `smashDamage` | `8` | Full Axe Ground Smash damage at its center. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of the full smash damage dealt at levels 1, 2 and 3. |
| `edgeShare` | `0.5` | Share of the center damage still dealt at the edge of the smash. |
| `force` | `0.9` | Speed the smash launches mobs with at its center. |
| `sunderArmor` | `2.25` | Armor removed by the Sunder stack. |
| `sunderToughnessRatio` | `0.5` | Share of the stack's armor shred also taken from armor toughness. |
| `sunderTicks` | `120` | Ticks the Sunder stack lasts. |

### Next in Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Next in Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line.adcb7d14c61b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Next in Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line.96968ab736d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Next in Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line-pack.999b9f72cec9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Next in Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line-pack.76134db66b22-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Next in Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line-plain.2177af784b61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Next in Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line-plain.72234cef72fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A full axe swing that kills blinks you to the next enemy nearby, swing recharged, armor shred carried over.

How to use: Kill a creature with a fully charged axe swing while another enemy is in sight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 8, 10` | How far the next enemy may be at levels 1, 2 and 3, in blocks. |
| `linksByLevel` | `3, 4, 5` | Most blinks in one chain at levels 1, 2 and 3. |
| `chainWindowMillis` | `2000` | Time without a kill that ends a chain, in milliseconds. |
| `minGapMillis` | `1000` | Least time between two blinks of a chain, in milliseconds. |
| `strengthGate` | `0.9` | Attack charge the killing swing needs, from 0 to 1. |
| `attackSpeedSurge` | `9` | Attack speed added, as a share of base, to refill the swing where the server cannot set the charge. |
| `surgeTicks` | `20` | Longest the attack-speed refill lasts, in ticks, when no hit ends it sooner. |

### Hatchet Door

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hatchet Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door.48068c7a39c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hatchet Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door.3a3e2b02a3ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hatchet Door, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door-pack.cd0bf69f8b11-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hatchet Door, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door-pack.f56954991f1c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hatchet Door, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door-plain.33b3fb0cbb4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hatchet Door, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door-plain.bb9c55826815-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter), [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave) and [Phase Step](/adapt/upgrades/rift#phase-step-upgraded-rift-phase-step).

Throw your axe and follow it: the moment it hits, you blink to where it struck and land mid-cleave.

How to use: Press swap-hands within 2 seconds after a thrown axe hits, then swing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `2000` | Time after the axe hits in which swap-hands still opens the door, in milliseconds. |
| `cleaveWindowMillis` | `1000` | Time after arriving in which the next axe swing is the cleave, in milliseconds. |
| `bonusByLevel` | `0.3, 0.45, 0.6` | Extra damage on the arrival swing at levels 1, 2 and 3, as a share of the hit. |
| `arcHalfDegrees` | `180` | Half the angle of the arrival cleave, in degrees; 180 strikes all round you. |

## Blocking {#blocking .pt-4 .pt-md-0}

Rift leading Blocking makes the **Shielded Voidwalker**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#rift)

[← Previous](/adapt/mutation-abilities/rift#axes "Cleaving Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#brewing "Distilled Voidwalker")

### Blink Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark.639879f95840-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark.9fa616ca1581-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blink Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark-pack.ec4aa67d932c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blink Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark-pack.022689d44dfb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blink Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark-plain.b19c54904ac5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blink Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark-plain.7540700f1cb7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Rift Blink](/adapt/27-skill-rift#rift-blink-rift-blink).

Passive: for a moment after each Phase Step blink (double jump to teleport where you look), hits from mobs and players cannot hurt you, and projectiles that hit you fly back at whoever shot them with a share of their damage. No shield is needed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `guardMillisByLevel` | `500, 750, 1000` | How long you block after a blink at levels 1, 2 and 3, in milliseconds. |
| `sentBackByLevel` | `0.5, 0.75, 1` | Share of a projectile's damage it deals when it hits its shooter, at levels 1, 2 and 3. |
| `returnSpeedFactor` | `0.9` | Speed of a sent back projectile as a share of its incoming speed. |

### Rift Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall.b29c4bc2fbf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall.c9cff84dcf2d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall-pack.5d81b070f3c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall-pack.d9636130e9d3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall-plain.0db5b4453d79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall-plain.ac816a074b99-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall).

Your Living Wall becomes a rift. Projectiles that hit its front fly back at their shooter, and hostile mobs that touch it are thrown back from it and slowed.

How to use: Plant Living Wall as usual: sneak with the shield raised for a second, then let go.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnShareByLevel` | `0.6, 0.8, 1` | Share of a projectile's damage it deals when it hits its shooter, at levels 1, 2 and 3. |
| `throwByLevel` | `6, 8, 10` | How far a hostile mob that touches the wall is thrown back from it, at levels 1, 2 and 3, in blocks. |
| `perMobSpacingTicks` | `40` | Ticks before the same mob can be thrown again. |
| `returnSpeedFactor` | `0.9` | Speed of a returned projectile as a share of its incoming speed. |
| `exitOffset` | `0.9` | How far in front of the glass a returned projectile restarts, in blocks. |
| `returnTrackTicks` | `60` | How long a returned projectile keeps its damage share, in ticks. |
| `contactReach` | `0.3` | How far from the glass a mob still counts as touching the wall, in blocks. |
| `scanTicks` | `5` | Ticks between checks for mobs touching the wall. |
| `shimmerTicks` | `20` | Ticks between redraws of the wall's shimmer, a multiple of the scan interval. |
| `slowTicks` | `40` | How long a thrown mob is slowed, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier on a thrown mob, where 1 is Slowness II. |

### Stepping Between

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stepping Between" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between.9ebe50765961-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stepping Between" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between.ec1a948666f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stepping Between, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between-pack.18130371fb31-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stepping Between, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between-pack.e097a5b8df30-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stepping Between, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between-plain.3a730b78c0b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stepping Between, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between-plain.811ce6db5939-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 9 s, 7 s at levels 1, 2 and 3. Requires [Phase Step](/adapt/upgrades/rift#phase-step-upgraded-rift-phase-step).

Raise your shield just after an ally is struck and you blink in front of them, facing the attacker. For a few seconds their hits from in front of you land on your shield instead.

How to use: Raise a shield within a second of a teammate, pet or golem being hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 7000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 40` | How far from you an ally may be struck for you to step in, at levels 1, 2 and 3, in blocks. |
| `raiseWindowTicks` | `20` | Ticks after an ally is struck in which raising a shield steps you in. |
| `coverTicksByLevel` | `60, 80, 100` | How long you cover the ally at levels 1, 2 and 3, in ticks. |
| `frontArcDegrees` | `120` | Width of the arc in front of you, in degrees, from which covered hits land on your shield. |
| `standOffset` | `1` | How far from the ally toward the attacker you arrive, in blocks. |
| `tetherTicks` | `10` | Ticks between redraws of the line from your shield to the ally. |

## Brewing {#brewing .pt-4 .pt-md-0}

Rift leading Brewing makes the **Distilled Voidwalker**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#rift)

[← Previous](/adapt/mutation-abilities/rift#blocking "Shielded Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#chronos "Timeless Voidwalker")

### True Pour

<div class="adapt-demo">
<video aria-label="First-person demonstration of True Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour.3678423790a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of True Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour.d8c335eeea54-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of True Pour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour-pack.d74534ac087a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of True Pour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour-pack.8fbc787820d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of True Pour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour-plain.6da723dec131-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of True Pour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour-plain.4a172c22149c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s.

Sneak-throw a splash or lingering potion and it breaks right where you aim. Harmful effects spare friends, helpful ones spare foes.

How to use: Sneak and throw a splash or lingering potion at something in sight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 36, 48` | Blocks the bottle can be sent, at levels 1, 2 and 3. |
| `splashRadius` | `4` | Blocks round the break point that count as the splash when looking for players. |
| `playerTellTicks` | `15` | Ticks a visible rift ring shows before a bottle breaks near a player you may fight. |
| `playerSpacingMillis` | `4000` | Milliseconds before the next throw near a player after one that gave a warning. |
| `maxTargets` | `16` | Most players looked for round the break point. |

### Slow Drip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slow Drip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip.2775a212121d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slow Drip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip.b87c79c19dd4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slow Drip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip-pack.0ef3d838dba7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slow Drip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip-pack.8d914929376e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slow Drip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip-plain.c4cc4063bfb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slow Drip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip-plain.227ecdfb86a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Beneficial potions in your ender chest are drunk one by one as their effects run out, and each lasts longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `2, 3, 4` | Effects that can drip at once at levels 1, 2 and 3. |
| `durationMultiplierByLevel` | `2, 2.5, 3` | Multiple of the bottle's listed duration each effect runs for, at levels 1, 2 and 3. |
| `refillBelowTicks` | `60` | Ticks of an effect left when the next bottle is drawn. |
| `milkPauseMillis` | `10000` | Milliseconds the drip stops after milk. |
| `cappedEffects` | `"minecraft:resistance", "minecraft:health_boost"` | Effects whose dripped level is limited to cappedAmplifier. |
| `cappedAmplifier` | `0` | Highest level a capped effect drips at, counted from 0 for level I. |
| `neverDrip` | `"minecraft:absorption"` | Effects that never drip. |

### Left Behind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Left Behind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind.02e78877f8d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Left Behind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind.4c5bd982f899-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Left Behind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind-pack.cb4bc7ffb2da-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Left Behind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind-pack.e57884f14637-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Left Behind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind-plain.213809d5a676-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Left Behind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind-plain.a035834a87fe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A Phase Step blink or pearl landing strips your harmful effects and leaves them on the creatures where you stood.

How to use: Blink with Phase Step or land a thrown pearl while an effect afflicts you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Radius in blocks round the departure point that takes the effects, at levels 1, 2 and 3. |
| `targetsByLevel` | `3, 4, 6` | Most creatures that take the effects, at levels 1, 2 and 3. |
| `durationShareByLevel` | `1, 1.25, 1.5` | Share of each effect's remaining time its new bearer gets, at levels 1, 2 and 3. |
| `harmfulEffects` | `"minecraft:poison", "minecraft:wither", "minecraft:slowness", "minecraft:weakness", "minecraft:mining_fatigue", "minecraft:hunger", "minecraft:nausea", "minecraft:blindness", "minecraft:darkness"` | Effects a blink strips from you and moves. |

## Chronos {#chronos .pt-4 .pt-md-0}

Rift leading Chronos makes the **Timeless Voidwalker**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#rift)

[← Previous](/adapt/mutation-abilities/rift#brewing "Distilled Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#crafting "Forged Voidwalker")

### Blink Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake.7df22a524b0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake.bbf5553d3f52-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blink Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake-pack.09adffaa15d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blink Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake-pack.69048c4fb607-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blink Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake-plain.ba14b68cce96-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blink Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake-plain.07adbacd388b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: each Phase Step blink (double jump to teleport where you look) or ender pearl landing leaves a stasis field where you stood. The field is a sphere where mobs slow to a crawl and cannot jump, and projectiles hang still in the air, for a moment. It never slows players or your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubbleMillisByLevel` | `3000, 4000, 6000` | How long the bubble lasts at levels 1, 2 and 3, in milliseconds. |
| `radius` | `6` | Radius of the bubble in blocks. |
| `slownessAmplifier` | `5` | Slowness amplifier on mobs inside the bubble. |
| `jumpLockAmplifier` | `-6` | Jump lock on mobs inside the bubble, from 0 (none) to -6 (no jumping). |

### Taken Back

<div class="adapt-demo">
<video aria-label="First-person demonstration of Taken Back" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back.2dfb150d60a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Taken Back" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back.c0e1091901a3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Taken Back, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back-pack.6d8216ab4b88-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Taken Back, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back-pack.c16f29e2b899-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Taken Back, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back-plain.60d21d580737-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Taken Back, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back-plain.28ff73b5c95b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

A blink restores the health you had a few seconds before. Damage players dealt counts at half and doubles the cooldown.

How to use: Phase Step or land an ender pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `2000, 3000, 4000` | How far back the health peak is looked up at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `8, 12, 16` | Most health one blink restores at levels 1, 2 and 3, in health points. |
| `playerDamageShare` | `0.5` | Share of damage other players dealt that counts toward the restore. |
| `playerCooldownFactor` | `2` | Factor on the cooldown when any restored health came from player damage. |
| `blockingEffects` | `"minecraft:wither"` | Effects that stop the restore while you carry them. |

### Second Hand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand.d52ef6ec7d7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Second Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand.f4c080f3b805-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Second Hand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand-pack.c7eea0f98870-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Second Hand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand-pack.baa3337f6c3a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Second Hand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand-plain.f1541c1727a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Second Hand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand-plain.7571f74fef88-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 7 s, 6 s at levels 1, 2 and 3.

Blink out of a melee and a shade stays behind, repeating your blows on whatever stands next to it.

How to use: Phase Step within 4 seconds of landing a melee hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 7000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `4000` | How long after a melee hit a Phase Step blink still leaves the shade, in milliseconds. |
| `lifeMillisByLevel` | `3000, 4000, 5000` | How long the shade stays at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.45, 0.6, 0.75` | Share of each melee hit the shade repeats on mobs at levels 1, 2 and 3. |
| `playerShare` | `0.45` | Share of each melee hit the shade repeats on players, at every level. |
| `reach` | `3` | How far from the shade a hostile creature may stand to take the echo, in blocks. |
| `delayTicks` | `5` | Ticks between your blow and the shade's echo. |

## Crafting {#crafting .pt-4 .pt-md-0}

Rift leading Crafting makes the **Forged Voidwalker**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#rift)

[← Previous](/adapt/mutation-abilities/rift#chronos "Timeless Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#discovery "Wayfaring Voidwalker")

### Void Compactor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor.1767f591c04a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor.c246b2ba3678-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Compactor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor-pack.75a7ea3bdc30-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Compactor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor-pack.49d76658b240-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Compactor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor-plain.2fead76660b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Compactor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor-plain.8b9e9f8f5216-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 15 s, 6 s at levels 1, 2 and 3. Requires [Void Magnet](/adapt/27-skill-rift#void-magnet-rift-void-magnet).

Passive: Pocket Realm's magnet pulls nearby drops into your ender chest. While you sneak with it, any ingot, raw ore, coal, redstone, lapis, glowstone dust, diamond or emerald your ender chest holds enough of is pressed into blocks there. Blocks that do not fit go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 15000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `threshold` | `64` | Units of one material the ender chest must hold before a pass compacts it. |

### Conduit Crafter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Conduit Crafter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/2-conduit-crafter.1eafe86e0bf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Conduit Crafter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/2-conduit-crafter-pack.36de388c3cb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Conduit Crafter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/2-conduit-crafter-plain.edf7ead27f6a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: crafters touching one of your Rift Conduit containers (two containers linked with an ender pearl) learn the recipe they first craft with redstone. When you close the other container, they craft from what it sent over and the results come back to the container you closed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `craftsPerSecondByLevel` | `1, 2, 3` | Crafts each linked crafter makes per second at levels 1, 2 and 3. |
| `craftersByLevel` | `1, 2, 3` | Crafters touching the far container that work at levels 1, 2 and 3. |
| `maxRounds` | `64` | Most one-second rounds of crafting after one delivery. |

### Void Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/3-void-return.c300a3098c4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Return, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/3-void-return-pack.fa5dfea439bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Return, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/3-void-return-plain.1ce8232d6653-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a tool, weapon or piece of armor breaks, a share of the main material it was crafted from (the iron of an iron pickaxe, say) goes into your ender chest. What does not fit goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of the main crafting material returned at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Rift leading Discovery makes the **Wayfaring Voidwalker**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#rift)

[← Previous](/adapt/mutation-abilities/rift#crafting "Forged Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#enchanting "Runic Voidwalker")

### Waystones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Waystones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/1-waystones.d1849ed343fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Waystones, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/1-waystones-pack.65a4aaa721b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Waystones, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/1-waystones-plain.444d7ac770e7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Pocket Realm](/adapt/upgrades/rift#pocket-realm-upgraded-rift-pocket-realm).

Make a structure in your Atlas a waystone and travel to it from the Rift Eye: a 2 second channel and one ender pearl, in your world at levels 1 and 2 and from any dimension at level 3. Waystones never use up Rift Anchor slots.

| Key | Default | What it does |
|---|---|---|
| `waystonesByLevel` | `8, 16, 24` | Waystones a player may keep at levels 1, 2 and 3; they never count against the Rift Anchor cap. |
| `channelMillis` | `2000` | How long a waystone trip channels before the player arrives, in milliseconds. |
| `crossDimensionLevel` | `3` | Level from which a waystone in another dimension can be reached. |

### Horizon Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Horizon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap.7d27b907ef48-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Horizon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap.a0a9a1c0b022-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Horizon Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap-pack.26d3684e0016-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Horizon Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap-pack.4934f2e4411e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Horizon Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap-plain.ea7ad1cd91a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Horizon Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap-plain.a9339f02dfb5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 45 s, 30 s, 20 s at levels 1, 2 and 3. Requires [Phase Step](/adapt/upgrades/rift#phase-step-upgraded-rift-phase-step).

Leap far along your heading and land on the surface. Sneaking first shows the landing's biome and the nearest structure there. Costs 3 ender pearls after you land, and has a cooldown of its own.

How to use: Sneak, look level and press Phase Step's blink.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 30000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `192, 320, 512` | How far the leap carries you at levels 1, 2 and 3, in blocks. |
| `pearls` | `3` | Plain ender pearls one leap costs, taken only after you land. |
| `levelDegrees` | `20` | How far from level your view may tilt for the leap to start, in degrees. |
| `loadTimeoutMillis` | `3000` | How long the landing chunk may take to load before the leap is dropped, in milliseconds. |
| `landingSearch` | `3` | Blocks around the target column searched for a safe place to stand. |
| `previewStructureRadius` | `96` | Radius of the structure look at the landing, in blocks. |
| `previewSpacingMillis` | `5000` | Least time between two looks at the landing, in milliseconds. |

### Far Glance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far Glance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance.a7788aaf353c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Far Glance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance.7a3e220518c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Far Glance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance-pack.a45ea5958bf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Far Glance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance-pack.da8767c0c9dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Far Glance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance-plain.ad5c4aaef206-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Far Glance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance-plain.b2bab80f9b38-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Throw a pearl while sneaking to scout instead of travel: the creatures and containers around where it lands are outlined for you through walls, studied for Field Notes, and take extra damage from you for 15 seconds.

How to use: Sneak and throw an ender pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 16, 24` | Radius around the landing that is scouted at levels 1, 2 and 3, in blocks. |
| `durationTicks` | `300` | How long the outlines and the damage bonus last, in ticks. |
| `bonusByLevel` | `0.15, 0.2, 0.25` | Extra damage you deal to outlined creatures at levels 1, 2 and 3, as a fraction. |
| `maxCreatures` | `32` | Most creatures one glance outlines. |
| `maxContainers` | `16` | Most containers one glance outlines. |
| `containerTypes` | `"minecraft:chest", "minecraft:trapped_chest", "minecraft:barrel", "minecraft:spawner"` | Block types counted as containers to outline. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Rift leading Enchanting makes the **Runic Voidwalker**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#rift)

[← Previous](/adapt/mutation-abilities/rift#discovery "Wayfaring Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#excavation "Earthen Voidwalker")

### Lapis Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/1-lapis-rift.091f72af2836-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lapis Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/1-lapis-rift-pack.57fa766465b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lapis Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/1-lapis-rift-plain.13e07eb02125-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Inflated Pocket Dimension](/adapt/27-skill-rift#inflated-pocket-dimension-rift-inflated-pocket-dimension).

Passive: when you put an item in an enchanting table, lapis from your ender chest tops up the table's lapis slot, more at higher levels. Lapis left in the table goes to your inventory when you close it, as usual. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisByLevel` | `1, 2, 3` | Lapis the table is topped up to at levels 1, 2 and 3. |

### Orb Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift.5cd4d48146f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orb Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift.68f363cc9990-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Orb Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift-pack.72fd9fd1d937-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Orb Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift-pack.1b566e9fec4d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Orb Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift-plain.08041d892306-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Orb Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift-plain.6f75366b3923-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl, experience orbs near where you left are moved to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Blocks from where you left within which orbs come along, at levels 1, 2 and 3. |
| `maxOrbs` | `32` | Most orb entities moved by one teleport, at most 32. |

### Void Grind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind.ff9774204340-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind.ba67645063af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Grind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind-pack.944821fec478-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Grind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind-pack.775f63624e0d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Grind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind-plain.98fe4712a065-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Grind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind-plain.57956111c626-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Void Magnet](/adapt/27-skill-rift#void-magnet-rift-void-magnet).

Passive: while you sneak with Pocket Realm's magnet (it pulls nearby drops into your ender chest), enchanted tools, weapons and armor that drop within its reach are destroyed for experience, a share of what a grindstone gives. Your Soulforged linked item, thrown gear and gear near a recent player death are spared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 1, 1.25` | Share of the grindstone's experience paid at levels 1, 2 and 3. |
| `deathDropGuardMillis` | `300000` | Milliseconds after a player dies during which gear near the death spot is never ground. |
| `deathDropRadius` | `8` | Blocks from a recent player death within which gear is never ground. |

## Excavation {#excavation .pt-4 .pt-md-0}

Rift leading Excavation makes the **Earthen Voidwalker**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#rift)

[← Previous](/adapt/mutation-abilities/rift#enchanting "Runic Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#golemancy "Clockwork Voidwalker")

### Crater Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crater Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing.5f63bba1945b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crater Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing.623c97eea11c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Crater Landing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing-pack.569f6463d2fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Crater Landing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing-pack.88e76739668b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crater Landing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing-plain.58601e60b3b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Crater Landing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing-plain.6c28e59f3cb9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 5 s at levels 1, 2 and 3.

Passive: when an ender pearl lands you on soft ground (dirt, sand, gravel, clay, mud or snow), the ground under you is blown out and drops as items, and clods of it strike the nearest mobs, or players where PvP is allowed, for damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the hollow in blocks at levels 1, 2 and 3. |
| `clodsByLevel` | `4, 6, 9` | Clods thrown at levels 1, 2 and 3, shared among the nearest mobs. |
| `clodDamage` | `3` | Damage of one clod; the clods that hit one mob land as one hit. |
| `playerDamageCapByLevel` | `6, 9, 12` | Maximum combined clod damage to one player at each level. |
| `clodRange` | `8` | Blocks from the hollow within which mobs are hit. |

### Blink Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow.d3e8319b6e23-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow.da28fedd3f08-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blink Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow-pack.fb0242ce46d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blink Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow-pack.736da3ba42dc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blink Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow-plain.6f979fb4799f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blink Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow-plain.c30e67a8d0b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 15 s, 10 s, 6 s at levels 1, 2 and 3.

Passive: when you Phase Step blink (double jump to teleport where you look) while looking steeply down and land on dirt, sand, gravel or other shovel ground, a shaft is dug straight down from there and you drop to its bottom.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `3, 5, 7` | Blocks the shaft digs down at levels 1, 2 and 3. |
| `minDownwardAim` | `0.5` | How steeply down you must look for the blink to dig, as the downward part of your aim from 0 to 1. |
| `safeFloorMargin` | `16` | Blocks above the bottom of the world the shaft always stops at. |

### Earthbound Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthbound Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl.28682500956a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthbound Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl.8909f24e4261-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earthbound Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl-pack.d06e8c32d62b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earthbound Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl-pack.869fb8daf08b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earthbound Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl-plain.9b87fa1cdbca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earthbound Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl-plain.dbe15e7316b6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Take less damage from every pearl jump. Soft ground doubles the protection and gives you Haste II to dig in.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hardGroundShare` | `0.5` | Fraction of the normal protection applied to hard ground. |
| `hasteTicksByLevel` | `120, 200, 300` | Duration of Haste II after a soft landing in ticks. |
| `reductionByLevel` | `0.5, 0.75, 1` | Share of ender pearl damage taken away at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Rift leading Golemancy makes the **Clockwork Voidwalker**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#rift)

[← Previous](/adapt/mutation-abilities/rift#excavation "Earthen Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#herbalism "Verdant Voidwalker")

### Retinue Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Retinue Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift.56cfad663e1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Retinue Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift.4a6a08c03f47-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Retinue Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift-pack.c67a9812c58d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Retinue Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift-pack.e448af5804c9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Retinue Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift-plain.b01aec20d5cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Retinue Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift-plain.9b369cb39af2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look), land an ender pearl, or travel by Rift Gate or a Rift Anchor, your nearest golems set to follow you come along and arrive beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `2, 4, 6` | Most golems brought along at levels 1, 2 and 3. |
| `reachByLevel` | `12, 18, 24` | Blocks from where you left within which a following golem is brought, at levels 1, 2 and 3. |

### Taglock Swap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Taglock Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap.f5b854e3ce42-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Taglock Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap.4883a2c4c103-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Taglock Swap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap-pack.5f38a5365449-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Taglock Swap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap-pack.aec9117af534-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Taglock Swap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap-plain.20bae2a2ad1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Taglock Swap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap-plain.994cfdf9f30c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 8 s, 5 s at levels 1, 2 and 3.

Sneak and hit one of your own golems while holding a plain ender pearl to tag it with the pearl. Right-click the tagged pearl later to use it up and swap places with that golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest the golem can be when you throw the pearl, at levels 1, 2 and 3, in blocks. |

### Remote Cargo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remote Cargo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/3-remote-cargo.bf1d01cd99da-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Remote Cargo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/3-remote-cargo-pack.c6f3a32671ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Remote Cargo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/3-remote-cargo-plain.88baa1b5325c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click one of your golems with a Reliquary Portkey (Remote Access's key for opening a container from anywhere) to bind it to that golem. Right-click the Portkey anywhere in the golem's world to open what it carries and take items out. Items you put in come back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `2, 3, 5` | Golems you can keep bound at levels 1, 2 and 3; binding another forgets the oldest. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Rift leading Herbalism makes the **Verdant Voidwalker**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#rift)

[← Previous](/adapt/mutation-abilities/rift#golemancy "Clockwork Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#hunter "Feral Voidwalker")

### Chorus Orchard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Orchard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/1-chorus-orchard.8f98fe105b65-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chorus Orchard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/1-chorus-orchard-pack.a8cd57d6384e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chorus Orchard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/1-chorus-orchard-plain.c315252a10d1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Each mature crop or chorus stem you harvest grows the living chorus flowers on nearby plants one step, as forced growth. Chorus fruit sends you to the spot you look at instead of a random one.

| Key | Default | What it does |
|---|---|---|
| `rangeBase` | `4` | Aimed chorus range before level scaling, in blocks. |
| `rangePerLevel` | `4` | Aimed chorus range added per level, in blocks. |
| `flowersBase` | `0` | Chorus flowers one harvest grows, before adding the level. |
| `reachBase` | `2` | Sideways reach from the harvested crop or chorus stem to the flowers, before adding the level, in blocks (at most 8). |
| `reachHeight` | `2` | Reach above and below the harvested crop, in blocks (at most 4). |
| `maxStemHeight` | `4` | Tallest straight stem a flower grows on before it stops rising. |
| `aimCooldownMillis` | `1000` | Cooldown after an aimed landing, in milliseconds. |
| `ripenCooldownMillis` | `1000` | Cooldown after harvests grow flowers, in milliseconds. |

### Seed Supply

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seed Supply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply.5467b489276d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seed Supply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply.270fd12d26c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seed Supply, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply-pack.3e3a78a63827-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seed Supply, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply-pack.974aa6110740-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seed Supply, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply-plain.5b9176dbe283-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seed Supply, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply-plain.b7474e855a37-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Seed Sower](/adapt/21-skill-herbalism#seed-sower-herbalism-seed-sower) and [Inflated Pocket Dimension](/adapt/27-skill-rift#inflated-pocket-dimension-rift-inflated-pocket-dimension).

When Wildgrowth empties a hotbar seed stack, refill it from your ender chest. Named and special seeds stay put.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seedsByLevel` | `24, 48, 64` | Most seeds one refill takes from the ender chest at levels 1, 2 and 3. |

### Chorus Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape.9bc11f6efb7e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chorus Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape.896cfcace39b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chorus Escape, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape-pack.e1a703aa7c4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Chorus Escape, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape-pack.1dd76960e197-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chorus Escape, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape-plain.9a51e9c22a9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Chorus Escape, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape-plain.72ae7f7a54f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Void Skin](/adapt/27-skill-rift#void-skin-rift-void-skin).

Void Skin and Voidborn use ordinary chorus fruit before pearls. A failed escape returns the same fruit, even if every slot was occupied.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fruitByLevel` | `3, 2, 1` | Chorus fruit spent in place of one ender pearl, at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

Rift leading Hunter makes the **Feral Voidwalker**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#rift)

[← Previous](/adapt/mutation-abilities/rift#herbalism "Verdant Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#kinetics "Kinetic Voidwalker")

### Predator Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Predator Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink.429da4ee4d3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Predator Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink.e992a7e58d35-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Predator Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink-pack.7912863b432e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Predator Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink-pack.7d0b7437dc9d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Predator Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink-plain.9de19754ca8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Predator Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink-plain.20c6fb5770ad-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your first melee hit soon after a Phase Step blink (double jump to teleport where you look) starts Apex Predator's stacks (bonus damage for hitting one target again and again) partway up. From level 2 that hit also leaves a Stalker's Trail blood trail, seen only by you, on a mob whatever its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rampShareByLevel` | `0.5, 0.75, 1` | Share of the Apex Predator ramp the first hit after a blink starts at, at levels 1, 2 and 3. |
| `windowMillis` | `2000` | How long after a blink the first hit still counts, in milliseconds. |
| `trailLevel` | `2` | Level from which that hit also starts a Blood Trail whatever the target's health. |
| `maxTrails` | `64` | Most trails a hunter's Stalker's Trail keeps when this ability adds one. |

### Trail Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl.137ccc6b0b32-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl.00f2890d6ca5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trail Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl-pack.bad1fc2c2cb9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trail Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl-pack.6081d03107c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trail Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl-plain.160e7cfe2ca5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trail Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl-plain.728855d33ecf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 18 s, 14 s, 9 s at levels 1, 2 and 3.

Passive: while one of your Stalker's Trail blood trails shows (a trail only you see, left by a badly wounded mob), an ender pearl you land teleports you next to that mob instead of where the pearl fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 14000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 48` | Farthest the trail's newest point can be from where you threw, in blocks, at levels 1, 2 and 3. |

### Cornered Void

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Void" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void.c2015891adff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cornered Void" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void.3bffa6d61808-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cornered Void, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void-pack.769de8404a9a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cornered Void, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void-pack.a2fa0a206150-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cornered Void, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void-plain.aa64463f2bf9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cornered Void, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void-plain.76c09a25240d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Blink out of a pack to trigger all your learned Hunter hit reactions together. A Voidborn save always triggers them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `6` | Hostile detection radius at the start of a blink in blocks. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of the reactions' usual time they last, at levels 1, 2 and 3. |
| `reactionTicks` | `60` | How long each reaction lasts at full strength, in ticks. |
| `maxAmplifier` | `2` | Highest effect amplifier a reaction gives, whatever its level. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Rift leading Kinetics makes the **Kinetic Voidwalker**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#rift)

[← Previous](/adapt/mutation-abilities/rift#hunter "Feral Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#nether "Infernal Voidwalker")

### Arrival Shock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrival Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock.779351f882cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrival Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock.a1db2e0c42fa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arrival Shock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock-pack.9ca55d498ff9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arrival Shock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock-pack.9d846c35bf93-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arrival Shock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock-plain.1a5fb1bd2057-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arrival Shock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock-plain.e60b22ede6ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Blink at a sprint or land an ender pearl to throw nearby mobs back and brace yourself against knockback and falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 4` | Reach of the burst in blocks at levels 1, 2 and 3. |
| `braceMillisByLevel` | `2000, 3000, 4000` | How long the brace lasts at levels 1, 2 and 3, in milliseconds. |
| `force` | `1.2` | Speed the burst throws mobs away with. |
| `knockbackResistance` | `0.6` | Knockback resistance while braced; 1 ignores all knockback. |
| `toughness` | `4` | Armor toughness while braced. |
| `safeFall` | `4` | Extra blocks you can fall without damage while braced. |

### Slingshot Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slingshot Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink.9009a78b33c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slingshot Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink.646f0a12a495-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slingshot Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink-pack.5eaf5c25a853-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slingshot Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink-pack.01381e58b8ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slingshot Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink-plain.aac148ed8cf9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slingshot Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink-plain.eb2608dba315-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) while running, the blink reaches farther the faster you were moving, up to a cap, and you land still carrying that speed in the blink's direction.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxExtraBlocksByLevel` | `3, 5, 7` | Most blocks your running speed can add to a blink at levels 1, 2 and 3. |
| `blocksPerSpeed` | `12` | Blocks added for each block per tick of level speed you had before the blink. |
| `minSpeed` | `0.15` | Least level speed, in blocks per tick, that counts as running. |
| `maxCarriedSpeed` | `1.2` | Most level speed, in blocks per tick, kept after the blink. |

### Anchor Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anchor Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift.60bf78c14272-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anchor Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift.6d2c057ae0e0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Anchor Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift-pack.9f5e5675f40a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Anchor Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift-pack.2a256c85515a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Anchor Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift-plain.bfa60fab2393-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Anchor Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift-plain.dc09fe497457-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 5 s, 4 s, 3 s at levels 1, 2 and 3. Requires [Anti-Levitation](/adapt/27-skill-rift#anti-levitation-rift-descent).

Press Rift Descent with a mace in hand while levitating or during a wind-charge or Kinetics launch: your climb stops dead and you dive, and landing smashes the ground around you harder the farther you fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallCapByLevel` | `8, 12, 16` | Most blocks of fall the landing smash counts, at levels 1, 2 and 3. |
| `damagePerBlock` | `0.75` | Damage the landing smash deals for each block fallen. |
| `radius` | `3` | Reach of the landing smash around you, in blocks. |
| `minimumFall` | `2` | Shortest fall that smashes on landing, in blocks. |
| `gravityBoost` | `0.6` | Gravity multiplier bonus while diving. |
| `dragCut` | `0.4` | Air drag reduction while diving. |
| `acceleration` | `0.35` | Downward velocity added each tick while diving, in blocks per tick. |
| `terminalFallSpeed` | `3.5` | Fastest fall speed the dive itself produces, in blocks per tick. |
| `launchSpeed` | `0.5` | Upward speed in one move that counts as a launch, in blocks per tick; a jump is 0.42. |
| `launchFallGrace` | `1.5` | Blocks below a launch's peak you may fall and still anchor it. |
| `anchorClearance` | `3` | Open blocks needed straight below your feet to anchor a launch. |

## Nether {#nether .pt-4 .pt-md-0}

Rift leading Nether makes the **Infernal Voidwalker**. [Swap lead to Nether](/adapt/mutation-abilities/nether#rift)

[← Previous](/adapt/mutation-abilities/rift#kinetics "Kinetic Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#pickaxes "Deep Voidwalker")

### Shortcut Through Hell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shortcut Through Hell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/1-shortcut-through-hell.4daaf845e19b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shortcut Through Hell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/1-shortcut-through-hell-pack.8daf2ce2c073-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shortcut Through Hell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/1-shortcut-through-hell-plain.b3f75700ae2d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Rift Gate channel takes less time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.6, 0.4, 0.25` | Share of a Rift Gate channel kept at levels 1, 2 and 3. |

### Lava Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch.11b4f9363af4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch.f58c932d91ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch-pack.e95415942287-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch-pack.43f95cf65bb6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch-plain.10d6e1a34fb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch-plain.e21c4efca887-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Void Magnet](/adapt/27-skill-rift#void-magnet-rift-void-magnet).

Passive: an item on the ground near you that lava or fire starts to burn goes into your ender chest instead, if there is room. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | How near the burning item must be, in blocks, at levels 1, 2 and 3. |

### Molten Rebound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Molten Rebound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound.4f7017667a71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Molten Rebound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound.ababf24027e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Molten Rebound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound-pack.d9c670b67f5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Molten Rebound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound-pack.ff7c6aa82808-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Molten Rebound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound-plain.233ca4715af4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Molten Rebound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound-plain.d61710f94cb4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: an ender pearl you throw that lands in lava bounces back up off the surface instead of being lost. Once its bounces are used, its next lava landing sets you down on the nearest safe block nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bouncesByLevel` | `1, 2, 3` | Lava bounces per pearl at levels 1, 2 and 3. |
| `minLift` | `0.6` | Least upward speed a pearl leaves the lava with. |
| `landingRadius` | `4` | How far from a final lava landing the nearest solid block is looked for, in blocks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Rift leading Pickaxes makes the **Deep Voidwalker**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#rift)

[← Previous](/adapt/mutation-abilities/rift#nether "Infernal Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#ranged "Far-Sighted Voidwalker")

### Burrowing Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burrowing Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl.923c8cfdbd96-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burrowing Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl.8bf1b86f27ef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burrowing Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl-pack.ef9c46e9f3bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Burrowing Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl-pack.54cb7e3593aa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burrowing Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl-plain.59da39d101dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Burrowing Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl-plain.7f9d5bf84839-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 8 s, 5 s at levels 1, 2 and 3.

Pearl into stone to cut a room and collect its drops. The bore checks claims before digging and rechecks the opening before you arrive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Plug width across the struck face, in blocks, at levels 1, 2 and 3. |
| `depthByLevel` | `1, 2, 3` | Plug depth into a wall, or second floor dimension, in blocks, at levels 1, 2 and 3. |
| `heightByLevel` | `2, 2, 3` | Plug height on a wall, or depth into a floor or ceiling, in blocks, at levels 1, 2 and 3; at least 2 leaves room to stand. |

### Ore Taglock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock.c6d851f72a51-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock.cb1bc6147798-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Taglock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock-pack.47cf1fa6cb41-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ore Taglock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock-pack.07cdce7b2471-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Taglock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock-plain.6a589779c22c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ore Taglock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock-plain.62d2e7a360ea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 18 s, 12 s, 7 s at levels 1, 2 and 3.

With a pickaxe in your main hand, a pearl thrown from your off hand mines the ore it strikes and its vein instead of moving you, and pulls the drops to you, smelted when Autosmelt works for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 12000, 7000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 36, 48` | Farthest an ore can be from you when the pearl strikes it, at levels 1, 2 and 3, in blocks. |
| `veinByLevel` | `5, 9, 14` | Ore blocks one pearl mines, the struck ore included, at levels 1, 2 and 3. |

### Petrified Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Petrified Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape.60b2f8a18add-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Petrified Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape.0b866a2db795-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Petrified Escape, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape-pack.057c24d6e627-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Petrified Escape, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape-pack.f8c4f073afec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Petrified Escape, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape-plain.365d32923d4e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Petrified Escape, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape-plain.e795eef37809-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Blink with a pickaxe to gain brief Resistance up to level II. A Voidborn escape grants the full Stone Skin guard.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `miningTicks` | `60` | Duration of the mining blink guard in ticks. |
| `stacksByLevel` | `2, 3, 4` | Stone Skin stacks granted at levels 1, 2 and 3; each is one Resistance level, at most 4. |
| `durationTicks` | `200` | How long the stacks last, in ticks. |

## Ranged {#ranged .pt-4 .pt-md-0}

Rift leading Ranged makes the **Far-Sighted Voidwalker**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#rift)

[← Previous](/adapt/mutation-abilities/rift#pickaxes "Deep Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#seaborne "Tidal Voidwalker")

### Quiver Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiver Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift.a7bbb66fe5ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiver Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift.ffaed3bdb9fa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiver Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift-pack.d4a437cf57a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quiver Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift-pack.e2bc832064e2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiver Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift-plain.5622b5782764-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quiver Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift-plain.20ae0ec7ef57-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak with Pocket Realm's magnet (it pulls nearby drops into your ender chest), your arrows stuck in blocks and dropped arrows near you fly into your inventory. Right-click a bow or crossbow with no arrows on you to take a handful from your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 20` | Arrow pull radius in blocks at levels 1, 2 and 3. |
| `maxArrowsPerPulse` | `16` | Most arrows one pulse pulls. |
| `arrowsFromEnderChest` | `16` | Arrows taken from the ender chest when you draw with none on you. |

### Blink Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw.705cecec1861-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw.581f73e2346a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blink Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw-pack.1bca41001789-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blink Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw-pack.19e8a0474b0d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blink Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw-plain.7db6da14fa2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blink Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw-plain.1d5d2b6f96bd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Blink while drawing or sprinting with a bow, or land a pearl with your bow ready. Your next shot homes in on the creature in your sights.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lockRangeByLevel` | `12, 16, 20` | How far the arrow loosed after the blink can lock on at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `2500` | How long after the blink the loosed arrow still locks on, in milliseconds. |
| `seekTicks` | `60` | Longest the arrow steers toward its target, in ticks. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Banked Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl.819643e67fa3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl.0e35ece142dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Banked Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl-pack.88a34486e6ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Banked Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl-pack.61e059065ccd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Banked Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl-plain.65ea3e529358-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Banked Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl-plain.f00759f86c5c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Ricochet Bolt](/adapt/26-skill-ranged#ricochet-bolt-ranged-ricochet-bolt).

Passive: ender pearls you throw bounce off blocks a few more times, after Phase Step's own bounce, before they land you, and each bounce keeps the pearl's speed. Needs Trueflight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReboundsByLevel` | `1, 2, 3` | Rebounds added to a thrown pearl at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Rift leading Seaborne makes the **Tidal Voidwalker**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#rift)

[← Previous](/adapt/mutation-abilities/rift#ranged "Far-Sighted Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#stealth "Silent Voidwalker")

### Deep Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink.cc202bfcd5e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink.0de94595282f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink-pack.cd6ea7717559-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Deep Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink-pack.b00897a5e45a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink-plain.61d116af15b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Deep Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink-plain.bd42f3db9f36-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Phase Step blink (double jump to teleport where you look) that you start in water reaches farther and refills part of your air. Ender pearls you throw in water fly straight instead of sinking until they leave the water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceMultiplierByLevel` | `1.25, 1.5, 2` | Blink length multiplier underwater at levels 1, 2 and 3. |
| `bubblesByLevel` | `5, 8, 10` | Air bubbles refilled by an underwater blink at levels 1, 2 and 3; one bubble is 30 ticks of air. |
| `straightPearlTicks` | `60` | Longest time an underwater pearl keeps flying straight, in ticks. |

### Salvage Portkey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Portkey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey.1a4de95a121e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Salvage Portkey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey.089a72bc2742-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Salvage Portkey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey-pack.62ad2f30cc87-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Salvage Portkey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey-pack.a28f144986fb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Salvage Portkey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey-plain.0959def5b0e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Salvage Portkey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey-plain.33859851a80e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Aim a Reliquary Portkey through the water at a sunken chest or barrel and open it right where you float, without diving or binding it.

How to use: Right-click with a Portkey, looking at the chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 128` | Farthest a sunken container can be opened from at levels 1, 2 and 3, in blocks; never above 128. |

### Surface Shift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surface Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift.63cec6ac698f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Surface Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift.0a4d9d31f731-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Surface Shift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift-pack.af23088d935d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Surface Shift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift-pack.f6a8e0f0cb71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Surface Shift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift-plain.fecc3683c142-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Surface Shift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift-plain.71cb735e8277-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 50 s, 35 s, 20 s at levels 1, 2 and 3.

Passive: when you start to drown, you teleport straight up to the nearest open air above you instead of taking the damage. It fails when no such spot lies within reach above you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `50000, 35000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxRiseByLevel` | `16, 24, 32` | Most blocks searched upward for air at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Rift leading Stealth makes the **Silent Voidwalker**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#rift)

[← Previous](/adapt/mutation-abilities/rift#seaborne "Tidal Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#swords "Bladed Voidwalker")

### Ghost Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghost Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake.e5b6039ec66b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghost Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake.b48953e6caaa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ghost Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake-pack.4282a79df633-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ghost Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake-pack.6925149ac517-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ghost Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake-plain.d80bc904da1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ghost Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake-plain.20f317abc9db-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 12 s, 8 s at levels 1, 2 and 3.

Phase Step or throw an ender pearl to leave a decoy at your departure point. It draws pursuit without spending a Smoke Pellet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `40, 60, 80` | How long the decoy stands at levels 1, 2 and 3, in ticks. |
| `aggroRadius` | `12` | Reach of the decoy's pull on mobs, in blocks. |

### Hushed Magnet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hushed Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet.172669557c47-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hushed Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet.ca547ebbc4e2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hushed Magnet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet-pack.99017e86823c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hushed Magnet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet-pack.32ea14d7cefd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hushed Magnet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet-plain.bedb6142631a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hushed Magnet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet-plain.a4f7a06de30b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Void Magnet](/adapt/27-skill-rift#void-magnet-rift-void-magnet).

Passive: while you sneak with Pocket Realm's magnet (it pulls nearby drops into your ender chest), a second pull with no sound or particles draws nearby drops into your inventory, reaching farther at higher levels. From level 2, what you cannot carry goes into your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusRadiusByLevel` | `2, 4, 6` | Blocks added to your Void Magnet's radius at levels 1, 2 and 3. |
| `enderOverflowLevel` | `2` | Level from which drops you cannot carry go into your ender chest. |
| `maxDropsPerPulse` | `16` | Most drops one pulse pulls. |

### Void Fade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade.91fd2b3b395d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade.f5fe44b466a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Fade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade-pack.2d7501b87e3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Fade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade-pack.b7ca5e0ae7e8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Fade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade-plain.b2e9a1f81fcf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Fade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade-plain.08bc990599a3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Blink from a crouch or escape with Voidborn to vanish from sight and evade mob targeting. Strike to break the veil.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fadeTicksByLevel` | `40, 60, 80` | How long you stay melded after a save, in ticks, at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Rift leading Swords makes the **Bladed Voidwalker**. [Swap lead to Swords](/adapt/mutation-abilities/swords#rift)

[← Previous](/adapt/mutation-abilities/rift#stealth "Silent Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#taming "Wild Voidwalker")

### Through Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Through Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut.171155d77b1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Through Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut.0135388b5844-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Through Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut-pack.a2871b3c33e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Through Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut-pack.3806cde0f189-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Through Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut-plain.5a67bfb28f9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Through Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut-plain.e6597d5a7925-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4.5 s at levels 1, 2 and 3.

Passive: a Phase Step blink is a double jump to teleport where you look. When you blink with a sword in your main hand, each mob, or player where PvP is allowed, along the path takes a share of your sword's damage. Each also starts to bleed (small damage over a few seconds).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of your sword's damage each cut deals at levels 1, 2 and 3. |
| `sweepWidth` | `0.6` | How far from the blink's line a creature is still cut, in blocks, beyond its own width. |
| `maxTargets` | `8` | Most creatures one blink cuts. |
| `bleedMillis` | `3000` | How long each bleed lasts, in milliseconds. |
| `bleedDamage` | `0.5` | Damage each bleed pulse deals, every quarter second. |

### Parting Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parting Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut.d51ec04c1edb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Parting Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut.d0af78bc551a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Parting Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut-pack.50dbb88f4bc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Parting Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut-pack.d55918776124-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Parting Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut-plain.39e185a2ecdf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Parting Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut-plain.ffa007b17292-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Blink with a sword and your afterimage cuts the nearest hostile mob you leave behind. On a Voidborn save it strikes the attacker instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `meleeReach` | `4` | Reach of the afterimage on an ordinary blink in blocks. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of your sword's attack damage the cut deals, at levels 1, 2 and 3. |
| `reach` | `8` | Farthest the attacker can be from where you stood for the cut to reach, in blocks. |

### Bleeding Pull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull.5f400a23e123-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull.4ef582c4eff5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bleeding Pull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull-pack.57b4600b5569-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bleeding Pull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull-pack.4bbfc2be2fb5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bleeding Pull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull-plain.5747f80e62fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bleeding Pull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull-plain.e1e54f268891-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Void Magnet](/adapt/27-skill-rift#void-magnet-rift-void-magnet).

Passive: a mob you hit with a sword while it has Witherblade's Wither (your sword hits give Wither and a bleed) is marked. While you sneak with Pocket Realm's magnet, each marked mob that still has Wither is dragged a step toward you every second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepByLevel` | `1, 1.5, 2` | Blocks a bleeding creature is dragged per pulse at levels 1, 2 and 3. |
| `reach` | `16` | Farthest a bleeding creature can be, in blocks, and still be dragged. |
| `closest` | `1.5` | Closest a creature is dragged to you, in blocks. |

## Taming {#taming .pt-4 .pt-md-0}

Rift leading Taming makes the **Wild Voidwalker**. [Swap lead to Taming](/adapt/mutation-abilities/taming#rift)

[← Previous](/adapt/mutation-abilities/rift#swords "Bladed Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#tragoul "Sanguine Voidwalker")

### Pack Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step.648ea3082735-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step.2fb613e869e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step-pack.4c1a53f4d81f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step-pack.7ac8d81513b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step-plain.4aadd2eb5c6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step-plain.509810bbc49d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl, your nearest pets from where you left come with you and arrive beside you. Pets told to sit stay behind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 4` | Most pets brought along at levels 1, 2 and 3. |
| `reachByLevel` | `10, 14, 18` | Blocks from where you left within which a pet is brought, at levels 1, 2 and 3. |
| `alreadyNearBlocks` | `4` | Blocks from your arrival within which a pet already counts as beside you and stays put. |

### Void Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/2-void-rations.2eb802ab1bde-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Rations, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/2-void-rations-pack.48c84fb51690-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Rations, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/2-void-rations-plain.db3b25c5a1a2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Inflated Pocket Dimension](/adapt/27-skill-rift#inflated-pocket-dimension-rift-inflated-pocket-dimension).

Sneak and right-click one of your hurt pets with an empty hand to feed it a food it likes from your ender chest, which heals it. Wolves take meat, cats and ocelots fish, horses and llamas wheat, apples or hay, camels cactus and foxes berries. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `8, 12, 18` | Health one bite heals at levels 1, 2 and 3. |

### Pet Anchor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor.972481d6678e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor.3e2f766cf60b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pet Anchor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor-pack.9b030d42aaf6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pet Anchor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor-pack.9b9463c6cfe9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pet Anchor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor-plain.f4a31315bfba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pet Anchor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor-plain.a3d5ad6951d9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Void Skin](/adapt/27-skill-rift#void-skin-rift-void-skin).

Passive: when Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot), you land beside your nearest pet instead, if one is close enough.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `24, 36, 48` | Farthest a pet can be from where you were hit, in blocks, at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Rift leading TragOul makes the **Sanguine Voidwalker**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#rift)

[← Previous](/adapt/mutation-abilities/rift#taming "Wild Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#unarmed "Iron-Fisted Voidwalker")

### Servant Gate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Servant Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate.c5175ea1c62b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Servant Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate.26c820f35bfe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Servant Gate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate-pack.755365d02b80-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Servant Gate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate-pack.d3a688c02490-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Servant Gate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate-plain.87ce4c7629f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Servant Gate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate-plain.0a161870406b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl, your nearest skeleton servants (raised by Skeletal Servant or Deathless) from where you left come along and arrive around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `2, 3, 4` | Most servants brought along at levels 1, 2 and 3. |
| `reachByLevel` | `8, 16, 24` | Blocks from where you left within which a servant is brought, at levels 1, 2 and 3. |

### Void Ossuary

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Ossuary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary.c9c25b83254a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Ossuary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary.efb36328273b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Ossuary, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary-pack.04e3bdac9841-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Ossuary, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary-pack.7c97291a6645-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Ossuary, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary-plain.24e7ec0b2c1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Ossuary, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary-plain.5f3fe578824a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s, 2 s, 1.5 s at levels 1, 2 and 3. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: when a hit lands and you carry no bones, Deathless spends a bone from your ender chest to absorb part of it, as it would a bone from your inventory. That bone absorbs a share of the usual part, rising with level. Light hits do not spend one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2000, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of Marrow Armor's usual absorbed part a bone from the ender chest absorbs, at levels 1, 2 and 3. |
| `minDamage` | `2` | Smallest hit, after armor, that spends a bone from the ender chest. |

### Banked Globes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Globes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes.b3f9bf69a4bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Globes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes.05a4e77067a9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Banked Globes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes-pack.0b194eec7e8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Banked Globes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes-pack.e661bf5dc4c9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Banked Globes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes-plain.89363791ea3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Banked Globes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes-plain.1493a5c8ab12-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Bone Harvest globes (blood or bone globes your kills can drop, giving a buff when picked up) that you leave lying for a few seconds go to your ender chest. Hold a banked globe in your main hand and right-click to take its buff.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankAfterMillisByLevel` | `3000, 2000, 1000` | Milliseconds a globe lies uncollected before it goes to the ender chest, at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Rift leading Unarmed makes the **Iron-Fisted Voidwalker**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#rift)

[← Previous](/adapt/mutation-abilities/rift#tragoul "Sanguine Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#agility "Fleet Tidecaller")

### Blink Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab.b086dabc8641-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab.44a4fc35356d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blink Jab, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab-pack.7d3522d401d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blink Jab, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab-pack.c62b59f62172-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blink Jab, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab-plain.6f4bc3e6186d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blink Jab, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab-plain.6bd6b80819a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 7 s, 5.5 s, 4 s at levels 1, 2 and 3.

Passive: when you Phase Step blink (double jump to teleport where you look) while facing a mob close by, you land just behind it, facing it. Punch it with an empty main hand right after landing for bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 5500, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `4, 5, 6` | How near a mob must be to pull the blink behind it at levels 1, 2 and 3, in blocks. |
| `punchBonusByLevel` | `0.4, 0.55, 0.75` | Extra punch damage, as a share of your fist damage, for the punch after the blink at levels 1, 2 and 3. |
| `punchWindowMillis` | `1000` | How long after the blink the punch still counts, in milliseconds. |
| `minFacing` | `0.7` | How squarely you must face a mob for the blink to target it, from -1 to 1. |

### Phase Dodge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge.50fee1503572-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phase Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge.1c5a5e4929fa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Phase Dodge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge-pack.8f1bd2f0a28a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Phase Dodge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge-pack.d757e662d103-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Phase Dodge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge-plain.d5ea9e42090a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Phase Dodge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge-plain.3ca032f5b01b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

Passive: while both your hands are empty, a melee hit on you has a chance to miss as you teleport a step to the side. It fails when there is no safe spot beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance a melee hit passes through you at levels 1, 2 and 3, from 0 to 1. |
| `stepBlocks` | `1.5` | How far the dodge moves you to the side, in blocks. |

### Knuckle Stash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Stash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/3-knuckle-stash.c3d3c4d40772-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knuckle Stash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/3-knuckle-stash-pack.d7a5454d1f12-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knuckle Stash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/3-knuckle-stash-plain.9d850a18c30e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Void Magnet](/adapt/27-skill-rift#void-magnet-rift-void-magnet).

Passive: when you kill a mob with your bare hand, its drops go straight into your ender chest, up to a cap per kill, and the rest fall as usual. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `12, 24, 48` | Most items one kill sends to the ender chest at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Rift's Fuel takes 1 ender pearl. The settings are in `adaptations/adapt/rift/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `pearls` | `1` | Ender pearls taken per use. |

## See also

[← Ranged](/adapt/mutation-abilities/ranged) · [All mutations](/adapt/mutation-abilities) · [Seaborne →](/adapt/mutation-abilities/seaborne)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Rift upgrades](/adapt/upgrades/rift). Skill: [Rift](/adapt/27-skill-rift).
