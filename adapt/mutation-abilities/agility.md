---
title: "Mutation Abilities - Agility"
description: "The abilities of every mutation Agility leads"
published: true
date: 2026-12-23T16:07:04.863Z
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

**Surveyor's Run**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surveyor&#x27;s Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run.dc9ca12944a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Surveyor&#x27;s Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-surveyors-run.c77c30619e22-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Crow's Nest**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crow&#x27;s Nest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest.775c87ccce34-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crow&#x27;s Nest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-crows-nest.dfe1bf727341-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Running Bridge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Bridge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge.339c1b26a38a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Bridge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/1-running-bridge.a8429c942c45-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

Passive: run off an edge, without jumping, while sprinting at the top speed of Slipstream's run (your sprint speed builds in steps up to a top speed), and tinted glass forms under each step so you keep running across the gap. Each pane breaks a few seconds later, and one bridge holds a limited number of panes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `panesByLevel` | `6, 9, 12` | Glass panes one bridge can lay at levels 1, 2 and 3. |
| `paneTicks` | `60` | Ticks each pane stays before it cracks away. |
| `maxBridgeTicks` | `100` | Ticks a bridge keeps laying glass at most. |
| `maxLeaveVelocity` | `0.05` | Most upward speed leaving the edge may have and still count, in blocks per tick. |

### Pocket Handhold

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Pocket Handhold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/2-pocket-handhold.53089b44de19-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak in the air with no wall beside you to set the first solid block from your hotbar in front of you, and Skyrunner clings to it as to a wall (release sneak to jump off). The block returns to your inventory a few seconds later. After you land, there is a wait before you can place another.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `handholdsByLevel` | `1, 2, 3` | Handholds per airtime at levels 1, 2 and 3. |
| `handholdTicks` | `100` | Ticks a handhold stays before it returns to your inventory. |
| `restTicksByLevel` | `400, 300, 200` | Ticks after landing from a climb that used handholds before new ones can be set, at levels 1, 2 and 3. |

### Scaffold Climber

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Scaffold Climber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-architect/3-scaffold-climber.5f5e08cbb3cf-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: inside scaffolding, look up to climb fast and look down to slide down, as Ladder Slide does on ladders. When you climb to the top of a column, scaffolding from your inventory is set above you so you keep climbing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `climbSpeedByLevel` | `1.5, 2, 2.5` | Scaffold climb and slide speed against vanilla climbing at levels 1, 2 and 3. |
| `blocksAddedByLevel` | `1, 2, 3` | Scaffolding set above you when you top out, at levels 1, 2 and 3. |
| `lookDegrees` | `30` | Pitch in degrees past which looking up climbs and looking down slides. |
| `topOutTicks` | `10` | Least ticks between two top-outs. |

## Axes {#axes .pt-4 .pt-md-0}

