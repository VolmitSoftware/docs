---
title: "Mutation Abilities - Kinetics"
description: "The abilities of every mutation Kinetics leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Kinetics leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Kinetics is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/kinetics/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/kinetics/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Kinetics leading Agility makes the Fleet Meteor.

### Momentum Bank

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Run speed you carry into a mace dive is banked: Comet's shockwave grows with it, up to 50% stronger, and you land keeping that speed.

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

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A mace smash started from a Wall Jump release adds the height you were latched at to the smash, so a short wall gives a full slam.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusBlocksByLevel` | `3, 5, 7` | Most fall distance added to the smash at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `4000` | Time after the wall release in which a smash still counts, in milliseconds. |

### Braced Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-agility/3-braced-sprint.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Armor-Up's armor steadies you while a mace or spear is in your hand: each point of it adds knockback resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perArmorByLevel` | `0.03, 0.04, 0.05` | Knockback resistance per point of Armor-Up armor at levels 1, 2 and 3. |
| `capByLevel` | `0.3, 0.45, 0.6` | Most knockback resistance this gives at levels 1, 2 and 3. |

## Architect

Kinetics leading Architect makes the Stonewrought Meteor.

### Shrapnel Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shrapnel Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/1-shrapnel-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mace smash past Windburst's height throws blocks from your off hand stack at the mobs around you as Brickbats, each hitting harder the farther you fell.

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
<video aria-label="First-person demonstration of Stepping Hop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/2-stepping-hop.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

At the top of a Moon Jump sneak hop, a Scaffolder block appears under your feet from the stack you hold, so you can climb a few hops into the air. The blocks expire and come back as scaffolds do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 5, 8` | Most blocks per climb at levels 1, 2 and 3. |
| `peakTicks` | `8` | Ticks after the hop that the block appears, near the peak. |
| `lifeTicks` | `100` | Ticks a stepping block lasts before it comes back to you. |

### Wall Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-architect/3-wall-shove.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s.

A Dead Zone shove that drives an attacker into a wall you built makes it hit the wall hard: it takes damage and is slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Damage the slam deals at levels 1, 2 and 3. |
| `slowTicksByLevel` | `10, 15, 20` | Slowness after the slam at levels 1, 2 and 3, in ticks. |

## Axes

Kinetics leading Axes makes the Cleaving Meteor.

### Splitting Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/1-splitting-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mace smash with an axe in your off hand throws targets along your facing instead of in a ring. Every target it throws takes Sunder stacks, and a raised shield is broken.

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
<video aria-label="First-person demonstration of Timber Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/2-timber-quake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Smashing down beside a tree with a mace shakes it apart. Logs break as if chopped and fall into your inventory, and loose leaves come down with them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `8, 16, 24` | Most logs shaken loose at levels 1, 2 and 3. |
| `leavesPerLog` | `2` | Most leaves brought down per log felled. |

### Pinning Sunder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinning Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-axes/3-pinning-sunder.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With an axe in your off hand, a spear hit that pins with Impale Pin also cracks armor as an axe would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Sunder stacks from pins at levels 1, 2 and 3. |
| `shredPerStack` | `1.5` | Armor taken per Sunder stack. |
| `toughnessRatio` | `0.5` | Toughness taken per stack, as a share of the armor taken. |
| `sunderTicks` | `120` | Time the sundered armor stays off, in ticks. |

## Blocking

Kinetics leading Blocking makes the Shielded Meteor.

### Shield Comet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Comet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/1-shield-comet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Dive with Meteor Cadence holding a shield and you land shield first: the smash target takes part of a Bulwark Bash and everything around you is slowed. That landing hurts you less.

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

Second slot. No cooldown.

Running at a target with a spear behind a shield, raised or held in your off hand while you charge the spear, no longer costs you Charge Lance's speed. From level 2, arrows from the front glance off while you charge.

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
<video aria-label="First-person demonstration of Dead Zone Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-blocking/3-dead-zone-guard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each attacker Dead Zone shoves away counts as a blocked hit, adding a guard stack you spend to throw back part of the next hit that gets through.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most guard stacks held at levels 1, 2 and 3. |
| `reflectShare` | `0.3` | Share of the hit a stack throws back at the attacker. |
| `shoveCooldownMillis` | `3000` | Least time between shoves that add a stack, in milliseconds; matches Dead Zone's shove cooldown. |

## Brewing

Kinetics leading Brewing makes the Distilled Meteor.

### Brewed Impact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Impact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/1-brewed-impact.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Speed from a Swiftness potion counts toward Charge Lance's spear bonus, and Jump Boost adds height to your mace smashes.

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
<video aria-label="First-person demonstration of Tipped Spear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/2-tipped-spear.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

A spear hit inside Impale Pin's band applies the effect of a tipped arrow from your inventory, using up the arrow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `effectTicksByLevel` | `60, 100, 160` | Effect length at levels 1, 2 and 3, in ticks. |

### Driven In

<div class="adapt-demo">
<video aria-label="First-person demonstration of Driven In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-brewing/3-driven-in.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

Smash a mob carrying a harmful effect and the effect is driven deeper, doubling its remaining time up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mostAddedTicksByLevel` | `200, 300, 400` | Most time added to each effect at levels 1, 2 and 3, in ticks. |

