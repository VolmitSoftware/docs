---
title: "Mutation Abilities - Kinetics"
description: "The abilities of every mutation Kinetics leads"
published: true
date: 2026-12-23T17:00:44.240Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Hunter](/adapt/mutation-abilities/hunter) · [All mutations](/adapt/mutation-abilities) · [Nether →](/adapt/mutation-abilities/nether)

Choose a partner below to see the three abilities you get when **Kinetics** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/kinetics/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/kinetics/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Kinetics leading Agility makes the **Fleet Meteor**. [Swap lead to Agility](/adapt/mutation-abilities/agility#kinetics)

[← Previous](/adapt/mutation-abilities/hunter#unarmed "Iron-Fisted Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#architect "Stonewrought Meteor")

**Breakfall Quake**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breakfall Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake.ebc6c6b71012-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breakfall Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-breakfall-quake.083252954939-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Wall Run**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run.fe3b68b57b1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wall Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-run.67ea052aa396-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Skewer Slide**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skewer Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide.225b7fd40e67-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skewer Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-skewer-slide.5bb7779392f0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Momentum Bank

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Momentum Bank" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/1-momentum-bank.2eca57a48498-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when you jump or stop sprinting while faster than a normal sprint (from Speed or other boosts), the extra speed is banked for a few seconds. Your next mace smash (a mace hit while falling) spends it: Comet's shockwave grows with it, up to a cap, and you keep that speed for a moment after landing.

| Key | Default | What it does |
|---|---|---|
| `shockwaveBonusCapAtFirstLevel` | `0.3` | Most the banked speed grows Comet's shockwave at level 1, as a share. |
| `shockwaveBonusCapAtTopLevel` | `0.5` | Most the banked speed grows Comet's shockwave at the top level, as a share. |
| `carryCap` | `1` | Most speed handed back on landing, as a share of walking speed. |
| `carryTicksAtFirstLevel` | `40` | Ticks the speed is kept after landing at level 1. |
| `carryTicksAtTopLevel` | `100` | Ticks the speed is kept after landing at the top level. |
| `minimumBonus` | `0.1` | Least banked speed that counts, as a share of walking speed. |
| `bankMillis` | `6000` | Time a bank stays valid after the run ends, in milliseconds. |
| `cooldownMillisAtFirstLevel` | `8000` | Time between banked smashes at level 1, in milliseconds. |
| `cooldownMillisAtTopLevel` | `4000` | Time between banked smashes at the top level, in milliseconds. |

### Wall Plant Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Plant Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/2-wall-plant-smash.b663fa572e64-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when you let go of a Skyrunner wall cling (sneak by a wall in midair, then release), the height you clung at is added to the fall of a mace smash (a mace hit while falling) you land within a few seconds, up to a cap. A short wall then gives a full-strength smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusBlocksByLevel` | `3, 5, 7` | Most fall distance added to the smash at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `4000` | Time after the wall release in which a smash still counts, in milliseconds. |

### Braced Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-braced-sprint.954c918c09d9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while a mace or spear is in your main hand, each point of bonus armor Armor-Up gives you (armor that builds while you sprint) also adds knockback resistance, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perArmorByLevel` | `0.03, 0.04, 0.05` | Knockback resistance per point of Armor-Up armor at levels 1, 2 and 3. |
| `capByLevel` | `0.3, 0.45, 0.6` | Most knockback resistance this gives at levels 1, 2 and 3. |

## Architect {#architect .pt-4 .pt-md-0}

Kinetics leading Architect makes the **Stonewrought Meteor**. [Swap lead to Architect](/adapt/mutation-abilities/architect#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#agility "Fleet Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#axes "Cleaving Meteor")

**Palisade**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Palisade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade.d5351f773db3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Palisade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-palisade.d2a48f8f5814-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pillar Launch**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pillar Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch.d87a09b2e6ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pillar Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-pillar-launch.39c2c824a29c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Shrapnel Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shrapnel Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash.85b71eb5b200-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shrapnel Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash.53a8008ebff8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Comet, a mace smash (a mace hit while falling) from a few blocks up throws blocks from the stack in your off hand at the nearest mobs and players around you, one block each, up to a cap. Each block deals more damage the farther you fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 4, 6` | Most blocks thrown at levels 1, 2 and 3. |
| `blocksPerDamageByLevel` | `4, 3, 2` | Blocks of fall for each extra point of damage at levels 1, 2 and 3. |
| `baseDamage` | `2` | Damage each thrown block deals before the fall adds to it. |
| `radius` | `6` | Reach of the throw around you, in blocks. |
| `minFallDistance` | `3` | Least fall distance for the throw, in blocks; Windburst's height. |

### Stepping Hop

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Stepping Hop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-stepping-hop.3d44a85561b1-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak and jump while holding blocks to place one from that stack under your feet near the top of the jump. Keep sneak-jumping to climb a few blocks into the air. The blocks vanish after a few seconds and come back to you. Needs Featherweight and Skyhook.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 5, 8` | Most blocks per climb at levels 1, 2 and 3. |
| `peakTicks` | `8` | Ticks after the hop that the block appears, near the peak. |
| `lifeTicks` | `100` | Ticks a stepping block lasts before it comes back to you. |

### Wall Shove

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Wall Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-wall-shove.03ba1cce0199-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s.

Passive: while you hold a spear, a mob or player that hits you from close by (inside Dead Zone's shove range) and ends up against a block you placed takes damage and Slowness. Only blocks placed while you have this ability count. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Damage the slam deals at levels 1, 2 and 3. |
| `slowTicksByLevel` | `10, 15, 20` | Slowness after the slam at levels 1, 2 and 3, in ticks. |

## Axes {#axes .pt-4 .pt-md-0}

Kinetics leading Axes makes the **Cleaving Meteor**. [Swap lead to Axes](/adapt/mutation-abilities/axes#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#architect "Stonewrought Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#blocking "Shielded Meteor")

**Hurled Maul**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hurled Maul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul.f30a722927b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hurled Maul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-hurled-maul.a2a426668e69-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hew and Hammer**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hew and Hammer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer.c0d209b274f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hew and Hammer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-hew-and-hammer.7bf535d3acfd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Cleaving Lance**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleaving Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance.1acda65e10e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cleaving Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-cleaving-lance.3909f68f05b4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Splitting Smash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Splitting Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-splitting-smash.eb087401f123-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mace smash (a mace hit while falling) with an axe in your off hand throws every mob and player near you in the direction you face. Each one gets sunder stacks (each lowers its armor and toughness for a few seconds, up to a cap), and a player blocking with a shield has it disabled for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 1, 2` | Sunder stacks each target takes at levels 1, 2 and 3. |
| `shieldTicksByLevel` | `40, 60, 80` | Time a raised shield is knocked down at levels 1, 2 and 3, in ticks. |
| `radius` | `4` | Reach of the smash throw, in blocks. |
| `force` | `1.1` | Forward push on each target. |
| `lift` | `0.3` | Upward push on each target. |
| `shredPerStack` | `1.5` | Armor taken per Sunder stack. |
| `toughnessRatio` | `0.5` | Toughness taken per stack, as a share of the armor taken. |
| `maxStacks` | `4` | Most Sunder stacks one target can hold from this. |
| `sunderTicks` | `120` | Time the sundered armor stays off, in ticks. |

### Timber Quake

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Timber Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-timber-quake.5714244225b4-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Passive: a mace smash (a mace hit while falling) landed right beside a tree fells its connected logs, up to a cap, straight into your inventory, and some leaves next to them break too. Logs drop as if cut with the axe in your off hand when you hold one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `8, 16, 24` | Most logs shaken loose at levels 1, 2 and 3. |
| `leavesPerLog` | `2` | Most leaves brought down per log felled. |

### Pinning Sunder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinning Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-pinning-sunder.ebc6a73d1e02-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Lancer and an axe in your off hand, a spear hit landed from a few blocks away adds a sunder stack to the target (each stack lowers its armor and toughness for a few seconds), up to a cap. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Sunder stacks from pins at levels 1, 2 and 3. |
| `shredPerStack` | `1.5` | Armor taken per Sunder stack. |
| `toughnessRatio` | `0.5` | Toughness taken per stack, as a share of the armor taken. |
| `sunderTicks` | `120` | Time the sundered armor stays off, in ticks. |

## Blocking {#blocking .pt-4 .pt-md-0}

Kinetics leading Blocking makes the **Shielded Meteor**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#axes "Cleaving Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#brewing "Distilled Meteor")

**Landing Guard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Landing Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard.74a66660591a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Landing Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-landing-guard.0433fcdf8313-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Phalanx Jab**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phalanx Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab.ab0027b6a019-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phalanx Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-phalanx-jab.e6f12b868e3a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Shield Comet

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Shield Comet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-shield-comet.f0dc01585d5f-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Comet and a shield in your off hand, a mace smash (a mace hit while falling) hits its target harder, gives Slowness to every mob and player around you, and cuts the fall damage of that landing by a share.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bashShareByLevel` | `0.5, 0.75, 1` | Share of the bash bonus the smash target takes at levels 1, 2 and 3. |
| `slowTicksByLevel` | `40, 60, 80` | Slowness length on thrown mobs at levels 1, 2 and 3, in ticks. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of the landing's fall damage cut at levels 1, 2 and 3. |
| `bashBonus` | `0.3` | Full bash bonus on the smash target, as a share of its damage; Bulwark Bash's own bonus at its first level. |
| `radius` | `5` | Reach of the slow around the landing, in blocks; matches Windburst. |
| `slowAmplifier` | `1` | Slowness strength, 0 for Slowness I. |

### Shielded Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shielded Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge.ff377ddff988-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shielded Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/2-shielded-charge.2f66e0cffc8e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Lancer and a shield in your off hand, a spear hit while you hold right-click to charge the spear deals bonus damage as if charging had not slowed you. From level 2, projectiles from the front glance off you while you charge at a run. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.6, 0.8, 1` | Share of your running speed Charge Lance still counts behind the shield at levels 1, 2 and 3. |
| `blockingSlow` | `0.2` | Share of speed a raised shield leaves you, which the charge makes up for. |
| `minSpeed` | `0.18` | Least counted speed for a charge bonus, in blocks per tick; as Charge Lance counts it. |
| `speedFactor` | `2` | Speed bonus per block per tick, as Charge Lance counts it. |
| `bonusCap` | `1.25` | Most speed bonus, as a share of damage. |
| `minChargeSpeed` | `0.15` | Least running speed, before the shield slows you, that counts as charging, in blocks per tick. |
| `frontCone` | `0.5` | How squarely an arrow must come from the front to glance off, from 0 to 1. |

### Dead Zone Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dead Zone Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-dead-zone-guard.8fcbbca48efd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each time a mob or player hits you from close by (inside Dead Zone's shove range) while you hold a spear, you gain a guard stack, up to a cap. A later hit from farther away spends one, and a share of its damage goes back to the attacker instead of you. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most guard stacks held at levels 1, 2 and 3. |
| `reflectShare` | `0.3` | Share of the hit a stack throws back at the attacker. |
| `shoveCooldownMillis` | `3000` | Least time between shoves that add a stack, in milliseconds; matches Dead Zone's shove cooldown. |

## Brewing {#brewing .pt-4 .pt-md-0}

Kinetics leading Brewing makes the **Distilled Meteor**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#blocking "Shielded Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#chronos "Timeless Meteor")

**Shattered Flask**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shattered Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask.0109b9fe1033-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shattered Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-shattered-flask.8071665ea206-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Battle Brew**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Battle Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew.b399e8345cff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Battle Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-battle-brew.c0b94d02fb31-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Brewed Impact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact.061e2615a1bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brewed Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact.befc07182968-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Lancer, your spear hits deal bonus damage while you have Speed, more for a stronger Speed effect. While you have Jump Boost, your mace smashes (mace hits while falling) count extra fall height for each level of it, so they hit harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swiftnessShareByLevel` | `0.5, 0.75, 1` | Share of Swiftness speed Charge Lance counts at levels 1, 2 and 3. |
| `blocksPerJumpLevelByLevel` | `1, 2, 3` | Smash height added per Jump Boost level at levels 1, 2 and 3, in blocks. |
| `sprintSpeed` | `0.28` | Sprint speed Swiftness builds on, in blocks per tick. |
| `swiftnessPerLevel` | `0.2` | Speed each Swiftness level adds, as a share. |
| `speedFactor` | `2` | Speed bonus per block per tick, as Charge Lance counts it. |
| `bonusCap` | `0.5` | Most bonus from Swiftness, as a share of damage. |

### Tipped Spear

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipped Spear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-tipped-spear.59f938dd5873-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Passive: with Lancer, a spear hit from a few blocks away uses up the first tipped arrow in your inventory and gives the target that arrow's effects for a few seconds. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `effectTicksByLevel` | `60, 100, 160` | Effect length at levels 1, 2 and 3, in ticks. |

### Driven In

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Driven In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-driven-in.77f5938076c9-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

Passive: a mace smash (a mace hit while falling) on a target with harmful effects, such as Poison or Slowness, doubles the time each one has left, adding at most a capped amount per effect.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mostAddedTicksByLevel` | `200, 300, 400` | Most time added to each effect at levels 1, 2 and 3, in ticks. |

## Chronos {#chronos .pt-4 .pt-md-0}

Kinetics leading Chronos makes the **Timeless Meteor**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#brewing "Distilled Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#crafting "Forged Meteor")

**Stopped Impact**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact.1598c6797cd9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopped Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-stopped-impact.4a473307aec9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Aftershock**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aftershock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock.7364716f06dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Aftershock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-aftershock.5ee0d360555d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Pinned in Time

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinned in Time" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-pinned-in-time.717347c02e93-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: with Lancer, a spear hit from a few blocks away freezes a mob for a moment (it stops moving and acting). Damage it takes while frozen is held back and dealt all at once when it thaws, with extra on top at higher levels. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freezeTicksByLevel` | `10, 20, 30` | Freeze length at levels 1, 2 and 3, in ticks. |
| `releaseBonusByLevel` | `0, 0.1, 0.2` | Extra share of the held damage dealt on release at levels 1, 2 and 3. |

### Braced Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-braced-debt.66c44ade7f7b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: in Heavy Frame's stance, you sneak with a mace or spear in your main hand to resist knockback. While you are in it, Borrowed Time (part of each hit is dealt to you later) holds back an extra share of each hit, up to a cap, which you pay over the next few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferralByLevel` | `1.25, 1.5, 2` | How many times Borrowed Time's share is deferred at levels 1, 2 and 3. |
| `maxShare` | `0.8` | Most of a hit that can be deferred in all. |
| `pulses` | `3` | Payments the extra deferral is paid back in. |
| `pulseTicks` | `20` | Ticks between payments. |

### Recoiled Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoiled Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge.e30d4f91a8cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recoiled Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge.fc25253e9587-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

After a spear hit while running (with Lancer), right-click with a clock within a few seconds to teleport back to where that run began, so you can charge the same line again. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `2000, 3000, 4000` | Time after the hit the clock still works at levels 1, 2 and 3, in milliseconds. |
| `minSpeed` | `0.18` | Run speed that counts as a charge, in blocks per tick; as Charge Lance counts it. |

## Crafting {#crafting .pt-4 .pt-md-0}

Kinetics leading Crafting makes the **Forged Meteor**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#chronos "Timeless Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#discovery "Wayfaring Meteor")

**Overbuilt Charges**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overbuilt Charges" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges.3820e8af4f0a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overbuilt Charges" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-overbuilt-charges.b647725f0762-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Anvil Drop**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anvil Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop.ee136331f25a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anvil Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-anvil-drop.6308c56076e6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Scrap Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash.3a25a10b5de9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scrap Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash.6f4b3569f44f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Comet and Unmaker, a mace smash (a mace hit while falling) on a mob wearing armor may knock one piece off, which breaks apart and drops a share of the materials it was crafted from.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.75` | Chance per smash a piece breaks off at levels 1, 2 and 3. |
| `yieldByLevel` | `0.25, 0.4, 0.5` | Share of the piece's materials dropped at levels 1, 2 and 3. |

### Sweep Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sweep Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-sweep-lunge.ad4409aa8605-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you jab with a spear enchanted with Lunge, you pick up the dropped items around you as you dash forward. From level 2, full stacks of ingots, gems and raw ores you carry are then packed into blocks. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `1, 1.5, 2` | Pickup reach either side of you at levels 1, 2 and 3, in blocks. |
| `sweepTicks` | `8` | Ticks the sweep keeps picking up after the lunge starts. |

### Forged Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forged Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/3-forged-footing.b38ae49977b8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: armor you craft is marked as made by you. While a mace or spear is in your main hand, each marked piece you wear adds knockback resistance. Only armor crafted while you have this ability counts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perPieceByLevel` | `0.04, 0.06, 0.08` | Knockback resistance per crafted piece worn at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Kinetics leading Discovery makes the **Wayfaring Meteor**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#crafting "Forged Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#enchanting "Runic Meteor")

**Studied Strike**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike.c97f5255643b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-studied-strike.30c4bd3d8010-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Long Haul**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Haul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul.44163c20b5ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Long Haul" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-long-haul.81be8d447c48-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sounding Slam**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sounding Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam.1129121411e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sounding Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-sounding-slam.771129f4adaa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Seismic Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seismic Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-seismic-survey.d3b257474475-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mace smash (a mace hit while falling) scans a narrow column of ground below you, and the ores, chests and other storage blocks, and spawners in it get an outline only you can see through blocks for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `6, 9, 12` | Depth searched below the impact at levels 1, 2 and 3, in blocks. |
| `showTicksByLevel` | `60, 80, 100` | Time the finds stay shown at levels 1, 2 and 3, in ticks. |
| `radius` | `2` | Sideways reach of the search around the impact, in blocks. |
| `maxShown` | `24` | Most finds shown per smash. |

### Pocket Brushing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Brushing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/2-pocket-brushing.e56855ef7ba5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: in Pocket form (sneak and press swap hands while looking down), each brush stroke on suspicious sand or gravel may count twice, so you finish sooner. When one is done, Archaeologist (bonus rewards from brushing) may roll a second reward into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.25, 0.4, 0.6` | Chance each brush stroke counts double at levels 1, 2 and 3. |
| `secondRollByLevel` | `0.2, 0.35, 0.5` | Chance of a second Archaeologist roll when a block is done at levels 1, 2 and 3. |

### Mapped Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mapped Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-mapped-ground.6a9507ca18c2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Explorer's Luck, while Surface Skate makes you slide (sprinting keeps your speed on the ground), you also move faster in any biome you have visited before.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra speed while skating on mapped ground at levels 1, 2 and 3, as a share. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Kinetics leading Enchanting makes the **Runic Meteor**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#discovery "Wayfaring Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#excavation "Earthen Meteor")

**Torn Folio**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Torn Folio" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio.f644246b01f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Torn Folio" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-torn-folio.611e5c442444-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Borrowed Weight**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Weight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight.8db8c27de382-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Weight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-borrowed-weight.d1eb0a931e7d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spell Splash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spell Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash.c13eda05a1a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spell Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-spell-splash.d72abef7e20b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Enchant Breaker

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Enchant Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-enchant-breaker.3b6cfce65e7a-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Comet, a mace smash (a mace hit while falling) on a mob strips the highest enchantment from each armor piece it wears for a while. From level 3, killing it before they return may drop one of them as an enchanted book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `offTicksByLevel` | `80, 140, 200` | Time the enchantments stay off at levels 1, 2 and 3, in ticks. |
| `bookChanceByLevel` | `0, 0, 0.25` | Chance a kill in that time drops one of them as a book at levels 1, 2 and 3. |

### Long Arm Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Arm Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-long-arm-study.c877e9a65338-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Right-click the air with a spear while looking at an enchanting table or anvil beyond your normal reach to open it from where you stand. Needs Lancer, and a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 8, 10` | Reach to the table or anvil at levels 1, 2 and 3, in blocks. |

### Running Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-running-edge.1d9c5af10d69-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Lancer, a spear hit while you sprint at full speed multiplies the extra damage your spear's Sharpness and Impaling add. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `scaleByLevel` | `1.25, 1.5, 1.75` | How many times as strong the spear's enchantments hit at top speed at levels 1, 2 and 3. |
| `topSpeed` | `0.26` | Run speed that counts as top speed, in blocks per tick. |

## Excavation {#excavation .pt-4 .pt-md-0}

Kinetics leading Excavation makes the **Earthen Meteor**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#enchanting "Runic Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#golemancy "Clockwork Meteor")

**Mole Strike**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mole Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike.7d0d92a47040-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mole Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-mole-strike.a882b53dd756-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Fault Line**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fault Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line.01dcc131364d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fault Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-fault-line.b7a530373778-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Earthen Mantle**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Mantle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle.b86c86f6f0d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthen Mantle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-earthen-mantle.5d94226c94ff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Crater Smash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Crater Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-crater-smash.97e34a29cc6e-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s.

Passive: a mace smash (a mace hit while falling) landed while you stand on soft ground (dirt, grass, sand, gravel, clay, mud, snow) digs out the soft blocks in a square under you, which drop as if dug. Each block dug throws a clod at a nearby mob, up to a cap, that damages it and knocks it back a little.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Crater width at levels 1, 2 and 3, in blocks. |
| `clodsByLevel` | `1, 2, 3` | Most clods flung at levels 1, 2 and 3; never more than the blocks broken. |
| `clodDamage` | `3` | Damage each clod deals. |
| `clodRange` | `8` | Reach of the clods from the crater, in blocks. |

### Kicked Dust

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kicked Dust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-kicked-dust.5eaa12528c30-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Comet, a mace smash (a mace hit while falling) from a few blocks up that lands while you stand on soft ground (dirt, grass, sand, gravel, clay, mud, snow) throws up dust that gives Blindness to the mobs and players around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 40, 60` | Blindness length at levels 1, 2 and 3, in ticks. |
| `radius` | `4` | Reach of the dust around you, in blocks; matches Windburst's throw. |
| `minFallDistance` | `3` | Least fall distance for the smash to throw dust, in blocks. |

### Sandbag Brace

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Sandbag Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-sandbag-brace.430d11569a4e-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mace smash (a mace hit while falling) landed on soft ground (dirt, grass, sand, gravel, clay, mud, snow) stretches Quake Guard's brace to a multiple of its length. The brace is armor toughness and knockback resistance after a smash, and while it lasts you take no knockback at all.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `1.5, 2, 2.5` | How many times as long the brace lasts at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Kinetics leading Golemancy makes the **Clockwork Meteor**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#excavation "Earthen Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#herbalism "Verdant Meteor")

**Bulwark Call**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call.71d7a9c14eaf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-bulwark-call.ed6632dec003-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Lance Rally

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lance Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally.03d94e3100df-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lance Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally.9f6459da5804-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s.

Passive: with Lancer, a spear hit while you sprint at full speed sends your golems near you after the target for a few seconds. Each golem's first hit on it deals bonus damage based on how fast you were running. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRangeByLevel` | `8, 12, 16` | Reach to your golems at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of your speed bonus each golem's first hit carries at levels 1, 2 and 3. |
| `fullSpeed` | `0.26` | Least run speed for the rally, in blocks per tick. |
| `speedFactor` | `2` | Speed bonus per block per tick of run speed, as Charge Lance counts it. |
| `bonusCap` | `1.25` | Most speed bonus, as a share of damage. |
| `commandMillis` | `6000` | Time the golems stay on the target and the bonus waits, in milliseconds. |

### Golem Anchor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/2-golem-anchor.77db6c1cfaa4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak with a mace or spear in your main hand and one of your golems stands right beside you, you take no knockback at all.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRangeByLevel` | `2, 3, 4` | Reach to the golem at levels 1, 2 and 3, in blocks. |
| `resistance` | `1` | Knockback resistance added while anchored. |

### Golem Catapult

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Catapult" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult.b17b5d1b4e20-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Catapult" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/3-golem-catapult.9a5812b88883-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Comet, a mace smash (a mace hit while falling) from a few blocks up throws your golems near you toward the nearest mob or player each one can reach. A golem that lands next to its target deals it a share of the smash's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Golems thrown at levels 1, 2 and 3. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of the smash a landing golem deals at levels 1, 2 and 3. |
| `radius` | `5` | Reach of the burst to your golems, in blocks; matches Windburst. |
| `throwRange` | `10` | Reach from each golem to the creature it is thrown at, in blocks. |
| `minFallDistance` | `3` | Least fall distance for Windburst to throw golems, in blocks. |
| `maxLaunch` | `1.4` | Fastest throw speed, in blocks per tick. |
| `lift` | `0.5` | Upward speed of a throw, in blocks per tick. |
| `landingTicks` | `15` | Ticks after the throw that the landing is checked. |
| `landingReach` | `2.5` | How close the golem must land to the creature, in blocks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Kinetics leading Herbalism makes the **Verdant Meteor**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#golemancy "Clockwork Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#hunter "Feral Meteor")

**Threshing Wind**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Threshing Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind.7ec07569856f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Threshing Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-threshing-wind.235d82f39a70-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bramble Crater**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater.3bfe2867d8e3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-bramble-crater.c71cf2af1f04-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hearty Blow**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hearty Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/2-hearty-blow.1c977d4276dd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Seeding Smash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Seeding Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-seeding-smash.cd7dec82884a-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s.

Passive: a mace smash (a mace hit while falling) landed on grass, dirt or farmland grows every crop in a circle around you by a stage or more, and plants seeds from your inventory on the empty farmland in that circle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 6` | Reach of the bloom at levels 1, 2 and 3, in blocks. |
| `stagesByLevel` | `1, 1, 2` | Growth stages each crop gains at levels 1, 2 and 3. |

### Aerial Sowing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aerial Sowing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/2-aerial-sowing.473d6c89bbde-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hang in midair with Terminal Toggle (sneak in midair to switch between a dive and a slow, drifting fall), seeds from your inventory plant the empty farmland straight below you, a few each second as you drift across a field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seedsPerSecondByLevel` | `1, 2, 3` | Seeds planted each second at levels 1, 2 and 3. |

### Bramble Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-bramble-shove.c7c4c781209a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s.

Passive: while you hold a spear, a mob or player that hits you from close by (inside Dead Zone's shove range) gets sweet berry bushes sprouting around it on grass or dirt, slowing and pricking it until they vanish a few seconds later. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bushesByLevel` | `1, 2, 3` | Bushes that sprout at levels 1, 2 and 3. |
| `lastTicksByLevel` | `60, 100, 160` | Time the bushes last at levels 1, 2 and 3, in ticks. |
| `landingTicks` | `10` | Ticks after the shove that the bushes sprout, where the creature lands. |

## Hunter {#hunter .pt-4 .pt-md-0}

Kinetics leading Hunter makes the **Feral Meteor**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#herbalism "Verdant Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#nether "Infernal Meteor")

**Staked Snare**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Staked Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare.6ed815910377-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Staked Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-staked-snare.177351645e5e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Brought to Bay**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brought to Bay" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay.fb27a499564b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brought to Bay" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-brought-to-bay.9cc2cbe28c10-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pounce**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce.d64b96ac27d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-pounce.1a1b91ddaa44-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Hunting Smash

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Hunting Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-hunting-smash.3f11eca705c2-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mace smash (a mace hit while falling) marks its target as prey for a few seconds, and with Comet it also marks every mob and player near you. With Apex Predator, your next melee hit on a marked target deals bonus damage, like extra Apex Predator stacks (bonus damage from hits in a row).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Extra Predator Focus stacks the next hit counts at levels 1, 2 and 3. |
| `perStackBonus` | `0.07` | Damage each extra stack adds, as a share; matches Predator Focus. |
| `markMillis` | `10000` | Time a mark lasts, in milliseconds. |
| `waveRadius` | `4` | Reach of Comet's wave for marking, in blocks. |

### Desperate Zone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Desperate Zone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-desperate-zone.a9f8489a5fb7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

Passive: Dead Zone's shove (while you hold a spear, a mob or player that hits you from close by is pushed away) reaches farther the more health you are missing, up to its full extra reach when you are nearly dead. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRangeByLevel` | `1, 1.5, 2` | Extra Dead Zone reach at levels 1, 2 and 3 when you are nearly dead, in blocks. |

### Coiled Frame

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Coiled Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-coiled-frame.0b22a4ae4c69-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Blood Frenzy, each hit you take while in Heavy Frame's stance (sneak with a mace or spear in your main hand to resist knockback) is stored, up to a cap. Your next mace smash (a mace hit while falling) spends them all and deals extra damage for each stored hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `storedHitsByLevel` | `1, 2, 3` | Most hits stored at levels 1, 2 and 3. |
| `damagePerHit` | `2` | Damage each stored hit adds to the smash. |

## Nether {#nether .pt-4 .pt-md-0}

Kinetics leading Nether makes the **Infernal Meteor**. [Swap lead to Nether](/adapt/mutation-abilities/nether#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#hunter "Feral Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#pickaxes "Deep Meteor")

**Soulfire Brand**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulfire Brand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand.64b576dcab52-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulfire Brand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-soulfire-brand.4159cedfb658-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Withering Crater**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater.858be5289f0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Crater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-withering-crater.7b4e230b9a70-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Blast Rider**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider.9045752dccb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Rider" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-blast-rider.d92b6316d3be-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Hot Landing

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Hot Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-hot-landing.6943b7eeef9d-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Comet, a mace smash (a mace hit while falling) over Nether ground such as netherrack, basalt, blackstone or magma lights a ring of fire around the impact and sets every mob and player near you burning. With Hellwalker, the fire on you is put out right away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ringRadiusByLevel` | `2, 3, 4` | Fire ring radius at levels 1, 2 and 3, in blocks. |
| `burnTicksByLevel` | `40, 60, 80` | Burn time on thrown mobs at levels 1, 2 and 3, in ticks. |
| `burstRadius` | `5` | Reach of the burst that sets mobs burning, in blocks; matches Windburst. |

### Burning Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-burning-lance.527a84bd464e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Lancer, a spear hit while you run and are on fire sets the target burning. With Brimstone, that hit also deals extra damage. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnTicksByLevel` | `60, 80, 100` | Burn time on the target at levels 1, 2 and 3, in ticks. |
| `magmaBonus` | `0.2` | Extra damage with Magma Skin, as a share. |
| `minSpeed` | `0.18` | Least run speed for the hit, in blocks per tick; as Charge Lance counts it. |

### Quake Shelter

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Quake Shelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-quake-shelter.35de3b126f5c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Brimstone, while Quake Guard's brace is on (knockback resistance and armor toughness for a moment after each mace smash), you take less damage from explosions, fireballs, wither skulls and fireworks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.15, 0.25, 0.35` | Share of blast damage cut during the brace at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Kinetics leading Pickaxes makes the **Deep Meteor**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#nether "Infernal Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#ranged "Far-Sighted Meteor")

**Drill Lance**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drill Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance.21855137046b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Drill Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-drill-lance.c711ffcbdef9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Struck Rock**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Struck Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock.b399a7cfcf7e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Struck Rock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-struck-rock.54a7b25135aa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Shed Stone**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shed Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone.a7963b6291de-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shed Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-shed-stone.18b52cc638c2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Lunge Bore

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Lunge Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-lunge-bore.912714018a76-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you jab with a spear enchanted with Lunge while a pickaxe is in your hotbar, you cut a tunnel two blocks tall straight ahead through stone, deepslate, netherrack and ores that pickaxe can mine. Blocks drop as if mined with it, and each one costs it durability. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `2, 3, 4` | Tunnel length at levels 1, 2 and 3, in blocks. |
| `wearPerBlock` | `1` | Pickaxe durability spent per block cut. |

### Stone Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-stone-frame.310cc3d874c0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: in Heavy Frame's stance, you sneak with a mace or spear in your main hand to resist knockback. With Eternal Pick, entering it while you have Resistance keeps that Resistance on you at the same level for as long as you hold the stance, up to a time cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `200, 400, 600` | Longest the Resistance is held while braced at levels 1, 2 and 3, in ticks. |

### Spear Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spear Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-spear-chisel.107063ab309b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Left-click natural ore with a spear to chisel it beyond normal reach. The first pickaxe in your hotbar takes the wear. You need Lancer, Motherlode and a game version with spears. All chisel abilities and players share [one bonus per natural ore](/adapt/25-skill-pickaxes). A miss can still break the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `2, 3, 4` | Reach past arm's length at levels 1, 2 and 3, in blocks. |
| `dropChance` | `0.3` | Chance each chisel knocks loose an extra ore. |
| `wearPerChisel` | `3` | Durability taken from the hotbar pickaxe per chisel. |

## Ranged {#ranged .pt-4 .pt-md-0}

Kinetics leading Ranged makes the **Far-Sighted Meteor**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#pickaxes "Deep Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#rift "Rifted Meteor")

**Sky Juggle**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sky Juggle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle.6a25ec2e9226-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sky Juggle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-sky-juggle.974cfeebe313-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Tether Shot**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tether Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot.84f8bf24d22e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tether Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-tether-shot.5d4e51390042-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Smash Volley**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smash Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley.3b7307fa1270-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smash Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-smash-volley.6a68402e8eac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Quiver Quake

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Quiver Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-quiver-quake.62c46c2da17e-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mace smash (a mace hit while falling) pulls the arrows stuck in blocks around you back out and fires each one at the nearest mob or player you can hurt, up to a cap. They fly as your arrows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach to the stuck arrows at levels 1, 2 and 3, in blocks. |
| `arrowsByLevel` | `4, 8, 12` | Most arrows thrown at levels 1, 2 and 3. |
| `aimRange` | `8` | Extra reach from the arrows to the mobs they fly at, in blocks. |
| `speed` | `1.6` | Speed of a thrown arrow, in blocks per tick. |
| `damage` | `2` | Base damage of a thrown arrow. |

### Driven Shafts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Driven Shafts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-driven-shafts.95ea8700f8b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each of your arrows that hits a target is counted for a while, up to a cap. With Lancer, a spear hit on that target from a few blocks away cashes them in, dealing extra damage for each counted arrow. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerArrowByLevel` | `1, 1.5, 2` | Damage each stuck arrow adds at levels 1, 2 and 3. |
| `maxArrows` | `5` | Most stuck arrows that count. |
| `stuckMillis` | `30000` | Time a hit arrow still counts as stuck, in milliseconds. |

### Braced Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-braced-draw.7a89d6073b14-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Stormshot, arrows, snowballs and eggs you shoot while in Heavy Frame's stance (sneak with a mace or spear in your main hand to resist knockback) fly a little faster. Hold the mace in your main hand and the bow or crossbow in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `penaltyCutByLevel` | `0.5, 0.75, 1` | Share of Heavy Draw's speed penalty taken away at levels 1, 2 and 3. |
| `unslowedShare` | `0.5` | Share of the penalty given as extra speed when the shot was not slowed, as under Stormshot. |

## Rift {#rift .pt-4 .pt-md-0}

Kinetics leading Rift makes the **Rifted Meteor**. [Swap lead to Rift](/adapt/mutation-abilities/rift#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#ranged "Far-Sighted Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#seaborne "Tidal Meteor")

**Void Shove**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove.3f281f140913-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-void-shove.f4e55a723d6d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Blink Smash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash.fe6209e4bb6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-blink-smash.ea787b7c8a43-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Carried Fall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carried Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-carried-fall.7c680539624b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you teleport with an ender pearl or Phase Step's blink while falling, the distance you had already fallen carries over, up to a cap, so a mace smash (a mace hit while falling) after it hits as if you fell the whole way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryBlocksByLevel` | `10, 20, 30` | Most fall distance carried at levels 1, 2 and 3, in blocks. |
| `minimumCarry` | `1` | Least fall distance worth carrying, in blocks. |
| `blinkReach` | `32` | Longest plugin teleport that counts as a Rift Blink, in blocks. |

### Soft Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-soft-pearl.9e40a5926dcb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Featherweight, the damage an ender pearl deals you when it teleports you is cut by a share, wherever you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.4, 0.6, 0.8` | Share of ender pearl damage cut at levels 1, 2 and 3. |

### Phase Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge.68cc45f3e2fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phase Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge.ac1e25cc15b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3.

Passive: when you jab with a spear enchanted with Lunge at a mob or player beyond your reach, you blink to just in front of it if there is room to stand. With Lancer, your next spear hit on it soon after deals bonus damage, more the farther you blinked. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 8, 10` | Farthest mob the lunge blinks to at levels 1, 2 and 3, in blocks. |
| `reach` | `3.5` | Distance a mob must be beyond to blink, in blocks. |
| `standOff` | `1` | Gap left in front of the mob after the blink, in blocks. |
| `creditTicks` | `8` | Ticks the blink counts as for Charge Lance's speed. |
| `speedFactor` | `2` | Speed bonus per block per tick, as Charge Lance counts it. |
| `bonusCap` | `1.25` | Most speed bonus, as a share of damage. |
| `creditMillis` | `1500` | Time the speed credit waits for the hit, in milliseconds. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Kinetics leading Seaborne makes the **Tidal Meteor**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#rift "Rifted Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#stealth "Silent Meteor")

### Depth Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Depth Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge.6864d9eebfa9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Depth Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/1-depth-charge.deb1e8ce136e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak while swimming down with a mace to sink fast. A mace hit after sinking a few blocks counts as a smash (a mace hit while falling) with the depth as its fall, and any smash underwater throws every mob and player around you away in a wide burst. Needs Comet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusScaleByLevel` | `1.15, 1.3, 1.5` | How many times as wide the underwater burst is at levels 1, 2 and 3. |
| `burstRadius` | `4` | Burst reach before scaling, in blocks; Windburst's reach. |
| `force` | `1` | Push of the underwater burst. |
| `diveSpeed` | `0.6` | Downward speed a dive keeps in water, in blocks per tick. |

### Water Skim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Water Skim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim.9a0d833b8cbc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Water Skim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim.ed6bbfae8277-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 15 s, 12 s, 8 s at levels 1, 2 and 3.

Sprint off land onto water to skim across the surface for a few seconds instead of sinking, as long as you keep sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skimTicksByLevel` | `40, 60, 80` | Time you skim at levels 1, 2 and 3, in ticks. |
| `glide` | `1.02` | Share of your speed kept each step while skimming. |

### Thunder Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash.77839cedd174-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thunder Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash.15b9be628b92-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Passive: with Maelstrom, a mace smash (a mace hit while falling) while you are in water or rain calls lightning down on its target, dealing extra damage to it alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damage` | `6` | Lightning damage on the target. |

## Stealth {#stealth .pt-4 .pt-md-0}

Kinetics leading Stealth makes the **Silent Meteor**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#seaborne "Tidal Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#swords "Bladed Meteor")

### Shadow Drop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop.d6ae7699ea38-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop.d4c3e8291149-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Death Mark, a mace smash (a mace hit while falling) on a mob that is not targeting you deals bonus damage, a share of what a sneak attack would add.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Assassinate's multiplier the smash adds at levels 1, 2 and 3. |
| `assassinateMultiplier` | `1.7` | Assassinate's damage multiplier this draws on; its first level by default. |

### Lunge Shade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lunge Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade.c0100e8c3772-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lunge Shade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/2-lunge-shade.0616385821b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

With Phantom Decoy, jab with a spear enchanted with Lunge. A moving double stays at the start of your lunge. Nearby mobs that were chasing you turn toward it and cannot target you again for a few seconds. Your standing Phantom Decoy remains available for a swap. This ability requires a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `40, 60, 80` | Time the mobs chase the shadow at levels 1, 2 and 3, in ticks. |
| `radius` | `10` | Reach of the shadow around where the lunge began, in blocks. |

### Pocket Hush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Hush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush.f251d5689e98-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Hush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush.e54e5c11a750-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: in Pocket form (sneak and press swap hands while looking down), mobs only notice and target you from a shorter distance, unless you attack them first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterByLevel` | `0.3, 0.45, 0.6` | How much shorter mobs notice you from at levels 1, 2 and 3, as a share of their follow range. |

## Swords {#swords .pt-4 .pt-md-0}

Kinetics leading Swords makes the **Bladed Meteor**. [Swap lead to Swords](/adapt/mutation-abilities/swords#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#stealth "Silent Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#taming "Wild Meteor")

### Running Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/1-running-wound.ae3aaffcea72-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Lancer and Witherblade, a spear hit while you run makes the target bleed (magic damage each second that ignores armor) for a few seconds, longer the faster you ran. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `jogSecondsByLevel` | `1, 2, 3` | Bleed seconds at a jog at levels 1, 2 and 3. |
| `fullSecondsByLevel` | `3, 4, 5` | Bleed seconds at full charge at levels 1, 2 and 3. |
| `damagePerSecond` | `1` | Damage the bleed deals each second. |
| `jogSpeed` | `0.18` | Run speed that counts as a jog, in blocks per tick. |
| `fullSpeed` | `0.3` | Run speed that counts as a full charge, in blocks per tick. |

### Anvil to Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anvil to Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade.7c14ca540836-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anvil to Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade.ec206bc104da-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

Passive: with Duelist's Verdict, your first sword hit within a moment of landing a mace smash (a mace hit while falling) deals extra damage, whatever the target's health. Swap to a sword fast to use it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | Time after the smash the sword hit still counts at levels 1, 2 and 3, in milliseconds. |
| `bonus` | `0.3` | Executioner's Edge bonus the hit gets, as a share of its damage. |

### Pinned Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinned Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride.761361fb46ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pinned Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride.5541fb92bf78-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Lancer, a spear hit from a few blocks away hamstrings the target for a few seconds: a player cannot sprint, and a mob moves slower. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `40, 60, 80` | Hamstring length at levels 1, 2 and 3, in ticks. |
| `mobSlow` | `0.3` | Speed a hamstrung mob loses, as a share, since mobs do not sprint. |

## Taming {#taming .pt-4 .pt-md-0}

Kinetics leading Taming makes the **Wild Meteor**. [Swap lead to Taming](/adapt/mutation-abilities/taming#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#swords "Bladed Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#tragoul "Sanguine Meteor")

### Pack Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch.ca573c8543c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch.15672549ea58-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Passive: a mace smash (a mace hit while falling) throws your pets near you toward the nearest mob or player you can hurt. From level 2, each thrown pet lands with a gust that knocks back the targets around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 3` | Pets thrown at levels 1, 2 and 3. |
| `petRange` | `6` | Reach to your pets, in blocks. |
| `enemyRange` | `12` | Reach to the enemy pets are thrown at, in blocks. |
| `maxLaunch` | `1.4` | Fastest throw speed, in blocks per tick. |
| `lift` | `0.45` | Upward speed of a throw, in blocks per tick. |
| `burstDelayTicks` | `12` | Ticks after the throw that the landing burst goes off. |
| `burstRadius` | `2.5` | Reach of the landing burst, in blocks. |
| `burstForce` | `0.6` | Push of the landing burst. |

### Mounted Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mounted Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge.6f838fd0e6e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mounted Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/2-mounted-lunge.8fc1a954d194-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Swing a spear enchanted with Lunge while riding a mount you tamed to dash the mount forward the way you look. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dashBlocksByLevel` | `4, 6, 8` | Dash length at levels 1, 2 and 3, in blocks. |

### Pack Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace.073d0442c4d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace.298f27727d16-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each mace smash (a mace hit while falling) also gives your pets near you a share of Quake Guard's brace (knockback resistance and armor toughness for a moment after a smash).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Reach to your pets at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the brace your pets get at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Kinetics leading TragOul makes the **Sanguine Meteor**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#taming "Wild Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#unarmed "Iron-Fisted Meteor")

### Grave Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash.bce4e6cbc32f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/1-grave-smash.c339a3c4dabe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a target you mace smash (a mace hit while falling) may drop a bone globe only you can pick up, which gives you random buffs like Bone Harvest's globes. With Plague Nova, a smash from high up that kills a mob widens that mob's blood nova, hitting hostile mobs just past its usual edge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `globeChanceByLevel` | `0.3, 0.5, 0.7` | Chance a smashed mob drops a bone globe at levels 1, 2 and 3. |
| `blastScaleByLevel` | `1.25, 1.5, 2` | How many times as wide as your corpse blast or nova the blast reaches at levels 1, 2 and 3. |
| `blastFallDistance` | `8` | Least fall distance for a smash kill to blast, in blocks. |
| `blastDamage` | `4` | Damage the blast deals to each hostile mob past the edge of your corpse blast or nova. |
| `globeLifeTicks` | `200` | Ticks a dropped globe lasts. |

### Lance Drain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lance Drain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain.d513854906be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lance Drain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain.115a3f34885b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

Passive: with Lancer, a spear hit while you run, when you are missing health, deals extra damage and heals you by the same amount, more the faster you ran. Needs a game version with spears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1, 1.5, 2` | Health drained at full speed at levels 1, 2 and 3. |
| `minSpeed` | `0.18` | Least run speed for any drain, in blocks per tick. |
| `fullSpeed` | `0.3` | Run speed that drains the full amount, in blocks per tick. |

### Braced Marrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow.a2a19f96ba82-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Braced Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow.45d9e2a24a06-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: after a mace smash (a mace hit while falling), while Quake Guard's brace is on, a bone that Deathless uses to absorb a hit is given back, up to a cap per smash. The brace gives knockback resistance and armor toughness for a moment after each smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freeAbsorbsByLevel` | `1, 1, 2` | Free Marrow Armor absorbs per brace at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Kinetics leading Unarmed makes the **Iron-Fisted Meteor**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#kinetics)

[← Previous](/adapt/mutation-abilities/kinetics#tragoul "Sanguine Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#agility "Fleet Ashwalker")

### Titan Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Titan Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip.ed5f41c3ed69-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Titan Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip.001c7ac7d111-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: in Titan form (sneak and press swap hands while looking up), a mob or player you throw with Seismic Throw (sneak and punch it bare-handed, then punch again or stop sneaking) flies farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hurlByLevel` | `1.25, 1.5, 2` | How many times as far the hurl flies at levels 1, 2 and 3. |

### Small Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Small Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists.86e83b7adce7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Small Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists.c13e92082503-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: in Pocket form (sneak and press swap hands while looking down), your Unbroken Combo (stacks from hits in a row without a weapon) waits longer between hits before it ends, so you can dart in and out without losing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graceByLevel` | `1.5, 1.75, 2` | How many times as long the combo grace lasts at levels 1, 2 and 3. |

### Air Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch.3e6de5ebcc0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Air Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch.706680351f98-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After a mace smash (a mace hit while falling) from a few blocks up, left-click the air within a moment at a mob or player that was near the impact to yank it toward you from beyond arm's reach. Needs Comet and Seismic Throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 5, 6` | Reach of the catch at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `2000` | Time after the burst that thrown mobs can be caught, in milliseconds. |
| `burstRadius` | `5` | Reach of the burst that marks thrown mobs, in blocks; matches Windburst. |
| `minFallDistance` | `3` | Least fall distance for Windburst to throw, in blocks. |
| `pull` | `0.9` | Speed the caught mob is pulled to you at, in blocks per tick. |

## Fuel

An upgrade that overcharges with Kinetics's Fuel takes your fall height and 2 points of hunger (the landing is cancelled). The settings are in `adaptations/adapt/kinetics/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `minFallDistance` | `2` | Fall distance needed before it can be spent, in blocks. |
| `hunger` | `2` | Hunger points taken per use. |

## See also

[← Hunter](/adapt/mutation-abilities/hunter) · [All mutations](/adapt/mutation-abilities) · [Nether →](/adapt/mutation-abilities/nether)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Kinetics upgrades](/adapt/upgrades/kinetics). Skill: [Kinetics](/adapt/23-skill-kinetics).
