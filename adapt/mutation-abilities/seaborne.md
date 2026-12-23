---
title: "Mutation Abilities - Seaborne"
description: "The abilities of every mutation Seaborne leads"
published: true
date: 2026-12-23T13:53:09.110Z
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

**Storm Dash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash.14e795d5682c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-storm-dash.eeefdf736689-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Javelin Run**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Javelin Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run.5ea8d64bdcab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Javelin Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-javelin-run.332371a491f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sky Current**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sky Current" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current.65799ca8378f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sky Current" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-sky-current.3315a2d1e12a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Surface Breach

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surface Breach" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/1-surface-breach.15fcc4a8fcdb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Maelstrom's jet (sneak while swimming) carries you up out of the water, it throws you higher and gives you a few mid-air dashes: left-click the air to dash where you look. For a few seconds after, a fall up to a set height deals you no fall damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dashesByLevel` | `1, 1, 2` | Air Dash charges a breach gives at levels 1, 2 and 3; left click in the air to dash. |
| `rollFallByLevel` | `10, 15, 20` | Longest fall in blocks the landing rolls off at levels 1, 2 and 3. |
| `windowMillis` | `6000` | How long after the breach the dashes and the roll stay ready, in milliseconds. |
| `lift` | `0.4` | Upward push added as you leave the water. |
| `dashSpeed` | `1.1` | Speed of each Air Dash in blocks per tick. |
| `watchTicks` | `20` | Ticks after the jet within which leaving the water counts as a breach. |

### Current Wind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Current Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/2-current-wind.89f2a95779e6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: sprint-swimming slowly stores up a speed boost, up to a cap. Start sprinting on land within a few seconds of leaving the water to spend it as a few seconds of extra running speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `storedShareByLevel` | `0.4, 0.6, 0.8` | Share of Wind Up's top speed sprint swimming can store at levels 1, 2 and 3. |
| `holdMillisByLevel` | `3000, 4000, 5000` | How long the stored speed waits for you to start running, in milliseconds, at levels 1, 2 and 3. |
| `topSpeedBonus` | `0.4` | Movement speed of Wind Up's top speed, as a share of base speed. |
| `buildPerSecond` | `0.2` | Share of top speed built per second of sprint swimming. |
| `carryTicks` | `60` | Ticks the carried speed lasts once you run. |

### Thunder Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-agility/3-thunder-dash.556f25ca0df3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

Passive: while rain falls on you, a Skyrunner air dash (left-click the air while airborne) calls lightning on the first mob you pass close to. The bolt deals a share of Maelstrom's lightning damage and never hits players or your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of Storm Strike's damage the bolt deals at levels 1, 2 and 3. |
| `reach` | `2` | Distance in blocks from the dash's end at which a mob is struck. |
| `watchTicks` | `10` | Ticks after the dash that a mob can still be reached. |
| `dashSpeed` | `0.6` | Speed in blocks per tick that marks the click as a dash. |

## Architect {#architect .pt-4 .pt-md-0}

