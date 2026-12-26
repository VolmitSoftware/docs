---
title: "Mutation Abilities - Swords"
description: "The abilities of every mutation Swords leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Stealth](/adapt/mutation-abilities/stealth) · [All mutations](/adapt/mutation-abilities) · [Taming →](/adapt/mutation-abilities/taming)

Choose a partner below to see the three abilities you get when **Swords** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/swords/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/swords/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Swords leading Agility makes the **Fleet Duelist**. [Swap lead to Agility](/adapt/mutation-abilities/agility#swords)

[← Previous](/adapt/mutation-abilities/stealth#unarmed "Iron-Fisted Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#architect "Stonewrought Duelist")

### Passing Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Passing Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut.160350e303e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Passing Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut.fb98fa2e61a3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Passing Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut-pack.74b8655a2a81-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Passing Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut-pack.d174ad1f263c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Passing Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut-plain.651383cbc937-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Passing Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut-plain.14b462ed2ca8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Air Dash with a sword in hand cuts every creature you pass with a full sword hit, carrying everything your blade does. The first dash each jump that lands a cut gives back one dash.

How to use: Air Dash through enemies with a sword.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageMultiplierByLevel` | `0.8, 1, 1.2` | Share of a full sword hit each creature in the lane takes at levels 1, 2 and 3. |
| `maxTargetsByLevel` | `3, 4, 6` | Most creatures one dash cuts at levels 1, 2 and 3. |
| `laneWidth` | `1.6` | Width of the lane the dash cuts, in blocks. |
| `sweepTicks` | `8` | Ticks after the dash starts that the lane keeps cutting. |
| `refundsPerAirtime` | `1` | Dashes given back per airtime by a dash that cuts. |
| `pushSpeed` | `0.2` | Speed each cut creature is pushed along the dash, in blocks per tick. |
| `streakLength` | `3` | Length of the plain wind streak along the dash, in blocks. |
| `cutPitch` | `1.3` | Pitch of the first cut's sweep sound. |
| `cutPitchStep` | `0.1` | Pitch added for each further cut of one dash. |

### Footwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Footwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork.f8d5d66bd65f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Footwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork.10d4d5e28fa5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Footwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork-pack.a7987de6c15b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Footwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork-pack.b9c6fedf6121-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Footwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork-plain.a0ce7349c861-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Footwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork-plain.92be442f0a0c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sword hits while sprinting no longer stop your sprint or reset your built-up speed, and each one adds Armor-Up plating that holds while you keep running. At the top level the running hit throws the target twice as far.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `platingByLevel` | `2, 3, 4` | Armor-Up plating each sprinting sword hit adds at levels 1, 2 and 3, in armor points. |
| `capBonusByLevel` | `2, 3, 4` | Armor points the plating may go above Armor-Up's own cap at levels 1, 2 and 3. |
| `knockbackLevel` | `3` | Lowest level at which a sprinting hit throws the target farther. |
| `knockbackMultiplier` | `2` | Horizontal knockback multiplier of a sprinting hit from that level. |
| `holdRunMillis` | `500` | Milliseconds Slipstream and Wind Up keep their run bonus through the sprint stop a hit causes. |
| `drainHoldMillis` | `400` | Milliseconds plating stops draining after each sprinting hit or step. |

### Slipped Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slipped Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow.4f48c2a327c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slipped Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow.8130817422fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slipped Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow-pack.bddd4d57f38c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slipped Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow-pack.fa6592fe44d5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slipped Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow-plain.f1e022f69a96-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slipped Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow-plain.cb544b9ecc62-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Slide, dash, wall jump or kip-up just before a melee blow lands and it misses you. Your next sword hit on that attacker within 2 seconds is a critical hit with extra damage.

How to use: Move just before the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `350, 400, 450` | Milliseconds before the blow lands a move still dodges it, at levels 1, 2 and 3. |
| `critBonusByLevel` | `0.3, 0.45, 0.6` | Extra damage of the critical answer at levels 1, 2 and 3, as a share of the hit. |
| `critWindowMillis` | `2000` | Milliseconds after the dodge the critical answer waits for your sword hit. |

## Architect {#architect .pt-4 .pt-md-0}

Swords leading Architect makes the **Stonewrought Duelist**. [Swap lead to Architect](/adapt/mutation-abilities/architect#swords)

[← Previous](/adapt/mutation-abilities/swords#agility "Fleet Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#axes "Cleaving Duelist")

### Orrery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orrery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery.886073115abd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orrery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery.030e4078352b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Orrery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery-pack.a58ae23f1b0b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Orrery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery-pack.868ac38a5f93-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Orrery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery-plain.271611c9e8f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Orrery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery-plain.46f515520509-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Your crimson slash sends your building blocks spinning around you. They hit and push back creatures that come close and stop arrows, then return to your pack.

How to use: Release Crimson Cyclone while carrying building blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minBlocks` | `4` | Fewest plain building blocks you must carry for the ring to form. |
| `blocksByLevel` | `4, 6, 8` | Blocks lifted into the ring at levels 1, 2 and 3. |
| `durationTicksByLevel` | `100, 120, 160` | Ticks the ring orbits at levels 1, 2 and 3. |
| `radius` | `2.5` | Distance of the ring from you in blocks. |
| `chestHeight` | `1.2` | Height of the ring above your feet in blocks. |
| `ticksPerTurn` | `20` | Ticks for one full turn of the ring. |
| `stoneScale` | `1` | Size of each ring block, where 1 is a full block. |
| `heftDamagePerPoint` | `1.5` | Damage per point of the block's heft, Brickbat's top-level rate. |
| `heftDamageMin` | `0.5` | Least heft damage one ring block deals. |
| `heftDamageMax` | `12` | Most heft damage one ring block deals. |
| `bonusDamageByLevel` | `2, 3, 4` | Damage added to each ring hit at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Share of damage and knockback a player you may fight takes. |
| `knockbackSpeed` | `0.4` | Outward speed of the knockback, about one block. |
| `knockbackLift` | `0.1` | Upward speed added with the knockback. |
| `perTargetTicks` | `20` | Ticks before the ring can hit the same creature again. |
| `maxTargets` | `12` | Most creatures checked against the ring each tick. |
| `shotLookahead` | `4` | Blocks beyond the ring a shot is looked for each tick. |
| `shotBandPad` | `0.25` | Blocks above and below the band a shot still counts as crossing it. |
| `dropSpeed` | `0.1` | Downward speed of a stopped arrow or trident. |
| `crumbleShare` | `0.25` | Share of the ring's blocks that crumble when it ends, rounded down. |
| `viewReach` | `48` | Blocks from you other players see the ring. |
| `revealEveryTicks` | `10` | Ticks between checks for players who came into view of the ring. |
| `particleEveryTicks` | `2` | Ticks between particle marks of each ring block where the server shows no display entities. |

### Load-Bearing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Load-Bearing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing.263f4b90fa70-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Load-Bearing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing.7aa46ee587a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Load-Bearing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing-pack.d8a504786854-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Load-Bearing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing-pack.be79641f7649-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Load-Bearing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing-plain.5c857816da3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Load-Bearing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing-plain.99a3dcb7a040-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hold a sword, a heavy hit crumbles one building block from your inventory and loses part of its damage. A soaked hit does not break your Tempest Flow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minDamage` | `3` | Least damage after armor a hit must deal to be soaked. |
| `reductionByLevel` | `0.3, 0.4, 0.5` | Share of a creature's hit removed at levels 1, 2 and 3. |
| `playerFactor` | `0.5` | Share of the cut that applies when a player hits you. |
| `intervalMillisByLevel` | `2000, 1500, 1000` | Milliseconds between soaks against creatures at levels 1, 2 and 3. |
| `playerIntervalMillis` | `3000` | Milliseconds between soaks against players. |
| `flowGraceMillis` | `50` | Milliseconds after a soak in which damage does not break Tempest Flow, about one tick. |
| `chestHeight` | `1.1` | Height above your feet of the crumble effect. |
| `keptBlocks` | `"minecraft:diamond_block", "minecraft:emerald_block", "minecraft:gold_block", "minecraft:iron_block", "minecraft:netherite_block", "minecraft:lapis_block", "minecraft:redstone_block", "minecraft:coal_block", "minecraft:copper_block", "minecraft:amethyst_block", "minecraft:ancient_debris", "minecraft:spawner", "minecraft:beacon", "minecraft:shulker_box", "minecraft:budding_amethyst", "minecraft:crying_obsidian", "minecraft:respawn_anchor"` | Block ids never spent. |
| `keptSuffixes` | `"_ore", "_shulker_box", "raw_iron_block", "raw_gold_block", "raw_copper_block"` | Block id endings never spent, such as ores and raw ore blocks. |

### Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark.6779bde75266-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark.d47b2c522a1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark-pack.3af38557d906-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark-pack.b9974ca0fa86-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark-plain.7dcb19bbde08-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark-plain.6158e42af0b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

In a fight, a block you place from your off hand grows into a wall from the same stack.

How to use: Sword in hand, place a block from your off hand during a fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 3, 5` | Wall width in blocks at levels 1, 2 and 3. |
| `heightByLevel` | `2, 3, 3` | Wall height in blocks at levels 1, 2 and 3. |
| `maxBlocks` | `15` | Most blocks one wall holds, the placed block included. |
| `combatWindowMillis` | `8000` | Milliseconds after a hit you dealt or took in which a placement still grows a wall. |
| `eraseWindowMillis` | `120000` | Milliseconds Mason's Eraser can take a wall block back. |

## Axes {#axes .pt-4 .pt-md-0}

Swords leading Axes makes the **Cleaving Duelist**. [Swap lead to Axes](/adapt/mutation-abilities/axes#swords)

[← Previous](/adapt/mutation-abilities/swords#architect "Stonewrought Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#blocking "Shielded Duelist")

### Guardbreaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guardbreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker.bce8c380f64a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guardbreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker.f5a8d408bdcd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Guardbreaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker-pack.0fec26346827-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Guardbreaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker-pack.d39f3f29dfab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Guardbreaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker-plain.aa28c3f3a205-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Guardbreaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker-plain.a25a56d250ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Lunge Strike](/adapt/30-skill-swords#lunge-strike-sword-lunge-strike).

A sprinting Lunge Strike hit lands like an axe. A raised shield is disabled, the target's armor splits at full Sundering shred for 6 seconds, a mob staggers under Slowness III for 1 second, and your Riposte Window opens for 2 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shieldDisableMillisByLevel` | `4000, 5000, 6000` | How long a split shield stays disabled at levels 1, 2 and 3, in milliseconds. |
| `shredStacks` | `5` | Shred stacks the hit asks for; Sundering Cleave caps it at its own level's most. |
| `shredTicks` | `120` | How long the shred lasts, in ticks. |
| `staggerTicks` | `20` | How long a staggered mob is slowed, in ticks. |
| `staggerAmplifier` | `2` | Slowness amplifier of the stagger; 2 is Slowness III. |
| `riposteMillis` | `2000` | How long the Riposte Window stays armed after the hit, in milliseconds. |

### Flying Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flying Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge.eaed668d0550-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flying Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge.acc5912a415e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flying Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge-pack.bf957f29c14c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flying Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge-pack.3bfb9b14d64e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flying Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge-plain.1eae1fa0aac4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flying Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge-plain.198840bc4c7d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

Throw your sword like an axe. It spins out, cuts the first creature in its path with your sword's full damage and every sword effect, adds a Sundering shred stack, and returns to your hand. A raised shield stops it.

How to use: Sneak and left-click air at a creature out of reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minRange` | `5` | Nearest the aimed creature may be, in blocks; closer ones are a normal swing. |
| `rangeByLevel` | `16, 20, 24` | Farthest the aimed creature may be at levels 1, 2 and 3, in blocks. |
| `multiplierByLevel` | `1.1, 1.3, 1.5` | Share of your sword's attack damage with enchantments the throw deals at levels 1, 2 and 3. |
| `durabilityCost` | `2` | Sword durability one throw costs. |
| `shredStacks` | `1` | Sundering shred stacks a hit adds. |
| `flightSpeed` | `2` | Speed of the flying blade, in blocks per tick. |
| `raySize` | `0.3` | Width of the aim ray, in blocks. |
| `trailPoints` | `12` | Points of the plain steel trail along the throw. |

### Barkblood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barkblood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood.dda45274d769-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Barkblood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood.a3e894e604a4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Barkblood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood-pack.d1752d21fe52-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Barkblood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood-pack.522a31284498-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Barkblood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood-plain.fd492c3b3125-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Barkblood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood-plain.b9c3948fbe0e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each sword kill grows a layer of bark: absorption hearts added on top of Crescent Guard. Bark Hide's log stacks count toward the cap, and every layer falls away together after your last kill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsPerStack` | `2` | Hearts of absorption each kill adds. |
| `maxStacksByLevel` | `2, 3, 4` | Most layers at levels 1, 2 and 3, counting Bark Hide's own log stacks. |
| `holdMillis` | `10000` | How long the layers hold after your last kill, in milliseconds. |

## Blocking {#blocking .pt-4 .pt-md-0}

Swords leading Blocking makes the **Shielded Duelist**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#swords)

[← Previous](/adapt/mutation-abilities/swords#axes "Cleaving Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#brewing "Distilled Duelist")

### Deflecting Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deflecting Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/1-deflecting-edge.4281ee2b9bfe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deflecting Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/1-deflecting-edge.ed164adea590-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deflecting Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/1-deflecting-edge-pack.5dfd84a4590e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deflecting Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/1-deflecting-edge-plain.188308877397-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Swing a sword (left-click) as an arrow flies at you to send it back at whoever shot it, no shield needed. From level 2 this also works on tridents, and at level 3 on fireballs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `4` | Blocks from your eyes a projectile can be cut at. |
| `swingWindowMillis` | `250` | Milliseconds after a swing in which a projectile that hits you is still sent back. |
| `tridentLevel` | `2` | Level from which tridents can be sent back. |
| `fireballLevel` | `3` | Level from which fireballs can be sent back. |
| `speedFactor` | `0.8` | Share of the incoming speed the projectile keeps on the way back. |
| `minimumSpeed` | `1.2` | Slowest speed a sent back projectile flies at, in blocks per tick. |

### Riposte Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riposte Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash.33b1ef87d1cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riposte Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash.3a7ee620309f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Riposte Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash-pack.eec515f00310-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Riposte Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash-pack.34a5838c8e50-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Riposte Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash-plain.f98d4ba3bc5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Riposte Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash-plain.fe6042202a25-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Riposte Window](/adapt/30-skill-swords#riposte-window-sword-riposte-window).

The sword hit that spends your Riposte Window also strikes every other hostile creature around you for most of its damage and throws them back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `splashByLevel` | `0.4, 0.6, 0.8` | Share of the riposte hit's final damage each other creature takes at levels 1, 2 and 3. |
| `radiusByLevel` | `3, 4, 5` | Blocks around you the ring reaches at levels 1, 2 and 3. |
| `playerSplashFactor` | `0.5` | Share of the splash a player takes when PvP allows the hit. |
| `maxTargets` | `8` | Most creatures one riposte strikes besides its target. |
| `upwardKnockback` | `0.3` | Upward push of the shove. |
| `slowTicks` | `20` | Ticks of Slowness I on each creature struck. |
| `fallbackKnockback` | `0.9` | Horizontal push used only when Bulwark Bash is not registered on the server. |

### Pent Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pent Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut.a47d45713488-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pent Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut.74a945b086bb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pent Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut-pack.8fb1cc4c0979-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pent Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut-pack.f385465b6ce0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pent Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut-plain.b126613c3834-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pent Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut-plain.fcd987e28a93-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit your shield blocks stores a blow. Your next sword hit spends every stored blow as extra damage, and becomes a critical hit once enough are stored.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBlowsByLevel` | `3, 4, 5` | Most blows stored at levels 1, 2 and 3. |
| `damagePerBlowByLevel` | `2.5, 3, 3.5` | Extra damage each stored blow adds to the sword hit at levels 1, 2 and 3. |
| `critAt` | `3` | Stored blows from which the unload hit is a critical. |
| `critMultiplier` | `1.5` | Damage multiplier of the critical unload, as a vanilla critical hit. |
| `keepMillis` | `6000` | How long blows are kept after the last block, in milliseconds. |

## Brewing {#brewing .pt-4 .pt-md-0}

Swords leading Brewing makes the **Distilled Duelist**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#swords)

[← Previous](/adapt/mutation-abilities/swords#blocking "Shielded Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#chronos "Timeless Duelist")

### Coated Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge.230e0fded2bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge.151fc09e0648-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Coated Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge-pack.eb7a7a099617-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Coated Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge-pack.c4d4c79ad780-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Coated Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge-plain.d0434119db78-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Coated Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge-plain.ed0a5aeac6f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Coat your sword with a harmful potion from your off hand. Each of your hits then lands its effects at full strength.

How to use: Sneak and right-click with your sword while a harmful potion is in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `30, 45, 60` | Sword hits one coat lasts at levels 1, 2 and 3. |
| `secondsByLevel` | `3, 4, 5` | Seconds each coated hit gives a creature the potion's effects at levels 1, 2 and 3. |
| `perTargetMillis` | `2000` | Milliseconds before the same creature takes the coat again. |
| `perPlayerEffectMillis` | `8000` | Milliseconds before the same player takes the same coated effect again. |
| `playerDurationFactor` | `0.5` | Share of the application length a player gets. |
| `playerExcluded` | `"blindness", "darkness", "nausea"` | Effects that never land on a player, by name. |
| `instantDamage` | `6` | Base damage of an instant harming coat before its level doubles it. |
| `instantMillis` | `3000` | Milliseconds between instant harming hits on one creature. |

### Tonic Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge.5cb86ce9acff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tonic Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge.3b34f4c35f83-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tonic Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge-pack.0ee85ddc7733-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tonic Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge-pack.fee616bd34ce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tonic Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge-plain.a1c95c79e6cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tonic Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge-plain.d06ec9e11fa4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each different beneficial effect on you that came from a potion adds sword damage, up to a cap. Each sword kill gives those effects time back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perEffectByLevel` | `0.06, 0.08, 0.1` | Sword damage each counted potion effect adds at levels 1, 2 and 3, as a share. |
| `maxEffects` | `5` | Most different potion effects that add damage. |
| `extendMillisByLevel` | `2000, 3000, 4000` | Time each sword kill adds to every counted effect at levels 1, 2 and 3, in milliseconds. |

### Splash Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splash Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut.d5f3cc7ba86e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splash Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut.f8d8aa231059-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splash Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut-pack.f44de01ff99c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splash Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut-pack.29f9212b96c8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splash Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut-plain.02e04d363c65-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splash Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut-plain.e13e25741c91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Tempest Flow](/adapt/upgrades/swords#tempest-flow-upgraded-swords-tempest-flow).

A Crimson Cyclone release shatters the first harmful splash or lingering potion on your hotbar over everything it cuts.

How to use: Release Crimson Cyclone with a harmful splash or lingering potion on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusNoShelfByLevel` | `3.5, 4.5, 5.5` | Radius of the broken potion without Witch's Shelf at levels 1, 2 and 3, in blocks. |
| `slashClockMillis` | `6000` | Length of Crimson Cyclone's slash clock, shown on the cooldown display, in milliseconds. |
| `lingeringShare` | `0.25` | Share of a lingering potion's listed length its creatures get at once. |
| `instantDamage` | `6` | Base damage of an instant harming potion before its level doubles it. |

## Chronos {#chronos .pt-4 .pt-md-0}

Swords leading Chronos makes the **Timeless Duelist**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#swords)

[← Previous](/adapt/mutation-abilities/swords#brewing "Distilled Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#crafting "Forged Duelist")

### Stolen Second

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Second" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second.b4d32befddf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stolen Second" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second.c949b4aa5ae5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stolen Second, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second-pack.f9c257750a78-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stolen Second, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second-pack.a301ee10f8ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stolen Second, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second-plain.2c23cb652382-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stolen Second, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second-plain.85e2d7467138-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 7 s, 6 s at levels 1, 2 and 3, counted from when it ends. Requires [Time in a Bottle](/adapt/16-skill-chronos#time-in-a-bottle-chronos-time-bottle).

A critical sword hit opens a stolen window. Every swing in it comes out fully charged and lands as a critical hit, each paid with bottled time.

How to use: Land a critical hit with a charged chrono bottle on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 7000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `3000` | How long the stolen window stays open, in milliseconds. |
| `minSpacingTicks` | `10` | Fewest ticks between two free swings. |
| `bottleSecondsPerSwing` | `1` | Stored seconds one free swing takes from a chrono bottle. |
| `critMultiplier` | `1.5` | Damage multiplier of a hit inside the window against creatures. |
| `playerCritMultiplier` | `1.25` | Damage multiplier of a hit inside the window against players. |
| `attackSpeedSurge` | `9` | Attack speed added, as a multiple of your base, for a free swing on clients without the Adapt mod. |
| `surgeTicks` | `12` | Ticks the swing surge waits for the swing to land on clients without the Adapt mod. |

### Echoed Wounds

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Echoed Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/2-echoed-wounds.06e6268e43f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echoed Wounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/2-echoed-wounds-pack.4bb2268929cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echoed Wounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/2-echoed-wounds-plain.035978fa732f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance).

When Second Chance rewinds you, every creature you cut with a sword during the rewound seconds takes that damage again.

How to use: Rewind with Second Chance after a fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `4000, 5000, 6000` | How far back from the rewind the cuts count, at levels 1, 2 and 3, in milliseconds. |
| `replayByLevel` | `0.4, 0.7, 1` | Share of the damage dealt that is replayed at levels 1, 2 and 3. |
| `capPerTarget` | `40` | Most damage replayed on one creature. |
| `playerFactor` | `0.5` | Multiplier applied to the replay against players. |
| `playerCap` | `10` | Most damage replayed on one player before armor and Resistance. |
| `replayDelayTicks` | `1` | Ticks after the rewind starts that the replay lands. |
| `keepMillis` | `8000` | How long a cut is remembered, in milliseconds; keep it above the longest window. |
| `maxCuts` | `256` | Most cuts remembered per player. |

### Read the Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel.40d581dd914a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Read the Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel.9a3e328ce2d9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Read the Duel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel-pack.9935ca2e9cce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Read the Duel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel-pack.792186f5b28b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Read the Duel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel-plain.c67d13fa4732-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Read the Duel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel-plain.9af16b09d080-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3. Requires [Deja Vu](/adapt/16-skill-chronos#deja-vu-chronos-deja-vu) and [Duelist's Focus](/adapt/30-skill-swords#duelists-focus-sword-duelists-focus).

In a duel, a blow from your foe that Deja Vu remembers can be read with bottled time. It misses you and your riposte opens. Players and bosses take a cut blow instead.

How to use: Duel with a charged chrono bottle on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bottleSecondsPerRead` | `3` | Stored seconds one read takes from a chrono bottle. |
| `playerCutByLevel` | `0.25, 0.35, 0.45` | How much a read blow from a player is cut at levels 1, 2 and 3, as a share of its damage. |
| `bossCut` | `0.5` | How much a read blow from a boss is cut, as a share of its damage. |
| `riposteMillis` | `2000` | Milliseconds Riposte Window stays armed after a read, or the critical answer waits without it. |
| `critMultiplier` | `1.5` | Damage multiplier of the critical answer when Riposte Window is not learned. |

## Crafting {#crafting .pt-4 .pt-md-0}

Swords leading Crafting makes the **Forged Duelist**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#swords)

[← Previous](/adapt/mutation-abilities/swords#chronos "Timeless Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#discovery "Wayfaring Duelist")

### Strip the Fallen

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strip the Fallen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/1-strip-the-fallen.483302fea2d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Strip the Fallen, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/1-strip-the-fallen-pack.ace5a0bde9e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Strip the Fallen, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/1-strip-the-fallen-plain.482cb3e2d124-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Kill an armored mob with a sword for a chance to salvage one armor piece. You get half its crafting materials in place of the armor. An iron chestplate, for example, gives four iron ingots. Equipment bound to the mob cannot be salvaged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.35, 0.55, 0.8` | Chance a sword kill on an armored mob breaks a piece down, at levels 1, 2 and 3. |

### Weaver's Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weaver's Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/2-weavers-machete.13fd509e3bdd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weaver's Machete, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/2-weavers-machete-pack.f1ab5e3be7cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weaver's Machete, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/2-weavers-machete-plain.6b81b8f7a2fd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also cuts bushes, saplings, vines and cobwebs in its reach. Every few bushes or saplings add a stick to your inventory, every few vines a string, and each cobweb gives a string at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsPerItemByLevel` | `10, 7, 4` | Plants cut for one stick or string at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `16` | Most plants one swing cuts. |

### Headsman's Due

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headsman's Due" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/3-headsmans-due.68f732de5feb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Headsman's Due, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/3-headsmans-due-pack.31d3e32eed90-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Headsman's Due, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/3-headsmans-due-plain.6c0cf9632741-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Executioner's Edge](/adapt/30-skill-swords#executioners-edge-sword-executioners-edge).

Passive: when your sword kills a skeleton, zombie or creeper that was already at low health (Duelist's Verdict's finishing range), it may drop its head.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance an Executioner's Edge kill drops the head, at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Swords leading Discovery makes the **Wayfaring Duelist**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#swords)

[← Previous](/adapt/mutation-abilities/swords#crafting "Forged Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#enchanting "Runic Duelist")

### Learned Weakness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learned Weakness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness.d8036e71d77c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Learned Weakness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness.a613ab6ad67f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Learned Weakness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness-pack.83d594fffe25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Learned Weakness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness-pack.13aa058e47a5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Learned Weakness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness-plain.f8a375bf7c02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Learned Weakness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness-plain.7059130fc602-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Field Notes](/adapt/18-skill-discovery#field-notes-discovery-field-notes).

Once you have killed enough of a species, every sword hit on it is a critical hit with no jump needed. From level 2 it also ignores part of their armor. Players are never a known species.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `knownKillsByLevel` | `20, 12, 6` | Counted kills of a species before it is known, at levels 1, 2 and 3. |
| `critMultiplier` | `1.5` | Damage multiplier of a hit made critical here, as vanilla's 1.5. |
| `armorIgnoreFromLevel` | `2` | First level at which hits on a known species ignore part of its armor. |
| `armorIgnore` | `0.25` | Share of a known species' armor ignored from that level. |
| `fightGapMillis` | `10000` | Milliseconds without a hit on the species after which its name shows again. |

### Delver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Delver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/2-delver.9ac07b701a59-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Delver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/2-delver-pack.95adf8aac5c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Delver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/2-delver-plain.83ca58d909ff-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Inside a generated structure with a sword in hand, your sword hits deal more damage and creatures hurt you less. Structures you build do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `0.2, 0.3, 0.4` | Sword damage added inside a structure at levels 1, 2 and 3, as a share. |
| `guardByLevel` | `0.12, 0.18, 0.25` | Damage from creatures removed inside a structure at levels 1, 2 and 3, as a share. |
| `checkTicks` | `20` | Ticks a structure check is reused before the lookup runs again for the same player. |
| `revisitMillis` | `600000` | Milliseconds away from a structure before entering it again shows the entry cue. |

### Duel Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duel Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/3-duel-notes.106ee481ba9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Duel Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/3-duel-notes-pack.ac0381b41b1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Duel Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/3-duel-notes-plain.171be9e9f6d3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A short chain of sword hits on one creature exposes it and others of its kind nearby. They glow for you through walls, show their health to you, and take more damage from everything you do. When one dies the exposure moves to another.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `4, 3, 3` | Sword hits in a row on one creature that expose it, at levels 1, 2 and 3. |
| `chainGapMillis` | `3000` | Milliseconds allowed between hits of the chain. |
| `groupByLevel` | `4, 6, 8` | Others of the creature's species exposed with it, at levels 1, 2 and 3. |
| `radiusByLevel` | `12, 16, 20` | Blocks around the struck creature searched for its kind, at levels 1, 2 and 3. |
| `exposeMillisByLevel` | `8000, 10000, 12000` | How long the exposure lasts at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.25, 0.3` | Extra damage exposed creatures take from you, your pets and your golems, at levels 1, 2 and 3, as a share. |
| `playerBonusByLevel` | `0.1, 0.15, 0.2` | Extra damage an exposed player takes from you alone, at levels 1, 2 and 3, as a share. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Swords leading Enchanting makes the **Runic Duelist**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#swords)

[← Previous](/adapt/mutation-abilities/swords#discovery "Wayfaring Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#excavation "Earthen Duelist")

### Stolen Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/1-stolen-runes.30fc721cc77a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stolen Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/1-stolen-runes-pack.a4492e93fc2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stolen Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/1-stolen-runes-plain.3dc584d9ee3d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Passive: a sword hit on a mob or player wearing or holding enchanted gear takes one level from its highest enchantment for a few seconds and adds that level to your sword for the same time. Your sword holds one borrowed level at a time, and each target can be robbed again only after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `loanMillisByLevel` | `10000, 14000, 18000` | How long the level stays stripped and lent at levels 1, 2 and 3, in milliseconds. |
| `targetCooldownMillisByLevel` | `12000, 10000, 8000` | Time before the same creature can be robbed again at levels 1, 2 and 3, in milliseconds. |

### Lapis Hone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Hone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/2-lapis-hone.1b0e4313deb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lapis Hone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/2-lapis-hone-pack.38f9c31d8779-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lapis Hone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/2-lapis-hone-plain.7b29d97f2c02-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Hold lapis lazuli in your off hand while you do Whetstone Ritual (sneak and right-click a grindstone with a sword) to pay for the sharpening with lapis instead of experience levels. It still costs sword durability and shares the ritual's cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisPerLevelByLevel` | `3, 2, 1` | Lapis paid for each experience level of the ritual's cost at levels 1, 2 and 3. |
| `xpLevelCost` | `2` | Experience levels the ritual costs; Whetstone Ritual's default cost. |
| `durabilityCost` | `15` | Sword durability one sharpening costs; Whetstone Ritual's default cost. |
| `ritualCooldownMillis` | `60000` | Time before the next sharpening of any kind, in milliseconds; Whetstone Ritual's default delay. |

### Flowing Script

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flowing Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script.d226d459e885-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flowing Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script.2cd28f408dd6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flowing Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script-pack.8cc30675960f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flowing Script, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script-pack.ed17d3c89ffa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flowing Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script-plain.be12ea52f3c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flowing Script, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script-plain.0322459ef37c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Tempest Flow](/adapt/upgrades/swords#tempest-flow-upgraded-swords-tempest-flow) and [Echo of Knowledge](/adapt/19-skill-enchanting#echo-of-knowledge-enchanting-echo-of-knowledge).

When a Blade Flow run ends without you being hit, its stacks pour into your enchanted sword as Echo of Knowledge charge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerStackByLevel` | `2, 4, 6` | Echo of Knowledge charge per flow stack, at levels 1, 2 and 3. |
| `chargeThreshold` | `120` | Charge needed to raise one enchantment a level; match Echo of Knowledge. |
| `flowWindowMillis` | `4500` | Milliseconds a flow run lasts after the last hit; match Tempest Flow's window. |

## Excavation {#excavation .pt-4 .pt-md-0}

Swords leading Excavation makes the **Earthen Duelist**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#swords)

[← Previous](/adapt/mutation-abilities/swords#enchanting "Runic Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#golemancy "Clockwork Duelist")

### Trench Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trench Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/1-trench-machete.aa6e11660ce9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trench Machete, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/1-trench-machete-pack.e2d4ea220674-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trench Machete, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/1-trench-machete-plain.695a0c046a87-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also digs dirt, grass blocks, sand and gravel in its reach, and the blocks go straight into your inventory. Each block dug costs sword durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `6, 10, 16` | Most soft blocks one swing digs at levels 1, 2 and 3. |

### Graveside Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Graveside Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill.1e4a76a8f0b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Graveside Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill.3baf2af5e4d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Graveside Kill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill-pack.9c90e210d3dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Graveside Kill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill-pack.640e89ab80fb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Graveside Kill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill-plain.77074b2c6d3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Graveside Kill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill-plain.d6d7e51a114d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a sword kill on a mob standing on dirt, sand, gravel or similar soft ground may open a grave, shown on the block under it. Dig that block with a shovel before the grave closes for a chance at treasure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance a sword kill on soft ground opens a grave, at levels 1, 2 and 3. |
| `graveMillis` | `30000` | How long a grave stays open for your shovel, in milliseconds. |

### Ground Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte.5ef62906412b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte.2efe686aafc2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ground Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte-pack.bc456622f18a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ground Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte-pack.289a46440b9b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ground Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte-plain.fa95126741b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ground Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte-plain.47d040198ff7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your riposte (the next sword hit after a hit lands on your raised shield, which Riposte Window makes stronger) also throws the target back a few blocks and gives it Slowness for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwBlocksByLevel` | `2, 3, 4` | About how many blocks the attacker is thrown at levels 1, 2 and 3. |
| `speedPerBlock` | `0.35` | Push speed for each block of throw. |
| `lift` | `0.35` | Upward lift of the throw. |
| `slowMillisByLevel` | `1800, 2600, 4000` | How long the attacker is slowed at levels 1, 2 and 3, in milliseconds. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Swords leading Golemancy makes the **Clockwork Duelist**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#swords)

[← Previous](/adapt/mutation-abilities/swords#excavation "Earthen Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#herbalism "Verdant Duelist")

### Second Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel.1c9deb21b464-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Second Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel.4a2fffdfb882-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Second Duel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel-pack.b478df9e9f86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Second Duel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel-pack.7f7244407aa4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Second Duel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel-plain.6174bebc2b31-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Second Duel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel-plain.04c68f5f1b92-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Duelist's Focus](/adapt/30-skill-swords#duelists-focus-sword-duelists-focus).

Passive: hostile mobs and players fighting one of your golems close to it do not count against Duelist's Verdict's duel (exactly one hostile mob or player near you), so your sword hits keep its bonus damage on the one left. At level 3 you also keep its damage reduction.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `4, 6, 8` | Blocks between a mob and the golem it fights for the mob to be left out of the duel count, at levels 1, 2 and 3. |
| `defenceLevel` | `3` | Lowest level at which the widened duel also gives Duelist's Focus's damage reduction. |

### Shared Crescent

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Crescent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/2-shared-crescent.11a8d78f7f57-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Crescent, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/2-shared-crescent-pack.434804012a38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Crescent, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/2-shared-crescent-plain.0491eab411ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your sword hit kills a mob or player, your nearest golem gets Absorption too, a share of the hearts Crescent Guard gives you for the kill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Crescent Guard absorption the golem gets, at levels 1, 2 and 3. |
| `radius` | `12` | How far from you a golem may stand to get the share, in blocks. |

### Paired Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Paired Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge.603e72b5043b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Paired Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge.aa1a36cc4633-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Paired Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge-pack.404bc8916a3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Paired Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge-pack.a2b312ca104b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Paired Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge-plain.580ec081ff69-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Paired Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge-plain.807b27432206-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when your Lunge Strike (a sword hit while sprinting, which pushes you forward) lands on a target that your golems near it are fighting, those golems strike it at the same moment with their full attack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `8, 12, 16` | Blocks from the target your golems can be at levels 1, 2 and 3. |
| `maxGolems` | `3` | Most golems that strike with one lunge. |
| `fallbackAttack` | `7` | Attack damage for a golem with no attack attribute. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Swords leading Herbalism makes the **Verdant Duelist**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#swords)

[← Previous](/adapt/mutation-abilities/swords#golemancy "Clockwork Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#hunter "Feral Duelist")

### Reaping Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/1-reaping-machete.7b32d6726e92-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reaping Machete, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/1-reaping-machete-pack.72d37daeb2ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reaping Machete, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/1-reaping-machete-plain.88d2cef213f6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also harvests fully grown wheat, carrots, potatoes, beetroots and nether wart in its reach into your inventory. Some of them are replanted with a seed from the harvest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replantChanceByLevel` | `0.75, 0.9, 1` | Share of reaped crops planted again at levels 1, 2 and 3. |
| `maxCropsPerSwing` | `16` | Most crops one swing reaps. |

### Flower Oil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flower Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil.016d049bb96d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flower Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil.d1617d6ba8e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flower Oil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil-pack.424422d8418d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flower Oil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil-pack.8d56d7e42aba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flower Oil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil-plain.2de1577bcca0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flower Oil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil-plain.3aa1fc66f813-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Hold a wither rose, lily of the valley or oxeye daisy in your off hand during Whetstone Ritual (sneak and right-click a grindstone with a sword) to use the flower and oil that sword for a while. Oiled hits give Wither (rose) or Poison (lily), and daisy oil gives you Regeneration on each kill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long the oil's effect lasts at levels 1, 2 and 3, in milliseconds. |
| `oilMillisByLevel` | `300000, 600000, 900000` | How long the oil stays on the sword at levels 1, 2 and 3, in milliseconds. |

### Fed Furrows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed Furrows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/3-fed-furrows.77dabe900ad3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fed Furrows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/3-fed-furrows-pack.dba84c9b6dc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fed Furrows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/3-fed-furrows-plain.88f4948f0f67-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sword kills on grass or farmland feed the surrounding crops. When no crops grow, store the pulse. Sneak and right-click a crop to spend it on the field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `storedByLevel` | `3, 5, 8` | Growth pulses saved from wild kills away from crops at each rank. |
| `radiusByLevel` | `3, 4, 5` | Radius around the body in which crops grow, in blocks, at levels 1, 2 and 3. |
| `maxCrops` | `48` | Most crops one kill grows. |

## Hunter {#hunter .pt-4 .pt-md-0}

Swords leading Hunter makes the **Feral Duelist**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#swords)

[← Previous](/adapt/mutation-abilities/swords#herbalism "Verdant Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#kinetics "Kinetic Duelist")

### Bleeding Track

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Track" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track.bb0c5a98b10f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Track" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track.9b432f453f62-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bleeding Track, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track-pack.d59aba72afc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bleeding Track, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track-pack.1e4645a09854-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bleeding Track, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track-plain.2ac7ac3f57e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bleeding Track, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track-plain.092b31d75773-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Bloody Blade](/adapt/30-skill-swords#bloody-blade-sword-bloody-blade).

Passive: a sword hit on a mob that has Witherblade's Wither (your sword hits wither and bleed it) leaves a blood trail behind it that only you can see for a few seconds. While the trail lasts, your sword hits on that mob from behind deal more damage. Players never get a trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.4` | Extra sword damage from behind on a trailed target at levels 1, 2 and 3. |
| `trailMillis` | `10000` | How long a bleed's blood trail lasts, in milliseconds. |
| `trailRange` | `32` | Blocks within which you see a trail. |
| `maxTrails` | `32` | Most trails kept at once across all players. |
| `trailThickness` | `0.06` | Thickness of each trail segment. |
| `trailSegmentTicks` | `30` | How long each trail segment stays, in ticks. |

### Trophy Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/2-trophy-edge.761a3b020ed5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trophy Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/2-trophy-edge.80cc2cb04994-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/2-trophy-edge-pack.08eb88522506-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trophy Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/2-trophy-edge-pack.423e0f8d8f15-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/2-trophy-edge-plain.5f8aeb8b602f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trophy Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/2-trophy-edge-plain.54c761c9ed3a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Predator Focus](/adapt/22-skill-hunter#predator-focus-hunter-predator-focus).

Passive: a sword kill on a mob you hit several times in a row (big mobs count for more) rolls Stalker's Trail's trophy drops, such as extra leather, bones or a head, as a sneaking kill does, even when you are not sneaking. It needs Apex Predator.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksNeededByLevel` | `4, 3, 2` | Predator Focus stacks on the creature needed for the kill to count as clean, at levels 1, 2 and 3. |
| `decayMillis` | `3500` | Milliseconds after a hit before the focus on that creature lapses; match Apex Predator's decay. |
| `bigGameStep` | `2` | Focus stacks a hit on a large or boss creature adds; match Apex Predator. |

### Riposte Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riposte Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus.c76993f9d3cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riposte Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus.17426a7e55a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Riposte Focus, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus-pack.16bf5294cc72-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Riposte Focus, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus-pack.b716e6640894-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Riposte Focus, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus-plain.aa4a284e4944-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Riposte Focus, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus-plain.d0912d3a27e4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your riposte (the next sword hit after a hit lands on your raised shield, which Riposte Window makes stronger) also fills part of your Apex Predator stacks on that target at once. Apex Predator stacks add damage to repeated hits on one target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fillByLevel` | `0.5, 0.75, 1` | Share of the focus stack cap the riposte fills at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Swords leading Kinetics makes the **Kinetic Duelist**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#swords)

[← Previous](/adapt/mutation-abilities/swords#hunter "Feral Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#nether "Infernal Duelist")

### Plunging Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plunging Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut.c8d33ac86f64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plunging Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut.8f618666b384-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Plunging Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut-pack.65fa1904b1ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Plunging Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut-pack.adccd5968501-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Plunging Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut-plain.d345b458a809-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Plunging Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut-plain.8b136fd871cb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Tempest Flow](/adapt/upgrades/swords#tempest-flow-upgraded-swords-tempest-flow).

Run at a foe to put your speed into each sword hit. A falling Crimson Cyclone slash uses the stronger of your run and your drop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBonusByLevel` | `3, 5, 8` | Most extra damage from speed or the fall at levels 1, 2 and 3. |
| `damagePerBlock` | `1` | Extra damage per block fallen. |
| `minFallBlocks` | `1.5` | Shortest fall in blocks that counts. |
| `startSpeed` | `4.4` | Approach speed in blocks per second where the sword starts gaining damage. |
| `topSpeed` | `8` | Approach speed in blocks per second giving the full bonus. |
| `playerCap` | `3` | Maximum extra damage against another player. |

### Duelist's Space

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duelist's Space" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space.4326853a1b3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Duelist&#x27;s Space" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space.72e309ad1d82-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Duelist's Space, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space-pack.1347429ca3fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Duelist&#x27;s Space, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space-pack.ef61aa873601-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Duelist's Space, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space-plain.471d785559f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Duelist&#x27;s Space, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space-plain.936e0da9f28b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Duelist's Focus](/adapt/30-skill-swords#duelists-focus-sword-duelists-focus).

Turn aside a close duel strike, shove your opponent away and land a stronger countercut. A rival player still deals half damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spaceBlocks` | `2` | Blocks from you inside which the duel foe's strike shoves it back out. |
| `playerDamageShare` | `0.5` | Share of a player duelist's damage that gets through a ready shove. |
| `shoveForce` | `0.8` | Push given to the shoved foe. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Extra damage of your next sword hit on the shoved foe, at levels 1, 2 and 3. |
| `bonusWindowMillis` | `3000` | Milliseconds after the shove in which your next sword hit gets the bonus. |

### Wind Cutter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wind Cutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter.2a22c631f814-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wind Cutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter.e518ddd3925a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wind Cutter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter-pack.fdfea3844d04-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wind Cutter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter-pack.582e741be64e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wind Cutter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter-plain.db6305ec7c1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wind Cutter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter-plain.87e74cd25a68-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s. Requires [Moon Jump](/adapt/23-skill-kinetics#moon-jump-kinetics-moon-jump).

Sprint and swing your sword to drive back and daze monsters ahead. Swing at the top of a Moon Jump to scatter them in every direction.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushBlocksByLevel` | `2, 3, 4` | Blocks the gust pushes creatures at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Push speed per block of push. |
| `lift` | `0.3` | Upward speed of the push. |
| `radius` | `4` | Blocks around you the gust reaches. |
| `sweepReachByLevel` | `6, 8, 10` | Forward reach of a sprinting sword gust at each level. |
| `minimumFacing` | `0.6` | Minimum facing cosine for a sprinting gust. |
| `dazeTicksByLevel` | `20, 30, 40` | Ticks a running gust dazes struck monsters at each level. |
| `apexSpeed` | `0.12` | Most vertical speed that still counts as the top of the jump. |
| `maxPushed` | `12` | Most creatures one gust pushes. |

## Nether {#nether .pt-4 .pt-md-0}

Swords leading Nether makes the **Infernal Duelist**. [Swap lead to Nether](/adapt/mutation-abilities/nether#swords)

[← Previous](/adapt/mutation-abilities/swords#kinetics "Kinetic Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#pickaxes "Deep Duelist")

### Cinder Cyclone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cinder Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone.c4a4806c396d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cinder Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone.4c2a54bc2c0a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cinder Cyclone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone-pack.413c65f4775a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cinder Cyclone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone-pack.fa7c570e248e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cinder Cyclone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone-plain.dfac73aa0c0a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cinder Cyclone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone-plain.e0a2d0a51eb2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a sword hit releases Tempest Flow's slash (a critical hit at full stacks that also cuts the mobs around the target), the ground around the target catches fire for a moment. That fire never burns you while you stand in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `2000, 3500, 5000` | How long the ground burns at levels 1, 2 and 3, in milliseconds. |
| `maxCinders` | `12` | Most fire blocks one slash lights. |

### Blaze Heirloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blaze Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom.2be0694266a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blaze Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom.7ceb033c2018-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blaze Heirloom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom-pack.ef7adda1d016-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blaze Heirloom, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom-pack.1eba31de9848-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blaze Heirloom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom-plain.d8e411b1e83c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blaze Heirloom, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom-plain.69cdaa769f3c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an Heirloom Edge sword (a sword you renamed at an anvil, which banks damage from its kills) counts the blazes it kills. Once it has killed enough, its hits set targets on fire for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blazeKillsByLevel` | `12, 8, 5` | Blaze kills an heirloom sword needs before it burns, at levels 1, 2 and 3. |
| `igniteTicksByLevel` | `60, 100, 140` | How long a hit sets the target burning, in ticks, at levels 1, 2 and 3. |

### Lava Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge.91a58cfd4ed5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge.c4bd473a5a87-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge-pack.4210c81a5382-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge-pack.a464ce7d6dcb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge-plain.9958a16c70cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge-plain.405c54479649-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6.5 s, 4.5 s, 3 s at levels 1, 2 and 3. Requires [Lunge Strike](/adapt/30-skill-swords#lunge-strike-sword-lunge-strike).

Swing a sword while sprinting toward open lava or use Lunge Strike to cross it. The stride checks the far bank and only corrects a short landing along the same path.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6500, 4500, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lavaBlocksByLevel` | `3, 4, 5` | Widest strip of lava the lunge crosses at levels 1, 2 and 3, in blocks. |
| `strideSpeedPerBlock` | `0.22` | Forward speed per block of distance to the far bank. |
| `maxStrideSpeed` | `1.6` | Most forward speed of the stride. |
| `strideLift` | `0.42` | Upward speed of the stride. |
| `fireResistanceTicks` | `60` | Fire Resistance given for the crossing, in ticks. |
| `landingTicksBase` | `10` | Ticks before a short stride is set down on the far bank. |
| `landingTicksPerBlock` | `2` | Ticks added per block of distance before the stride is set down. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Swords leading Pickaxes makes the **Deep Duelist**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#swords)

[← Previous](/adapt/mutation-abilities/swords#nether "Infernal Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#ranged "Far-Sighted Duelist")

### Pickblade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pickblade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade.e07c3e7acb9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pickblade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade.0fda54cd2902-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pickblade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade-pack.61847f8be4df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pickblade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade-pack.e577597c7c88-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pickblade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade-plain.623d9fd90422-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pickblade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade-plain.230835ec10e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a sword on your hotbar, your pickaxe hits creatures with the sword's damage and everything your Swords adaptations do. The pickaxe takes the wear, the sword takes none.

How to use: Hit a creature with a pickaxe while a sword is on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageFactorByLevel` | `0.85, 0.95, 1` | Share of the sword's damage and damage enchantments the pickaxe hit deals at levels 1, 2 and 3. |
| `swordDamageByTier` | `4, 4, 5, 5, 6, 7, 8` | Sword attack damage by material: wooden, golden, stone, copper, iron, diamond, netherite. |
| `pickaxeDamageByTier` | `2, 2, 3, 3, 4, 5, 6` | Pickaxe attack damage by material, in the same order as the sword list. |
| `unknownSwordDamage` | `6` | Attack damage of a sword that is not one of the listed materials. |
| `unknownPickaxeDamage` | `4` | Attack damage of a pickaxe that is not one of the listed materials. |

### Deep Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill.635f02def98c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill.0371258a3497-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Kill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill-pack.adbccebfcdd8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Deep Kill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill-pack.c0436caac7b1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Kill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill-plain.2d2d7d984a51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Deep Kill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill-plain.a0099355f7e4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Below sea level or with no sky above you, every sword or Pickblade hit adds a Stone Skin stack and every kill adds more, reaching Resistance II whatever your Stone Skin level. The stacks last 6 seconds and refresh on hits.

How to use: Fight underground with a sword or Pickblade.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitStacks` | `1` | Stone Skin stacks one hit adds. |
| `killStacksByLevel` | `3, 5, 7` | Stone Skin stacks one kill adds, at levels 1, 2 and 3. |
| `tierCapByLevel` | `1, 2, 2` | Resistance tier these stacks reach whatever your Stone Skin level, at levels 1, 2 and 3. |
| `stackLifeMillis` | `6000` | How long the stacks last without a new hit, in milliseconds. |
| `killWindowMillis` | `2000` | How long after a counted hit a kill still counts as a sword kill, in milliseconds. |

### Shatter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shatter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter.7d9ce3800439-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shatter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter.32920a4ce194-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shatter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter-pack.83b8c03b9bf6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shatter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter-pack.3b0ec051925f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shatter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter-plain.b25b2a589d65-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shatter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter-plain.ee79d97b7947-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A critical sword or Pickblade hit stuns the creature for a moment and hits harder the more Efficiency your best hotbar pickaxe has. Natural stone or ore right behind it breaks too. Players are only slowed, bosses are not stunned, and each creature can be shattered once every 5 seconds.

How to use: Land a critical hit with a sword in hand, or with a pickaxe while a sword is on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.4, 0.6, 0.8` | Extra damage of the critical hit at levels 1, 2 and 3, as a share. |
| `perEfficiency` | `0.1` | Extra damage share per Efficiency level of your best hotbar pickaxe. |
| `stunTicks` | `20` | Ticks a creature is stunned: held in place, unable to attack. |
| `stunSlowAmplifier` | `4` | Slowness amplifier a stunned creature also carries, 4 being Slowness V. |
| `playerSlowTicks` | `10` | Ticks of slowness a hit player takes; players are never stunned. |
| `playerSlowAmplifier` | `2` | Slowness amplifier a hit player takes, 2 being Slowness III. |
| `perTargetMillis` | `5000` | Milliseconds before the same creature can be shattered again. |
| `wallReaches` | `0.6, 1, 1.5` | Blocks behind the creature, nearest first, searched for natural rock to break. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per block broken. |

## Ranged {#ranged .pt-4 .pt-md-0}

Swords leading Ranged makes the **Far-Sighted Duelist**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#swords)

[← Previous](/adapt/mutation-abilities/swords#pickaxes "Deep Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#rift "Rifted Duelist")

### Marked Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marked Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut.21c9f6b63d74-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marked Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut.3849b78247ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marked Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut-pack.7f5977ed7fc4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marked Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut-pack.5127bc6d2dc4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marked Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut-plain.e1822d5cfda0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marked Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut-plain.2f2ce4b5da00-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 9 s, 7 s, 5 s at levels 1, 2 and 3. Requires [Heartseeker](/adapt/26-skill-ranged#heartseeker-ranged-heartseeker).

Passive: a sword hit makes the target your Trueflight lock (arrows you shoot curve to it) for a few seconds, so you can switch to a bow and fire without aiming at it while you draw. A lock you draw yourself still takes priority.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `9000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lockMillisByLevel` | `6000, 9000, 12000` | How long the sword lock lasts at levels 1, 2 and 3, in milliseconds. |

### Arrow Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte.6802b081a5a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte.376a87e0ddfa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arrow Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte-pack.d1710ff63646-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arrow Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte-pack.c1bb80baf5e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arrow Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte-plain.f502e4da9bc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arrow Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte-plain.1b47fbfd6974-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your raised shield blocks a projectile, your next arrow that hits a target within a few seconds deals Riposte Window's bonus damage (the extra damage your next sword hit gets after a shield block).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4500, 6000` | How long the bow riposte stays armed at levels 1, 2 and 3, in milliseconds. |

### Pulled Shafts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulled Shafts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts.6f1a922a280b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pulled Shafts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts.178cc3ee2543-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pulled Shafts, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts-pack.f619d109f974-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pulled Shafts, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts-pack.b0b5ea5795ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pulled Shafts, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts-plain.5cd3a54fc11f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pulled Shafts, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts-plain.83fa2c322a61-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Executioner's Edge](/adapt/30-skill-swords#executioners-edge-sword-executioners-edge).

Land a finishing blow with Duelist's Verdict to recover some of the arrows you recently shot into that target. Arrows from free shots, piercing arrows and arrows that another ability returned do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `2, 4, 6` | Most arrows one kill pulls back, at levels 1, 2 and 3. |
| `memoryMillis` | `60000` | How long an arrow you shot counts as stuck in a creature, in milliseconds. |

## Rift {#rift .pt-4 .pt-md-0}

Swords leading Rift makes the **Rifted Duelist**. [Swap lead to Rift](/adapt/mutation-abilities/rift#swords)

[← Previous](/adapt/mutation-abilities/swords#ranged "Far-Sighted Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#seaborne "Tidal Duelist")

### Rift Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge.9f684bb4680e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge.ea6a79db8f05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge-pack.cd1e30fc4a4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rift Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge-pack.acbcc24f78b1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge-plain.35649f1c230a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rift Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge-plain.c9ff6d57822e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4.5 s at levels 1, 2 and 3. Requires [Lunge Strike](/adapt/30-skill-swords#lunge-strike-sword-lunge-strike).

Sprint and left-click the air with a sword at a mob or player a few blocks beyond your reach to teleport right next to it. The swing lands as a hit when you arrive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `5, 6, 8` | Blocks past your reach the blink covers at levels 1, 2 and 3. |
| `reach` | `3` | Your normal reach in blocks; only creatures beyond it pull the blink. |
| `standOff` | `1.2` | Blocks short of the target you arrive. |

### Killing Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Killing Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step.e11eba39f615-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Killing Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step.49f0c8643ef1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Killing Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step-pack.16bf7671610c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Killing Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step-pack.000936c936c7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Killing Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step-plain.d72ff3ce7b46-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Killing Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step-plain.4111f173c1ef-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3. Requires [Rift Blink](/adapt/27-skill-rift#rift-blink-rift-blink).

Passive: a sword kill readies a free blink (no ender pearl) for a few seconds: press sneak in that time to teleport a short way in the direction you look. It works only while you have Phase Step.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `readyMillisByLevel` | `5000, 7500, 10000` | How long the free blink stays ready after a kill, in milliseconds, at levels 1, 2 and 3. |
| `blinkDistance` | `8` | Farthest the free blink carries you, in blocks. |
| `minDistance` | `2` | Shortest blink worth taking, in blocks. |

### Behind You

<div class="adapt-demo">
<video aria-label="First-person demonstration of Behind You" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you.959aa87a65ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Behind You" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you.d40ccd8a5054-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Behind You, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you-pack.aa37d1fa41eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Behind You, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you-pack.2ca289748704-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Behind You, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you-plain.1b1c1bde9415-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Behind You, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you-plain.e9877347f3c2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6.5 s, 5 s at levels 1, 2 and 3.

Passive: your riposte (the next sword hit after a hit lands on your raised shield, which Riposte Window makes stronger) teleports you a few blocks behind the target, facing it. Nothing happens when there is no safe ground there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6500, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksBehindByLevel` | `2, 3, 4` | Blocks past the target you land at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Swords leading Seaborne makes the **Tidal Duelist**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#swords)

[← Previous](/adapt/mutation-abilities/swords#rift "Rifted Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#stealth "Silent Duelist")

### Whirlpool Cyclone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whirlpool Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone.02bc64633bdc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Whirlpool Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone.2f3ecf6bed6c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Whirlpool Cyclone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone-pack.9757a523f854-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Whirlpool Cyclone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone-pack.b0d381458b6a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Whirlpool Cyclone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone-plain.e8e3521c08d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Whirlpool Cyclone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone-plain.61311471ef48-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a sword hit releases Tempest Flow's slash (a critical hit at full stacks that also cuts and bleeds the mobs around the target) while you are in water or rain, the mobs and players around you are dragged in toward you. Slashed targets standing in water or rain bleed for longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `4, 6, 8` | Blocks around you creatures are dragged in from at levels 1, 2 and 3. |
| `bleedScaleByLevel` | `1.25, 1.5, 2` | How much longer the slash bleed runs on wet targets at levels 1, 2 and 3, as a multiple. |
| `slashBleedMillis` | `5000` | Length of Tempest Flow's slash bleed, in milliseconds; the extra bleed starts when it ends. |
| `bleedPerPulse` | `0.6` | Damage of each extra bleed pulse. |
| `pullSpeedPerBlock` | `0.25` | Pull speed per block of distance. |
| `maxPullSpeed` | `1.2` | Most pull speed. |
| `pullLift` | `0.2` | Upward speed given with the pull. |
| `maxPulled` | `12` | Most creatures one slash drags in. |

### Kelp Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kelp Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/2-kelp-machete.483da9bf006f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kelp Machete, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/2-kelp-machete-pack.9a08288b3ec8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kelp Machete, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/2-kelp-machete-plain.ec004fafb21c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.2 s, 0.9 s, 0.6 s at levels 1, 2 and 3.

Passive: while you are in water, each Machete swing (left-click with a sword, which cuts plants in front of you) also cuts kelp and seagrass over a wider reach, and the kelp goes straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1200, 900, 600` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachMultiplierByLevel` | `2, 2.5, 3` | Machete's reach times this underwater, at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `24` | Most sea plants one swing cuts. |

### Brine Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte.ed8210fd3e71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte.d2bb7981ec14-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brine Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte-pack.42a535cab07b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brine Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte-pack.f6122a256bea-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brine Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte-plain.16c9f8bac9d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brine Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte-plain.f254c3eb94ba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Riposte Window](/adapt/30-skill-swords#riposte-window-sword-riposte-window).

A riposte slows the attacking creature to a crawl. In water or rain it also restores health and refills your air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks a riposte drags a creature down at each rank. |
| `healByLevel` | `1, 2, 3` | Health restored by a wet riposte at levels 1, 2 and 3; two points make one heart. |

## Stealth {#stealth .pt-4 .pt-md-0}

Swords leading Stealth makes the **Silent Duelist**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#swords)

[← Previous](/adapt/mutation-abilities/swords#seaborne "Tidal Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#taming "Wild Duelist")

### Unseen Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unseen Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade.909ccb92f2bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unseen Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade.9fc856e132cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unseen Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade-pack.66b7249a4b7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unseen Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade-pack.e6e03c038611-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unseen Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade-plain.f05f685cafa7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unseen Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade-plain.cb4597234276-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s.

Passive: a critical sword hit (one landed while falling) on a target that cannot see you bleeds it hard and stops its healing for a while. If it dies within a few seconds, you vanish (turn invisible and nearby mobs lose you), unless another mob is already hunting you. It needs Witherblade.

| Key | Default | What it does |
|---|---|---|
| `bleedPerPulseAtFirstLevel` | `0.6` | Bleed damage per pulse at level 1. |
| `bleedPerPulseAtTopLevel` | `1` | Bleed damage per pulse at the top level. |
| `bleedMillis` | `3000` | How long the bleed lasts, in milliseconds. |
| `killWindowMillis` | `3000` | Time after the hit in which the target's death hides you, in milliseconds. |
| `vanishMillis` | `2000` | How long you vanish after the kill, in milliseconds. |
| `huntRadius` | `16` | Reach in blocks within which another mob targeting you stops the vanish, and mobs lose you. |
| `cooldownMillis` | `20000` | Cooldown after a strike, in milliseconds. |

### Hamstring Fade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hamstring Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade.0d100b06a018-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hamstring Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade.cf43601640f4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hamstring Fade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade-pack.d22cabfa9927-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hamstring Fade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade-pack.258847b44b70-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hamstring Fade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade-plain.a6621dea40fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hamstring Fade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade-plain.74956f95a45d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after your Hamstring slows a mob (a sword hit on a running target slows it), sneak far enough away from it and it loses track of you, even if it was attacking you. It cannot target you again until the slow wears off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 3, 2` | Blocks you must sneak away from a hamstrung mob at levels 1, 2 and 3. |
| `maxMarks` | `128` | Most hamstrung mobs remembered at once across all players. |

### Blind Side

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blind Side" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side.ee8961b1efa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blind Side" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side.ce86dad869eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blind Side, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side-pack.6638ecb042cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blind Side, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side-pack.5e0d8940d2fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blind Side, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side-plain.9412b295bbc3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blind Side, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side-plain.4c3f53fbe21b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Executioner's Edge](/adapt/30-skill-swords#executioners-edge-sword-executioners-edge) and [Duelist's Verdict](/adapt/upgrades/swords#duelists-verdict-upgraded-swords-duelists-verdict).

In a one-on-one fight, a creature you first strike unseen stays blindsided for a few seconds: Executioner's Edge takes it at a higher share of its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraThresholdByLevel` | `0.1, 0.15, 0.2` | Share of max health added to the finishing threshold at levels 1, 2 and 3. |
| `executionThreshold` | `0.3` | Executioner's Edge's own finishing threshold as a share of max health; keep it at Duelist's Verdict's value. |
| `markMillis` | `8000` | Milliseconds a creature struck unseen stays blindsided. |

## Taming {#taming .pt-4 .pt-md-0}

Swords leading Taming makes the **Wild Duelist**. [Swap lead to Taming](/adapt/mutation-abilities/taming#swords)

[← Previous](/adapt/mutation-abilities/swords#stealth "Silent Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#tragoul "Sanguine Duelist")

### Blood Scent

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Scent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent.31965270be73-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Scent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent.28345f2f6723-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Scent, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent-pack.24abee99d680-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood Scent, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent-pack.5028366828f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Scent, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent-plain.e333a9b3790e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood Scent, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent-plain.6283d7c03503-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Bloody Blade](/adapt/30-skill-swords#bloody-blade-sword-bloody-blade).

Passive: a sword hit on a target that has Witherblade's Wither (your sword hits wither it, bleed it and stop its healing) sends your pets near it to attack it. From level 2, their bites on it renew the Wither and the no-healing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `2, 4, 16` | Most pets sent at the bleeding target at levels 1, 2 and 3. |
| `radiusByLevel` | `12, 16, 20` | Blocks around the bleeding target in which your pets answer, at levels 1, 2 and 3. |
| `refreshFromLevel` | `2` | Lowest level at which a sent pet's bite refreshes the bleed. |
| `huntMillis` | `10000` | How long a sent pet's bites count toward the refresh, in milliseconds. |

### Pack Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel.ca95d1c8bc07-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel.c273897a039b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Duel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel-pack.15be667dd730-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Duel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel-pack.e9f0a9ed246d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Duel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel-plain.7360824aedd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Duel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel-plain.1681aaf5a974-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Duelist's Focus](/adapt/30-skill-swords#duelists-focus-sword-duelists-focus).

Passive: hostile mobs and players busy fighting one of your pets near you do not count against Duelist's Verdict's duel (exactly one hostile mob or player near you). You keep its bonus damage and damage reduction against the one left for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRadiusByLevel` | `8, 12, 16` | Blocks from you a pet may fight a foe for that foe to be left out of the duel count, at levels 1, 2 and 3. |

### Pet Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte.dc65c7640565-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte.ec58797727b6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pet Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte-pack.26298a3da268-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pet Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte-pack.1adfaee018ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pet Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte-plain.6d183fd6ebf1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pet Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte-plain.e577fb373844-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a mob or player hits one of your pets near you, your Riposte Window arms as if you had blocked with a shield: your next sword hit within a few seconds deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | Blocks from you a struck pet may be at levels 1, 2 and 3. |
| `windowMillisByLevel` | `2000, 3000, 4000` | How long the riposte stays armed at levels 1, 2 and 3, in milliseconds. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Swords leading TragOul makes the **Sanguine Duelist**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#swords)

[← Previous](/adapt/mutation-abilities/swords#taming "Wild Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#unarmed "Iron-Fisted Duelist")

### Reaping Cyclone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone.10e51426cfbf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaping Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone.b7acf120ec06-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reaping Cyclone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone-pack.5bda2bb44f61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaping Cyclone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone-pack.c473e02ff5b3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reaping Cyclone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone-plain.9f2f56933cf3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaping Cyclone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone-plain.6f36f2edb3ea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mob hit by your Tempest Flow slash (a critical hit at full stacks that also cuts and bleeds the mobs around the target) that dies within a few seconds rises as a skeleton servant that fights for you for a short time. Only a few of these servants stand at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantMillisByLevel` | `15000, 22500, 30000` | How long a risen servant lasts at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 2, 2` | Servants this ability keeps up at once at levels 1, 2 and 3. |
| `killWindowMillis` | `6000` | Time after the slash in which a cut creature's death raises it, in milliseconds; the slash bleed runs 5 s. |

### Execution Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Execution Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/2-execution-burst.3a57a9d02c8a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Execution Burst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/2-execution-burst-pack.4c2a6307483d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Execution Burst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/2-execution-burst-plain.8b869013f5a0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Executioner's Edge](/adapt/30-skill-swords#executioners-edge-sword-executioners-edge) and [Corpse Explosion](/adapt/32-skill-tragoul#corpse-explosion-tragoul-corpse-explosion).

Passive: when your sword kills a target that was already at low health (Duelist's Verdict's finishing range), the body bursts a second time, dealing magic damage to the mobs and players around it on top of Plague Nova's blood nova. Your pets are spared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareMultiplierByLevel` | `1.25, 1.5, 2` | Corpse Explosion share of the dead mob's health, as a multiple, at levels 1, 2 and 3. |
| `healthShare` | `0.25` | Share of the dead mob's maximum health the base burst stands for. |
| `radius` | `4` | Radius of the extra burst in blocks. |
| `maxTargets` | `8` | Most creatures the extra burst hits. |
| `maxDamage` | `20` | Most damage the extra burst deals to one creature. |

### Marrow Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow.72276a20307c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow.2b4deb7b6fdf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marrow Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow-pack.fbb8abecee47-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marrow Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow-pack.4bfbbc43f420-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marrow Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow-plain.8e14479cdaab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marrow Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow-plain.b6764d1d6be5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: when Deathless spends a bone from your inventory to absorb part of a hit, you keep some of your Tempest Flow stacks (attack speed built by sword hits, which getting hurt normally ends), and all of them at level 3.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptStacksByLevel` | `1, 2, 99` | Blade Flow stacks kept through an absorbed hit, at levels 1, 2 and 3. |
| `allStacks` | `99` | Kept stack count at or above which the stat line reads as all stacks. |
| `flowWindowMillis` | `4500` | Milliseconds the restored stacks last without a new hit; match Tempest Flow's window. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Swords leading Unarmed makes the **Iron-Fisted Duelist**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#swords)

[← Previous](/adapt/mutation-abilities/swords#tragoul "Sanguine Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/taming#agility "Fleet Packmaster")

### Pommel Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pommel Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike.4ab829084bf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pommel Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike.81e23afe5788-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pommel Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike-pack.186a1f13ec07-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pommel Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike-pack.0583a6f8085d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pommel Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike-plain.5364dfebeb96-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pommel Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike-plain.0d1dae8b9fae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with your off hand empty, every few sword hits while you hold Tempest Flow stacks (attack speed built by sword hits) add a free punch that deals extra damage and stacks Slowness on the target. With Unbroken Combo, each punch also adds a combo stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyHitsByLevel` | `3, 3, 2` | Sword hits in Blade Flow per free punch, at levels 1, 2 and 3. |
| `punchShareByLevel` | `0.5, 0.75, 1` | Share of a fist's damage the free punch adds, at levels 1, 2 and 3. |
| `fistDamage` | `2` | Damage of a full fist punch. |
| `maxSlownessAmplifier` | `1` | Highest Slowness amplifier the punch's pressure builds to; 0 is Slowness I. |
| `slownessTicks` | `40` | Ticks the pressure's Slowness lasts. |

### Honed Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honed Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles.74a9dedd0d6d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Honed Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles.3ca7513282bc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Honed Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles-pack.a5c9ee72cd8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Honed Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles-pack.09b10a94bf3c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Honed Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles-plain.2070536b0d98-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Honed Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles-plain.0564f632aea6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Requires [Iron Fists](/adapt/33-skill-unarmed#iron-fists-unarmed-iron-fists).

Whetstone Ritual done with a bare hand hones your knuckles: Iron Fists hits harder for the ritual's time. A sharpened sword hones them too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `2, 3, 4` | Damage added to an Iron Fists hit at levels 1, 2 and 3. |
| `xpLevelCost` | `2` | Experience levels one bare-hand honing costs; Whetstone Ritual's default cost. |
| `ritualCooldownMillis` | `60000` | Time before the next sharpening of any kind, in milliseconds; Whetstone Ritual's default delay. |

### Broken Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Broken Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade.3f0bc740b226-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Broken Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade.10d904adf0bf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Broken Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade-pack.8ca1cd28ed51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Broken Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade-pack.79a8a7031cee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Broken Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade-plain.df7779adb937-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Broken Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade-plain.6d4bcf1ec14a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 4.5 s, 3 s at levels 1, 2 and 3. Requires [Combo Chain](/adapt/33-skill-unarmed#combo-chain-unarmed-combo-chain).

When you put your sword away or it breaks in a fight, your fists come up ready: Combo Chain starts with stacks on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 4500, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Combo Chain stacks you start with at levels 1, 2 and 3. |
| `fightMillis` | `5000` | How long after your last sword hit given, or hit taken with a sword out, you still count as fighting, in milliseconds. |
| `comboWindowMillis` | `3000` | How long the head start shows on the combo timer, in milliseconds. |

## Fuel

An upgrade that overcharges with Swords's Fuel takes 5 durability from your sword. The settings are in `adaptations/adapt/swords/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the sword. |

## See also

[← Stealth](/adapt/mutation-abilities/stealth) · [All mutations](/adapt/mutation-abilities) · [Taming →](/adapt/mutation-abilities/taming)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Swords upgrades](/adapt/upgrades/swords). Skill: [Swords](/adapt/30-skill-swords).
