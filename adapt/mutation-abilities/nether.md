---
title: "Mutation Abilities - Nether"
description: "The abilities of every mutation Nether leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Kinetics](/adapt/mutation-abilities/kinetics) · [All mutations](/adapt/mutation-abilities) · [Pickaxes →](/adapt/mutation-abilities/pickaxe)

Choose a partner below to see the three abilities you get when **Nether** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/nether/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/nether/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Nether leading Agility makes the **Fleet Ashwalker**. [Swap lead to Agility](/adapt/mutation-abilities/agility#nether)

[← Previous](/adapt/mutation-abilities/kinetics#unarmed "Iron-Fisted Meteor") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#architect "Stonewrought Ashwalker")

### Cinder Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cinder Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake.71fa3898b804-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cinder Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake.3df6aac788b0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cinder Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake-pack.d584ac6e4be7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cinder Wake, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake-pack.410bc78a09ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cinder Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake-plain.98cec7c7a09e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cinder Wake, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake-plain.ebb8f1679f08-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: after a second of sprinting, your path burns behind you. Anything that runs into the wake is seared and slowed for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wakePointMillisByLevel` | `2000, 2500, 3000` | How long each wake point burns, in milliseconds, at levels 1, 2 and 3. |
| `searDpsByLevel` | `2, 3, 4` | Sear damage per second a creature takes after stepping into the wake, at levels 1, 2 and 3. |
| `searTicks` | `60` | How long a sear burns, in ticks. |
| `slowTicks` | `20` | How long a seared mob is slowed, in ticks. Players are never slowed. |
| `searGapMillis` | `1000` | Shortest time between two sears of one creature, in milliseconds. |
| `warmMillis` | `1000` | How long you must sprint before the wake starts, in milliseconds. |
| `dropMillis` | `500` | Time between wake points while you sprint, in milliseconds. |
| `pointRadius` | `1` | Radius of each wake point, in blocks. |
| `maxPoints` | `12` | Most live wake points per player. |
| `checkTicks` | `5` | Ticks between wake checks. |

### Brimstone Dash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimstone Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash.766f739dcf24-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brimstone Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash.d9bcb1a383ec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brimstone Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash-pack.1839170d3fa4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brimstone Dash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash-pack.a2934711c5db-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brimstone Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash-plain.7eac0a8c736f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brimstone Dash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash-plain.bf1fa7876dcc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 5 s, 4 s, 3 s at levels 1, 2 and 3.

Passive: an Air Dash that runs into a creature bursts on it, hurting everything close and setting it burning. Bursts need a few seconds between them.

How to use: Sprint, jump and left-click the air to Air Dash into a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `5, 7, 9` | Burst damage at the centre, at levels 1, 2 and 3. |
| `edgeShare` | `0.4` | Share of the centre damage dealt at the burst's edge. |
| `radius` | `3` | Burst radius, in blocks. |
| `searTicksByLevel` | `40, 60, 80` | How long creatures in the burst are seared, in ticks, at levels 1, 2 and 3. |
| `knockback` | `0.8` | Push away from the burst. |
| `playerShare` | `0.5` | Share of the damage a player in the burst takes; players are never pushed or seared. |
| `reachBlocks` | `1.5` | How close the dash must pass to a creature, body to body, in blocks. |
| `sampleTicks` | `6` | Ticks of the dash's path watched for a creature after it starts. |
| `fallGuardMillis` | `5000` | How long after a burst your next landing takes no fall damage, at most, in milliseconds. |

### Thermals

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thermals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals.652425ff1db3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thermals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals.db155bb58cde-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thermals, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals-pack.29abb1ce5d8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thermals, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals-pack.533b68b1609a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thermals, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals-plain.43b4ec80f5c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thermals, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals-plain.5251d33d8410-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you are in the air above lava, fire, magma or a lit campfire, your mid-air jumps come back and you fall slowly.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `columnHeightByLevel` | `8, 12, 16` | How high above a heat block the lift reaches, in blocks, at levels 1, 2 and 3. |
| `refillMillisByLevel` | `1000, 750, 500` | Time over heat between charge refills, in milliseconds, at levels 1, 2 and 3. |
| `gravityCutByLevel` | `0.4, 0.5, 0.6` | Share of gravity taken away over heat, at levels 1, 2 and 3. Needs the real gravity attribute. |
| `checkTicks` | `5` | Ticks between heat checks while you are airborne. |

## Architect {#architect .pt-4 .pt-md-0}

Nether leading Architect makes the **Stonewrought Ashwalker**. [Swap lead to Architect](/adapt/mutation-abilities/architect#nether)

[← Previous](/adapt/mutation-abilities/nether#agility "Fleet Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#axes "Cleaving Ashwalker")

### Lava Casting

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Casting" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting.c118a369228b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Casting" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting.d805e1447674-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Casting, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting-pack.c33ca7a04d38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Casting, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting-pack.5c0d77115331-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Casting, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting-plain.338e7a9a6884-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Casting, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting-plain.094c1129c2db-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when an Architect build lays basalt or blackstone you have run out of, it is cast from a lava bucket you carry. One bucket lays many blocks, and the block you hold as the pattern is never spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerBucketByLevel` | `16, 32, 64` | Blocks one emptied lava bucket casts, at levels 1, 2 and 3. |
| `castable` | `"minecraft:basalt", "minecraft:smooth_basalt", "minecraft:polished_basalt", "minecraft:blackstone", "minecraft:polished_blackstone", "minecraft:polished_blackstone_bricks"` | Block ids a build may cast from lava. Keep to plain stone; anything rarer becomes free. |
| `cooledCuesPerBuild` | `24` | Most cast blocks one build shows cooling. |
| `cueStaggerTicks` | `1` | Ticks between the cooling of one shown block and the next. |

### Hellroad

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellroad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad.0d2beddc06ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellroad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad.ec0e1d73b7f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellroad, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad-pack.43bc104ce020-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellroad, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad-pack.30d96d74eb05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellroad, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad-plain.71815d5fc106-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellroad, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad-plain.4cdef090096b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 45 s, 35 s, 25 s at levels 1, 2 and 3. Requires [Chalk Line](/adapt/12-skill-architect#chalk-line-architect-chalk-line).

Run a chalk fill on a line guide with a pickaxe in your off hand: the netherrack along the line is cleared into a tunnel. Ores and debris stay, glowing, and blocks beside lava or water stay so the tunnel never floods. Nothing drops.

How to use: Sneak-right-click with the chalk wand, pickaxe in the off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 35000, 25000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `32, 64, 96` | Guide blocks one bore follows, at levels 1, 2 and 3. |
| `widthByLevel` | `3, 3, 3` | Tunnel width in blocks, at levels 1, 2 and 3. |
| `heightByLevel` | `3, 3, 4` | Tunnel height in blocks, at levels 1, 2 and 3. |
| `boreable` | `"minecraft:netherrack", "minecraft:basalt", "minecraft:blackstone", "minecraft:soul_sand", "minecraft:soul_soil", "minecraft:crimson_nylium", "minecraft:warped_nylium", "minecraft:magma_block"` | Block ids the bore clears; placed blocks, ores, debris and containers always stay. |
| `blocksPerDurability` | `9` | Blocks cleared per point of pickaxe durability. |
| `markTicks` | `200` | How long ores and blocks left beside lava stay outlined, in ticks. |
| `marksPerBore` | `48` | Most blocks one bore outlines. |
| `crackSpacing` | `4` | Guide blocks between the cracks drawn ahead of the bore. |

### Cooling Field

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cooling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field.8fc0ac8d0175-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cooling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field.1fbf86ba9072-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cooling Field, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field-pack.b728341f9ede-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cooling Field, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field-pack.4439ae75240f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cooling Field, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field-plain.28aeb723d0ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cooling Field, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field-plain.dda4863dfbe6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3. Requires [Chalk Line](/adapt/12-skill-architect#chalk-line-architect-chalk-line).

Draw a chalk box over lava and run a chalk fill with an empty off hand: the lava inside cools into basalt. Hold blackstone or basalt to choose the stone; it is not spent.

How to use: Sneak-right-click with the chalk wand, off hand empty or holding the stone to lay.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxSideByLevel` | `16, 24, 32` | Longest side of the box one fill cools, in blocks, at levels 1, 2 and 3. |
| `allowedBlocks` | `"minecraft:basalt", "minecraft:smooth_basalt", "minecraft:polished_basalt", "minecraft:blackstone", "minecraft:polished_blackstone", "minecraft:polished_blackstone_bricks"` | Block ids an off-hand block may pick to lay instead of basalt. |
| `blocksPerTick` | `16` | Lava blocks cooled per tick. |
| `cueEveryTicks` | `2` | Ticks between the cooling cues of one fill. |

## Axes {#axes .pt-4 .pt-md-0}

Nether leading Axes makes the **Cleaving Ashwalker**. [Swap lead to Axes](/adapt/mutation-abilities/axes#nether)

[← Previous](/adapt/mutation-abilities/nether#architect "Stonewrought Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#blocking "Shielded Ashwalker")

### Brand Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brand Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave.0424f9c3dc02-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brand Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave.2f67c5c1bc04-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brand Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave-pack.b3ae82ec8c98-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brand Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave-pack.f3b35a312437-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brand Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave-plain.f9da664ab950-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brand Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave-plain.08b4a6c09372-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Passive: creatures your Cleave reaches are seared by hellfire for a few seconds, and burning targets take an extra armor shred.

How to use: Hit a creature with an axe while you have Sundering Cleave.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `searDpsByLevel` | `1.5, 2, 2.5` | Sear damage per second on each creature the cleave reaches, at levels 1, 2 and 3. |
| `searTicks` | `80` | How long the sear lasts, in ticks; a new swing restarts it rather than stacking. |
| `extraShredOnBurning` | `1` | Extra shred stacks a target takes when it was already burning or seared as the swing landed. |
| `playerDpsShare` | `0.5` | Share of the sear damage a player in the cleave takes. |

### Hellfire Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/2-hellfire-axe.a13aec1723a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellfire Axe, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/2-hellfire-axe-pack.8ecc5cbd3e36-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellfire Axe, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/2-hellfire-axe-plain.94a3ea9a3a13-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Passive: where your thrown axe smashes down, the ground burns for a few seconds and sears whatever stands in it. Creatures it passes on the way back are seared too.

How to use: Left-click the air with an axe to throw it with Worldsplitter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Radius of the burning ground, in blocks, at levels 1, 2 and 3. |
| `durationTicksByLevel` | `60, 80, 100` | How long the ground burns, in ticks, at levels 1, 2 and 3. |
| `dpsByLevel` | `2, 3, 4` | Damage per second to creatures in the field and to those the returning axe sears, at levels 1, 2 and 3. |
| `periodTicks` | `10` | Ticks between the field's damage pulses; each pulse deals the damage of that many ticks. |
| `returnSearTicks` | `60` | How long creatures struck by the returning axe are seared, in ticks. |
| `playerDpsShare` | `0.5` | Share of the return sear a player takes. |

### Splitting Heat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat.7d29c86fa5e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat.f86e82a21da7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Splitting Heat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat-pack.5d84ce3fd245-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Splitting Heat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat-pack.ebe02aada2b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Splitting Heat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat-plain.2bcf18a32fdb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Splitting Heat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat-plain.39e7e263f375-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: swing your axe at an arrow, fireball or wither skull coming at you to chop it apart. It bursts ahead of you as embers that burn what they hit.

How to use: Swing an axe at an arrow, fireball or wither skull flying at you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `3, 4, 5` | How close the shot must be to catch it, in blocks, at levels 1, 2 and 3. |
| `approachDegrees` | `45` | Most degrees a shot's flight may point away from you and still count as coming at you. |
| `coneRange` | `6` | Length of the ember cone, in blocks. |
| `coneDegrees` | `90` | Full width of the ember cone, in degrees. |
| `maxTargets` | `12` | Most creatures one cone hits. |
| `damageMultiplier` | `1.5` | Cone damage as a multiple of what the shot would have dealt. |
| `playerShare` | `0.5` | Share of the cone damage a player takes. |
| `searDps` | `1.5` | Sear damage per second on creatures the cone hits. |
| `searTicks` | `60` | How long the cone sears what it hits, in ticks. |
| `arrowBaseDamage` | `2` | Arrow damage per block per tick of speed when the arrow reports none, as vanilla's base of 2. |
| `fireballDamage` | `6` | What a caught ghast fireball counts as having dealt. |
| `smallFireballDamage` | `5` | What a caught blaze fireball counts as having dealt. |
| `witherSkullDamage` | `8` | What a caught wither skull counts as having dealt. |

## Blocking {#blocking .pt-4 .pt-md-0}

Nether leading Blocking makes the **Shielded Ashwalker**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#nether)

[← Previous](/adapt/mutation-abilities/nether#axes "Cleaving Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#brewing "Distilled Ashwalker")

### Heat Sink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heat Sink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink.8095d92d4fd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heat Sink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink.098c0f76971a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Heat Sink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink-pack.ea90135e48ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Heat Sink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink-pack.4d1b15ae418f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Heat Sink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink-plain.e270e0334870-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Heat Sink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink-plain.e99430a642ef-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s.

Hits your shield blocks fill it with heat. Press swap-hands while blocking to vent it all as a cone of fire.

How to use: Swap-hands while blocking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `12, 18, 24` | Most heat the shield holds at levels 1, 2 and 3; a blocked hit stores its damage. |
| `decayDelayMillis` | `5000` | How long the heat holds after the last blocked hit before it starts to fade, in milliseconds. |
| `decayPerSecond` | `1` | Heat lost each second once it fades. |
| `fieryMultiplier` | `2` | Heat multiplier for blocked fire, blasts and wither shots. |
| `rangeByLevel` | `5, 6, 7` | Length of the vent cone at levels 1, 2 and 3, in blocks. |
| `coneDegrees` | `70` | Full width of the vent cone, in degrees. |
| `maxTargets` | `6` | Most creatures one vent hits. |
| `minShare` | `0.5` | Least share of the whole vented heat each target takes. |
| `playerShare` | `0.5` | Share of the vent damage and sear a player takes. |
| `knockback` | `0.9` | Horizontal push the vent gives each creature it hits. |
| `lift` | `0.35` | Upward push the vent gives each creature it hits. |
| `searDps` | `1` | Sear damage per second on creatures the vent hits. |
| `searTicks` | `60` | How long the vent sears what it hits, in ticks. |

### Molten Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Molten Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall.925318778187-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Molten Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall.b463a42d4d3c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Molten Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall-pack.f56c32f61a2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Molten Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall-pack.1394b7a6d286-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Molten Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall-plain.5907de948c48-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Molten Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall-plain.c23cf14b9afc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall).

Your planted shield wall glows hot. Monsters pressing it burn, fireballs and wither skulls die against it, and each one caught feeds a burst when you take the wall back.

How to use: Plant a Living Wall, then pick it up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `searDpsByLevel` | `2, 3, 4` | Sear damage per second on hostile mobs against the wall, at levels 1, 2 and 3. |
| `searRefreshTicks` | `30` | How long each pulse's sear lasts, in ticks; it is refreshed while the mob stays at the wall. |
| `pulseTicks` | `20` | Ticks between the wall's sear pulses. |
| `contactReach` | `0.8` | How far from the glass a mob still counts as pressing the wall, in blocks. |
| `maxSeared` | `12` | Most mobs one pulse sears. |
| `burstPerShot` | `2` | Burst damage each caught fireball, blaze shot or wither skull adds. |
| `burstCapByLevel` | `10, 15, 20` | Most burst damage at levels 1, 2 and 3. |
| `burstRadius` | `4` | Burst radius around the wall's middle, in blocks. |
| `edgeShare` | `0.5` | Share of the burst damage left at the edge of its radius. |
| `burstSearTicks` | `60` | How long the burst sears what it hits, in ticks. |
| `burstKnockback` | `0.8` | Push the burst gives each creature away from the wall. |
| `playerShare` | `0.5` | Share of the burst damage a player takes; players are never seared by the wall. |

### Scorched Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scorched Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim.cd752d9f80f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scorched Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim.f1608d38a069-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scorched Rim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim-pack.0ba4693246ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Scorched Rim, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim-pack.d732002fa9e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scorched Rim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim-plain.df205675b5c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Scorched Rim, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim-plain.1c8e488f9f52-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: whatever hits your raised shield in melee is seared and weakened for a few seconds, and your shield repairs faster from it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `searDpsByLevel` | `1, 1.5, 2` | Sear damage per second on the attacker, at levels 1, 2 and 3. |
| `searTicks` | `60` | How long the sear lasts, in ticks; a new block restarts it rather than stacking. |
| `weaknessTicksByLevel` | `40, 60, 80` | How long the attacker is weakened, in ticks, at levels 1, 2 and 3. |
| `perAttackerGapMillis` | `1500` | Least time between two sears of the same attacker, in milliseconds. |
| `repairMultiplier` | `2` | Tempered Aegis repair multiplier from an attacker this shield keeps seared. |

## Brewing {#brewing .pt-4 .pt-md-0}

Nether leading Brewing makes the **Distilled Ashwalker**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#nether)

[← Previous](/adapt/mutation-abilities/nether#blocking "Shielded Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#chronos "Timeless Ashwalker")

### Sulphur Pool

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sulphur Pool" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool.42d5058beeb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sulphur Pool" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool.7cbc43c6cc3e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sulphur Pool, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool-pack.b2d3be487140-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sulphur Pool, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool-pack.603986acee30-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sulphur Pool, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool-plain.aa6887bb1119-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sulphur Pool, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool-plain.dd8be53136dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: every splash or lingering potion you throw leaves a patch of soul fire. Hostile creatures that walk into a harmful one are dosed once more and seared while they stand in it. Allies who walk into a helpful one get Fire Resistance and the potion's lasting effects once. A new throw puts the old patch out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 3.5, 4` | Patch radius in blocks, at levels 1, 2 and 3. |
| `durationTicksByLevel` | `80, 100, 120` | How long a patch burns, in ticks, at levels 1, 2 and 3. |
| `searDpsByLevel` | `2, 3, 4` | Sear damage per second inside a harmful patch, at levels 1, 2 and 3. |
| `fireResistanceTicks` | `200` | Fire Resistance a helpful patch gives allies who walk in, in ticks. |
| `checkTicks` | `10` | Ticks between two checks of who stands in the patch. |

### Skull Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/2-skull-flask.3572e24fbc13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Flask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/2-skull-flask-pack.e8e2d6e1669f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Flask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/2-skull-flask-plain.31267dd7b75e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Sneak and right-click with a splash or lingering potion to throw it as a wither skull. It flies far, hits and blasts where it lands, and leaves a cloud of the potion at full strength. Harmful effects reach only what you may hurt, helpful ones only you and your allies, and Harming and Healing still turn on the undead.

How to use: Sneak-right-click with a splash or lingering potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudRadiusByLevel` | `3, 3.5, 4` | Radius of the cloud in blocks, at levels 1, 2 and 3. |
| `cloudTicksByLevel` | `80, 120, 160` | How long the cloud keeps dosing newcomers, in ticks, at levels 1, 2 and 3. |
| `directDamage` | `8` | Damage the skull deals to the creature it strikes. |
| `blastRadius` | `2.5` | Radius of the skull's blast in blocks. |
| `witherAmplifier` | `0` | Wither level the struck creature gets, 0 for Wither I. |
| `witherTicks` | `0` | How long the struck creature withers, in ticks. 0 gives no Wither. |
| `pulseTicks` | `10` | Ticks between two checks of who stands in the cloud. |

### Burning Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught.9c94a42445fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burning Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught.76558a132700-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burning Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught-pack.a6c118833bf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Burning Draught, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught-pack.388151d3854f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burning Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught-plain.59016514d9a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Burning Draught, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught-plain.f14903f07e94-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: drinking a potion within 5 seconds of hitting or being hit sends a ring of fire out from you. Hostile creatures in it take damage, are thrown back and sear for 3 seconds. Players in it are only thrown back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Radius of the ring in blocks, at levels 1, 2 and 3. |
| `damageByLevel` | `4, 6, 8` | Damage the ring deals to hostile creatures, at levels 1, 2 and 3. |
| `edgeShare` | `1` | Share of the damage left at the edge of the ring, from 0 to 1. |
| `searTicks` | `60` | How long hostile creatures sear after the ring, in ticks. |
| `knockback` | `1` | How hard the ring pushes creatures away. |
| `combatWindowMillis` | `5000` | How long after a hit given or taken a drink still counts as in a fight, in milliseconds. |
| `chestHeight` | `1` | Height above your feet the ring starts at, in blocks. |

## Chronos {#chronos .pt-4 .pt-md-0}

Nether leading Chronos makes the **Timeless Ashwalker**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#nether)

[← Previous](/adapt/mutation-abilities/nether#brewing "Distilled Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#crafting "Forged Ashwalker")

### Withering Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour.63eba959cc81-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour.4426ca403b6b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Withering Hour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour-pack.56756a3b8c23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Withering Hour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour-pack.63e007b065ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Withering Hour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour-plain.ff40c0634595-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Withering Hour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour-plain.80d7d97c5b07-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: monsters in your Frozen Moment field are withered, their wither and fire stop running out, they cannot heal, and they burn a little more each second. Enemy players there only get Wither I and keep healing.

How to use: Throw an amethyst shard to open a Frozen Moment field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `searDpsByLevel` | `1, 1.5, 2` | Extra sear damage per second on hostile creatures in the field, at levels 1, 2 and 3. |
| `witherAmplifier` | `1` | Wither strength on hostile creatures in the field, 1 for Wither II. |
| `playerWitherAmplifier` | `0` | Wither strength on players in the field, 0 for Wither I. |
| `witherTicks` | `40` | Wither length kept topped up while a creature is in the field, in ticks. |
| `searTicks` | `20` | Sear length kept topped up while a creature is in the field, in ticks. |
| `checkTicks` | `2` | Ticks between field sweeps. |
| `memberCueTicks` | `40` | How long the still flame on a held creature draws, in ticks. |

### Quickened Flame

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickened Flame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame.562998bf1627-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickened Flame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame.ded429acc46d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quickened Flame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame-pack.fee7b1fbd57a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quickened Flame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame-pack.d27ba565eec5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quickened Flame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame-plain.e913663ca2d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quickened Flame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame-plain.3aa923671fd3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Time Lord](/adapt/upgrades/chronos#time-lord-upgraded-chronos-time-lord).

Passive: hitting a burning creature spends a little bottled time to make the rest of its burn land at once, stronger. Once per target every few seconds.

How to use: Hit a burning creature while you carry Time in a Bottle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `2, 2.5, 3` | Times the remaining burn lands in the burst, at levels 1, 2 and 3. |
| `capByLevel` | `16, 20, 24` | Most damage one burst deals to a creature, at levels 1, 2 and 3. |
| `pvpCap` | `8` | Most damage one burst deals to a player. |
| `bottleMillis` | `5000` | Bottled time one burst spends, in milliseconds. |
| `perTargetGapMillis` | `3000` | Time before the same target can be burst again, in milliseconds. |
| `vanillaBurnDps` | `1` | Damage per second vanilla fire deals, used to count the burn left. |
| `minBurst` | `2` | Least burst worth spending bottled time on. |

### Borrowed Heat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat.da90cf4a57eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat.82f0ade66aae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Heat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat-pack.c19a05d7181a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Heat, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat-pack.fa3c515fc6dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Heat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat-plain.621d5bba1ad1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Heat, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat-plain.e8ad9e18a8cf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance).

Passive: the damage Second Chance lets you owe is paid by burning enemies near you instead. Needs burning enemies in range; otherwise you pay as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 10, 12` | How far a burning mob can be and still pay a pulse, in blocks, at levels 1, 2 and 3. |
| `multiplierByLevel` | `1, 1.25, 1.5` | Share of the pulse the paying mob takes, at levels 1, 2 and 3. |

## Crafting {#crafting .pt-4 .pt-md-0}

Nether leading Crafting makes the **Forged Ashwalker**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#nether)

[← Previous](/adapt/mutation-abilities/nether#chronos "Timeless Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#discovery "Wayfaring Ashwalker")

### Brick Mason

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason.807f856599b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brick Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason.efd605610e54-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brick Mason, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason-pack.ef43a94a43f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brick Mason, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason-pack.585d7c130385-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brick Mason, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason-plain.8125c39ecae8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brick Mason, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason-plain.d0d52b0a8068-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mine netherrack for nether bricks. Higher ranks polish basalt and blackstone. Sneak while mining to keep the raw blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chance` | `1` | Chance each Nether stone drop comes out worked. |

### Double Barter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Double Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter.d404ca3acae3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Double Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter.2978bb7d00de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Double Barter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter-pack.161f18bad5bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Double Barter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter-pack.844c5c797db7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Double Barter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter-plain.5be25293b9e3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Double Barter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter-plain.05797314a1f4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a piglin near you finishes a barter, it can hand over all of its items a second time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.35, 0.5` | Chance a credited barter pays its items a second time, at levels 1, 2 and 3. |

### Smelted Wounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smelted Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds.4a51aaa70ef2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smelted Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds.a26bbb75819b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smelted Wounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds-pack.4340e674b24d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smelted Wounds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds-pack.2c8dc352e42b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smelted Wounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds-plain.e3ca469eaafb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smelted Wounds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds-plain.f9eef7309111-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Blaze Leech smelts carried raw iron, gold or copper. Each ingot in the batch adds two temporary hearts, up to six. Stronger absorption stays in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Raw ores smelted per proc, at levels 1, 2 and 3. |
| `guardTicksByLevel` | `120, 160, 200` | Duration of the absorption from a batch of ingots, in ticks. |
| `maxGuardTiers` | `3` | Most absorption tiers a batch grants. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |

## Discovery {#discovery .pt-4 .pt-md-0}

Nether leading Discovery makes the **Wayfaring Ashwalker**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#nether)

[← Previous](/adapt/mutation-abilities/nether#crafting "Forged Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#enchanting "Runic Ashwalker")

### Bastion Barter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter.00ac3d2dde66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bastion Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter.74ad5927c1b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bastion Barter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter-pack.7cb56523b91a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bastion Barter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter-pack.b312b7ed9b6e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bastion Barter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter-plain.02e7542b6fa4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bastion Barter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter-plain.94913cb82fa6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a piglin near you finishes a barter, it can give one bastion treasure instead of its usual items, such as gold blocks, diamonds, netherite scrap or ancient debris. The chance is higher while you have Explorer's Luck.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.083, 0.111, 0.167` | Chance a credited barter pays bastion treasure instead, at levels 1, 2 and 3. |
| `explorersLuckBoost` | `1.5` | How much Explorer's Luck multiplies the chance when you have learned it. |

### Rubble Finds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rubble Finds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/2-rubble-finds.b199d8690bbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rubble Finds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/2-rubble-finds.dba39e4bf046-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rubble Finds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/2-rubble-finds-pack.8749dd5d8118-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rubble Finds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/2-rubble-finds-pack.0deae425e09f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rubble Finds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/2-rubble-finds-plain.f5d297319f08-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rubble Finds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/2-rubble-finds-plain.d5680203a5ed-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Nether stone you break (netherrack, basalt, blackstone and their polished forms) now and then turns up a find: usually gold nuggets or quartz, sometimes a pottery sherd or a gold ingot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerFindByLevel` | `96, 64, 32` | One find per this many Nether stone breaks on average, at levels 1, 2 and 3. |
| `rareChance` | `0.15` | Share of finds that are a pottery sherd or a gold ingot. |

### Skull Seek

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Seek" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek.517b8c00773e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Seek" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek.facb2cef7d21-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Seek, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek-pack.0391e11b45e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skull Seek, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek-pack.01ac16986d01-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Seek, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek-plain.144baf2d2d56-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skull Seek, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek-plain.30993400c37a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a wither skull you throw with Wither King (right-click with a wither skeleton skull) curves gently toward the mob in your sights, or, with none there, toward the last mob you right-clicked a few seconds before.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `5000, 8000, 12000` | How long a study is kept, in milliseconds, at levels 1, 2 and 3. |
| `sightRange` | `32` | How far a creature in your sights counts as studied when you throw, in blocks. |
| `turn` | `0.12` | How sharply the skull turns each step, from 0 to 1. |
| `seekTicks` | `60` | How long the skull keeps turning, in ticks. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Nether leading Enchanting makes the **Runic Ashwalker**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#nether)

[← Previous](/adapt/mutation-abilities/nether#discovery "Wayfaring Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#excavation "Earthen Ashwalker")

### Soul Kindling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Kindling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling.d7252027ca2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soul Kindling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling.5f0f8d757e85-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soul Kindling, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling-pack.1fe8a113f766-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soul Kindling, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling-pack.ecd3eaae2c44-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soul Kindling, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling-plain.0e2445333324-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soul Kindling, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling-plain.80b7afb04ffb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Fire Aspect and Flame burn with soul fire for you: stronger, and even fire-proof monsters burn. Monsters that die burning drop more experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `searDpsByLevel` | `2, 2.5, 3` | Sear damage per second on mobs, at levels 1, 2 and 3. |
| `playerSearDps` | `1` | Sear damage per second on players, who take about vanilla burn damage. |
| `fireAspectTicksPerLevel` | `80` | Sear ticks per Fire Aspect level. |
| `flameTicks` | `100` | Sear ticks for a Flame arrow. |
| `xpMultiplierByLevel` | `1.5, 2, 2.5` | Experience multiplier on a natural mob that dies while seared by you, at levels 1, 2 and 3. |
| `minDamageShare` | `0.6` | Share of the mob's maximum health you must have dealt this life for the experience bonus. |

### Kindled Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kindled Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade.25e7ff637772-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kindled Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade.f0abc328c0e0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kindled Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade-pack.752e575bdee5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kindled Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade-pack.78bbc71c01b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kindled Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade-plain.fe7c0e17c154-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kindled Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade-plain.f876851eaabc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Sneak and swap hands with an enchanted weapon to burn 3 levels: for a few seconds it hits harder for each enchantment level and sears.

How to use: Sneak and press swap-hands with an enchanted weapon.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelCost` | `3` | Experience levels the burst costs. |
| `durationMillisByLevel` | `6000, 7000, 8000` | How long the burst lasts, in milliseconds, at levels 1, 2 and 3. |
| `bonusCapByLevel` | `8, 12, 16` | Most extra damage per hit, at levels 1, 2 and 3; the extra damage is the weapon's total enchantment levels up to this. |
| `pvpMultiplier` | `0.5` | Share of the extra damage and sear that lands on players. |
| `searDps` | `2` | Sear damage per second on mobs for each burst hit. |
| `playerSearDps` | `1` | Sear damage per second on players for each burst hit. |
| `searTicks` | `60` | Sear time of each burst hit, in ticks. |

### Soulbrand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulbrand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand.46a3f7a384c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulbrand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand.a1ace5e09e7c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soulbrand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand-pack.032340454705-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soulbrand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand-pack.840392721e5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soulbrand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand-plain.4fcef1deb7bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soulbrand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand-plain.871e851182db-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a creature you kill with an enchanted weapon bursts in soul fire, hurting those around it by your weapon's enchantment levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `5000` | Milliseconds after an enchanted hit in which a kill of that creature bursts. |
| `capByLevel` | `10, 14, 18` | Most damage a burst deals, at levels 1, 2 and 3; the damage is the weapon's total enchantment levels up to this. |
| `radiusByLevel` | `3, 4, 5` | Burst radius in blocks, at levels 1, 2 and 3. |
| `burstsPerSecond` | `6` | Most bursts one player sets off in a second. |
| `pvpMultiplier` | `0.5` | Share of the burst damage a player in range takes. |
| `searTicks` | `60` | Sear time on creatures the burst hurts, in ticks. |
| `chainWindowMillis` | `2000` | Milliseconds in which a creature a burst hurt bursts too if it dies. |
| `chainDelayTicks` | `2` | Ticks a chained burst waits after the death that set it off. |

## Excavation {#excavation .pt-4 .pt-md-0}

Nether leading Excavation makes the **Earthen Ashwalker**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#nether)

[← Previous](/adapt/mutation-abilities/nether#enchanting "Runic Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#golemancy "Clockwork Ashwalker")

### Blasting Skull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blasting Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/1-blasting-skull.df5dcee84211-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blasting Skull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/1-blasting-skull-pack.7e35f0c3960c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blasting Skull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/1-blasting-skull-plain.ed08d0aa7020-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 14 s, 10 s, 6 s at levels 1, 2 and 3.

Passive: when a wither skull you throw with Wither King (right-click with a wither skeleton skull) hits a block, it digs out a 3 by 3 pocket of netherrack and soft ground such as dirt, sand and gravel. The blocks go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Depth of the 3 by 3 pocket in blocks, at levels 1, 2 and 3. |

### Ash Treasure

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Treasure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure.242733254a89-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ash Treasure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure.e02360a39401-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ash Treasure, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure-pack.30025d6a9205-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ash Treasure, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure-pack.83ec2f26f6cf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ash Treasure, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure-plain.e6fa53c76103-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ash Treasure, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure-plain.cefeea16a6c7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Nether stone you break (netherrack, basalt, blackstone and their polished forms) can turn up a find: gold nuggets, quartz or blaze powder, and rarely ancient debris.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.01, 0.02, 0.03` | Chance a break turns up a find, at levels 1, 2 and 3. |
| `debrisChance` | `0.05` | Share of finds that are ancient debris. |

### Crater Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crater Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/3-crater-salvage.cee4c164750c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crater Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/3-crater-salvage.01c9b3d41cfd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Crater Salvage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/3-crater-salvage-pack.214e0e91b3ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Crater Salvage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/3-crater-salvage-pack.5404fdbf53d0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crater Salvage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/3-crater-salvage-plain.709a3f2445a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Crater Salvage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/3-crater-salvage-plain.272d95bf1b3c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 16 s, 12 s, 8 s at levels 1, 2 and 3.

Passive: when a ghast fireball explodes near you, the blocks it destroys close to the blast drop straight into your inventory instead of being lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Radius around the blast whose blocks you salvage, at levels 1, 2 and 3. |
| `reach` | `8` | How near the blast you must be to salvage it, in blocks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Nether leading Golemancy makes the **Clockwork Ashwalker**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#nether)

[← Previous](/adapt/mutation-abilities/nether#excavation "Earthen Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#herbalism "Verdant Ashwalker")

### Hellforge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge.160d733a3689-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge.bb67cf46ea1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellforge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge-pack.4a14135a26fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellforge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge-pack.b6607e5c7cfa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellforge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge-plain.d0c5ec6a97f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellforge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge-plain.0b3c5e3e73e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your golems cannot be hurt by fire, lava or magma, walk on lava, and shrug off most of a blast.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blastWardByLevel` | `0.5, 0.65, 0.8` | Share of explosion and fireball damage your golems ignore, at levels 1, 2 and 3. |
| `followRange` | `32` | How far from you, in blocks, a golem is still brought along. |
| `followGapTicks` | `20` | Ticks between the times a golem that cannot reach you is moved to you. |
| `floatTicks` | `5` | Ticks between checks that keep a golem in lava afloat. |
| `reach` | `6` | Distance in blocks past which a following golem counts as left behind. |
| `landRadius` | `3` | How close to you, in blocks, a moved golem lands. |

### Skull Battery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Battery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery.aaaff1c5af60-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Battery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery.e1158cebb498-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Battery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery-pack.fe36b1ff0ccc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skull Battery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery-pack.61ac5ee300f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Battery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery-plain.ea4099203dce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skull Battery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery-plain.a678827e2544-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: some of your golems hurl wither skulls at whatever they are fighting, every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwersByLevel` | `2, 3, 4` | How many golems throw at once, at levels 1, 2 and 3. |
| `intervalMillisByLevel` | `8000, 6000, 5000` | Milliseconds between one golem's throws, at levels 1, 2 and 3. |
| `range` | `16` | Blocks within which a golem's target draws a skull. |
| `directDamage` | `8` | Damage the skull deals to the creature it strikes. |
| `blastRadius` | `2` | Radius of the skull blast in blocks. |
| `witherAmplifier` | `1` | Wither level a struck creature gets, 0 for I. |
| `witherTicks` | `100` | Ticks the Wither lasts. |
| `checkTicks` | `10` | Ticks between looks at your golems for targets. |
| `handHeight` | `0.8` | How high on a golem the skull leaves, as a share of its height. |
| `muzzle` | `1.2` | How far in front of the golem the skull appears, in blocks. |

### Furnace Heart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Furnace Heart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart.36b81bd77629-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Furnace Heart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart.174d67e88f51-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Furnace Heart, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart-pack.5d93ad9d46e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Furnace Heart, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart-pack.c2cc1d000ce9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Furnace Heart, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart-plain.1ef2c8128244-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Furnace Heart, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart-plain.b552848ab3ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot.

Passive: when one of your golems would be destroyed, it erupts in fire and gets back up with some of its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `6, 8, 10` | Damage at the centre of the eruption, at levels 1, 2 and 3. |
| `healthShareByLevel` | `0.25, 0.35, 0.5` | Share of its health the golem returns with, at levels 1, 2 and 3. |
| `golemCooldownMillisByLevel` | `300000, 240000, 180000` | Milliseconds before the same golem can be saved again, at levels 1, 2 and 3. |
| `radius` | `4` | Radius of the eruption in blocks. |
| `edgeShare` | `0.5` | Share of the eruption's damage left at its edge. |
| `searTicks` | `60` | Ticks the eruption sears what it hits. |
| `knockback` | `0.6` | How hard the eruption throws creatures back. |
| `playerShare` | `0.5` | Share of the damage a player takes from the eruption. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Nether leading Herbalism makes the **Verdant Ashwalker**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#nether)

[← Previous](/adapt/mutation-abilities/nether#golemancy "Clockwork Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#hunter "Feral Ashwalker")

### Fungal Diet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungal Diet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet.7f066bd010e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fungal Diet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet.c5f496094582-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fungal Diet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet-pack.99d9eb10e41a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fungal Diet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet-pack.ac32a0f82fe3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fungal Diet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet-plain.a6e1e1fd787a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fungal Diet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet-plain.eea6a791db9f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each Nether plant you eat with Crimson Feast (right-click a fungus, roots, sprouts or vines to eat it) gives you extra food and Fire Resistance for a few seconds, in any world.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireResistTicksByLevel` | `400, 800, 1200` | Fire Resistance each plant gives, in ticks, at levels 1, 2 and 3. |

### Fungus Rein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Rein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein.8032d96df091-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fungus Rein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein.b2058f4291d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fungus Rein, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein-pack.40a0f7a1b9ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fungus Rein, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein-pack.dc28798b40d7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fungus Rein, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein-plain.9a4b01d04d34-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fungus Rein, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein-plain.b2234f355a10-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 18 s, 15 s, 12 s at levels 1, 2 and 3.

Passive: while you ride a strider and carry warped fungus, the strider eats one from your inventory for a burst of speed lasting a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burstTicksByLevel` | `160, 240, 360` | How long the burst lasts, in ticks, at levels 1, 2 and 3. |
| `speedBonus` | `0.6` | Speed bonus of the burst, as a share of the strider's speed. |

### Leech Feast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leech Feast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast.5f4c46b67c2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leech Feast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast.ddd8568b4a7d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Leech Feast, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast-pack.a94c3e7d9eea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Leech Feast, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast-pack.5af684f182d0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Leech Feast, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast-plain.207f0cf238ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Leech Feast, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast-plain.4900a24a79c0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Blaze Leech sends a heat wave through nearby hostile creatures, searing them for three seconds even at full hunger. When hungry, you also gain extra food from Herbalist’s Hippo.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hippoShareByLevel` | `0.5, 0.75, 1` | Share of Herbalist's Hippo's bonus each feed adds, at levels 1, 2 and 3. |
| `radiusByLevel` | `4, 6, 8` | Heat wave radius in blocks. |
| `damageByLevel` | `3, 4.5, 6` | Damage at the centre of the wave. |
| `searTicks` | `60` | Time in ticks the wave sears a hostile. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |

## Hunter {#hunter .pt-4 .pt-md-0}

Nether leading Hunter makes the **Feral Ashwalker**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#nether)

[← Previous](/adapt/mutation-abilities/nether#herbalism "Verdant Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#kinetics "Kinetic Ashwalker")

### Hunting Skull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunting Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull.6de0ce4a575d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunting Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull.cb512ea0d3dc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hunting Skull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull-pack.aa442650d733-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hunting Skull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull-pack.c7bc9b7c4425-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hunting Skull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull-plain.35381cba5737-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hunting Skull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull-plain.e1177283a1d8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Press swap-hands to send a wither skull after the creature you are trailing. It follows the blood trail and counts as a precise kill.

How to use: Swap-hands while trailing a wounded creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `32, 48, 64` | How far the trailed creature may be, in blocks, at levels 1, 2 and 3. |
| `directDamage` | `8` | Damage the skull deals to the creature it strikes. |
| `blastRadius` | `2` | Radius of the skull blast in blocks. |
| `witherAmplifier` | `1` | Wither level a struck creature gets, 0 for I. |
| `witherTicks` | `100` | Ticks the Wither lasts. |
| `speed` | `1.1` | Blocks the skull moves each tick. |
| `turnRate` | `0.35` | How sharply the skull turns each step toward its next trail point, from 0 to 1. |
| `flightTicks` | `160` | Ticks the skull keeps flying before it gives up. |
| `reach` | `2.5` | Blocks from a trail point at which the skull moves on to the next. |
| `finishRange` | `6` | Blocks from the prey at which the skull leaves the trail and homes on it. |
| `creditRange` | `10` | Blocks from the prey inside which a kill counts as precise for Stalker's trophies. |
| `muzzle` | `1.2` | How far in front of your eyes the skull appears, in blocks. |

### Firebrand Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Firebrand Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry.cc8f106aac9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Firebrand Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry.acc16d56c68a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Firebrand Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry-pack.488b200eb26a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Firebrand Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry-pack.023d446029d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Firebrand Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry-plain.9e6dd480ceb0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Firebrand Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry-plain.62e18da9ebaa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: creatures you set on fire are marked as your prey. You see them through walls, rain cannot save them, and your hits on them land harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillisByLevel` | `8000, 10000, 12000` | How long a mark lasts after the last ignite, in milliseconds, at levels 1, 2 and 3. |
| `damageBonusByLevel` | `0.15, 0.25, 0.35` | Extra damage your hits deal to a marked mob, at levels 1, 2 and 3. |
| `pvpBonusCap` | `0.1` | Most extra damage on a marked player, as a share. |
| `refreshFireTicks` | `60` | Fire ticks a hit on a marked burning creature restores at least. |
| `refreshSearTicks` | `60` | Ticks a hit restarts a marked creature's sear for. |
| `keptBurnDps` | `1` | Damage per second of the fire that water cannot put out on a marked mob. |
| `sweepRadius` | `24` | Blocks around you scanned each second for creatures your fire lit. |

### Kindled Ramp

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kindled Ramp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp.9c0521594ce4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kindled Ramp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp.4c50c218f07e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Kindled Ramp, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp-pack.7c4d3b263fef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Kindled Ramp, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp-pack.4edf0958d43e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Kindled Ramp, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp-plain.c65e6f7c64be-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Kindled Ramp, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp-plain.b85ab1780761-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Passive: when you kill a target you had built up Apex Predator on, your stacks jump to the nearest burning monster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 10, 12` | How far from the kill the next burning creature may be, in blocks, at levels 1, 2 and 3. |
| `keepShareByLevel` | `0.6, 0.8, 1` | Share of the stacks the next creature keeps, at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Nether leading Kinetics makes the **Kinetic Ashwalker**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#nether)

[← Previous](/adapt/mutation-abilities/nether#hunter "Feral Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#pickaxes "Deep Ashwalker")

### Lava Skater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Skater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater.57afb27c901a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Skater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater.9499ea1015a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Skater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater-pack.2f386334289a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Skater, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater-pack.5636138c25b3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Skater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater-plain.2b50751829f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Skater, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater-plain.93b67ebdb5f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s.

Passive: while you stride across lava with Hellwalker (moving on lava pushes you across it), sprinting skates you along at close to sprint speed, and jumping bounces you up off the lava.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sprintShareByLevel` | `0.7, 0.85, 1` | Skating speed as a share of sprint speed, at levels 1, 2 and 3. |
| `bounceBlocksByLevel` | `2, 3, 4` | Height of a bounce off lava in blocks, at levels 1, 2 and 3. |
| `carve` | `0.3` | Share of the turn toward the look a predicted skater makes each tick, from 0 to 1. |

### Ghast Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch.644c0d8e515a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghast Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch.1000363f6ce7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ghast Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch-pack.7aca5529703a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ghast Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch-pack.f68dac5aa8ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ghast Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch-plain.0fd138840c51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ghast Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch-plain.279195e056c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Crouch and jump with your mace to launch along your aim. Blasts can launch you too. Your next landing is cushioned.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `4, 6, 8` | Rough launch distance in blocks, at levels 1, 2 and 3. |
| `speedPerBlock` | `0.18` | Launch speed per block of distance. |
| `lift` | `0.35` | Upward speed the launch adds. |
| `safeFallByLevel` | `10, 15, 20` | Longest fall after a launch that does no damage, in blocks, at levels 1, 2 and 3. |

### Strider Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strider Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/3-strider-charge.ace2badedc04-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Strider Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/3-strider-charge-pack.0b62229858f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Strider Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/3-strider-charge-plain.4ed011eba1e6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sprint with a spear in the Nether or under Fire Resistance to ignite your target. Lava strides work at any speed, and a strider adds its momentum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireDamageByLevel` | `1, 2, 3` | Fire damage added to each hit, at levels 1, 2 and 3. |
| `fullSpeed` | `0.3` | Strider speed in blocks per tick that counts as full speed. |
| `speedDamageShare` | `0.5` | Damage added at full strider speed, as a share of the hit. |
| `maxSpeedShare` | `1.5` | Most of full speed counted, so a launched strider cannot multiply a hit without limit. |
| `burnTicks` | `40` | How long a struck target burns, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Nether leading Pickaxes makes the **Deep Ashwalker**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#nether)

[← Previous](/adapt/mutation-abilities/nether#kinetics "Kinetic Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#ranged "Far-Sighted Ashwalker")

### Forge Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forge Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/1-forge-hands.0492de2413db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Forge Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/1-forge-hands.9ddbca265700-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Forge Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/1-forge-hands-pack.06bae6c67db7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Forge Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/1-forge-hands-pack.c35623e07851-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Forge Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/1-forge-hands-plain.aaf4c457acd2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Forge Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/1-forge-hands-plain.2c1ac2481fe3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Smelt ore as you mine in the Nether, near heat, while burning or with Fire Resistance. Rank III also refines ancient debris.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `smeltedByLevel` | `0.5, 0.75, 1` | Share of raw ore drops smelted while you burn or mine beside heat, at levels 1, 2 and 3. |
| `debrisFromLevel` | `3` | First level at which ancient debris comes out as netherite scrap. |
| `heatReach` | `2` | How many blocks from the ore lava, magma or fire still heats it. |

### Skull Blast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Blast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/2-skull-blast.43057e14d815-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Blast, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/2-skull-blast-pack.2b3d92eed8c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Blast, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/2-skull-blast-plain.40962c0a60b0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when a wither skull you throw with Wither King (right-click with a wither skeleton skull) hits a block, it breaks the stone, Nether stone and iron, gold or copper ore around that spot. The blocks go to your inventory, with the ore smelted into ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Radius of the blast in blocks, at levels 1, 2 and 3. |

### Brimstone Skin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimstone Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin.3a2ebc844b03-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brimstone Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin.b8c428387409-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brimstone Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin-pack.2d70442d8a4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brimstone Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin-pack.a647822b096b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brimstone Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin-plain.346c8744c285-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brimstone Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin-plain.9cc853b3f8cc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each netherrack, basalt or blackstone block you break adds a stack, and every few stacks raise your Resistance by a level, up to a cap. Stacks fade a few seconds after your last break.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `4, 3, 2` | Nether stone breaks per stack, at levels 1, 2 and 3. |
| `tierCapByLevel` | `2, 3, 4` | Most Resistance tiers, at levels 1, 2 and 3; Stone Skin reaches 4 at its top level. |
| `stackDurationMillis` | `6000` | How long stacks last after the last break, in milliseconds. |
| `effectDurationTicks` | `80` | Resistance length each break refreshes, in ticks. |

## Ranged {#ranged .pt-4 .pt-md-0}

Nether leading Ranged makes the **Far-Sighted Ashwalker**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#nether)

[← Previous](/adapt/mutation-abilities/nether#pickaxes "Deep Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#rift "Rifted Ashwalker")

### Burning Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/1-burning-quiver.642ac15437f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burning Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/1-burning-quiver.ec6fd50b177d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burning Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/1-burning-quiver-pack.98ca720952c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Burning Quiver, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/1-burning-quiver-pack.882cccf13d2d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burning Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/1-burning-quiver-plain.761ed52e26d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Burning Quiver, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/1-burning-quiver-plain.8bbb3e1a3cf0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

In the Nether, while burning or with Fire Resistance, loose flaming arrows. From rank II, hitting wild prey also feeds you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnTicksByLevel` | `40, 60, 80` | How long a hit target burns, in ticks, at levels 1, 2 and 3. |
| `arrowFireTicks` | `200` | How long an arrow you loose burns, in ticks. |
| `leechFromLevel` | `2` | First level at which a burning arrow's hit feeds you. |
| `feedGapMillis` | `2000` | Shortest time between two feeds, in milliseconds. |
| `foodRestore` | `1` | Hunger a feed restores. |
| `saturationRestore` | `0.6` | Saturation a feed restores. |
| `regenTicks` | `40` | Regeneration a feed gives, in ticks. |

### Sighted Skull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sighted Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull.96a3c4e67560-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sighted Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull.05f26696cdfb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sighted Skull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull-pack.87f14b147516-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sighted Skull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull-pack.444a88d4b5b6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sighted Skull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull-plain.c73f6fbcd154-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sighted Skull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull-plain.fae83d1ae85c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Start sneaking with a wither skeleton skull in your main hand to see a line, shown only to you, where a thrown skull would fly. Skulls you throw with Wither King (right-click with the skull) also fly faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `forceShareByLevel` | `0.5, 0.75, 1` | Share of Force Shot's speed bonus a thrown skull gets, at levels 1, 2 and 3. |
| `forceSpeedBonus` | `1` | Force Shot's speed bonus at its top level, as a share of the skull's speed. |
| `previewBlocks` | `24` | Length of the path preview in blocks. |

### Shrugged Wither

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shrugged Wither" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/3-shrugged-wither.e28c847a938e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shrugged Wither" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/3-shrugged-wither.cf6f7329269e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shrugged Wither, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/3-shrugged-wither-pack.4973b3ef916e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shrugged Wither, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/3-shrugged-wither-pack.f20a813db28f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shrugged Wither, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/3-shrugged-wither-plain.03ced930ad83-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shrugged Wither, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/3-shrugged-wither-plain.291fc25f349b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Kill a wild monster or withstand Wither to coat your next arrows with Wither I. A fresh kill refills spent charges.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `1, 2, 3` | Arrows charged each time, at levels 1, 2 and 3. |
| `witherTicks` | `60` | How long a charged arrow withers its target, in ticks. |
| `chargeTicks` | `600` | How long charged arrows stay charged, in ticks. |

## Rift {#rift .pt-4 .pt-md-0}

Nether leading Rift makes the **Rifted Ashwalker**. [Swap lead to Rift](/adapt/mutation-abilities/rift#nether)

[← Previous](/adapt/mutation-abilities/nether#ranged "Far-Sighted Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#seaborne "Tidal Ashwalker")

### Ashen Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ashen Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return.c9802704432a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ashen Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return.c01b732aa135-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ashen Return, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return-pack.ed67bde637c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ashen Return, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return-pack.ded28b2b378a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ashen Return, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return-plain.36f6a68c58bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ashen Return, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return-plain.d5c821aac565-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 35 s, 24 s, 15 s at levels 1, 2 and 3.

A fall into lava or a dangerous burn sends you back to your last safe footing for one plain pearl. The landing must still be clear, solid and open to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `35000, 24000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthBelowByLevel` | `5, 7, 10` | Health the lava must drop you below to blink, at levels 1, 2 and 3. |
| `fallBlocks` | `2.5` | Fall in blocks that counts as falling into the lava, which blinks you at any health. |

### Warped Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warped Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step.9e45c41b7365-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warped Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step.04c8b2654cdc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Warped Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step-pack.e38dc92dd242-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Warped Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step-pack.b3e833ca07f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Warped Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step-plain.2b5d552f4ddb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Warped Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step-plain.d415f02cb800-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 5 s, 3 s at levels 1, 2 and 3.

Eat warped roots or warped fungus with Crimson Feast to blink toward the farthest clear landing ahead. Sneak to use it even when full.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `8, 12, 16` | Longest blink in blocks, at levels 1, 2 and 3. |

### Strider Gate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strider Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate.4fe18862243e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Strider Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate.dda3a2ae979e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Strider Gate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate-pack.677f06bffd25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Strider Gate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate-pack.83c9145d91f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Strider Gate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate-plain.412b2ea1c70b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Strider Gate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate-plain.3fdb9e5347b4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Take your strider through a Rift Gate or along on a pearl jump. It follows a successful landing with room for both of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryRangeByLevel` | `64, 128, 256` | Longest jump the strider is carried on, in blocks, at levels 1, 2 and 3. |
| `minimumJump` | `4` | Shortest teleport that counts as a gate jump, in blocks. |
| `rideGraceMillis` | `1500` | How long after leaving a strider's saddle a jump still takes it along, in milliseconds. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Nether leading Seaborne makes the **Tidal Ashwalker**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#nether)

[← Previous](/adapt/mutation-abilities/nether#rift "Rifted Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#stealth "Silent Ashwalker")

### Steam Walker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steam Walker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker.3c112a380b99-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steam Walker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker.e3e071727c48-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steam Walker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker-pack.f95fb92ec522-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steam Walker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker-pack.1545f750622c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steam Walker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker-plain.6adb2dddbe0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steam Walker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker-plain.b37d62504e86-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 45 s.

Step onto lava while wet, or within a few seconds of leaving water or rain, to start a steam walk: for a few seconds, lava under and around your feet turns solid as you walk, then melts back. Water buckets also work in the Nether for you, making a still pool that never flows or hardens lava and dries up after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `walkTicksAtFirstLevel` | `120` | Length of a steam walk at level 1, in ticks. |
| `walkTicksAtTopLevel` | `240` | Length of a steam walk at the top level, in ticks. |
| `radiusAtFirstLevel` | `1` | Blocks cooled around the block under you at level 1, in each direction. |
| `radiusAtTopLevel` | `2` | Blocks cooled around the block under you at the top level, in each direction. |
| `cooledTicks` | `60` | Ticks a cooled block stays solid before it melts back. |
| `wetGraceMillis` | `4000` | Time after leaving water or rain that you still count as wet, in milliseconds. |
| `evaporateTicks` | `600` | Ticks before water poured in the Nether evaporates. |
| `watersAtFirstLevel` | `1` | Water sources you may keep in the Nether at once at level 1. |
| `watersAtTopLevel` | `3` | Water sources you may keep in the Nether at once at the top level. |

### Scalding Skin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scalding Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/2-scalding-skin.b381847e371b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scalding Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/2-scalding-skin.2a118cb093a6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scalding Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/2-scalding-skin-pack.7a64a84c7ded-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Scalding Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/2-scalding-skin-pack.a624aa1f1ab7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scalding Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/2-scalding-skin-plain.2e4b266ba1ae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Scalding Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/2-scalding-skin-plain.d0a8ac0c2afe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you are wet (in water or rain) and not on fire, your melee hits deal bonus damage and set the target burning for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of Magma Skin's bonus damage a wet hit deals, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `60, 90, 120` | How long a scalded target burns, in ticks, at levels 1, 2 and 3. |

### Hot Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring.f0af82dff78d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hot Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring.2c7585ca32ab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hot Spring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring-pack.d55595bfaf9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hot Spring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring-pack.69baf6ddd390-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hot Spring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring-plain.4425123299ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hot Spring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring-plain.53af3d3cffe4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3.5 s, 3 s, 2.5 s at levels 1, 2 and 3.

Passive: while you move through water with magma blocks or lava close below or beside you, every few seconds you heal a little, gain some food and get Regeneration.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3500, 3000, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health restored each time, at levels 1, 2 and 3. |
| `foodRestore` | `1` | Hunger restored each time. |
| `saturationRestore` | `0.6` | Saturation restored each time. |
| `regenTicks` | `100` | Regeneration given each time, in ticks. |

## Stealth {#stealth .pt-4 .pt-md-0}

Nether leading Stealth makes the **Silent Ashwalker**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#nether)

[← Previous](/adapt/mutation-abilities/nether#seaborne "Tidal Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#swords "Bladed Ashwalker")

### Smoldering Veil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoldering Veil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/1-smoldering-veil.e41c7967372d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoldering Veil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/1-smoldering-veil.867c09df8953-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smoldering Veil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/1-smoldering-veil-pack.4bc3e098f072-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smoldering Veil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/1-smoldering-veil-pack.fda624da9bc8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoldering Veil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/1-smoldering-veil-plain.108a446dabee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smoldering Veil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/1-smoldering-veil-plain.e9827851d47b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 4 s, 3 s at levels 1, 2 and 3.

Crouch in the Nether or under Fire Resistance to drop smoke and lose nearby pursuers. Fire damage also triggers the cloud.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `2000, 2000, 3000` | How long each cloud lasts, in milliseconds, at levels 1, 2 and 3. |
| `radius` | `3` | Radius of a cloud in blocks. |

### Gilded Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gilded Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow.ed7b66167ae9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gilded Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow.f7bc54cff532-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gilded Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow-pack.c28a8beb49dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gilded Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow-pack.eb110c5bab48-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gilded Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow-plain.afcaa05b297c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gilded Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow-plain.9033f9b99002-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: piglins do not target you while you sneak, and at the top level not at all. Piglin Broker's bonus (extra items from piglin barters near you) also reaches piglins farther away. Piglin brutes are not affected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `alwaysFromLevel` | `3` | First level at which piglins ignore you even when you are not sneaking. |
| `extraBrokerRangeByLevel` | `8, 12, 16` | Blocks added to Piglin Broker's range for crediting your barters, at levels 1, 2 and 3. |

### Ash Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover.d1cef211218d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ash Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover.5dcc814c6fc6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ash Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover-pack.53d32ac547d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ash Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover-pack.efe2b4a873b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ash Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover-plain.ab17ad3a765f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ash Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover-plain.f5786a018b2c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Stay crouched when a ghast or blaze spots you to disappear in a cloud of ash. Surviving a ghast fireball also hides you from both.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coverMillisByLevel` | `4000, 6000, 8000` | How long ghasts and blazes lose sight of you, in milliseconds, at levels 1, 2 and 3. |
| `loseSightRange` | `48` | How far away ghasts and blazes already after you drop you, in blocks. |
| `cloudRadius` | `3` | Radius of the ash cloud in blocks, where the cloud is a real volume that blocks sight. |

## Swords {#swords .pt-4 .pt-md-0}

Nether leading Swords makes the **Bladed Ashwalker**. [Swap lead to Swords](/adapt/mutation-abilities/swords#nether)

[← Previous](/adapt/mutation-abilities/nether#stealth "Silent Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#taming "Wild Ashwalker")

### Ember Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed.c1dbdd4b2965-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed.f451a1943fde-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ember Bleed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed-pack.95f2cace3159-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ember Bleed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed-pack.92ab49890183-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ember Bleed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed-plain.46d8de83e9be-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ember Bleed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed-plain.494c1c6caa84-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While burning, open a bleed with a critical sword strike. Its pulses ignite the target and can feed you. A jump critical keeps its normal damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerPulse` | `0.5` | Damage each bleed pulse deals. |
| `bleedMillis` | `2000` | How long a bleed lasts, in milliseconds. |
| `bleedGapMillis` | `4000` | Shortest time between two bleeds you open, in milliseconds. |
| `igniteTicksByLevel` | `20, 40, 60` | How long each pulse sets the target burning, in ticks, at levels 1, 2 and 3. |
| `leechChanceByLevel` | `0.25, 0.4, 0.5` | Chance a pulse feeds you as Blaze Leech does, at levels 1, 2 and 3. |
| `feedGapMillis` | `3000` | Shortest time between two feeds, in milliseconds. |
| `foodRestore` | `1` | Hunger a feed restores. |
| `saturationRestore` | `0.6` | Saturation a feed restores. |
| `regenTicks` | `40` | Regeneration a feed gives, in ticks. |
| `openingMultiplier` | `1.5` | Damage multiplier for opening cuts that were not already critical. |

### Skull Opener

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Opener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener.2c15b823b902-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Opener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener.def220524702-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Opener, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener-pack.6b4bb7921887-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skull Opener, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener-pack.39b9e3857909-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Opener, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener-plain.acfcd27155be-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skull Opener, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener-plain.52cb361ba801-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a wither skull you throw with Wither King (right-click with a wither skeleton skull) hits a mob, the mob cannot regain health for a few seconds. Your next sword hit on it in that time deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `5000, 7500, 10000` | How long a struck mob stays open, in milliseconds, at levels 1, 2 and 3. |
| `openedHitMultiplier` | `1.5` | Damage multiplier of the follow-up sword hit. |

### Hot Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow.790555f7ccff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hot Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow.f04abe2dfec6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hot Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow-pack.e40ca961aa9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hot Flow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow-pack.f05effa23900-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hot Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow-plain.122c4a618111-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hot Flow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow-plain.a2f61c8dc891-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you are on fire, each sword hit adds a stack of attack speed, up to a cap, on top of Tempest Flow's. Fire, lava and magma damage do not reset these stacks, but other damage does, and they fade a few seconds after your last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `attackSpeedPerStackByLevel` | `0.12, 0.14, 0.16` | Attack speed each stack gives, at levels 1, 2 and 3. |
| `stackCap` | `6` | Most stacks, as Blade Flow allows at its top level. |
| `windowMillis` | `4000` | How long stacks last after the last hit, in milliseconds. |

## Taming {#taming .pt-4 .pt-md-0}

Nether leading Taming makes the **Wild Ashwalker**. [Swap lead to Taming](/adapt/mutation-abilities/taming#nether)

[← Previous](/adapt/mutation-abilities/nether#swords "Bladed Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#tragoul "Sanguine Ashwalker")

### Hounds of Hell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hounds of Hell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/1-hounds-of-hell.619651a6308a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hounds of Hell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/1-hounds-of-hell.6b18daa0e50d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hounds of Hell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/1-hounds-of-hell-pack.3a7cff2171e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hounds of Hell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/1-hounds-of-hell-pack.e6fb38612090-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hounds of Hell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/1-hounds-of-hell-plain.038924cffff0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hounds of Hell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/1-hounds-of-hell-plain.f9a54f54fa7f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your pets near you take no fire, lava or magma damage, and their melee hits can set the target burning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 9, 12` | How near your pets must be, in blocks, at levels 1, 2 and 3. |
| `igniteChanceByLevel` | `0.75, 0.9, 1` | Chance a pet's bite sets the target alight, at levels 1, 2 and 3. |

### Lava Leash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash.01e4c47e0348-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash.da2f86df8528-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Leash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash-pack.629821d7f8c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Leash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash-pack.7ef9c2878c5c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Leash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash-plain.05f98cef126e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Leash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash-plain.44cbc43c5d74-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

Passive: while you stride across lava with Hellwalker (moving on lava pushes you across it), a few of your pets close to you are pulled along after you and take no fire or lava damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `2, 3, 5` | Most pets carried, at levels 1, 2 and 3. |
| `range` | `4` | How near your pets must be, in blocks. |
| `leashMillis` | `2000` | How long a carried pet stays safe from the lava after the last step, in milliseconds. |
| `followSpeed` | `1.2` | Walking speed of a pet following you over lava, where pets can walk on it. |
| `pull` | `0.4` | Speed pulling a pet toward you. |
| `lift` | `0.2` | Upward speed that keeps a pet on the lava surface. |

### Blast Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover.fe5b5d601730-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover.83f9dfd40a00-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blast Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover-pack.4ddb47ee0784-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blast Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover-pack.732bc0dd539f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blast Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover-plain.85ba4080ccf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blast Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover-plain.b2481f937cda-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your pets near you take less damage from ghast fireballs and other explosions.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 16, 20` | How near your pets must be, in blocks, at levels 1, 2 and 3. |
| `wardShareByLevel` | `0.5, 0.75, 1` | Share of your Ghast Ward cut your pets get, at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Nether leading TragOul makes the **Sanguine Ashwalker**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#nether)

[← Previous](/adapt/mutation-abilities/nether#taming "Wild Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#unarmed "Iron-Fisted Ashwalker")

### Skull Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/1-skull-siphon.ee518f691473-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Siphon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/1-skull-siphon-pack.50479b11ac11-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Siphon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/1-skull-siphon-plain.1c3be124759d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: damage from a wither skull you throw with Wither King (right-click with a wither skeleton skull) heals you for a share of it, and any excess fills your blood reservoir (Crimson Tide's store of overhealing). At the top level, a skull kill bursts and damages hostile mobs around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `siphonByLevel` | `0.3, 0.45, 0.6` | Share of skull damage drunk, at levels 1, 2 and 3. |
| `novaFromLevel` | `3` | First level at which a skull kill bursts. |
| `novaRadius` | `4` | Radius of the burst in blocks. |
| `novaHealthShare` | `0.25` | Share of the corpse's max health the burst deals. |
| `novaMaxDamage` | `8` | Most damage one burst deals to each mob. |
| `novaMaxTargets` | `6` | Most mobs one burst hits. |

### Burning Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon.ffc33c86b278-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burning Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon.b5b65dfb9e22-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burning Siphon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon-pack.d1a5c6391dbf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Burning Siphon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon-pack.791b73d98dc3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burning Siphon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon-plain.82ce3f7cad50-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Burning Siphon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon-plain.b83225bf2d25-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Draw health from your attacks with Soul Siphon while in the Nether, under Fire Resistance or burning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraHealingByLevel` | `0.1, 0.2, 0.3` | Healing on top of Soul Siphon's own while you burn, as a share of it, at levels 1, 2 and 3. |

### Hellfire Burial

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Burial" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial.7233189f83b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellfire Burial" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial.b8fb6ecc0c13-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellfire Burial, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial-pack.ed4665c75319-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellfire Burial, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial-pack.d5e3d5072c38-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellfire Burial, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial-plain.c338ac3720a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellfire Burial, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial-plain.cc110cb4a5fe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Nearby fire deaths fill your blood reservoir. The latest death leaves a pyre that weakens surrounding hostiles and sears any that stand in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsByLevel` | `1, 1.5, 2` | Hearts of blood each burned mob stores, at levels 1, 2 and 3. |
| `reach` | `8` | How near the mob must die, in blocks. |
| `pyreTicksByLevel` | `120, 160, 200` | Duration of a burial pyre in ticks. |
| `pyreRadius` | `2.5` | Radius of a burial pyre in blocks. |
| `pyreDamage` | `3` | Damage per second to hostiles standing in the pyre. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Nether leading Unarmed makes the **Iron-Fisted Ashwalker**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#nether)

[← Previous](/adapt/mutation-abilities/nether#tragoul "Sanguine Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#agility "Fleet Delver")

### Banked Embers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Embers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers.cc4c9254485a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Embers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers.70d2143d5736-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Banked Embers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers-pack.ca63e850589d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Banked Embers, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers-pack.b29e1b7d9e98-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Banked Embers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers-plain.875c01f12fce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Banked Embers, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers-plain.5e8f436f4592-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you stand in fire or lava, on a magma block or campfire, or are burning, you bank a heat charge every few seconds, up to a cap. Your next punch with an empty main hand spends every charge for bonus damage and sets the target burning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeMillis` | `2000` | Time between charges while you stand in the heat, in milliseconds. |
| `maxChargesByLevel` | `3, 4, 5` | Most charges banked at once, at levels 1, 2 and 3. |
| `damagePerChargeByLevel` | `2, 2.5, 3` | Fire damage each charge adds to the hit, at levels 1, 2 and 3. |

### Burning Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip.b32a0556a735-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip.51bbd2c55bfd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burning Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip-pack.975b4e90ceab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Burning Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip-pack.8996d1a2444e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burning Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip-plain.b24608f28d53-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Burning Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip-plain.3a07d7410155-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Grapple a creature in the Nether, under Fire Resistance or while burning. Your grip sets it alight and sears it every second you hold on.

How to use: While on fire, sneak and punch with no tool in either hand; keep sneaking to hold on.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxHeldMass` | `40` | Heaviest creature a burning grip lifts and holds, where creatures can be held. |
| `damagePerSecondByLevel` | `2, 3, 4` | Fire damage each second a creature stays held, at levels 1, 2 and 3. |
| `holdMillis` | `6000` | Longest a hold keeps burning, in milliseconds. |
| `holdRange` | `5` | How far the held creature may be before the burn stops, in blocks. |

### Hellfire Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley.3d6d4ade14bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellfire Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley.6562794391e7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellfire Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley-pack.c8525510e37a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellfire Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley-pack.995c0d0089f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellfire Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley-plain.7ffc9fd246f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellfire Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley-plain.05c8282e80df-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a ghast fireball you punch back with an empty main hand flies faster, and its explosion deals extra damage to everything around it but you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 2.5` | Speed multiplier of a punched fireball, at levels 1, 2 and 3. |
| `blastByLevel` | `1.25, 1.5, 1.75` | Blast multiplier of a punched fireball, at levels 1, 2 and 3. |
| `baseBlastDamage` | `6` | Damage a plain ghast fireball blast deals, the base the multiplier scales. |
| `blastRadius` | `3` | Radius the extra burst reaches, in blocks. |

## Fuel

An upgrade that overcharges with Nether's Fuel takes 1 blaze powder. The settings are in `adaptations/adapt/nether/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `1` | Blaze powder taken per use. |

## See also

[← Kinetics](/adapt/mutation-abilities/kinetics) · [All mutations](/adapt/mutation-abilities) · [Pickaxes →](/adapt/mutation-abilities/pickaxe)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Nether upgrades](/adapt/upgrades/nether). Skill: [Nether](/adapt/24-skill-nether).