## Chronos

Kinetics leading Chronos makes the Timeless Meteor.

### Pinned in Time

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinned in Time" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/1-pinned-in-time.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

An Impale Pin spear hit freezes the target. Damage it takes while frozen is held back and lands all at once when it thaws.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freezeTicksByLevel` | `10, 20, 30` | Freeze length at levels 1, 2 and 3, in ticks. |
| `releaseBonusByLevel` | `0, 0.1, 0.2` | Extra share of the held damage dealt on release at levels 1, 2 and 3. |

### Braced Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/2-braced-debt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While Heavy Frame braces you, Borrowed Time pushes more of each hit into later payments.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferralByLevel` | `1.25, 1.5, 2` | How many times Borrowed Time's share is deferred at levels 1, 2 and 3. |
| `maxShare` | `0.8` | Most of a hit that can be deferred in all. |
| `pulses` | `3` | Payments the extra deferral is paid back in. |
| `pulseTicks` | `20` | Ticks between payments. |

### Recoiled Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoiled Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-chronos/3-recoiled-charge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

After a Charge Lance hit, a clock click takes you back to where the charge began, so you can run the same line again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `2000, 3000, 4000` | Time after the hit the clock still works at levels 1, 2 and 3, in milliseconds. |
| `minSpeed` | `0.18` | Run speed that counts as a charge, in blocks per tick; as Charge Lance counts it. |

## Crafting

Kinetics leading Crafting makes the Forged Meteor.

### Scrap Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/1-scrap-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When Breachwright strips armor from a mob that wears it, a piece can break off and fall apart into part of its materials, as Deconstruction would give.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.75` | Chance per smash a piece breaks off at levels 1, 2 and 3. |
| `yieldByLevel` | `0.25, 0.4, 0.5` | Share of the piece's materials dropped at levels 1, 2 and 3. |

### Sweep Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sweep Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-crafting/2-sweep-lunge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A spear lunge scoops up dropped items along its path. From level 2, full stacks you carry are packed with Compactor when the dash ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `1, 1.5, 2` | Pickup reach either side of you at levels 1, 2 and 3, in blocks. |
| `sweepTicks` | `8` | Ticks the sweep keeps picking up after the lunge starts. |

### Forged Footing

Third slot. No cooldown.

Armor you crafted yourself steadies you when you fight with a mace or spear, adding knockback resistance for each piece worn.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perPieceByLevel` | `0.04, 0.06, 0.08` | Knockback resistance per crafted piece worn at levels 1, 2 and 3. |

## Discovery

Kinetics leading Discovery makes the Wayfaring Meteor.

### Seismic Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seismic Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/1-seismic-survey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mace smash on the ground shows you the ores, chests and spawners buried below the impact.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `6, 9, 12` | Depth searched below the impact at levels 1, 2 and 3, in blocks. |
| `showTicksByLevel` | `60, 80, 100` | Time the finds stay shown at levels 1, 2 and 3, in ticks. |
| `radius` | `2` | Sideways reach of the search around the impact, in blocks. |
| `maxShown` | `24` | Most finds shown per smash. |

### Pocket Brushing

Second slot. No cooldown.

In Mass Shift's Pocket form, you brush suspicious sand and gravel faster and Archaeologist can roll twice.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.25, 0.4, 0.6` | Chance each brush stroke counts double at levels 1, 2 and 3. |
| `secondRollByLevel` | `0.2, 0.35, 0.5` | Chance of a second Archaeologist roll when a block is done at levels 1, 2 and 3. |

