---
title: "Mutation Abilities - Stealth"
description: "The abilities of every mutation Stealth leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Seaborne](/adapt/mutation-abilities/seaborne) · [All mutations](/adapt/mutation-abilities) · [Swords →](/adapt/mutation-abilities/swords)

Choose a partner below to see the three abilities you get when **Stealth** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/stealth/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/stealth/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Stealth leading Agility makes the **Fleet Shade**. [Swap lead to Agility](/adapt/mutation-abilities/agility#stealth)

[← Previous](/adapt/mutation-abilities/seaborne#unarmed "Iron-Fisted Tidecaller") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#architect "Stonewrought Shade")

### Gargoyle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gargoyle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/1-gargoyle.4318b54b75d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gargoyle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/1-gargoyle.274bb8b2ca33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gargoyle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/1-gargoyle-pack.d24f86fbb04d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gargoyle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/1-gargoyle-pack.fddda50b5582-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gargoyle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/1-gargoyle-plain.a304bc76fd47-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gargoyle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/1-gargoyle-plain.3e7a8fae5d1f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Needs Skyrunner. Latched to a wall, mobs cannot see you for a few seconds, and a creature your Pounce Strike would kill is marked for you. Wall jump at a creature to dive onto it: the landing is a Pounce Strike, or a Death Mark opening while Pounce Strike cools down. A dive takes no fall damage, and a dive kill gives back a mid-air charge.

How to use: Latch onto a wall, look at a creature and wall jump.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `veilMillisByLevel` | `6000, 9000, 12000` | How long mobs cannot see you for one latch at levels 1, 2 and 3, in milliseconds. |
| `diveRangeByLevel` | `8, 12, 16` | Farthest creature a dive reaches and the sigil marks at levels 1, 2 and 3, in blocks. |
| `fallTokenMillis` | `3000` | How long fall damage is cancelled for the dive's landing, in milliseconds. |
| `playerCueTicks` | `10` | Ticks of warning before a dive at a player launches. |
| `releaseGraceMillis` | `600` | How long after letting go of the wall a jump still counts as a dive, in milliseconds. |
| `openingMillis` | `3000` | How long a Death Mark opening from a dive lasts, in milliseconds. |
| `blocksPerTick` | `1.6` | Blocks the dive covers each tick. |
| `minTicks` | `4` | Fewest ticks a dive takes. |
| `maxTicks` | `12` | Most ticks a dive takes. |
| `arcRise` | `0.12` | How high the arc rises at its middle, as a share of the distance. |
| `maxStep` | `3` | Most blocks the dive moves in one tick. |
| `landReach` | `2` | Distance from the creature at which the dive lands, in blocks. |
| `probeMargin` | `0.4` | Extra distance checked ahead for blocks each tick, in blocks. |
| `aimRadius` | `0.3` | Width of the look ray that finds the creature, in blocks. |

### Rooftop Chain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooftop Chain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/2-rooftop-chain.8e6b1b952866-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rooftop Chain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/2-rooftop-chain.d0c05ebc987c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rooftop Chain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/2-rooftop-chain-pack.e429c29807a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rooftop Chain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/2-rooftop-chain-pack.3294e4e8ecc4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rooftop Chain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/2-rooftop-chain-plain.ac4eaa80dbaa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rooftop Chain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/2-rooftop-chain-plain.56549b30be42-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner) and [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Needs Skyrunner and Slipstream. A kill from hiding refills your Skyrunner charges in the air, or banks extra charges for your next takeoff on the ground, and puts Slipstream at full speed with a fresh slide. From level 2 it also gives Speed.

How to use: Kill an unaware creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankByLevel` | `1, 1, 2` | Extra mid-air charges banked by a kill on the ground at levels 1, 2 and 3. |
| `bankMillis` | `8000` | How long a banked charge waits for the next takeoff, in milliseconds. |
| `speedAmpByLevel` | `-1, 0, 1` | Speed effect level at levels 1, 2 and 3, from 0 for Speed I; -1 for none. |
| `speedTicksByLevel` | `0, 60, 80` | How long the Speed effect lasts at levels 1, 2 and 3, in ticks. |
| `rampHoldMillis` | `2000` | How long Slipstream holds its top speed after a kill while you run, in milliseconds. |

### Pounce Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pounce Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/3-pounce-strike.049860ccd241-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pounce Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/3-pounce-strike.ec4cf309f7e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pounce Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/3-pounce-strike-pack.6fc67b9cf9c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pounce Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/3-pounce-strike-pack.0cf0d9112c42-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pounce Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/3-pounce-strike-plain.c864c5375c5a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pounce Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/3-pounce-strike-plain.4a3c9f47ea4c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3. Requires [Death Mark](/adapt/upgrades/stealth#death-mark-upgraded-stealth-death-mark) and [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner).

Needs Skyrunner. A hit within 1.5 s of a Skyrunner dash or wall release kills a creature that could not see you when you moved, up to a multiple of Death Mark's health limit, even while Death Mark is cooling down. Tamed animals, mounts, golems and villagers only fall to plain Death Mark.

How to use: Dash or drop onto an unaware creature and strike.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capMultByLevel` | `1.5, 2, 2.5` | How far past Death Mark's health cap a pounce kills, at levels 1, 2 and 3, as a multiple of the cap. |
| `windowMillis` | `1500` | How long after a dash or wall release the hit must land, in milliseconds. |
| `snapshotRadius` | `24` | How far around you creatures are checked for having seen you when a dash or release begins, in blocks. |
| `snapshotLimit` | `32` | Most creatures checked when a dash or release begins. |
| `excludeMillis` | `1000` | How long Death Mark ignores a creature this ability executed, in milliseconds. |

## Architect {#architect .pt-4 .pt-md-0}

Stealth leading Architect makes the **Stonewrought Shade**. [Swap lead to Architect](/adapt/mutation-abilities/architect#stealth)

[← Previous](/adapt/mutation-abilities/stealth#agility "Fleet Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#axes "Cleaving Shade")

### Smoke Cage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Cage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/1-smoke-cage.d84d6882b698-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoke Cage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/1-smoke-cage.88c22a01b4d3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smoke Cage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/1-smoke-cage-pack.9df5b73539f4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smoke Cage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/1-smoke-cage-pack.27ef74993faa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoke Cage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/1-smoke-cage-plain.8510aa69ff4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smoke Cage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/1-smoke-cage-plain.9dceda0ee978-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Your Smoke Pellet raises a ring of tinted glass around its cloud, trapping the blinded creatures inside. The glass drops nothing.

How to use: Throw a Smoke Pellet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `2, 2, 3` | Ring height in blocks at levels 1, 2 and 3. |
| `ticksByLevel` | `80, 120, 160` | How long the ring stands at levels 1, 2 and 3, in ticks. |
| `maxBlocks` | `128` | Most glass blocks one cage places. |
| `buildBlocksPerTick` | `16` | Most ring blocks placed in one tick. |
| `snapUp` | `1` | Blocks above the cloud a ring column may stand. |
| `snapDown` | `4` | Blocks below the cloud a ring column may stand. |

### Knockout Brick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knockout Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/2-knockout-brick.2cfbb1e8f180-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knockout Brick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/2-knockout-brick.63757bb4057a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Knockout Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/2-knockout-brick-pack.15e5458211ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Knockout Brick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/2-knockout-brick-pack.969c524557d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Knockout Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/2-knockout-brick-plain.dd35e000ea91-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Knockout Brick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/2-knockout-brick-plain.72cf07bf4c20-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s. Requires [Brickbat](/adapt/12-skill-architect#brickbat-architect-brickbat).

A Brickbat block that hits a creature unaware of you dazes it, and your next hit on it is a Death Mark opening. A creature cannot be dazed again for 12 seconds after. The block drops where it lands.

How to use: Throw a block at an unaware creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dazeTicksByLevel` | `40, 60, 80` | How long a creature stays dazed at levels 1, 2 and 3, in ticks. |
| `rangeByLevel` | `12, 16, 20` | Brickbat throw range at levels 1, 2 and 3, in blocks; Brickbat's own range wins when longer. |
| `immunityMillis` | `12000` | Milliseconds after a daze ends before the same creature can be dazed again. |
| `recentHitMillis` | `10000` | A creature you hit within this many milliseconds is not unaware of you. |
| `quietTicks` | `20` | Ticks a judged throw's own damage provokes nothing. |
| `landingWindowMillis` | `3000` | Milliseconds between a throw landing and its damage in which the daze still applies. |
| `playerSlowTicks` | `20` | Ticks of Slowness a player hit this way gets instead of a daze. |
| `playerSlowAmplifier` | `1` | Amplifier of that Slowness; 1 is Slowness II. |

### Vanishing Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanishing Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/3-vanishing-wall.65f296b5e22e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vanishing Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/3-vanishing-wall.1f001a011d3a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vanishing Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/3-vanishing-wall-pack.820a6515b024-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Vanishing Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/3-vanishing-wall-pack.5b4fe7aece5d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vanishing Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/3-vanishing-wall-plain.b3807f044fd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Vanishing Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/3-vanishing-wall-plain.c46ed8d0ea77-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Raise a tinted glass wall in front of you. Creatures that were watching you through it lose you, and if you are sneaking Umbral Form veils you at once. Not while a decoy stands.

How to use: Sneak and press swap hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `width` | `5` | Wall width in blocks. |
| `height` | `3` | Wall height in blocks. |
| `distance` | `2` | Blocks between you and the wall, the way you face. |
| `ticksByLevel` | `120, 160, 200` | How long the wall stands at levels 1, 2 and 3, in ticks. |
| `rowDelayTicks` | `1` | Ticks between one row of glass and the next as the wall rises. |
| `loseRange` | `24` | Mobs after you within this many blocks are checked for a sight line through the wall. |
| `veilTicks` | `40` | Ticks Umbral Form veils you at once when you raise the wall while sneaking. |

## Axes {#axes .pt-4 .pt-md-0}

Stealth leading Axes makes the **Cleaving Shade**. [Swap lead to Axes](/adapt/mutation-abilities/axes#stealth)

[← Previous](/adapt/mutation-abilities/stealth#architect "Stonewrought Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#blocking "Shielded Shade")

### Ambush Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/1-ambush-cleave.3af2c2f95706-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ambush Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/1-ambush-cleave.615bb6323269-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ambush Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/1-ambush-cleave-pack.1851a7e2b1e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ambush Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/1-ambush-cleave-pack.f71a2a87ce88-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ambush Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/1-ambush-cleave-plain.b61cef68a13d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ambush Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/1-ambush-cleave-plain.fe400d315e5c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a melee hit with an axe on a target that cannot see you (you sneak while it looks away, or you are invisible) also strikes up to a few other mobs in front of you for a share of its damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadByLevel` | `0.4, 0.6, 0.8` | Share of the hit's damage each other creature takes at levels 1, 2 and 3. |
| `targetsByLevel` | `2, 3, 4` | Most other creatures hit at levels 1, 2 and 3. |
| `reach` | `3.5` | Reach of the cleave in blocks. |
| `coneDot` | `0.3` | How wide the cone is, as the lowest facing dot a creature may sit at; 0 is a half circle. |

### Woodsman's Switch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Woodsman&#x27;s Switch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/2-woodsmans-switch.498c761ce215-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Woodsman&#x27;s Switch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/2-woodsmans-switch.62a26b7d631c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Woodsman&#x27;s Switch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/2-woodsmans-switch-pack.60fd80a57be9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Woodsman&#x27;s Switch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/2-woodsmans-switch-pack.29c61b02a154-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Woodsman&#x27;s Switch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/2-woodsmans-switch-plain.6ec9f8cee633-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Woodsman&#x27;s Switch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/2-woodsmans-switch-plain.ac7232ac5f7d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3. Requires [Phantom Decoy](/adapt/upgrades/stealth#phantom-decoy-upgraded-stealth-phantom-decoy).

After a Decoy Swap with an axe in your main hand, your first swing is a full turn that hits every creature that was attacking your decoy as an unseen hit, and splits their armor.

How to use: Swap with your decoy while holding an axe, then swing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcDamageByLevel` | `1, 1.2, 1.5` | Share of the swing's damage each decoy attacker takes at levels 1, 2 and 3. |
| `radius` | `4` | Reach of the turn around you in blocks. |
| `recordRadius` | `16` | How far around the decoy creatures on it are noted when you swap, in blocks. |
| `windowMillis` | `1500` | How long after arriving the swing counts, in milliseconds. |

### Headsman's Hew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headsman&#x27;s Hew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/3-headsmans-hew.68a2a22eeb64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Headsman&#x27;s Hew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/3-headsmans-hew.d252c7195e7b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Headsman&#x27;s Hew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/3-headsmans-hew-pack.63ab639a738f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Headsman&#x27;s Hew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/3-headsmans-hew-pack.3389b8c1c62f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Headsman&#x27;s Hew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/3-headsmans-hew-plain.7b4082f0bb33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Headsman&#x27;s Hew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/3-headsmans-hew-plain.d0df1e34ed78-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Death Mark](/adapt/upgrades/stealth#death-mark-upgraded-stealth-death-mark).

An axe hit on a creature that is not after you, which Death Mark does not kill, takes a share of its max health ignoring armor and full Sunder stacks.

How to use: Hit a creature busy with something else.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.35, 0.45, 0.6` | Share of the creature's max health dealt as extra damage at levels 1, 2 and 3. |
| `maxExtra` | `60` | Most extra damage one hit deals to an ordinary creature. |
| `bossShareByLevel` | `0.05, 0.075, 0.1` | Share of a boss's max health dealt as extra damage at levels 1, 2 and 3. |
| `bossMaxExtra` | `30` | Most extra damage one hit deals to a boss. |
| `perMobMillis` | `20000` | How long before the same creature can be hewn again, in milliseconds. |

## Blocking {#blocking .pt-4 .pt-md-0}

Stealth leading Blocking makes the **Shielded Shade**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#stealth)

[← Previous](/adapt/mutation-abilities/stealth#axes "Cleaving Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#brewing "Distilled Shade")

### Bulwark Double

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/1-bulwark-double.36159a354b54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/1-bulwark-double.c4bef0af9f5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulwark Double, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/1-bulwark-double-pack.1548d6483f06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulwark Double, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/1-bulwark-double-pack.492025ee2d0c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulwark Double, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/1-bulwark-double-plain.e195487d6e77-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulwark Double, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/1-bulwark-double-plain.a1ed4ebc6e25-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Phantom Decoy](/adapt/upgrades/stealth#phantom-decoy-upgraded-stealth-phantom-decoy).

With a shield in your inventory your Phantom Decoy carries it: arrows and tridents that hit it fly back at their shooters, melee hits are thrown back at their owners, and each blocked hit keeps it standing longer.

How to use: Make a decoy with a shield in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reflectByLevel` | `1, 1.25, 1.5` | Share of a returned projectile's damage it deals at levels 1, 2 and 3. |
| `counterByLevel` | `0.5, 0.75, 1` | Share of a melee hit's damage thrown back at its owner at levels 1, 2 and 3. |
| `bonusTicksPerBlock` | `20` | Life the decoy gains from each blocked hit, in ticks. |
| `maxBonusTicksByLevel` | `120, 160, 200` | Most life one decoy can gain at levels 1, 2 and 3, in ticks. |
| `knockback` | `0.5` | Horizontal knockback a countered attacker takes. |
| `knockbackLift` | `0.25` | Upward knockback a countered attacker takes. |
| `minReturnSpeed` | `1.6` | Slowest a returned projectile flies, in blocks per tick. |
| `quietTicks` | `10` | Ticks a countered hit's damage provokes nothing from the attacker's group. |
| `flightMillis` | `30000` | How long a returned projectile keeps its damage share, in milliseconds. |
| `maxRemembered` | `1024` | Returned projectiles and decoys remembered before old records are dropped. |

### Blindside Bash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blindside Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/2-blindside-bash.531d5b33893d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blindside Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/2-blindside-bash.d345f9a22991-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blindside Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/2-blindside-bash-pack.1ff448f0adb3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blindside Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/2-blindside-bash-pack.ae9dc6cb1ae3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blindside Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/2-blindside-bash-plain.d4c8bc09f3bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blindside Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/2-blindside-bash-plain.e6300c98d7ac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Bulwark Bash](/adapt/14-skill-blocking#bulwark-bash-blocking-bulwark-bash).

A shield bash on a creature that cannot see you staggers it and blinds the creatures around it, and you stay hidden. Small creatures die to Death Mark as usual. A creature cannot be staggered again for a while after.

How to use: Shield-bash an unaware creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `staggerTicksByLevel` | `40, 60, 60` | How long the bashed creature is held at levels 1, 2 and 3, in ticks. |
| `splashRadius` | `3` | Radius around the target in which creatures are shoved and blinded, in blocks. |
| `blindTicks` | `40` | Ticks of Blindness for creatures around the target. |
| `splashKnockback` | `0.6` | Horizontal shove for creatures around the target. |
| `splashLift` | `0.25` | Upward shove for creatures around the target. |
| `immunityMillis` | `15000` | Milliseconds after a stagger ends before the same creature can be staggered again. |
| `playerSlowTicks` | `20` | Ticks of Slowness a player hit this way gets instead of a stagger. |
| `playerSlowAmplifier` | `1` | Amplifier of that Slowness; 1 is Slowness II. |
| `playerShieldDisableTicks` | `60` | Ticks a player's shield stays disabled instead of a stagger. |
| `quietTicks` | `4` | Ticks the bash hit itself provokes nothing and ends no veil. |
| `followQuietTicks` | `40` | Ticks after a stagger in which your hits on it and the creatures around it stay quiet. |
| `judgeMillis` | `1500` | Milliseconds between an unseen strike being judged and its bash confirming. |

### Shadow Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/3-shadow-guard.d10c4d61a0a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/3-shadow-guard.35b9f7937a06-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/3-shadow-guard-pack.25fb0afdfac1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shadow Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/3-shadow-guard-pack.f4ce6f593ae3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/3-shadow-guard-plain.0c7d2df61e63-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shadow Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/3-shadow-guard-plain.e3575067a538-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Mirror Guard](/adapt/upgrades/blocking#mirror-guard-upgraded-blocking-mirror-guard) and [Umbral Form](/adapt/upgrades/stealth#umbral-form-upgraded-stealth-umbral-form).

Needs Mirror Guard. Each perfect guard refills your ghost armor and charges it. When a blow breaks charged ghost armor, the blow is negated and mirrored back as if you had guarded it. Higher levels also slow the attacker and hide you again.

How to use: Land a Mirror Guard, then take a hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reflectByLevel` | `0.6, 0.8, 1` | Share of a melee hit dealt back to its attacker at levels 1, 2 and 3. |
| `autoGuardMinMillis` | `4000` | Least time between two automatic guards, in milliseconds. |
| `playerReflectCap` | `8` | Most damage one automatic guard deals back to a player. |
| `slowFromLevel` | `2` | First level at which the attacker is slowed. |
| `slowTicks` | `20` | Ticks the attacker is slowed. |
| `slowAmplifier` | `1` | Amplifier of that Slowness; 1 is Slowness II. |
| `veilFromLevel` | `3` | First level at which you drop back into the veil and the attacker loses you. |
| `veilTicks` | `30` | Ticks of veil after the guard. |

## Brewing {#brewing .pt-4 .pt-md-0}

Stealth leading Brewing makes the **Distilled Shade**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#stealth)

[← Previous](/adapt/mutation-abilities/stealth#blocking "Shielded Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#chronos "Timeless Shade")

### Coated Ambush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Ambush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/1-coated-ambush.ec809657c068-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Coated Ambush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/1-coated-ambush.4960f71b226c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Coated Ambush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/1-coated-ambush-pack.517c8ecd47a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Coated Ambush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/1-coated-ambush-pack.da7a2e2909c6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Coated Ambush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/1-coated-ambush-plain.403c59b5deb8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Coated Ambush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/1-coated-ambush-plain.7fa0c269ae1c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

An unseen hit spends one harmful potion from your off hand or hotbar and doses the target and the creatures around it one level stronger and twice as long. The others do not turn on you. Players get the potion's plain effects.

How to use: Strike unseen with a harmful potion in your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Blocks around the target that the dose reaches at levels 1, 2 and 3. |
| `durationScale` | `2` | How many times as long each harmful effect lasts. |
| `maxAmplifier` | `3` | Highest effect level the dose can reach, counted from 0, never below the potion's own. |
| `maxDurationTicks` | `12000` | Longest a boosted effect runs, in ticks, never below the potion's own. |
| `maxTargets` | `16` | Most mobs besides the target one dose reaches. |
| `calmTicks` | `60` | How long the dosed mobs stay calm toward you, in ticks. |

### Bottled Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/2-bottled-shadow.b4516d642b27-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bottled Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/2-bottled-shadow.12def094801f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/2-bottled-shadow-pack.1be391683268-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bottled Shadow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/2-bottled-shadow-pack.14374ff5b911-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/2-bottled-shadow-plain.1d181ffc7897-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bottled Shadow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/2-bottled-shadow-plain.4b14b59c1ab6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 min.

Drinking Invisibility gives you Deep Veil for the potion's length: creatures count you hidden at any speed and notice you only from close by. An attack shows you for a second. Players still see the potion's particles, your footsteps and your armor. A hit on you ends it, and it recharges after it ends.

How to use: Drink a potion of Invisibility.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxMillisByLevel` | `60000, 120000, 180000` | Longest Deep Veil lasts at levels 1, 2 and 3, in milliseconds. |
| `noticeRadius` | `2` | Blocks within which a mob still notices you in Deep Veil. |
| `shakeOffRadius` | `24` | Blocks around you within which creatures after you lose you as Deep Veil starts. |
| `revealMillis` | `1000` | How long an attack shows you, in milliseconds. |
| `cooldownMillis` | `180000` | Time after Deep Veil ends before it can start again, in milliseconds. |

### Cataract

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cataract" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/3-cataract.78f399e9595f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cataract" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/3-cataract.d25f6a9442ab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cataract, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/3-cataract-pack.41541b7026d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cataract, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/3-cataract-pack.c8fac2cfada1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cataract, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/3-cataract-plain.eb981cb97c54-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cataract, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/3-cataract-plain.dddb28034641-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A creature blinded, darkened or nauseated by your own splash, cloud, Coated Ambush or bandolier dose cannot see you for a few seconds. It drops you, every hit on it counts as unseen whichever way it faces, and hitting it does not give you away. Each Decay or Fatigue brew of yours on it adds a second. After the window it cannot be blinded this way again for a while. Creatures only.

How to use: Hit creatures with your Blindness, Darkness or Nausea brews.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicksByLevel` | `100, 140, 180` | Longest a creature stays unable to see you from one brew at levels 1, 2 and 3, in ticks. |
| `extraTicksPerDebuff` | `20` | Ticks each Decay or Fatigue brew of yours on the creature adds to its window. |
| `maxExtraTicks` | `100` | Most ticks Decay and Fatigue can add to one window. |
| `lockoutMillis` | `20000` | How long a creature cannot get another window after one ends, in milliseconds. |

## Chronos {#chronos .pt-4 .pt-md-0}

Stealth leading Chronos makes the **Timeless Shade**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#stealth)

[← Previous](/adapt/mutation-abilities/stealth#brewing "Distilled Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#crafting "Forged Shade")

### Still Shadows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Shadows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/1-still-shadows.98508d5f7898-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Shadows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/1-still-shadows.b82979052eec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Still Shadows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/1-still-shadows-pack.dc24e5f5a737-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Still Shadows, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/1-still-shadows-pack.d9468ccbdb51-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Still Shadows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/1-still-shadows-plain.fb15b1536e42-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Still Shadows, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/1-still-shadows-plain.dfee99758f1a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Shadowmeld](/adapt/29-skill-stealth#shadowmeld-stealth-shadowmeld).

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen), mobs near you get Slowness. At level 3, projectiles that come near you also stop and hang in the air until you stand up or are revealed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach in blocks of the slowing aura at levels 1, 2 and 3. |
| `slownessAmplifierByLevel` | `0, 1, 2` | Slowness amplifier at levels 1, 2 and 3; mobs run at 1/(2 + amplifier) speed where time can be scaled, else each step slows by 15%. |
| `projectilesFromLevel` | `3` | Level from which projectiles near you hang in the air. |
| `slownessTicks` | `30` | How long each slowness pulse lasts, in ticks. |
| `pulseMillis` | `1000` | Time between two aura pulses, in milliseconds. |
| `maxEntities` | `32` | Most entities checked on each pulse. |
| `maxProjectiles` | `16` | Most projectiles held at once. |
| `maxHoldMillis` | `10000` | Longest a projectile hangs before it falls, in milliseconds. |

### Retracing Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Retracing Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/2-retracing-decoy.18d163fe941e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Retracing Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/2-retracing-decoy.6483f18678af-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Retracing Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/2-retracing-decoy-pack.e2cb22798cd1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Retracing Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/2-retracing-decoy-pack.af2030bbb122-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Retracing Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/2-retracing-decoy-plain.9324bc5be54e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Retracing Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/2-retracing-decoy-plain.d35eace6dbd1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each decoy you leave with Phantom Decoy (a copy of you that nearby mobs attack instead of you) walks back along the path you took over the last few seconds, leading the mobs chasing it away from you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replayMillisByLevel` | `3000, 4500, 6000` | How much of your recent path the decoy replays at levels 1, 2 and 3, in milliseconds. |
| `sampleMillis` | `250` | Time between two recorded points of your path, in milliseconds. |
| `stepTicks` | `5` | Ticks the decoy spends on each recorded point. |

### Felt Before

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felt Before" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/3-felt-before.f2aba4f8f999-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felt Before" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/3-felt-before.84853393c664-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felt Before, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/3-felt-before-pack.2ff36244c01f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felt Before, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/3-felt-before-pack.3c682652adfd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felt Before, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/3-felt-before-plain.7fd2df6b397e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felt Before, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/3-felt-before-plain.4877b1eac80b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a hit breaks Umbral Form's armor layer (bonus armor it builds while you sneak unseen), your next few hits of that same damage type, such as arrows or falling, deal less damage to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `3, 4, 6` | Hits of the same kind reduced after the break at levels 1, 2 and 3. |
| `reduction` | `0.3` | Share of each felt hit taken away, as Deja Vu reduces. |

## Crafting {#crafting .pt-4 .pt-md-0}

Stealth leading Crafting makes the **Forged Shade**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#stealth)

[← Previous](/adapt/mutation-abilities/stealth#chronos "Timeless Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#discovery "Wayfaring Shade")

### Quiet Disassembly

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Disassembly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/1-quiet-disassembly.69adbce8e922-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiet Disassembly, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/1-quiet-disassembly-pack.a99a2bed3bc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiet Disassembly, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/1-quiet-disassembly-plain.f747a864c062-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a melee hit on a mob that cannot see you (you sneak while it looks away, or you are invisible) has a chance to take apart the sword, axe or crossbow it holds. The mob loses the weapon, and part of the materials it is made from go into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance an unseen hit takes the weapon apart at levels 1, 2 and 3. |
| `yieldByLevel` | `0.25, 0.4, 0.5` | Share of the weapon's materials you get at levels 1, 2 and 3. |

### Snatch and Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snatch and Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/2-snatch-and-pack.8b7f782eefd5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snatch and Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/2-snatch-and-pack.5ca0815ee227-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snatch and Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/2-snatch-and-pack-pack.35fcad408d87-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snatch and Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/2-snatch-and-pack-pack.55be57ce7886-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snatch and Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/2-snatch-and-pack-plain.7c8e4038faaa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snatch and Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/2-snatch-and-pack-plain.795726ce50ff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak, whenever your count of an ingot or gem rises to nine or more, as Item Snatch pulls drops in, each nine are packed into their block. From level 2 wheat, dried kelp and melon slices are packed too, and at level 3 also coal, redstone, raw ores, nuggets, slime balls and bone meal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsFromLevel` | `2` | Level from which crops are packed too. |
| `everythingFromLevel` | `3` | Level from which everything Compactor knows is packed. |
| `pulseMillis` | `500` | Time between two packing checks while you sneak, in milliseconds. |

### Stolen Pattern

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/3-stolen-pattern.160d2ae5385f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stolen Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/3-stolen-pattern.b1978fd0a890-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stolen Pattern, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/3-stolen-pattern-pack.bcb0303910b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stolen Pattern, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/3-stolen-pattern-pack.790ad850f0de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stolen Pattern, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/3-stolen-pattern-plain.98452a11718f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stolen Pattern, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/3-stolen-pattern-plain.99c480b3d0fe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An unseen hit on a mob wearing armor can lift the cut of its armor. Your next tool, weapon or armor craft from that material gives back part of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance an unseen hit lifts the pattern at levels 1, 2 and 3. |
| `savedByLevel` | `0.25, 0.35, 0.5` | Share of the patterned material given back on the next tool, weapon or armor craft at levels 1, 2 and 3, at least one. |

## Discovery {#discovery .pt-4 .pt-md-0}

Stealth leading Discovery makes the **Wayfaring Shade**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#stealth)

[← Previous](/adapt/mutation-abilities/stealth#crafting "Forged Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#enchanting "Runic Shade")

### Shadow Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/1-shadow-survey.b352366e4a88-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/1-shadow-survey-pack.3b24c7d398f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/1-shadow-survey-plain.63244c194cac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Shadowmeld](/adapt/29-skill-stealth#shadowmeld-stealth-shadowmeld).

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen), chests, barrels and spawners around you get an outline only you can see, through walls. From level 2, mobs around you glow for you too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Reach in blocks of the survey at levels 1, 2 and 3. |
| `creaturesFromLevel` | `2` | Level from which creatures are outlined too. |
| `maxMarks` | `32` | Most chests, spawners or creatures shown at once. |
| `markerTicks` | `50` | How long a chest or spawner outline lasts, in ticks. |
| `pulseMillis` | `2000` | Time between two surveys while melded, in milliseconds. |

### Relic Pilfer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Pilfer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/2-relic-pilfer.797784f541b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Relic Pilfer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/2-relic-pilfer-pack.e076e0e93a61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Relic Pilfer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/2-relic-pilfer-plain.d85608bf21c0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your first melee hit on each mob that cannot see you (you sneak while it looks away, or you are invisible) has a small chance to steal a relic: a pottery sherd, an armor trim template or a mob head. With Explorer's Luck you can appraise relics for skill XP.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.4` | Chance an unseen hit lifts a relic at levels 1, 2 and 3. |

### Stone Ghost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/3-stone-ghost.617bcaf327a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/3-stone-ghost.b8183f1aa576-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Ghost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/3-stone-ghost-pack.d11384d58f51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stone Ghost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/3-stone-ghost-pack.e3187a89432b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Ghost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/3-stone-ghost-plain.5221a86caec0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stone Ghost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/3-stone-ghost-plain.4023b990927f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen) and you stand on stone underground, a second layer of bonus armor builds beside Umbral Form's, at a share of its rate and size. The next hit you take breaks both layers.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.35, 0.5, 0.75` | How much faster Ghost's Armor refills underground at levels 1, 2 and 3. |
| `stoneHardness` | `1.5` | Least hardness of the block underfoot that counts as stone. |
| `ceilingReach` | `4` | Blocks over your head searched for a stone ceiling. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Stealth leading Enchanting makes the **Runic Shade**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#stealth)

[← Previous](/adapt/mutation-abilities/stealth#discovery "Wayfaring Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#excavation "Earthen Shade")

### Lifted Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lifted Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/1-lifted-enchant.d3e73086d896-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lifted Enchant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/1-lifted-enchant-pack.b2fa8d71bc34-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lifted Enchant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/1-lifted-enchant-plain.1056def2a701-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 11 s, 7 s at levels 1, 2 and 3.

Passive: a melee hit on a mob that cannot see you (you sneak while it looks away, or you are invisible) takes the highest enchantment off its gear and gives it to you on an enchanted book. Each mob loses one enchantment at most, and at level 1 the book is one level lower. Gear the mob picked up off the ground, such as a dropped player item, is left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 11000, 7000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelsLostByLevel` | `1, 0, 0` | Enchantment levels lost on the way to the book at levels 1, 2 and 3. |

### Thorny Double

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorny Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/2-thorny-double.533b42296d9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorny Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/2-thorny-double.41158492926f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thorny Double, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/2-thorny-double-pack.be528426c9ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thorny Double, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/2-thorny-double-pack.bfc047d9e9ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thorny Double, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/2-thorny-double-plain.98dd4aa3fae2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thorny Double, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/2-thorny-double-plain.318f0e18c2be-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 0.5 s.

Passive: each mob that strikes your decoy (the copy of you Phantom Decoy leaves) takes damage for the Thorns levels on your armor. From level 2, Fire Aspect on the weapon in your main hand also sets it on fire.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `500, 500, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thornsScaleByLevel` | `1, 1.5, 2` | How many times the Thorns damage is dealt at levels 1, 2 and 3. |
| `thornsDamagePerLevel` | `1` | Damage per Thorns level summed over your armor, before the level scale. |
| `maxThornsDamage` | `12` | Most damage one decoy hit can reflect. |
| `fireAspectFromLevel` | `2` | Level from which Fire Aspect on your weapon burns hunters. |
| `fireTicksPerLevel` | `80` | Burn time per Fire Aspect level, in ticks. |

### Enchanted Snatch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/3-enchanted-snatch.dbad4558f338-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Enchanted Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/3-enchanted-snatch.1b411ebabc9a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Enchanted Snatch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/3-enchanted-snatch-pack.95254d16b027-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Enchanted Snatch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/3-enchanted-snatch-pack.249b1d2347e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Enchanted Snatch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/3-enchanted-snatch-plain.f40c0e6845e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Enchanted Snatch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/3-enchanted-snatch-plain.c23430edf623-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak, enchanted gear and enchanted books near you fly into your inventory, from farther away than Item Snatch reaches for other drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `4, 6, 8` | Blocks added to Item Snatch's reach for enchanted items at levels 1, 2 and 3. |
| `snatchReach` | `3` | Item Snatch's own reach the bonus adds to, in blocks. |
| `maxItems` | `16` | Most enchanted drops pulled on each pulse. |
| `pulseMillis` | `200` | Time between two pulls while you sneak, in milliseconds. |

## Excavation {#excavation .pt-4 .pt-md-0}

Stealth leading Excavation makes the **Earthen Shade**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#stealth)

[← Previous](/adapt/mutation-abilities/stealth#enchanting "Runic Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#golemancy "Clockwork Shade")

### Dust Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dust Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/1-dust-cloud.6e9793dde74b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dust Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/1-dust-cloud.e0556975ce93-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dust Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/1-dust-cloud-pack.a903f4ae22a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dust Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/1-dust-cloud-pack.a9cfc2ec340d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dust Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/1-dust-cloud-plain.23470e6381ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dust Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/1-dust-cloud-plain.2bfd20a04749-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Press sneak holding dirt, sand, gravel or another soft ground block, and no gunpowder, to throw one block as a dust cloud where you look. Like a smoke cloud it hides players inside from mobs, and it is smaller but blinds everything inside for longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `0.6, 0.7, 0.8` | Size of the dust cloud against a gunpowder one at levels 1, 2 and 3. |
| `extraBlindMillisByLevel` | `1000, 1500, 2000` | Extra blindness the dust gives at levels 1, 2 and 3, in milliseconds. |
| `maxTargets` | `32` | Most creatures blinded on each pulse. |

### Mound Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mound Decoy with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy.8ce920263b1a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mound Decoy with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy.5c902cf36a05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mound Decoy with the Adapt client, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-pack.861ddbe79b40-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mound Decoy with the Adapt client, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-pack.a2ec47433852-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mound Decoy with the Adapt client, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-plain.80cabc8c7d34-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mound Decoy with the Adapt client, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-plain.a65af4f464b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<details class="col-12 col-md-6 mx-0 pa-0">
<summary class="ma-0">Watch with Adapt on Metal Ultra</summary>
<div class="d-flex">
<div class="adapt-demo ma-0 flex-grow-1">
<video aria-label="Third-person demonstration of Mound Decoy with the Adapt client and Metal Ultra" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-metal.9381d2b34ad8-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>
</div>
</details>

Second slot. No cooldown. Requires [Phantom Decoy](/adapt/upgrades/stealth#phantom-decoy-upgraded-stealth-phantom-decoy).

A shadow decoy uses one loose block of dirt, sand or other soft ground from your pack to stand up to four times longer. A block in your main hand is used first.

How to use: Leave a decoy with a soft block in hand or in your pack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeByLevel` | `2, 3, 4` | How many times Phantom Decoy's lifetime a packed decoy stands, at levels 1, 2 and 3. |

### Sounding Steps

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sounding Steps" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/3-sounding-steps.58a36757bf3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sounding Steps, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/3-sounding-steps-pack.89cb4e3c6f3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sounding Steps, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/3-sounding-steps-plain.39c0d09794f6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak, ore blocks around you get an outline only you can see, through walls, renewed every few seconds while you stay crouched.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 10, 14` | Reach in blocks of the ore outlines at levels 1, 2 and 3. |
| `maxMarkers` | `24` | Most ore blocks outlined per scan. |
| `markerTicks` | `50` | How long an ore outline lasts, in ticks. |
| `pulseMillis` | `2000` | Time between two scans while you sneak, in milliseconds. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Stealth leading Golemancy makes the **Clockwork Shade**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#stealth)

[← Previous](/adapt/mutation-abilities/stealth#excavation "Earthen Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#herbalism "Verdant Shade")

### Hollow Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hollow Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/1-hollow-golem.5ef2bdd537a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hollow Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/1-hollow-golem.4baa64909230-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hollow Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/1-hollow-golem-pack.89fdba2abf6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hollow Golem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/1-hollow-golem-pack.8ec1767dde0e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hollow Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/1-hollow-golem-plain.7ad770bbede3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hollow Golem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/1-hollow-golem-plain.c176ab966876-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s.

Ride inside one of your own golems, hidden from every creature, while it keeps to its orders and you take half of the damage it takes. Step out behind what it faces, veiled, with a Death Mark opening on that creature, as the golem pulls every creature near it onto itself.

How to use: Sneak and right-click your golem with an empty hand. Sneak again to step out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 30000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rideMillisByLevel` | `8000, 10000, 12000` | How long you can ride inside the golem at levels 1, 2 and 3, in milliseconds. |
| `damageShare` | `0.5` | Share of the damage the golem takes that you take too while inside. |
| `tauntRadius` | `8` | Reach in blocks round the golem whose creatures it pulls onto itself when you step out. |
| `tauntTicks` | `60` | How long pulled creatures keep the golem as their target, in ticks. |
| `tauntLimit` | `32` | Most creatures pulled onto the golem at once. |
| `exitCueTicks` | `10` | Time the golem creaks before you step out, in ticks. |
| `exitVeilTicks` | `40` | How long you stay veiled after stepping out, in ticks. |
| `openingMillis` | `2000` | How long the Death Mark opening on the creature you step out behind stays, in milliseconds. |
| `behindBlocks` | `1.5` | Blocks behind the creature you step out at. |
| `sideBlocks` | `1.5` | Blocks behind the golem you step out at when no creature is in front of it. |
| `aheadDot` | `0.3` | How squarely in front of the golem a creature must stand to count as what it faces, from 0 to 1. |

### Golem Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/2-golem-cover.1a0228449edf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/2-golem-cover.3cef2395414d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/2-golem-cover-pack.b91d3bc39075-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/2-golem-cover-pack.631a48c44460-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/2-golem-cover-plain.c17f57bae50e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/2-golem-cover-plain.66310d0bb649-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A creature that spots you while one of your awake golems stands near takes the golem as its target instead, and you stay hidden. Each creature is turned once in a while.

This ability is passive near your golems.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 16, 24` | How near one of your awake golems must be to take a creature's attention at levels 1, 2 and 3, in blocks. |
| `perMobMillis` | `10000` | How long a creature turned onto a golem cannot be turned again, in milliseconds. |

### Flanking Assassin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flanking Assassin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/3-flanking-assassin.ea3644622b32-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flanking Assassin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/3-flanking-assassin.ea346cb169ba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Flanking Assassin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/3-flanking-assassin-pack.95526ab6a65f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Flanking Assassin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/3-flanking-assassin-pack.d9d0c41fa262-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Flanking Assassin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/3-flanking-assassin-plain.448251784356-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Flanking Assassin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/3-flanking-assassin-plain.26b8baf8c0a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3. Requires [Death Mark](/adapt/upgrades/stealth#death-mark-upgraded-stealth-death-mark).

A creature that has been fighting one of your golems counts as unseen when you strike it, so Death Mark executes it within its cap on a flank cooldown of its own.

How to use: Strike a creature fighting your golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `targetMillis` | `500` | How long a creature must have been fighting your golem before it counts as unseen, in milliseconds. |
| `excludeMillis` | `1000` | How long Death Mark ignores a creature this ability executed, in milliseconds. |
| `maxTracked` | `4096` | Creatures tracked at once before the record is cleared. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Stealth leading Herbalism makes the **Verdant Shade**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#stealth)

[← Previous](/adapt/mutation-abilities/stealth#golemancy "Clockwork Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#hunter "Feral Shade")

### Tall Grass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tall Grass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/1-tall-grass.6e9baecafdfc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tall Grass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/1-tall-grass.d9a70aafa27c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tall Grass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/1-tall-grass-pack.69281345acf9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tall Grass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/1-tall-grass-pack.79c3b24e1e2f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tall Grass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/1-tall-grass-plain.c8de0ddea87d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tall Grass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/1-tall-grass-plain.e672558809ac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you walk or sneak with your feet in grass, ferns, crops, flowers, leaves or bushes, only a mob right beside you can see you. From level 2 each step onto a bare grass block sprouts grass, and at level 3 also ferns and tall grass.

How to use: Walk through plant cover.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `watcherRange` | `2` | Only a mob within this many blocks can see you while you walk or sneak in plants. |
| `sproutFromLevel` | `2` | Level from which each step onto a bare grass block sprouts short grass. |
| `tallFromLevel` | `3` | Level from which a sprout may also be a fern or tall grass. |
| `tallChance` | `0.25` | Chance a sprout at the top level is tall grass. |
| `fernChance` | `0.25` | Chance a sprout at the top level is a fern, after tall grass. |

### Greenstep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Greenstep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-greenstep.155760cdf4aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Greenstep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-greenstep.37e868b57ada-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Greenstep, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-greenstep-pack.f75370c9b070-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Greenstep, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-greenstep-pack.0f22fdfae579-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Greenstep, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-greenstep-plain.05d78c5597a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Greenstep, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-greenstep-plain.6abb0b86811e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Phantom Decoy](/adapt/upgrades/stealth#phantom-decoy-upgraded-stealth-phantom-decoy).

With no decoy standing, press the swap key while looking at grass, crops, flowers or leaves you can see to step into them, hidden. Every mob around the spot you left loses you, and your first hit within 2 seconds on a creature that cannot see you is a Death Mark opening.

How to use: Look at plant cover, sneak and swap hands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | How far away the plant cover may be at levels 1, 2 and 3, in blocks. |
| `veilTicks` | `60` | How long you stay veiled after arriving, in ticks. |
| `loseRange` | `16` | Radius around where you left within which mobs lose you as a target, in blocks. |
| `openingWindowMillis` | `2000` | How long after arriving the first hit on an unaware creature is a Death Mark opening, in milliseconds. |
| `sampleStep` | `0.25` | Spacing of the samples along your view when looking for cover, in blocks. |
| `minDistance` | `0.75` | How far in front of your eyes the search for cover starts, in blocks. |

### Reaping

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/3-reaping.bcf00b4bc27d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaping" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/3-reaping.f852b87d7b88-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reaping, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/3-reaping-pack.14d74b448155-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaping, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/3-reaping-pack.bd954403feb6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reaping, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/3-reaping-plain.9c2e87666b12-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaping, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/3-reaping-plain.9bd5f755e098-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Death Mark](/adapt/upgrades/stealth#death-mark-upgraded-stealth-death-mark).

An unseen hit with a hoe strikes like the sword of the same material, plus the hoe's Sharpness. When it is a Death Mark execution, unaware creatures beside the victim that Death Mark could kill die with it.

How to use: Strike an unaware creature with a hoe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reapCountByLevel` | `1, 2, 3` | Most other creatures one execution reaps at levels 1, 2 and 3. |
| `reapRadius` | `3` | How far from the struck creature a creature can be and still be reaped, in blocks. |
| `swordDamageByTier` | `copper = 5, diamond = 7, golden = 4, iron = 6, netherite = 8, stone = 5, wooden = 4` | The attack damage of the sword of each hoe material an unseen hoe hit is raised to, keyed by material name. |
| `sharpnessBase` | `0.5` | Damage of a Sharpness enchantment before its per level part. |
| `sharpnessPerLevel` | `0.5` | Extra damage per level of Sharpness on the hoe. |

## Hunter {#hunter .pt-4 .pt-md-0}

Stealth leading Hunter makes the **Feral Shade**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#stealth)

[← Previous](/adapt/mutation-abilities/stealth#herbalism "Verdant Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#kinetics "Kinetic Shade")

### Stalker's Ramp

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stalker's Ramp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/1-stalkers-ramp.8c2fc9115d01-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stalker's Ramp, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/1-stalkers-ramp-pack.d235e31a6f4d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stalker's Ramp, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/1-stalkers-ramp-plain.559a583253de-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An unseen hit starts Apex Predator's focus at or near full and outlines the target for you for 10 s. The focus carries to your next target if you reach it in time.

How to use: Open with an unseen hit, then keep killing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seedByLevel` | `0.75, 1, 1` | Share of Apex Predator's cap an unseen hit starts the ramp at, at levels 1, 2 and 3. |
| `carryMillisByLevel` | `7000, 11000, 15000` | How long after a target dies or you switch the ramp still carries to the next target, in milliseconds, at levels 1, 2 and 3. |
| `outlineTicks` | `200` | How long an unseen hit outlines the target for you, in ticks. |

### Borrowed Bruises

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Bruises" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/2-borrowed-bruises.1a9e5490dc39-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Bruises" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/2-borrowed-bruises.cac68e9c2551-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Bruises, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/2-borrowed-bruises-pack.af01dbebaa0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Borrowed Bruises, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/2-borrowed-bruises-pack.f2169ba36678-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Bruises, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/2-borrowed-bruises-plain.97dbbbcab6b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Borrowed Bruises, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/2-borrowed-bruises-plain.ce4fa520935c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Phantom Decoy](/adapt/upgrades/stealth#phantom-decoy-upgraded-stealth-phantom-decoy).

Each mob hit on your Shadow Decoy counts as a hit on you. It starts Blood Frenzy at a share of its strength and half its hunger cost when it is not running, and fires your kept Struck boons.

How to use: Let mobs strike your decoy.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.6, 0.8, 1` | Share of Blood Frenzy's strength a decoy hit starts it at, at levels 1, 2 and 3. |
| `boonCadenceMillis` | `2000` | Least time between two firings of the kept Struck boons, in milliseconds. |

### Wounded Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/3-wounded-prey.45d866788c38-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wounded Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/3-wounded-prey.0f297f5e3769-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wounded Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/3-wounded-prey-pack.55941a76cb3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wounded Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/3-wounded-prey-pack.4cc8e08661a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wounded Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/3-wounded-prey-plain.0eff3344a556-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wounded Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/3-wounded-prey-plain.eaf3d0aa82d2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A mob you wound below a share of its health panics, drops every target and flees for 3 s. Your next hit on it counts as unseen, so Death Mark can finish it. Once per mob.

How to use: Wound a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thresholdByLevel` | `0.4, 0.5, 0.6` | Share of its maximum health a hit must leave a mob at or below to make it panic, at levels 1, 2 and 3. |
| `panicMillis` | `3000` | How long the mob panics and counts as unseen for you, in milliseconds. |
| `fleeRadius` | `12` | How far from you a panicking mob runs, in blocks. |
| `maxRemembered` | `4096` | Mobs remembered as already panicked before the record is cleared. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Stealth leading Kinetics makes the **Kinetic Shade**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#stealth)

[← Previous](/adapt/mutation-abilities/stealth#hunter "Feral Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#nether "Infernal Shade")

### Low Glide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Low Glide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/1-low-glide.12cce145ed74-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Low Glide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/1-low-glide.8c017b9392de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Low Glide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/1-low-glide-pack.03b45a9be4ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Low Glide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/1-low-glide-pack.35f1ca4d5df5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Low Glide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/1-low-glide-plain.e5e82bcbc243-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Low Glide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/1-low-glide-plain.1c0fd4ab0a43-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak right out of a sprint to keep sliding at a share of your sprint speed, instead of Surface Skate braking you to a halt. From level 2 you also turn invisible for a moment while you stay crouched in the slide, so mobs cannot target you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptSpeedByLevel` | `0.75, 0.9, 1` | Share of the skate speed kept when you drop into a crouch at levels 1, 2 and 3. |
| `hiddenFromLevel` | `2` | Level from which the crouched slide veils you. |
| `slideMillis` | `1500` | How long a crouched slide lasts for hiding, in milliseconds. |
| `sprintMemoryMillis` | `250` | How recent the last sprint step must be when you crouch, in milliseconds. |

### Pinned Pockets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinned Pockets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/2-pinned-pockets.a96af7de9d9b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pinned Pockets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/2-pinned-pockets.22bf2e15b2de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pinned Pockets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/2-pinned-pockets-pack.4868c0a6e3f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pinned Pockets, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/2-pinned-pockets-pack.13891d2a9ae0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pinned Pockets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/2-pinned-pockets-plain.c9ea21cac61e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pinned Pockets, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/2-pinned-pockets-plain.c7bc7c31e56c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a melee hit on a mob pinned by Lancer (slowed by your spear hit) has a chance to steal items from its loot into your inventory, even if it can see you. Each mob can be robbed once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollShareByLevel` | `0.5, 0.75, 1` | Share of Cutpurse's steal chance you roll at levels 1, 2 and 3. |
| `cutpurseChance` | `0.65` | Cutpurse's steal chance the roll is a share of. |
| `lootStacks` | `2` | Loot stacks taken from a robbed mob. |
| `lootQuality` | `1` | Loot luck used when rolling stolen loot. |

### Grounded Ghost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grounded Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/3-grounded-ghost.9ccf2d7251cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grounded Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/3-grounded-ghost.4778a06cf20e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grounded Ghost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/3-grounded-ghost-pack.dabf12f47f93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grounded Ghost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/3-grounded-ghost-pack.0ade7d04a7fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grounded Ghost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/3-grounded-ghost-plain.a92bfb14fed7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grounded Ghost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/3-grounded-ghost-plain.4131f5ddcd61-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Umbral Form's armor layer (bonus armor it builds while you sneak unseen) is full, you resist knockback. The resistance goes as soon as the layer is no longer full.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceByLevel` | `0.4, 0.65, 0.85` | Knockback resistance while the layer is full at levels 1, 2 and 3; 1 stops all knockback. |
| `checkMillis` | `250` | Time between two checks of the layer, in milliseconds. |

## Nether {#nether .pt-4 .pt-md-0}

Stealth leading Nether makes the **Infernal Shade**. [Swap lead to Nether](/adapt/mutation-abilities/nether#stealth)

[← Previous](/adapt/mutation-abilities/stealth#kinetics "Kinetic Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#pickaxes "Deep Shade")

### Ember Pellet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Pellet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/1-ember-pellet.ecd5d63ca33f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Pellet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/1-ember-pellet.1254d17e5d8d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ember Pellet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/1-ember-pellet-pack.6661657392df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ember Pellet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/1-ember-pellet-pack.77521790ee68-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ember Pellet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/1-ember-pellet-plain.69387ecdf84f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ember Pellet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/1-ember-pellet-plain.b62e9032b1a0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Press sneak with gunpowder in either hand to throw a smoke cloud where you look, using one gunpowder: it blinds everything inside and hides players in it from mobs. In the Nether, or near fire or lava, the cloud also sets mobs inside on fire and gives you Fire Resistance while you stand in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireMillisByLevel` | `1000, 2000, 3000` | Burn time put on mobs in the cloud at levels 1, 2 and 3, in milliseconds. |
| `fireResistanceMillisByLevel` | `8000, 12000, 16000` | Fire Resistance you get in the cloud at levels 1, 2 and 3, in milliseconds. |
| `fireReach` | `2` | Reach in blocks around the cloud searched for fire or lava outside the Nether. |
| `maxTargets` | `32` | Most creatures affected on each pulse. |

### Lava Snatch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/2-lava-snatch.7a020d7062e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/2-lava-snatch.4027292038e0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Snatch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/2-lava-snatch-pack.6daa8f8d164c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Snatch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/2-lava-snatch-pack.e2eb301ebefb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Snatch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/2-lava-snatch-plain.cb9f743bda67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Snatch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/2-lava-snatch-plain.7985675fe757-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Item Snatch](/adapt/29-skill-stealth#item-snatch-stealth-snatch).

Item Snatch reaches into lava and fire: drops that fall in near you are snatched out before they burn. Items anyone threw are left to burn.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Reach in blocks over lava and fire at levels 1, 2 and 3. |

### Crouched Ember

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crouched Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/3-crouched-ember.186167be8915-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crouched Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/3-crouched-ember.ddcb5c631e9d-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Crouched Ember, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/3-crouched-ember-pack.b4a238f8df25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crouched Ember, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/3-crouched-ember-plain.e2466b8ba087-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each mob or player you kill while sneaking gives you Fire Resistance for a few seconds. Kills made by your golems do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireResistanceMillisByLevel` | `12000, 24000, 40000` | Fire Resistance given per crouched kill at levels 1, 2 and 3, in milliseconds. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Stealth leading Pickaxes makes the **Deep Shade**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#stealth)

[← Previous](/adapt/mutation-abilities/stealth#nether "Infernal Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#ranged "Far-Sighted Shade")

### Burglar's Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burglar's Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/1-burglars-pick.c67eaebddab5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burglar's Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/1-burglars-pick-pack.772f3ad69625-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burglar's Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/1-burglars-pick-plain.a96dfe9257ec-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Lift wires and pressure plates without triggering them. Higher ranks also lift empty trapped chests and, with Silk Touch, sculk sensors and shriekers.

How to use: Sneak with a pickaxe and right-click or mine the trap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chestsFromLevel` | `2` | Level from which empty trapped chests are lifted too. |
| `sculkFromLevel` | `3` | Level from which sculk sensors and shriekers are lifted too, with a Silk Touch pickaxe. |

### Sneak Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sneak Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/2-sneak-rations.bb52ccb9a943-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sneak Rations, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/2-sneak-rations-pack.c4c6f5287580-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sneak Rations, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/2-sneak-rations-plain.6955169f3c22-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each ore block you break while sneaking gives you back part of a hunger point (half a drumstick), and the parts add up across ores.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodPerOreByLevel` | `1, 1.5, 2.5` | Hunger points given back per ore mined crouched at levels 1, 2 and 3; halves add up. |

### Hidey Hole

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidey Hole" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/3-hidey-hole.0a16671da5b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hidey Hole" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/3-hidey-hole.172da999c9e4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hidey Hole, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/3-hidey-hole-pack.e2f3130398a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hidey Hole, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/3-hidey-hole-pack.f3353910b85d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hidey Hole, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/3-hidey-hole-plain.92bd96dfc321-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hidey Hole, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/3-hidey-hole-plain.e741ed6b7b6c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 21 s, 14 s at levels 1, 2 and 3.

Sneak inside a one by two hole you mined yourself a short time ago, walled in on at least three sides, to turn invisible at once, so mobs cannot target you, for as long as you stay crouched in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 21000, 14000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holeMillisByLevel` | `20000, 40000, 60000` | How recently the hole must have been mined at levels 1, 2 and 3, in milliseconds. |
| `wallsNeeded` | `3` | Solid sides each of the two hole blocks needs, out of 4. |
| `maxRemembered` | `64` | Blocks you mined remembered per player. |
| `checkMillis` | `250` | Time between two hole checks while you crouch, in milliseconds. |

## Ranged {#ranged .pt-4 .pt-md-0}

Stealth leading Ranged makes the **Far-Sighted Shade**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#stealth)

[← Previous](/adapt/mutation-abilities/stealth#pickaxes "Deep Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#rift "Rifted Shade")

### Decoy Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Decoy Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/1-decoy-archer.a4fe57cdd126-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Decoy Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/1-decoy-archer.9f9581aecc05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Decoy Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/1-decoy-archer-pack.fc3f8c21740a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Decoy Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/1-decoy-archer-pack.70ae5f7553c1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Decoy Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/1-decoy-archer-plain.c1cb884ed65d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Decoy Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/1-decoy-archer-plain.546900a89b7a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Carry regular arrows to let your Phantom Decoy draw a bow and track a mob drawn to it. The double checks its target again as it releases the string. It spends one arrow from your inventory only when it fires, and the shot counts as yours. An arrow that hits a block returns to your inventory. If your inventory is full, it drops at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shotMillisByLevel` | `2000, 1500, 1000` | Time between the decoy's shots at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `3, 5, 8` | Most arrows the decoy shoots at levels 1, 2 and 3. |
| `range` | `16` | Reach in blocks of the mobs the decoy shoots at. |
| `arrowSpeed` | `2.5` | Arrow speed in blocks per tick. |

### Smoke Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/2-smoke-arrow.8981034cd2e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoke Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/2-smoke-arrow.88204edeba3a-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smoke Arrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/2-smoke-arrow-pack.48d0b37d6527-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoke Arrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/2-smoke-arrow-plain.e3ca1b48751e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 9 s, 7 s, 5 s at levels 1, 2 and 3.

Shoot a fully drawn bow with gunpowder in your off hand, and the arrow bursts into a smoke cloud where it lands, using one gunpowder. The cloud blinds everything inside and hides players in it from mobs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `9000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `0.5, 0.75, 1` | Size of the arrow's cloud against a thrown pellet at levels 1, 2 and 3. |
| `fullDraw` | `0.95` | Draw force that counts as a full draw, from 0 to 1. |
| `maxTrackedArrows` | `512` | Arrows in flight tracked at once before the record is cleared. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"*"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Hunter's Sight Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunter's Sight Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/3-hunters-sight-line.20c029d9c04c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hunter's Sight Line, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/3-hunters-sight-line-pack.66f94411a446-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hunter's Sight Line, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/3-hunters-sight-line-plain.84573367112b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak and draw a bow or crossbow, mobs in the direction you aim get an outline only you can see, through walls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 36, 48` | Reach in blocks of the outlines at levels 1, 2 and 3. |
| `coneDot` | `0.8` | How wide the aim cone is, as the lowest dot to a mob; 1 is a straight line. |
| `maxMarks` | `16` | Most mobs outlined at once. |
| `pulseMillis` | `500` | Time between two outline refreshes, in milliseconds. |

## Rift {#rift .pt-4 .pt-md-0}

Stealth leading Rift makes the **Rifted Shade**. [Swap lead to Rift](/adapt/mutation-abilities/rift#stealth)

[← Previous](/adapt/mutation-abilities/stealth#ranged "Far-Sighted Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#seaborne "Tidal Shade")

### Void Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/1-void-step.2a516e7116ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/1-void-step.b249030a1861-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/1-void-step-pack.0dc310de1615-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/1-void-step-pack.af62996d8a7d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/1-void-step-plain.74832026f88a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/1-void-step-plain.4f869e61806b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click a mob that cannot see you (you sneak while it looks away, or you are invisible) with an empty hand soon after a Phase Step blink to Shadow Step behind it. This is Phantom Decoy's teleport, with no Smoke Pellet used, under Shadow Step's cooldown. Blinks you make while no mob nearby hunts you leave no particles or sound.

| Key | Default | What it does |
|---|---|---|
| `blinkWindowMillisAtFirstLevel` | `3000` | Time after a blink in which Shadow Step needs no pellet at level 1, in milliseconds. |
| `blinkWindowMillisAtTopLevel` | `5000` | Time after a blink in which Shadow Step needs no pellet at the top level, in milliseconds. |
| `huntRadius` | `16` | Reach in blocks within which a mob targeting you counts as seeing your blink. |

### Pearl Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/2-pearl-decoy.c923ecc41d4c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/2-pearl-decoy.ad650afeb6ec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pearl Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/2-pearl-decoy-pack.c511824047ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pearl Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/2-pearl-decoy-pack.79771711268c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pearl Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/2-pearl-decoy-plain.1e0be43a3b13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pearl Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/2-pearl-decoy-plain.4eb255a0b9c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw an ender pearl while your decoy (the copy of you Phantom Decoy leaves) stands, and the decoy teleports to where the pearl lands instead of you, taking the mobs chasing it along. It works once per decoy, and a pearl that lands too far from the decoy teleports you as normal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 36, 48` | Farthest the decoy can be sent at levels 1, 2 and 3, in blocks. |
| `keepMillis` | `1000` | How long after the landing your own pearl teleport is held back, in milliseconds. |
| `maxRememberedDecoys` | `1024` | Decoys remembered as already sent before the record is cleared. |

### Quiet Spoils

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/3-quiet-spoils.c71de520dda8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/3-quiet-spoils.e1c03aab6d03-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiet Spoils, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/3-quiet-spoils-pack.92d1d3736e40-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiet Spoils, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/3-quiet-spoils-plain.6a7c726e59e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Land a melee hit on a mob that cannot see you. If it dies from the hit or shortly afterward, some drops go straight into your ender chest. Anything that does not fit drops as usual. Quiet Spoils leaves players' items and Soul Link gear alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dropsByLevel` | `2, 3, 5` | Drops sent to your ender chest per unseen kill at levels 1, 2 and 3. |
| `strikeMillis` | `1000` | How recent the unseen hit must be when the mob dies, in milliseconds. |
| `maxTracked` | `4096` | Struck mobs tracked at once before the record is cleared. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Stealth leading Seaborne makes the **Tidal Shade**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#stealth)

[← Previous](/adapt/mutation-abilities/stealth#rift "Rifted Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#swords "Bladed Shade")

### Below the Surface

<div class="adapt-demo">
<video aria-label="First-person demonstration of Below the Surface" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/1-below-the-surface.1461d50b59ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Below the Surface" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/1-below-the-surface.d4699fee9414-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Below the Surface, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/1-below-the-surface-pack.83255cccb853-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Below the Surface, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/1-below-the-surface-pack.a2df1a65acb1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Below the Surface, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/1-below-the-surface-plain.6d0a2171aed0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Below the Surface, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/1-below-the-surface-plain.75360724117c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak in water, you turn invisible and mobs near you cannot see or target you, even when they look at you. A mob watching from farther out still breaks the cover. From level 3, guardians and drowned never target you while you sneak in water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenWithinByLevel` | `12, 20, 28` | Mobs within this many blocks do not see you while you sneak in water, at levels 1, 2 and 3. |
| `watchRadius` | `24` | Farthest a watching mob can be and still see you, in blocks. |
| `aquaticFromLevel` | `3` | Level from which guardians and drowned cannot target you while you stay down. |
| `checkMillis` | `250` | Time between two checks for watchers while you stay down, in milliseconds. |

### Held Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/2-held-breath.5f1fdddb0148-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Held Breath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/2-held-breath-pack.cc3697753bc7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Held Breath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/2-held-breath-plain.9c8202bc49f9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Kill a wild creature in water to refill your air. Finish it while crouched to vanish even with full lungs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `veilTicksByLevel` | `40, 70, 100` | How many ticks a crouched kill conceals the diver at each rank. |
| `bubblesByLevel` | `3, 5, 8` | Air bubbles given back per wild kill underwater at levels 1, 2 and 3; a full bar is 10. |

### Bait Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bait Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy.8667dd2606e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bait Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy.c5b20e558e99-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bait Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy-pack.e7f8b2ff5abf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bait Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy-pack.9aafa1430420-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bait Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy-plain.e168ff12bef1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bait Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy-plain.b441fdd819fd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a decoy you leave with Phantom Decoy in water draws every guardian and drowned near it for a few seconds. They target the decoy instead of you, so their beams and tridents go at it while you swim past.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `5000, 8000, 12000` | How long the decoy holds the aquatic mobs at levels 1, 2 and 3, in milliseconds. |
| `drawRadius` | `24` | Reach in blocks the decoy draws guardians and drowned from. |
| `drawTicks` | `10` | Ticks between two draws. |

## Swords {#swords .pt-4 .pt-md-0}

Stealth leading Swords makes the **Bladed Shade**. [Swap lead to Swords](/adapt/mutation-abilities/swords#stealth)

[← Previous](/adapt/mutation-abilities/stealth#seaborne "Tidal Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#taming "Wild Shade")

### Shadow Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/1-shadow-riposte.965dfd33c8b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/1-shadow-riposte.2c0e964191b0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/1-shadow-riposte-pack.e90114ee8ec8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shadow Riposte, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/1-shadow-riposte-pack.c657d17f821b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/1-shadow-riposte-plain.f3ad7aacf865-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shadow Riposte, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/1-shadow-riposte-plain.3d409323fb15-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s.

Passive: when a mob or player hits you in melee while you sneak and no other mob hunts you, part of the hit is blocked and you Shadow Step behind the attacker (Phantom Decoy's teleport) with no Smoke Pellet used. With Death Mark, your next hit on it counts as unseen. It needs Shadow Step ready and has its own cooldown.

| Key | Default | What it does |
|---|---|---|
| `parryAtFirstLevel` | `0.5` | Share of the hit parried at level 1. |
| `parryAtTopLevel` | `0.7` | Share of the hit parried at the top level. |
| `huntRadius` | `16` | Reach in blocks within which a mob other than the attacker targeting you stops the riposte. |
| `cooldownMillis` | `15000` | Cooldown after a riposte, in milliseconds. |

### Decoy Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Decoy Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/2-decoy-blade.a9bd45d27202-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Decoy Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/2-decoy-blade.429aa6b0200c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Decoy Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/2-decoy-blade-pack.defd9d2552bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Decoy Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/2-decoy-blade-pack.e428bf942c97-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Decoy Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/2-decoy-blade-plain.62203cd736ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Decoy Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/2-decoy-blade-plain.778b50217fdd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hold a sword, your Phantom Decoy swings back at mobs that hit it. The counter makes the attacker bleed for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Bleed strength at levels 1, 2 and 3, as a share of the full bleed. |
| `bleedPerPulse` | `1` | Full bleed damage per pulse, before the level share. |
| `bleedMillis` | `3000` | How long the bleed lasts, in milliseconds. |

### Silent Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/3-silent-lunge.5cb1a5771d20-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/3-silent-lunge.e50beb744c98-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/3-silent-lunge-pack.492f6084d99d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Silent Lunge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/3-silent-lunge-pack.95c6a2127a34-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/3-silent-lunge-plain.393e1090d3c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Silent Lunge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/3-silent-lunge-plain.4fa341c5f7c1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a sword hit while sprinting, soon after you stop sneaking, pushes you a little farther forward, gives you extra reach for a moment and turns you invisible briefly.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `1.5, 2.5, 3.5` | Blocks of reach added to the lunge at levels 1, 2 and 3. |
| `surgePerBlock` | `0.25` | Forward push per block of extra reach. |
| `fromSneakMillis` | `1500` | How soon after leaving a sneak the lunge must start, in milliseconds. |
| `coverTicks` | `20` | How long the reach and veil last, in ticks. |

## Taming {#taming .pt-4 .pt-md-0}

Stealth leading Taming makes the **Wild Shade**. [Swap lead to Taming](/adapt/mutation-abilities/taming#stealth)

[← Previous](/adapt/mutation-abilities/stealth#swords "Bladed Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#tragoul "Sanguine Shade")

### Silent Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/1-silent-pack.15fdb78c7050-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/1-silent-pack.25bef8b25852-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/1-silent-pack-pack.d8063e98ec94-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Silent Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/1-silent-pack-pack.5f2f98024c66-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/1-silent-pack-plain.cc63af9f6a26-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Silent Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/1-silent-pack-plain.16dec47d212a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are invisible, or sneaking with no mob seeing you, mobs cannot target your pets near you. Each pet's first bite on a mob that is not targeting that pet deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRadiusByLevel` | `8, 12, 16` | Reach in blocks of the pets that share your cover at levels 1, 2 and 3. |
| `biteShareByLevel` | `0.5, 0.75, 1` | Share of Assassinate's multiplier a pet's first bite gets at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2` | Assassinate's damage multiplier the bites borrow. |
| `maxRememberedBites` | `4096` | Pet and mob pairs remembered as already bitten before the record is cleared. |

### Pack Swap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/2-pack-swap.c47092b7f222-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/2-pack-swap.d7c058623a55-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Swap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/2-pack-swap-pack.b4ce2d6f6301-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Swap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/2-pack-swap-plain.1b338feb867b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

Sneak and press swap hands while you have no decoy standing to trade places with your nearest pet. The pet appears where you stood.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Reach in blocks of the pet you can swap with at levels 1, 2 and 3. |

### Den Meal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Den Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/3-den-meal.34a8ad1e7fe4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Den Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/3-den-meal.b8ae994d1f2e-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Den Meal, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/3-den-meal-pack.481ca4f1d48f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Den Meal, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/3-den-meal-plain.b77f6e5a64c9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each kill you make while sneaking heals every hurt pet near you by a little health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Reach in blocks for the pets healed at levels 1, 2 and 3. |
| `healByLevel` | `4, 6, 8` | Health given to each pet at levels 1, 2 and 3; 2 is one heart. |
| `maxPets` | `8` | Most pets healed per kill. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Stealth leading TragOul makes the **Sanguine Shade**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#stealth)

[← Previous](/adapt/mutation-abilities/stealth#taming "Wild Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/stealth#unarmed "Iron-Fisted Shade")

### Silent Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/1-silent-harvest.f7cdbe9d687b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/1-silent-harvest.2f4a32485c56-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/1-silent-harvest-pack.fb5db4b612ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/1-silent-harvest-plain.0c8458007aac-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a melee hit on a mob that cannot see you (you sneak while it looks away, or you are invisible) kills it, or it dies right after, a Skeletal Servant (a skeleton that fights for you) rises where it fell for a while, with no bones needed. Only a few of these stand at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantMillisByLevel` | `10000, 20000, 30000` | How long the risen servant stays at levels 1, 2 and 3, in milliseconds. |
| `maxServantsByLevel` | `1, 2, 3` | Most servants this ability keeps risen at once at levels 1, 2 and 3. |
| `strikeMillis` | `1000` | How recent the unseen hit must be when the mob dies, in milliseconds. |
| `maxTracked` | `4096` | Struck mobs tracked at once before the record is cleared. |

### Umbral Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Umbral Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/2-umbral-blood.e915bb0c38cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Umbral Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/2-umbral-blood.bd022adf6a3a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Umbral Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/2-umbral-blood-pack.e2242f274672-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Umbral Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/2-umbral-blood-pack.8f9f365552ab-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Umbral Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/2-umbral-blood-plain.f1e7d1ba3361-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Umbral Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/2-umbral-blood-plain.85f36e7b0a02-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Crimson Tide, each kill you make while sneaking stores some blood in its reservoir (spare health that Trag'oul abilities costing health spend first), up to the reservoir's size.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsByLevel` | `1, 1.5, 2` | Hearts of blood stored per crouched kill at levels 1, 2 and 3. |

### Plague Smoke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/3-plague-smoke.463069d70480-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plague Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/3-plague-smoke.90aa7388c326-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Plague Smoke, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/3-plague-smoke-pack.f250f48f311e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Plague Smoke, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/3-plague-smoke-pack.8417b64581c6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Plague Smoke, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/3-plague-smoke-plain.bbf367b94eb3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Plague Smoke, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/3-plague-smoke-plain.8b7a3ec6a78e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Your Smoke Pellet cloud carries a plague: every mob inside catches Wither, or the Poison a mob in it already carries, once per pellet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadMillisByLevel` | `4000, 6000, 8000` | How long the plague lasts at levels 1, 2 and 3, in milliseconds. |
| `maxTargets` | `32` | Most creatures checked on each pulse. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Stealth leading Unarmed makes the **Iron-Fisted Shade**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#stealth)

[← Previous](/adapt/mutation-abilities/stealth#tragoul "Sanguine Shade") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#agility "Fleet Duelist")

### Silent Chokehold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Chokehold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/1-silent-chokehold.814c8ba94621-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Chokehold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/1-silent-chokehold.90efc0caf492-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Chokehold, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/1-silent-chokehold-pack.e75d355efe00-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Chokehold, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/1-silent-chokehold-plain.062401fb7870-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a punch with an empty main hand on a target that cannot see you (you sneak while it looks away, or you are invisible) deals bonus damage based on your attack damage. If you were invisible and still sneak, your invisibility returns right after the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fistShareByLevel` | `0.5, 0.75, 1` | Share of your fist damage the chokehold multiplies at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2` | Assassinate's damage multiplier the chokehold borrows. |

### Swinging Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swinging Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/2-swinging-decoy.53e338b5ed82-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swinging Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/2-swinging-decoy.aab6219df742-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Swinging Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/2-swinging-decoy-pack.452f95d193c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Swinging Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/2-swinging-decoy-pack.abf83b20c23a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Swinging Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/2-swinging-decoy-plain.17b453bc3a2d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Swinging Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/2-swinging-decoy-plain.51609e136bd3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Keep tools out of your main hand to let your Phantom Decoy punch back when a mob hits it. Each counter deals a share of your attack damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fistShareByLevel` | `0.25, 0.4, 0.5` | Share of your fist damage dealt back at levels 1, 2 and 3. |

### Quiet Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/3-quiet-recovery.f879939444d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/3-quiet-recovery.919c3f3b2cd3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiet Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/3-quiet-recovery-pack.09833e7b27b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quiet Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/3-quiet-recovery-pack.33df52e0b27e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiet Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/3-quiet-recovery-plain.6bb62575a824-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quiet Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/3-quiet-recovery-plain.279d85da4f3d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each melee kill you make while sneaking with an empty main hand restores some hunger and saturation and gives you a short Regeneration, as Second Wind does. It also adds a few seconds to any Invisibility you have, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `invisibilityMillisByLevel` | `3500, 5000, 8000` | Invisibility added per crouched bare hand kill at levels 1, 2 and 3, in milliseconds. |
| `maxInvisibilityTicks` | `1200` | Longest Invisibility the stretch can reach, in ticks. |
| `secondWindFood` | `2` | Hunger points the Second Wind gives back. |
| `secondWindSaturation` | `1.5` | Saturation the Second Wind gives back. |
| `secondWindRegenTicks` | `60` | Regeneration the Second Wind gives, in ticks. |

## Fuel

An upgrade that overcharges with Stealth's Fuel takes your cover and 2 points of hunger (you are revealed). The settings are in `adaptations/adapt/stealth/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `revealMillis` | `5000` | How long you glow after spending your cover, in milliseconds. |
| `huntRadius` | `32` | Reach in blocks within which a mob targeting you breaks your cover. |
| `hunger` | `2` | Hunger points taken per use. |

## See also

[← Seaborne](/adapt/mutation-abilities/seaborne) · [All mutations](/adapt/mutation-abilities) · [Swords →](/adapt/mutation-abilities/swords)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Stealth upgrades](/adapt/upgrades/stealth). Skill: [Stealth](/adapt/29-skill-stealth).
