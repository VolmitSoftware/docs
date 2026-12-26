---
title: "Mutation Abilities - Blocking"
description: "The abilities of every mutation Blocking leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Axes](/adapt/mutation-abilities/axes) · [All mutations](/adapt/mutation-abilities) · [Brewing →](/adapt/mutation-abilities/brewing)

Choose a partner below to see the three abilities you get when **Blocking** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/blocking/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/blocking/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Blocking leading Agility makes the **Fleet Bulwark**. [Swap lead to Agility](/adapt/mutation-abilities/agility#blocking)

[← Previous](/adapt/mutation-abilities/axes#unarmed "Iron-Fisted Reaver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#architect "Stonewrought Bulwark")

### Overvault

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overvault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault.7aaf86d18a12-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Overvault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault.2b2d0bcc64e0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Overvault, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault-pack.0d4cea079a5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Overvault, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault-pack.de82300c07d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Overvault, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault-plain.d92d34e680ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Overvault, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/1-overvault-plain.31ab2e200ace-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 7 s, 6 s, 5 s at levels 1, 2 and 3.

Parry a melee hit and jump within a moment to vault over the attacker and land behind it. Your next hit on it within a few seconds is a critical hit with bonus damage, and the vault returns a Skyrunner charge.

How to use: Parry, then jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `jumpWindowMillis` | `600` | Time after a parry that a jump still vaults, in milliseconds. |
| `maxVaultHeight` | `3` | Tallest attacker you can vault over, in blocks. |
| `landBehind` | `1.5` | How far past the attacker's centre you land, in blocks. |
| `clearance` | `0.4` | How far your feet clear the attacker's head at the top of the arc, in blocks. |
| `landingDropBlocks` | `2` | Deepest drop to the landing ground behind the attacker, in blocks. |
| `unsafeGround` | `"minecraft:cactus", "minecraft:magma_block", "minecraft:campfire", "minecraft:soul_campfire", "minecraft:sweet_berry_bush", "minecraft:powder_snow"` | Ground blocks you never land on. |
| `critBonusByLevel` | `0.4, 0.6, 0.8` | Bonus damage of the crit after a vault at levels 1, 2 and 3, as a share of the hit. |
| `critWindowMillis` | `2500` | Time after the vault that your next hit on the attacker crits, in milliseconds. |
| `loseTargetTicks` | `20` | Ticks a vaulted mob loses track of you. |
| `skyrunnerDelayTicks` | `2` | Ticks into the arc that the Skyrunner charge comes back, once you are off the ground. |

### Guarded Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride.bfb07ecd2411-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guarded Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride.82dc55f9605f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Guarded Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride-pack.47228bef33e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Guarded Stride, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride-pack.8ae7c5f2b764-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Guarded Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride-plain.d0eda4060536-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Guarded Stride, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/2-guarded-stride-plain.3320a0abff94-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while your shield is raised you walk at a steady pace instead of a crawl, and you step up full blocks without jumping.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `paceByLevel` | `0.4, 0.55, 0.7` | Share of your walking speed kept while blocking at levels 1, 2 and 3; vanilla keeps a fifth. |
| `extraStep` | `0.45` | Extra step height while blocking, in blocks. |

### Linebreaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Linebreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker.9d15f6a25d0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Linebreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker.980afc5836ab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Linebreaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker-pack.083ca10c843d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Linebreaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker-pack.d935dbc22de9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Linebreaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker-plain.337c87d30af8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Linebreaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-agility/3-linebreaker-plain.15ce72e1c6a0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Jump right after your shield blocks a hit to charge at the creatures in front of you. Everything in your path is hit, shoved aside and slowed, and shots from the front are blocked while you charge. The charge stops at walls, ledges and fluids.

How to use: Block a hit, then jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `jumpWindowMillis` | `600` | Time after a blocked hit that a jump still charges, in milliseconds. |
| `chargeBlocksByLevel` | `5, 7, 9` | Length of the charge at levels 1, 2 and 3, in blocks. |
| `chargeTicks` | `10` | Ticks the full charge takes. |
| `minChargeBlocks` | `1` | Shortest clear run that still charges, in blocks. |
| `damageByLevel` | `4, 6, 8` | Damage to each creature in the path at levels 1, 2 and 3. |
| `maxTargets` | `6` | Most creatures one charge strikes. |
| `durabilityPerTarget` | `2` | Shield durability spent on each creature struck. |
| `maxDropBlocks` | `2` | Deepest drop ahead the charge carries on over, in blocks. |
| `sweepWidth` | `1.2` | Width of the swept path, in blocks. |
| `sweepHeight` | `2` | Height of the swept path, in blocks. |
| `chargeDrop` | `-0.08` | Downward speed held through the charge, so it stays low to the ground. |
| `shoveBlocks` | `2` | How far each struck creature is shoved aside, in blocks. |
| `shoveSpeedPerBlock` | `0.45` | Shove speed per block of shove, as Bulwark Bash pushes. |
| `shoveLift` | `0.2` | Upward push of the shove. |
| `slowTicks` | `30` | Ticks of Slowness on a struck creature. |
| `slowAmplifier` | `1` | Slowness amplifier on a struck creature; 1 is Slowness II. |
| `playerSlowTicks` | `20` | Ticks of Slowness on a struck player. |
| `playerSlowAmplifier` | `0` | Slowness amplifier on a struck player; 0 is Slowness I. |
| `stopBlocks` | `"minecraft:fire", "minecraft:soul_fire", "minecraft:powder_snow", "minecraft:cactus", "minecraft:magma_block", "minecraft:sweet_berry_bush"` | Blocks the charge stops before, besides any fluid. |

## Architect {#architect .pt-4 .pt-md-0}

Blocking leading Architect makes the **Stonewrought Bulwark**. [Swap lead to Architect](/adapt/mutation-abilities/architect#blocking)

[← Previous](/adapt/mutation-abilities/blocking#agility "Fleet Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#axes "Cleaving Bulwark")

### Redoubt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Redoubt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt.888e464eab72-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Redoubt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt.9bb67d1fffc4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Redoubt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt-pack.77b43141f492-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Redoubt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt-pack.e3eb70f2c69f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Redoubt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt-plain.d6c37b3fae9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Redoubt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/1-redoubt-plain.1d9148942d40-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 8 s at levels 1, 2 and 3.

Press swap-hands with your shield raised to build a curved parapet with an arrow slit in front of you from blocks you carry. One stands at a time. Press it again, walk away or wait two minutes and the blocks fold back into your inventory. Blocks other players break are lost.

How to use: Raise the shield and press swap-hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Parapet width in blocks at levels 1, 2 and 3. |
| `height` | `2` | Parapet height in blocks. |
| `ahead` | `2` | Blocks in front of you the middle of the parapet rises. |
| `buildTicks` | `5` | Ticks the parapet takes to rise from one end to the other. |
| `durationMillis` | `120000` | Milliseconds the parapet stands before it folds. |
| `returnDistance` | `20` | Blocks you may walk from the parapet before it folds. |
| `refoldDistance` | `6` | Blocks within which swapping again folds the parapet; farther, it folds and raises a new one. |
| `watchTicks` | `5` | Ticks between checks that the owner is still near and alive. |
| `leaseMarginTicks` | `100` | Extra ticks the placed blocks are kept past the duration if the fold check fails. |

### Mortar Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash.6bb8d5904b09-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash.6b60d7630b54-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mortar Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash-pack.74f5abc94a67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mortar Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash-pack.3c53009f0e75-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mortar Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash-plain.e499db222ad7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mortar Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/2-mortar-bash-plain.4ec20ea688ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

Your shield bashes slam the target into a wall, laying one from your blocks if none is there, for bonus damage. A mob is bricked in for a few seconds. Players are only slowed. Bulwark Bash bashes about every 10 seconds; Tempered Aegis bashes more often.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slamDamageByLevel` | `4, 6, 8` | Extra damage of the slam at levels 1, 2 and 3. |
| `cellTicksByLevel` | `40, 60, 80` | Ticks the bricks around a mob stand at levels 1, 2 and 3. |
| `maxBricks` | `6` | Most bricks closing the cell around one mob, the backstop not counted. |
| `wallReach` | `2` | Blocks behind the target searched for a wall before one is laid. |
| `roofHeight` | `2` | Height above the mob's feet of the roof block that stops it jumping out. |
| `playerSlowTicks` | `20` | Ticks a bashed player is slowed. |
| `playerSlowAmplifier` | `1` | Slowness amplifier of a bashed player, 0 for Slowness I. |
| `leaseMarginTicks` | `20` | Extra ticks the bricks are kept past their time if the fold fails. |

### Warden of Works

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warden of Works" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works.652a815df217-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warden of Works" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works.7463af453188-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Warden of Works, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works-pack.3e2da6b9d65f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Warden of Works, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works-pack.eed01bcfd98a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Warden of Works, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works-plain.1f7f8c7be5f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Warden of Works, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-architect/3-warden-of-works-plain.8d930e7006f4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you carry a shield, creeper blasts, ghast fireballs and wither skulls near you leave every placed block standing, and endermen cannot lift placed blocks. Your shield wears a little for each blast it takes for your builds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `24, 32, 40` | Blocks from you within which blasts and endermen are held back, at levels 1, 2 and 3. |
| `blocksPerDurability` | `8` | Saved blocks that cost the shield one durability. |
| `blastSources` | `"minecraft:creeper", "minecraft:fireball", "minecraft:wither_skull", "minecraft:wither"` | Entity types whose explosions spare placed blocks. |

## Axes {#axes .pt-4 .pt-md-0}

Blocking leading Axes makes the **Cleaving Bulwark**. [Swap lead to Axes](/adapt/mutation-abilities/axes#blocking)

[← Previous](/adapt/mutation-abilities/blocking#architect "Stonewrought Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#brewing "Distilled Bulwark")

### Splitting Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard.4bd789d09317-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard.15605a24f747-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splitting Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard-pack.f8bb9f756690-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splitting Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard-pack.e5eee7efd1f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splitting Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard-plain.9ddebab569f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splitting Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/1-splitting-guard-plain.373dfe8c1edb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With an axe in hand, each hit your shield blocks adds a Sundering Cleave shred stack to the attacker, and a parry splits its armor fully. Your next axe hit on fully split armor within 3 seconds lands for bonus damage, once. A parry also disables a shield-holding attacker's shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.3, 0.45, 0.6` | Bonus damage of the axe hit on fully split armor at levels 1, 2 and 3. |
| `bonusWindowMillis` | `3000` | Milliseconds after a blocked hit that the bonus hit is still open. |
| `disableTicksByLevel` | `60, 80, 100` | Ticks a parried player's shield is disabled at levels 1, 2 and 3. |
| `stacksPerBlock` | `1` | Shred stacks one blocked hit adds. |
| `fallbackArmorPerStack` | `2` | Armor each stack strips when you do not hold Sundering Cleave. |
| `fallbackMaxStacks` | `5` | Most stacks one attacker carries when you do not hold Sundering Cleave. |
| `toughnessRatio` | `0.5` | Share of the armor strip also taken from armor toughness without Sundering Cleave. |
| `fallbackStackTicks` | `100` | Ticks a stack lasts when you do not hold Sundering Cleave. |

### Felling Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash.cb95a4503584-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash.7cba9e4e8c3c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felling Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash-pack.416ee6fda74a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felling Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash-pack.cb3d43d13b68-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felling Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash-plain.6b34ac272139-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felling Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/2-felling-bash-plain.3a97b1eecdd5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

A shield bash with an axe in your main hand fells the line behind your target. Each creature in the corridor takes a share of your axe's full hit and gains Sundering Cleave shred, and mobs are knocked back and held flat for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lineLengthByLevel` | `5, 6, 7` | Length of the felled line behind the target at levels 1, 2 and 3, in blocks. |
| `damageShareByLevel` | `0.7, 0.85, 1` | Share of the axe's own melee damage each creature takes at levels 1, 2 and 3. |
| `maxTargets` | `6` | Most creatures one bash fells, the target included. |
| `lineWidth` | `2` | Width of the line, in blocks. |
| `lineHeight` | `2` | Height the line reaches above and below the target's feet, in blocks. |
| `shredStacks` | `2` | Sundering Cleave shred stacks each felled creature gains. |
| `knockbackBlocks` | `2` | How far a felled creature is knocked back, in blocks. |
| `knockbackSpeedPerBlock` | `0.45` | Knockback speed per block of knockback, as Bulwark Bash pushes. |
| `knockbackLift` | `0.2` | Upward push of the knockback. |
| `knockdownTicks` | `30` | Ticks a felled mob is held down. |
| `slownessAmplifier` | `3` | Slowness amplifier of a felled mob; 3 is Slowness IV. |
| `noJumpAmplifier` | `128` | Jump Boost amplifier that stops a felled mob jumping. |

### Heartwood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood.59877079be6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heartwood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood.6ab7d8489792-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Heartwood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood-pack.9b61b9aa3d47-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Heartwood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood-pack.096fd274fc4c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Heartwood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood-plain.3cfe3ae72b67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Heartwood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-axes/3-heartwood-plain.d9ede8f56db4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With an axe in hand, hits your shield blocks grow bark. When you lower the shield, the bark turns into absorption hearts for 10 seconds. Unspent bark fades 8 seconds after your last block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `2, 2, 1` | Blocked hits per bark stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `4, 6, 8` | Most bark stacks held at levels 1, 2 and 3. |
| `absorptionPerStack` | `2` | Absorption points each stack turns into; 2 is one heart. |
| `durationTicks` | `200` | Ticks the absorption lasts. |
| `fadeMillis` | `8000` | Milliseconds after your last block that unspent bark fades. |

## Brewing {#brewing .pt-4 .pt-md-0}

Blocking leading Brewing makes the **Distilled Bulwark**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#blocking)

[← Previous](/adapt/mutation-abilities/blocking#axes "Cleaving Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#chronos "Timeless Bulwark")

### Guarded Sip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Sip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip.7185b4f1f0aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guarded Sip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip.a5403bb3924f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Guarded Sip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip-pack.df82151c253c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Guarded Sip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip-pack.72366bcda1d9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Guarded Sip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip-plain.ce23fe08d516-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Guarded Sip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/1-guarded-sip-plain.c4174b5ce1cf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you drink a potion with a shield in your off hand, the shield blocks hits from the front and you drink much faster. Harmful potions thrown at your raised shield go back to whoever threw them, and helpful ones are taken in whole.

How to use: Drink a potion with a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `vanillaDrinkTicks` | `32` | Ticks vanilla takes to drink a potion. |
| `drinkShareByLevel` | `0.5, 0.35, 0.2` | Share of the vanilla drink time a drink takes at levels 1, 2 and 3. |
| `graceMillis` | `500` | Milliseconds past the vanilla drink time a drink still counts as guarded, for lag. |
| `axeDisableTicks` | `100` | Ticks an axe hit takes the shield and the drink guard out, as vanilla disables a shield. |
| `returnSpeed` | `0.6` | Least speed of a potion sent back, in blocks per tick. |
| `gravity` | `0.05` | Gravity of a thrown potion, in blocks per tick squared, used to arc a returned potion onto its thrower. |
| `catchCueTicks` | `8` | Ticks the catch shows on the shield rim. |

### Tincture Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tincture Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash.3a6a6724aaee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tincture Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash.35b263beb64d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tincture Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash-pack.f1f62cbc1735-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tincture Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash-pack.4b00f31f33ec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tincture Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash-plain.f182a1c527a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tincture Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/2-tincture-bash-plain.5da13f020be0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When you bash, a harmful splash or lingering potion from your hotbar bursts on the target as a long lingering cloud. Against creatures its effects go one level past their brewed maximum. Harming is never boosted, and players get the normal strength.

How to use: Land a shield bash with a harmful splash or lingering potion in your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMultiplierByLevel` | `2, 2.5, 3` | How many times vanilla's cloud life the cloud lasts while creatures stand in it, at levels 1, 2 and 3. |
| `playerDurationMultiplier` | `1.5` | How many times vanilla's cloud life the cloud lasts when only players stand in it. |
| `radius` | `3` | Radius of the cloud in blocks. |
| `vanillaCloudTicks` | `600` | Life of a vanilla lingering cloud in ticks; Harming and Healing clouds keep it. |
| `pulseTicks` | `5` | Ticks between cloud pulses. |
| `reapplyTicks` | `20` | Ticks before the cloud doses the same creature again, as vanilla's reapply delay. |
| `lingerDivisor` | `4` | A lingering cloud gives this fraction of the potion's length per dose: the length is divided by it. |
| `instantCloudShare` | `0.5` | Share of a drink's Harming or Healing a cloud dose gives, as vanilla's clouds do. |

### Antidote Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Antidote Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim.8179c6b40719-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Antidote Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim.0f02a74424d7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Antidote Rim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim-pack.b84ce942afe7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Antidote Rim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim-pack.a1efd9ad8faa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Antidote Rim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim-plain.abc01f591c4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Antidote Rim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-brewing/3-antidote-rim-plain.bec439b19338-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Harmful effects that hit your raised shield from the front are caught in its rim. Your next bash or parry pours them onto the target, stronger and longer. Harmful effects on you wear off faster while you block.

How to use: Block brews and poison, then bash or parry.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capacityByLevel` | `2, 3, 4` | Caught effects the rim holds at levels 1, 2 and 3; the strongest are kept. |
| `pourDurationMultiplier` | `1.5` | Length of a poured effect on a creature, as a multiple of its caught length. |
| `playerPourDurationMultiplier` | `1` | Length of a poured effect on a player, as a multiple of its caught length. |
| `decayRateByLevel` | `2, 3, 4` | How many times faster harmful effects on you run out while you block, at levels 1, 2 and 3. |
| `decayPeriodTicks` | `10` | Ticks between decay steps while you block. |
| `pourTagTicks` | `20` | Ticks a poured effect stays tagged so no other rim can catch it back. |

## Chronos {#chronos .pt-4 .pt-md-0}

Blocking leading Chronos makes the **Timeless Bulwark**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#blocking)

[← Previous](/adapt/mutation-abilities/blocking#brewing "Distilled Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#crafting "Forged Bulwark")

### Held Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley.46b9ac868b0b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Held Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley.5cceb3541a53-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Held Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley-pack.3337080d05f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Held Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley-pack.16f15c86dff3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Held Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley-plain.05573b6a82d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Held Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/1-held-volley-plain.a1bcf9b4d59a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: shots your raised shield blocks stop and hang in the air in front of you, up to a cap. When you lower the shield, or after a while, they all fly back the way they came as your own shots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mostHeldByLevel` | `3, 5, 8` | Most projectiles held at once at levels 1, 2 and 3. |
| `returnSpeedByLevel` | `0.6, 0.8, 1` | Speed the held projectiles return at, as a share of how fast they came, at levels 1, 2 and 3. |
| `holdMillis` | `10000` | Longest a volley is held before it returns on its own, in milliseconds. |

### Stopped Clock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopped Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock.29f8ec2bb4a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopped Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock.5b88e4fbdac0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stopped Clock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock-pack.a391b09575b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stopped Clock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock-pack.5736efb2150d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stopped Clock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock-plain.eb66e42aeafe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stopped Clock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/2-stopped-clock-plain.22d813e89936-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

A parried melee attacker freezes in time. Your hits on a frozen mob are held and land together, stronger, when it thaws. Players are slowed and lose their swing instead, bosses only slow, and the same mob can be stopped once every 6 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freezeTicksByLevel` | `30, 40, 50` | Ticks a parried mob is stopped at levels 1, 2 and 3. |
| `heldBonusByLevel` | `0.25, 0.35, 0.5` | Extra damage on the held hits when they land, at levels 1, 2 and 3. |
| `perTargetCooldownMillis` | `6000` | Time before the same mob can be stopped again, in milliseconds. |
| `rootAmplifier` | `10` | Slowness amplifier that holds a mob where this platform cannot stop its time. |
| `playerSlowTicks` | `20` | Ticks a parried player is slowed. |
| `playerSlowAmplifier` | `2` | Slowness amplifier on a parried player; 2 is Slowness III. |
| `bossSlowTicks` | `40` | Ticks a parried boss is slowed instead of stopped. |
| `bossSlowAmplifier` | `2` | Slowness amplifier on a parried boss. |
| `maxTracked` | `256` | Most mobs remembered for the per-target limit before old ones are forgotten. |

### Hindsight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hindsight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight.266f6db34c6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hindsight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight.1e3ba455e598-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hindsight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight-pack.5400fbb4acb0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hindsight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight-pack.44e841423d34-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hindsight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight-plain.d3600ac74bf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hindsight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-chronos/3-hindsight-plain.ee6fa695102b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A hit that lands within 1.5 seconds of lowering your shield is rewound. The damage comes back over a second and the attacker is put back where it stood a second ago. Players and creatures that cannot be moved are pushed 3 blocks instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `1500` | How long after lowering the shield a hit is rewound, in milliseconds. |
| `historyMillis` | `1000` | How far back an attacker is put, in milliseconds. |
| `sampleToleranceMillis` | `500` | Longest gap between the wanted time and the nearest remembered position, in milliseconds. |
| `pushBlocks` | `3` | Blocks a player, or a creature that cannot be moved back, is pushed away. |
| `pushLift` | `0.2` | Upward speed added to the push. |
| `minRelocateBlocks` | `1` | Smallest move back, in blocks, that counts as a rewind; closer attackers are pushed instead. |
| `healTicks` | `20` | Ticks the damage takes to come back. |
| `healSteps` | `5` | Equal heals the refund is split into. |
| `sampleRadius` | `16` | Blocks around you whose creatures are remembered. |
| `maxTracked` | `24` | Most creatures remembered at once. |

## Crafting {#crafting .pt-4 .pt-md-0}

Blocking leading Crafting makes the **Forged Bulwark**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#blocking)

[← Previous](/adapt/mutation-abilities/blocking#chronos "Timeless Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#discovery "Wayfaring Bulwark")

### Shieldwright

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldwright" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright.44d9f7442d78-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shieldwright" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright.4255f271c323-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shieldwright, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright-pack.a0c471a319a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shieldwright, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright-pack.9c2b00343dae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shieldwright, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright-plain.273cb2d1a786-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shieldwright, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/1-shieldwright-plain.15398f58cebe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Unlocks two shield recipes. A Tower Shield guards from almost every side against creatures but slows you while raised. A Buckler gives you a much longer parry window and parries cost it nothing, but untimed blocks let part of the hit through. Both keep the enchantments of the shield you craft them from.

How to use: Craft a shield with 4 iron ingots or 1 iron ingot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `towerArcByLevel` | `270, 300, 330` | Arc a raised tower shield guards against creatures at levels 1, 2 and 3, in degrees. |
| `towerPlayerArc` | `210` | Arc a raised tower shield guards against players, in degrees. |
| `towerSpeedPenalty` | `0.5` | Share of walking speed lost while a tower shield is raised. |
| `towerDurabilityScale` | `2` | How many times a plain shield's durability a tower shield holds, and how much faster it wears. |
| `towerBashScale` | `2` | How much farther a bash with a tower shield throws the target. |
| `bucklerWindowByLevel` | `600, 750, 900` | Parry window with a buckler at levels 1, 2 and 3, in milliseconds. |
| `bucklerLeak` | `0.4` | Share of a hit an untimed buckler block lets through. |
| `bucklerBashScale` | `0.7` | Bulwark Bash cooldown multiplier with a buckler. |
| `parryWearGraceMillis` | `100` | How soon after a buckler parry shield wear counts as that parry's, in milliseconds. |

### Field Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage.0f3c67132fc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage.b16b7a3a80de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Salvage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage-pack.562cb71d228c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Salvage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage-pack.d9af0e46c70a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Salvage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage-plain.d189d1f0cc05-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Salvage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/2-field-salvage-plain.1ede021e260e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A parry against an armed mob tears off its weapon, or its best armor piece, and breaks it down into materials for you. The mob keeps fighting without it. Gear it picked up from the ground drops at its feet instead, unharmed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `salvageShareByLevel` | `0.5, 0.75, 1` | Share of a stripped piece's materials you get at levels 1, 2 and 3. |
| `pickedUpDropChance` | `1` | Drop chance at or above which a mob's gear counts as picked up and drops intact. |

### Field Pavise

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Pavise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise.3f5c9bf018aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Pavise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise.f17255754ecd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Pavise, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise-pack.5ae304077a35-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Pavise, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise-pack.81356989f7a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Pavise, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise-plain.ee3c4808f465-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Pavise, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-crafting/3-field-pavise-plain.2e6817351a36-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Craft Field Pavises from a shield, planks and iron. Plant one with right-click: it stands as cover and sends arrows and other shots back at whoever fired them. Right-click it to pick it up.

How to use: Right-click the ground with a Field Pavise to plant it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxPlacedByLevel` | `2, 3, 4` | Pavises you may have planted at once at levels 1, 2 and 3. |
| `reflectShareByLevel` | `0.5, 0.75, 1` | Share of a shot's damage it keeps when a pavise sends it back, at levels 1, 2 and 3. |
| `activeRange` | `48` | Farthest the owner may be from a pavise for it to send shots back, in blocks. |
| `idleMillis` | `120000` | How long since the owner last moved before pavises stop sending shots back, in milliseconds. |
| `axeDurabilityPerHit` | `5` | Pavise durability an axe hit takes. |
| `minReflectSpeed` | `1.2` | Least speed a returned shot flies at, in blocks per tick. |
| `reflectClearance` | `0.3` | How far off the face a returned shot starts, in blocks. |

## Discovery {#discovery .pt-4 .pt-md-0}

Blocking leading Discovery makes the **Wayfaring Bulwark**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#blocking)

[← Previous](/adapt/mutation-abilities/blocking#crafting "Forged Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#enchanting "Runic Bulwark")

### Weak Point

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/1-weak-point.cab73faec807-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weak Point, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/1-weak-point-pack.f9a7e26e6a47-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weak Point, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/1-weak-point-plain.d06c5cee398f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Parry a species you have studied and, for a few seconds, your hits on it ignore much of its armor and deal bonus damage. Better study means a bigger opening: below the Field Notes cap you get half. Bosses keep their armor; a parried player takes only a small bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `4000` | How long the opening lasts after a parry, in milliseconds. |
| `armorIgnoreByLevel` | `0.5, 0.75, 1` | Share of each hit that ignores the creature's armor at Field Notes cap, at levels 1, 2 and 3; bosses never lose armor. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Damage bonus on the creature at Field Notes cap, at levels 1, 2 and 3. |
| `playerBonusByLevel` | `0.1, 0.15, 0.2` | Damage bonus on a parried player at levels 1, 2 and 3; players never lose armor. |
| `belowCapShare` | `0.5` | Share of the payoff a species gives while its Field Notes are below the cap. |

### Foresight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foresight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight.e9a2b3d8c4e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Foresight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight.a99b0d8a2bdf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Foresight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight-pack.7bbee55a5436-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Foresight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight-pack.65d82b0a0aa7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Foresight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight-plain.21894a8d5ba5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Foresight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/2-foresight-plain.4da591f75535-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Against creatures whose Field Notes you have banked, your parry window is much longer and you can parry their shots, which fly back at the shooter. Your other parry effects fire on these parries too.

How to use: Raise your shield as a studied creature attacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMultiplierByLevel` | `2, 2.5, 3` | Parry window against a species at Field Notes cap, as a multiple of the plain 300 ms window, at levels 1, 2 and 3. |
| `belowCapShare` | `0.5` | Share of the extra window a species gives while its Field Notes are below the cap. |
| `outlineRadius` | `12` | Blocks around you in which studied creatures that are after you are outlined as you raise the shield. |
| `maxOutlined` | `8` | Most creatures outlined on one raise. |
| `minReturnSpeed` | `0.3` | Slowest speed a returned shot keeps, in blocks a tick; a slower one is sent along your aim. |
| `fallbackSpeed` | `1.6` | Speed of a returned shot sent along your aim, in blocks a tick. |
| `trailTicks` | `20` | Ticks the returned shot's trail lasts. |

### Spent Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spent Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore.398116d46db2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spent Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore.67bf294678af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spent Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore-pack.7f5efd528fd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spent Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore-pack.c28ef04d01ab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spent Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore-plain.28110bd465b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spent Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-discovery/3-spent-lore-plain.49d101260292-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 40 s, 35 s, 30 s at levels 1, 2 and 3.

Raise your shield and press swap-hands to spend experience levels on a ring of cover: shots from outside stop at its edge for several seconds. Shots from inside leave freely, and the ring stays where it rose.

How to use: Raise the shield, press swap-hands. Costs levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `40000, 35000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelCostByLevel` | `3, 3, 2` | Experience levels spent on each ring at levels 1, 2 and 3. |
| `radiusByLevel` | `4, 5, 6` | Ring radius at levels 1, 2 and 3, in blocks. |
| `durationTicksByLevel` | `120, 160, 200` | How long the ring stands at levels 1, 2 and 3, in ticks. |
| `ringHeight` | `8` | Blocks above the ground the ring reaches. |
| `ringDepth` | `2` | Blocks below the ground the ring reaches. |
| `scanMargin` | `3` | Blocks beyond the ring searched for incoming shots. |
| `maxScanned` | `64` | Most shots looked at around one ring each tick. |
| `dropSpeed` | `0.1` | Downward speed a stopped arrow or trident drops with, in blocks a tick. |
| `passingTypes` | `"minecraft:ender_pearl", "minecraft:eye_of_ender", "minecraft:fishing_bobber"` | Projectile types the ring lets through, such as thrown pearls. |
| `pointsPerBlock` | `6` | Glyph points drawn per block of ring radius in the plain look. |
| `motes` | `8` | Motes that rise from the ring each second in the plain look. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Blocking leading Enchanting makes the **Runic Bulwark**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#blocking)

[← Previous](/adapt/mutation-abilities/blocking#discovery "Wayfaring Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#excavation "Earthen Bulwark")

### Arcane Aegis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arcane Aegis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis.d243b6b6571d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arcane Aegis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis.9d54da8b96d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Arcane Aegis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis-pack.4aa954908fa2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Arcane Aegis, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis-pack.636758686128-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Arcane Aegis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis-plain.5f68ba397164-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Arcane Aegis, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/1-arcane-aegis-plain.4ea102ada1a3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While your shield faces it, harming magic, evoker fangs, guardian beams, dragon breath and the Warden's sonic boom are blocked by spending experience points for each point of damage stopped.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pointsPerDamageByLevel` | `4, 3, 2` | Experience points spent per point of damage stopped at levels 1, 2 and 3. |
| `damageTypes` | `"minecraft:magic", "minecraft:indirect_magic", "minecraft:dragon_breath", "minecraft:sonic_boom"` | Damage types a raised shield stops for experience. |
| `packTicks` | `8` | Ticks the glyph ring stays on the shield for resource pack viewers. |

### Runic Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runic Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte.9b32da348279-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Runic Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte.d9cba6a4f996-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Runic Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte-pack.7e3b4d600f55-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Runic Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte-pack.81eba27a46d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Runic Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte-plain.8cad5354a60f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Runic Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/2-runic-riposte-plain.711d01f2c06b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each melee hit your shield blocks triggers your weapon's enchantments on the attacker: damage enchantments deal their bonus, Fire Aspect sets it alight and Knockback throws it back.

How to use: Block with an enchanted weapon in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageMultiplierByLevel` | `1, 1.5, 2` | Multiplier on the weapon's enchantment damage bonus at levels 1, 2 and 3. |
| `fireTicksPerLevel` | `80` | Ticks of fire per Fire Aspect level on a creature. |
| `playerFireTicksPerLevel` | `40` | Ticks of fire per Fire Aspect level on a player. |
| `knockbackBlocksPerLevel` | `3` | Blocks of shove per Knockback level. |
| `speedPerBlock` | `0.2` | Shove speed per block of push. |
| `knockbackLift` | `0.25` | Upward push of the shove. |
| `armoredBonusPerLevel` | `1` | Flat damage per Density or Breach level against creatures wearing armor. |
| `playerShare` | `0.5` | Share of the enchantment damage dealt to players. |
| `packLegTicks` | `3` | Ticks per leg of the glyph's flight for resource pack viewers. |

### Unweaving Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unweaving Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash.a485573baa7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unweaving Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash.cdac5dc58a31-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unweaving Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash-pack.0955527ba689-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unweaving Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash-pack.2e5767b2dd94-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unweaving Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash-plain.1fb9d9188c27-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unweaving Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-enchanting/3-unweaving-bash-plain.f836fb20aef8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

Your bashes switch off the enchantments on the target's armor for a few seconds and interrupt a spell or potion being cast. A bashed vex is unmade.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `suppressTicksByLevel` | `80, 100, 120` | Ticks a creature's armor enchantments stay dark at levels 1, 2 and 3. |
| `playerSuppressTicksByLevel` | `30, 40, 50` | Ticks a player's armor enchantments stay dark at levels 1, 2 and 3. |
| `castBlockTicks` | `60` | Ticks an evoker, illusioner or witch cannot cast or drink after a bash. |
| `unmadeTicks` | `16` | Ticks a bashed vex takes to come apart. |
| `packTicks` | `12` | Ticks the dark rune ring shows for resource pack viewers. |

## Excavation {#excavation .pt-4 .pt-md-0}

Blocking leading Excavation makes the **Earthen Bulwark**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#blocking)

[← Previous](/adapt/mutation-abilities/blocking#enchanting "Runic Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#golemancy "Clockwork Bulwark")

### Ground Swell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Swell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell.2c3e8bb95ad0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Swell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell.9883caa87b16-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ground Swell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell-pack.9edd0722b299-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ground Swell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell-pack.6b041e81c0f4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ground Swell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell-plain.7ae5108cd94a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ground Swell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/1-ground-swell-plain.b7a772dd7173-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Press swap-hands with your shield raised to send a wave through the ground ahead. Creatures on it are thrown up and back and hurt, players for half damage, and shots in its path are stopped. The ground only seems to lift; no block changes.

How to use: Raise the shield and press swap-hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coneLengthByLevel` | `7, 9, 11` | How far the wave rolls at levels 1, 2 and 3, in blocks. |
| `damageByLevel` | `4, 6, 8` | Damage to each creature on the wave at levels 1, 2 and 3. |
| `playerDamageShare` | `0.5` | Share of the damage a player takes. |
| `waveTicks` | `20` | Ticks the wave takes to roll its full length. |
| `spread` | `0.45` | Sideways growth of the cone per block of length. |
| `knockbackBlocks` | `3` | Blocks a creature is knocked back. |
| `knockSpeedPerBlock` | `0.3` | Shove speed per block of knockback. |
| `launchSpeed` | `0.55` | Upward speed given to a creature on the wave. |
| `verticalReach` | `2.5` | Blocks above and below the wave a creature is still caught. |
| `rowMargin` | `0.6` | Blocks each row of the wave reaches beyond its edge, so thin creatures are not skipped. |
| `maxTargets` | `24` | Most creatures one wave strikes. |

### Turf Ram

<div class="adapt-demo">
<video aria-label="First-person demonstration of Turf Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram.91e018225439-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Turf Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram.5bb36f2c2169-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Turf Ram, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram-pack.608060c61c44-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Turf Ram, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram-pack.32ad2af15bbb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Turf Ram, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram-plain.3c2a7408cd35-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Turf Ram, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/2-turf-ram-plain.1142f87f7dc7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak behind a raised shield facing dirt, grass, clay or other soft ground with a shovel on your hotbar and press swap-hands. After a short crack you ram a tunnel through the ground, digging it with your best hotbar shovel into your inventory. Creatures in the line are hurt, knocked aside and slowed, and shots from the front are blocked. It stops at stone, sand, gravel, fluids and gaps of open air wider than two blocks.

How to use: Sneak, raise the shield, face soft ground, press swap-hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 6, 8` | Blocks the ram drives forward at levels 1, 2 and 3. |
| `widthByLevel` | `1, 1, 2` | Width of the tunnel at levels 1, 2 and 3, in blocks. |
| `height` | `2` | Height of the tunnel, in blocks. |
| `damageByLevel` | `4, 6, 8` | Damage to each creature in the line at levels 1, 2 and 3. |
| `windupTicks` | `4` | Ticks the face cracks before the ram starts. |
| `driveTicks` | `12` | Ticks the ram takes to drive its full length. |
| `breakLead` | `1` | Columns the ram breaks ahead of where it has reached. |
| `maxAirGap` | `2` | Longest stretch of open air the ram crosses, in blocks. |
| `maxBlocks` | `32` | Most blocks one ram breaks. |
| `sweepHalfWidth` | `0.9` | Half width of the box swept for creatures along the line, in blocks. |
| `sweepHeight` | `2` | Height of the box swept for creatures, in blocks. |
| `exitRadius` | `1` | Blocks around the exit where creatures are also struck. |
| `knockbackBlocks` | `3` | Blocks a struck creature is knocked aside. |
| `knockSpeedPerBlock` | `0.3` | Shove speed per block of knockback. |
| `knockLift` | `0.2` | Upward push of the knockback. |
| `slowTicks` | `40` | Ticks of Slowness on a struck creature; players are only pushed. |
| `slowAmplifier` | `1` | Slowness amplifier on a struck creature; 1 is Slowness II. |
| `maxTargets` | `16` | Most creatures one ram strikes. |
| `softBlocks` | `"minecraft:dirt", "minecraft:grass_block", "minecraft:podzol", "minecraft:mycelium", "minecraft:coarse_dirt", "minecraft:rooted_dirt", "minecraft:clay", "minecraft:mud", "minecraft:moss_block", "minecraft:soul_soil", "minecraft:snow_block"` | Soft blocks the ram breaks; stone, sand and gravel are never on this list. |
| `fallingBlocks` | `"minecraft:sand", "minecraft:red_sand", "minecraft:gravel", "minecraft:anvil", "minecraft:chipped_anvil", "minecraft:damaged_anvil", "minecraft:pointed_dripstone"` | Blocks that fall when what holds them is broken, besides any concrete powder; the ram stops before a column under one. |
| `stopBlocks` | `"minecraft:fire", "minecraft:soul_fire", "minecraft:powder_snow", "minecraft:cactus", "minecraft:magma_block", "minecraft:sweet_berry_bush"` | Blocks the ram stops before besides fluids. |

### Mudslide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mudslide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/3-mudslide.bd100d5af7c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mudslide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/3-mudslide-pack.28abe211873b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mudslide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-excavation/3-mudslide-plain.64564997db2e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Every parry while you stand on natural ground flings a clod of it into the attacker's face: damage, blindness, a slog and a shove back. Players are blinded only briefly and not slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `4, 6, 8` | Clod damage at levels 1, 2 and 3. |
| `blindTicks` | `20` | Ticks of Blindness on a creature. |
| `playerBlindTicks` | `10` | Ticks of Blindness on a player. |
| `slowTicks` | `40` | Ticks of Slowness on a creature; players are not slowed. |
| `slowAmplifier` | `1` | Slowness amplifier on a creature; 1 is Slowness II. |
| `pushBlocks` | `2` | Blocks the attacker is pushed back. |
| `pushSpeedPerBlock` | `0.3` | Shove speed per block of push. |
| `pushLift` | `0.15` | Upward push of the shove. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Blocking leading Golemancy makes the **Clockwork Bulwark**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#blocking)

[← Previous](/adapt/mutation-abilities/blocking#excavation "Earthen Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#herbalism "Verdant Bulwark")

### Iron Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter.4d2d8ea727e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Iron Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter.6b661f61cad2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Counter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter-pack.66544411da03-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Counter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter-pack.cefb90271523-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Counter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter-plain.a488c3933ed6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Counter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/1-iron-counter-plain.510872ab9ec2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Every parry sends the combat golems you own nearby, and your Bulwark Golem wherever it stands, leaping at the attacker to strike it. Each Counter Guard stack the parry spent adds to every blow. Each golem answers once every four seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leapRange` | `16` | Blocks from you a bound golem may stand and still answer. |
| `bulwarkRange` | `32` | Blocks from you your Bulwark Golem may stand and still answer. |
| `maxGolemsByLevel` | `3, 4, 5` | Most golems that answer one parry at levels 1, 2 and 3. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Extra damage per Counter Guard stack the parry spent, at levels 1, 2 and 3. |
| `perGolemCooldownMillis` | `4000` | Time one golem waits before it answers again, in milliseconds. |
| `fallbackPunch` | `15` | Strike damage when the golem's attack damage cannot be read. |
| `leapApex` | `1.5` | How high the leap arc peaks above its higher end, in blocks. |
| `arcStep` | `0.5` | Distance between arc checks, in blocks. |
| `arcLow` | `0.5` | Height above the golem's feet of the low arc check, in blocks. |
| `arcHigh` | `2.2` | Height above the golem's feet of the high arc check, in blocks. |
| `landShort` | `1.6` | How far short of the attacker the golem lands, in blocks. |
| `strikeReach` | `3` | Blocks from the attacker within which the golem strikes. |
| `stepStrikeTicks` | `2` | Ticks after a far Bulwark Golem steps in before it strikes. |
| `pathTicks` | `60` | Ticks a golem walks toward the attacker before it gives up. |
| `pathSpeed` | `1.2` | Walking speed of a golem that goes on foot. |

### Bulwark Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem.429ffa56866b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem.372150c53cee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulwark Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem-pack.52e0be0f7d33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulwark Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem-pack.0c39bc54f182-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulwark Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem-plain.79beb1b46435-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulwark Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/2-bulwark-golem-plain.ed03238a146f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 90 s, 80 s, 70 s at levels 1, 2 and 3.

Call an iron golem bound to you. It fights beside you, and mobs whose hits your shield blocks turn on it instead. It drops nothing and counts as your golem for every Golemancy effect while it stands.

How to use: Raise the shield and press swap-hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `90000, 80000, 70000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeTicksByLevel` | `600, 700, 800` | How long the golem stands at levels 1, 2 and 3, in ticks. |
| `spawnAhead` | `2` | Blocks in front of you the golem stands up. |
| `golemHeight` | `2.7` | Height of the room the golem needs, in blocks. |
| `golemWidth` | `1.4` | Width of the room the golem needs, in blocks. |
| `findRange` | `32` | Blocks from you to look for your standing golem when a mob hands off. |
| `playerDamageShare` | `0.5` | Share of its damage the golem does to players, where harming them is allowed. |
| `assembleChips` | `12` | Metal chips thrown by plain clients when the golem forms. |
| `crumbleChips` | `14` | Metal chips thrown by plain clients when the golem crumbles. |
| `tetherPoints` | `6` | Points of the tether line plain clients see when a mob hands off. |

### Anvil Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anvil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw.bb6d3afbbfc3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anvil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw.10a1c5543b4e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Anvil Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw-pack.cc4a68d0db59-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Anvil Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw-pack.4267949ef537-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Anvil Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw-plain.1bb0e60f4837-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Anvil Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-golemancy/3-anvil-throw-plain.3cf46efacc2f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

A landed bash throws the mob toward your nearest combat golem instead of away from you. The golem catches it and slams it into the ground. Bosses and players are not thrown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRange` | `24` | Blocks from the bashed mob the golem may stand, at any level. |
| `throwBlocksByLevel` | `6, 8, 10` | How far the mob is thrown at levels 1, 2 and 3, in blocks. |
| `slamMultiplierByLevel` | `1.5, 2, 2.5` | The golem's attack damage times this is the slam, at levels 1, 2 and 3. |
| `fallbackAttack` | `15` | Slam damage when the golem's attack damage cannot be read. |
| `catchReach` | `2.5` | Blocks from the golem within which it catches the mob. |
| `trackTicks` | `40` | Ticks the thrown mob is watched for a catch. |
| `wallMargin` | `0.6` | Blocks of clear room kept short of a wall in the mob's path. |
| `minThrowBlocks` | `1` | Shortest throw worth making, in blocks. |
| `blocksPerSpeed` | `2.2` | Blocks of throw per point of launch speed on level ground. |
| `throwLift` | `0.3` | Upward speed of the throw. |
| `slamLaunch` | `0.9` | Upward speed the slam launches the mob at. |
| `leapApex` | `1.5` | How high a far golem's leap peaks above its higher end, in blocks. |
| `pathSpeed` | `1.2` | Walking speed of a far golem whose leap is refused. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Blocking leading Herbalism makes the **Verdant Bulwark**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#blocking)

[← Previous](/adapt/mutation-abilities/blocking#golemancy "Clockwork Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#hunter "Feral Bulwark")

### Hive Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hive Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard.ff4dc224dd50-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hive Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard.8477e3e9b583-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hive Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard-pack.c9b0775bb086-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hive Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard-pack.90ba56def0ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hive Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard-plain.04f54ed7ad45-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hive Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/1-hive-guard-plain.b1695bed738d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each melee hit your shield blocks releases a bee that swarms your attacker, stinging and poisoning it a few times before it flies off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxAliveByLevel` | `3, 4, 6` | Most of your bees alive at once at levels 1, 2 and 3. |
| `stings` | `3` | Times one bee stings before it flies off. |
| `lifeTicks` | `300` | Ticks a bee lives before it vanishes. |
| `wildBeesByLevel` | `1, 2, 3` | Wild bees that join each release at levels 1, 2 and 3. |
| `beeRadius` | `16` | Blocks around you wild bees answer from. |
| `burstTicks` | `10` | Ticks the shield's burst takes to reach the attacker on screen. |

### Bramble Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash.4130092e6cf2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash.47407d6dbe33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bramble Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash-pack.99b5df212686-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bramble Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash-pack.aa414dcc417c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bramble Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash-plain.0071e26cc62f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bramble Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/2-bramble-bash-plain.1befc1430b21-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

Your shield bash raises a patch of berry brambles around the target for several seconds. Everything caught in it is slowed and cut while it moves. You walk through your own brambles.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `3, 3, 5` | Width of the square patch at levels 1, 2 and 3, in blocks. |
| `durationTicksByLevel` | `120, 160, 200` | Ticks the patch stands at levels 1, 2 and 3. |
| `damageByLevel` | `1, 1.5, 2` | Damage of one cut at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Share of the cut that hurts a player. |
| `cutIntervalTicks` | `10` | Ticks between cuts on one creature. |
| `moveThreshold` | `0.003` | Blocks a creature must move between cuts. |
| `slowTicks` | `10` | Ticks of slowness each tick in the patch refreshes. |
| `slowAmplifier` | `0` | Slowness amplifier of the patch, 0 for Slowness I. |
| `maxTracked` | `256` | Most creatures remembered for the cut timer. |

### Spider's Parlour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spider&#x27;s Parlour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour.1cef5136f503-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spider&#x27;s Parlour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour.6f7012508a0f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spider&#x27;s Parlour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour-pack.a14ecd36aa01-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spider&#x27;s Parlour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour-pack.e213f634c1d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spider&#x27;s Parlour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour-plain.485493f1fda8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spider&#x27;s Parlour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-herbalism/3-spiders-parlour-plain.923f67c4e0ca-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A perfect guard spins a web: whatever struck your shield is caught in cobweb at its feet, and blocked archers are webbed where they stand.

How to use: Perfect guard a melee hit, or block a shot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `meleeHoldTicksByLevel` | `40, 60, 80` | Ticks a melee attacker is held at levels 1, 2 and 3. |
| `archerHoldTicksByLevel` | `30, 40, 50` | Ticks an archer is held at levels 1, 2 and 3. |
| `archerRangeByLevel` | `24, 32, 40` | Farthest an archer can be webbed from you at levels 1, 2 and 3, in blocks. |
| `spacingTicks` | `80` | Ticks before the same attacker can be webbed again. |
| `playerSlowTicks` | `20` | Ticks of slowness a player gets instead of a web. |
| `playerSlowAmplifier` | `2` | Slowness amplifier a player gets, 2 for Slowness III. |
| `strandTicks` | `6` | Ticks the strands take to reach the attacker on screen. |
| `maxTracked` | `256` | Most attackers remembered for the spacing timer. |

## Hunter {#hunter .pt-4 .pt-md-0}

Blocking leading Hunter makes the **Feral Bulwark**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#blocking)

[← Previous](/adapt/mutation-abilities/blocking#herbalism "Verdant Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#kinetics "Kinetic Bulwark")

### Guarded Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/1-guarded-instinct.0d349abe6853-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Guarded Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/1-guarded-instinct-pack.b5f43960e537-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Guarded Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/1-guarded-instinct-plain.a0d9e9e76a8c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Each hit your shield blocks triggers your Hunter struck boons as if it had landed, and makes the attacker glow for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of the blocked hit's damage the boons count as taken, at levels 1, 2 and 3. |
| `glowTicks` | `200` | Ticks the attacker glows for you. |

### Snare Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash.53847ec566d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snare Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash.111ad335f72e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snare Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash-pack.8793277bd916-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snare Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash-pack.ee1b4a52d987-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snare Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash-plain.0ed41375f29b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snare Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/2-snare-bash-plain.3555bdf3564c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

A landed bash roots the mob in place and starts your Apex Predator stacks on it already high. Players are slowed instead and start with fewer stacks, and bosses take the stacks without being rooted. Without Apex Predator, your next three hits on the target hit harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `30, 40, 50` | Ticks a mob is rooted at levels 1, 2 and 3; bosses are never rooted. |
| `rootAmplifier` | `6` | Root strength as Snare Line's amplifier; 6 or more stops it entirely. |
| `stacksByLevel` | `4, 6, 8` | Apex Predator stacks put on a mob at levels 1, 2 and 3, up to Apex's own cap. |
| `playerStacksByLevel` | `2, 3, 4` | Apex Predator stacks put on a player at levels 1, 2 and 3. |
| `playerSlowTicks` | `20` | Ticks a player is slowed instead of rooted. |
| `playerSlowAmplifier` | `1` | Slowness amplifier on a player; 1 is Slowness II. |
| `flatBonusByLevel` | `0.3, 0.45, 0.6` | Bonus on your next hits at levels 1, 2 and 3 when you hold no Apex Predator. |
| `flatHits` | `3` | Hits that flat bonus lasts for. |
| `flatMillis` | `10000` | Milliseconds the flat bonus waits for its hits before it lapses. |
| `playerShare` | `0.5` | Share of the flat bonus a player target takes. |

### Quarry Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark.1d8d94db143c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark.532a8df56ba6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quarry Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark-pack.5edd1ad97a22-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quarry Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark-pack.b0fe16620b62-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quarry Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark-plain.2f49f99197be-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quarry Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-hunter/3-quarry-mark-plain.86975c7b9ac0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A shot your shield blocks marks its shooter. You see it through walls, move faster toward it, and your first melee hit on it deals bonus damage. A marked player holds the mark for a shorter time and takes half the bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillis` | `15000` | Milliseconds a creature shooter stays marked. |
| `playerMarkMillis` | `5000` | Milliseconds a player shooter stays marked. |
| `speedByLevel` | `0.2, 0.4, 0.4` | Speed gained while closing on the quarry at levels 1, 2 and 3, as a share of walking speed. |
| `bonusByLevel` | `0.5, 0.75, 1` | Extra damage of the first melee hit on the quarry at levels 1, 2 and 3. |
| `playerBonusShare` | `0.5` | Share of that bonus a marked player takes. |
| `approachBlocks` | `0.15` | Blocks the distance must shrink between two checks to count as moving toward the quarry. |
| `speedTicks` | `7` | Ticks each speed boost lasts before the next check renews it. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Blocking leading Kinetics makes the **Kinetic Bulwark**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#blocking)

[← Previous](/adapt/mutation-abilities/blocking#hunter "Feral Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#nether "Infernal Bulwark")

### Recoil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil.543a99ab1dbf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Recoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil.efb4dc8d13eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Recoil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil-pack.3fc42805a73f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Recoil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil-pack.e6d843108f30-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Recoil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil-plain.bcfae2e3ead9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Recoil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/1-recoil-plain.bb85c0765e28-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Hits your shield blocks store their force. Your next mace or spear hit within 4 seconds of the last block releases it as extra damage and knockback. Players take half, from at most 12 stored. Blocked arrows still fly back faster, once every 2 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `20, 30, 40` | Most force stored at levels 1, 2 and 3, in points of blocked damage. |
| `releaseShareByLevel` | `0.6, 0.8, 1` | Share of the stored force a release adds as damage at levels 1, 2 and 3. |
| `playerCap` | `12` | Most stored force a release on a player spends. |
| `playerShare` | `0.5` | Share of the release a player takes. |
| `windowMillis` | `4000` | Time after the last block in which a hit still releases the force, in milliseconds. |
| `knockbackPerDamage` | `0.06` | Knockback speed per point of released damage. |
| `maxKnockback` | `1.6` | Most knockback speed of one release. |
| `ringRadiusBase` | `0.6` | Radius of the release ring before any force, in blocks. |
| `ringRadiusPerDamage` | `0.05` | Ring radius added per point of released damage, in blocks. |
| `maxRingRadius` | `2.5` | Widest release ring, in blocks. |
| `arrowSpeedByLevel` | `1.3, 1.6, 2` | Speed of a blocked arrow sent back, as a multiple of how fast it came, at levels 1, 2 and 3. |
| `arrowCooldownMillis` | `2000` | Time between arrows sent back, in milliseconds. |

### Primed Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Primed Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash.6b5fe97ebb13-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Primed Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash.1a41cdb9fb0b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Primed Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash-pack.e7de182ee3f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Primed Smash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash-pack.046c83c4eeef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Primed Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash-plain.1e6037607de7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Primed Smash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/2-primed-smash-plain.c9f1695a43df-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3.5 s, 3 s at levels 1, 2 and 3.

After a parry with a mace in hand, your next mace hit within 1.5 seconds lands as a smash from several blocks up, with its area knockback and the mace's enchantments, without falling. Against players it counts as a 2 block smash.

How to use: Parry with a mace in hand, then swing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3500, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `4, 6, 8` | Smash height at levels 1, 2 and 3, in blocks. |
| `playerHeight` | `2` | Smash height against another player, in blocks. |
| `windowMillis` | `1500` | Time after a parry in which a mace hit still smashes, in milliseconds. |
| `smashRadius` | `3.5` | Radius of the smash's area knockback and ring, in blocks. |
| `smashKnockback` | `0.9` | Knockback speed of the area knockback where the platform plays no smash. |
| `maxThrown` | `8` | Most creatures the area knockback throws where the platform plays no smash. |
| `windBurstLiftByLevel` | `1.15, 1.45, 1.7` | Upward launch of Wind Burst levels 1, 2 and 3 where the platform plays no smash. |

### Momentum Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash.66fd31c3e292-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Momentum Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash.98f282fc6648-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Momentum Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash-pack.f566e07d509a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Momentum Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash-pack.085832c976d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Momentum Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash-plain.c8d1768925ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Momentum Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-kinetics/3-momentum-bash-plain.668c6a3d7b09-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

Your shield bashes deal more damage and knockback the faster you are moving. The creature flies off for up to a second, hurting itself on the first wall it meets and knocking down every creature it runs into. Players take at most 4 extra and are only thrown; bosses take the damage but stay put.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerSpeedByLevel` | `1.5, 2, 2.5` | Bonus damage per block per second of your speed at levels 1, 2 and 3. |
| `maxBonus` | `12` | Most bonus damage one bash gains. |
| `playerMaxBonus` | `4` | Most bonus damage one bash gains against a player. |
| `minSpeed` | `1` | Slowest speed that adds anything, in blocks per second. |
| `throwPerSpeed` | `0.06` | Throw speed per block per second of your speed, in blocks per tick. |
| `maxThrowSpeed` | `1` | Fastest throw, in blocks per tick. |
| `throwLift` | `0.25` | Upward speed of the throw. |
| `flightTicks` | `20` | Longest the thrown creature flies as a missile, in ticks. |
| `minFlightSpeed` | `0.08` | Slowest level speed that still counts as flight, in blocks per tick. |
| `impactPerSpeed` | `1` | Impact damage per block per second of the missile's speed, to itself on a wall and to each creature it hits. |
| `maxImpactDamage` | `12` | Most damage one impact deals. |
| `contactReach` | `0.2` | Extra reach round the missile in which it hits creatures, in blocks. |
| `knockdownTicks` | `30` | Ticks of Slowness on a creature the missile bowls over. |
| `knockdownAmplifier` | `3` | Slowness amplifier on a creature the missile bowls over; 3 is Slowness IV. |
| `bowlKnockback` | `0.5` | Push on a creature the missile bowls over, in blocks per tick. |
| `bowlLift` | `0.2` | Upward push on a creature the missile bowls over. |

## Nether {#nether .pt-4 .pt-md-0}

Blocking leading Nether makes the **Infernal Bulwark**. [Swap lead to Nether](/adapt/mutation-abilities/nether#blocking)

[← Previous](/adapt/mutation-abilities/blocking#kinetics "Kinetic Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#pickaxes "Deep Bulwark")

### Ember Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard.444ff5f45583-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard.c94ab079250b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ember Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard-pack.e8788b3f2a23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ember Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard-pack.bf8ee9cd5ff3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ember Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard-plain.6e0d67da4b01-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ember Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/1-ember-guard-plain.b921224a5e51-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Ghast fireballs, blaze charges and wither skulls your shield blocks fly back as soul fire, which hurts even fire-immune creatures. Creatures that hit your shield burn with soul fire for a few seconds, players for half as much.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnDamageByLevel` | `1, 1.25, 1.5` | Share of a returned shot's impact damage at levels 1, 2 and 3. |
| `fireballDamage` | `6` | Impact damage of a ghast fireball against a fire-immune creature, before the level share. |
| `blazeChargeDamage` | `5` | Impact damage of a blaze charge against a fire-immune creature, before the level share. |
| `witherSkullDamage` | `8` | Impact damage of a wither skull against a fire-immune creature, before the level share. |
| `soulBurnSecondsByLevel` | `3, 4, 5` | Seconds a creature that hits your shield burns with soul fire at levels 1, 2 and 3. |
| `soulBurnDamageByLevel` | `1, 1.5, 2` | Soul burn damage per second at levels 1, 2 and 3; it ignores fire immunity. |
| `playerSoulBurnShare` | `0.5` | Share of the soul burn a player attacker takes. |

### Infernal Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Infernal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash.8c0938a990b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Infernal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash.9e20b3b404a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Infernal Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash-pack.32c7b696744c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Infernal Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash-pack.5b8b984ebbe7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Infernal Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash-plain.74c960b9400a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Infernal Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/2-infernal-bash-plain.9c7dba743421-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

Your shield bash bursts into hellfire, burning and hurting every creature close to the target and throwing the target back further. Fire-immune creatures only feel the shove; players take half the damage and burn for 2 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `4` | Radius of the burst around the bashed target, in blocks. |
| `damageByLevel` | `4, 6, 8` | Fire damage to each creature in the burst at levels 1, 2 and 3. |
| `burnTicksByLevel` | `100, 140, 180` | Ticks each creature burns at levels 1, 2 and 3. |
| `knockbackBlocks` | `2` | Extra blocks the bashed target is thrown back. |
| `playerShare` | `0.5` | Share of the damage a player in the burst takes. |
| `playerBurnTicks` | `40` | Ticks a player in the burst burns. |

### Withering Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry.5e2033c845e3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry.f0f792db99ce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Withering Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry-pack.bb7266cc0653-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Withering Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry-pack.5d0c218147d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Withering Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry-plain.8afbd5af6f74-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Withering Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-nether/3-withering-parry-plain.9039d4528134-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each parry withers the attacker and stops it healing for the same time. Players get Wither I and half the time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `witherTicksByLevel` | `60, 80, 100` | Ticks of Wither, and of no healing, at levels 1, 2 and 3. |
| `amplifier` | `1` | Wither amplifier on a creature; 1 is Wither II. |
| `playerAmplifier` | `0` | Wither amplifier on a player; 0 is Wither I. |
| `playerTimeShare` | `0.5` | Share of the time a player attacker is withered and kept from healing. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Blocking leading Pickaxes makes the **Deep Bulwark**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#blocking)

[← Previous](/adapt/mutation-abilities/blocking#nether "Infernal Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#ranged "Far-Sighted Bulwark")

### Rubble Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rubble Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard.7fbb373730ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rubble Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard.b6994be09095-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rubble Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard-pack.d5f01176d338-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rubble Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard-pack.a1c34520b97a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rubble Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard-plain.93bc7eb23107-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rubble Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/1-rubble-guard-plain.ea825317a253-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mining natural stone and ore with a pickaxe fills your shield with rubble. While it holds rubble, your raised shield also blocks creatures from the sides and behind, and blocked hits use rubble instead of durability.

How to use: Mine, then block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `32, 48, 64` | Most rubble the shield holds at levels 1, 2 and 3. |
| `damagePerRubble` | `2` | Damage one rubble stops from the sides or behind. |
| `playerSideShare` | `0.5` | Share of a player's side or rear hit the rubble stops. |

### Ceiling Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ceiling Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt.1cb9aa695c44-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ceiling Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt.40586b600aef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ceiling Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt-pack.533745ff5982-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ceiling Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt-pack.4087c0ce42d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ceiling Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt-plain.473060b017aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ceiling Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/2-ceiling-debt-plain.c1d6c6bceab2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

A parry underground brings part of the ceiling down on the attacker, hurting it and burying a mob for a moment. The stone goes back up after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `2, 2, 3` | Width of the dropped slab at levels 1, 2 and 3, in blocks. |
| `damageByLevel` | `4, 6, 8` | Damage the slab deals at levels 1, 2 and 3. |
| `buryTicksByLevel` | `40, 50, 60` | Ticks a mob stays buried, and the slab stays down, at levels 1, 2 and 3. |
| `buryDepth` | `1.4` | Blocks a buried mob sinks into the floor. |
| `reach` | `4` | Blocks above the attacker's head the ceiling may be. |
| `columnScan` | `8` | Blocks checked above the slab for loose or wet rock, and below it for a floor when lowering. |
| `restoreGraceTicks` | `20` | Extra ticks the stone may stay down if the restore is late. |

### Working Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Working Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard.05d2657390af-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Working Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard.40f5277cdc65-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Working Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard-pack.5c4196245ce8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Working Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard-pack.12e28fac9697-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Working Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard-plain.c41397282a69-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Working Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-pickaxe/3-working-guard-plain.6466fac44f64-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

For a moment after each swing at stone or ore, your off-hand shield blocks hits from any side as if raised, at a cost in durability.

How to use: Carry a shield in the off hand and keep mining.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `1500` | How long the guard holds after each swing or break, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of a stopped hit's damage the shield takes at levels 1, 2 and 3. |
| `intervalMillisByLevel` | `1500, 1000, 750` | Least time between two stopped hits at levels 1, 2 and 3, in milliseconds. |
| `durabilityPerHit` | `2` | Shield durability each stopped hit costs when no rubble pays it. |
| `knockbackShare` | `0.5` | Share of the knockback a stopped hit still gives. |
| `axeDisableTicks` | `100` | Ticks an axe hit disables the shield for, as vanilla does. |

## Ranged {#ranged .pt-4 .pt-md-0}

Blocking leading Ranged makes the **Far-Sighted Bulwark**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#blocking)

[← Previous](/adapt/mutation-abilities/blocking#pickaxes "Deep Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#rift "Rifted Bulwark")

### Pavise Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pavise Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw.5d581ef4352b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pavise Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw.dfa442a762ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pavise Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw-pack.a0965a0855d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pavise Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw-pack.1658d70eee47-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pavise Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw-plain.77b42435dc5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pavise Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/1-pavise-draw-plain.b0677b9dbc95-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you draw a bow or charge a crossbow with a shield in your off hand, the shield blocks hits from the front. A shot that strikes it early in the draw goes back at its shooter. Each hit blocked during a draw makes your next arrow a full-power critical shot. An axe hit still disables the shield.

How to use: Draw a bow or charge a crossbow with a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnWindowMillis` | `300` | Milliseconds from the start of a draw in which a shot that hits the guard is sent back at its shooter. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra damage of the arrow loosed after a blocked hit, at levels 1, 2 and 3. |
| `primedMillis` | `20000` | Milliseconds a blocked hit keeps the next arrow primed. |
| `axeDisableTicks` | `100` | Ticks an axe hit takes the shield out, as vanilla disables a shield. |
| `fullBowSpeed` | `3` | Launch speed of a full bow draw, in blocks per tick. |
| `fullCrossbowSpeed` | `3.15` | Launch speed of a crossbow shot, in blocks per tick. |
| `minReturnSpeedSquared` | `0.08` | Squared speed under which a returned shot is aimed along the shield instead. |
| `fallbackSpeed` | `1.2` | Speed of a returned shot that has to be aimed along the shield, in blocks per tick. |
| `launchers` | `"minecraft:bow", "minecraft:crossbow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Ricochet Mirror

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ricochet Mirror" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror.1e8c117792c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ricochet Mirror" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror.950585e84af8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ricochet Mirror, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror-pack.07e843da1826-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ricochet Mirror, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror-pack.681a9cfc3d6e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ricochet Mirror, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror-plain.b3d45840ef19-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ricochet Mirror, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/2-ricochet-mirror-plain.f39fca7eb711-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Shots your shield sends back fly as Stormshot arrows: faster, harder, piercing, and bouncing on through nearby enemies, rooting every mob they hit. A player who shot you is hit once by the plain return.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedBonusByLevel` | `0.65, 0.9, 1.15` | Extra launch speed of a sent-back shot at levels 1, 2 and 3. |
| `pierceByLevel` | `1, 2, 3` | Targets a sent-back shot pierces at levels 1, 2 and 3. |
| `bouncesByLevel` | `2, 3, 4` | Further enemies the sent-back shot bounces on to at levels 1, 2 and 3. |
| `bounceRadius` | `8` | Blocks a bounce reaches to the next enemy. |
| `rootTicks` | `30` | Ticks a mob the shot strikes is rooted in place. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Borrowed Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver.bacea3a21c69-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver.d0a86ac3b375-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver-pack.ea18dcd649e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver-pack.282a8c03ab5f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver-plain.2a1e893f109d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-ranged/3-borrowed-quiver-plain.53433947c5fa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrows your shield blocks stay caught in it, tipped effects kept. Your next full bow draw looses your arrow and every held arrow together in a fan. Held arrows cannot be picked up and vanish if unused.

How to use: Block arrows, then draw a bow fully.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `6, 9, 12` | Blocked arrows the shield holds at levels 1, 2 and 3. |
| `fanDegrees` | `20` | Width of the fan the held arrows and your own leave in, in degrees. |
| `expireMillis` | `30000` | Milliseconds a held arrow stays in the shield unused. |
| `fullDrawForce` | `0.95` | Bow force from which a draw counts as full. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

## Rift {#rift .pt-4 .pt-md-0}

Blocking leading Rift makes the **Rifted Bulwark**. [Swap lead to Rift](/adapt/mutation-abilities/rift#blocking)

[← Previous](/adapt/mutation-abilities/blocking#ranged "Far-Sighted Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#seaborne "Tidal Bulwark")

### Rift Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/1-rift-parry.f2a2c91d7ddf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rift Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/1-rift-parry-pack.15d4a180d0e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/1-rift-parry-plain.07875aab9271-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Parry a shot (raise your shield just before it lands, facing it) from a shooter within range, and you teleport beside the shooter, facing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 18, 24` | Blocks to the farthest shooter you can blink to at levels 1, 2 and 3. |

### Displacer Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Displacer Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash.23d020285556-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Displacer Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash.967f72ffa30d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Displacer Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash-pack.de39b791ac2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Displacer Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash-pack.cae3a8efa6e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Displacer Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash-plain.cf08290fea61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Displacer Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/2-displacer-bash-plain.c8d836c73e60-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your shield bash knocks a hostile mob through a rift, landing it several blocks away and confused. Players, bosses, pets, named, leashed or ridden mobs, villagers and golems are only knocked back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `8, 12, 16` | Farthest blocks a bashed mob is knocked through the rift at levels 1, 2 and 3. |
| `minimumBlocks` | `2` | Nearest blocks a rift may land the mob; closer than this it is only knocked back. |
| `confusedTicks` | `60` | Ticks a displaced mob cannot pick a target. |

### Interdiction

<div class="adapt-demo">
<video aria-label="First-person demonstration of Interdiction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction.017e43b64ed7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Interdiction" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction.077efd226f57-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Interdiction, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction-pack.dee118d26140-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Interdiction, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction-pack.585a68287ab4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Interdiction, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction-plain.865a73116356-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Interdiction, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-rift/3-interdiction-plain.a220200dfe65-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While your shield is raised, endermen and shulkers near you cannot teleport, and ender pearls and chorus fruit landing near you fail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 16, 20` | Blocks around you where teleports fail at levels 1, 2 and 3. |
| `ringPeriodTicks` | `10` | Ticks between redraws of the plain ring while you block. |
| `ringPointsPerBlock` | `4` | Ring particles per block of radius for viewers without cues. |
| `ringLift` | `0.1` | Blocks above your feet the plain ring is drawn. |
| `fallbackHeight` | `1.8` | Height of the failed-teleport rift when the teleporter has no body height. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Blocking leading Seaborne makes the **Tidal Bulwark**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#blocking)

[← Previous](/adapt/mutation-abilities/blocking#rift "Rifted Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#stealth "Silent Bulwark")

### Breakwater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breakwater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater.9cba2d9837b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breakwater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater.b6fa3d92dd5d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breakwater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater-pack.69f276298b89-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breakwater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater-pack.b0907cf44d66-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breakwater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater-plain.4fb0ecc2dc86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breakwater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/1-breakwater-plain.8b617ad98045-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are wet, each hit your raised shield blocks adds 1 absorption up to a cap, and it refills as long as you stay wet. Every few blocked hits call Storm Strike lightning on the attacker; players are struck every 3rd blocked hit at most. Tridents your shield blocks fly back, Drowned throws included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardPerBlock` | `1` | Absorption each blocked hit adds while wet. |
| `capByLevel` | `6, 10, 14` | Most absorption the ward builds to at levels 1, 2 and 3; it refills while you are wet. |
| `strikeEveryByLevel` | `3, 2, 1` | Blocked hits between lightning strikes on the attacker at levels 1, 2 and 3. |
| `playerStrikeEvery` | `3` | Fewest blocked hits between strikes when the attacker is a player. |

### Spindrift Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spindrift Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry.391cf2abfff1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spindrift Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry.42424eef9d12-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spindrift Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry-pack.496fc4a4a8cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spindrift Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry-pack.7489f453ceca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spindrift Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry-plain.48763789cf86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spindrift Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/2-spindrift-parry-plain.eff87acaf31f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Parry a hit while a trident sits on your hotbar and you spin through the attacker in a Riptide surge, on land or in water. Everything you pass takes the trident's attack damage and is shoved 2 blocks aside. Impaling adds its bonus on water creatures only. With Channeling, the first creature hit in a thunderstorm is struck by lightning. The trident stays on your hotbar. You stop at walls, ledges and lava.

How to use: Carry a trident on your hotbar and parry.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `6, 8, 10` | Length of the spin at levels 1, 2 and 3, in blocks. |
| `spinTicks` | `8` | Ticks the full spin takes. |
| `minSpinBlocks` | `1` | Shortest clear run that still spins, in blocks. |
| `tridentDamage` | `9` | Damage to each creature passed: the trident's own attack damage. |
| `impalingPerLevel` | `2.5` | Extra damage per Impaling level on water creatures. |
| `channelingDamage` | `5` | Damage of the Channeling bolt on the first creature hit in a thunderstorm. |
| `maxTargets` | `8` | Most creatures one spin hits. |
| `maxDropBlocks` | `2` | Deepest drop ahead the spin carries on over, in blocks. |
| `sweepWidth` | `1.4` | Width of the swept path, in blocks. |
| `sweepHeight` | `2` | Height of the swept path, in blocks. |
| `spinDrop` | `-0.08` | Downward speed held through the spin, so it stays low to the ground. |
| `knockbackBlocks` | `2` | How far each creature hit is shoved aside, in blocks. |
| `knockbackSpeedPerBlock` | `0.45` | Shove speed per block of shove, as Bulwark Bash pushes. |
| `knockbackLift` | `0.2` | Upward push of the shove. |
| `aquaticTypes` | `"minecraft:drowned", "minecraft:guardian", "minecraft:elder_guardian", "minecraft:squid", "minecraft:glow_squid", "minecraft:dolphin", "minecraft:turtle", "minecraft:axolotl", "minecraft:tadpole"` | Creature types that count as water creatures for Impaling besides the water and fish kinds. |
| `stopBlocks` | `"minecraft:lava", "minecraft:fire", "minecraft:soul_fire", "minecraft:powder_snow", "minecraft:cactus", "minecraft:magma_block", "minecraft:sweet_berry_bush"` | Blocks the spin stops before. |

### Tidal Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash.84ac1532da5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tidal Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash.1da10a1a764d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tidal Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash-pack.0877bfcd9c78-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tidal Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash-pack.68068c30fa94-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tidal Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash-plain.86a8bd2f10b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tidal Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-seaborne/3-tidal-bash-plain.3cf459b06559-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

Every landed bash breaks like a wave: creatures in a cone in front of you are shoved back and soaked, players half as far and for half as long. Your melee and trident hits on a soaked creature call Storm Strike as if you were wet, and Impaling counts it as wet. The wave puts out fire on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushByLevel` | `4, 6, 8` | Blocks the wave shoves each creature at levels 1, 2 and 3. |
| `soakTicks` | `120` | Ticks a creature stays soaked. |
| `playerSoakTicks` | `60` | Ticks a player stays soaked. |
| `playerShare` | `0.5` | Share of the shove a player takes. |
| `coneBlocks` | `6` | Length of the wave cone, in blocks. |
| `coneHalfDegrees` | `45` | Half angle of the wave cone, in degrees. |
| `coneHeight` | `2` | Height the wave reaches above and below the bash, in blocks. |
| `maxTargets` | `16` | Most creatures one wave sweeps. |
| `impalingPerLevel` | `2.5` | Extra damage per Impaling level on a soaked creature that vanilla Impaling would skip. |

## Stealth {#stealth .pt-4 .pt-md-0}

Blocking leading Stealth makes the **Silent Bulwark**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#blocking)

[← Previous](/adapt/mutation-abilities/blocking#seaborne "Tidal Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#swords "Bladed Bulwark")

### Hunkered Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunkered Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down.cc0cc72f0b0e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunkered Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down.c7e21f8512ea-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hunkered Down, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down-pack.36dcfc1ca828-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hunkered Down, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down-pack.f7b72e8ebb45-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hunkered Down, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down-plain.63225f85c943-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hunkered Down, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/1-hunkered-down-plain.75c0cd8db826-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Crouch behind a shield to lose pursuers and evade arrows from behind. Leave cover to knock nearby enemies that lost your trail off their feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hideMillisByLevel` | `1000, 750, 500` | Time in the stance before mobs lose track of you at levels 1, 2 and 3, in milliseconds. |
| `rearMissByLevel` | `0.4, 0.7, 1` | Chance an arrow from behind misses you in the stance at levels 1, 2 and 3. |
| `loseTrackRadius` | `24` | Blocks around you in which mobs lose track of you. |
| `maxMobs` | `24` | Most mobs that lose track of you at once. |
| `hittingMillis` | `3000` | How recently a mob must have hit you to keep tracking you, in milliseconds. |
| `knockback` | `0.6, 0.9, 1.2` | Speed of the push when leaving cover in blocks per tick. |

### Parry Fade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parry Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade.e47745f0ff3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Parry Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade.250536ee6f87-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Parry Fade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade-pack.0193f3592e5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Parry Fade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade-pack.c0de80d18eba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Parry Fade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade-plain.4d4755c74db5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Parry Fade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/2-parry-fade-plain.ffd5cf19a2c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Parry to slip aside and leave a double in your place. Your first melee strike against the distracted attacker deals extra damage and knocks it away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepBlocksByLevel` | `1, 2, 2` | Blocks you slip aside at levels 1, 2 and 3. |
| `decoyTicksByLevel` | `40, 60, 80` | Ticks the shadow holds the attacker at levels 1, 2 and 3. |
| `ambushShare` | `0.5, 0.75, 1` | Bonus on your first hit against a distracted attacker. |

### Ghost Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghost Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board.1b4d2d99aad3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghost Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board.213b63bd2b82-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ghost Board, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board-pack.4216f6f94313-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ghost Board, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board-pack.ab7543940522-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ghost Board, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board-plain.3341926424f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ghost Board, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-stealth/3-ghost-board-plain.063343b72c4c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Blocking refills a ghost shield. While it holds, distant enemies lose sight of you. Close enemies can still attack and an unblocked hit pauses the refill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillPerSecondByLevel` | `0.5, 0.75, 1` | Absorption refilled each second while blocking at levels 1, 2 and 3. |
| `maxBuffer` | `6` | Most absorption the buffer holds. |
| `pauseMillis` | `4000` | Time an unblocked hit pauses the refill, in milliseconds. |
| `visibleRange` | `9, 6, 4` | Distance in blocks from which nearby enemies can see past the board. |

## Swords {#swords .pt-4 .pt-md-0}

Blocking leading Swords makes the **Bladed Bulwark**. [Swap lead to Swords](/adapt/mutation-abilities/swords#blocking)

[← Previous](/adapt/mutation-abilities/blocking#stealth "Silent Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#taming "Wild Bulwark")

### Parry Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parry Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut.ddc46dc50ceb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Parry Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut.1f51e44eb76a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Parry Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut-pack.758dfee2152d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Parry Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut-pack.91aa1a23ab8e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Parry Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut-plain.12e2c4991282-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Parry Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/1-parry-cut-plain.c6871961aae8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Parry with a sword to cut back immediately. The riposte makes the attacker bleed, reaches critical damage and hamstrings at the top rank.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitShareByLevel` | `1, 1.25, 1.5` | Share of your sword hit the cut deals at levels 1, 2 and 3. |
| `fallbackSwordDamage` | `6` | Sword hit used when the attack damage attribute cannot be read. |
| `bleedPerPulse` | `0.5` | Bleed damage per pulse, as Bloody Blade deals. |
| `bleedMillis` | `1000` | How long the bleed lasts, in milliseconds. |
| `hamstringLevel` | `3` | Level from which the cut also hamstrings. |
| `hamstringSlow` | `0.3` | Share of movement speed the hamstring takes away. |
| `hamstringTicks` | `40` | Ticks the hamstring lasts. |

### Interposed Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Interposed Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark.9ab88c6c8634-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Interposed Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark.17094996a086-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Interposed Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark-pack.eed0466770a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Interposed Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark-pack.43d2d34a4dcd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Interposed Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark-plain.1abd88e39d01-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Interposed Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/2-interposed-mark-plain.f8ff16f84085-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 9 s, 7 s, 5 s at levels 1, 2 and 3.

When something hits an ally, pet or villager beside you while your shield is up, it is marked. Your sword hits on it deal more for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `9000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Extra sword damage on the marked attacker at levels 1, 2 and 3. |
| `markMillis` | `5000` | How long a mark lasts, in milliseconds. |

### Steady Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow.4d61ae44388e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steady Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow.bdfa360452cb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steady Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow-pack.0665c048748f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steady Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow-pack.bd19ab1a120e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steady Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow-plain.a5f00ff765a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steady Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-swords/3-steady-flow-plain.6b30a60b6a57-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sword strikes and blocks build Blade Flow. Each stack speeds up your swings and strengthens your next cuts while the rhythm lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `3, 2, 1` | Blocked hits with a sword in hand that build one flow stack at levels 1, 2 and 3. |
| `stackCap` | `5` | Most flow stacks, each giving ten percent attack speed. |
| `windowMillis` | `4000` | How long the flow lasts after the last hit that built it, in milliseconds. |
| `cutPerStack` | `0.05, 0.075, 0.1` | Extra sword damage per active flow stack. |

## Taming {#taming .pt-4 .pt-md-0}

Blocking leading Taming makes the **Wild Bulwark**. [Swap lead to Taming](/adapt/mutation-abilities/taming#blocking)

[← Previous](/adapt/mutation-abilities/blocking#swords "Bladed Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#tragoul "Sanguine Bulwark")

### Shieldbearer's Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldbearer's Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack.2313575876fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shieldbearer&#x27;s Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack.e2e166a30daf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shieldbearer's Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack-pack.da05691b22a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shieldbearer&#x27;s Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack-pack.94ca4edb30cb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shieldbearer's Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack-plain.a7e24b2d324c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shieldbearer&#x27;s Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/1-shieldbearers-pack-plain.38e05555c0eb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while your shield is raised, your pets standing close behind you take no damage from shots coming from the front and heal a little each second. Pets behind your planted Living Wall (your shield set down as a glass wall) get the same cover.

| Key | Default | What it does |
|---|---|---|
| `depthAtFirstLevel` | `3` | How far behind you or the wall a pet is covered at level 1, in blocks. |
| `depthAtTopLevel` | `6` | How far behind you or the wall a pet is covered at the top level, in blocks. |
| `halfWidthAtFirstLevel` | `1.5` | How far to either side a pet is covered at level 1, in blocks. |
| `halfWidthAtTopLevel` | `2.5` | How far to either side a pet is covered at the top level, in blocks. |
| `healPerSecondAtFirstLevel` | `0.5` | Health a covered pet regains each second at level 1. |
| `healPerSecondAtTopLevel` | `1.5` | Health a covered pet regains each second at the top level. |
| `cooldownMillis` | `0` | Cooldown after a stopped shot, in milliseconds. |

### Pet Interpose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose.84dd961b086d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose.4781f0d2c0ee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pet Interpose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose-pack.5d93e53e3a78-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pet Interpose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose-pack.62a1c358c3a4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pet Interpose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose-plain.8498f933a0a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pet Interpose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/2-pet-interpose-plain.12909295157f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak while blocking with a shield, and part of the damage your pets near you take lands on your shield as lost durability instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.55, 0.7` | Share of a pet's hit your shield takes at levels 1, 2 and 3. |
| `rangeByLevel` | `8, 12, 16` | Blocks from you a pet is covered at levels 1, 2 and 3. |

### Pack Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter.d28544f74409-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter.eed6c8e6cd46-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Counter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter-pack.628a11f243e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Counter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter-pack.2ca63d713ba6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Counter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter-plain.d1dab801aa5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Counter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-taming/3-pack-counter-plain.9e0dc39e76ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike the attacker back. When something hits one of your pets near you, one stack is spent to strike that attacker back too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | Blocks from you a pet is guarded at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Blocking leading TragOul makes the **Sanguine Bulwark**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#blocking)

[← Previous](/adapt/mutation-abilities/blocking#taming "Wild Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/blocking#unarmed "Iron-Fisted Bulwark")

### Leeching Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leeching Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard.5040880d9a38-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leeching Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard.1488ad0f5a38-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Leeching Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard-pack.4763d867a359-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Leeching Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard-pack.0723425c7e81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Leeching Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard-plain.6de0bac30b18-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Leeching Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/1-leeching-guard-plain.d707fdeca57e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Blocked blows drain health from attackers. Hard hits return more health, and a counter heals you for a share of its damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `willOfPainDrain` | `1.25` | Will of Pain's drain at its middle level, the base of the blocked-hit drain. |
| `drainShareByLevel` | `0.5, 0.75, 1` | Share of that drain each blocked hit takes at levels 1, 2 and 3. |
| `counterHealByLevel` | `0.15, 0.25, 0.35` | Share of a counter strike's damage healed at levels 1, 2 and 3. |
| `extraShare` | `0.5` | Extra drain per blocked damage point above four. |
| `extraCap` | `5` | Maximum extra drain before level scaling. |

### Marrow Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim.59ebca2d296c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim.7b40f3ac70cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marrow Rim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim-pack.eb8cb84c5b04-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marrow Rim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim-pack.7b5d920a5618-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marrow Rim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim-plain.bd7d84206a9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marrow Rim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/2-marrow-rim-plain.f0ff1653e8cc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When a bone takes the wear of a blocked hit, fragments form a ward that absorbs damage from the next attack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a bone takes the wear at levels 1, 2 and 3. |
| `wardByLevel` | `2, 3, 4` | Absorption gained from each spent bone. |
| `wardCap` | `12` | Most absorption this ward can grant. |

### Final Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Final Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry.91334a6de465-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Final Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry.06705405dc31-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Final Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry-pack.96e652fc6582-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Final Parry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry-pack.9d5e7860ade4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Final Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry-plain.65c684c15a58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Final Parry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-tragoul/3-final-parry-plain.6c683b440d47-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Parry a hit or shot from a mob at low health (raise your shield just before it lands, facing the attacker) to kill the mob outright. Its body then bursts, damaging the hostile mobs around it. Bosses and players are never killed this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthShareByLevel` | `0.2, 0.25, 0.3` | Share of its health at or below which a parried mob dies, at levels 1, 2 and 3. |
| `overkill` | `1000` | Damage dealt beyond the mob's health and absorption, to get past its armor. |
| `novaRadius` | `4` | Blocks around the finished mob the blood nova reaches. |
| `novaBaseDamage` | `3` | Flat blood nova damage to each enemy it reaches. |
| `novaHealthShare` | `0.2` | Share of the finished mob's most health added to the nova damage. |
| `novaMaxDamage` | `16` | Most blood nova damage to one enemy. |
| `novaMaxTargets` | `8` | Most enemies one blood nova damages. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Blocking leading Unarmed makes the **Iron-Fisted Bulwark**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#blocking)

[← Previous](/adapt/mutation-abilities/blocking#tragoul "Sanguine Bulwark") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#agility "Fleet Alchemist")

### Catch and Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch and Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw.444cacedef0a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catch and Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw.74c912b9187b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Catch and Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw-pack.c58d4060157a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Catch and Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw-pack.438c1b70b1f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Catch and Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw-plain.9248786e4379-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Catch and Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/1-catch-and-throw-plain.2ce0b401572c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Parry a melee hit from a mob (raise your shield just before it lands, facing the attacker) to grab it and hold it in front of you. Punch, stop sneaking or wait to throw it where you look. If it hits a wall, it uses up your counter stacks and takes damage for each. Every hit you block adds one, up to a cap. Bosses cannot be grabbed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `30, 50, 70` | Ticks you can hold the grabbed attacker at levels 1, 2 and 3. |
| `stacksSpentByLevel` | `2, 3, 4` | Most counter stacks a wall hit spends at levels 1, 2 and 3. |
| `holdDistance` | `1.8` | Blocks in front of your eyes the attacker is held. |
| `throwSpeed` | `1.6` | Speed of the throw. |
| `throwLift` | `0.3` | Upward speed added to the throw. |
| `flightTicks` | `20` | Ticks a thrown mob is watched for a wall hit. |
| `wallStop` | `0.3` | Share of its throw speed below which a thrown mob counts as stopped by a wall. |
| `maxMassByLevel` | `40, 80, 160` | Heaviest creature a real hold can lift at levels 1, 2 and 3, where real holds exist. |

### Bash Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bash Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo.307ea09e9c79-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bash Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo.40cf162b28cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bash Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo-pack.5c8f51ca35ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bash Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo-pack.4d13d835780d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bash Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo-plain.9efdaee0d5c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bash Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/2-bash-combo-plain.74d580911242-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Land a Bulwark Bash with an empty main hand (sprint, jump and hit a target while falling, with a shield in your off hand) to start a combo on that target with a few stacks. Each punch you land on it after that deals extra damage per stack and adds one, up to a cap, until you pause too long.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `openingStacksByLevel` | `2, 3, 4` | Combo stacks the chain opens with at levels 1, 2 and 3. |
| `damagePerStack` | `0.6` | Extra punch damage per combo stack, as Combo Chain adds at its middle level. |
| `maxStacks` | `10` | Most combo stacks the chain reaches. |
| `windowMillis` | `2000` | Time to land the next punch before the chain breaks, in milliseconds. |

### Pressure Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pressure Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter.d717f9a0bcd2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pressure Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter.e75c975d52a1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pressure Counter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter-pack.c589c443d0a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pressure Counter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter-pack.436ee389c4cb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pressure Counter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter-plain.b5849731d5a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pressure Counter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/blocking-unarmed/3-pressure-counter-plain.902bac8d4e51-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit your shield blocks stores a counter stack, and a parry (raising your shield just before a hit lands, facing the attacker) spends them all to strike the attacker back. Each stack spent also gives the attacker a level of Slowness and Weakness for a few seconds, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStepsByLevel` | `1, 2, 3` | Most slowness and weakness steps one counter presses at levels 1, 2 and 3. |
| `durationTicks` | `80` | Ticks the pressed slowness and weakness last. |

## Fuel

An upgrade that overcharges with Blocking's Fuel takes 10 shield durability. The settings are in `adaptations/adapt/blocking/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `10` | Durability taken from the shield. |

## See also

[← Axes](/adapt/mutation-abilities/axes) · [All mutations](/adapt/mutation-abilities) · [Brewing →](/adapt/mutation-abilities/brewing)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Blocking upgrades](/adapt/upgrades/blocking). Skill: [Blocking](/adapt/14-skill-blocking).
