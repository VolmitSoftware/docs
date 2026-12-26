---
title: "Mutation Abilities - Brewing"
description: "The abilities of every mutation Brewing leads"
published: true
date: 2026-12-23T18:48:43.000Z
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

### Quicksilver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quicksilver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver.4d11aec5c9fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quicksilver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver.ac6cd2da1873-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quicksilver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver-pack.010ecc66bfc4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quicksilver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver-pack.94c6204a2384-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quicksilver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver-plain.62b9ec4c228b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quicksilver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-quicksilver-plain.1bb2a0a76643-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While a Speed potion you brewed runs on you, your Agility moves recharge faster and Air Dash holds more charges.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rechargeBonusByLevel` | `0.3, 0.45, 0.6` | Share taken off every Agility move's recharge at levels 1, 2 and 3. |
| `extraDashChargesByLevel` | `1, 1, 2` | Air Dash charges added on top of the maximum at levels 1, 2 and 3. |
| `chimeDelayTicks` | `3` | Ticks after a Skyrunner move before its recharge chime plays. |
| `chimeVolume` | `0.3` | Volume of the chime when a move has recharged. |
| `chimePitch` | `1.6` | Pitch of the chime when a move has recharged. |

### Blast Vault

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault.f193e294066c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault.21211099f5e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blast Vault, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault-pack.4bf026c9bb06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blast Vault, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault-pack.c6bff15730b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blast Vault, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault-plain.bcfe02e872b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blast Vault, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-blast-vault-plain.768b66b26dea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Sprint and throw a splash potion you brewed at your feet: the burst throws you forward and lands its potion where you took off. Harmful brews skip you.

How to use: Sprint, look down and throw a splash potion you brewed at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `8, 12, 16` | How far the vault carries you at levels 1, 2 and 3, in blocks. |
| `lift` | `1.2` | Upward speed of every vault. |
| `minPitch` | `60` | How far down you must look when you throw, in degrees. |
| `maxBreakDistance` | `2` | Most distance between you and the splash when it breaks, in blocks. |
| `windowTicks` | `10` | Most ticks between the throw and the splash breaking. |
| `burstRadius` | `4` | Radius around the takeoff that the harmful effects reach, in blocks. |
| `allyRadius` | `4` | Radius around the takeoff within which allies get the helpful effects, in blocks. |
| `landingGuardMillis` | `6000` | Longest a vault's landing is kept free of fall damage, in milliseconds. |
| `vaultCooldownMillisByLevel` | `6000, 5000, 4000` | Time before you can vault again at levels 1, 2 and 3, in milliseconds. |

### Hit and Run

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hit and Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run.df1f6a6f0b0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hit and Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run.aeabb7571a9e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hit and Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run-pack.10d845ce2d65-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hit and Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run-pack.646069654804-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hit and Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run-plain.5d041fe6e655-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hit and Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hit-and-run-plain.6183fc8798ec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Creatures your harmful splash hits reset Blast Vault, recharge your Agility moves and add Air Dash charges.

How to use: Hit creatures with a harmful splash or lingering potion you brewed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusChargesByLevel` | `1, 2, 3` | Most Air Dash charges held above the maximum at levels 1, 2 and 3; each creature hit adds one. |
| `bonusChargeMillis` | `8000` | How long the extra Air Dash charges last, in milliseconds. |
| `mobSlowByLevel` | `0.3, 0.4, 0.5` | Share of speed mobs hit lose at levels 1, 2 and 3. |
| `mobSlowMillis` | `3000` | How long mobs hit stay slowed, in milliseconds. |
| `cloudMemoryTicks` | `1200` | How long a lingering cloud remembers the creatures it already paid for, in ticks. |

## Architect {#architect .pt-4 .pt-md-0}

Brewing leading Architect makes the **Stonewrought Alchemist**. [Swap lead to Architect](/adapt/mutation-abilities/architect#brewing)

[← Previous](/adapt/mutation-abilities/brewing#agility "Fleet Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#axes "Cleaving Alchemist")

### Mortar Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask.65999e146869-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask.26569f0f093e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mortar Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask-pack.f60b59336b81-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mortar Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask-pack.9eae910662f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mortar Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask-plain.9a6e9dd1efcb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mortar Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-mortar-flask-plain.9dde61524075-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Throw a splash potion you brewed with a block in your off hand and that block pours into the hole where it breaks.

How to use: Hold a full block in your off hand and throw a splash potion you brewed without sneaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | How far from the impact the pour spreads at levels 1, 2 and 3, in blocks. |
| `maxBlocksByLevel` | `64, 160, 320` | Most blocks one pour lays at levels 1, 2 and 3. |
| `searchPerBlock` | `2` | Open cells the pour may look through for each block it can lay. |
| `blocksPerTick` | `64` | Blocks laid per tick, before the server-wide cap. |
| `fallbackDust` | `24` | Most block dust particles a plain client sees for one pour. |

### Glasswork Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Glasswork Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask.4c96ca98e839-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Glasswork Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask.f03ac05ac10a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Glasswork Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask-pack.94c8146d94e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Glasswork Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask-pack.ac290a1edbeb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Glasswork Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask-plain.8c27a202c8fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Glasswork Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-glasswork-flask-plain.d9029a0c57d9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

Sneak and throw a splash potion you brewed: a short-lived wall of stained glass rises where it breaks.

How to use: Sneak and throw a splash potion you brewed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Wall width in blocks at levels 1, 2 and 3. |
| `heightByLevel` | `3, 4, 5` | Wall height in blocks at levels 1, 2 and 3. |
| `lifeMillisByLevel` | `8000, 12000, 16000` | How long the wall stands at levels 1, 2 and 3, in milliseconds. |
| `fallbackDust` | `24` | Most coloured dust particles a plain client sees as the wall rises or shatters. |

### Tonic Spire

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Spire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire.90c7c15032a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tonic Spire" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire.c65cb638d5a4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tonic Spire, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire-pack.db84b8b6477d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tonic Spire, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire-pack.19722ae7392d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tonic Spire, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire-plain.d4224c6dfa73-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tonic Spire, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-tonic-spire-plain.9af58d5e7b23-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A brewing stand you own on a frame you built gives its potions to you, your allies and your pets nearby.

How to use: Set a brewing stand on a 3x3 layer of full blocks (add 5x5 and 7x7 layers below for more reach), fill its bottle slots and leave the ingredient slot empty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByTier` | `12, 20, 28` | Reach of a spire on a frame of one, two and three tiers, in blocks. |
| `maxTierByLevel` | `1, 2, 3` | Highest frame tier a spire can use at levels 1, 2 and 3. |
| `feedMinutesByLevel` | `10, 15, 20` | Minutes one bottle feeds a spire at levels 1, 2 and 3. |
| `spiresByLevel` | `1, 2, 3` | Spires one player can run at once at levels 1, 2 and 3. |
| `pulseTicks` | `80` | Ticks between pulses; read when the ability loads. |
| `effectTicks` | `120` | Length of each effect a pulse gives, in ticks; keep it above the pulse so effects do not blink off. |
| `frameCheckMillis` | `60000` | How long a spire trusts its last frame check before checking again, in milliseconds. |
| `fallbackParticles` | `8` | Particles in the column a plain client sees each pulse. |
| `columnHeight` | `2.5` | Height of the plain column above the stand, in blocks. |

## Axes {#axes .pt-4 .pt-md-0}

