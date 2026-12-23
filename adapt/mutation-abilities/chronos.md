---
title: "Mutation Abilities - Chronos"
description: "The abilities of every mutation Chronos leads"
published: true
date: 2026-12-23T15:37:55.606Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Brewing](/adapt/mutation-abilities/brewing) · [All mutations](/adapt/mutation-abilities) · [Crafting →](/adapt/mutation-abilities/crafting)

Choose a partner below to see the three abilities you get when **Chronos** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/chronos/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/chronos/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Chronos leading Agility makes the **Fleet Timekeeper**. [Swap lead to Agility](/adapt/mutation-abilities/agility#chronos)

[← Previous](/adapt/mutation-abilities/brewing#unarmed "Iron-Fisted Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#architect "Stonewrought Timekeeper")

**Retake**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Retake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake.7b3ea0039c2f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Retake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-retake.a8bd0c0244d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Slow Wake**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slow Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake.42169f2d9cdc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slow Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-slow-wake.3e342c2b1f4a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Borrowed Airtime

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Airtime" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime.3c0e84404d80-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Airtime" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/1-borrowed-airtime.40bd3cc5ab00-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while Pocket Watch slows your fall (sneak while falling with a clock in your inventory), your spent Skyrunner mid-air charges come back, up to a few per jump. A dash you take while the slow fall holds carries you farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rearmsByLevel` | `1, 1, 2` | Air Dash charges rearmed per airtime at levels 1, 2 and 3. |
| `fartherByLevel` | `0.25, 0.4, 0.6` | Extra dash distance while the slow fall holds at levels 1, 2 and 3. |

### Rewound Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/2-rewound-stride.3954eda9d141-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, the Slipstream speed you had built up then comes back as soon as you sprint. In midair, your Skyrunner charges also refill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restoredByLevel` | `0.5, 0.75, 1` | Share of the Slipstream run-up you had at the mark that comes back, at levels 1, 2 and 3. |
| `sampleIntervalMillis` | `250` | How often your Slipstream run-up is sampled while you move, in milliseconds. |

### Escape Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Escape Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-agility/3-escape-hour.1f4250c447e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Second Chance saves you from a killing blow, you gain a burst of movement speed and bonus armor for a few seconds to get away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fillByLevel` | `0.5, 0.75, 1` | Share of the top speed reached at once at levels 1, 2 and 3. |
| `topSpeedBonus` | `0.5` | Movement speed bonus at a full Wind Up, as a share of base speed. |
| `armorByLevel` | `2, 4, 6` | Armor points granted at levels 1, 2 and 3. |
| `durationTicks` | `80` | Ticks the speed and armor last. |

## Architect {#architect .pt-4 .pt-md-0}

Chronos leading Architect makes the **Stonewrought Timekeeper**. [Swap lead to Architect](/adapt/mutation-abilities/architect#chronos)

[← Previous](/adapt/mutation-abilities/chronos#agility "Fleet Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#axes "Cleaving Timekeeper")

**Restore Point**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Restore Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point.bb70b3c6ef1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Restore Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-restore-point.997151d2f3b2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Clockwork Crew**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew.dfd25c11a382-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clockwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-clockwork-crew.9396102180bf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Lent Masonry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lent Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry.d95bf9c45b71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lent Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-lent-masonry.5c6a66bb81c0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Long Undo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Undo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/1-long-undo.b3d87f0d808e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 45 s.

Sneak and press swap hands with a clock in either hand to undo your newest Architect build, such as a chalk fill, stamp or Builder's Wand face, even one far older than Wrecking Hand can reach. Blocks still standing come back to you. For a while after, Time Lord's restoration near the spot can rebuild it, paid again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `windowMinutesLevel1` | `10` | How old a build may be and still be undone at level 1, in minutes. |
| `windowMinutesLevel2` | `20` | How old a build may be and still be undone at level 2, in minutes. |
| `windowMinutesLevel3` | `40` | How old a build may be and still be undone at level 3, in minutes. |
| `redoMinutes` | `10` | How long Time Lord's restoration can still place an undone build back, in minutes. |
| `blocksPerTick` | `8` | Blocks the undo takes back per tick, before the server-wide cap. |

### Hourglass Shelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hourglass Shelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/2-hourglass-shelter.b3c38b5d3737-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Second Chance saves you from a killing blow, the blocks you placed most recently nearby are pulled into a ring around you as a shelter. A few seconds later, each block still in the ring goes back to where it was.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 12, 16` | Most blocks pulled into the ring at levels 1, 2 and 3. |
| `holdMillisByLevel` | `3000, 4000, 5000` | How long the ring holds at levels 1, 2 and 3, in milliseconds. |
| `recordSize` | `16` | How many recent placements are remembered per player. |
| `recordMillis` | `120000` | How old a placement may be and still be pulled, in milliseconds. |
| `reach` | `16` | How far from you a placed block may be and still be pulled, in blocks. |

### Patina Clock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patina Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-architect/3-patina-clock.ffb342b28808-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: unwaxed full copper blocks inside your time aura (Time Lord's area around you that grows crops and speeds up furnaces) slowly age one oxidation stage at a time. Right-click a copper block with a chrono bottle to spend some stored time and age it one stage at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance per pulse that a sampled copper block ages a stage at levels 1, 2 and 3. |
| `bottleSeconds` | `20` | Stored bottle seconds one bottle use on copper costs. |
| `samples` | `24` | Blocks sampled around you per pulse. |

## Axes {#axes .pt-4 .pt-md-0}

Chronos leading Axes makes the **Cleaving Timekeeper**. [Swap lead to Axes](/adapt/mutation-abilities/axes#chronos)

[← Previous](/adapt/mutation-abilities/chronos#architect "Stonewrought Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#blocking "Shielded Timekeeper")

**Return Stroke**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Stroke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke.2e0424ec96c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Return Stroke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-return-stroke.1dd5824f442c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Rewound Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/1-rewound-throw.5379da37f3e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Sneak and click with a clock in either hand to rewind your last Worldsplitter throw (left-click the air with an axe): its throw cooldown clears, and if the axe lies on the ground where it landed, it returns to your hand. You must be within reach of that spot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 32, 48` | How far the fallen axe may be from you, in blocks, at levels 1, 2 and 3. |

### Echo Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw.44d37be7ebb8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/2-echo-throw.0146f1662b8d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) hits a target, an after-image strikes the same target again a moment later for a share of the damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.5, 0.6` | Share of the throw's damage the echo deals at levels 1, 2 and 3. |
| `delayTicks` | `20` | Ticks between the throw's hit and its echo. |

### Petrified Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Petrified Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark.d091778733bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Petrified Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-axes/3-petrified-bark.c1f5ac673a55-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Second Chance saves you from a killing blow, you gain extra absorption hearts for several seconds. Every mob and player around you that you can hurt, except your pets, takes a shred stack that lowers its armor for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Bark Hide stacks granted at levels 1, 2 and 3; each stack is two hearts of absorption. |
| `barkTicks` | `200` | Ticks the hardened bark lasts. |
| `radius` | `5` | Radius in blocks around you in which enemies take a Sunder stack. |
| `maxTargets` | `16` | Most enemies one save can sunder. |
| `sunderShred` | `2` | Armor points the Sunder stack removes. |
| `sunderToughnessRatio` | `0.5` | Share of the shred also taken from armor toughness. |
| `sunderTicks` | `120` | Ticks the Sunder stack lasts. |

## Blocking {#blocking .pt-4 .pt-md-0}

Chronos leading Blocking makes the **Shielded Timekeeper**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#chronos)

[← Previous](/adapt/mutation-abilities/chronos#axes "Cleaving Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#brewing "Distilled Timekeeper")

**Banked Blows**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Blows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows.f21e5551c716-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Blows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-banked-blows.17ce50ccf0f2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Standing Shade**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Standing Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade.5eeb0646177d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Standing Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-standing-shade.0b8d94fa8caf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Guarded Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/1-guarded-debt.7128dfc02cbf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you still owe delayed damage from Second Chance or Borrowed Time (part of each hit you took, dealt to you over the next seconds), each hit you block with a shield clears some of what you owe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `erasedByLevel` | `0.5, 1, 2` | Debt erased per blocked hit at levels 1, 2 and 3, in health points. |

### Unworn Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworn Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/2-unworn-shield.e44408f96d75-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, the shield in your hand gets back the durability it lost in those seconds, and a shield an axe disabled is ready again at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restoredByLevel` | `0.5, 0.75, 1` | Share of the shield durability lost in the rewound window that comes back, at levels 1, 2 and 3. |

### Shield Bubble

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Bubble" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble.c40a3c14e2de-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shield Bubble" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-blocking/3-shield-bubble.92dd77691ddc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your Frozen Moment stasis field opens while you hold a shield in your off hand, a small bubble also forms in front of you and moves with you for a few seconds. Projectiles that enter it stop and are carried along until it ends, and mobs in it slow to a crawl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `followTicksByLevel` | `80, 120, 160` | Ticks the shield bubble follows you at levels 1, 2 and 3. |
| `radiusByLevel` | `4, 5, 6` | Shield bubble radius in blocks at levels 1, 2 and 3. |

## Brewing {#brewing .pt-4 .pt-md-0}

Chronos leading Brewing makes the **Distilled Timekeeper**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#chronos)

[← Previous](/adapt/mutation-abilities/chronos#blocking "Shielded Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#crafting "Forged Timekeeper")

**Ripened Venom**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ripened Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom.014d84cd1828-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ripened Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-ripened-venom.251af1740a81-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Aged Proof**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aged Proof" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof.6cd0d9bfba15-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Aged Proof" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-aged-proof.446e594d3156-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Paused Potions

<div class="adapt-demo">
<video aria-label="First-person demonstration of Paused Potions" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/1-paused-potions.faee818c6281-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 45 s.

Sneak and press swap hands with a clock in either hand to pause your beneficial potion effects: they come off and stop counting down. Do it again, or wait out the longest pause, to get them back with the time they had left. Beacon effects and nearly finished effects are not paused.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `pauseSecondsAtFirstLevel` | `20` | Longest pause at level 1, in seconds. |
| `pauseSecondsAtTopLevel` | `60` | Longest pause at the top level, in seconds. |
| `minimumDurationTicks` | `100` | Shortest effect that can be paused, in ticks. |

### Steeped Bomb

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Bomb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb.eb253145ffb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Bomb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/2-steeped-bomb.e77beefe0402-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your Frozen Moment stasis field opens while you hold a potion in your off hand, one potion is used and steeped into the field until it ends. Its harmful effects keep hitting mobs held inside, and its helpful effects stay on you while you stand inside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of the potion's level the field gives at levels 1, 2 and 3; never below level I. |

### Learned Antidote

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learned Antidote" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-brewing/3-learned-antidote.61eb2933b4bf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a harmful effect such as Poison, Wither, Slowness or Weakness that hits you again soon after the last time is shortened.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterByLevel` | `0.25, 0.35, 0.5` | How much shorter a repeated harmful effect is at levels 1, 2 and 3. |
| `memoryMillis` | `60000` | How long an effect is remembered, in milliseconds. |

## Crafting {#crafting .pt-4 .pt-md-0}

Chronos leading Crafting makes the **Forged Timekeeper**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#chronos)

[← Previous](/adapt/mutation-abilities/chronos#brewing "Distilled Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#discovery "Wayfaring Timekeeper")

**Borrowed Makings**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Makings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings.45cb02ead42d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Makings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-borrowed-makings.708331923829-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Heirloom**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom.bbed8ca45e30-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-heirloom.de7a7fbe40da-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Unlost**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unlost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost.d0de42fe9e54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unlost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-unlost.8cdff53df874-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Unworn Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworn Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/1-unworn-edge.af40afbb3164-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a chrono bottle (the bottle that stores time as you carry it) in your main hand and a damaged tool, weapon or armor piece in your off hand, then right-click to spend stored time repairing the off-hand item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perSecondByLevel` | `0.04, 0.06, 0.08` | Share of full durability restored per stored second at levels 1, 2 and 3. |
| `perUseByLevel` | `0.5, 0.75, 1` | Most of full durability one use restores at levels 1, 2 and 3. |

### Pocket Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/2-pocket-hours.0a608332b3fb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: furnaces, smokers and blast furnaces you opened in the last few minutes keep cooking faster while you stay within a fair distance of them, even outside your time aura (Time Lord's area around you that speeds up furnaces).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `paceByLevel` | `1.5, 2, 3` | How many times the aura's usual pace those stations cook at for levels 1, 2 and 3. |
| `cookShare` | `0.1` | Share of a smelt moved ahead per pulse at a pace of 1. |
| `maxStations` | `6` | Most stations remembered per player. |
| `memoryMillis` | `300000` | How long an opened station is remembered, in milliseconds. |
| `reach` | `32` | How near you must stay to a station, in blocks. |

### Mended Moment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mended Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-crafting/3-mended-moment.12c6bb7e8355-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Second Chance saves you from a killing blow, the armor you wear gets back the durability it lost in the seconds before the blow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `5000, 10000, 15000` | How far back the wear is rewound at levels 1, 2 and 3, in milliseconds. |

## Discovery {#discovery .pt-4 .pt-md-0}

Chronos leading Discovery makes the **Wayfaring Timekeeper**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#chronos)

[← Previous](/adapt/mutation-abilities/chronos#crafting "Forged Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#enchanting "Runic Timekeeper")

**Retrace**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Retrace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace.466782fa226e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Retrace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-retrace.1c3a0608ca21-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Foreseen Blow**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foreseen Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow.25dbafde678f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Foreseen Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-foreseen-blow.1af12da57843-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Foretold Road**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foretold Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/3-foretold-road.6ca1ee10d238-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Remembered Foe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remembered Foe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/1-remembered-foe.08c3d1e8555c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: the first hit you take from a kind of mob you have killed enough of, as counted by Explorer's Luck, is reduced the way Deja Vu reduces a repeated hit, only more. A hit counts as first when that kind has not hit you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsNeededByLevel` | `3, 2, 1` | Field Notes kills of a species needed at levels 1, 2 and 3. |
| `strongerByLevel` | `0.2, 0.35, 0.5` | How much stronger than Deja Vu's own cut the reduction is at levels 1, 2 and 3. |
| `bonusPerKill` | `0.15` | Field Notes bonus banked per kill, used to count kills. |
| `upgradeBonusPerKill` | `0.25` | Explorer's Luck bonus banked per kill, used to count kills once Discovery is mutated. |
| `firstHitWindowMillis` | `8000` | Time without a hit from a species before its next hit counts as a first hit again, in milliseconds. |
| `maxCut` | `0.85` | Largest share of the hit taken away. |

### Patient Brush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patient Brush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/2-patient-brush.e41b3d1626d8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Time Lord's time aura, a suspicious sand or gravel block you finish brushing may drop a second copy of its find.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondFindChanceByLevel` | `0.25, 0.4, 1` | Chance of a second find at levels 1, 2 and 3. |
| `maxPending` | `64` | Most finished brushes waiting for their find at once. |

### Second Look

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Look" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-discovery/3-second-look.d1a156607a92-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Second Chance saves you from a killing blow, every mob nearby glows through walls for a few seconds. While they glow, your hits on the mob that dealt the blow add Explorer's Luck's bonus damage against its kind a second time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `12` | Radius in blocks of mobs made to glow. |
| `maxMobs` | `32` | Most mobs one save lights up. |
| `glowMillisByLevel` | `5000, 7000, 10000` | How long the mobs glow and the attacker stays marked at levels 1, 2 and 3, in milliseconds. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Chronos leading Enchanting makes the **Runic Timekeeper**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#chronos)

[← Previous](/adapt/mutation-abilities/chronos#discovery "Wayfaring Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#excavation "Earthen Timekeeper")

**Unwritten**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unwritten" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten.a236469ba53e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unwritten" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-unwritten.c40446314e31-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Borrowed Runes**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes.82cf220b7ec8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-borrowed-runes.0b9c5089aef0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Unworn Gear

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworn Gear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/1-unworn-gear.c1570b733c37-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, the enchanted gear in your hands and armor slots gets back durability it lost in those seconds. At the top level, an enchanted item that broke in that time comes back too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restoredByLevel` | `0.33, 0.66, 1` | Share of the durability enchanted gear lost since the mark that comes back, at levels 1, 2 and 3. |
| `brokenReturnLevel` | `3` | First level at which an enchanted item that broke since the mark comes back. |

### Unworked Iron

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unworked Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron.c31835a31c45-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unworked Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/2-unworked-iron.907309783c8c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Right-click an anvil with a chrono bottle (the bottle that stores time as you carry it) to spend stored time. For a short while after, every anvil job you do costs only a few experience levels at most, as if the item had never been worked.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costSecondsByLevel` | `60, 45, 30` | Stored bottle seconds the wipe costs at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long the wipe holds, in milliseconds. |
| `freshCostCap` | `5` | Highest level cost an anvil job may show during the wipe, standing in for an unworked item. |

### Second Thoughts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Thoughts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-enchanting/3-second-thoughts.899465de8f82-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: if Second Chance rewinds you shortly after you enchant an item at an enchanting table, the new enchantments come off and you get back the experience levels and lapis lazuli the enchant cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `5000, 8000, 10000` | How long after enchanting a rewind still undoes it at levels 1, 2 and 3, in milliseconds. |

## Excavation {#excavation .pt-4 .pt-md-0}

Chronos leading Excavation makes the **Earthen Timekeeper**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#chronos)

[← Previous](/adapt/mutation-abilities/chronos#enchanting "Runic Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#golemancy "Clockwork Timekeeper")

**Overburden**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overburden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden.e401c345dd4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overburden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-overburden.443d41bb769f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Weathered Rock**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weathered Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock.d923dafa322e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Weathered Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-weathered-rock.437c96158adb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Erosion**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Erosion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion.b0bea4daac9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Erosion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-erosion.c5f77b4f583f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Echo Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/1-echo-clod.52c3fc5c29b4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a block flung by Clod Hurler (digging soft ground with a shovel near a hostile mob throws it at the mob) hits a mob, an echo hits the same mob again a moment later for a share of the damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the throw's damage the echo deals at levels 1, 2 and 3. |
| `delayTicks` | `20` | Ticks between the throw's hit and its echo. |

### Rewound Earth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/2-rewound-earth.8c9f41ee7aed-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, the dirt, sand, gravel and other soft ground you dug in those seconds is put back. Each block put back uses one of that block from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most blocks put back at levels 1, 2 and 3. |
| `windowMillis` | `10000` | How far back digging is put back, in milliseconds. |

### Stalled Graves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stalled Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-excavation/3-stalled-graves.b34025010071-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 45 s.

Passive: digging dirt, grass, podzol or similar soil with a shovel has a small chance to raise a zombie or skeleton from a grave. It rises frozen in place for a few seconds, so you get free hits, then attacks you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 45000, 45000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.01` | Chance a shovel dig in grave soil disturbs a grave. |
| `heldTicksByLevel` | `80, 120, 160` | Ticks a risen mob is held at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Chronos leading Golemancy makes the **Clockwork Timekeeper**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#chronos)

[← Previous](/adapt/mutation-abilities/chronos#excavation "Earthen Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#herbalism "Verdant Timekeeper")

**Clockwork Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard.3c97d52b515b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clockwork Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-clockwork-guard.277c93c00cee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Overclock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overclock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock.7825a1c32424-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overclock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/1-overclock.cb5be4321268-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 min.

Sneak and press swap hands with a clock in either hand to make your golems near you work faster for a while. It uses stored time from the chrono bottles you carry (bottles that store time as you carry them).

| Key | Default | What it does |
|---|---|---|
| `speedMultiplier` | `3` | How many times faster overclocked golems work. |
| `secondsAtFirstLevel` | `10` | How long golems stay overclocked at level 1, in seconds. |
| `secondsAtTopLevel` | `20` | How long golems stay overclocked at the top level, in seconds. |
| `golemRadius` | `16` | How far from you a golem may be to be overclocked, in blocks. |
| `bottleSeconds` | `60` | Stored chrono bottle seconds one overclock costs. |
| `cooldownMillis` | `180000` | Cooldown after an overclock, in milliseconds. |

### Recall Roster

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Roster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/2-recall-roster.fe87cff778f3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, your golems near you go back to where they stood then, and get back part of the health they lost since.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | How far from you a golem may be to come back with you, in blocks, at levels 1, 2 and 3. |
| `healthByLevel` | `0.5, 0.75, 1` | Share of the health a golem lost since the mark that it gets back, at levels 1, 2 and 3. |
| `sampleIntervalMillis` | `500` | How often your nearby golems are sampled while you move, in milliseconds. |

### Golem Hourglass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Hourglass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass.b6e3dbf6c0bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Hourglass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-golemancy/3-golem-hourglass.ebf47cc3025d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when damage would destroy one of your golems near you, it is left at low health and cannot be hurt for a moment, and a mob that dealt the hit is slowed. Each golem can be saved once per cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemCooldownMillisByLevel` | `180000, 120000, 90000` | Time before the same golem can be saved again at levels 1, 2 and 3, in milliseconds. |
| `radius` | `24` | How close to you the golem must be, in blocks. |
| `survivalHealth` | `4` | Health the golem is left with. |
| `invulnerabilityTicks` | `40` | Ticks the golem cannot be hurt after a save. |
| `slowTicks` | `50` | Ticks of slowness on the attacker. |
| `slowAmplifier` | `2` | Slowness amplifier on the attacker. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Chronos leading Herbalism makes the **Verdant Timekeeper**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#chronos)

[← Previous](/adapt/mutation-abilities/chronos#golemancy "Clockwork Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#hunter "Feral Timekeeper")

### Season Turn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Season Turn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/1-season-turn.605f65062983-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and press swap hands with a clock in either hand to grow every crop around you by one stage, once per in-game day. Crops grown this way count as bone-mealed.

| Key | Default | What it does |
|---|---|---|
| `radiusAtFirstLevel` | `8` | Radius of the field at level 1, in blocks. |
| `radiusAtTopLevel` | `16` | Radius of the field at the top level, in blocks. |
| `verticalReach` | `2` | Blocks above and below your feet that are searched for crops. |
| `searchGapMillis` | `2000` | Least time between two field searches, in milliseconds. |
| `cropsPerTick` | `32` | Crops aged per tick. |

### Bottled Season

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Season" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/2-bottled-season.1f106dcc1b3f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Right-click with a chrono bottle (the bottle that stores time as you carry it) to spend stored time: a composter fills up at once. Higher levels add beehives and bee nests, which fill with honey, and then saplings, which grow into trees.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeSeconds` | `60` | Stored seconds that make one bottle charge. |
| `usesPerChargeByLevel` | `1, 2, 3` | Uses one bottle charge pays for at levels 1, 2 and 3. |
| `hiveLevel` | `2` | Lowest level that works on beehives. |
| `saplingLevel` | `3` | Lowest level that works on saplings. |
| `saplingTries` | `12` | Bone meal tries spent growing one sapling. |

### Borrowed Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest.e3301c6608dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-herbalism/3-borrowed-harvest.59060d5f6ef6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when delayed damage from Second Chance or Borrowed Time (part of each hit you took, dealt to you over the next seconds) comes due, part of each payment comes out of your food bar instead of your health, until your food runs low.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodShareByLevel` | `0.4, 0.6, 0.8` | Share of each payback pulse paid from food at levels 1, 2 and 3. |
| `foodFloor` | `2` | Food and saturation always left untouched. |

## Hunter {#hunter .pt-4 .pt-md-0}

Chronos leading Hunter makes the **Feral Timekeeper**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#chronos)

[← Previous](/adapt/mutation-abilities/chronos#herbalism "Verdant Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#kinetics "Kinetic Timekeeper")

### Back to the Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Back to the Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound.356e4b53cf9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Back to the Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/1-back-to-the-wound.e7218a6b3040-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Hold a clock in either hand and click while Stalker's Trail shows a blood trail (left by a mob your hit badly wounded) to teleport that mob back to where you first hit it. Each wounded mob can be pulled back only once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | How far the trailed mob may be from you, in blocks, at levels 1, 2 and 3. |

### Rooted Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey.15992395a69d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rooted Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/2-rooted-prey.d8dd262a12fa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Frozen Moment, your melee hits on a badly wounded mob add a stack, and once enough stacks build up it is rooted (stopped in place) for a moment. Stacks fade if you stop hitting it for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stackShareByLevel` | `0.75, 0.6, 0.5` | Share of the usual stacks needed to root a wounded mob at levels 1, 2 and 3. |
| `usualStacks` | `5` | Stacks Aberrant Touch usually needs to root. |
| `woundedShare` | `0.5` | Health share at or below which a mob counts as wounded and on your trail. |
| `stackResetMillis` | `2500` | Milliseconds without a hit before the stacks fade. |
| `rootTicks` | `30` | Ticks the root holds. |
| `rootAmplifier` | `10` | Slowness amplifier of the root. |

### Overtime Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overtime Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct.0cc7ac41fb8a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overtime Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-hunter/3-overtime-instinct.825bd6110adf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: buffs you get the moment a hit lands on you, such as Blood Frenzy's Regeneration, last even longer: on top of Time Lord's longer potion effects, they gain an extra share of that extension.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Overtime's extension given to Hunter's on hit effects at levels 1, 2 and 3. |
| `maxBonusTicks` | `600` | Most ticks one effect is lengthened by. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Chronos leading Kinetics makes the **Kinetic Timekeeper**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#chronos)

[← Previous](/adapt/mutation-abilities/chronos#hunter "Feral Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#nether "Infernal Timekeeper")

### Suspended Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Suspended Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash.090c0abd2a1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Suspended Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/1-suspended-smash.171eca5e7202-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Pocket Watch slows your fall (sneak while falling with a clock in your inventory) while you hold a mace, you keep part of the fall height you had, and each moment you hover adds more, up to a cap. Your next mace hit before landing smashes as if from that height.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.5, 0.75, 1` | Share of the fall height kept when the slow begins at levels 1, 2 and 3. |
| `millisPerBlockByLevel` | `1000, 750, 500` | Milliseconds of hovering per extra block of smash at levels 1, 2 and 3. |
| `maxBonusBlocksByLevel` | `6, 9, 12` | Most extra blocks hovering adds at levels 1, 2 and 3. |

### Long Touch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Touch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch.4991ffa2887e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Touch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/2-long-touch.e7d7be86ccbd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Frozen Moment, each hit you land with a spear adds more than one stack to the mob, and at a few stacks it is rooted (stopped in place) for a moment. Stacks fade a few seconds after your last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraStacksByLevel` | `1, 1, 2` | Extra stacks each spear hit adds at levels 1, 2 and 3. |
| `rootAtStacks` | `5` | Stacks that root the target, as Aberrant Touch needs. |
| `stackResetMillis` | `2500` | Milliseconds without a hit before the stacks fade. |
| `rootTicks` | `20` | Ticks the root holds. |
| `rootAmplifier` | `10` | Slowness amplifier of the root. |

### Shattered Stillness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shattered Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness.6722acca1966-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shattered Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-kinetics/3-shattered-stillness.52311ddfe40c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mace smash attack (a hit while falling) on a target inside your own Frozen Moment stasis field deals a share of its damage to every other mob held in the field, then ends your fields.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of the smash dealt to every other pinned mob at levels 1, 2 and 3. |

## Nether {#nether .pt-4 .pt-md-0}

Chronos leading Nether makes the **Infernal Timekeeper**. [Swap lead to Nether](/adapt/mutation-abilities/nether#chronos)

[← Previous](/adapt/mutation-abilities/chronos#kinetics "Kinetic Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#pickaxes "Deep Timekeeper")

### Held Fireballs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Fireballs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs.bad1651c59bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Fireballs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/1-held-fireballs.17893aa3d101-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your Frozen Moment stasis field catches up to a few ghast fireballs, blaze fireballs and wither skulls that others shot into it and holds them still. When the field ends, they fly back at whoever fired them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxReturnedByLevel` | `2, 3, 4` | Most fireballs or skulls held and thrown back per field at levels 1, 2 and 3. |
| `speedByLevel` | `0.5, 0.75, 1` | Share of a shot's speed it flies back at, at levels 1, 2 and 3. |

### Lava Hover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Hover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover.bbd7a767c348-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Hover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/2-lava-hover.b63f75671039-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Pocket Watch slows your fall (sneak while falling with a clock in your inventory) above lava, you stop sinking and hang in place for a moment, once per fall, so you can place a block or steer away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hoverMillisByLevel` | `1000, 2000, 3000` | How long you hang over lava at levels 1, 2 and 3, in milliseconds. |
| `lavaDepth` | `6` | How many blocks below you lava may be. |

### Long Ember

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember.667e54b1a7dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-nether/3-long-ember.6282ef1e84a6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every Fire Resistance you get, from potions, Hellwalker's lava walking or anything else, lasts longer than Time Lord alone makes it (Time Lord stretches beneficial effects on you).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.5, 0.75, 1` | Extra Fire Resistance time beyond Overtime's own at levels 1, 2 and 3, as a share of the effect. |
| `maxBonusTicks` | `6000` | Most ticks one Fire Resistance is lengthened by. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Chronos leading Pickaxes makes the **Deep Timekeeper**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#chronos)

[← Previous](/adapt/mutation-abilities/chronos#nether "Infernal Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#ranged "Far-Sighted Timekeeper")

### Fast Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fast Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours.971c9a8e5c76-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fast Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/1-fast-hours.a9d57b24bc43-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you stand in your Frozen Moment stasis field (thrown with an amethyst shard) holding a pickaxe, you mine with Haste. Each block you break inside adds a little time, and when the field ends that time reopens it on the same spot for one more amethyst shard, up to a cap.

When the field would end, the time it earned opens again on the same spot and takes one amethyst shard from your inventory. Without a shard the field ends on time and the action bar says so. Your next Frozen Moment throw waits until 3 seconds after the added time runs out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hasteAmplifierByLevel` | `0, 1, 2` | Haste amplifier inside the field at levels 1, 2 and 3; 0 is Haste I. |
| `extendTicksPerBlock` | `10` | Ticks each block broken inside the field adds to it. |
| `maxTimeByLevel` | `1.25, 1.5, 2` | Longest a field can last with its added time, as a multiple of its own time, at levels 1, 2 and 3. |

### Stilled Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stilled Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow.3c8e9e585f34-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stilled Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/2-stilled-flow.21267678d0c9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while your Frozen Moment stasis field (thrown with an amethyst shard) lasts, lava and water near its middle stop flowing, so you can mine through a lava pocket and wall it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Blocks from the field's middle where fluids hold at levels 1, 2 and 3; never past the field. |

### Ore Furnace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Furnace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace.5a8e45f36edf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Furnace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-pickaxe/3-ore-furnace.60d0a58761be-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: furnaces and blast furnaces inside your time aura (Time Lord's area around you that grows crops and speeds up furnaces) cook much faster while smelting raw ore, ore blocks or ancient debris.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedupByLevel` | `1.5, 2, 2.5` | How many times the aura's usual speedup ore smelting gets at levels 1, 2 and 3. |
| `cookShare` | `0.1` | Share of a smelt moved ahead per pulse at a speedup of 1. |
| `samples` | `24` | Blocks sampled around you per pulse. |

## Ranged {#ranged .pt-4 .pt-md-0}

Chronos leading Ranged makes the **Far-Sighted Timekeeper**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#chronos)

[← Previous](/adapt/mutation-abilities/chronos#pickaxes "Deep Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#rift "Rifted Timekeeper")

### Arrow Stop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Stop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop.c5de533e6704-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Stop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/1-arrow-stop.3e355709ffc0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and right-click the air with a clock in either hand to freeze arrows, tridents and fireballs that others shot near you. When the freeze ends they fly back at their shooters as your shots, with Stormshot's piercing and Hunter's Web's caging if you have those upgrades.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | How far from you enemy shots are frozen, in blocks, at levels 1, 2 and 3. |
| `frozenTicksByLevel` | `20, 40, 60` | How long shots stay frozen before they fly back, in ticks, at levels 1, 2 and 3. |
| `maxShots` | `24` | Most shots one use freezes. |

### Hanging Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hanging Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw.85dd15f3ee30-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hanging Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/2-hanging-draw.2cf2caa958a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while Pocket Watch slows your fall (sneak while falling with a clock in your inventory), a bow you release before full draw fires as if drawn longer, up to a full draw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.25, 0.4, 0.6` | How much faster the bow draws at levels 1, 2 and 3. |

### Seen This Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seen This Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot.3e5e2e2cc09c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seen This Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-ranged/3-seen-this-shot.78367b0a39aa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: once a mob or player has hit you with projectiles more than once, its next shots slow down as they come close to you, more with each repeat hit, so you can step aside. Shooters are forgotten a while after their last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowPerRepeatByLevel` | `0.1, 0.2, 0.3` | How much slower a learned shot gets per repeat at levels 1, 2 and 3. |
| `maxRepeats` | `3` | Most repeats a shooter is remembered for. |
| `maxSlow` | `0.9` | Largest share of speed a shot can lose. |
| `memoryMillis` | `60000` | How long a shooter is remembered after its last hit, in milliseconds. |
| `slowRadius` | `6` | Distance from you at which a learned shot slows, in blocks. |
| `maxShooters` | `16` | Most shooters remembered per player. |
| `maxTracked` | `64` | Most learned shots in flight followed at once. |
| `flightMillis` | `5000` | How long a learned shot is followed after launch, in milliseconds. |

## Rift {#rift .pt-4 .pt-md-0}

Chronos leading Rift makes the **Rifted Timekeeper**. [Swap lead to Rift](/adapt/mutation-abilities/rift#chronos)

[← Previous](/adapt/mutation-abilities/chronos#ranged "Far-Sighted Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#seaborne "Tidal Timekeeper")

### Recall the Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall the Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink.4a4f97129940-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recall the Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/1-recall-the-blink.ed59b714cf5b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s.

Sneak and press swap hands with a clock in either hand shortly after you teleport by ender pearl, chorus fruit or Phase Step blink to go back to where you left, with at least the health you had there. It fails if that spot is protected from you.

| Key | Default | What it does |
|---|---|---|
| `windowSecondsAtFirstLevel` | `3` | Seconds after a rift teleport you can still go back, at level 1. |
| `windowSecondsAtTopLevel` | `5` | Seconds after a rift teleport you can still go back, at the top level. |
| `cooldownMillis` | `30000` | Cooldown after a recall, in milliseconds. |

### Pearl Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis.61a5f5d77d1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/2-pearl-stasis.9dc2de1caecf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an ender pearl you throw while your Frozen Moment stasis field is open stops when it enters the field and hangs there until the field ends or a time limit runs out, then flies on, so you arrive later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `120, 200, 320` | Longest a pearl is held, in ticks, at levels 1, 2 and 3. |

### Void Watch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch.df9445a2ea3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-rift/3-void-watch.eb6c9a2aa437-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min, 90 s, 1 min at levels 1, 2 and 3.

Passive: if you fall out of the bottom of the world while sneaking, you blink back to the last solid block you stood on, with no fall damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 90000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthBelowFloor` | `2` | Blocks below the floor of the world you must fall before the blink. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Chronos leading Seaborne makes the **Tidal Timekeeper**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#chronos)

[← Previous](/adapt/mutation-abilities/chronos#rift "Rifted Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#stealth "Silent Timekeeper")

### Stopped Tide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Tide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide.637e05c49f17-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopped Tide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/1-stopped-tide.b8b46849f604-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your Frozen Moment stasis field opens in water, the water inside stops for part of the field's time: it stops flowing, mobs in it cannot swim or drift, and tridents that enter hang still until it ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldShareByLevel` | `0.5, 0.75, 1` | Share of the field's time the water is held at levels 1, 2 and 3. |

### Tide Accelerate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Accelerate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate.864ea8c91664-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide Accelerate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/2-tide-accelerate.9e0b825bc3ce-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: kelp, seagrass and sea pickles inside your time aura (Time Lord's area around you that grows crops) may grow as if bone-mealed. At higher levels, turtle eggs in it crack toward hatching too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `growChanceByLevel` | `0.15, 0.225, 0.3` | Chance per pulse that a sampled sea plant grows at levels 1, 2 and 3. |
| `turtleEggLevel` | `2` | Lowest level at which turtle eggs crack toward hatching. |
| `samples` | `24` | Blocks sampled around you per pulse. |

### Borrowed Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath.b44a746c7afe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-seaborne/3-borrowed-breath.dd431f39d0c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: part of each drowning hit is delayed by Borrowed Time and dealt to you later in small payments. Whatever of it you still owe when your air bar is full again is forgiven, so long dives cost less health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferShareByLevel` | `0.25, 0.4, 0.6` | Share of each drowning hit deferred at levels 1, 2 and 3. |
| `paybackPulses` | `10` | Borrowed Time pulses the deferred drowning damage is spread over. |

## Stealth {#stealth .pt-4 .pt-md-0}

Chronos leading Stealth makes the **Silent Timekeeper**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#chronos)

[← Previous](/adapt/mutation-abilities/chronos#seaborne "Tidal Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#swords "Bladed Timekeeper")

### Recall Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy.fe4ff0b1dbf4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recall Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/1-recall-decoy.73fc64789b4f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, a decoy (a copy of you that nearby mobs attack instead) stays at the spot you left, and you are invisible while it lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `60, 80, 100` | How long the decoy lasts and keeps you invisible, in ticks, at levels 1, 2 and 3. |
| `aggroRadius` | `12` | How far the decoy pulls hostile mobs onto itself, in blocks. |

### Hidden Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidden Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt.2c94e6393a7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hidden Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/2-hidden-debt.2e8f58bd6435-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Stay hidden with Shadowmeld or Umbral Form to pause the damage you owe from Borrowed Time or Second Chance. Each second you stay hidden erases a share of the remaining debt. On the Adapt client, your hourglass runs backward while the debt shrinks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decayShareByLevel` | `0.05, 0.1, 0.15` | Share of the debt that fades each second while hidden at levels 1, 2 and 3. |

### Frozen Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey.36fbfbc81a15-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-stealth/3-frozen-prey.0cd9b84f9015-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your melee hits on mobs held in your Frozen Moment stasis field (thrown with an amethyst shard) deal extra damage, as if you struck unseen. With Death Mark, such a hit also counts as one the mob did not see.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of Assassinate's extra damage your hits on pinned mobs carry at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Chronos leading Swords makes the **Bladed Timekeeper**. [Swap lead to Swords](/adapt/mutation-abilities/swords#chronos)

[← Previous](/adapt/mutation-abilities/chronos#stealth "Silent Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#taming "Wild Timekeeper")

### Echo Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike.9fb44f6fe9d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/1-echo-strike.22f25930959e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: every few melee hits with a sword, the last one strikes again a moment later as an after-image, dealing a share of that hit's damage. The echo cannot crit and sets off no other on-hit effects.

| Key | Default | What it does |
|---|---|---|
| `damageShareAtFirstLevel` | `0.35` | Share of the third hit's damage the echo deals at level 1. |
| `damageShareAtTopLevel` | `0.5` | Share of the third hit's damage the echo deals at the top level. |
| `hitsPerEcho` | `3` | Sword hits needed for each echo. |
| `delayTicks` | `20` | Ticks between the hit and its echo. |
| `cooldownMillis` | `0` | Cooldown after an echo, in milliseconds. |

### Held Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed.0215656c3867-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/2-held-bleed.6b0f070f09c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Witherblade bleed (magic damage your sword hits keep dealing for a few seconds) on a mob held in your Frozen Moment stasis field is held back. When the field ends, all of it lands at once, multiplied.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `releaseMultiplierByLevel` | `1, 1.25, 1.5` | Multiplier on the held bleed when it lands at levels 1, 2 and 3. |

### Last Second Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Second Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry.927cc2ad0630-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Last Second Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-swords/3-last-second-parry.b8c516555901-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Second Chance saves you from a killing blow, your next melee hit with a sword within a moment or two deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | How long the riposte stays armed after a save at levels 1, 2 and 3, in milliseconds. |
| `riposteBonus` | `0.4` | Extra damage share of the riposte, as Riposte Window gives. |
| `executionBonus` | `0.35` | Further damage share of the riposte, as Executioner's Edge gives. |

## Taming {#taming .pt-4 .pt-md-0}

Chronos leading Taming makes the **Wild Timekeeper**. [Swap lead to Taming](/adapt/mutation-abilities/taming#chronos)

[← Previous](/adapt/mutation-abilities/chronos#swords "Bladed Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#tragoul "Sanguine Timekeeper")

### Rewound Companion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Companion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion.2f48e366cb1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rewound Companion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/1-rewound-companion.be5cbd912a16-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when one of your pets would die, it rewinds instead: it goes back to where it stood a few seconds ago, with the health it had then. Each pet can rewind once per cooldown.

| Key | Default | What it does |
|---|---|---|
| `rewindMillis` | `4000` | How far back a dying pet rewinds, in milliseconds. |
| `petCooldownMinutesAtFirstLevel` | `10` | Minutes before the same pet can rewind again, at level 1. |
| `petCooldownMinutesAtTopLevel` | `5` | Minutes before the same pet can rewind again, at the top level. |

### Pack in Stasis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack in Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis.5a7c73620b18-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack in Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/2-pack-in-stasis.36099ad7ee86-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your pets deal extra damage to mobs held in your Frozen Moment stasis field (thrown with an amethyst shard, it slows mobs to a crawl). The field never slows your pets, so they can fight inside it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biteDamageByLevel` | `2, 3, 4` | Damage added to a pet's bite on a pinned mob at levels 1, 2 and 3. |

### Bottled Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-taming/3-bottled-recovery.0dd02287272e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click a hurt pet with a chrono bottle (the bottle that stores time as you carry it) in your main hand to spend stored time healing it, as much as the bottle can pay for.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerHealthByLevel` | `5, 4, 3` | Stored seconds spent per point of health at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Chronos leading TragOul makes the **Sanguine Timekeeper**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#chronos)

[← Previous](/adapt/mutation-abilities/chronos#taming "Wild Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#unarmed "Iron-Fisted Timekeeper")

### Echoed Deaths

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echoed Deaths" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths.98d21d22def7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echoed Deaths" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/1-echoed-deaths.40ba18396335-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago, each mob you killed in the seconds before bursts again where it fell, damaging hostile mobs around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How far back before the recall kills are replayed, in milliseconds, at levels 1, 2 and 3. |
| `damageByLevel` | `0.4, 0.6, 0.8` | Share of the Corpse Explosion damage each replay deals, at levels 1, 2 and 3. |
| `explosionsByLevel` | `3, 5, 8` | Most explosions one recall replays, newest kills first, at levels 1, 2 and 3. |

### Frozen Tithe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Tithe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe.1bccc9f5d5c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Tithe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/2-frozen-tithe.fac09869819b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: every second while your Frozen Moment stasis field (thrown with an amethyst shard) lasts, a few mobs held inside it lose health and you gain the same amount.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerSecondByLevel` | `1, 1.5, 2` | Health drained from each pinned mob every second at levels 1, 2 and 3. |
| `maxMobsByLevel` | `3, 4, 5` | Most pinned mobs drained at once at levels 1, 2 and 3. |

### Remembered Death

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remembered Death" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death.09272d8537a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Remembered Death" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-tragoul/3-remembered-death.43c01badfdf4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Deathless saves you from a killing blow, damage of the same kind as that blow (fire, falling, a mob's attack and so on) hurts you much less for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.4, 0.55, 0.7` | Share of that damage taken away at levels 1, 2 and 3. |
| `memoryMillisByLevel` | `10000, 15000, 20000` | How long the memory lasts at levels 1, 2 and 3, in milliseconds. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Chronos leading Unarmed makes the **Iron-Fisted Timekeeper**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#chronos)

[← Previous](/adapt/mutation-abilities/chronos#tragoul "Sanguine Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#agility "Fleet Artisan")

### Held Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo.c46bdadd0852-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/1-held-combo.31646c28cab0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s.

Sneak and click with a clock in either hand while you have Unbroken Combo stacks (each hit without a weapon adds one) to hold the combo: its stacks do not time out for a few seconds while you walk to the next target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heldMillisByLevel` | `4000, 7000, 10000` | How long the combo is held, in milliseconds, at levels 1, 2 and 3. |

### Recall Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recall Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip.b7ad37e4c590-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recall Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/2-recall-grip.9c4c0c63543e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Second Chance rewinds you to where you stood a few seconds ago while you hold a mob or player in Seismic Throw's grab (sneak and punch with empty hands), it comes with you and lands in front of you. Targets much bigger than you stay behind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `1, 1.5, 2` | Largest mob that comes along, as a multiple of your height and width, at levels 1, 2 and 3. |

### Punch Interest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Punch Interest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest.e19442f9e6a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Punch Interest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/chronos-unarmed/3-punch-interest.90ca23566f18-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you owe delayed damage from Second Chance or Borrowed Time (part of each hit you took, dealt to you over the next seconds), each punch you land with an empty main hand clears some of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `paidByLevel` | `0.5, 1, 1.5` | Debt cleared per punch at levels 1, 2 and 3, in health points. |

## Fuel

An upgrade that overcharges with Chronos's Fuel takes a 20 s cooldown on your clock. The settings are in `adaptations/adapt/chronos/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `20000` | How long the clock cools down, in milliseconds. |

## See also

[← Brewing](/adapt/mutation-abilities/brewing) · [All mutations](/adapt/mutation-abilities) · [Crafting →](/adapt/mutation-abilities/crafting)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Chronos upgrades](/adapt/upgrades/chronos). Skill: [Chronos](/adapt/16-skill-chronos).