Agility leading Axes makes the **Cleaving Runner**. [Swap lead to Axes](/adapt/mutation-abilities/axes#agility)

[← Previous](/adapt/mutation-abilities/agility#architect "Stonewrought Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#blocking "Shielded Runner")

**Felling Blow**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow.ece4263e5bc3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-felling-blow.16f8d6c65e3b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Splitting Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash.199904838fc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/1-splitting-dash.6046b1366ba4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Skyrunner air dash (left-click the air while airborne, for one mid-air charge) made with an axe in your main hand cuts each mob you pass close to, up to a limit. Each one takes a share of your attack damage and loses some armor for a few seconds.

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
<video aria-label="First-person demonstration of Bark Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint.7c4740017bd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bark Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/2-bark-sprint.c96d0c8871b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when you stop sprinting with an axe in your main hand, the armor Armor-Up built (armor that builds while you sprint and drains after you stop) also gives you absorption hearts for a few seconds, more for more armor, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorPerPointByLevel` | `3, 2, 1` | Armor-Up armor that makes one absorption point at levels 1, 2 and 3. |
| `maxAbsorptionByLevel` | `4, 6, 8` | Most absorption one sprint hardens into at levels 1, 2 and 3. |
| `barkTicks` | `200` | Ticks the hide lasts. |

### Rising Hew

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Rising Hew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-axes/3-rising-hew.8726a67aa521-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Passive: make Untouchable's recovery jump (jump right after a mob or player hits you to be pushed onward) with an axe in your main hand, and your next axe hit soon after deals bonus damage. If it hits a player raising a shield, that shield is disabled for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusDamageByLevel` | `2, 3, 4` | Bonus damage of the armed hit at levels 1, 2 and 3. |
| `shieldTicksByLevel` | `60, 80, 100` | Ticks a struck shield stays down at levels 1, 2 and 3. |
| `windowTicks` | `40` | Ticks after the jump the next axe hit is armed. |

## Blocking {#blocking .pt-4 .pt-md-0}

Agility leading Blocking makes the **Shielded Runner**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#agility)

[← Previous](/adapt/mutation-abilities/agility#axes "Cleaving Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#brewing "Distilled Runner")

**Kite Shield**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kite Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield.52a284a3dbe6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kite Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-kite-shield.7401b034bc80-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Running Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard.d484b107144e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-running-guard.97791f2bbb44-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Kite Shield

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Kite Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/1-kite-shield.11e085dc5d74-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sprint with a shield in your off hand, projectiles from behind you hit the shield instead of you, without raising it. Each one costs shield durability as a block would, and some make you fire an arrow back at the shooter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcDegreesByLevel` | `90, 120, 150` | Width of the rear arc the shield covers at levels 1, 2 and 3, in degrees. |
| `reflectByLevel` | `0.2, 0.35, 0.5` | Chance a caught shot is sent back at levels 1, 2 and 3. |
| `reflectSpeed` | `1.6` | Speed of a sent back arrow, in blocks per tick. |

### Shield Roll

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Shield Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/2-shield-roll.80d76cbc238a-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Untouchable's roll (a fall up to a set height ends in a roll that cancels its damage) saves you with a shield in your off hand, you come up braced. For a few seconds you resist most knockback and projectiles deal less damage to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stanceTicksByLevel` | `40, 60, 80` | Ticks the stance holds at levels 1, 2 and 3. |
| `knockbackResistance` | `0.8` | Knockback resistance in the stance, from 0 to 1. |
| `projectileCut` | `0.4` | Share of projectile damage the stance takes off. |

### Slide Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slide Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle.2c7a82d79c1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slide Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-blocking/3-slide-tackle.d99511bdf6fe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Start Slipstream's slide (sneak while sprinting to slide low along the ground) with a shield in your off hand. The first mob you slide into takes bash damage, and it and the mobs around it are knocked back and get Slowness for a moment. Players and your pets are never hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bashDamageByLevel` | `3, 4, 5` | Bash damage at levels 1, 2 and 3. |
| `pushRadius` | `3` | Radius around the target pushed back, in blocks. |
| `pushSpeed` | `0.7` | Speed the crowd is pushed back at, in blocks per tick. |
| `slowTicks` | `40` | Ticks the pushed mobs stay slowed. |
| `sweepTicks` | `30` | Ticks of the slide that can tackle. |
| `reach` | `1.4` | How close a mob must come to be tackled, in blocks. |

## Brewing {#brewing .pt-4 .pt-md-0}

Agility leading Brewing makes the **Distilled Runner**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#agility)

[← Previous](/adapt/mutation-abilities/agility#blocking "Shielded Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#chronos "Timeless Runner")

**Carried Venom**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carried Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom.139d9ec87bbf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Carried Venom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-carried-venom.8e35560fbf76-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Apex Volley**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Apex Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley.31c14a083bbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Apex Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-apex-volley.1009c9a3a73e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Running Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose.d2033c14c510-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/1-running-dose.2944b3d2b72c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a potion while sprinting to keep sprinting once the drink ends. If Slipstream's run (your sprint speed builds in steps up to a top speed) is at top speed when you start drinking, the potion lasts longer. From level 2, a drink while you have Jump Boost gives your next jump one extra mid-air charge (shown on your HUD).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.2, 0.35, 0.5` | How much longer a potion drunk at top speed lasts at levels 1, 2 and 3, as a share. |
| `bankTicksByLevel` | `0, 600, 400` | Ticks between banked air charges at levels 1, 2 and 3; 0 turns the bank off. |

### Cloud Skimmer

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Cloud Skimmer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/2-cloud-skimmer.6c3d0c42fd75-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Use Slipstream's slide (sneak while sprinting to slide low along the ground) to pass through a lingering potion cloud you threw. The effects it gives you last a few seconds longer after you leave it, once per cloud.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keepTicksByLevel` | `120, 160, 200` | Ticks the soaked effects last past the cloud at levels 1, 2 and 3. |
| `freshTicks` | `400` | Longest an effect can be and still count as fresh from the cloud, in ticks. |

### Bottle Dodge

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Bottle Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-brewing/3-bottle-dodge.8eeba8e57c56-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sprint, a splash potion someone else throws can miss you, at a share of Untouchable's dodge chance (the chance a projectile misses you while you sprint). If you have Witch's Shelf, splash potions with harmful effects miss you more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Untouchable's dodge chance that works on potions at levels 1, 2 and 3. |
| `knownBonusByLevel` | `0.1, 0.15, 0.2` | Extra chance against harmful brews once you hold Witch's Shelf, at levels 1, 2 and 3. |
| `burstBehind` | `3` | How far behind you the dodged bottle bursts, in blocks. |

## Chronos {#chronos .pt-4 .pt-md-0}

Agility leading Chronos makes the **Timeless Runner**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#agility)

[← Previous](/adapt/mutation-abilities/agility#brewing "Distilled Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#crafting "Forged Runner")

**Time Wake**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Time Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake.c64b941325e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Time Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-time-wake.1c1e629f8b1f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Snapback**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snapback" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback.8a40bb5ccc99-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snapback" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-snapback.0f473d5def77-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Banked Stride**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride.28365df08bac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-banked-stride.674c33c55400-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Wall Stasis

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Wall Stasis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/1-wall-stasis.4518246fe22b-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 13 s, 10 s at levels 1, 2 and 3.

Passive: when you cling to a wall (sneak beside it in the air, with Skyrunner), projectiles flying near you stop and hang in the air. They fly on at their old speed when you let go of the wall or after a few seconds, whichever comes first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 13000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Radius of the stasis at levels 1, 2 and 3, in blocks. |
| `holdTicksByLevel` | `80, 120, 160` | Longest the stasis holds at levels 1, 2 and 3, in ticks. |
| `maxProjectiles` | `16` | Most projectiles one stasis holds. |

### Echo Dash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Echo Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/2-echo-dash.9ed5faf27df9-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your first Skyrunner air dash each airtime (left-click the air while airborne, for one mid-air charge) repeats itself a moment later as a weaker push toward wherever you look by then. The echo needs you to still be in the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoShareByLevel` | `0.4, 0.55, 0.7` | Echo push as a share of the dash at levels 1, 2 and 3. |
| `delayTicksByLevel` | `12, 10, 8` | Ticks between the dash and its echo at levels 1, 2 and 3. |
| `echoLift` | `0.08` | Upward push the echo adds, in blocks per tick. |

### Familiar Volley

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Familiar Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-chronos/3-familiar-volley.7232a5f9010e-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Untouchable makes a projectile miss you while you sprint, you remember its shooter for a few seconds. While you keep sprinting, that shooter's next shots get an extra chance to miss you, and every miss renews the memory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Extra miss chance against a remembered shooter at levels 1, 2 and 3. |
| `memoryTicksByLevel` | `80, 100, 120` | Ticks a shooter is remembered at levels 1, 2 and 3. |
| `maxRemembered` | `16` | Shooters remembered before old ones are forgotten. |

## Crafting {#crafting .pt-4 .pt-md-0}

Agility leading Crafting makes the **Forged Runner**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#agility)

[← Previous](/adapt/mutation-abilities/agility#chronos "Timeless Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#discovery "Wayfaring Runner")

**Forged Line**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forged Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line.70f711edb979-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Forged Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-forged-line.597db03d8897-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spare Plates**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Plates" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates.5af7d7e6de2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Plates" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-spare-plates.0ea5456706ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tailored Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tailored Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride.5a63eb146f12-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tailored Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/1-tailored-stride.029d1967722c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sprint with Armor-Up's plating on you (armor that builds while you sprint and drains after you stop), each Masterwork armor piece you wear (crafted gear that rolled a masterwork bonus) adds extra armor on top. The extra armor stays a little longer per piece once you stop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterPerPieceByLevel` | `0.15, 0.25, 0.35` | Extra plating per Masterwork piece at levels 1, 2 and 3, as a share of Armor-Up's. |
| `lingerTicksPerPieceByLevel` | `20, 30, 40` | Ticks the extra plating lingers per Masterwork piece at levels 1, 2 and 3. |
| `sampleTicks` | `10` | Ticks between checks while you sprint. |

### Runner's Ration

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Runner's Ration" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/2-runners-ration.cf79e2c6510c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you finish eating crafted food (bread, cookies, pumpkin pie, stews, beetroot soup, golden carrots or golden apples) that you started eating while sprinting, you go straight back into a sprint with a short burst of Speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedTicksByLevel` | `25, 40, 50` | Ticks of Speed after a meal on the run at levels 1, 2 and 3. |

### Shed Plating

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Shed Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-crafting/3-shed-plating.707850303b8c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Passive: Untouchable's recovery jump is a jump right after a mob or player hits you to be pushed onward. When you make it, one Masterwork armor piece you wear (crafted gear that rolled a masterwork bonus) loses some durability and you gain extra armor for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorByLevel` | `4, 6, 8` | Armor of the burst at levels 1, 2 and 3. |
| `armorTicks` | `100` | Ticks the burst lasts. |
| `durabilityCost` | `50` | Durability burned from the Masterwork piece. |

## Discovery {#discovery .pt-4 .pt-md-0}

Agility leading Discovery makes the **Wayfaring Runner**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#agility)

[← Previous](/adapt/mutation-abilities/agility#crafting "Forged Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#enchanting "Runic Runner")

**Waymark Run**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Waymark Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run.0ec508f3c2c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Waymark Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-waymark-run.34e635de07cf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Lookout Leap**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lookout Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap.9bebe8d9d35d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lookout Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-lookout-leap.04da06ed2090-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Bearing Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bearing Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/1-bearing-dash.e2a3deb5a19b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Skyrunner air dash (left-click the air while airborne, for one mid-air charge) aimed roughly at the nearest structure turns to point straight at it and carries farther. It needs Omniscience and only finds structures a few chunks away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `degreesByLevel` | `15, 20, 30` | Widest angle off the structure's bearing a dash still bends, in degrees, at levels 1, 2 and 3. |
| `extraByLevel` | `0.2, 0.35, 0.5` | Extra dash speed along the bearing at levels 1, 2 and 3, as a share. |
| `scanChunks` | `3` | Chunks around you searched for structures, in each direction. |
| `cacheTicks` | `100` | Ticks a structure search is reused while you stay in the same chunk. |

### Stone Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/2-stone-stride.507cc6003701-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sprint with Armor-Up's plating on you (armor that builds while you sprint and drains after you stop), stone and harder blocks around you add extra armor, more the more of them there are. The extra armor stays a few seconds after you stop sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxArmorByLevel` | `2, 3, 4` | Armor added when every sampled block around you is hard, at levels 1, 2 and 3. |
| `slowerDrainByLevel` | `0.2, 0.35, 0.5` | How much longer the added armor lingers after the sprint at levels 1, 2 and 3, as a share. |
| `holdTicks` | `100` | Ticks the added armor lingers after the last sample at no bonus. |
| `sampleTicks` | `10` | Ticks between ground samples while you sprint. |
| `hardness` | `1.5` | Least block hardness that counts as hard; stone is 1.5. |

### Studied Dodge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge.61a056fe1dc5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-discovery/3-studied-dodge.8be82a874adc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: look at a mob or player to study it for a while. Its projectiles can then miss you even while you walk, as often as with Untouchable's sidestep (while you sprint, a projectile can miss you), and while you sprint they miss more often than usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `memoryTicksByLevel` | `400, 600, 800` | Ticks a studied creature is remembered at levels 1, 2 and 3. |
| `chanceFactorByLevel` | `1.25, 1.5, 2` | Untouchable's dodge chance against a studied shooter while sprinting, as a multiple, at levels 1, 2 and 3. |
| `lookTicks` | `5` | Ticks between checks of what you look at. |
| `lookRange` | `24` | Farthest a creature can be and still be studied, in blocks. |
| `maxRemembered` | `32` | Studied creatures remembered before old ones are forgotten. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Agility leading Enchanting makes the **Runic Runner**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#agility)

[← Previous](/adapt/mutation-abilities/agility#discovery "Wayfaring Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#excavation "Earthen Runner")

**Rune Glide**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Glide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide.04bb2efe688c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Glide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-rune-glide.8b3fd034d735-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Gathered Runes**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gathered Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes.395127476a44-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gathered Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-gathered-runes.e75447a46357-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Roadworn Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Roadworn Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/1-roadworn-runes.f9635344d3f2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: sprinting in enchanted boots, with Slipstream active, charges them by the distance you cover. Each full charge raises their Feather Falling, Depth Strider, Soul Speed or Swift Sneak by one level, and that enchantment can go past its normal maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerLevelByLevel` | `4000, 3000, 2000` | Blocks of sprinting a full charge takes at levels 1, 2 and 3. |
| `levelsPastCapByLevel` | `1, 1, 2` | Levels a boot enchantment can rise past its cap at levels 1, 2 and 3. |
| `flushBlocks` | `32` | Blocks gathered before they are written onto the boots. |
| `maxStepBlocks` | `2` | Most blocks one move counts, so a teleport does not charge the boots. |

### Studied Roll

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Studied Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/2-studied-roll.01245b8255e1-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Untouchable's roll saves you from a long fall (a fall up to a set height ends in a roll that cancels its damage) while you wear enchanted boots, the boots regain some durability. Short falls do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mendByLevel` | `10, 20, 30` | Durability mended by one roll at levels 1, 2 and 3. |
| `longFallBlocks` | `12` | Least fall, in blocks, that mends the boots. |

### Warded Reflexes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Reflexes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes.46fdcd889ed6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warded Reflexes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-enchanting/3-warded-reflexes.dbe969c9157c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each level of Projectile Protection on your leggings and boots adds to the chance that Untouchable's sidestep (while you sprint, a projectile can miss you) makes a shot miss. Every shot you sidestep in that gear drops a few experience orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerLevelByLevel` | `0.03, 0.05, 0.07` | Extra sidestep chance per Projectile Protection level at levels 1, 2 and 3. |
| `xpByLevel` | `1, 2, 3` | Experience dropped per sidestep at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Agility leading Excavation makes the **Earthen Runner**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#agility)

[← Previous](/adapt/mutation-abilities/agility#enchanting "Runic Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#golemancy "Clockwork Runner")

**Earthswim**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthswim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim.fa0afed5aba7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthswim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-earthswim.964030246a72-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rolling Loam**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rolling Loam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam.8fc03be60b1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rolling Loam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-rolling-loam.3e7a91cb0a6d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Sand Swimmer

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Sand Swimmer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/1-sand-swimmer.2be1c9cc142f-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Start Slipstream's slide (sneak while sprinting to slide low along the ground) with a shovel anywhere in your hotbar to dig through soft ground such as dirt, sand, gravel, clay or snow. You clear a gap two blocks high as you slide, the drops go to your inventory, and each block costs the shovel one durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 5, 6` | Blocks one slide digs at levels 1, 2 and 3. |
| `aheadBlocks` | `0.8` | How far ahead of your feet the dig reaches, in blocks. |

### Dune Runner

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Dune Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/2-dune-runner.1a589701abe2-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sprint on soft ground such as sand, gravel, dirt, grass or mud, Slipstream's run (your sprint speed builds in steps up to a top speed) gets an extra boost, never past its top speed. Landing on soft ground while you sprint takes part of the fall damage off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.2, 0.35, 0.5` | How much faster the run builds on soft ground at levels 1, 2 and 3, as a share. |
| `cushion` | `0.5` | Share of fall damage taken off a sprinting landing on soft ground. |
| `sampleTicks` | `5` | Ticks between ground checks while you sprint. |

### Kicked Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kicked Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt.be0e842c1c33-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kicked Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-excavation/3-kicked-dirt.b5fd4c76090b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Jump right after a mob or player hits you in melee, standing on soft ground such as dirt, sand or gravel, and Untouchable's recovery jump (the push onward a jump after a hit gives) kicks a clod at the attacker. The clod deals a little damage and blinds it for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 30, 40` | Ticks the attacker stays blind at levels 1, 2 and 3. |
| `clodDamage` | `1` | Damage the clod deals. |
| `range` | `10` | Farthest the attacker can be for the clod to reach, in blocks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Agility leading Golemancy makes the **Clockwork Runner**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#agility)

[← Previous](/adapt/mutation-abilities/agility#excavation "Earthen Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#herbalism "Verdant Runner")

**Iron Exchange**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Exchange" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange.d43479220487-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Exchange" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-iron-exchange.d8b0f62bf939-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rally Charge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rally Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge.c59e3c711cde-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rally Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-rally-charge.b92c32500c0f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Iron Stampede**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Stampede" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede.5c75828a1800-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Stampede" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-iron-stampede.a8e4d97f43a4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Iron Springboard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Springboard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/1-iron-springboard.5f110dfb12b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Sprint into one of your golems to vault off it, up and forward the way you look. A Skyrunner wall jump (release sneak while clinging to a wall in the air) made within a few blocks of one of your golems also launches you higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `upBlocksByLevel` | `2, 3, 3` | Height of the vault at levels 1, 2 and 3, in blocks. |
| `forwardBlocksByLevel` | `4, 5, 6` | Reach of the vault at levels 1, 2 and 3, in blocks. |
| `releaseByLevel` | `1.3, 1.6, 2` | Wall jump launch beside a golem against a plain one at levels 1, 2 and 3. |
| `forwardSpeedPerBlock` | `0.1` | Forward speed per block of reach, in blocks per tick. |
| `touchBlocks` | `1.6` | How close the golem must be to vault off, in blocks. |
| `braceBlocks` | `2.5` | How close a golem must be to brace a wall jump, in blocks. |

### Fall Back

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Fall Back" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/2-fall-back.06b4d666f4d3-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Jump right after a mob or player hits you, and Untouchable's recovery jump (the push onward that jump gives) carries you toward your nearest golem with the Guardian role core instead. That golem then attacks whoever last hit you in melee.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemBlocksByLevel` | `12, 16, 20` | Farthest a Guardian golem can be at levels 1, 2 and 3, in blocks. |
| `minSpeed` | `0.6` | Least speed of the jump toward the golem, in blocks per tick. |

### Golem Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-golemancy/3-golem-catch.666b17b53855-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: land on top of one of your golems, or right where it stands, and you take no fall damage. The golem takes a small share of that damage instead, and falls from higher than a set height are not caught.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxFallByLevel` | `10, 20, 30` | Longest fall a golem catches at levels 1, 2 and 3, in blocks. |
| `golemShareByLevel` | `0.3, 0.2, 0.1` | Share of the fall damage the golem takes at levels 1, 2 and 3. |
| `catchBlocks` | `3` | How far above the golem's head you can be and still be caught, in blocks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Agility leading Herbalism makes the **Verdant Runner**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#agility)

[← Previous](/adapt/mutation-abilities/agility#golemancy "Clockwork Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#hunter "Feral Runner")

**Swarm Wake**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake.e74675d4f381-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swarm Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-swarm-wake.0c6c5f56ae42-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bramble Dash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash.84bd846b2e8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-bramble-dash.63f6aeed28ca-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Grazing Stride**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grazing Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride.2e03489c011f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grazing Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-grazing-stride.d312d558d932-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Running Harvest

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Running Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/1-running-harvest.668653720702-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sprint through ripe crops with a hoe in either hand. Running Harvest sets aside one seed or piece of produce from each plant to replant it if possible. You keep the rest. If a plant drops four carrots, one goes back into the ground and three go into your inventory. Stop sprinting to reset the harvest limit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 1, 3` | Width of the harvested path at levels 1, 2 and 3, in blocks. |
| `cropsByLevel` | `8, 16, 24` | Crops one sprint reaps at levels 1, 2 and 3. |

### Haystack Roll

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Haystack Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/2-haystack-roll.31e049589eee-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you land on grass, farmland, hay bales, moss or crops, Untouchable's roll (a fall up to a set height ends in a roll that cancels its damage) also covers falls from higher up. Farmland you land on from a fall is not trampled.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.25, 0.4, 0.6` | How much longer a fall Untouchable rolls on soft plant ground at levels 1, 2 and 3, as a share. |
| `trampleGuardTicks` | `10` | Ticks after a landing that farmland is kept from trampling. |

### Well Fed Stride

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Well Fed Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-herbalism/3-well-fed-stride.3773a493173e-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while your food bar is full and you sprint, each step of Slipstream's run (your sprint speed builds in steps up to a top speed) gives you extra speed on top. It never takes you past top speed, so it helps most early in a run.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.2, 0.3, 0.4` | How much faster the run builds while fed at levels 1, 2 and 3, as a share. |
| `fullFood` | `20` | Food level that counts as full. |
| `sampleTicks` | `5` | Ticks between checks while you sprint. |

## Hunter {#hunter .pt-4 .pt-md-0}

Agility leading Hunter makes the **Feral Runner**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#agility)

[← Previous](/adapt/mutation-abilities/agility#herbalism "Verdant Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#kinetics "Kinetic Runner")

**Next Quarry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Next Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry.7cdb8cbff578-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Next Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-next-quarry.aec19c755a2a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Run It Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run It Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down.92289bd4d6c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run It Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/1-run-it-down.6ab9d8c4ffe6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: after you hit a mob in melee, sprint toward it while it is still hurt and Slipstream's run (your sprint speed builds in steps up to a top speed) jumps to top speed for a while. Air dashes aimed at that mob (left-click the air while airborne) give their mid-air charge back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `60, 100, 160` | Ticks top speed is held on a trail at levels 1, 2 and 3. |
| `rearmsByLevel` | `1, 1, 2` | Dashes at the quarry given back per trail at levels 1, 2 and 3. |
| `trailTicks` | `200` | Ticks after your hit a trail stays fresh. |
| `trailBlocks` | `24` | Farthest the quarry can be, in blocks. |
| `aimCos` | `0.7` | Cosine of the widest angle between your look and the quarry. |

### Sliding Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sliding Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle.3beb20988921-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sliding Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/2-sliding-tackle.8149f3c64583-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

Passive: the first mob you slide into during Slipstream's slide (sneak while sprinting to slide low along the ground) is rooted (stopped in place) for a moment. Your next melee hit on that mob deals bonus damage. Players and your pets are never swept.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the mob is held at levels 1, 2 and 3. |
| `holdAmplifier` | `6` | Slowness amplifier that holds the mob. |
| `focusStacks` | `2` | Predator Focus stacks the first hit starts with. |
| `damagePerStack` | `1` | Bonus damage per stack on that hit. |
| `sweepTicks` | `30` | Ticks of the slide that can sweep. |
| `reach` | `1.4` | How close a mob must come to be swept, in blocks. |

### Quarry Pounce

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-hunter/3-quarry-pounce.15597db4c549-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s.

Passive: after you hit a mob in melee, land a sprint jump right beside it within a few seconds to pounce. Your next melee hit on that mob deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Predator Focus stacks the pounce gives at levels 1, 2 and 3. |
| `damagePerStack` | `1` | Bonus damage per stack. |
| `memoryTicks` | `100` | Ticks a hit mob stays your quarry. |
| `landingBlocks` | `2` | Farthest from the quarry you can land, in blocks. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Agility leading Kinetics makes the **Kinetic Runner**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#agility)

[← Previous](/adapt/mutation-abilities/agility#hunter "Feral Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#nether "Infernal Runner")

**Hopscotch**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hopscotch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch.3c7d42be4e96-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hopscotch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-hopscotch.d420da656f2d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Homing Comet**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homing Comet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet.d32f9b31bc5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Homing Comet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-homing-comet.bfcb323006c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Sideways Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sideways Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash.98d63d66e95a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sideways Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/1-sideways-smash.7491ff92403e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Hold a mace and left-click the air while airborne to make a Skyrunner air dash (one mid-air charge): the first mob you dash into takes a mace smash as if you had fallen a set height. Its armor drops for a few seconds, and the mobs around it are thrown back. Players are never hit.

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

### Slick Slide

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Slick Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/2-slick-slide.b873810d2881-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Slipstream's slide (sneak while sprinting to slide low along the ground) keeps most of its starting speed the whole way instead of slowing down, and it carries on past its normal end.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `1.5, 2, 2.5` | Slide length against a plain slide at levels 1, 2 and 3. |
| `keepPerTick` | `0.8` | Share of the slide's starting speed kept under you while it runs. |
| `maxTicks` | `120` | Ticks a slide is followed at most. |

### Dive Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dive Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-kinetics/3-dive-roll.0f5fde560244-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when Untouchable's roll saves you from a fall (a fall up to a set height ends in a roll that cancels its damage) while you hold a mace, you get Resistance and resist knockback for a few seconds. Short falls of a few blocks do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceTicksByLevel` | `40, 60, 80` | Ticks the brace lasts at levels 1, 2 and 3. |
| `diveBlocks` | `4` | Least fall, in blocks, that counts as a dive. |
| `knockbackResistance` | `0.6` | Knockback resistance while braced, from 0 to 1. |

## Nether {#nether .pt-4 .pt-md-0}

Agility leading Nether makes the **Infernal Runner**. [Swap lead to Nether](/adapt/mutation-abilities/nether#agility)

[← Previous](/adapt/mutation-abilities/agility#kinetics "Kinetic Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#pickaxes "Deep Runner")

**Blast Off**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Off" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off.16e39db85b4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Off" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-off.69738fec03b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hellbounce**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellbounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce.d559d4f29ba4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellbounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-hellbounce.530cb097ba32-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Ember Wake**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake.5c7c73b28f50-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-ember-wake.1ad8ab6ab44c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Ember Skim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Skim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/1-ember-skim.71fc3ddd7223-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: Slipstream's slide (sneak while sprinting to slide low along the ground) skims across lava for a short stretch without burning you. If you fall toward lava soon after a Skyrunner air dash (left-click the air while airborne), you are thrown to the nearest solid edge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skimBlocksByLevel` | `4, 6, 8` | Blocks of lava one slide can skim at levels 1, 2 and 3. |
| `edgeBlocksByLevel` | `3, 4, 5` | Farthest edge a dash looks for at levels 1, 2 and 3, in blocks. |
| `skimLift` | `0.06` | Upward push each tick while skimming, in blocks per tick. |
| `maxSkimTicks` | `60` | Ticks a skim lasts at most. |
| `dashWatchTicks` | `30` | Ticks after a dash a fall into lava is watched for. |
| `lavaDepth` | `3` | Blocks below you checked for lava. |
| `maxCarrySpeed` | `0.9` | Fastest carry toward the edge, in blocks per tick. |
| `carryLift` | `0.35` | Upward push of the carry, in blocks per tick. |

### Gap Vault

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gap Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/2-gap-vault.1a983360f72c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: sprint straight at a strip of lava or fire with solid ground just past it, and you leap over it on your own, the way Vault carries you over fences. Strips wider than the limit are not jumped.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gapBlocksByLevel` | `2, 3, 4` | Widest gap of lava or fire cleared at levels 1, 2 and 3, in blocks. |
| `forwardBase` | `0.35` | Forward speed of the vault before the gap is added, in blocks per tick. |
| `forwardPerBlock` | `0.12` | Forward speed added per block of gap, in blocks per tick. |
| `liftBase` | `0.42` | Upward speed of the vault before the gap is added, in blocks per tick. |
| `liftPerBlock` | `0.04` | Upward speed added per block of gap, in blocks per tick. |
| `debounceTicks` | `10` | Least ticks between two vaults. |

### Blast Rider

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Blast Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-nether/3-blast-rider.b2319d60b430-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when an explosion hurts you, leaving the ground right after, by jumping or by being thrown, speeds you up so you ride the blast farther. You take no fall damage from that landing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwByLevel` | `1.4, 1.7, 2` | How much the jump multiplies the throw at levels 1, 2 and 3. |
| `windowTicks` | `15` | Ticks after the blast a jump still rides it. |
| `jumpVelocity` | `0.2` | Least upward speed leaving the ground that counts as a jump, in blocks per tick. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Agility leading Pickaxes makes the **Deep Runner**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#agility)

[← Previous](/adapt/mutation-abilities/agility#nether "Infernal Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#ranged "Far-Sighted Runner")

**Tunnel Runner**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunnel Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner.d65f8302c1cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tunnel Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-tunnel-runner.e344408a2ee9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bore Dash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bore Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/1-bore-dash.2618d1454ae8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Ice Axe**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ice Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe.9bf3e8c33f78-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ice Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-ice-axe.23b29ca23a66-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Breaching Dash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Breaching Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/1-breaching-dash.614fae30c6be-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Air dash (left-click the air while airborne, for one mid-air charge) with a pickaxe in your main hand to smash through the rock in your path without losing speed. Each block drops as if mined with that pickaxe and costs it one durability, and the hardest blocks, such as obsidian, stop the dash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `1, 2, 3` | Blocks one dash breaks at levels 1, 2 and 3. |
| `maxHardness` | `3` | Hardest block a dash breaks; stone is 1.5, obsidian 50. |
| `aheadBlocks` | `0.9` | How far ahead of you the dash breaks, in blocks. |
| `sweepTicks` | `10` | Ticks after the dash it still breaks blocks. |

### Pick Brake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pick Brake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/2-pick-brake.413384724669-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak while falling next to stone or other rock a pickaxe can mine, with a pickaxe in your main hand, to drag it down the wall. Your fall slows to a slide and its fall damage shrinks, and each block you scrape down costs the pickaxe one durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallShareByLevel` | `0.6, 0.5, 0.4` | Share of the fall speed kept while braking at levels 1, 2 and 3. |
| `minFallSpeed` | `0.2` | Least downward speed that starts the brake, in blocks per tick. |

### Quarry Legs

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Quarry Legs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-pickaxe/3-quarry-legs.d40026ec7cdc-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Start sprinting within a few seconds of breaking stone or a harder block with a pickaxe to gain Resistance for a while. Each mined block sets up one sprint, so mine again before your next getaway.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `80, 120, 160` | Ticks of Resistance the sprint keeps at levels 1, 2 and 3. |
| `graceTicks` | `60` | Ticks after the last break a sprint still counts. |
| `stoneHardness` | `1.5` | Least block hardness that counts as stone. |

## Ranged {#ranged .pt-4 .pt-md-0}

Agility leading Ranged makes the **Far-Sighted Runner**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#agility)

[← Previous](/adapt/mutation-abilities/agility#pickaxes "Deep Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#rift "Rifted Runner")

**Hang Shot**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hang Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot.8a1c713114be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hang Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-hang-shot.c19129ab1664-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Run and Gun**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run and Gun" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun.ab5c0651eb41-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run and Gun" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-run-and-gun.52db131b5b76-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Arrow Pitons

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Arrow Pitons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/1-arrow-pitons.50602de6b2eb-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold sneak in midair near one of your arrows stuck in a block to hang from it. Release sneak to jump. Each hold lasts a few seconds, and you can only grab so many pitons before you land. From level 2 you recover the arrow if you could pick it up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pitonsByLevel` | `1, 2, 3` | Piton latches per airtime at levels 1, 2 and 3. |
| `returnFromLevel` | `2` | Level from which a latch pulls the arrow back to you. |
| `reach` | `2` | How close a stuck arrow must be to latch, in blocks. |
| `holdTicks` | `40` | Ticks you can hang from one piton. |
| `jumpVelocity` | `0.75` | Upward speed of the jump off a piton, in blocks per tick. |

### Sliding Draw

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Sliding Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/2-sliding-draw.9736409115fc-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Draw a bow during Slipstream's slide (sneak while sprinting to slide low along the ground) and the slide keeps most of its starting speed while you hold the draw, carrying on a moment past its normal end. Shooting the arrow ends it, and crossbows do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `10, 15, 20` | Ticks the slide carries on past its end while drawing, at levels 1, 2 and 3. |
| `keepShare` | `0.8` | Share of the slide's starting speed kept while drawing. |
| `maxTicks` | `120` | Ticks a slide is followed at most. |

### Return Fire

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire.d398cde5fd14-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Return Fire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-ranged/3-return-fire.82e18427bd46-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Untouchable makes a projectile miss you while you sprint, its shooter is marked for a few seconds. The next arrow you fire from a bow or crossbow in that time curves after the marked shooter on its own, wherever you aim.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markTicksByLevel` | `80, 120, 160` | Ticks the mark lasts at levels 1, 2 and 3. |
| `seekTicks` | `60` | Ticks a seeking arrow steers. |
| `turnPerTick` | `0.35` | How much of the turn toward the target an arrow makes each tick, from 0 to 1. |
| `minSpeed` | `1.5` | Least speed a seeking arrow keeps, in blocks per tick. |

## Rift {#rift .pt-4 .pt-md-0}

Agility leading Rift makes the **Rifted Runner**. [Swap lead to Rift](/adapt/mutation-abilities/rift#agility)

[← Previous](/adapt/mutation-abilities/agility#ranged "Far-Sighted Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#seaborne "Tidal Runner")

**Return Rift**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Return Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift.9665c386d0d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Return Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-return-rift.4e126f9515ae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rift Line**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line.33d8c98c205d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-rift-line.e946a26e8f35-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Phase Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash.4139bb3f3ce5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phase Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/1-phase-dash.354a4489e985-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when you air dash (left-click the air while airborne, for one Skyrunner mid-air charge) at a thin wall just ahead of you, you pass through it and come out on the far side, still moving at dash speed. It needs room to stand on the far side and works once per airtime.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thicknessByLevel` | `1, 2, 3` | Thickest wall a dash passes at levels 1, 2 and 3, in blocks. |
| `searchAhead` | `2` | How far ahead a wall may start and still be phased, in blocks. |

### Slipstream Pocket

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Slipstream Pocket" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/2-slipstream-pocket.85b8b89f2046-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: during Slipstream's slide (sneak while sprinting to slide low along the ground), item drops near you go straight into your ender chest. Anything that does not fit in the ender chest stays on the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Pickup radius during a slide at levels 1, 2 and 3, in blocks. |
| `pulseTicks` | `2` | Ticks between pickup sweeps during a slide. |
| `maxTicks` | `60` | Ticks of a slide that are swept at most. |

### Blink Reflex

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Blink Reflex" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-rift/3-blink-reflex.dc563eefc274-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when Untouchable makes a projectile miss you (it can while you sprint), you also blink a few blocks to your left or right, onto a safe spot. It uses no ender pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `2, 3, 4` | Farthest blink to the side at levels 1, 2 and 3, in blocks. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Agility leading Seaborne makes the **Tidal Runner**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#agility)

[← Previous](/adapt/mutation-abilities/agility#rift "Rifted Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#stealth "Silent Runner")

**Harpoon Leap**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harpoon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap.52837a36dd91-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Harpoon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-harpoon-leap.073a6ada726a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Water Runner**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Water Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner.0c176d43bad7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Water Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-water-runner.f1f0fe4c1633-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Skipping Stone

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Skipping Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/1-skipping-stone.3b3810fe4336-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Start Slipstream's slide (sneak while sprinting to slide low along the ground) and slide off land onto water to skim across the surface for a few blocks. When the skim runs out you drop in with Dolphin's Grace for a few seconds, so your speed carries into the swim.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skipBlocksByLevel` | `4, 6, 8` | Blocks of water one slide skips at levels 1, 2 and 3. |
| `graceTicksByLevel` | `40, 60, 80` | Ticks of Dolphin's Grace when you sink at levels 1, 2 and 3. |
| `skipLift` | `0.06` | Upward push each tick while skipping, in blocks per tick. |
| `maxTicks` | `60` | Ticks a skip lasts at most. |

### Waterfall Latch

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Waterfall Latch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/2-waterfall-latch.1113e70ccfe7-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak in the air beside water or a bubble column, with no solid wall in reach, to hang there while you hold sneak, for a few seconds at most. Let go of sneak to jump up. It costs none of Skyrunner's mid-air charges (shown on your HUD), and each airtime allows a set number of water holds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `latchesByLevel` | `1, 2, 3` | Water latches per airtime at levels 1, 2 and 3. |
| `holdTicks` | `40` | Ticks you can hang on one water latch. |
| `jumpVelocity` | `0.75` | Upward speed of the jump off the water, in blocks per tick. |

### Ink Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick.f16598e6ed16-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-seaborne/3-ink-kick.68c1cd28f4a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Jump right after a mob or player hits you while you stand in water, and Untouchable's recovery jump (the push onward that jump gives) launches you harder. An ink cloud bursts around you and gives every mob nearby, your pets too, Blindness for a moment. Players are not blinded.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchByLevel` | `0.25, 0.5, 0.75` | Extra launch of the kick at levels 1, 2 and 3, as a share. |
| `inkRadius` | `4` | Radius of the ink cloud, in blocks. |
| `blindTicks` | `40` | Ticks the ink blinds. |

## Stealth {#stealth .pt-4 .pt-md-0}

Agility leading Stealth makes the **Silent Runner**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#agility)

[← Previous](/adapt/mutation-abilities/agility#seaborne "Tidal Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#swords "Bladed Runner")

### Blur Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blur Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint.f723d07c8359-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blur Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/1-blur-sprint.d22fb0c5d3dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: while you sprint at the top speed of Slipstream's run (your sprint speed builds in steps up to a top speed), mobs farther away than a set distance cannot start targeting you. When Untouchable makes a mob's projectile miss you, that mob also loses track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blurBlocksByLevel` | `20, 16, 12` | Distance past which mobs cannot start targeting you at top speed, at levels 1, 2 and 3, in blocks. |

### Shadow Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash.41abe96c8aa8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/2-shadow-dash.1610debdaaba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While invisible, left-click in midair to use Skyrunner’s air dash. If nearby mobs are hunting you, they lose your trail and a brief double appears where you dashed. Each stretch of invisibility gives you a limited number of escapes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dashesByLevel` | `1, 2, 3` | Hidden dashes per stretch of invisibility at levels 1, 2 and 3. |
| `radiusByLevel` | `6, 8, 10` | Radius in which hunters lose you at levels 1, 2 and 3, in blocks. |

### Tuck and Vanish

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tuck and Vanish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish.92d5a1e1372e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tuck and Vanish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-stealth/3-tuck-and-vanish.cbf45991eaa9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

When Untouchable saves you from a fall, a moving double takes your place at the end of the roll. It draws nearby mobs that were chasing you. You and your gear vanish briefly, giving you time to get away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `unseenTicksByLevel` | `20, 30, 40` | Ticks you stay unseen and the decoy stands, at levels 1, 2 and 3. |
| `hunterRadius` | `16` | Radius in which hunters are drawn to the decoy, in blocks. |

## Swords {#swords .pt-4 .pt-md-0}

Agility leading Swords makes the **Bladed Runner**. [Swap lead to Swords](/adapt/mutation-abilities/swords#agility)

[← Previous](/adapt/mutation-abilities/agility#stealth "Silent Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#taming "Wild Runner")

### Wall Spring Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Spring Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut.bc5611f535d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Spring Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/1-wall-spring-cut.61bb5fb973fd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Wall jump toward a mob (release sneak while clinging to a wall in the air) with a sword in your main hand to gain extra reach for a second. Your next sword hit in that second also cuts the mobs around the target for a share of its damage, and from level 2 it gives back a mid-air charge if you are still airborne.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `0.5, 1, 1.5` | Extra reach of the armed swing at levels 1, 2 and 3, in blocks. |
| `refillsByLevel` | `0, 1, 1` | Mid-air charges a cut gives back at levels 1, 2 and 3. |
| `windowTicks` | `20` | Ticks after the launch the swing stays armed. |
| `cycloneShare` | `0.5` | Share of the hit the cyclone deals to each creature around the target. |
| `cycloneRadius` | `2.5` | Radius of the cyclone around the target, in blocks. |
| `aimRange` | `8` | Farthest a creature can be for the launch to count as toward it, in blocks. |
| `aimCos` | `0.7` | Cosine of the widest angle between your look and the creature. |

### Low Slash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Low Slash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash.c6a7070aa24c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Low Slash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/2-low-slash.ead3ddf38a0c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Start Slipstream's slide (sneak while sprinting to slide low along the ground) with a sword in your main hand. Each mob you slide past gets Slowness for a few seconds, up to a set number per slide. The slide deals no damage and never slows players or your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `creaturesByLevel` | `1, 2, 3` | Creatures one slide cuts at levels 1, 2 and 3. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks a cut creature stays slowed at levels 1, 2 and 3. |
| `slowAmplifier` | `1` | Slowness amplifier of the cut, 0 for Slowness I. |
| `sweepTicks` | `30` | Ticks of the slide that cut. |
| `reach` | `1.5` | How close a creature must come to be cut, in blocks. |

### Springback Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Springback Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte.4250585b6c4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Springback Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-swords/3-springback-riposte.baf0360ef5b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

After a mob hits you in melee, jump toward it at once for Untouchable's recovery jump (a jump right after a hit that pushes you onward). Your first sword hit on that mob before you land deals bonus damage. Hits from players do not set it up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of the riposte bonus dealt at levels 1, 2 and 3. |
| `riposteDamage` | `6` | Full riposte bonus damage. |
| `maxRange` | `8` | Farthest the attacker can be for the jump to count as toward it, in blocks. |
| `aimCos` | `0.5` | Cosine of the widest angle between the jump and the attacker. |

## Taming {#taming .pt-4 .pt-md-0}

Agility leading Taming makes the **Wild Runner**. [Swap lead to Taming](/adapt/mutation-abilities/taming#agility)

[← Previous](/adapt/mutation-abilities/agility#swords "Bladed Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#tragoul "Sanguine Runner")

### Saddle Drop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Saddle Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop.6ac5e4de5c24-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Saddle Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/1-saddle-drop.faeabf211a1a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Drop from a few blocks up onto a horse, donkey, mule or llama you tamed, or onto any pig or strider, and you land straight in its seat with no fall damage. The mount gets a short burst of Speed, and it must have no rider already.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 1, 1` | Speed amplifier given to the mount at levels 1, 2 and 3, 0 for Speed I. |
| `speedTicksByLevel` | `60, 80, 100` | Ticks of Speed given to the mount at levels 1, 2 and 3. |
| `minFallBlocks` | `2` | Least fall, in blocks, that drops you into the saddle. |
| `catchBlocks` | `1.5` | Highest above the mount's back you can be and still be caught, in blocks. |

### Running Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack.c4b8f66fde52-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/2-running-pack.f77b256ae3cc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: once Slipstream's run (your sprint speed builds in steps up to a top speed) passes a set share of its top speed, your pets nearby get Speed for as long as you keep sprinting. Wolves, cats and other pets keep up through a long run instead of falling behind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifierByLevel` | `0, 0, 1` | Speed amplifier given to pets at levels 1, 2 and 3, 0 for Speed I. |
| `startShareByLevel` | `0.7, 0.5, 0.3` | Share of Slipstream's top run speed reached before pets keep pace, at levels 1, 2 and 3. |
| `radius` | `16` | Radius in which pets keep pace, in blocks. |
| `paceTicks` | `20` | Ticks between pace refreshes. |

### Leap Frog

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leap Frog" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog.f7f653cf2472-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leap Frog" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-taming/3-leap-frog.2a7c1bcb8285-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Press jump while riding a mount that stands on the ground, such as a horse, llama or pig, to make it leap far higher than it can jump on its own. It works on any mount you ride, not only ones you tamed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `1, 2, 3` | Blocks added to the mount's leap at levels 1, 2 and 3. |
| `baseBlocks` | `1.5` | Height of the leap before the level's extra blocks, in blocks. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Agility leading TragOul makes the **Sanguine Runner**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#agility)

[← Previous](/adapt/mutation-abilities/agility#taming "Wild Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/agility#unarmed "Iron-Fisted Runner")

### Bloodline Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bloodline Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash.be28c88f3a05-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bloodline Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/1-bloodline-dash.189f371a4bba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you air dash (left-click the air while airborne, for one Skyrunner mid-air charge), each mob your path crosses loses some health and you heal by as much. Draining enough mobs in one dash gives the charge back, once every few seconds. Players and your pets are never drained.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1, 1.5, 2` | Health drained from each creature at levels 1, 2 and 3. |
| `creaturesByLevel` | `3, 4, 5` | Creatures one dash drains at levels 1, 2 and 3. |
| `refillAfterByLevel` | `4, 3, 3` | Creatures drained in one dash that give the charge back at levels 1, 2 and 3. |
| `refillTicksByLevel` | `200, 160, 120` | Least ticks between two refills at levels 1, 2 and 3. |
| `sweepTicks` | `10` | Ticks after the dash it still drains creatures. |
| `reach` | `1.4` | How close a creature must come to be drained, in blocks. |

### Hamstring Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hamstring Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide.baa4c22ed8d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hamstring Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/2-hamstring-slide.a16860775f46-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each mob you pass through during Slipstream's slide (sneak while sprinting to slide low along the ground) gets Weakness and Slowness for a few seconds. A slide affects only a few mobs, and players and your pets are never affected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `curseTicksByLevel` | `40, 60, 80` | Ticks the curse lasts at levels 1, 2 and 3. |
| `mobsByLevel` | `2, 3, 4` | Mobs one slide curses at levels 1, 2 and 3. |
| `sweepTicks` | `30` | Ticks of the slide that curse. |
| `reach` | `1.5` | How close a mob must come to be cursed, in blocks. |

### Bone Roll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll.c597e469cb01-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Roll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-tragoul/3-bone-roll.52ad0f745df0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: if you are sneaking when you land from a fall too high for Untouchable's roll (a fall up to a set height ends in a roll that cancels its damage), one bone from your inventory is used up to take a share of the fall damage off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorbedByLevel` | `0.1, 0.2, 0.3` | Share of the fall a bone takes off at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Agility leading Unarmed makes the **Iron-Fisted Runner**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#agility)

[← Previous](/adapt/mutation-abilities/agility#tragoul "Sanguine Runner") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/architect#agility "Fleet Mason")

### Flying Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flying Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick.81b17b8b41d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flying Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/1-flying-kick.1b06d79228fd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: punch a mob or player with an empty main hand right after a wall jump or air dash (Skyrunner moves that cost a mid-air charge), and the punch deals bonus damage and knocks the target back the way you are moving. The faster you move, the farther it flies, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `12, 16, 20` | Ticks after the launch a punch still counts at levels 1, 2 and 3. |
| `knockbackCapByLevel` | `1.5, 2, 2.5` | Most the knockback grows with speed at levels 1, 2 and 3, as a multiple. |
| `punchDamage` | `2` | Bonus damage of the flying punch. |
| `knockback` | `0.6` | Knockback before speed scales it, in blocks per tick. |
| `knockLift` | `0.35` | Upward knockback, in blocks per tick. |

### Wall Kick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick.185c1ef92ba5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Kick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/2-wall-kick.981958644b6c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

While you cling to a wall (sneak beside it in the air, with Skyrunner), punch a mob or player with an empty main hand to kick off. You launch up and away from the target without spending a mid-air charge, and the target gets Slowness for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchShareByLevel` | `0.6, 0.8, 1` | Launch as a share of a wall jump at levels 1, 2 and 3. |
| `launchVelocity` | `0.9` | Upward speed of a full launch, in blocks per tick. |
| `awaySpeed` | `0.6` | Speed away from the mob of a full launch, in blocks per tick. |
| `slowTicks` | `40` | Ticks the kicked mob stays slowed. |
| `slowAmplifier` | `1` | Slowness amplifier on the kicked mob, 0 for Slowness I. |

### Light Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Light Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/agility-unarmed/3-light-plating.8b2ad279fb2c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Armor-Up's plating is on you (armor that builds while you sprint and drains after you stop), Titan Fists treats part of your worn armor as missing. Your punches with no tool in either hand then hit closer to how they hit with no armor on.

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