Brewing leading Axes makes the **Cleaving Alchemist**. [Swap lead to Axes](/adapt/mutation-abilities/axes#brewing)

[← Previous](/adapt/mutation-abilities/brewing#architect "Stonewrought Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#blocking "Shielded Alchemist")

### Splitting Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught.7c8108818eca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught.ecd9fa131e67-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splitting Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught-pack.6027d8d46da5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splitting Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught-pack.ca282f804189-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splitting Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught-plain.8cbe25f4c4cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splitting Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught-plain.1eb84eaef423-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While Strength or Haste you brewed is on you, Cleave hits everything in its wider arc for most or all of your hit and adds Sunder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fullShareByLevel` | `0.6, 0.8, 1` | Share of your hit each Cleave target takes at levels 1, 2 and 3, when that is more than Cleave's own share. |
| `widerByLevel` | `0.25, 0.4, 0.5` | How much wider Cleave's arc gets at levels 1, 2 and 3. |
| `playerShareCap` | `0.6` | Most of your hit a player takes from a Cleave target share. |
| `sunderStacks` | `2` | Sunder stacks each creature the arc hits gains; Sundering Cleave gives one on its own. |
| `durabilityCost` | `1` | Axe durability one widened swing wears. |

### Grove Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grove Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic.51d295274c4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grove Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic.7557c4b1fb9c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grove Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic-pack.b3eb6b2ca0c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grove Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic-pack.78fe3581146a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grove Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic-plain.371253be809d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grove Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-grove-tonic-plain.4db46a17e669-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

With your brewed Haste running, felling a tree fells the trees around it and refills your Haste.

How to use: Fell a tree with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTreesByLevel` | `3, 6, 10` | Most extra trees one felling brings down at levels 1, 2 and 3. |
| `radiusByLevel` | `4, 6, 8` | How far from the felled tree, in blocks, another trunk may stand at levels 1, 2 and 3. |
| `verticalReach` | `6` | How many blocks above and below the felled tree a trunk base is looked for. |
| `trunkGap` | `2` | How many blocks from the felled trunk another log must stand to count as a different tree. |
| `maxTreeLogs` | `256` | Most logs one extra tree is scanned for. |
| `shudderTicks` | `4` | Ticks an extra tree shudders before it comes down. |
| `gapTicks` | `3` | Ticks between one extra tree falling and the next one shuddering. |

### Rending Mist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rending Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist.17080a3ed9f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rending Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist.c84398b2acdb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rending Mist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist-pack.b4e90ae471e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rending Mist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist-pack.ea6cbdabd595-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rending Mist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist-plain.87ef83cdf226-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rending Mist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-rending-mist-plain.582ad5ad8dbf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Creatures your harmful splash or cloud touches are linked for a while; your axe hits on one of them carry to all the others and Sunder them.

How to use: Swing an axe at a linked creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `linkMillisByLevel` | `6000, 8000, 10000` | How long a splash or cloud keeps a creature linked at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.4, 0.6, 0.8` | Share of your axe blow every other linked creature takes at levels 1, 2 and 3. |
| `playerShareByLevel` | `0.3, 0.4, 0.5` | Share of your axe blow a linked player takes at levels 1, 2 and 3. |
| `maxLinked` | `8` | Most creatures one thrower keeps linked, and most one blow splits to. |
| `reach` | `12` | How far from the struck creature a linked creature still takes the split, in blocks. |

## Blocking {#blocking .pt-4 .pt-md-0}

Brewing leading Blocking makes the **Shielded Alchemist**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#brewing)

[← Previous](/adapt/mutation-abilities/brewing#axes "Cleaving Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#chronos "Timeless Alchemist")

### Bash Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bash Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask.be11f89f8f6b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bash Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask.b57fe66691b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bash Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask-pack.98c30a01a41c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bash Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask-pack.f610de2a9dff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bash Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask-plain.eacd7bd7afb4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bash Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-bash-flask-plain.a78def3349d9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Your shield bash breaks a quarter of your active harmful brew over the creature you hit, a level stronger on that creature, and splashes everything near it.

How to use: Land a shield bash with a harmful splash or lingering potion you brewed in your Bandolier or hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Radius of the burst around the bashed creature at levels 1, 2 and 3, in blocks. |

### Bulwark Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud.43dc04078045-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud.61e5cacbfb82-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulwark Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud-pack.80c83486acb6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulwark Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud-pack.944538734248-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulwark Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud-plain.070d580dead1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulwark Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/2-bulwark-cloud-plain.bfbf07b01a4c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Raise your shield inside a lingering cloud you brewed: it becomes a dome that stops projectiles from outside and gives your allies inside its helpful effects.

How to use: Throw a lingering potion you brewed, stand in its cloud and raise your shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius of the dome at levels 1, 2 and 3, in blocks. |
| `lifeMillisByLevel` | `6000, 8000, 10000` | How long the dome stands at levels 1, 2 and 3, in milliseconds. |
| `sweepTicks` | `2` | Ticks between projectile sweeps of the dome. |
| `sweepMargin` | `2` | Blocks beyond the dome's edge a sweep looks for projectiles. |
| `pulseTicks` | `20` | Ticks between doses of the cloud's helpful effects to allies inside. |
| `lingeringShare` | `0.25` | Share of a helpful effect's brewed length each dose gives, as a lingering cloud does. |
| `vanillaRadius` | `3` | Radius a planted cloud is read at where the platform cannot report it, in blocks. |
| `standHeight` | `2` | Highest a player may stand above a cloud's centre and still count as inside it, in blocks. |
| `shrinkPerTick` | `0.005` | Radius a cloud loses per tick once its dome ends, as vanilla's lingering clouds shrink. |
| `cloudMemoryTicks` | `600` | Ticks a thrown cloud is remembered for a raise, as long as a vanilla lingering cloud lives. |
| `stopTicks` | `8` | Ticks the spark of a stopped projectile shows. |

### Guard Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guard Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught.c7b0976dbe1a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guard Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught.af9499a8a046-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Guard Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught-pack.615840655650-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Guard Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught-pack.2ad3858422e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Guard Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught-plain.937eab09de37-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Guard Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-guard-draught-plain.4d88da4d64d6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Press swap with your shield raised to drink your active helpful brew in an instant without lowering it. From level 3 a shield-disabling axe hit makes you drink it.

How to use: Raise your shield and press swap hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drinkTicksByLevel` | `10, 7, 4` | Ticks the drink takes at levels 1, 2 and 3. |

## Chronos {#chronos .pt-4 .pt-md-0}

Brewing leading Chronos makes the **Timeless Alchemist**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#brewing)

[← Previous](/adapt/mutation-abilities/brewing#blocking "Shielded Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#crafting "Forged Alchemist")

### Mended Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mended Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour.5e69501dfd13-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mended Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour.1fdc5c97460a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mended Hour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour-pack.f32ec531eed4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mended Hour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour-pack.123d6ca57b44-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mended Hour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour-plain.ac6d97634c2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mended Hour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-mended-hour-plain.6d050cd32dd3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

A Healing or Regeneration potion you brewed, drunk or splashed, also returns you, your allies and your pets to the best health held in the last few seconds and strips the harmful effects caught in that time. Pets get all the lost health back, players half of it up to 8.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How far back the best health is read at levels 1, 2 and 3, in milliseconds. |
| `playerShare` | `0.5` | Share of the lost health a player gets back; pets and golems get all of it. |
| `playerCapHealth` | `8` | Most health a player gets back from one potion. |
| `retainMillis` | `6000` | How long a health sample is kept, in milliseconds; keep it at least as long as the longest window. |
| `maxSamples` | `48` | Most health samples kept per target. |

### Echo Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash.99b1abd5f267-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash.0fd1cd5f7415-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash-pack.bc0db508b00e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash-pack.5f6be143c25d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash-plain.9a85064d7f05-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash-plain.b71a967b0cbf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Every splash potion you brewed breaks again two seconds later at the same spot, instant effects too. A ring marks the spot for the last second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoByLevel` | `0.66, 0.85, 1` | Share of a lasting effect's length the echo gives at levels 1, 2 and 3. |
| `instantByLevel` | `0.5, 0.75, 1` | Share of Healing's and Harming's strength the echo gives at levels 1, 2 and 3. |
| `radius` | `4` | Radius of the echo in blocks. |
| `delayTicks` | `40` | Ticks between the splash and its echo. |
| `telegraphTicks` | `20` | Ticks before the echo that its ring is shown. |

### Stopwatch Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stopwatch Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask.f8fcf38be92b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stopwatch Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask.f20a3f2f197b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stopwatch Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask-pack.9dcd97573276-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stopwatch Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask-pack.a3b530633dd4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stopwatch Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask-plain.ceaa4ad1d7ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stopwatch Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-stopwatch-flask-plain.878752d66d52-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Mobs hit by a harmful splash or cloud you brewed freeze in time for a moment and keep the full length of its effects for when they wake. Bosses freeze for half as long. Players are slowed and cannot jump instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freezeMillisByLevel` | `1000, 1500, 2000` | How long mobs freeze at levels 1, 2 and 3, in milliseconds. |
| `bossShare` | `0.5` | Share of the freeze a boss gets. |
| `playerSlowMillisByLevel` | `750, 1000, 1250` | How long a player is slowed and kept from jumping at levels 1, 2 and 3, in milliseconds. |
| `playerSlowAmplifier` | `2` | Slowness level a player gets, counted from 0. |
| `playerLockoutMillis` | `15000` | Time a player cannot be slowed again after a slow, in milliseconds. |

## Crafting {#crafting .pt-4 .pt-md-0}

Brewing leading Crafting makes the **Forged Alchemist**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#brewing)

[← Previous](/adapt/mutation-abilities/brewing#chronos "Timeless Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#discovery "Wayfaring Alchemist")

### Infused Gear

<div class="adapt-demo">
<video aria-label="First-person demonstration of Infused Gear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear.3985416c7037-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Infused Gear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear.ce60b88c94fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Infused Gear, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear-pack.66011529917c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Infused Gear, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear-pack.3e0d17cc5b02-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Infused Gear, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear-plain.cc55a9ac19ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Infused Gear, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-infused-gear-plain.742f78718cbd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft a potion you brewed into armor, tools or weapons: the piece gives its effect while worn or held until its charge runs out.

How to use: Craft one armor piece, tool or weapon with one or two helpful drinkable potions you brewed, at any crafting grid.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesPerBottleByLevel` | `10, 20, 30` | Minutes of charge one bottle adds at levels 1, 2 and 3, whatever its brewed length. |
| `maxBottles` | `2` | Most bottles' worth of charge one effect on a piece holds. |
| `toolsFromLevel` | `2` | Level from which tools and weapons take an infusion; armor always can. |
| `dualEffectFromLevel` | `3` | Level from which one piece carries two different effects. |
| `refreshTicks` | `40` | Ticks each refresh gives the effect; the refresh runs every second. |
| `packRingSize` | `0.8` | Size of the pack ring drawn when a piece is infused, in blocks. |
| `packRingTicks` | `8` | Ticks the pack ring stays. |

### Compact Vials

<div class="adapt-demo">
<video aria-label="First-person demonstration of Compact Vials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/2-compact-vials.e48ee7830ada-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Compact Vials, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/2-compact-vials-pack.207203f89f52-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Compact Vials, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/2-compact-vials-plain.8d5abfd4b826-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Potions you brewed stack with identical ones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stackByLevel` | `4, 8, 16` | Bottles of a lasting brew one slot holds at levels 1, 2 and 3. |
| `instantStackByLevel` | `2, 3, 4` | Bottles of a brew with an instant effect, such as Healing or Harming, one slot holds at levels 1, 2 and 3. |

### Mosaic Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mosaic Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask.1ae7b3f3cbca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mosaic Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask.4cde8f1df29c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mosaic Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask-pack.81440f8736b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mosaic Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask-pack.2dd0b00a397c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mosaic Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask-plain.f3499597d0ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mosaic Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-mosaic-flask-plain.82acde8f2e65-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Craft splash potions you brewed into one flask. Each grid cell bursts where it sits in the grid, scaled up.

How to use: Lay 2 or more splash or lingering potions you brewed in a crafting grid, take the flask and throw it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `3, 5, 9` | Most potions one flask holds at levels 1, 2 and 3. |
| `spacingByLevel` | `3, 4, 5` | Blocks between the centres of two neighbouring cells at levels 1, 2 and 3. |
| `splashRadius` | `4` | Reach of each cell's splash in blocks; a vanilla splash reaches 4. |
| `playerAmplifierCap` | `1` | Highest effect level index a cell gives a player; 1 is level II, the vanilla potion maximum. |
| `pulseCloudTicks` | `600` | Ticks a lingering cell keeps pulsing where the platform has no clouds. |
| `pulseEveryTicks` | `20` | Ticks between two pulses of a lingering cell where the platform has no clouds. |
| `pulseShare` | `0.25` | Share of each lasting effect's length one pulse gives. |
| `cueStepTicks` | `1` | Ticks between two rings landing, from the centre outward. |
| `loudCells` | `3` | Cells whose breaking sound plays at full volume; the rest play softly. |
| `fallbackDust` | `10` | Coloured dust particles a plain client sees per cell. |
| `packRingSize` | `3` | Size of each cell's pack ring, in blocks. |
| `packRingTicks` | `10` | Ticks each pack ring stays. |

## Discovery {#discovery .pt-4 .pt-md-0}

Brewing leading Discovery makes the **Wayfaring Alchemist**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#brewing)

[← Previous](/adapt/mutation-abilities/brewing#crafting "Forged Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#enchanting "Runic Alchemist")

### Seer's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seer's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/1-seers-draught.104d783b0f50-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seer's Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/1-seers-draught-pack.1eaebfb3db37-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seer's Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/1-seers-draught-plain.a3d2494b5dc9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drinking a Night Vision potion you brewed outlines every unlooted chest, barrel and decorated pot, every spawner, trial spawner and vault, and every suspicious block with a relic left in it through walls for as long as the Night Vision lasts, and names the nearest structure with its distance and direction.

How to use: Drink a Night Vision potion you brewed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lootRangeByLevel` | `24, 32, 48` | How far unlooted containers, spawners, vaults and relics are outlined at levels 1, 2 and 3, in blocks. |
| `structureRangeByLevel` | `64, 96, 128` | How far the nearest generated structure is found at levels 1, 2 and 3, in blocks. |
| `refreshTicks` | `60` | How often the outlines refresh while the Night Vision runs, in ticks. |
| `outlineOverlapTicks` | `10` | Extra ticks each outline stays past the next refresh, so outlines never blink. |
| `maxMarkers` | `64` | Most outlines shown at once. |
| `lookupMillis` | `60000` | Shortest time between two structure searches from the same spot, in milliseconds. |
| `lookupMoveBlocks` | `64` | How far you must move before a new structure search runs early, in blocks. |

### Laid Bare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laid Bare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/2-laid-bare.bed74e1e6621-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Laid Bare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/2-laid-bare-pack.4c08345e43ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Laid Bare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/2-laid-bare-plain.0978a7feb80b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Creatures your harmful splash or lingering potion reaches glow for you and your teammates, and the biggest shows its health. For 8 seconds every attacker hits a species in your Field Notes harder by your banked bonus for it, scaled up, plus a share of every blow. Players you hit only glow for you.

How to use: Throw a harmful splash or lingering potion you brewed at creatures you have studied.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `scaleByLevel` | `1.5, 2, 2.5` | Multiplier on your Field Notes banked bonus for the species at levels 1, 2 and 3, added as flat damage. |
| `flatByLevel` | `0.1, 0.15, 0.2` | Share of every blow added on a species in your Field Notes at levels 1, 2 and 3. |
| `markMillis` | `8000` | How long a mark keeps the bonus on a creature, in milliseconds. |
| `glowMillis` | `10000` | How long a marked creature glows for you and your teammates, in milliseconds. |
| `playerGlowMillis` | `5000` | How long a player you splash glows for you alone, in milliseconds. |
| `allyRange` | `64` | How far a teammate may be from you to see the glow, in blocks. |

### Specimen Jar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Specimen Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/3-specimen-jar.ba8086f14e5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Specimen Jar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/3-specimen-jar-pack.6ff09ceffc9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Specimen Jar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/3-specimen-jar-plain.269461fbff91-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Use an awkward potion on a living creature of a species in your Field Notes to bottle its essence: an 8 minute potion no stand brews, such as Dolphin's Grace from a dolphin or Resistance from an iron golem. Each creature gives one bottle every 10 minutes, and an essence takes redstone or glowstone at a stand.

How to use: Hold an awkward potion and use it on a creature you have studied; sneak at level 3 for a splash essence.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `essences` | `"minecraft:iron_golem=minecraft:resistance:0", "minecraft:dolphin=minecraft:dolphins_grace:0", "minecraft:allay=minecraft:haste:0", "minecraft:horse=minecraft:speed:1", "minecraft:axolotl=minecraft:regeneration:1", "minecraft:turtle=minecraft:water_breathing:0,minecraft:resistance:0", "minecraft:sniffer=minecraft:luck:0", "minecraft:breeze=minecraft:jump_boost:2", "minecraft:strider=minecraft:fire_resistance:0", "minecraft:glow_squid=minecraft:night_vision:0", "minecraft:bee=minecraft:regeneration:0", "minecraft:phantom=minecraft:slow_falling:0", "minecraft:wandering_trader=minecraft:invisibility:0"` | Essence table in unlock order, one species per row as species=effect:amplifier, more effects after commas. |
| `speciesByLevel` | `5, 9, 13` | How many rows of the essence table are unlocked at levels 1, 2 and 3. |
| `lengthTicks` | `9600` | Length of every essence effect, in ticks. |
| `perCreatureMillis` | `600000` | How long one creature waits before it can be bottled again, in milliseconds. |
| `splashFromLevel` | `3` | Level from which sneaking while bottling makes a splash essence. |
| `redstoneLength` | `2` | How much longer redstone at a stand makes an essence. |
| `glowstoneLength` | `0.5` | Share of its length an essence keeps when glowstone at a stand raises its level. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Brewing leading Enchanting makes the **Runic Alchemist**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#brewing)

[← Previous](/adapt/mutation-abilities/brewing#discovery "Wayfaring Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#excavation "Earthen Alchemist")

### Enchanted Vials

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Vials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials.78ac365d168f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Enchanted Vials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials.edcb89e8b84a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Enchanted Vials, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials-pack.7f7b8ec32694-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Enchanted Vials, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials-pack.7895037c0731-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Enchanted Vials, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials-plain.d0caafdb2f93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Enchanted Vials, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials-plain.76946baf4e4b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Brew an enchanted book into a potion to add its matching effect for the potion's whole length. At the top level a book with two matching enchantments adds both effects, and a book at its highest level adds its effect at II, except Resistance.

How to use: Put an enchanted book with Protection, Efficiency, Sharpness, Fire Protection, Respiration, Feather Falling or Depth Strider in your brewing stand over finished potions.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `instantPotionTicks` | `1800` | Ticks an added effect lasts on a potion with no lasting effect of its own, such as Healing. |
| `secondBookFromLevel` | `3` | Mutation level from which a book with two matching enchantments adds both effects. |
| `mostAddedEffects` | `2` | Most effects one brew adds to a bottle. |
| `topBookAmplifierFromLevel` | `3` | Mutation level from which a book at its enchantment's maximum adds the effect at level II. |
| `heldAtLevelOne` | `"minecraft:resistance"` | Effects that are always added at level I, whatever the book. |
| `fallbackGlyphs` | `24` | Enchant glyph particles a plain client sees drift into the stand. |

### Brimming Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimming Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/2-brimming-runes.60f2dd951c7d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brimming Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/2-brimming-runes-pack.66fc08576980-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brimming Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/2-brimming-runes-plain.63e2a6efaa8a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While a potion you brewed runs on you, enchantments that match its effect on your gear work as if higher than their limit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `1, 1, 2` | Extra levels for weapon and tool enchantments at levels 1, 2 and 3. |
| `armorBonus` | `1` | Most extra levels an armor enchantment gains. |
| `familiesAllFromLevel` | `2` | Mutation level from which every matching family is raised at once; below it only the first in the family order. |
| `familyOrder` | `"weapon", "tool", "protection", "fire", "falling"` | Which family is raised when only one is: the first in this list with a running brew. Names: weapon, tool, protection, fire, falling. |
| `highestLevel` | `10` | Highest level a raised enchantment acts at. |
| `protectionPointCap` | `20` | Most protection points the raise may add; the vanilla total of 20 still caps every blow. |
| `fallbackGlyphs` | `8` | Enchant glyph particles a plain client sees when a raised brew is drunk. |

### Charmed Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charmed Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask.ecc8d6764875-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Charmed Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask.fd6adb00f28b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Charmed Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask-pack.8fc17a784e10-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Charmed Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask-pack.6feaeb07bc4f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Charmed Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask-plain.0969d2114502-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Charmed Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-charmed-flask-plain.7ea10dc94cbd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Combine an enchanted book with a splash potion you brewed in an anvil to charm the potion.

How to use: Put a splash or lingering potion you brewed in the anvil's left slot and an enchanted book with Punch, Flame, Power, Infinity or Multishot in the right slot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `anvilCostLevels` | `5, 10, 15` | Anvil levels one charm costs at levels 1, 2 and 3. |
| `charmsPerBottleByLevel` | `1, 1, 2` | Charms one bottle holds at levels 1, 2 and 3. |
| `punchAndFlameFromLevel` | `1` | Mutation level that unlocks Punch and Flame. |
| `powerAndInfinityFromLevel` | `2` | Mutation level that unlocks Power and Infinity. |
| `multishotFromLevel` | `3` | Mutation level that unlocks Multishot. |
| `multishotShare` | `0.7` | Share of strength and length each Multishot burst gives at its centre. |
| `multishotSpacing` | `3` | Blocks from the impact to each side burst of Multishot. |
| `burstRadius` | `4` | Reach of each Multishot burst in blocks; a vanilla splash reaches 4. |
| `infinityLengthMultiplier` | `2` | Life multiplier an Infinity cloud gets; it also stops shrinking. |
| `powerCap` | `2` | Highest effect level index Power raises to; 2 is level III. |
| `punchStrength` | `1.2` | Horizontal push Punch gives each creature. |
| `punchLift` | `0.35` | Upward push Punch gives each creature. |
| `flameTicks` | `80` | Ticks Flame sets each creature alight. |
| `cloudRadius` | `3` | Radius of a cloud the platform reports no size for. |
| `cloudTicks` | `600` | Life in ticks of a cloud the platform reports no life for. |
| `fallbackGlyphs` | `18` | Enchant glyph particles a plain client sees at each burst. |

## Excavation {#excavation .pt-4 .pt-md-0}

Brewing leading Excavation makes the **Earthen Alchemist**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#brewing)

[← Previous](/adapt/mutation-abilities/brewing#enchanting "Runic Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#golemancy "Clockwork Alchemist")

### Quickmud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickmud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud.0017544b69db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickmud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud.1952cb999364-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quickmud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud-pack.e979ea19a5d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quickmud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud-pack.2c89ea6c4dc8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quickmud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud-plain.888a98621b79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quickmud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-quickmud-plain.03253732dd0a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A harmful potion you brewed that breaks on soft ground turns it to quickmud: mobs stick fast and keep getting the potion. Players are slowed.

How to use: Throw a harmful splash or lingering potion you brewed at dirt, sand, gravel, clay, mud, snow or soul soil without sneaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `3, 5, 7` | Side of the square patch at levels 1, 2 and 3, in blocks. |
| `lifeMillisByLevel` | `6000, 8000, 10000` | How long the patch lasts at levels 1, 2 and 3, in milliseconds. |
| `doseMillisByLevel` | `3000, 4000, 5000` | How long each dose of the brew lasts at levels 1, 2 and 3, in milliseconds. |
| `playerJumpGapMillis` | `1500` | How long a player on the patch is kept from jumping before a jump window opens, in milliseconds. |
| `playerJumpWindowMillis` | `500` | How long the jump window stays open, in milliseconds. |
| `playerSlownessAmplifier` | `2` | Slowness amplifier given to players on the patch; 2 is Slowness III. |
| `passTicks` | `5` | Ticks between checks of the creatures on the patch. |
| `doseTicks` | `20` | Ticks between doses of the brew. |
| `feetBelow` | `0.5` | How far below the patch top a creature's feet may be and still count as on it, in blocks. |
| `feetAbove` | `1` | How far above the patch top a creature's feet may be and still count as on it, in blocks. |
| `fallbackDust` | `24` | Most ground dust particles a plain client sees at once. |

### Sapper's Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sapper&#x27;s Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask.c851dd2d7ef5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sapper&#x27;s Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask.4b6268938daf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sapper&#x27;s Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask-pack.3a87e4c85813-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sapper&#x27;s Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask-pack.b2783a5bf2d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sapper&#x27;s Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask-plain.2798b3e7ec08-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sapper&#x27;s Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-sappers-flask-plain.645cc08446d7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Sneak and throw a splash potion you brewed at soft ground: it dissolves a crater and the soil comes to your pack.

How to use: Sneak and throw a splash potion you brewed at soft ground with a shovel on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 2.5, 3` | Radius of the crater at levels 1, 2 and 3, in blocks. |
| `blocksPerTick` | `64` | Blocks dissolved per tick, before the server-wide cap. |
| `fallbackDust` | `24` | Most block dust particles a plain client sees for one crater. |

### Mudslinger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mudslinger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger.1e741a213039-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mudslinger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger.15693fbfd4fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mudslinger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger-pack.5d7b0bc1619b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mudslinger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger-pack.cbed5d548591-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mudslinger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger-plain.60f0b114ae13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mudslinger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-mudslinger-plain.79bf42cb7dde-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Clod Hurler](/adapt/20-skill-excavation#clod-hurler-excavation-clod-hurler).

With a harmful brew as your active dose, Clod Hurler's clods carry it, burst where they land and fly at more targets.

How to use: Carry a harmful potion you brewed in your Alchemist's Bandolier, off hand or hotbar and dig soft ground with a shovel while a hostile is in sight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `targetsByLevel` | `1, 2, 3` | Hostiles each dig throws a clod at, at levels 1, 2 and 3. |
| `burstByLevel` | `2, 2.5, 3` | Radius of each clod's burst at levels 1, 2 and 3, in blocks. |
| `lengthByLevel` | `0.6, 0.8, 1` | Share of the brew's length each burst gives at levels 1, 2 and 3. |
| `dosePerClod` | `0.125` | Share of a bottle each clod draws, rounded to whole quarters of a bottle over several clods. |
| `fallbackRingPoints` | `12` | Dust points in the plain burst ring. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Brewing leading Golemancy makes the **Clockwork Alchemist**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#brewing)

[← Previous](/adapt/mutation-abilities/brewing#excavation "Earthen Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#herbalism "Verdant Alchemist")

### Quickened Frames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickened Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames.7a48c0a61f50-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickened Frames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames.b0dec447926b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quickened Frames, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames-pack.a14b11510060-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quickened Frames, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames-pack.baef8ed1d132-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quickened Frames, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames-plain.5281b5f19508-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quickened Frames, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-quickened-frames-plain.22b7e64836dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Haste or Speed you splash on your golems makes them work faster, Strength makes them hit harder, Resistance makes them tougher, for longer than on you.

How to use: Throw a helpful splash or lingering potion you brewed so it reaches your golems, and stay within 48 blocks of them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `workByLevel` | `2, 2.5, 3` | How many times as fast a golem works under Haste or Speed, at levels 1, 2 and 3. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of extra damage a golem deals to creatures under Strength, at levels 1, 2 and 3. Players take no extra. |
| `resistByLevel` | `0.3, 0.45, 0.6` | Share of damage a golem under Resistance does not take, at levels 1, 2 and 3. |
| `lengthMultiplierByLevel` | `2, 3, 4` | How many times as long the potion lasts on a golem, at levels 1, 2 and 3. |
| `ownerReach` | `48` | How close you must be to a golem for its boost to count and its time to run, in blocks. |
| `maxBoostedByLevel` | `8, 12, 16` | How many golems can carry a boost at once, at levels 1, 2 and 3. |

### Flask Bearer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flask Bearer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer.9a9190fbf0e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flask Bearer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer.1beaa08809ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flask Bearer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer-pack.e066a6ce6941-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flask Bearer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer-pack.28f6a01ba22d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flask Bearer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer-plain.83354322f824-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flask Bearer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-flask-bearer-plain.34c2e653b7b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Load a potion you brewed into your golem: it heals you and allies when low and splashes harmful brews on its target.

How to use: Right-click one of your golems with a potion you brewed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `1, 2, 3` | Potions one golem can hold at levels 1, 2 and 3. |
| `reachByLevel` | `8, 10, 12` | How far from the golem a helpful throw reaches, in blocks, at levels 1, 2 and 3. |
| `healSpacingMillisByLevel` | `6000, 5000, 4000` | Least time between helpful throws from one golem, in milliseconds, at levels 1, 2 and 3. |
| `throwSpacingMillisByLevel` | `8000, 6000, 5000` | Least time between harmful throws from one golem, in milliseconds, at levels 1, 2 and 3. |
| `healthThreshold` | `0.5` | Share of maximum health below which a helpful throw goes out. |
| `splashRadius` | `2.5` | Radius of a harmful splash, in blocks. |
| `throwRange` | `16` | How far from the golem its target may stand for a harmful throw, in blocks. |

### Siege Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siege Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask.7a717f36d265-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Siege Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask.f2a5e0001bbd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Siege Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask-pack.157deed5600c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Siege Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask-pack.17f5e985dde9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Siege Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask-plain.79912d225727-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Siege Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/3-siege-flask-plain.d41884fdb96d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Creatures your harmful splash hits are marked; your fighting golems nearby attack them and hit harder.

How to use: Throw a harmful splash or lingering potion you brewed at creatures.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillisByLevel` | `10000, 12000, 15000` | How long a creature stays marked, in milliseconds, at levels 1, 2 and 3. |
| `reachByLevel` | `24, 32, 48` | How far from a marked creature a golem still answers, in blocks, at levels 1, 2 and 3. |
| `bonusByLevel` | `0.25, 0.4, 0.5` | Share of extra damage golems deal to a marked creature, at levels 1, 2 and 3. Players take no extra. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Brewing leading Herbalism makes the **Verdant Alchemist**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#brewing)

[← Previous](/adapt/mutation-abilities/brewing#golemancy "Clockwork Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#hunter "Feral Alchemist")

### Strangling Ivy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strangling Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy.7e8c430a8908-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Strangling Ivy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy.420a06b5d9fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Strangling Ivy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy-pack.70ce4a173a2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Strangling Ivy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy-pack.da19a5cd54d3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Strangling Ivy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy-plain.de8fefb59af0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Strangling Ivy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-strangling-ivy-plain.a836c3aae695-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A harmful splash or lingering potion you brewed that bursts near a flying creature grows ivy from the ground below it. The ivy drags phantoms, blazes, ghasts, vexes, breezes, hostile bees and anything climbing a wall or hanging in the air down to the ground and holds it there, with the potion's lasting effects running 1.5 times as long. Bosses are never dragged. A player in the air is only slowed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | How far below a flying creature the ivy searches for ground at levels 1, 2 and 3, in blocks. |
| `holdMillisByLevel` | `3000, 4000, 5000` | How long a dragged creature is held at levels 1, 2 and 3, in milliseconds. |
| `maxPerThrowByLevel` | `3, 4, 6` | Most creatures one throw grounds at levels 1, 2 and 3. |
| `fliers` | `"minecraft:phantom", "minecraft:blaze", "minecraft:ghast", "minecraft:vex", "minecraft:breeze", "minecraft:bee"` | Creature types that always count as fliers. |
| `ghastHover` | `2` | How high above the ground block a ghast is left, in blocks. |
| `lastingStretch` | `1.5` | Multiplier on the length of the brew's lasting effects on a held creature. |
| `climbTicks` | `6` | Ticks the ivy takes to climb to the creature before the pull starts. |
| `dragTicks` | `10` | Ticks the pull down to the ground takes. |
| `dragStepTicks` | `2` | Ticks between moves while a creature is dragged. |
| `releaseTicks` | `6` | Ticks the ivy takes to wither when the hold ends. |
| `leash` | `3` | How far a held creature may be knocked from its spot before the hold ends, in blocks. |
| `groundGap` | `2` | Blocks below a creature that must be open for it to count as airborne. |
| `playerSpeedShare` | `0.5` | Share of speed an airborne player keeps after the splash. |
| `playerSlownessTicks` | `40` | Length of the Slowness I an airborne player gets, in ticks. |

### Tonic Rain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Rain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain.0d24a4f72f37-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tonic Rain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain.8c0e4ce18608-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tonic Rain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain-pack.b3ba5985130b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tonic Rain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain-pack.6086b47a5b89-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tonic Rain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain-plain.17d60ba6f7a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tonic Rain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain-plain.0bf2c416edae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

A Healing or Regeneration splash or lingering potion you brewed ripens the crops it bursts over, including nether wart, cocoa and sweet berries, and a lingering cloud grows the crops under it one stage every 4 seconds for its life. Each crop spot grows once per 10 minutes. Crops grown this way pay no harvest XP.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Radius crops are grown within at levels 1, 2 and 3, in blocks. |
| `stagesByLevel` | `2, 3, 4` | Growth stages each crop gains at levels 1, 2 and 3. |
| `layers` | `3` | Layers grown, centred on the burst. |
| `cropsPerTick` | `64` | Most crops grown in one tick. |
| `spotLockTicks` | `12000` | How long a spot waits before another throw may grow it, in ticks. |
| `pulseTicks` | `80` | Ticks between the growth pulses of a lingering cloud. |
| `pulseStages` | `1` | Stages a lingering cloud grows each pulse. |
| `cloudRadius` | `3` | Radius assumed for a cloud that reports none, in blocks. |
| `cloudLifeTicks` | `600` | Life assumed for a cloud that reports none, in ticks. |

### Reaping Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash.8e3a10df26f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaping Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash.a5ba814c03b3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reaping Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash-pack.5555783f3f30-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaping Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash-pack.c0f0488eb9f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reaping Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash-plain.d15b210b3dce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaping Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-reaping-splash-plain.a553273f43fd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Harming splash or lingering potion you brewed that bursts over crops reaps every ripe one in reach, replants each from its own seeds and sends the harvest to your inventory. Creatures in the burst still take the Harming.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Radius ripe crops are reaped within at levels 1, 2 and 3, in blocks. |
| `layers` | `5` | Layers reaped, centred on the burst. |
| `cropsPerTick` | `64` | Most crops reaped in one tick. |

## Hunter {#hunter .pt-4 .pt-md-0}

Brewing leading Hunter makes the **Feral Alchemist**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#brewing)

[← Previous](/adapt/mutation-abilities/brewing#herbalism "Verdant Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#kinetics "Kinetic Alchemist")

### Homing Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught.b0f7288b58be-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Homing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught.6a00fe334819-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Homing Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught-pack.8389e93496bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Homing Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught-pack.9ceca817cc05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Homing Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught-plain.a3dc0f3c825e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Homing Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-homing-draught-plain.5af53a3a2e95-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Splash potions you brewed curve toward prey you have recently wounded or trail, and break on it. They turn gently onto players.

How to use: Throw a splash potion you brewed near a creature you hurt in the last 10 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coneDegreesByLevel` | `20, 25, 30` | Half-angle of the cone ahead of the bottle that prey must lie in at levels 1, 2 and 3, in degrees. |
| `rangeByLevel` | `8, 12, 16` | How far from the bottle prey can be at levels 1, 2 and 3, in blocks. |
| `playerTurnRate` | `0.3` | How much of the turn rate applies against players. |
| `turnDegreesPerTick` | `10` | Most the bottle turns toward a creature in one tick, in degrees. |
| `woundTicks` | `200` | How long a creature you hurt stays prey, in ticks. |
| `maxFlightTicks` | `100` | Longest a bottle is steered, in ticks. |
| `refreshTicks` | `4` | Ticks between reads of the Blood Trail while a bottle flies. |

### Lure Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lure Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud.a64d080df61f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lure Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud.56641e3e9541-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lure Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud-pack.618873cbe025-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lure Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud-pack.0ce5cbaae1fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lure Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud-plain.2e94c7674e7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lure Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-lure-cloud-plain.3f6d8ab39c91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Monsters around a lingering potion you brewed are drawn into its cloud while it lasts, and walk back in when pushed out. Players, pets, villagers and bosses are never pulled.

How to use: Throw a lingering potion you brewed near monsters.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | How far from the cloud monsters are drawn at levels 1, 2 and 3, in blocks. |
| `capByLevel` | `12, 16, 24` | Most monsters drawn at once at levels 1, 2 and 3. |
| `reachHeight` | `8` | How far above and below the cloud monsters are drawn from, in blocks. |
| `pathSpeed` | `1.1` | Speed monsters walk toward the cloud, as a share of their normal pace. |
| `stayShare` | `0.5` | Share of the cloud's radius a monster stands inside before it is left alone. |
| `stayRadius` | `1.5` | Least distance from the middle that counts as inside, in blocks. |
| `cloudTicks` | `600` | Cloud life used when the platform cannot read it, in ticks. |
| `cloudRadius` | `3` | Cloud radius used when the platform cannot read it, in blocks. |
| `pullTicks` | `10` | How long the thread to a newly drawn monster shows, in ticks. |

### Adrenal Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Adrenal Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew.522b3d1d8378-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Adrenal Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew.2b47b5f78ced-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Adrenal Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew-pack.c615da8c64e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Adrenal Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew-pack.089b8e68900e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Adrenal Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew-plain.69fbb8ad23a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Adrenal Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/3-adrenal-brew-plain.c3a54d7b818c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When a creature strikes you while Hunter's struck reflex is live, every potion effect you brewed and drank rises one level for a few seconds, then returns to what it was. Resistance stops at level II.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `4000, 5000, 6000` | How long the surge lasts after a hit at levels 1, 2 and 3, in milliseconds. |
| `maxAmplifier` | `2` | Highest effect level a surge can reach, counted from 0 so 2 is level III. |
| `resistanceMaxAmplifier` | `1` | Highest Resistance level a surge can reach, counted from 0 so 1 is level II. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Brewing leading Kinetics makes the **Kinetic Alchemist**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#brewing)

[← Previous](/adapt/mutation-abilities/brewing#hunter "Feral Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#nether "Infernal Alchemist")

### Concussion Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Concussion Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/1-concussion-flask.b34b53528751-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Concussion Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/1-concussion-flask-pack.a0289d01f3f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Concussion Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/1-concussion-flask-plain.ade7fa5f9929-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: any splash potion you throw also bursts where it lands, throwing every mob or player nearby outward and up. You, your pets and your teammates are not thrown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Burst radius at levels 1, 2 and 3, in blocks. |
| `forceShareByLevel` | `0.5, 0.75, 1` | Share of Windburst's throw the burst uses at levels 1, 2 and 3. |
| `fallbackForce` | `1` | Throw force when Windburst is disabled. |

### Springing Mist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Springing Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist.db6225f99fa3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Springing Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist.a82cb457fd87-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Springing Mist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist-pack.edd7c1297012-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Springing Mist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist-pack.bca972cb385e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Springing Mist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist-plain.96fef463c122-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Springing Mist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist-plain.39ec29ba1e32-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

You and your allies landing a drop inside a splash or lingering cloud you brewed bounce back up as with Rubber Soul and take no fall damage there. A splash's mist also clings to the creatures it hit for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceShareByLevel` | `0.5, 0.75, 1` | Share of Rubber Soul's bounce at levels 1, 2 and 3. |
| `fallbackBounciness` | `0.5` | Least bounce used, and the bounce when Rubber Soul is disabled. |
| `splashMistMillisByLevel` | `10000, 18000, 26000` | How long a splash's mist lasts at levels 1, 2 and 3, in milliseconds. |
| `minDropBlocks` | `3` | Least drop, from the top of the jump to the landing, that bounces, in blocks. |

### Weighted Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weighted Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/3-weighted-draught.323ea65c2a9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weighted Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/3-weighted-draught-pack.3366e2a49a5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weighted Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/3-weighted-draught-plain.88c7890f4767-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drinking a potion you brewed while a mace or spear is in your hotbar gives you Heavy Frame's knockback resistance for a while, without the slowdown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceMillisByLevel` | `20000, 40000, 60000` | How long the brace lasts at levels 1, 2 and 3, in milliseconds. |
| `fallbackResistance` | `0.6` | Knockback resistance when Heavy Frame is disabled. |

## Nether {#nether .pt-4 .pt-md-0}

Brewing leading Nether makes the **Infernal Alchemist**. [Swap lead to Nether](/adapt/mutation-abilities/nether#brewing)

[← Previous](/adapt/mutation-abilities/brewing#kinetics "Kinetic Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#pickaxes "Deep Alchemist")

### Soulfire Distillery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulfire Distillery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/1-soulfire-distillery.599390d7c213-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soulfire Distillery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/1-soulfire-distillery-pack.dbce24ac21aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soulfire Distillery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/1-soulfire-distillery-plain.124ad2e8861d-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Fungal Base, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/2-fungal-base-pack.0b3e07f7bec1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fungal Base, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/2-fungal-base-plain.33f1a6a2a781-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a fungal awkward potion that carries Fire Resistance or Slow Falling for a short time. Every potion you then brew from it keeps that extra effect on top of its own.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `600, 1200, 1800` | Length of the extra effect at levels 1, 2 and 3, in ticks. |
| `brewingTicks` | `400` | Brewing time of a fungus base, in ticks. |

### Quenching Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quenching Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught.39ada84540e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quenching Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught.1de45019b49f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quenching Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught-pack.319ad14e559a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quenching Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught-pack.b93791d8146e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quenching Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught-plain.7130adb6dd12-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quenching Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught-plain.07a70d75a931-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Every potion you brew and drink guards you against fire. If you are already burning, it also puts out the flames and turns the burn time into Regeneration.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardTicksByLevel` | `200, 400, 600` | Fire Resistance granted by drinking your own brew at each rank, in ticks. |
| `burnSecondsPerRegenSecondByLevel` | `2, 1.5, 1` | Seconds of burn that make one second of Regeneration, at levels 1, 2 and 3. |
| `maxRegenerationTicks` | `400` | Longest Regeneration one drink gives, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Brewing leading Pickaxes makes the **Deep Alchemist**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#brewing)

[← Previous](/adapt/mutation-abilities/brewing#nether "Infernal Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#ranged "Far-Sighted Alchemist")

### Prospector's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/1-prospectors-draught.8eb92e4fb6b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Prospector's Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/1-prospectors-draught-pack.eaccee57fae2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Prospector's Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/1-prospectors-draught-plain.21097b483f23-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Acid Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/2-acid-flask-pack.d9b40a391d79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Acid Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/2-acid-flask-plain.ee4e12980d0a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 8 s, 5 s at levels 1, 2 and 3.

Throw a harmful splash potion you brewed at stone, deepslate or ore while a pickaxe is in your hotbar. It eats through a few connected rock blocks, which drop what that pickaxe would mine from them. Blocks the pickaxe cannot mine are left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 8, 16` | Most blocks one splash eats at levels 1, 2 and 3. |

### Mineral Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mineral Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew.08b1b17dff4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mineral Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew.3d1b7f5d10b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mineral Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew-pack.358a9e6e2998-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mineral Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew-pack.2fbcca9d0376-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mineral Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew-plain.b898f229b4c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mineral Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/3-mineral-brew-plain.ce7fc05c6dbb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: redstone dust from redstone ore you mine is marked as yours. When you use it to lengthen potions in a brewing stand you placed, they gain extra length on top of the usual increase.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `addedMultiplierByLevel` | `1.25, 1.5, 2` | How many times the usual added length your own redstone gives, at levels 1, 2 and 3. |

## Ranged {#ranged .pt-4 .pt-md-0}

Brewing leading Ranged makes the **Far-Sighted Alchemist**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#brewing)

[← Previous](/adapt/mutation-abilities/brewing#pickaxes "Deep Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#rift "Rifted Alchemist")

### Stand Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stand Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/1-stand-fletching.44f4716fa30c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stand Fletching, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/1-stand-fletching-pack.232ee1cf43a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stand Fletching, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/1-stand-fletching-plain.074d0cc35bf7-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Eagle Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/2-eagle-draught-pack.64355756f67f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Eagle Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/2-eagle-draught-pack.58ea77df3fe9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Eagle Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/2-eagle-draught-plain.43ec2a88a33b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Eagle Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/2-eagle-draught-plain.8c2515abc9fb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew an Eagle Draught and drink it. While it lasts, a ring marks where each arrow you shoot will land, and starting to draw a bow makes the mob or player you aim at glow for a moment, even from far away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `draughtMillisByLevel` | `240000, 480000, 720000` | How long an Eagle Draught lasts when brewed at levels 1, 2 and 3, in milliseconds. |
| `spotTicks` | `60` | How long a spotted target glows, in ticks. |
| `fallbackLockRange` | `32` | Lock range doubled for spotting when Heartseeker is disabled, in blocks. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

### Tipped Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipped Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery.770e6cd48ca5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tipped Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery.9b1f3a6ab642-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tipped Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery-pack.48ee1c85227d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tipped Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery-pack.7b77048470f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tipped Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery-plain.62ef601b46ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tipped Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/3-tipped-recovery-plain.dda7bee70ec6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your arrows that hit a monster under one of your potions can tip one of your plain arrows with that potion, up to a few arrows for each potion you threw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance a hit tips a plain arrow, at levels 1, 2 and 3. |
| `tipsPerBottleByLevel` | `3, 5, 8` | Most arrows one thrown potion or cloud can tip, at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Brewing leading Rift makes the **Rifted Alchemist**. [Swap lead to Rift](/adapt/mutation-abilities/rift#brewing)

[← Previous](/adapt/mutation-abilities/brewing#ranged "Far-Sighted Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#seaborne "Tidal Alchemist")

### Bottled Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink.d5259ac8f60c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bottled Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink.0563f8cbdb33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink-pack.925951eb7445-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bottled Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink-pack.8c08205d1481-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink-plain.3d79df09d9d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bottled Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink-plain.661a8fe09f57-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Brew a Rift Potion. Drink it to blink forward where you look to a safe spot nearby, or brew it into a splash potion and throw it to fling every mob or player it hits away from where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `8, 12, 16` | Farthest the drink blinks you at levels 1, 2 and 3, in blocks. |
| `flingStrength` | `1.2` | Sideways speed a splash flings mobs with. |
| `flingLift` | `0.5` | Upward speed a splash flings mobs with. |

### Brewed Delivery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Delivery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/2-brewed-delivery.bcad59dad5ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brewed Delivery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/2-brewed-delivery-pack.1902f9dfe918-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brewed Delivery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/2-brewed-delivery-plain.3f531257a96e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a brew finishes in a brewing stand you placed while you are online, some of its potions go straight into your ender chest. Bottles your ender chest has no room for stay in the stand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bottlesByLevel` | `2, 4, 6` | Bottles each brew sends at levels 1, 2 and 3. |

### Steady Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift.f356c2d508c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steady Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift.595d3fb873b1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steady Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift-pack.3599c91a8421-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steady Rift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift-pack.cb52fb25d683-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steady Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift-plain.b74490690f56-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steady Rift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift-plain.a98bc587e80d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Rift Resistance, the hidden Resistance you get after a Phase Step blink or a Rift Gate trip, lasts several times as long, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `3, 4, 6` | How many times as long Rift Resistance lasts at levels 1, 2 and 3. |
| `longestTicks` | `600` | Longest Rift Resistance can be stretched to, in ticks. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Brewing leading Seaborne makes the **Tidal Alchemist**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#brewing)

[← Previous](/adapt/mutation-abilities/brewing#rift "Rifted Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#stealth "Silent Alchemist")

### Cold Steep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cold Steep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/1-cold-steep.5fcbb9b9e11e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cold Steep, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/1-cold-steep-pack.203bcecb1a8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cold Steep, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/1-cold-steep-plain.723ff78ec3f2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: brewing stands you placed that touch water brew faster. Their potions last longer for anyone who drinks them while standing in water. It works only while you are online.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 3` | Brew speed of a stand touching water at levels 1, 2 and 3, as a multiple. |
| `wetLongerByLevel` | `0.15, 0.3, 0.5` | How much longer its potions last when drunk in water, at levels 1, 2 and 3. |

### Kelp Tincture

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kelp Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture.0237cf40d831-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kelp Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture.358be371601a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kelp Tincture, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture-pack.8b3c0bab0a5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kelp Tincture, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture-pack.eb56df44f88b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kelp Tincture, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture-plain.5e0b573a6f9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kelp Tincture, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture-plain.6b86f0f624d1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a Brine Draught or a Tide Draught. A Brine Draught makes you regenerate health whenever you are in water while it lasts, and a Tide Draught gives you Dolphin's Grace for faster swimming.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `draughtTicksByLevel` | `2400, 4800, 7200` | How long a draught lasts when brewed at levels 1, 2 and 3, in ticks. |
| `strengthByLevel` | `1, 2, 2` | Strength of Brine Skin's regeneration and Dolphin's Grace at levels 1, 2 and 3. |

### Ink Bottle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ink Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle.72cfd172dd25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ink Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle.d76cdba0cc7c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ink Bottle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle-pack.df9160e293e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ink Bottle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle-pack.5be8212a43e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ink Bottle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle-plain.293ce00c5088-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ink Bottle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/3-ink-bottle-plain.bcd758674b3e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A harmful splash you brewed that breaks in or beside water spreads like Ink Veil's cloud, wider than the splash and blinding every monster in it.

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
<video data-client="pack" aria-label="First-person demonstration of Veil Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/1-veil-cloud-pack.2bd6daa8a68b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Veil Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/1-veil-cloud-plain.bf962c204286-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a lingering potion and, for a while after it lands, you and your teammates turn invisible while standing in its cloud. From level 2, mobs in the cloud also lose their targets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenShareByLevel` | `0.7, 0.9, 1` | Share of the cloud's life it hides you at levels 1, 2 and 3. |
| `targetDropLevel` | `2` | Level from which mobs inside lose their targets. |

### Vanishing Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanishing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught.264f7e07968c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vanishing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught.b7f4334f6068-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vanishing Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught-pack.f9166b9c7e15-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Vanishing Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught-pack.b359d833d211-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vanishing Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught-plain.6b64ae1aa5bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Vanishing Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught-plain.e090cb2935e4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 24 s, 18 s, 14 s at levels 1, 2 and 3.

Drink an Invisibility potion you brewed while sneaking to leave a decoy where you stand: a copy of you that nearby mobs attack instead of you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `24000, 18000, 14000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyMillisByLevel` | `5000, 7000, 10000` | How long the decoy lasts at levels 1, 2 and 3, in milliseconds. |

### Shaded Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shaded Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/3-shaded-brew.6e9aeab204d9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shaded Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/3-shaded-brew-pack.3cc9dd2e350b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shaded Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/3-shaded-brew-plain.0f5c307c5f20-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Brewing stands you own where no sky light reaches, in a cellar or a cave, get a larger Lingering Brew bonus. Torches do not spoil it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.5, 0.75, 1` | Extra share of Lingering Brew's added length at levels 1, 2 and 3. |
| `darkSkyLight` | `0` | Highest sky light at the stand that counts as shaded; torches and lanterns are ignored. |

## Swords {#swords .pt-4 .pt-md-0}

Brewing leading Swords makes the **Bladed Alchemist**. [Swap lead to Swords](/adapt/mutation-abilities/swords#brewing)

[← Previous](/adapt/mutation-abilities/brewing#stealth "Silent Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#taming "Wild Alchemist")

### Cutting Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutting Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/1-cutting-splash.b8dfb70c1829-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cutting Splash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/1-cutting-splash-pack.0eb3f808d219-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cutting Splash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/1-cutting-splash-plain.4b761c1879d1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Throw a harmful splash potion you brewed: every target it hits bleeds (takes damage over time) for a few seconds. Your next sword hit on a bleeding target deals the bonus damage normally kept for targets at low health. Your pets are spared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bleedMillisByLevel` | `3000, 5000, 7000` | How long a splashed target bleeds at levels 1, 2 and 3, in milliseconds. |
| `executeHitsByLevel` | `1, 2, 3` | Sword hits on a bleeding target that get the execute bonus, at levels 1, 2 and 3. |
| `damagePerPulse` | `0.5` | Damage each bleed pulse deals. |
| `markGraceMillis` | `2000` | How long the execute mark outlives the bleed, in milliseconds. |
| `fallbackBonus` | `0.3` | Execute bonus used when Executioner's Edge is disabled, as a share of the hit. |

### Whetstone Oil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetstone Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/2-whetstone-oil.b398d0d8d8b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Whetstone Oil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/2-whetstone-oil-pack.a8f3c0840ad6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Whetstone Oil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/2-whetstone-oil-plain.74cc0c357b2f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew Whetstone Oil and drink it with a sword in your main hand. For a few minutes your attacks deal bonus damage, and the bonus stays with you if you switch weapons.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sharpMillisByLevel` | `240000, 360000, 480000` | How long the sharpening lasts at levels 1, 2 and 3, in milliseconds. |
| `attackDamage` | `3` | Attack damage the sharpening adds, as one tier of Whetstone Ritual. |

### Kill Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kill Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught.8da38e3b56fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kill Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught.6db4696709a4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kill Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught-pack.c24b0b000763-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kill Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught-pack.3817ca39d250-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kill Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught-plain.e0c7659007cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kill Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught-plain.e6fb1606974b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Kill a mob or player with a sword in your main hand to add time to every effect still running on you from a potion you brewed and drank, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `100, 180, 300` | Ticks added to each of your brewed effects per sword kill, at levels 1, 2 and 3. |
| `longestTicks` | `12000` | Longest an effect can be stretched to, in ticks. |

## Taming {#taming .pt-4 .pt-md-0}

Brewing leading Taming makes the **Wild Alchemist**. [Swap lead to Taming](/adapt/mutation-abilities/taming#brewing)

[← Previous](/adapt/mutation-abilities/brewing#swords "Bladed Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#tragoul "Sanguine Alchemist")

### Pet Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic.c1ddcda9d5c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic.348387416404-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pet Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic-pack.7cd11b4c2d5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pet Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic-pack.b336823d5ef6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pet Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic-plain.7369ca0dd79f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pet Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic-plain.3e0480eea022-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Shared Bottle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/2-shared-bottle-pack.3d2554162ff5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Bottle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/2-shared-bottle-plain.eae4cec7a74d-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Saving Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught.a0391013c0d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Saving Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught-pack.72c91da7b15d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Saving Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught-pack.42a064020273-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Saving Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught-plain.c3ca969faee4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Saving Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught-plain.d093eacdf90e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Blood Bond saves one of your pets from a killing hit, a Healing or Regeneration potion you brewed is taken from your inventory and used on it. The pet regains health and gets any Regeneration the potion carries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 8, 12` | Health the potion gives the saved pet at levels 1, 2 and 3. |
| `perPetMillisByLevel` | `120000, 75000, 45000` | Time before the same pet can be dosed again, at levels 1, 2 and 3, in milliseconds. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Brewing leading TragOul makes the **Sanguine Alchemist**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#brewing)

[← Previous](/adapt/mutation-abilities/brewing#taming "Wild Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/brewing#unarmed "Iron-Fisted Alchemist")

### Sanguine Distill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sanguine Distill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/1-sanguine-distill.bee17f807fac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sanguine Distill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/1-sanguine-distill-pack.f786602fad84-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sanguine Distill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/1-sanguine-distill-plain.6955a45ed559-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Life Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture.c63d9e4d1bb1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Life Tincture, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture-pack.22704d0ce6a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Life Tincture, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture-pack.3b5720f541d3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Life Tincture, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture-plain.bb7033410874-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Life Tincture, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture-plain.c83fbbb39176-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 min, 5 min, 4 min at levels 1, 2 and 3. Requires [Last Rites](/adapt/32-skill-tragoul#last-rites-tragoul-last-rites).

Drinking a Healing, Regeneration, Health Boost or Absorption potion you brewed while Last Rites recovers winds it back, cutting what is left of its cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `360000, 300000, 240000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.25, 0.4, 0.55` | Share of Last Rites' remaining cooldown cut at levels 1, 2 and 3. |

### Pact Vintage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pact Vintage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage.57d2aa602528-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pact Vintage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage.edc2064b48aa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pact Vintage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage-pack.faa7930fc90b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pact Vintage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage-pack.db94ad1c212e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pact Vintage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage-plain.8046a3c4d1b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pact Vintage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage-plain.c3a3e11ee1f4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: the Regeneration, Resistance, Fire Resistance, Absorption and Night Vision that Blood Pact gives you (random buffs after a heavy hit) last longer. Its Speed and Jump Boost do not.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.5, 0.75, 1` | How much longer Blood Pact's effects last at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Brewing leading Unarmed makes the **Iron-Fisted Alchemist**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#brewing)

[← Previous](/adapt/mutation-abilities/brewing#tragoul "Sanguine Alchemist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/chronos#agility "Fleet Timekeeper")

### Knuckle Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic.997f6ef2369c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knuckle Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic.955480f43141-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knuckle Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic-pack.f6389942c9c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Knuckle Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic-pack.467cda314761-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knuckle Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic-plain.e46bd6af0dfe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Knuckle Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic-plain.726dfc07dc4e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a potion you brewed to coat your fists. Your next few hits with an empty main hand also give the target the potion's lasting effects for a few seconds, and you still get them yourself.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `5, 8, 12` | Bare-hand hits one drink coats at levels 1, 2 and 3. |
| `effectMillisByLevel` | `4000, 6000, 8000` | How long each hit's effect lasts at levels 1, 2 and 3, in milliseconds. |

### Brawler's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawler's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught.296f1d67d51e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brawler&#x27;s Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught.f6e4ebed5170-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brawler's Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught-pack.d8aef813407f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brawler&#x27;s Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught-pack.a9a0602f62b3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brawler's Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught-plain.1bd6d2a82ca7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brawler&#x27;s Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught-plain.cc26c3230155-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a Brawler's Draught and drink it. For a few minutes your hits with an empty main hand deal the extra damage of a strong Strength effect. Hits with anything in your hand get nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthLevelByLevel` | `2, 2, 3` | Strength level the draught gives bare hands at levels 1, 2 and 3. |
| `baseTicksByLevel` | `1800, 2700, 3600` | How long a draught lasts when brewed at levels 1, 2 and 3, in ticks. |

### Bare Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/3-bare-tonic.4cf9821ad5f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bare Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/3-bare-tonic-pack.9343db5a250d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bare Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/3-bare-tonic-plain.eece761a9898-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Potions you brewed and drink within a few seconds of a bare-hand hit last longer on you, the way a brawler drinks between punches.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.35, 0.65, 1` | How much longer your brews last after a bare-hand hit, at levels 1, 2 and 3. |
| `recentHitMillis` | `8000` | How long after a bare-hand hit a drink still counts, in milliseconds. |

## Fuel

An upgrade that overcharges with Brewing's Fuel takes a quarter of the potion in your Bandolier or off hand. The settings are in `adaptations/adapt/brewing/fuel.toml`.

## See also

[← Blocking](/adapt/mutation-abilities/blocking) · [All mutations](/adapt/mutation-abilities) · [Chronos →](/adapt/mutation-abilities/chronos)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Brewing upgrades](/adapt/upgrades/brewing). Skill: [Brewing](/adapt/15-skill-brewing).