### Mapped Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mapped Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-discovery/3-mapped-ground.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Surface Skate glides faster in biomes your Trailblazer has already logged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra speed while skating on mapped ground at levels 1, 2 and 3, as a share. |

## Enchanting

Kinetics leading Enchanting makes the Runic Meteor.

### Enchant Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchant Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/1-enchant-breaker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A landed mace smash shuts off the highest enchantment on each piece of a mob's armor for a while. At level 3, a kill in that time can drop one of them as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `offTicksByLevel` | `80, 140, 200` | Time the enchantments stay off at levels 1, 2 and 3, in ticks. |
| `bookChanceByLevel` | `0, 0, 0.25` | Chance a kill in that time drops one of them as a book at levels 1, 2 and 3. |

### Long Arm Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Arm Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/2-long-arm-study.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

With a spear in your main hand, Phalanx Reach lets you use enchanting tables and anvils from farther away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 8, 10` | Reach to the table or anvil at levels 1, 2 and 3, in blocks. |

### Running Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-enchanting/3-running-edge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Charge Lance's speed bonus also raises the Sharpness and Impaling on your spear while you are at top speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `scaleByLevel` | `1.25, 1.5, 1.75` | How many times as strong the spear's enchantments hit at top speed at levels 1, 2 and 3. |
| `topSpeed` | `0.26` | Run speed that counts as top speed, in blocks per tick. |

## Excavation

Kinetics leading Excavation makes the Earthen Meteor.

### Crater Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crater Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/1-crater-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s.

A mace smash on dirt, sand, gravel, clay or mud blows out a crater, and the blocks fly as clods at nearby mobs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Crater width at levels 1, 2 and 3, in blocks. |
| `clodsByLevel` | `1, 2, 3` | Most clods flung at levels 1, 2 and 3; never more than the blocks broken. |
| `clodDamage` | `3` | Damage each clod deals. |
| `clodRange` | `8` | Reach of the clods from the crater, in blocks. |

### Kicked Dust

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kicked Dust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/2-kicked-dust.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Windburst on dirt, sand or gravel throws up dust that blinds the mobs it throws.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 40, 60` | Blindness length at levels 1, 2 and 3, in ticks. |
| `radius` | `4` | Reach of the dust around you, in blocks; matches Windburst's throw. |
| `minFallDistance` | `3` | Least fall distance for the smash to throw dust, in blocks. |

### Sandbag Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sandbag Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-excavation/3-sandbag-brace.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Quake Guard's brace after a smash on soft ground lasts longer, and while it holds you cannot be knocked off your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `1.5, 2, 2.5` | How many times as long the brace lasts at levels 1, 2 and 3. |

## Golemancy

Kinetics leading Golemancy makes the Clockwork Meteor.

### Lance Rally

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lance Rally" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-golemancy/1-lance-rally.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s.

A Charge Lance hit at full running speed calls your nearby golems onto the same target. Each one's first hit on it carries part of your speed bonus.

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

Second slot. No cooldown.

Heavy Frame draws on your golems. With one beside you, sneaking with a mace or spear makes you immovable.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRangeByLevel` | `2, 3, 4` | Reach to the golem at levels 1, 2 and 3, in blocks. |
| `resistance` | `1` | Knockback resistance added while anchored. |

### Golem Catapult

Third slot. No cooldown.

Windburst from your smash throws your own golems too, toward the creature nearest each. A golem that lands on one deals part of your smash damage.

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

## Herbalism

Kinetics leading Herbalism makes the Verdant Meteor.

### Seeding Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeding Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/1-seeding-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s.

A mace smash on grass, dirt or farmland blooms out: crops nearby grow, and seeds you carry plant the empty farmland in that ring.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 6` | Reach of the bloom at levels 1, 2 and 3, in blocks. |
| `stagesByLevel` | `1, 1, 2` | Growth stages each crop gains at levels 1, 2 and 3. |

