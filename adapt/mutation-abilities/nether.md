---
title: "Mutation Abilities - Nether"
description: "The abilities of every mutation Nether leads"
published: true
date: 2026-12-23T15:41:00.857Z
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

**Brimstone Dash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimstone Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash.766f739dcf24-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brimstone Dash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-brimstone-dash.d9bcb1a383ec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Cinder Wake**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cinder Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake.71fa3898b804-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cinder Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-cinder-wake.3df6aac788b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Thermals**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thermals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals.652425ff1db3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thermals" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-thermals.db155bb58cde-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Blaze Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blaze Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-blaze-stride.b90584c6a9e4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are on fire or standing on a magma block, you sprint faster. Each fire, lava or magma hit that is cancelled before it hurts you, such as by Hellwalker's fire immunity, adds a point of armor, up to a cap, until a few seconds pass without one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `topSpeedBonus` | `0.33` | Speed bonus while you sprint hot, as a share of base speed; Wind Up's top bonus at its top level. |
| `speedTicks` | `30` | How long one speed refresh lasts, in ticks. |
| `refreshMillis` | `1000` | Shortest time between speed refreshes, in milliseconds. |
| `maxArmorByLevel` | `2, 4, 6` | Most armor plates, at levels 1, 2 and 3. |
| `plateMillis` | `5000` | How long plates last after the last burn turned away, in milliseconds. |

### Skull Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-skull-launch.001dbab165cc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 25 s, 20 s, 15 s at levels 1, 2 and 3.

While you are in midair, look steeply down and throw a wither skull with Wither King (right-click with a wither skeleton skull): instead of flying, it bursts under you and flings you forward the way you face. Your fall distance resets with the launch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `6, 8, 10` | Rough launch distance in blocks, at levels 1, 2 and 3. |
| `lift` | `0.45` | Upward speed the launch adds. |
| `minimumPitch` | `45` | How far down you must look, in degrees, for the throw to count as at the ground. |

### Fungus Runner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-fungus-runner.61c6d2b7a5a1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: after you eat a Nether plant with Crimson Feast (right-click a fungus, roots, sprouts or vines to eat it), for a while sprinting costs no hunger, and you sprint faster on netherrack, basalt, soul sand and soul soil.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 60000, 90000` | How long the meal lasts, in milliseconds, at levels 1, 2 and 3. |
| `strideSpeed` | `0.2` | Speed bonus while sprinting on netherrack, basalt and soul ground, as a share of base speed. |

## Architect {#architect .pt-4 .pt-md-0}

