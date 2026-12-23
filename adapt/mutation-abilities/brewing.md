---
title: "Mutation Abilities - Brewing"
description: "The abilities of every mutation Brewing leads"
published: true
date: 2026-12-23T15:37:27.255Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Blocking](/adapt/mutation-abilities/blocking) · [All mutations](/adapt/mutation-abilities) · [Chronos →](/adapt/mutation-abilities/chronos)

Choose a partner below to see the three abilities you get when **Brewing** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/brewing/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/brewing/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Brewing leading Agility makes the **Fleet Alchemist**. [Swap lead to Agility](/adapt/mutation-abilities/agility#brewing)

[← Previous](/adapt/mutation-abilities/blocking#unarmed "Iron-Fisted Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#architect "Stonewrought Alchemist")

**Quicksilver**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quicksilver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver.25656f524b63-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quicksilver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver.ac6cd2da1873-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hit and Run**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hit and Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run.67a40061a24f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hit and Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run.04054734a5f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Blast Vault**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault.db0a2bc4b9c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault.af06771cbbc4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Fleetfoot Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fleetfoot Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-fleetfoot-draught.f23cca6b16ac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Swiftness and Leaping potions brewed in a stand you placed help whoever drinks one. While the potion lasts, sprinting costs them less hunger and tramples no farmland. From level 2, a Leaping potion also cuts fall damage on landings made while sneaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hungerSavedByLevel` | `0.2, 0.35, 0.5` | Share of sprint hunger saved at levels 1, 2 and 3. |
| `rollLandingLevel` | `2` | Level from which a Leaping brew also gives Roll Landing. |
| `rollLandingShare` | `0.5` | Share of fall damage a crouched landing takes off. |

### Updraft Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Updraft Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-updraft-cloud.69802ea41f22-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a lingering Leaping potion you brewed to turn its cloud into a launch pad for a while. Any player who jumps inside it is launched high, no sneak needed, and nothing takes fall damage landing in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftShareByLevel` | `0.5, 0.75, 1` | Share of your Super Jump lift a jump in the pad gets, at levels 1, 2 and 3. |
| `padMillisByLevel` | `10000, 15000, 20000` | How long the pad works at levels 1, 2 and 3, in milliseconds. |
| `fallbackApex` | `1.5` | Super Jump apex used when Super Jump is disabled, in blocks. |

### Hobbling Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hobbling Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hobbling-splash.50dbbafec546-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Throw a splash potion you brewed that carries Slowness or Mining Fatigue: every mob or player it hits cannot jump for a few seconds. A player hit also loses the speed Wind Up and the armor Armor-Up had built up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `noJumpMillisByLevel` | `2000, 3000, 4000` | How long targets cannot jump at levels 1, 2 and 3, in milliseconds. |
| `perTargetMillisByLevel` | `20000, 16000, 12000` | Time before the same target can be hobbled again, at levels 1, 2 and 3, in milliseconds. |

## Architect {#architect .pt-4 .pt-md-0}

Brewing leading Architect makes the **Stonewrought Alchemist**. [Swap lead to Architect](/adapt/mutation-abilities/architect#brewing)

[← Previous](/adapt/mutation-abilities/brewing#agility "Fleet Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#axes "Cleaving Alchemist")

**Glasswork Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Glasswork Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask.4c96ca98e839-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Glasswork Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask.d3d4b8a83772-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mortar Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask.65999e146869-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask.60be4a65bbea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Tonic Spire**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Spire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire.90c7c15032a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tonic Spire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire.6b6081174429-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Seeping Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeping Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-seeping-splash.883420c823b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a splash potion you brewed at a block you placed: it seeps through the connected blocks you placed, up to a cap. Every mob or player other than you next to one of those blocks, beyond the normal splash, gets the effects for part of the potion's length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 24` | Most connected placed blocks one splash seeps through, at levels 1, 2 and 3. |
| `durationByLevel` | `0.5, 0.75, 1` | Share of the potion's length each seeped block gives, at levels 1, 2 and 3. |

### Steady Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-steady-draught.e8e0e966dc84-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drink a potion you brewed within a few seconds of placing a block. For part of the potion's length you take no knockback, even from explosions, and can fall a few extra blocks without damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.5, 1` | Share of the potion's longest effect the grace lasts, at levels 1, 2 and 3. |
| `longestMillisByLevel` | `60000, 120000, 180000` | Longest the grace lasts at levels 1, 2 and 3, in milliseconds. |
| `buildingWindowMillis` | `10000` | How recently you must have placed a block to count as building, in milliseconds. |
| `safeFallBlocks` | `6` | Extra safe fall distance the grace gives, in blocks. |

### Hasted Wand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hasted Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-hasted-wand.fd7ec2a0c316-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and place a block while you have Haste from a potion you brewed and drank. Extra blocks are laid on the same surface just outside the 3 by 3 around that spot, wherever the surface is the same block. They come from your inventory, and each fill uses up some of your Haste.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `4, 8, 12` | Extra blocks each fill places at levels 1, 2 and 3. |
| `hasteSpentTicksByLevel` | `60, 40, 20` | Ticks of Haste each fill burns at levels 1, 2 and 3. |

## Axes {#axes .pt-4 .pt-md-0}

Brewing leading Axes makes the **Cleaving Alchemist**. [Swap lead to Axes](/adapt/mutation-abilities/axes#brewing)

[← Previous](/adapt/mutation-abilities/brewing#architect "Stonewrought Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#blocking "Shielded Alchemist")

**Rending Mist**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rending Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist.17080a3ed9f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rending Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist.f8ca7d6747ac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Grove Tonic**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grove Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic.971de9cafda1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grove Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic.f44ccdd2b2c7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Splitting Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught.7c8108818eca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught.5f3ef7f2d72c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a Strength or Haste potion you brewed. While that effect lasts, each axe hit adds an extra shred stack (lowers armor and toughness) to the target, and Sundering Cleave's arc reaches wider, so more targets around you take part of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widerByLevel` | `0.2, 0.35, 0.5` | How much wider Cleave's cone gets at levels 1, 2 and 3. |
| `toughnessRatio` | `0.5` | Share of each extra stack's armor shred also taken from toughness. |
| `stackTicks` | `120` | How long each extra Sunder stack lasts, in ticks. |

### Woodfire Stand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Woodfire Stand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-woodfire-stand.01ef1174db1f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a lit campfire under a brewing stand you placed speeds up its brewing as fire would. Right-click the stand with a log while it brews to feed it, and each log fed makes the current brew go faster, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLogByLevel` | `0.04, 0.06, 0.08` | How much faster each log makes the current brew, at levels 1, 2 and 3. |
| `maxLogs` | `8` | Most logs one brew takes. |
| `fallbackCampfireBoost` | `0.2` | Campfire speed-up when Super Heated Brew is disabled. |

### Corroding Mist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corroding Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-corroding-mist.adbbbb77ff0b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: every mob or player standing in a lingering potion cloud you threw, except you, slowly gains shred stacks (each lowers armor and toughness) while it stays inside, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyMillisByLevel` | `2000, 1500, 1000` | Time between stacks at levels 1, 2 and 3, in milliseconds. |
| `capShareByLevel` | `0.5, 0.75, 1` | Share of Sunder's stack cap the cloud can reach at levels 1, 2 and 3. |
| `toughnessRatio` | `0.5` | Share of each stack's armor shred also taken from toughness. |

## Blocking {#blocking .pt-4 .pt-md-0}

Brewing leading Blocking makes the **Shielded Alchemist**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#brewing)

[← Previous](/adapt/mutation-abilities/brewing#axes "Cleaving Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#chronos "Timeless Alchemist")

**Bash Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bash Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask.4f2ac3095c7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bash Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask.5e6db239aed4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Guard Draught**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guard Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught.c7b0976dbe1a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guard Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught.e3fa113c20d4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bulwark Cloud**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud.8faf5f3b668f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud.78942fae0d97-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Coated Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-coated-rim.6e4e53f964b8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a potion you brewed that has a harmful effect while holding a shield. Its effects skip you and coat the shield instead: the next few hits you block give its harmful effects to the attacker for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocked hits one coating lasts at levels 1, 2 and 3. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long the coated effect lasts on an attacker at levels 1, 2 and 3, in milliseconds. |

### Planted Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-planted-cloud.559389ef7536-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a lingering potion you brewed at your feet, then raise your shield and sneak inside the cloud. While you hold that stance, up to a time limit, the cloud keeps giving its effects at full size to every other mob or player in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `10000, 15000, 20000` | Longest the cloud is held at full size at levels 1, 2 and 3, in milliseconds. |

### Emergency Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Emergency Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-emergency-draught.f4f2e5724eee-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Passive: when an axe hit knocks down your raised shield or your shield breaks, the first potion you brewed with only helpful effects in your hotbar is drunk at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

## Chronos {#chronos .pt-4 .pt-md-0}

Brewing leading Chronos makes the **Timeless Alchemist**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#brewing)

[← Previous](/adapt/mutation-abilities/brewing#blocking "Shielded Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#crafting "Forged Alchemist")

**Stopwatch Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopwatch Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask.f8fcf38be92b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopwatch Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask.cc168a6c84d8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mended Hour**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mended Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour.5e69501dfd13-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mended Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour.6f1e2eb1144b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Cellar Aging

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cellar Aging" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-cellar-aging.08629c0e1548-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: finished potions left in a brewing stand you placed keep aging, gaining a tenth more length every few minutes, up to a cap. Aging runs only while you are online.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepMillisByLevel` | `600000, 420000, 300000` | Time per aging step at levels 1, 2 and 3, in milliseconds. |
| `capPercentByLevel` | `25, 50, 75` | Most extra length aging gives at levels 1, 2 and 3, in percent. |
| `maxStandsPerPlayer` | `16` | Most stands one player has aging at once. |

### Echo Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash.99b1abd5f267-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash.c3f5d4e49dcf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a splash potion you brewed and it splashes again at the same spot a moment later. The echo gives its lasting effects again, for part of their length, to every mob or player near the spot except you. Healing and Harming do not echo.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoByLevel` | `0.33, 0.5, 0.66` | Share of the potion's length the echo gives at levels 1, 2 and 3. |
| `delayTicks` | `40` | Ticks between the splash and its echo. |

### Last Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-last-draught.c099c6ea5b7f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Second Chance saves you from a killing hit, the first potion you brewed in your hotbar that carries Healing or Regeneration is drunk at once, and its lasting effects can run longer than normal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingeringByLevel` | `1, 1.5, 2` | How many times as long the potion's effects run, at levels 1, 2 and 3. |

## Crafting {#crafting .pt-4 .pt-md-0}

Brewing leading Crafting makes the **Forged Alchemist**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#brewing)

[← Previous](/adapt/mutation-abilities/brewing#chronos "Timeless Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#discovery "Wayfaring Alchemist")

**Infused Gear**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Infused Gear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear.3985416c7037-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Infused Gear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear.4f36e25bf126-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mosaic Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mosaic Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask.1ae7b3f3cbca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mosaic Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask.4cde8f1df29c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Compact Vials**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Compact Vials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/2-compact-vials.e48ee7830ada-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Batch Brewing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Batch Brewing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-batch-brewing.56a1d656e411-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Shift-click an item from your inventory into a brewing stand's top slot to brew extra rounds in a row. After each round the finished potions go to your inventory, and fresh bottles like the ones you started with, plus another of that item, are taken from it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `roundsByLevel` | `1, 2, 3` | Extra rounds one shift-click brews at levels 1, 2 and 3. |

### Thrifty Steep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrifty Steep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/2-thrifty-steep.46c1bda8718f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a brew that finishes in a brewing stand you placed may leave its top-slot item unused, ready for the next round. It works only while you are online.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Chance a brew keeps its ingredient at levels 1, 2 and 3. |

### Pocket Stand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Stand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-pocket-stand.615985f6074e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click the air with a brewing stand item in your main hand to open the last brewing stand you placed and used, from a distance. It must be in the same world and within reach, and it is forgotten when you log out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 128` | Farthest your stand can be at levels 1, 2 and 3, in blocks. |

## Discovery {#discovery .pt-4 .pt-md-0}

Brewing leading Discovery makes the **Wayfaring Alchemist**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#brewing)

[← Previous](/adapt/mutation-abilities/brewing#crafting "Forged Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#enchanting "Runic Alchemist")

**Laid Bare**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laid Bare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/2-laid-bare.bed74e1e6621-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Specimen Jar**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Specimen Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/3-specimen-jar.ba8086f14e5d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Seer's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seer's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/1-seers-draught.104d783b0f50-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a Night Vision potion you brewed. While it lasts, up to a cap, chests, barrels and spawners around you, and ores close by, get an outline you can see through blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keenRangeByLevel` | `12, 16, 24` | How far chests and spawners show at levels 1, 2 and 3, in blocks. |
| `oreRangeByLevel` | `4, 6, 8` | How far ores show at levels 1, 2 and 3, in blocks. |
| `longestTicks` | `3600` | Longest the sight keeps scanning after one drink, in ticks. |

### Revealing Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Revealing Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/2-revealing-splash.202097d31bc5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a splash potion you brewed: every mob or player it hits, except you, glows through walls for a while, and your action bar shows the health of the toughest one hit. Everyone can see the glow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `glowMillisByLevel` | `5000, 8000, 12000` | How long splashed creatures glow at levels 1, 2 and 3, in milliseconds. |

### Climate Still

<div class="adapt-demo">
<video aria-label="First-person demonstration of Climate Still" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/3-climate-still.07a55374aa7b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: brewing stands you placed in the Nether, deserts or badlands brew faster. It works only while you are online.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.1, 0.2, 0.3` | How much faster stands brew in hot biomes at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Brewing leading Enchanting makes the **Runic Alchemist**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#brewing)

[← Previous](/adapt/mutation-abilities/brewing#discovery "Wayfaring Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#excavation "Earthen Alchemist")

**Brimming Runes**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimming Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/2-brimming-runes.60f2dd951c7d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Charmed Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charmed Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask.ecc8d6764875-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Charmed Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask.e26f42bda84c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Enchanted Vials

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Vials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials.78ac365d168f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Enchanted Vials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials.edcb89e8b84a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Add an enchanted book as the last ingredient in a stand holding regular potions. The strongest matching enchantment gives the potions a second effect. Sharpness gives Strength, Protection gives Resistance, Fire Protection gives Fire Resistance and Feather Falling gives Slow Falling. Respiration gives Water Breathing, Efficiency gives Haste and Depth Strider gives Dolphin's Grace. A successful brew uses the whole book. If none of its enchantments match, the stand refuses the book or returns it when the brew finishes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.5, 0.75` | Share of the potion's length the second effect lasts at levels 1, 2 and 3. |
| `shortestTicks` | `600` | Shortest the second effect lasts, in ticks, for instant potions. |

### Distilled Levels

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distilled Levels" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/2-distilled-levels.8ec6483cabe8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew Bottles o' Enchanting that store your own experience points: each bottle takes experience from you when the brew finishes and gives back less when thrown. A bottle you cannot pay for comes out as an empty glass bottle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lossByLevel` | `0.3, 0.2, 0.1` | Share of the experience lost on the way at levels 1, 2 and 3. |
| `experiencePerBottle` | `7` | Experience a bottle o' enchanting gives back on average. |

### Cleansing Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleansing Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-cleansing-splash.9e001f4fb236-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Throw a splash potion you brewed that carries Healing or Regeneration onto items lying on the ground. Each Curse of Vanishing or Curse of Binding on them may wash off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.4, 0.7, 1` | Chance to wash each curse at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Brewing leading Excavation makes the **Earthen Alchemist**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#brewing)

[← Previous](/adapt/mutation-abilities/brewing#enchanting "Runic Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#golemancy "Clockwork Alchemist")

**Sapper's Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sapper&#x27;s Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask.c851dd2d7ef5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sapper&#x27;s Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask.7a4b9b28d933-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Quickmud**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickmud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud.0017544b69db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickmud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud.944d448a3d20-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mudslinger**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mudslinger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger.9edf9ce6ba3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mudslinger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger.62cdd4a6c451-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Soaked Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soaked Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-soaked-ground.522af48a114b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a splash potion you brewed onto soft ground such as dirt, sand, gravel, clay or mud to soak a 3 by 3 patch. Every mob or player other than you standing on it keeps getting a short dose of the potion's lasting effects until the patch dries. Master Distiller makes the patch last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `patchMillisByLevel` | `6000, 10000, 14000` | How long the patch lasts at levels 1, 2 and 3, in milliseconds. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long each dose from the patch lasts at levels 1, 2 and 3, in milliseconds. |
| `lingeringBonus` | `0.5` | Extra patch time with Lingering Brew learned, as a share. |

### Mud Cellar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Cellar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-mud-cellar.d6e428b5a761-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: brewing stands you placed on mud, packed mud, clay or soul soil brew faster, and the potions they brew last longer. It works only while you are online.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.1, 0.2, 0.3` | How much faster the stand brews at levels 1, 2 and 3. |
| `longerByLevel` | `0.1, 0.15, 0.2` | How much longer its potions last at levels 1, 2 and 3. |

### Digger's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Digger's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-diggers-draught.ea935dda02e8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drink a Haste potion you brewed with a shovel in your main hand. While its Haste lasts, up to a cap, each block you dig with a shovel without sneaking also breaks extra blocks around it in the plane you face, each costing shovel durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longestMillisByLevel` | `30000, 45000, 60000` | Longest the carving lasts at levels 1, 2 and 3, in milliseconds. |
| `durabilityPerBlock` | `1` | Shovel durability each extra block costs. |
| `fallbackBonusBlocks` | `4` | Extra blocks per dig when Tunneler is disabled. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Brewing leading Golemancy makes the **Clockwork Alchemist**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#brewing)

[← Previous](/adapt/mutation-abilities/brewing#excavation "Earthen Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#herbalism "Verdant Alchemist")

**Quickened Frames**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickened Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames.f5c2dd3078dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickened Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames.4650f881ed88-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Siege Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siege Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask.7a717f36d265-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Siege Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask.37248a8422c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Flask Bearer**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flask Bearer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer.9a9190fbf0e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flask Bearer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer.576507376a9a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tonic Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-tonic-golem.b1aadf729efc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a splash potion you brewed with only helpful effects at your golems. Each of your golems it hits keeps the effects several times as long, and passes them at normal length to you and your other golems close to it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthMultiplierByLevel` | `2, 3, 4` | How many times as long the brew lasts on your golem, at levels 1, 2 and 3. |
| `shareRadiusByLevel` | `4, 5, 6` | How close you or another golem must be to share the effect, in blocks, at levels 1, 2 and 3. |

### Golem Salve

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Salve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-golem-salve.08c8463c7cac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a splash potion you brewed that carries Healing or Regeneration at your golems. On them Healing heals several times as much, and Regeneration lasts several times as long.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `2, 3, 4` | How many times as strong the healing is on your golems, at levels 1, 2 and 3. |

### Patina Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patina Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-patina-brew.63cf2c91be24-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Throw a splash potion you brewed that carries Wither or Haste at your copper golems. Wither ages each one a patina stage (more armor under Copper Frame), and Haste scrapes one back a stage (faster). The new stage is waxed in place for a while, then weathering goes on.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `600000, 1200000, 1800000` | How long the new stage holds before weathering resumes, at levels 1, 2 and 3, in milliseconds. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Brewing leading Herbalism makes the **Verdant Alchemist**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#brewing)

[← Previous](/adapt/mutation-abilities/brewing#golemancy "Clockwork Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#hunter "Feral Alchemist")

**Reaping Splash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash.8e5d743bc3e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaping Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash.110a6c6bff8d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Strangling Ivy**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strangling Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy.7e8c430a8908-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Strangling Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy.420a06b5d9fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Wild Ingredients

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wild Ingredients" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-wild-ingredients.6390470d45cf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Brew flower potions that bottle the effect each small flower gives in suspicious stew, such as Night Vision, Jump Boost or Poison. Higher levels unlock more flowers, and a flower you have not unlocked yet brews a potion with no effect.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `flowersByLevel` | `2, 4, 8` | Flowers unlocked at levels 1, 2 and 3, out of 8. |
| `baseTicksByLevel` | `600, 900, 1200` | Length of a flower brew at levels 1, 2 and 3, in ticks. |

### Tonic Rain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Rain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain.b5f268ab8735-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tonic Rain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain.88efd0091a9e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a splash potion you brewed that carries Healing or Regeneration: every crop around the spot where it lands grows a few stages at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stagesByLevel` | `1, 2, 3` | Growth stages each crop gains at levels 1, 2 and 3. |

### Compost Fuel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Compost Fuel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-compost-fuel.df63db080620-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click a brewing stand you placed with bone meal to fuel it in place of blaze powder. Each bone meal adds a few brews of fuel, up to a full stand's worth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `brewsByLevel` | `2, 3, 4` | Brews of fuel one bone meal gives at levels 1, 2 and 3. |
| `fullFuel` | `20` | Most fuel a stand holds, in brews, as a full blaze powder load. |

## Hunter {#hunter .pt-4 .pt-md-0}

Brewing leading Hunter makes the **Feral Alchemist**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#brewing)

[← Previous](/adapt/mutation-abilities/brewing#herbalism "Verdant Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#kinetics "Kinetic Alchemist")

**Adrenal Brew**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Adrenal Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew.34d804972d20-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Adrenal Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew.4ee1c6b087f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Homing Draught**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught.b0f7288b58be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Homing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught.d3ec9b49a95a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Lure Cloud**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lure Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud.a64d080df61f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lure Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud.a606c1ed6cc8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Scent Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scent Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-scent-brew.126342465801-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: every mob your splash or lingering potion reaches leaves a blood trail only you can see for a while, so you can track it. At level 3, killing one of those mobs while its trail lasts may drop a trophy (extra leather, bones and similar) as Stalker's Trail does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `trailTicksByLevel` | `200, 400, 600` | How long the trail lasts at levels 1, 2 and 3, in ticks. |
| `cleanKillLevel` | `3` | Level from which a kill on the trail counts as clean for Trophy Skinner. |
| `unlearnedDropChance` | `0.25` | Trophy chance on a clean kill when Trophy Skinner is not learned. |
| `trailThickness` | `0.06` | Thickness of the trail line. |
| `displayTicks` | `30` | How long each trail segment shows, in ticks. |

### Snare Bait

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Bait" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-snare-bait.432197f423d0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a lingering potion you brewed onto a snare you set with Stalker's Trail: the cloud soaks into it instead of spreading. When a hostile mob steps next to that snare, the potion bursts out around it, giving its effects to every mob or player close by except you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `2, 3, 4` | Width of the burst at levels 1, 2 and 3, in blocks. |

### Brewed Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-brewed-instinct.8b3e63ef7cd7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Regeneration and Resistance that your abilities give you the moment you are hit, such as Blood Frenzy's Regeneration and Hunter's Resistance, last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.25, 0.4, 0.6` | How much longer the buffs last at levels 1, 2 and 3. |
| `windowMillis` | `150` | How soon after a hit a buff counts as Hunter's, in milliseconds. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Brewing leading Kinetics makes the **Kinetic Alchemist**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#brewing)

[← Previous](/adapt/mutation-abilities/brewing#hunter "Feral Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#nether "Infernal Alchemist")

### Concussion Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Concussion Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/1-concussion-flask.b34b53528751-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: any splash potion you throw also bursts where it lands, throwing every mob or player nearby outward and up. You, your pets and your teammates are not thrown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Burst radius at levels 1, 2 and 3, in blocks. |
| `forceShareByLevel` | `0.5, 0.75, 1` | Share of Windburst's throw the burst uses at levels 1, 2 and 3. |
| `fallbackForce` | `1` | Throw force when Windburst is disabled. |

### Springing Mist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Springing Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist.38029fdc5df6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Springing Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist.7d6ca5b1160d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: you and your teammates take no fall damage landing inside a lingering potion cloud you threw, and bounce back up instead, higher after longer falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceShareByLevel` | `0.5, 0.75, 1` | Share of Rubber Soul's bounce at levels 1, 2 and 3. |
| `fallbackBounciness` | `0.5` | Least bounce used, and the bounce when Rubber Soul is disabled. |

### Weighted Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weighted Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/3-weighted-draught.323ea65c2a9e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drink a potion you brewed with a mace or spear in your main hand to resist knockback, explosions included, for a while, as Heavy Frame does but without its slowdown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceMillisByLevel` | `10000, 15000, 20000` | How long the brace lasts at levels 1, 2 and 3, in milliseconds. |
| `fallbackResistance` | `0.6` | Knockback resistance when Heavy Frame is disabled. |

## Nether {#nether .pt-4 .pt-md-0}

Brewing leading Nether makes the **Infernal Alchemist**. [Swap lead to Nether](/adapt/mutation-abilities/nether#brewing)

[← Previous](/adapt/mutation-abilities/brewing#kinetics "Kinetic Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#pickaxes "Deep Alchemist")

### Soulfire Distillery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulfire Distillery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/1-soulfire-distillery.599390d7c213-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 45 s.

Passive: when a brew finishes in a brewing stand you placed over soul fire, a lit soul campfire or lava, some of its Strength, Fire Resistance, Speed and Regeneration potions come out one level stronger, up to level III, but shorter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `potionsAtFirstLevel` | `1` | Potions of one brew raised at level 1. |
| `potionsAtTopLevel` | `3` | Potions of one brew raised at the top level. |
| `durationKept` | `0.6667` | Share of the duration a raised potion keeps. |

### Fungal Base

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungal Base" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/2-fungal-base.e738af4c24f7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a fungal awkward potion that carries Fire Resistance or Slow Falling for a short time. Every potion you then brew from it keeps that extra effect on top of its own.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `200, 400, 600` | Length of the extra effect at levels 1, 2 and 3, in ticks. |
| `brewingTicks` | `400` | Brewing time of a fungus base, in ticks. |

### Quenching Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quenching Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught.39ada84540e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quenching Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught.1de45019b49f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drink a potion you brewed while you are on fire to put the fire out at once. The burn time you had left turns into Regeneration, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnSecondsPerRegenSecondByLevel` | `2, 1.5, 1` | Seconds of burn that make one second of Regeneration, at levels 1, 2 and 3. |
| `maxRegenerationTicks` | `400` | Longest Regeneration one drink gives, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Brewing leading Pickaxes makes the **Deep Alchemist**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#brewing)

[← Previous](/adapt/mutation-abilities/brewing#nether "Infernal Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#ranged "Far-Sighted Alchemist")

### Prospector's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/1-prospectors-draught.8eb92e4fb6b3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a potion you brewed to start scanning for ores around you, repeated every few seconds while the potion lasts, up to a cap. Each scan outlines nearby ores in their own color through blocks, as Quarry Sense does, with no pickaxe or click needed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyMillisByLevel` | `20000, 15000, 10000` | Time between scans at levels 1, 2 and 3, in milliseconds. |
| `longestMillisByLevel` | `60000, 120000, 180000` | Longest the scans keep repeating at levels 1, 2 and 3, in milliseconds. |
| `fallbackRadius` | `12` | Scan radius when Quarry Sense is disabled, in blocks. |

### Acid Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Acid Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/2-acid-flask.212da896d23b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Throw a harmful splash potion you brewed at stone, deepslate or ore while a pickaxe is in your hotbar. It eats through a few connected rock blocks, which drop what that pickaxe would mine from them. Blocks the pickaxe cannot mine are left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 4, 8` | Most blocks one splash eats at levels 1, 2 and 3. |

### Mineral Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mineral Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew.08b1b17dff4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mineral Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew.9290ffb01cd4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: redstone dust from redstone ore you mine is marked as yours. When you use it to lengthen potions in a brewing stand you placed, they gain extra length on top of the usual increase.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `addedMultiplierByLevel` | `1.15, 1.3, 1.5` | How many times the usual added length your own redstone gives, at levels 1, 2 and 3. |

## Ranged {#ranged .pt-4 .pt-md-0}

Brewing leading Ranged makes the **Far-Sighted Alchemist**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#brewing)

[← Previous](/adapt/mutation-abilities/brewing#pickaxes "Deep Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#rift "Rifted Alchemist")

### Stand Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stand Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/1-stand-fletching.44f4716fa30c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click a brewing stand you placed while holding plain arrows. A finished potion in the stand is used up to tip a bundle of those arrows with its effects, which last longer when you have Master Distiller.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `8, 12, 16` | Arrows one potion tips at levels 1, 2 and 3. |
| `lingeringShareByLevel` | `0.5, 0.75, 1` | Share of Lingering Brew's longer length the arrows get, at levels 1, 2 and 3. |

### Eagle Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Eagle Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/2-eagle-draught.65581aedebfa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Eagle Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/2-eagle-draught.c53210d805c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew an Eagle Draught and drink it. While it lasts, a ring marks where each arrow you shoot will land, and starting to draw a bow makes the mob or player you aim at glow for a moment, even from far away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `draughtMillisByLevel` | `180000, 300000, 480000` | How long an Eagle Draught lasts when brewed at levels 1, 2 and 3, in milliseconds. |
| `spotTicks` | `60` | How long a spotted target glows, in ticks. |
| `fallbackLockRange` | `32` | Lock range doubled for spotting when Heartseeker is disabled, in blocks. |

### Tipped Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipped Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery.770e6cd48ca5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tipped Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery.4f52d8ee2bf8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Arrow Recovery gives you back an arrow from a mob or player that your splash or lingering potion reached recently, the arrow may come back tipped with that potion's effects.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.6` | Chance a recovered arrow comes back tipped, at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Brewing leading Rift makes the **Rifted Alchemist**. [Swap lead to Rift](/adapt/mutation-abilities/rift#brewing)

[← Previous](/adapt/mutation-abilities/brewing#ranged "Far-Sighted Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#seaborne "Tidal Alchemist")

### Bottled Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink.d5259ac8f60c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bottled Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink.0563f8cbdb33-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Brew a Rift Potion. Drink it to blink forward where you look to a safe spot nearby, or brew it into a splash potion and throw it to fling every mob or player it hits away from where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 6, 8` | Farthest the drink blinks you at levels 1, 2 and 3, in blocks. |
| `flingStrength` | `1.2` | Sideways speed a splash flings mobs with. |
| `flingLift` | `0.5` | Upward speed a splash flings mobs with. |

### Brewed Delivery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Delivery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/2-brewed-delivery.bcad59dad5ab-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a brew finishes in a brewing stand you placed while you are online, some of its potions go straight into your ender chest. Bottles your ender chest has no room for stay in the stand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bottlesByLevel` | `1, 2, 3` | Bottles each brew sends at levels 1, 2 and 3. |

### Steady Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift.f356c2d508c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steady Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift.5727dd3a133e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Rift Resistance, the hidden Resistance you get after a Phase Step blink or a Rift Gate trip, lasts several times as long, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `2, 3, 4` | How many times as long Rift Resistance lasts at levels 1, 2 and 3. |
| `longestTicks` | `600` | Longest Rift Resistance can be stretched to, in ticks. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Brewing leading Seaborne makes the **Tidal Alchemist**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#brewing)

[← Previous](/adapt/mutation-abilities/brewing#rift "Rifted Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#stealth "Silent Alchemist")

### Cold Steep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cold Steep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/1-cold-steep.5fcbb9b9e11e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: brewing stands you placed that touch water brew faster. Their potions last longer for anyone who drinks them while standing in water. It works only while you are online.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.25, 1.5, 2` | Brew speed of a stand touching water at levels 1, 2 and 3, as a multiple. |
| `wetLongerByLevel` | `0.15, 0.3, 0.5` | How much longer its potions last when drunk in water, at levels 1, 2 and 3. |

### Kelp Tincture

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kelp Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture.0237cf40d831-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kelp Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture.358be371601a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a Brine Draught or a Tide Draught. A Brine Draught makes you regenerate health whenever you are in water while it lasts, and a Tide Draught gives you Dolphin's Grace for faster swimming.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `draughtTicksByLevel` | `1200, 2400, 3600` | How long a draught lasts when brewed at levels 1, 2 and 3, in ticks. |
| `strengthByLevel` | `1, 2, 2` | Strength of Brine Skin's regeneration and Dolphin's Grace at levels 1, 2 and 3. |

### Ink Bottle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle.72cfd172dd25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle.f6786df17397-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Throw a splash potion you brewed that carries Blindness or Darkness into water. The ink spreads wider than the splash and blinds every hostile mob in it for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 4, 5` | How much wider than the splash the ink spreads at levels 1, 2 and 3, in blocks. |
| `blindMillisByLevel` | `4000, 6000, 8000` | How long the ink blinds at levels 1, 2 and 3, in milliseconds. |
| `splashRadius` | `4` | Radius of a plain splash the ink grows from, in blocks. |

## Stealth {#stealth .pt-4 .pt-md-0}

Brewing leading Stealth makes the **Silent Alchemist**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#brewing)

[← Previous](/adapt/mutation-abilities/brewing#seaborne "Tidal Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#swords "Bladed Alchemist")

### Veil Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Veil Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/1-veil-cloud.1e7e11b2d112-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Veil Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/1-veil-cloud.b887436bcb51-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a lingering potion and, for a while after it lands, you and your teammates turn invisible while standing in its cloud. From level 2, mobs in the cloud also lose their targets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenShareByLevel` | `0.4, 0.7, 1` | Share of the cloud's life it hides you at levels 1, 2 and 3. |
| `targetDropLevel` | `2` | Level from which mobs inside lose their targets. |

### Vanishing Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanishing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught.264f7e07968c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vanishing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught.b7f4334f6068-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 40 s, 30 s, 20 s at levels 1, 2 and 3.

Drink an Invisibility potion you brewed while sneaking to leave a decoy where you stand: a copy of you that nearby mobs attack instead of you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `40000, 30000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyMillisByLevel` | `3000, 4000, 5000` | How long the decoy lasts at levels 1, 2 and 3, in milliseconds. |

### Shaded Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shaded Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/3-shaded-brew.6e9aeab204d9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a brew finishes in a brewing stand you placed in the dark, the extra length Master Distiller adds to its potions grows further. It works only while you are online.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra share of Lingering Brew's added length at levels 1, 2 and 3. |
| `darkLight` | `4` | Highest light level that counts as darkness. |

## Swords {#swords .pt-4 .pt-md-0}

Brewing leading Swords makes the **Bladed Alchemist**. [Swap lead to Swords](/adapt/mutation-abilities/swords#brewing)

[← Previous](/adapt/mutation-abilities/brewing#stealth "Silent Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#taming "Wild Alchemist")

### Cutting Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutting Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/1-cutting-splash.b8dfb70c1829-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a harmful splash potion you brewed: every target it hits bleeds (takes damage over time) for a few seconds. Your next sword hit on a bleeding target deals the bonus damage normally kept for targets at low health. Your pets are spared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bleedMillisByLevel` | `2000, 3000, 4000` | How long a splashed target bleeds at levels 1, 2 and 3, in milliseconds. |
| `executeHitsByLevel` | `1, 1, 2` | Sword hits on a bleeding target that get the execute bonus, at levels 1, 2 and 3. |
| `damagePerPulse` | `0.5` | Damage each bleed pulse deals. |
| `markGraceMillis` | `2000` | How long the execute mark outlives the bleed, in milliseconds. |
| `fallbackBonus` | `0.3` | Execute bonus used when Executioner's Edge is disabled, as a share of the hit. |

### Whetstone Oil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetstone Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/2-whetstone-oil.b398d0d8d8b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew Whetstone Oil and drink it with a sword in your main hand. For a few minutes your attacks deal bonus damage, and the bonus stays with you if you switch weapons.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sharpMillisByLevel` | `120000, 180000, 240000` | How long the sharpening lasts at levels 1, 2 and 3, in milliseconds. |
| `attackDamage` | `3` | Attack damage the sharpening adds, as one tier of Whetstone Ritual. |

### Kill Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kill Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught.8da38e3b56fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kill Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught.890b8a4d701e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Kill a mob or player with a sword in your main hand to add time to every effect still running on you from a potion you brewed and drank, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `60, 100, 160` | Ticks added to each of your brewed effects per sword kill, at levels 1, 2 and 3. |
| `longestTicks` | `12000` | Longest an effect can be stretched to, in ticks. |

## Taming {#taming .pt-4 .pt-md-0}

Brewing leading Taming makes the **Wild Alchemist**. [Swap lead to Taming](/adapt/mutation-abilities/taming#brewing)

[← Previous](/adapt/mutation-abilities/brewing#swords "Bladed Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#tragoul "Sanguine Alchemist")

### Pet Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic.c1ddcda9d5c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic.d8eba6da3293-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: splash and lingering potions you brewed never hurt your own pets, and their helpful effects last longer on your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthMultiplierByLevel` | `1.5, 2, 3` | How many times as long a helpful brew lasts on your pets, at levels 1, 2 and 3. |

### Shared Bottle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/2-shared-bottle.23c09334ba34-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drink a potion you brewed that has only helpful effects to give the same effects to your pets nearby, for part of the potion's length. Instant effects such as Healing are not shared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | How close a pet must be, in blocks, at levels 1, 2 and 3. |
| `shareByLevel` | `0.25, 0.4, 0.5` | Share of the potion's length the pets get, at levels 1, 2 and 3. |
| `maxPets` | `8` | Most pets one drink reaches. |

### Saving Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Saving Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught.62274119be49-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Saving Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught.b00f5f219ee4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Blood Bond saves one of your pets from a killing hit, a Healing or Regeneration potion you brewed is taken from your inventory and used on it. The pet regains health and gets any Regeneration the potion carries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 8, 12` | Health the potion gives the saved pet at levels 1, 2 and 3. |
| `perPetMillisByLevel` | `180000, 120000, 60000` | Time before the same pet can be dosed again, at levels 1, 2 and 3, in milliseconds. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Brewing leading TragOul makes the **Sanguine Alchemist**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#brewing)

[← Previous](/adapt/mutation-abilities/brewing#taming "Wild Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#unarmed "Iron-Fisted Alchemist")

### Sanguine Distill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sanguine Distill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/1-sanguine-distill.bee17f807fac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: picking up a blood globe (dropped by Bone Harvest kills) stores a blood charge. The next brew in a stand you placed uses it to raise some of its potions one level, up to level III. While one of those potions you drank lasts, your hits heal you extra on top of Crimson Tide's life steal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `potionsByLevel` | `1, 2, 3` | Potions one blood charge raises at levels 1, 2 and 3. |
| `siphonBonusByLevel` | `0.2, 0.35, 0.5` | Extra Soul Siphon healing while a raised potion runs, at levels 1, 2 and 3. |
| `maxCharges` | `3` | Most blood charges you can hold. |
| `maxExtraPerHit` | `4` | Most extra healing one hit gives. |

### Life Tincture

<div class="adapt-demo">
<video aria-label="First-person demonstration of Life Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture.f7f86951bd8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Life Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture.7585ab31eaf4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 min.

Drink a Health Boost potion you brewed while Deathless's death save (the one that leaves you at half a heart instead of dying) is recharging, to cut a share of the time it has left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `600000, 600000, 600000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.15, 0.25, 0.35` | Share of Last Rites' remaining cooldown cut at levels 1, 2 and 3. |

### Pact Vintage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pact Vintage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage.30b6a69fd750-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pact Vintage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage.970e54a5ff4e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: the Regeneration, Resistance, Fire Resistance, Absorption and Night Vision that Blood Pact gives you (random buffs after a heavy hit) last longer. Its Speed and Jump Boost do not.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.25, 0.5, 0.75` | How much longer Blood Pact's effects last at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Brewing leading Unarmed makes the **Iron-Fisted Alchemist**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#brewing)

[← Previous](/adapt/mutation-abilities/brewing#tragoul "Sanguine Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#agility "Fleet Timekeeper")

### Knuckle Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic.997f6ef2369c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knuckle Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic.19f2f3b53a80-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a potion you brewed to coat your fists. Your next few hits with an empty main hand also give the target the potion's lasting effects for a few seconds, and you still get them yourself.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `3, 4, 6` | Bare-hand hits one drink coats at levels 1, 2 and 3. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long each hit's effect lasts at levels 1, 2 and 3, in milliseconds. |

### Brawler's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawler's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught.296f1d67d51e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brawler&#x27;s Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught.f6e4ebed5170-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a Brawler's Draught and drink it. For a few minutes your hits with an empty main hand deal the extra damage of a strong Strength effect. Hits with anything in your hand get nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthLevelByLevel` | `2, 2, 3` | Strength level the draught gives bare hands at levels 1, 2 and 3. |
| `baseTicksByLevel` | `1200, 1800, 2400` | How long a draught lasts when brewed at levels 1, 2 and 3, in ticks. |

### Bare Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/3-bare-tonic.4cf9821ad5f2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drink a potion you brewed while wearing no armor at all, and its effects last longer on you. Instant effects such as Healing are unchanged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.2, 0.35, 0.5` | How much longer your brews last with no armor, at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Brewing's Fuel takes a quarter of the potion in your Bandolier or off hand. The settings are in `adaptations/adapt/brewing/fuel.toml`.

## See also

[← Blocking](/adapt/mutation-abilities/blocking) · [All mutations](/adapt/mutation-abilities) · [Chronos →](/adapt/mutation-abilities/chronos)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Brewing upgrades](/adapt/upgrades/brewing). Skill: [Brewing](/adapt/15-skill-brewing).