### Aerial Sowing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aerial Sowing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/2-aerial-sowing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hang with Terminal Toggle over farmland, seeds from your inventory fall and plant beneath you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seedsPerSecondByLevel` | `1, 2, 3` | Seeds planted each second at levels 1, 2 and 3. |

### Bramble Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-herbalism/3-bramble-shove.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s.

Dead Zone shoves a creature into sweet berry bushes that sprout at its feet, slowing and pricking it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bushesByLevel` | `1, 2, 3` | Bushes that sprout at levels 1, 2 and 3. |
| `lastTicksByLevel` | `60, 100, 160` | Time the bushes last at levels 1, 2 and 3, in ticks. |
| `landingTicks` | `10` | Ticks after the shove that the bushes sprout, where the creature lands. |

## Hunter

Kinetics leading Hunter makes the Feral Meteor.

### Hunting Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunting Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/1-hunting-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every mob a mace smash or Comet's wave hits is marked as prey, and your next melee hit on it counts extra Predator Focus stacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Extra Predator Focus stacks the next hit counts at levels 1, 2 and 3. |
| `perStackBonus` | `0.07` | Damage each extra stack adds, as a share; matches Predator Focus. |
| `markMillis` | `10000` | Time a mark lasts, in milliseconds. |
| `waveRadius` | `4` | Reach of Comet's wave for marking, in blocks. |

### Desperate Zone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Desperate Zone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/2-desperate-zone.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

Dead Zone's reach grows as your health falls, as Adrenaline grows your damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRangeByLevel` | `1, 1.5, 2` | Extra Dead Zone reach at levels 1, 2 and 3 when you are nearly dead, in blocks. |

### Coiled Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coiled Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-hunter/3-coiled-frame.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hits you take while braced in Heavy Frame are stored as Hunter's Strength and spent all at once on your next mace smash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `storedHitsByLevel` | `1, 2, 3` | Most hits stored at levels 1, 2 and 3. |
| `damagePerHit` | `2` | Damage each stored hit adds to the smash. |

## Nether

Kinetics leading Nether makes the Infernal Meteor.

### Hot Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/1-hot-landing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mace smash on netherrack, basalt or magma throws a ring of fire around the impact, and everything Windburst throws burns. Ashwalker keeps the fire off you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ringRadiusByLevel` | `2, 3, 4` | Fire ring radius at levels 1, 2 and 3, in blocks. |
| `burnTicksByLevel` | `40, 60, 80` | Burn time on thrown mobs at levels 1, 2 and 3, in ticks. |
| `burstRadius` | `5` | Reach of the burst that sets mobs burning, in blocks; matches Windburst. |

### Burning Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/2-burning-lance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Charge Lance hit at speed while you are on fire passes your flames to the target, and the hit gets Magma Skin's bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnTicksByLevel` | `60, 80, 100` | Burn time on the target at levels 1, 2 and 3, in ticks. |
| `magmaBonus` | `0.2` | Extra damage with Magma Skin, as a share. |
| `minSpeed` | `0.18` | Least run speed for the hit, in blocks per tick; as Charge Lance counts it. |

### Quake Shelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quake Shelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-nether/3-quake-shelter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Quake Guard's brace also softens blasts and fireballs while it lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.15, 0.25, 0.35` | Share of blast damage cut during the brace at levels 1, 2 and 3. |

## Pickaxes

Kinetics leading Pickaxes makes the Deep Meteor.

### Lunge Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lunge Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/1-lunge-bore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A spear lunge into stone, deepslate or ore cuts a 1 by 2 tunnel along the dash at your hotbar pickaxe's tier. Ore it cuts drops as if mined.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `2, 3, 4` | Tunnel length at levels 1, 2 and 3, in blocks. |
| `wearPerBlock` | `1` | Pickaxe durability spent per block cut. |

### Stone Frame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/2-stone-frame.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Bracing in Heavy Frame holds your Stone Skin stacks so they do not fade, and keeps their Resistance on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `200, 400, 600` | Longest the Resistance is held while braced at levels 1, 2 and 3, in ticks. |