Seaborne leading Architect makes the **Stonewrought Tidecaller**. [Swap lead to Architect](/adapt/mutation-abilities/architect#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#agility "Fleet Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#axes "Cleaving Tidecaller")

**Floodgate**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Floodgate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate.b3660be0ad25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Floodgate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-floodgate.6d515baa4e75-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mason's Trident**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mason&#x27;s Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident.6e48e3998fbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mason&#x27;s Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-masons-trident.b155b50b3ca8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pier Driver**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pier Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver.5d8b93ba474d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pier Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-pier-driver.78b8c364a8cd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Wet Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wet Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/1-wet-masonry.9b91f94adc70-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are wet (in water, or with rain falling on you), and for a short time after you dry off, the slabs, stairs, fences, walls, panes, trapdoors, lanterns, chains, signs and iron bars you place come out waterlogged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingerMillisByLevel` | `10000, 20000, 30000` | How long after you dry off placements still come waterlogged at levels 1, 2 and 3, in milliseconds. |

### Reef Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reef Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/2-reef-breaker.ffda79400a3f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: in water you mine prismarine, sea lanterns, sponges and the other ocean monument blocks faster, while Turtle Miner (kept at level 1) is active. From level 2, those blocks drop as themselves when you break them in water, so a sea lantern drops a sea lantern.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 3` | Times the mining speed on monument blocks at levels 1, 2 and 3. |
| `wholeDropLevel` | `2` | Level from which monument blocks drop as themselves. |
| `boostTicks` | `40` | Ticks each boost lasts after a swing. |

### Built Pond

<div class="adapt-demo">
<video aria-label="First-person demonstration of Built Pond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-architect/3-built-pond.2e851cc91acb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you fish in a pond you built, water closed in on every side and below by blocks you placed, each catch has a chance to bring a bonus catch: an extra fishing item, mostly fish, with experience orbs. The pond needs a minimum amount of water, and large open water never counts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChance` | `0.1` | Bonus catch chance per catch outside the boost. |
| `bonusByLevel` | `0.05, 0.1, 0.15` | Points of bonus catch chance a built pond adds at levels 1, 2 and 3. |
| `minimumWaterByLevel` | `25, 16, 9` | Fewest water blocks a pond needs at levels 1, 2 and 3. |
| `maximumWater` | `128` | Most water blocks checked; a bigger body of water is open water, not a pond. |
| `vanillaXp` | `2` | Vanilla XP dropped with each bonus catch. |

## Axes {#axes .pt-4 .pt-md-0}

Seaborne leading Axes makes the **Cleaving Tidecaller**. [Swap lead to Axes](/adapt/mutation-abilities/axes#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#architect "Stonewrought Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#blocking "Shielded Tidecaller")

**Storm Hatchet**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet.6e7f39af4033-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-storm-hatchet.7d06550a89b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Timber Tide**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Tide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/2-timber-tide.2d10e3cc873f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Breaching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breaching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident.c463fc3713bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breaching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/1-breaching-trident.be11ced50dc3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each hit of a trident you throw adds a shred stack to the target (each stack strips some of its armor), up to a cap, and the stacks fade a few seconds after your last hit. A player you hit while they raise a shield cannot use it for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most Sunder stacks thrown tridents build on one target at levels 1, 2 and 3. |
| `armorPerStack` | `2` | Armor points each stack takes away. |
| `toughnessRatio` | `0.5` | Armor toughness taken per stack, as a share of the armor taken. |
| `durationTicks` | `120` | Ticks the stripped armor stays off after the last hit. |
| `shieldTicksByLevel` | `20, 40, 60` | Ticks a struck player's raised shield stays disabled at levels 1, 2 and 3. |

### Storm Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/2-storm-slam.8906b93bc690-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Jump, sneak in midair with an axe in your main hand and land still sneaking while you are wet (in water, or with rain falling on you) to call lightning on the mobs nearest you. Each bolt deals the damage of Maelstrom's lightning. It needs Worldsplitter and never strikes players or your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `1, 2, 3` | Mobs struck by lightning per smash at levels 1, 2 and 3. |
| `radius` | `4` | Radius around you the smash throws mobs in, in blocks. |

### Mangrove Diver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mangrove Diver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-axes/3-mangrove-diver.48e858fa8c46-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: in water, your axe ignores part of the underwater mining slowdown on logs, mangrove roots and other mangrove blocks, while Turtle Miner is active (kept at level 1). Wood you chop in water goes straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Turtle Miner's underwater bonus axes get on wood at levels 1, 2 and 3. |
| `fullBonus` | `0.8` | Submerged mining speed of the full bonus; 0.8 cancels the underwater penalty. |
| `boostTicks` | `40` | Ticks each boost lasts after a swing. |

## Blocking {#blocking .pt-4 .pt-md-0}

Seaborne leading Blocking makes the **Shielded Tidecaller**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#axes "Cleaving Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#brewing "Distilled Tidecaller")

**Spray Shield**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spray Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield.5ee4457b2377-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spray Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-spray-shield.7b43d5c4bb91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Lightning Rod**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lightning Rod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod.19f31e64b0be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lightning Rod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-lightning-rod.a9dc5ffe45e3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Trident Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard.90934ebd8ef4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trident Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-trident-guard.c9cf02d4f720-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Ram Jet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ram Jet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/1-ram-jet.9431c7b955eb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: with a shield in your off hand, Maelstrom's jet (sneak while swimming) rams the first mob or player you reach. It takes damage, is shoved the way you are heading and gets Slowness for a few seconds, and your shield cannot be raised for a moment after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 4, 5` | Bash damage of the ram at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a mob. |
| `watchTicks` | `12` | Ticks after the jet that a mob can still be rammed. |
| `shove` | `1.4` | Shove strength in blocks per tick. |
| `slowTicks` | `60` | Ticks the rammed mob is slowed. |
| `slowAmplifier` | `1` | Slowness amplifier of the ram; 0 is Slowness I. |
| `shieldCooldownTicks` | `20` | Ticks the shield cools down after a ram, as after a bash. |

### Ward Shell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ward Shell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/2-ward-shell.2f939c0c8f0b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold a shield in your off hand and rain falls on you, you slowly build extra absorption hearts on top of Leviathan's Tidal Ward (absorption that builds while you are wet). In water they hold, and without the shield or once you dry off they drain away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `2, 4, 6` | Extra ward absorption room at levels 1, 2 and 3; 2 points are a heart. |
| `gainPerSecond` | `0.5` | Extra points gained per second in the rain. |
| `drainPerSecond` | `2` | Extra points lost per second without the shield or once dry. |

### Prow Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prow Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-blocking/3-prow-guard.d75ace54292b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you swim with a shield in your off hand, projectiles shot by mobs, drowned tridents included, and guardian beams that come at you from in front are blocked, for a little shield durability each. Hits from the side or behind get through, and players' projectiles are never blocked.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcByLevel` | `60, 90, 120` | Width of the front arc that is guarded at levels 1, 2 and 3, in degrees. |
| `durabilityPerBlock` | `2` | Shield durability each block costs. |

## Brewing {#brewing .pt-4 .pt-md-0}

Seaborne leading Brewing makes the **Distilled Tidecaller**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#blocking "Shielded Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#chronos "Timeless Tidecaller")

**Cloudburst**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cloudburst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst.8a53672c4ce3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cloudburst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-cloudburst.48dd6a298761-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Rain Dilution

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Dilution" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution.91c8d5a5c394-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rain Dilution" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/1-rain-dilution.a15d6dc44dd3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: every second you are wet (in water, or with rain falling on you), harmful effects on you wear off faster, and the helpful effects of potions you brewed and drank yourself gain a little time, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wearByLevel` | `1.5, 2, 3` | How many times as fast harmful effects wear off while wet at levels 1, 2 and 3. |
| `gainTicksByLevel` | `5, 10, 20` | Ticks helpful effects gain per wet second at levels 1, 2 and 3. |
| `maxTicks` | `9600` | Longest a helpful effect can be stretched to, in ticks. |

### Tipped Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipped Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident.7f4c6d378b52-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tipped Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/2-tipped-trident.6f42d01240e9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a trident while holding a potion you brewed in your off hand to use up the potion and coat the trident. Its next few hits give the target that potion's effects for a few seconds each.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `2, 3, 4` | Hits the dipped trident doses at levels 1, 2 and 3. |
| `doseTicksByLevel` | `80, 100, 120` | Ticks of the potion's effect each hit gives at levels 1, 2 and 3. |

### Jet Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-brewing/3-jet-wake.35cbcf073c31-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you jet with Maelstrom (sneak while swimming), each player you pass close to gets a short copy of your longest-running helpful effects from potions you brewed and drank. One jet shares with a few players at most.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `100, 160, 240` | Ticks the copies last at levels 1, 2 and 3. |
| `effectsByLevel` | `1, 2, 3` | Effects shared at levels 1, 2 and 3, longest first. |
| `reach` | `2.5` | Distance in blocks at which you pass a player. |
| `watchTicks` | `12` | Ticks after the jet that players can still be passed. |
| `maxAllies` | `4` | Most players one jet shares with. |

## Chronos {#chronos .pt-4 .pt-md-0}

Seaborne leading Chronos makes the **Timeless Tidecaller**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#brewing "Distilled Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#crafting "Forged Tidecaller")

**Undertow Hour**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Undertow Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour.4a0c5dd5387f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Undertow Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-undertow-hour.21d72041355a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Echo Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident.973a3dd20c5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/1-echo-trident.c23d53429385-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Frozen Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt.2e131ffe6116-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Frozen Bolt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/2-frozen-bolt.d81dbbe8077d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when Maelstrom's lightning (in water or rain, your hits call it on the first hit on each target and every few hits after) strikes a mob, the mob hangs where it is for a moment, unable to move or fall. Players are never held.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 80` | Ticks the struck mob is held at levels 1, 2 and 3. |

### Breath Bank

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breath Bank" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-chronos/3-breath-bank.ace5fc0503aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you swim with a full air bar, every few seconds one second of stored time goes into the first Time Lord chrono bottle in your inventory (a bottle that stores time to spend on furnaces, crops and more), up to a cap. It needs Leviathan.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesPerSecondByLevel` | `4, 3, 2` | Spare bubbles, one a second, banked per stored second at levels 1, 2 and 3. |
| `maxStoredSeconds` | `600` | Most seconds a bottle can hold from banked breath. |

## Crafting {#crafting .pt-4 .pt-md-0}

Seaborne leading Crafting makes the **Forged Tidecaller**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#chronos "Timeless Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#discovery "Wayfaring Tidecaller")

### Gutting Table

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gutting Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table.1a0bf3d14248-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gutting Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/1-gutting-table.e10dbcc3ddea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each fish you catch has a chance to come with a second one. Boots, bowls, fishing rods, bows, tripwire hooks and glass bottles you reel in come up already broken into their materials, enchanted bows and rods included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `portionChanceByLevel` | `0.25, 0.5, 0.75` | Chance a caught fish brings an extra portion at levels 1, 2 and 3. |

### Tide Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/2-tide-mending.b2030816977e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/2-tide-mending.b16c61a14dbb-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a damaged trident you throw hits a mob or player, it uses one prismarine shard from your inventory to restore some of its durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `3, 6, 10` | Durability restored per prismarine shard at levels 1, 2 and 3. |

### Salvager's Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvager's Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-crafting/3-salvagers-kit.8a11eab31019-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: the first time you open a sunken chest, barrel or other container (waterlogged or touching water), the damaged tools and armor inside get back a share of their lost durability. Each container is repaired once, and ones placed by players never count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `0.25, 0.5, 0.75` | Share of the lost durability restored at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Seaborne leading Discovery makes the **Wayfaring Tidecaller**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#crafting "Forged Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#enchanting "Runic Tidecaller")

**Taught Tines**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Taught Tines" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines.bc08131956b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Taught Tines" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-taught-tines.2c0e4e7a331c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sonar Trident**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sonar Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident.d92737eb0a01-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sonar Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-sonar-trident.6a1cf378cef4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Tide of Knowledge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide of Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge.61f34a099bf0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide of Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-tide-of-knowledge.cfab7af20df5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Charted Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charted Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/1-charted-catch.4c90b3880ab0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min.

Passive: a catch you reel in may also bring up a sea chart, a paper with the coordinates of the nearest structure of a kind you have not visited yet. Charts can lead to villages and other jigsaw structures, mineshafts, ocean monuments, strongholds, Nether fortresses and end cities.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.14, 0.2` | Chance a catch brings up a chart at levels 1, 2 and 3. |
| `searchChunks` | `32` | How far a chart searches for each structure type Cartographer Pulse finds, in chunks. |

### Sunken Relics

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sunken Relics" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/2-sunken-relics.af601eeac444-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: the first time you open a sunken chest, barrel or other container (waterlogged or touching water), it has a chance to gain a pottery sherd or an armor trim template, such as the Tide or Coast trim. Containers placed by players never count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.083, 0.125, 0.2` | Chance a sunken container holds a relic at levels 1, 2 and 3. |

### Studied Waters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Waters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-discovery/3-studied-waters.1849bf6a93cc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Explorer's Luck gives you bonus damage against each kind of mob you have killed. A trident you throw multiplies that bonus against drowned, guardians, squid, fish and other water mobs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Times your banked Field Notes bonus a thrown trident deals to water mobs at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Seaborne leading Enchanting makes the **Runic Tidecaller**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#discovery "Wayfaring Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#excavation "Earthen Tidecaller")

### Deep Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome.bb0cb3a45f59-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/1-deep-tome.b8467c36c53b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you catch something while holding an enchanted fishing rod or trident, you may also get an enchanted book with one of that item's enchantments at the same level. At level 3 the book is one level higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance a catch brings up a book at levels 1, 2 and 3. |
| `extraLevelsByLevel` | `0, 0, 1` | Levels the book holds above your rod's enchantment at levels 1, 2 and 3. |

### Drowned Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/2-drowned-siphon.2af5c2576428-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you kill a drowned that holds a trident, using a trident thrown or in hand, it has a chance to drop that trident with its enchantments and at least half its durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Chance the drowned drops its trident at levels 1, 2 and 3. |

### Brine Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend.1ddbd06e8ebd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-enchanting/3-brine-mend.5ebd4ee6282e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each heart you regenerate while in water, such as from Leviathan's Regeneration, mends a little durability on one damaged item with Mending that you hold or wear. It needs Leviathan.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityPerHeartByLevel` | `1, 2, 3` | Durability mended per heart healed at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Seaborne leading Excavation makes the **Earthen Tidecaller**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#enchanting "Runic Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#golemancy "Clockwork Tidecaller")

### Seabed Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seabed Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore.cf2bfa46e04a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seabed Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/1-seabed-bore.98fadbe207b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Maelstrom's jet (sneak while swimming) runs you into sand, gravel, clay or mud, it bores a short tunnel straight through those blocks, and what they drop goes into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 4, 6` | Blocks one jet bores at levels 1, 2 and 3. |
| `reach` | `1.2` | Distance ahead of you checked for soft ground, in blocks. |
| `watchTicks` | `10` | Ticks after the jet that soft ground can still be reached. |

### Muddy Waters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Muddy Waters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters.ed3117d6aaf1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Muddy Waters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/2-muddy-waters.6e80e5a9e36b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you fish over a bottom of sand, gravel, clay or mud, a catch may be swapped for buried treasure: bone, flint, clay, a pottery sherd or, rarely, an emerald.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.08, 0.12` | Chance a catch over a soft bottom is treasure at levels 1, 2 and 3. |

### Trident Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-excavation/3-trident-spade.17e5f32f5dec-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

Passive: when a trident you throw hits sand, gravel, clay or mud, it digs that block and the soft blocks right under it, a short way down, and their drops land in your inventory a moment later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Blocks dug straight down from the hit at levels 1, 2 and 3. |
| `returnTicks` | `10` | Ticks after the hit before the drops reach your inventory. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Seaborne leading Golemancy makes the **Clockwork Tidecaller**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#excavation "Earthen Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#herbalism "Verdant Tidecaller")

**Riptide Muster**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riptide Muster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster.4a49fa5e124f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riptide Muster" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-riptide-muster.6bfa825de7d2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bosun's Heave**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bosun&#x27;s Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave.1d4a3ee69097-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bosun&#x27;s Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-bosuns-heave.36b8510dce2b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Storm Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge.2370547719aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/1-storm-charge.7d2960c7af04-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Maelstrom's lightning (in water or rain, your hits call it on the first hit on each target and every few hits after) strikes, a few copper golems you have bound near you are charged by a harmless bolt and get Speed for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Copper golems charged per strike at levels 1, 2 and 3. |
| `radiusByLevel` | `6, 9, 12` | Reach of the arc around you in blocks at levels 1, 2 and 3. |
| `overdriveTicksByLevel` | `100, 200, 300` | Ticks of overdrive speed at levels 1, 2 and 3. |
| `speedAmplifier` | `1` | Speed amplifier of the overdrive; 1 is Speed II as Static Overdrive gives. |

### Diving Bell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Diving Bell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/2-diving-bell.1ad2f2a3f0a7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you are in water within a few blocks of an iron golem you have bound, your air bar refills a few bubbles every second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `1, 2, 3` | Air bubbles refilled each second at levels 1, 2 and 3; a full bar holds 10. |
| `reach` | `3` | Distance to your golem in blocks. |

### Ward Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ward Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-golemancy/3-ward-wall.62187b34c044-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s.

Passive: Leviathan's Tidal Ward is absorption hearts that build while you are wet (in water, or with rain falling on you). When a mob hits a golem you have bound within a few blocks of you while you are wet, the ward gains some absorption at once, even while a recent hit has paused it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardByLevel` | `2, 3, 4` | Absorption points added per intercepted hit at levels 1, 2 and 3; 2 points are a heart. |
| `reach` | `4` | Distance in blocks between you and the golem for the hit to count. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Seaborne leading Herbalism makes the **Verdant Tidecaller**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#golemancy "Clockwork Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#hunter "Feral Tidecaller")

### Kelp Garden

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kelp Garden" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/1-kelp-garden.2c76f803a58e-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Chummed Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-herbalism/2-chummed-water.4086c47778b3-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Third slot. No cooldown.

Passive: breaking seagrass or kelp while you are in water and short of air gives you back a few bubbles of air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `1, 2, 3` | Air bubbles given back per sea plant at levels 1, 2 and 3; a full bar holds 10. |

## Hunter {#hunter .pt-4 .pt-md-0}

Seaborne leading Hunter makes the **Feral Tidecaller**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#herbalism "Verdant Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#kinetics "Kinetic Tidecaller")

### Trident Harpoon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Harpoon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/1-trident-harpoon.f2c751a7b689-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mob hit by a trident you throw is pulled a few blocks toward you a moment later. A mob hit while it is in water also glows for several seconds so you can track it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 4, 6` | Blocks the hooked creature is dragged at levels 1, 2 and 3. |
| `recallTicks` | `8` | Ticks after the hit before the drag, as the trident recalls. |
| `speedPerBlock` | `0.22` | Pull speed per block of drag, in blocks per tick. |
| `maxSpeed` | `1.4` | Fastest pull in blocks per tick. |
| `lift` | `0.3` | Upward lift of the pull. |
| `trailTicks` | `200` | Ticks a creature hooked in water glows as a blood trail. |

### Ink Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape.1000fcba0c08-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/2-ink-escape.7ff9dd34ae62-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you take damage in water and Ink Veil (kept at level 1) bursts its ink cloud, the hostile mobs it blinds drop you as a target and cannot target you again for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `40, 60, 80` | Ticks the blinded monsters cannot target you at levels 1, 2 and 3. |
| `maxTracked` | `256` | Most monsters kept off you at once. |

### Bitten Luck

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bitten Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck.08f3ccbef71c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bitten Luck" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-hunter/3-bitten-luck.95c6f3907bc5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: for several seconds after a mob or player hits you, your Luck (better fishing catches and chest loot) is doubled, Deep Fortune's Luck included. It does nothing while you have no Luck.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `200, 300, 400` | Ticks the doubled Luck lasts after a hit at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Seaborne leading Kinetics makes the **Kinetic Tidecaller**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#hunter "Feral Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#nether "Infernal Tidecaller")

### Jet Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance.45c6fca893bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Jet Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/1-jet-lance.4b18ed12b7bc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with a trident or spear in your main hand, Maelstrom's jet (sneak while swimming) drives it into the first mob or player you reach, dealing damage and knocking it back the way you are heading.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeDamage` | `8` | Damage of a Charge Lance hit at full running speed. |
| `speedShareByLevel` | `0.6, 0.8, 1` | Share of full running speed a jet counts as at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a mob. |
| `watchTicks` | `12` | Ticks after the jet that a creature can still be reached. |
| `knockback` | `1.2` | Knockback of the lance in blocks per tick. |

### Breach Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap.270198757dc5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breach Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/2-breach-leap.ddc8180820ea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Passive: when you sprint-swim up and out of the water, you leap a few blocks higher into the air, enough to land on a dock or a boat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `2, 3, 4` | Extra height of the leap in blocks at levels 1, 2 and 3. |
| `riseSpeed` | `0.1` | Upward speed in blocks per tick that marks you as rising out of the water. |
| `gravity` | `0.08` | Gravity used to turn height into speed, in blocks per tick squared. |

### Gust Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident.dbfae372a3fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gust Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-kinetics/3-gust-trident.e39df5b8583e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a trident you throw hits a target, a gust pushes the mobs around that target away from it. Players are never pushed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Push radius around the target in blocks at levels 1, 2 and 3. |
| `mobsByLevel` | `3, 4, 6` | Most mobs pushed at levels 1, 2 and 3. |
| `strength` | `1.2` | Sideways push strength in blocks per tick. |
| `lift` | `0.4` | Upward push in blocks per tick. |

## Nether {#nether .pt-4 .pt-md-0}

Seaborne leading Nether makes the **Infernal Tidecaller**. [Swap lead to Nether](/adapt/mutation-abilities/nether#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#kinetics "Kinetic Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#pickaxes "Deep Tidecaller")

### Quenching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quenching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/1-quenching-trident.f7d662345168-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a trident you throw hits a target that is on fire, it puts the fire out in a burst of steam that adds damage to the hit and gives Blindness to the hostile mobs nearby. Each target can be quenched once every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Extra damage of the quenching hit at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 3, 4` | Radius in blocks the steam blinds monsters in at levels 1, 2 and 3. |
| `blindTicks` | `60` | Ticks of blindness the steam gives. |
| `perTargetMillis` | `10000` | Shortest time between two quenches of the same target, in milliseconds. |

### Lava Jet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Jet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet.320110ad2e0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Jet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-nether/2-lava-jet.97c685ad6345-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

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
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3, started by a catch; a miss starts none.

Passive: while you have Fire Resistance, cast your fishing rod into lava, wait a few seconds and reel in for a chance at Nether loot. It can be quartz, magma cream, gold nuggets, nether wart, glowstone dust, a blaze rod or a ghast tear, with experience orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseChance` | `0.5` | Chance a lava cast catches something, before the level multiplier. |
| `multiplierByLevel` | `1, 1.25, 1.5` | Times the catch chance at levels 1, 2 and 3. |
| `waitTicks` | `100` | Ticks the bobber must sit in lava before a reel can catch. |
| `vanillaXp` | `2` | Vanilla XP dropped with each lava catch. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Seaborne leading Pickaxes makes the **Deep Tidecaller**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#nether "Infernal Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#ranged "Far-Sighted Tidecaller")

### Deep Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line.6e99a1a99dba-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/1-deep-line.88f2031b2061-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you catch something with your bobber deep underground, in the deepslate layer, you may also get raw iron, copper or gold, lapis lazuli or, rarely, a diamond. With Motherlode the raw metals come up as ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusChance` | `0.5` | Chance of a bonus roll on each deep catch, as Fisher's Fantasy rolls it. |
| `oreShareByLevel` | `0.3, 0.45, 0.6` | Share of bonus rolls that come up as ore at levels 1, 2 and 3. |
| `belowY` | `0` | Height the bobber must be below for ore to bite. |

### Deep Water Core

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Water Core" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-pickaxe/2-deep-water-core.4691f75978ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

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
</div>

Third slot. Cooldown: 15 s, 10 s, 6 s at levels 1, 2 and 3.

Passive: when a trident you throw hits an ore block, the ore breaks as if mined by a fitting pickaxe from your inventory, and the drops land in your inventory a moment later. You need such a pickaxe with you, and with Motherlode raw metals come as ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnTicks` | `10` | Ticks after the hit before the drop reaches your inventory. |

## Ranged {#ranged .pt-4 .pt-md-0}

Seaborne leading Ranged makes the **Far-Sighted Tidecaller**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#pickaxes "Deep Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#rift "Rifted Tidecaller")

### Seeking Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/1-seeking-trident.76130acaf8b9-pov.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Second slot. No cooldown.

Passive: a mob or player you hook with your fishing rod gets Slowness while your line holds it, and keeps it for a few seconds after you reel in or the line breaks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `afterTicksByLevel` | `40, 60, 80` | Ticks the slow lasts after the hook lets go at levels 1, 2 and 3. |
| `amplifier` | `2` | Slowness amplifier; 0 is Slowness I. |
| `checkTicks` | `10` | Ticks between checks that the line still holds. |
| `maxHoldTicks` | `600` | Most ticks one hook keeps a mob slowed. |

### Rain Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rain Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver.9c989e7271f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rain Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-ranged/3-rain-quiver.05134374fa94-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Rift Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/1-rift-hook.d75c2ab0b23e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when you reel in a mob hooked on your fishing rod, it teleports right in front of you instead of being dragged. Mobs with too much max health are dragged as usual, and players are never teleported.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxHealthByLevel` | `20, 40, 60` | Most max health a hooked mob can have at levels 1, 2 and 3. |

### Pearl Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/2-pearl-trident.461580d50ae2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/2-pearl-trident.a992f53b9737-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Throw a trident with an ender pearl in your off hand to spend the pearl and teleport to wherever the trident lands, on a block or a target. At level 1 you must throw from water, and from level 2 it works anywhere.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dryLevel` | `2` | Level from which the throw works out of water. |

### Ender Creel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Creel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel.11c4967efd7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ender Creel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-rift/3-ender-creel.06dcff9196b9-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Ink Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud.4a5d8a518e19-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/1-ink-shroud.7fb9bdb8c13c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Passive: when you take damage in water and Ink Veil (kept at level 1) bursts its blinding ink cloud, you turn invisible for a few seconds, and every mob near you that was targeting you drops you as its target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `40, 60, 80` | Ticks you stay invisible at levels 1, 2 and 3. |
| `radius` | `6` | Radius of the cloud in which mobs lose you, in blocks. |

### Jet Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jet Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy.49bdcf00878a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Jet Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/2-jet-decoy.032b570e8855-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 25 s, 20 s, 15 s at levels 1, 2 and 3.

Sneak while swimming to use Maelstrom’s jet. A double stays behind and draws nearby mobs while you swim away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `40, 60, 80` | Ticks the decoy lasts at levels 1, 2 and 3. |
| `radius` | `12` | Radius in blocks in which the decoy pulls mobs off you. |

### Silent Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident.0362cad3dae3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-stealth/3-silent-trident.8f927e1d5e95-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Sneak, or be invisible, and throw a trident while no mob near you is targeting you: its first hit deals bonus damage, unless the target was already targeting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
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
</div>

First slot. No cooldown.

Passive: with a sword in your main hand, Maelstrom's jet (sneak while swimming) cuts the first few targets you pass close to, each for a share of your sword's damage. It also starts a bleed on them: a little damage several times a second for a moment. The jet keeps going.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your sword's hit each cut deals at levels 1, 2 and 3. |
| `mobsByLevel` | `1, 2, 3` | Most mobs one jet cuts at levels 1, 2 and 3. |
| `reach` | `2.5` | Distance in blocks at which the jet cuts a mob, Lunge Strike's reach. |
| `watchTicks` | `12` | Ticks after the jet that mobs can still be cut. |
| `bleedPerPulse` | `0.5` | Damage of each bleed pulse a cut starts; pulses land every 5 ticks. |
| `bleedMillis` | `2000` | How long the bleed lasts, in milliseconds. |

### Tidal Edge Ward

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Edge Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/2-tidal-edge-ward.d9314c3d5b6c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you are wet (in water, or with rain falling on you), each kill you make in melee with a sword refills some of Leviathan's Tidal Ward (absorption hearts that build while you are wet), even right after you took a hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardByLevel` | `2, 3, 4` | Absorption points added per kill at levels 1, 2 and 3; 2 points are a heart. |

### Bleeding Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-swords/3-bleeding-trident.cdcf555638f9-pov.webm" muted loop playsinline controls preload="none"></video>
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
</div>

First slot. No cooldown.

Right-click a dolphin with raw cod or salmon to feed it one and make it follow you for a few minutes. It attacks whatever hits you, and with Alpha it gains extra health and attack damage. You lead one dolphin at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesByLevel` | `3, 6, 10` | Minutes the dolphin stays with you at levels 1, 2 and 3. |
| `healthPerLevel` | `4` | Max health the dolphin gains per Tame Health level. |
| `damagePerLevel` | `1` | Attack damage the dolphin gains per Tame Damage level. |
| `followDistance` | `6` | Distance in blocks past which the dolphin swims back to you. |
| `followSpeed` | `1.4` | Speed the dolphin swims back at. |

### Storm Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storm Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack.b4aa688a610b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Storm Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/2-storm-pack.088e4461c020-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while rain falls where your pet is, each pet you tamed calls lightning on what it bites every few bites, dealing the damage of Maelstrom's lightning (the lightning your own hits call in water or rain).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyByLevel` | `4, 3, 2` | Bites from one bolt to the next at levels 1, 2 and 3. |
| `maxTrackedPets` | `256` | Most pets whose bites are counted at once. |

### Ship's Cat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ship's Cat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat.1c99f3ead7c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ship&#x27;s Cat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-taming/3-ships-cat.1b0a786946c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 min, 7 min, 5 min at levels 1, 2 and 3.

Passive: when you catch something with a cat you tamed near you, the cat brings you a raw cod or salmon of its own.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `600000, 420000, 300000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `8` | How near your cat must be while you fish, in blocks. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Seaborne leading TragOul makes the **Sanguine Tidecaller**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#seaborne)

[← Previous](/adapt/mutation-abilities/seaborne#taming "Wild Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#unarmed "Iron-Fisted Tidecaller")

### Leeching Trident

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leeching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident.4e53f9bdb122-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leeching Trident" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/1-leeching-trident.7ad0fb247c16-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a trident you throw damages a target while you are hurt, you heal a share of that damage, up to a cap per hit, and more while rain falls on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.1, 0.15, 0.25` | Share of a thrown hit's damage healed at levels 1, 2 and 3. |
| `rainMultiplier` | `2` | Healing multiplier while rain falls on you. |
| `maxHealPerHit` | `6` | Most health one hit can heal. |

### Cursed Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cursed Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink.7617fd731b0e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cursed Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/2-cursed-ink.1ac0031d8700-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you take damage in water and Ink Veil (kept at level 1) bursts its blinding ink cloud, the hostile mobs it blinds also get Weakness and Slowness for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `60, 80, 100` | Ticks the curse lasts at levels 1, 2 and 3. |

### Thunder Pyre

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Pyre" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-tragoul/3-thunder-pyre.c73e63fda95f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a mob dies within a moment of Maelstrom's lightning (the lightning your hits call in water or rain) striking it, its corpse explodes, damaging the mobs around it for a share of its max health. Players are never hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `3` | Blast radius before the multiplier, in blocks, as Corpse Explosion's. |
| `radiusMultiplierByLevel` | `1.25, 1.5, 2` | Times the blast radius at levels 1, 2 and 3. |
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
</div>

First slot. No cooldown.

Passive: with nothing in your main hand, Maelstrom's jet (sneak while swimming) lands a punch on the first mob or player you reach, dealing damage and knocking it back the way you are heading.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchDamage` | `4` | Damage of the punch before the jet bonus. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra punch damage at jet speed at levels 1, 2 and 3. |
| `reach` | `1.8` | Distance in blocks at which the jet reaches a creature. |
| `watchTicks` | `12` | Ticks after the jet that a creature can still be reached. |
| `knockback` | `1.2` | Knockback of the punch in blocks per tick. |

### Thunder Knuckle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Knuckle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle.2d89043cb915-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thunder Knuckle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/2-thunder-knuckle.1d0c74c4017b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: while you are wet (in water, or with rain falling on you), the last punch of a quick run of bare-handed punches calls lightning on its target for the damage of Maelstrom's lightning. This bolt comes on top of the ones Maelstrom calls itself.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `comboHits` | `4` | Punches in a row that make a full Combo Chain. |
| `comboGapMillis` | `1500` | Longest gap between two punches of one chain, in milliseconds. |

### Tide Meditation

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Meditation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation.894e76a5e920-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tide Meditation" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/seaborne-unarmed/3-tide-meditation.942b180e7a5e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: sneak and stand still with nothing in your main hand (Meditation, kept at level 1) while you are wet, in water or rain, to fill the absorption hearts of Leviathan's Tidal Ward faster and let it hold a few extra. The extra hearts drain once you dry off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `1, 2, 3` | Extra ward absorption room at levels 1, 2 and 3, in hearts doubled: 2 points are a heart. |
| `wardPerSecond` | `1` | Ward points meditation adds per second while you are wet. |
| `gainPerSecond` | `0.5` | Extra points gained per second while you meditate wet. |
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