Nether leading Architect makes the **Stonewrought Ashwalker**. [Swap lead to Architect](/adapt/mutation-abilities/architect#nether)

[← Previous](/adapt/mutation-abilities/nether#agility "Fleet Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#axes "Cleaving Ashwalker")

**Lava Casting**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Casting" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting.c118a369228b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Casting" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-lava-casting.d805e1447674-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Cooling Field**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cooling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field.8fc0ac8d0175-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cooling Field" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-cooling-field.1fbf86ba9072-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hellroad**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellroad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad.0d2beddc06ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellroad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-hellroad.ec0e1d73b7f5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Brickfired Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brickfired Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-brickfired-quarry.bddaba33a5c2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you mine netherrack, basalt or blackstone, the block can drop already dressed: netherrack as nether bricks, basalt as polished basalt and blackstone as polished blackstone bricks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.4, 0.7, 1` | Share of matching drops that come out dressed, at levels 1, 2 and 3. |

### Soul Road

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-soul-road.439a917bc138-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: sprinting on soul sand or soul soil that a player placed gives you a burst of speed, so a road you lay through the Nether becomes a fast lane.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `soulStriderSpeed` | `0.2` | Soul Strider's speed bonus on soul ground, as a share of base speed. |
| `multiplierByLevel` | `1.25, 1.5, 2` | How much your own soul road multiplies that bonus, at levels 1, 2 and 3. |

### Strider Paver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strider Paver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/3-strider-paver.5cd5c284727b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you ride a strider over lava, the lava just ahead of and beside it turns to basalt, leaving a path others can walk across. The path cannot be mined and melts back into lava after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the path in blocks, at levels 1, 2 and 3. |
| `lead` | `2` | Blocks of path laid ahead of the strider. |
| `pathTicks` | `400` | How long the path stays before it melts back to lava, in ticks. |
| `maxPaved` | `512` | Most path blocks standing at once across the server. |

## Axes {#axes .pt-4 .pt-md-0}

Nether leading Axes makes the **Cleaving Ashwalker**. [Swap lead to Axes](/adapt/mutation-abilities/axes#nether)

[← Previous](/adapt/mutation-abilities/nether#architect "Stonewrought Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#blocking "Shielded Ashwalker")

**Splitting Heat**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat.7d29c86fa5e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-splitting-heat.f86e82a21da7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Brand Cleave**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brand Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave.0424f9c3dc02-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brand Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-brand-cleave.2f67c5c1bc04-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hellfire Axe**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/2-hellfire-axe.a13aec1723a4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Burning Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-burning-cleave.764b45c61221-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are on fire, each axe hit also sets a few other mobs in front of you burning, never players or passive animals. If the target you hit is already burning, it also gains an extra shred stack (lowers its armor), building up with repeated hits and fading a few seconds later.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadByLevel` | `2, 3, 4` | Most mobs in the cone your fire spreads to, at levels 1, 2 and 3. |
| `sunderMultiplierByLevel` | `1.25, 1.5, 2` | How strongly Sunder strips a burning target, at levels 1, 2 and 3; 1 adds nothing. |
| `radius` | `3.5` | Reach of the cone in blocks. |
| `halfArcDegrees` | `45` | Half the cone's width in degrees. |
| `shredPerStack` | `1` | Armor one Sunder layer strips before the multiplier. |
| `toughnessShredRatio` | `0.5` | Toughness stripped per point of armor stripped. |
| `maxStacks` | `4` | Most extra layers one target carries. |
| `sunderTicks` | `100` | How long the extra layers last, in ticks. |

### Ember Lumber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Lumber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/2-ember-lumber.393e73023a3f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you are on fire, logs and wood you break with an axe in your main hand can drop as charcoal instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.667, 1` | Chance each log drop comes out as charcoal, at levels 1, 2 and 3. |

### Ghast Splitter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Splitter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-ghast-splitter.12849aead09f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Swing an axe (left-click) while a ghast fireball is close to you to destroy it in midair, so it never explodes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `2, 3, 4` | How close the fireball must be to split, in blocks, at levels 1, 2 and 3. |

## Blocking {#blocking .pt-4 .pt-md-0}

Nether leading Blocking makes the **Shielded Ashwalker**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#nether)

[← Previous](/adapt/mutation-abilities/nether#axes "Cleaving Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#brewing "Distilled Ashwalker")

**Heat Sink**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heat Sink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink.8095d92d4fd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heat Sink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-heat-sink.098c0f76971a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Molten Wall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Molten Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall.925318778187-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Molten Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-molten-wall.b463a42d4d3c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Scorched Rim**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scorched Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim.cd752d9f80f5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scorched Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-scorched-rim.f1608d38a069-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Lava Plow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Plow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-lava-plow.fe07d9739569-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s.

Raise your shield while you stride across lava with Hellwalker (moving on lava pushes you across it) to push a wave ahead of you that sets mobs in front of you burning and throws them back. Each wave that hits costs a hunger point (half a drumstick).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `waveByLevel` | `1, 2, 3` | Length of the wave ahead of you in blocks, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `40, 60, 80` | How long struck mobs burn, in ticks, at levels 1, 2 and 3. |
| `halfWidth` | `1.5` | Half the wave's width in blocks. |
| `knockback` | `0.9` | Speed the wave throws mobs back with. |
| `lift` | `0.35` | Upward speed the wave adds. |
| `foodCost` | `1` | Hunger each wave costs. |

### Ghast Shelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Shelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-ghast-shelter.0484029421a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you raise your shield, players standing behind you take less damage from ghast fireballs and other explosions.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardShareByLevel` | `0.5, 0.75, 1` | Share of your Ghast Ward the players behind you get, at levels 1, 2 and 3. |
| `rangeByLevel` | `4, 6, 8` | How far behind you the cover reaches, in blocks, at levels 1, 2 and 3. |

### Heat Tempered

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heat Tempered" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-heat-tempered.1755ff2c212d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1.5 s.

Passive: when a fiery hit lands while your shield is raised (a fireball, a burning arrow or attacker, or a Fire Aspect weapon), you gain a little food and Regeneration, and your shield regains some durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `4, 6, 8` | Shield durability restored per blocked fire hit, at levels 1, 2 and 3. |
| `foodRestore` | `1` | Hunger a blocked fire hit restores. |
| `saturationRestore` | `0.6` | Saturation a blocked fire hit restores. |
| `regenTicks` | `40` | Regeneration a blocked fire hit gives, in ticks. |

## Brewing {#brewing .pt-4 .pt-md-0}

Nether leading Brewing makes the **Distilled Ashwalker**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#nether)

[← Previous](/adapt/mutation-abilities/nether#blocking "Shielded Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#chronos "Timeless Ashwalker")

**Sulphur Pool**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sulphur Pool" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool.42d5058beeb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sulphur Pool" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-sulphur-pool.7cbc43c6cc3e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Burning Draught**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught.9c94a42445fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burning Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-burning-draught.76558a132700-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Brimstone Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimstone Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/1-brimstone-flask.a47bd87d7eb2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: a splash potion you throw leaves a ring of harmless soul fire where it lands for a few seconds. Each mob or player that enters the ring gets the potion's effects once more for part of their time, but harmful effects never touch you. Only your newest ring burns.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after a ring at levels 1, 2 and 3, in milliseconds. |
| `radiusAtFirstLevel` | `2` | Ring radius at level 1, in blocks. |
| `radiusAtTopLevel` | `3.5` | Ring radius at the top level, in blocks. |
| `durationShareAtFirstLevel` | `0.5` | Share of each lasting effect's duration the ring gives at level 1. |
| `durationShareAtTopLevel` | `1` | Share of each lasting effect's duration the ring gives at the top level. |
| `ringTicks` | `80` | How long a ring burns, in ticks. |
| `pulseTicks` | `10` | Ticks between two checks of who stands in the ring. |
| `maxTargetsPerPulse` | `12` | Most creatures one check of the ring reaches. |

### Skull Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/2-skull-flask.3572e24fbc13-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Hold a lingering potion in your off hand and throw a wither skull with Wither King (right-click with a wither skeleton skull) to use the potion: where the skull hits, a cloud gives its effects to everything inside for a few seconds. Harmful effects reach only others, helpful ones only you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 2.5, 3` | Radius of the cloud in blocks, at levels 1, 2 and 3. |
| `durationShareByLevel` | `0.5, 0.75, 1` | Share of the potion's effect length the cloud gives, at levels 1, 2 and 3. |
| `cloudTicks` | `60` | How long the cloud keeps dosing newcomers, in ticks. |

### Piglin Apothecary

<div class="adapt-demo">
<video aria-label="First-person demonstration of Piglin Apothecary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-piglin-apothecary.d32f8c42e89a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a piglin near you finishes a barter, it can add a ghast tear, magma cream or blaze powder to what it hands over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance a credited barter adds a brewing ingredient, at levels 1, 2 and 3. |

## Chronos {#chronos .pt-4 .pt-md-0}

Nether leading Chronos makes the **Timeless Ashwalker**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#nether)

[← Previous](/adapt/mutation-abilities/nether#brewing "Distilled Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#crafting "Forged Ashwalker")

**Quickened Flame**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickened Flame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame.562998bf1627-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quickened Flame" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-quickened-flame.ded429acc46d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Borrowed Heat**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat.da90cf4a57eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Borrowed Heat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-borrowed-heat.82f0ade66aae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Withering Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour.63eba959cc81-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Withering Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour.4426ca403b6b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: where a wither skull you throw with Wither King (right-click with a wither skeleton skull) hits, it leaves a field that lasts a few seconds. Mobs inside are slowed hard and get Wither, and arrows that fly into it stop in midair. Players are not affected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fieldTicksByLevel` | `40, 60, 60` | How long the field lasts, in ticks, at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 2.5, 3` | Radius of the field in blocks, at levels 1, 2 and 3. |
| `slownessAmplifier` | `2` | Slowness strength inside the field, 0 for Slowness I. |
| `witherTicks` | `40` | Wither length each pulse refreshes, in ticks. |

### Caught Fireball

<div class="adapt-demo">
<video aria-label="First-person demonstration of Caught Fireball" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-caught-fireball.9cefbc5a781d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Passive: a ghast fireball about to hit you stops in midair for a moment instead, then flies on unless you punch it back first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `frozenTicksByLevel` | `20, 30, 40` | How long the fireball stays frozen, in ticks, at levels 1, 2 and 3. |

### Slow Burn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slow Burn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-slow-burn.1de2a7a646c4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: part of each fire, lava or magma hit on you is delayed and dealt to you a little at a time over the next seconds. Sometimes when fire hurts you or you hit a burning target in melee, some of what you still owe is cleared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `deferredByLevel` | `0.3, 0.4, 0.5` | Share of fire and lava damage deferred, at levels 1, 2 and 3. |
| `paidPerProc` | `2` | Debt each Blaze Leech proc pays off; 2 is one heart. |
| `paidPerPulse` | `1` | Debt taken as damage each payback pulse; 2 is one heart. |
| `paybackTicks` | `40` | Ticks between payback pulses. |

## Crafting {#crafting .pt-4 .pt-md-0}

Nether leading Crafting makes the **Forged Ashwalker**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#nether)

[← Previous](/adapt/mutation-abilities/nether#chronos "Timeless Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#discovery "Wayfaring Ashwalker")

### Brick Mason

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason.807f856599b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brick Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason.efd605610e54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: netherrack you mine drops as a nether brick instead. From level 2, basalt drops as polished basalt, and at level 3, blackstone drops as polished blackstone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chance` | `1` | Chance each Nether stone drop comes out worked. |

### Double Barter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Double Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter.d404ca3acae3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Double Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/2-double-barter.2978bb7d00de-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a piglin near you finishes a barter, it can hand over all of its items a second time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance a credited barter pays its items a second time, at levels 1, 2 and 3. |

### Smelted Wounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smelted Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds.4a51aaa70ef2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smelted Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds.a26bbb75819b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: sometimes when fire, lava or magma hurts you, or you hit a burning target in melee, a few raw iron, gold or copper in your inventory smelt into ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Raw ores smelted per proc, at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Nether leading Discovery makes the **Wayfaring Ashwalker**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#nether)

[← Previous](/adapt/mutation-abilities/nether#crafting "Forged Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#enchanting "Runic Ashwalker")

### Bastion Barter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter.00ac3d2dde66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bastion Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/1-bastion-barter.74ad5927c1b2-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Second slot. No cooldown.

Passive: Nether stone you break (netherrack, basalt, blackstone and their polished forms) now and then turns up a find: usually gold nuggets or quartz, sometimes a pottery sherd or a gold ingot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerFindByLevel` | `200, 150, 100` | One find per this many Nether stone breaks on average, at levels 1, 2 and 3. |
| `rareChance` | `0.15` | Share of finds that are a pottery sherd or a gold ingot. |

### Skull Seek

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Seek" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek.517b8c00773e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Seek" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek.facb2cef7d21-observer.webm" muted loop playsinline controls preload="none"></video>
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

**Soulbrand**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulbrand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand.46a3f7a384c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulbrand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-soulbrand.a1ace5e09e7c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Soul Kindling**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Kindling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling.d7252027ca2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soul Kindling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-soul-kindling.5f0f8d757e85-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Ash Lettering

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Lettering" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-ash-lettering.01d83e91a4cd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 min, 2 min, 90 s at levels 1, 2 and 3.

Passive: when you kill a burning mob while you are on fire or hold a Fire Aspect weapon, it can drop an enchanted book holding the highest enchantment on the gear it wore. Only mobs wearing enchanted gear count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `180000, 120000, 90000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance a burning kill leaves a book, at levels 1, 2 and 3. |

### Kindled Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kindled Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade.25e7ff637772-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kindled Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade.f0abc328c0e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Passive: a melee hit with a Fire Aspect weapon while you are not on fire deals bonus damage, and your melee hits keep that bonus for a few seconds after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `kindledMillisByLevel` | `3000, 4000, 5000` | How long you count as burning after a Fire Aspect hit, in milliseconds, at levels 1, 2 and 3. |

### Bartered Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bartered Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-bartered-lore.d81884576866-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a piglin near you finishes a barter, it can add an enchanted book of Soul Speed or Fire Protection at a random level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.03, 0.05, 0.08` | Chance a credited barter adds an enchanted book, at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Nether leading Excavation makes the **Earthen Ashwalker**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#nether)

[← Previous](/adapt/mutation-abilities/nether#enchanting "Runic Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#golemancy "Clockwork Ashwalker")

### Blasting Skull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blasting Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/1-blasting-skull.df5dcee84211-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when a wither skull you throw with Wither King (right-click with a wither skeleton skull) hits a block, it digs out a 3 by 3 pocket of netherrack and soft ground such as dirt, sand and gravel. The blocks go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Depth of the 3 by 3 pocket in blocks, at levels 1, 2 and 3. |

### Ash Treasure

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Treasure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure.242733254a89-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ash Treasure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure.e02360a39401-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Third slot. Cooldown: 20 s.

Passive: when a ghast fireball explodes near you, the blocks it destroys close to the blast drop straight into your inventory instead of being lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Radius around the blast whose blocks you salvage, at levels 1, 2 and 3. |
| `reach` | `8` | How near the blast you must be to salvage it, in blocks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Nether leading Golemancy makes the **Clockwork Ashwalker**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#nether)

[← Previous](/adapt/mutation-abilities/nether#excavation "Earthen Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#herbalism "Verdant Ashwalker")

**Furnace Heart**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Furnace Heart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart.36b81bd77629-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Furnace Heart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-furnace-heart.174d67e88f51-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Skull Battery**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Battery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery.aaaff1c5af60-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Battery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-skull-battery.e1158cebb498-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Hellforge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge.160d733a3689-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/1-hellforge.bb67cf46ea1e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are on fire, your golems near you take no fire, lava or magma damage, and their hits deal bonus damage and set the target burning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 9, 12` | How near your golems must be, in blocks, at levels 1, 2 and 3. |

### Ember Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/2-ember-mending.253f057ed86d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: sometimes when fire, lava or magma hurts you, or you hit a burning target in melee, your golems near you regain some health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health each nearby golem regains, at levels 1, 2 and 3. |
| `range` | `8` | How near your golems must be, in blocks. |

### Wither Recruit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Recruit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-wither-recruit.8737210869fe-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a wither skeleton you kill can rise again as your servant for a while, holding a stone sword. It attacks the mobs you hit and never targets players, and you can have only one at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.143, 0.2` | Chance a wither skeleton you kill rises for you, at levels 1, 2 and 3. |
| `servantTicks` | `1200` | How long a recruit serves, in ticks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Nether leading Herbalism makes the **Verdant Ashwalker**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#nether)

[← Previous](/adapt/mutation-abilities/nether#golemancy "Clockwork Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#hunter "Feral Ashwalker")

### Fungal Diet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungal Diet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet.7f066bd010e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fungal Diet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet.c5f496094582-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each Nether plant you eat with Crimson Feast (right-click a fungus, roots, sprouts or vines to eat it) gives you extra food and Fire Resistance for a few seconds, in any world.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireResistTicksByLevel` | `100, 160, 200` | Fire Resistance each plant gives, in ticks, at levels 1, 2 and 3. |

### Fungus Rein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Rein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein.8032d96df091-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fungus Rein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein.b2058f4291d1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s.

Passive: while you ride a strider and carry warped fungus, the strider eats one from your inventory for a burst of speed lasting a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burstTicksByLevel` | `80, 120, 160` | How long the burst lasts, in ticks, at levels 1, 2 and 3. |
| `speedBonus` | `0.6` | Speed bonus of the burst, as a share of the strider's speed. |

### Leech Feast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leech Feast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast.5f4c46b67c2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Leech Feast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast.ddd8568b4a7d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: sometimes when fire, lava or magma hurts you, or you hit a burning target in melee, you gain a hunger point or two (half a drumstick each).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `hippoShareByLevel` | `0.5, 0.75, 1` | Share of Herbalist's Hippo's bonus each feed adds, at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

Nether leading Hunter makes the **Feral Ashwalker**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#nether)

[← Previous](/adapt/mutation-abilities/nether#herbalism "Verdant Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#kinetics "Kinetic Ashwalker")

**Kindled Ramp**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kindled Ramp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp.9c0521594ce4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Kindled Ramp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-kindled-ramp.4c50c218f07e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hunting Skull**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunting Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull.6de0ce4a575d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunting Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-hunting-skull.cb512ea0d3dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Firebrand Quarry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Firebrand Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry.cc8f106aac9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Firebrand Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-firebrand-quarry.acc16d56c68a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Trailing Skull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trailing Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-trailing-skull.504f43fd8e75-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a wither skull you throw with Wither King (right-click with a wither skeleton skull) homes in on the last mob you left at half health or lower, if it is close enough. Mobs your skulls kill can drop trophies such as bones, leather or gunpowder, and some drop their head.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seekRangeByLevel` | `16, 24, 32` | How far the trailed creature may be for the skull to seek it, in blocks, at levels 1, 2 and 3. |
| `trophyChanceByLevel` | `0.5, 0.75, 1` | Chance a skull kill drops trophies, at levels 1, 2 and 3. |
| `trailMillis` | `30000` | How long a wounded creature stays trailed, in milliseconds. |
| `turn` | `0.3` | How sharply the skull turns each step, from 0 to 1. |
| `seekTicks` | `60` | How long the skull keeps seeking, in ticks. |

### Lucky Barter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucky Barter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/2-lucky-barter.07c61a8e4bcf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a piglin near you finishes a barter, it can hand over one of its item stacks a second time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance a credited barter adds one more of an item it paid, at levels 1, 2 and 3. |

### Blast Adrenaline

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Adrenaline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-blast-adrenaline.c4eea2f27fc7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a ghast fireball or other explosion hurts you, for a few seconds your hits deal bonus damage as if you were badly wounded. If your health is already that low, it adds nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthFloorByLevel` | `0.75, 0.5, 0.25` | Health share Adrenaline acts as if you were at, at levels 1, 2 and 3. |
| `rushMillisByLevel` | `4000, 5000, 6000` | How long the rush lasts, in milliseconds, at levels 1, 2 and 3. |
| `damageWithoutAdrenaline` | `0.2` | Adrenaline's top damage bonus used when you have not learned Adrenaline. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Nether leading Kinetics makes the **Kinetic Ashwalker**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#nether)

[← Previous](/adapt/mutation-abilities/nether#hunter "Feral Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#pickaxes "Deep Ashwalker")

### Lava Skater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Skater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater.57afb27c901a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Skater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater.9499ea1015a8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s.

Passive: while you stride across lava with Hellwalker (moving on lava pushes you across it), sprinting skates you along at close to sprint speed, and jumping bounces you up off the lava.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sprintShareByLevel` | `0.7, 0.85, 1` | Skating speed as a share of sprint speed, at levels 1, 2 and 3. |
| `bounceBlocksByLevel` | `2, 3, 4` | Height of a bounce off lava in blocks, at levels 1, 2 and 3. |

### Ghast Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch.644c0d8e515a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghast Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch.1000363f6ce7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a ghast fireball or explosion that hurts you throws you the way you are looking instead of knocking you back. The landing after it does no fall damage, up to a set height.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `4, 6, 8` | Rough launch distance in blocks, at levels 1, 2 and 3. |
| `speedPerBlock` | `0.18` | Launch speed per block of distance. |
| `lift` | `0.35` | Upward speed the launch adds. |
| `safeFallByLevel` | `10, 15, 20` | Longest fall after a launch that does no damage, in blocks, at levels 1, 2 and 3. |

### Strider Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strider Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/3-strider-charge.ace2badedc04-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you ride a strider, your spear hits deal extra damage the faster the strider moves, plus bonus fire damage, and set the target burning.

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
</div>

First slot. No cooldown.

Passive: while you are on fire, iron, gold and copper ore you mine can drop ingots instead of raw ore. At the top level, ancient debris drops as netherite scrap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `smeltedByLevel` | `0.5, 0.75, 1` | Share of raw ore drops smelted while you burn, at levels 1, 2 and 3. |
| `debrisFromLevel` | `3` | First level at which ancient debris comes out as netherite scrap. |

### Skull Blast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Blast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/2-skull-blast.43057e14d815-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when a wither skull you throw with Wither King (right-click with a wither skeleton skull) hits a block, it breaks the stone, Nether stone and iron, gold or copper ore around that spot. The blocks go to your inventory, with the ore smelted into ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Radius of the blast in blocks, at levels 1, 2 and 3. |

### Brimstone Skin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimstone Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin.3a2ebc844b03-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brimstone Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin.b8c428387409-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each netherrack, basalt or blackstone block you break adds a stack, and every few stacks raise your Resistance by a level, up to a cap. Stacks fade a few seconds after your last break.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `6, 4, 3` | Nether stone breaks per stack, at levels 1, 2 and 3. |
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
</div>

First slot. No cooldown.

Passive: while you are on fire, arrows you shoot fly burning and set the mob or player they hit burning. From level 2, each such hit also gives you a little food and Regeneration, at most once every few seconds.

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
<video aria-label="Third-person demonstration of Sighted Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull.d97e9cdc9b63-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Third slot. No cooldown.

Passive: each time Wither damage on you is cancelled, such as by Wither King's Wither resistance, your next few arrows are charged. A charged arrow gives the mob or player it hits Wither for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `1, 2, 3` | Arrows charged each time, at levels 1, 2 and 3. |
| `witherTicks` | `60` | How long a charged arrow withers its target, in ticks. |

## Rift {#rift .pt-4 .pt-md-0}

Nether leading Rift makes the **Rifted Ashwalker**. [Swap lead to Rift](/adapt/mutation-abilities/rift#nether)

[← Previous](/adapt/mutation-abilities/nether#ranged "Far-Sighted Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#seaborne "Tidal Ashwalker")

### Ashen Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ashen Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return.c9802704432a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ashen Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return.c01b732aa135-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Passive: when lava hurts you after a fall into it, or would leave your health low, and you carry an ender pearl, the pearl is used and you blink back to the last solid block you stood on, with the fire put out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthBelowByLevel` | `3, 4, 5` | Health the lava must drop you below to blink, at levels 1, 2 and 3. |
| `fallBlocks` | `4` | Fall in blocks that counts as falling into the lava, which blinks you at any health. |

### Warped Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warped Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step.9e45c41b7365-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warped Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step.04c8b2654cdc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Eat a warped fungus with Crimson Feast (right-click it) to blink forward the way you face, to the farthest safe spot on solid ground before a wall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `8, 12, 16` | Longest blink in blocks, at levels 1, 2 and 3. |

### Strider Gate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strider Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate.4fe18862243e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Strider Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/3-strider-gate.dda3a2ae979e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a teleport, such as a Rift Gate jump (a gate item that returns you to a bound spot), moves you while you ride a strider, the strider is taken along and you land back in its saddle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryRangeByLevel` | `64, 128, 256` | Longest jump the strider is carried on, in blocks, at levels 1, 2 and 3. |
| `minimumJump` | `4` | Shortest teleport that counts as a gate jump, in blocks. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Nether leading Seaborne makes the **Tidal Ashwalker**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#nether)

[← Previous](/adapt/mutation-abilities/nether#rift "Rifted Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#stealth "Silent Ashwalker")

### Steam Walker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steam Walker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker.3c112a380b99-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steam Walker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/1-steam-walker.e3e071727c48-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Second slot. No cooldown.

Passive: while you are wet (in water or rain) and not on fire, your melee hits deal bonus damage and set the target burning for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of Magma Skin's bonus damage a wet hit deals, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `20, 40, 60` | How long a scalded target burns, in ticks, at levels 1, 2 and 3. |

### Hot Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring.f0af82dff78d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hot Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring.9cf452a2c24f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

Passive: while you move through water with magma blocks or lava close below or beside you, every few seconds you heal a little, gain some food and get Regeneration.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health restored each time, at levels 1, 2 and 3. |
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
</div>

First slot. Cooldown: 6 s, 4 s, 3 s at levels 1, 2 and 3.

Passive: while fire, lava or magma is burning you, you leave a smoke cloud where you stand every few seconds. Mobs inside a cloud lose track of you and cannot target you until it clears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `2000, 2000, 3000` | How long each cloud lasts, in milliseconds, at levels 1, 2 and 3. |
| `radius` | `3` | Radius of a cloud in blocks. |

### Gilded Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gilded Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow.ed7b66167ae9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gilded Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow.f7bc54cff532-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: piglins do not target you while you sneak, and at the top level not at all. Piglin Broker's bonus (extra items from piglin barters near you) also reaches piglins farther away. Piglin brutes are not affected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `alwaysFromLevel` | `3` | First level at which piglins ignore you even when you are not sneaking. |
| `extraBrokerRangeByLevel` | `4, 6, 8` | Blocks added to Piglin Broker's range for crediting your barters, at levels 1, 2 and 3. |

### Ash Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover.d1cef211218d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ash Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/3-ash-cover.5dcc814c6fc6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when a ghast fireball hits you and you survive, ghasts and blazes stop targeting you and cannot target you again for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coverMillisByLevel` | `2000, 3000, 4000` | How long ghasts and blazes lose sight of you, in milliseconds, at levels 1, 2 and 3. |
| `loseSightRange` | `48` | How far away ghasts and blazes already after you drop you, in blocks. |

## Swords {#swords .pt-4 .pt-md-0}

Nether leading Swords makes the **Bladed Ashwalker**. [Swap lead to Swords](/adapt/mutation-abilities/swords#nether)

[← Previous](/adapt/mutation-abilities/nether#stealth "Silent Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#taming "Wild Ashwalker")

### Ember Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed.c1dbdd4b2965-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed.f451a1943fde-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are on fire, a sword hit makes the target bleed (takes small damage in quick pulses) for a moment. Each pulse sets it burning and can feed you a little food and Regeneration. A new bleed can start only every few seconds.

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

### Skull Opener

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Opener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener.2c15b823b902-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Opener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener.def220524702-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a wither skull you throw with Wither King (right-click with a wither skeleton skull) hits a mob, the mob cannot regain health for a few seconds. Your next sword hit on it in that time deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How long a struck mob stays open, in milliseconds, at levels 1, 2 and 3. |
| `openedHitMultiplier` | `1.5` | Damage multiplier of the follow-up sword hit. |

### Hot Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow.790555f7ccff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hot Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow.f04abe2dfec6-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

First slot. No cooldown.

Passive: your pets near you take no fire, lava or magma damage, and their melee hits can set the target burning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 9, 12` | How near your pets must be, in blocks, at levels 1, 2 and 3. |
| `igniteChanceByLevel` | `0.3, 0.6, 1` | Chance a pet's bite sets the target alight, at levels 1, 2 and 3. |

### Lava Leash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash.01e4c47e0348-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash.da2f86df8528-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

Passive: while you stride across lava with Hellwalker (moving on lava pushes you across it), a few of your pets close to you are pulled along after you and take no fire or lava damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 3` | Most pets carried, at levels 1, 2 and 3. |
| `range` | `4` | How near your pets must be, in blocks. |
| `leashMillis` | `2000` | How long a carried pet stays safe from the lava after the last step, in milliseconds. |
| `pull` | `0.4` | Speed pulling a pet toward you. |
| `lift` | `0.2` | Upward speed that keeps a pet on the lava surface. |

### Blast Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover.fe5b5d601730-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blast Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover.83f9dfd40a00-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your pets near you take less damage from ghast fireballs and other explosions.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | How near your pets must be, in blocks, at levels 1, 2 and 3. |
| `wardShareByLevel` | `0.5, 0.75, 1` | Share of your Ghast Ward cut your pets get, at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Nether leading TragOul makes the **Sanguine Ashwalker**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#nether)

[← Previous](/adapt/mutation-abilities/nether#taming "Wild Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/nether#unarmed "Iron-Fisted Ashwalker")

### Skull Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/1-skull-siphon.ee518f691473-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: damage from a wither skull you throw with Wither King (right-click with a wither skeleton skull) heals you for a share of it, and any excess fills your blood reservoir (Crimson Tide's store of overhealing). At the top level, a skull kill bursts and damages hostile mobs around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `siphonByLevel` | `0.2, 0.35, 0.5` | Share of skull damage drunk, at levels 1, 2 and 3. |
| `novaFromLevel` | `3` | First level at which a skull kill bursts. |
| `novaRadius` | `4` | Radius of the burst in blocks. |
| `novaHealthShare` | `0.25` | Share of the corpse's max health the burst deals. |
| `novaMaxDamage` | `8` | Most damage one burst deals to each mob. |
| `novaMaxTargets` | `6` | Most mobs one burst hits. |

### Burning Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon.ffc33c86b278-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burning Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon.b5b65dfb9e22-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you are on fire, damage you deal to a mob or player heals you for a share of it, up to a limit each second. This heals on top of Crimson Tide's own healing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraHealingByLevel` | `0.1, 0.2, 0.3` | Healing on top of Soul Siphon's own while you burn, as a share of it, at levels 1, 2 and 3. |

### Hellfire Burial

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Burial" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial.7233189f83b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellfire Burial" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial.b8fb6ecc0c13-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a mob dies from fire, burning or lava within a few blocks of you, it adds blood to your blood reservoir (Crimson Tide's store of overhealing, spent by TragOul abilities before your health).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsByLevel` | `1, 1.5, 2` | Hearts of blood each burned mob stores, at levels 1, 2 and 3. |
| `reach` | `8` | How near the mob must die, in blocks. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Nether leading Unarmed makes the **Iron-Fisted Ashwalker**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#nether)

[← Previous](/adapt/mutation-abilities/nether#tragoul "Sanguine Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#agility "Fleet Delver")

### Banked Embers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Embers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers.cc4c9254485a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Embers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers.70d2143d5736-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you stand in fire or lava, on a magma block or campfire, or are burning, you bank a heat charge every few seconds, up to a cap. Your next punch with an empty main hand spends every charge for bonus damage and sets the target burning.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeMillis` | `2000` | Time between charges while you stand in the heat, in milliseconds. |
| `maxChargesByLevel` | `2, 3, 5` | Most charges banked at once, at levels 1, 2 and 3. |
| `damagePerChargeByLevel` | `2, 2.5, 3` | Fire damage each charge adds to the hit, at levels 1, 2 and 3. |

### Burning Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip.b32a0556a735-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip.51bbd2c55bfd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you are on fire, sneak and punch a mob or player with no tool in either hand (the same input that grabs with Seismic Throw) to set it burning. It then takes fire damage every second while you keep sneaking close to it, for a few seconds at most.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerSecondByLevel` | `1, 2, 3` | Fire damage each second a creature stays held, at levels 1, 2 and 3. |
| `holdMillis` | `6000` | Longest a hold keeps burning, in milliseconds. |
| `holdRange` | `5` | How far the held creature may be before the burn stops, in blocks. |

### Hellfire Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley.3d6d4ade14bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellfire Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley.6562794391e7-observer.webm" muted loop playsinline controls preload="none"></video>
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