### Spear Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spear Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-pickaxe/3-spear-chisel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

A spear strike on an ore within Phalanx Reach chisels it as Ore Chisel does, from farther than a pickaxe can reach. Your hotbar pickaxe takes the wear.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `2, 3, 4` | Reach past arm's length at levels 1, 2 and 3, in blocks. |
| `dropChance` | `0.3` | Chance each chisel knocks loose an extra ore. |
| `wearPerChisel` | `3` | Durability taken from the hotbar pickaxe per chisel. |

## Ranged

Kinetics leading Ranged makes the Far-Sighted Meteor.

### Quiver Quake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiver Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/1-quiver-quake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mace smash throws arrows stuck in the ground around you back out as live arrows at the nearest mobs.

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
<video aria-label="First-person demonstration of Driven Shafts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/2-driven-shafts.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A spear hit that pins with Impale Pin drives your arrows stuck in that creature deeper.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerArrowByLevel` | `1, 1.5, 2` | Damage each stuck arrow adds at levels 1, 2 and 3. |
| `maxArrows` | `5` | Most stuck arrows that count. |
| `stuckMillis` | `30000` | Time a hit arrow still counts as stuck, in milliseconds. |

### Braced Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-ranged/3-braced-draw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneaking with Heavy Frame braces your aim. Heavy Draw's speed penalty shrinks while you hold still.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `penaltyCutByLevel` | `0.5, 0.75, 1` | Share of Heavy Draw's speed penalty taken away at levels 1, 2 and 3. |
| `unslowedShare` | `0.5` | Share of the penalty given as extra speed when the shot was not slowed, as under Stormshot. |

## Rift

Kinetics leading Rift makes the Rifted Meteor.

### Carried Fall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Carried Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/1-carried-fall.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your fall distance carries through an ender pearl or Rift Blink, so a pearl thrown straight up and a mace smash on the way down hits as if you fell the whole way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryBlocksByLevel` | `10, 20, 30` | Most fall distance carried at levels 1, 2 and 3, in blocks. |
| `minimumCarry` | `1` | Least fall distance worth carrying, in blocks. |
| `blinkReach` | `32` | Longest plugin teleport that counts as a Rift Blink, in blocks. |

### Soft Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/2-soft-pearl.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pearl landings take Soft Catch's cut on any block you land on, so a pearl hurts you less than it should.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.4, 0.6, 0.8` | Share of ender pearl damage cut at levels 1, 2 and 3. |

### Phase Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-rift/3-phase-lunge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3.

A spear lunge at a mob out of reach blinks you to it, and Charge Lance counts the distance you crossed as speed.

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

## Seaborne

Kinetics leading Seaborne makes the Tidal Meteor.

### Depth Charge

First slot. No cooldown.

Meteor Cadence dives through water at full speed, and a smash that lands underwater throws everything in a wider radius than Windburst's.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusScaleByLevel` | `1.15, 1.3, 1.5` | How many times as wide the underwater burst is at levels 1, 2 and 3. |
| `burstRadius` | `4` | Burst reach before scaling, in blocks; Windburst's reach. |
| `force` | `1` | Push of the underwater burst. |
| `diveSpeed` | `0.6` | Downward speed a dive keeps in water, in blocks per tick. |

### Water Skim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Water Skim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/2-water-skim.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 15 s, 12 s, 8 s at levels 1, 2 and 3.

Sprinting onto water with Surface Skate carries you across the surface for a short distance before you sink, like a stone skipped over a pond.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `skimTicksByLevel` | `40, 60, 80` | Time you skim at levels 1, 2 and 3, in ticks. |
| `glide` | `1.02` | Share of your speed kept each step while skimming. |

### Thunder Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thunder Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-seaborne/3-thunder-smash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

A mace smash in rain or water calls Storm Strike's lightning down on the target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damage` | `6` | Lightning damage on the target. |

## Stealth

Kinetics leading Stealth makes the Silent Meteor.

### Shadow Drop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Drop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/1-shadow-drop.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mace smash on a mob that has not noticed you adds part of Assassinate's multiplier to the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Assassinate's multiplier the smash adds at levels 1, 2 and 3. |
| `assassinateMultiplier` | `1.7` | Assassinate's damage multiplier this draws on; its first level by default. |

### Lunge Shade

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A spear lunge leaves a shadow where it started, so the mobs you lunged past turn back to the wrong spot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `40, 60, 80` | Time the mobs chase the shadow at levels 1, 2 and 3, in ticks. |
| `radius` | `10` | Reach of the shadow around where the lunge began, in blocks. |

### Pocket Hush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Hush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-stealth/3-pocket-hush.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

In Mass Shift's Pocket form, mobs notice you from a shorter distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterByLevel` | `0.3, 0.45, 0.6` | How much shorter mobs notice you from at levels 1, 2 and 3, as a share of their follow range. |

## Swords

Kinetics leading Swords makes the Bladed Meteor.

### Running Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/1-running-wound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Charge Lance hit at speed opens a bleed like Bloody Blade's that ignores armor. Faster hits bleed longer.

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
<video aria-label="First-person demonstration of Anvil to Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/2-anvil-to-blade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

Right after a mace smash lands, your next sword hit gets Executioner's Edge's bonus whatever the target's health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | Time after the smash the sword hit still counts at levels 1, 2 and 3, in milliseconds. |
| `bonus` | `0.3` | Executioner's Edge bonus the hit gets, as a share of its damage. |

### Pinned Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinned Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-swords/3-pinned-stride.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A target hit by Impale Pin is also hamstrung: it cannot sprint for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksByLevel` | `40, 60, 80` | Hamstring length at levels 1, 2 and 3, in ticks. |
| `mobSlow` | `0.3` | Speed a hamstrung mob loses, as a share, since mobs do not sprint. |

## Taming

Kinetics leading Taming makes the Wild Meteor.

### Pack Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/1-pack-launch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

A mace smash throws your pets nearby toward the nearest enemy. From level 2 each pet lands with a small burst of its own.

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

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A jab with a Lunge spear while riding your own horse carries the horse with you, and the hit stacks with Mounted Shock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dashBlocksByLevel` | `4, 6, 8` | Dash length at levels 1, 2 and 3, in blocks. |

### Pack Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-taming/3-pack-brace.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Quake Guard's brace after a smash also goes to your pets nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Reach to your pets at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the brace your pets get at levels 1, 2 and 3. |

## TragOul

Kinetics leading TragOul makes the Sanguine Meteor.

### Grave Smash

First slot. No cooldown.

Mobs a mace smash damages can drop a bone globe. A smash from 8 blocks or more also widens the corpse blast of every mob it kills, reaching mobs past its usual edge.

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
<video aria-label="First-person demonstration of Lance Drain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/2-lance-drain.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

A running Charge Lance hit drains health back to you as Will of Pain does. The faster you ran, the more it takes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1, 1.5, 2` | Health drained at full speed at levels 1, 2 and 3. |
| `minSpeed` | `0.18` | Least run speed for any drain, in blocks per tick. |
| `fullSpeed` | `0.3` | Run speed that drains the full amount, in blocks per tick. |

### Braced Marrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-tragoul/3-braced-marrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A hit during a Quake Guard brace is taken by Marrow Armor without spending a bone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freeAbsorbsByLevel` | `1, 1, 2` | Free Marrow Armor absorbs per brace at levels 1, 2 and 3. |

## Unarmed

Kinetics leading Unarmed makes the Iron-Fisted Meteor.

### Titan Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Titan Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/1-titan-grip.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

In Mass Shift's Titan form, Grapple's hurl flies farther.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hurlByLevel` | `1.25, 1.5, 2` | How many times as far the hurl flies at levels 1, 2 and 3. |

### Small Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Small Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/2-small-fists.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

In Mass Shift's Pocket form, your combo's grace window is longer, so a small fighter can dart in and out without losing the chain.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graceByLevel` | `1.5, 1.75, 2` | How many times as long the combo grace lasts at levels 1, 2 and 3. |

### Air Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/kinetics-unarmed/3-air-catch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After a Windburst throws mobs, you can Grapple one out of the air from farther than arm's reach: swing at it to yank it to you.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Kinetics upgrades](/adapt/upgrades/kinetics). Skill: [Kinetics](/adapt/23-skill-kinetics).
