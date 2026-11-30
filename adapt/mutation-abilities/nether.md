---
title: "Mutation Abilities - Nether"
description: "The abilities of every mutation Nether leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Nether leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Nether is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/nether/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/nether/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Nether leading Agility makes the Fleet Ashwalker.

### Blaze Stride

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blaze Stride" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/1-blaze-stride.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you burn or stand on magma, sprinting runs at Wind Up's top speed at once. Each burn that fire protection turns away plates you with one point of armor.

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
<video aria-label="First-person demonstration of Skull Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/2-skull-launch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 25 s, 20 s, 15 s at levels 1, 2 and 3.

A wither skull thrown at the ground while you are in the air bursts under you and throws you along your look like an Air Dash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `6, 8, 10` | Rough launch distance in blocks, at levels 1, 2 and 3. |
| `lift` | `0.45` | Upward speed the launch adds. |
| `minimumPitch` | `45` | How far down you must look, in degrees, for the throw to count as at the ground. |

### Fungus Runner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Runner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-agility/3-fungus-runner.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A meal from Crimson Feast fills your legs. For a while after, sprinting in the Nether costs no hunger, and you run fast on netherrack and basalt as on soul sand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 60000, 90000` | How long the meal lasts, in milliseconds, at levels 1, 2 and 3. |
| `strideSpeed` | `0.2` | Speed bonus while sprinting on netherrack, basalt and soul ground, as a share of base speed. |

## Architect

Nether leading Architect makes the Stonewrought Ashwalker.

### Brickfired Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brickfired Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/1-brickfired-quarry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Nether stone you mine in the Nether can drop already dressed: netherrack as nether bricks, basalt as polished basalt, blackstone as polished blackstone bricks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.4, 0.7, 1` | Share of matching drops that come out dressed, at levels 1, 2 and 3. |

### Soul Road

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Road" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-architect/2-soul-road.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Soul sand and soul soil laid by players carry you faster when you sprint, so a road you lay through the Nether becomes a fast lane.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `soulStriderSpeed` | `0.2` | Soul Strider's speed bonus on soul ground, as a share of base speed. |
| `multiplierByLevel` | `1.25, 1.5, 2` | How much your own soul road multiplies that bonus, at levels 1, 2 and 3. |

### Strider Paver

Third slot. No cooldown.

While you ride a strider, a basalt path forms under it across lava, so the strider can bring others across. The path melts back after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the path in blocks, at levels 1, 2 and 3. |
| `lead` | `2` | Blocks of path laid ahead of the strider. |
| `pathTicks` | `400` | How long the path stays before it melts back to lava, in ticks. |
| `maxPaved` | `512` | Most path blocks standing at once across the server. |

## Axes

Nether leading Axes makes the Cleaving Ashwalker.

### Burning Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/1-burning-cleave.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Fight on fire and Magma Skin's ignite spreads to the mobs in your axe's cleave cone. Burning targets take an extra layer of Sunder.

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
<video aria-label="First-person demonstration of Ember Lumber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/2-ember-lumber.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you are on fire, logs your axe breaks can drop as charcoal, cooked by the flames on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.667, 1` | Chance each log drop comes out as charcoal, at levels 1, 2 and 3. |

### Ghast Splitter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Splitter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-axes/3-ghast-splitter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Swing your axe at a ghast fireball close to you and it splits in the air, bursting harmlessly short of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `2, 3, 4` | How close the fireball must be to split, in blocks, at levels 1, 2 and 3. |

## Blocking

Nether leading Blocking makes the Shielded Ashwalker.

### Lava Plow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Plow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/1-lava-plow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s.

Stride across lava with your shield raised and it pushes a wave ahead of you that sets mobs burning and throws them back. Each wave costs a little hunger.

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
<video aria-label="First-person demonstration of Ghast Shelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/2-ghast-shelter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you block, Ghast Ward also covers the players behind you, at part of its strength.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardShareByLevel` | `0.5, 0.75, 1` | Share of your Ghast Ward the players behind you get, at levels 1, 2 and 3. |
| `rangeByLevel` | `4, 6, 8` | How far behind you the cover reaches, in blocks, at levels 1, 2 and 3. |

### Heat Tempered

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heat Tempered" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-blocking/3-heat-tempered.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1.5 s.

Blocking a fire hit or a blaze shot feeds you as Blaze Leech does and repairs your shield a little.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `4, 6, 8` | Shield durability restored per blocked fire hit, at levels 1, 2 and 3. |
| `foodRestore` | `1` | Hunger a blocked fire hit restores. |
| `saturationRestore` | `0.6` | Saturation a blocked fire hit restores. |
| `regenTicks` | `40` | Regeneration a blocked fire hit gives, in ticks. |

## Brewing

Nether leading Brewing makes the Distilled Ashwalker.

### Brimstone Flask

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Your thrown splash potions leave a ring of harmless soul fire for 4 s that gives their effects once more to everything that steps in. One ring at a time.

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
<video aria-label="First-person demonstration of Skull Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/2-skull-flask.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A wither skull thrown with a lingering potion in your off hand spends the potion and bursts into a cloud of it where it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 2.5, 3` | Radius of the cloud in blocks, at levels 1, 2 and 3. |
| `durationShareByLevel` | `0.5, 0.75, 1` | Share of the potion's effect length the cloud gives, at levels 1, 2 and 3. |
| `cloudTicks` | `60` | How long the cloud keeps dosing newcomers, in ticks. |

### Piglin Apothecary

<div class="adapt-demo">
<video aria-label="First-person demonstration of Piglin Apothecary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-brewing/3-piglin-apothecary.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Piglin barters credited to you can add a ghast tear, magma cream or blaze powder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance a credited barter adds a brewing ingredient, at levels 1, 2 and 3. |

## Chronos

Nether leading Chronos makes the Timeless Ashwalker.

### Withering Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Withering Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/1-withering-hour.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A wither skull you throw opens a Time Bomb field where it hits. Mobs inside are slowed and withered, and arrows flying in stop dead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fieldTicksByLevel` | `40, 60, 60` | How long the field lasts, in ticks, at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 2.5, 3` | Radius of the field in blocks, at levels 1, 2 and 3. |
| `slownessAmplifier` | `2` | Slowness strength inside the field, 0 for Slowness I. |
| `witherTicks` | `40` | Wither length each pulse refreshes, in ticks. |

### Caught Fireball

<div class="adapt-demo">
<video aria-label="First-person demonstration of Caught Fireball" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/2-caught-fireball.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

A ghast fireball that would hit you stops in the air for a moment, as if caught in a Stasis Field, giving you time to punch it back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `frozenTicksByLevel` | `20, 30, 40` | How long the fireball stays frozen, in ticks, at levels 1, 2 and 3. |

### Slow Burn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slow Burn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-chronos/3-slow-burn.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Part of the fire and lava damage you take is deferred and paid back a little at a time. Each Blaze Leech moment pays off one heart of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `deferredByLevel` | `0.3, 0.4, 0.5` | Share of fire and lava damage deferred, at levels 1, 2 and 3. |
| `paidPerProc` | `2` | Debt each Blaze Leech proc pays off; 2 is one heart. |
| `paidPerPulse` | `1` | Debt taken as damage each payback pulse; 2 is one heart. |
| `paybackTicks` | `40` | Ticks between payback pulses. |

## Crafting

Nether leading Crafting makes the Forged Ashwalker.

### Brick Mason

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/1-brick-mason.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Nether stone you mine comes out already worked: netherrack as nether bricks, then basalt as polished basalt, then blackstone as polished blackstone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chance` | `1` | Chance each Nether stone drop comes out worked. |

### Double Barter

Second slot. No cooldown.

Piglin barters credited to you can hand over their items twice.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance a credited barter pays its items a second time, at levels 1, 2 and 3. |

### Smelted Wounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smelted Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-crafting/3-smelted-wounds.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Blaze Leech would feed you, as fire hurts you or you strike a burning target, the heat smelts a few raw ores in your inventory into ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Raw ores smelted per proc, at levels 1, 2 and 3. |

## Discovery

Nether leading Discovery makes the Wayfaring Ashwalker.

### Bastion Barter

First slot. No cooldown.

A piglin barter credited to you can pay from a bastion treasure list instead. Explorer's Luck raises the chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.083, 0.111, 0.167` | Chance a credited barter pays bastion treasure instead, at levels 1, 2 and 3. |
| `explorersLuckBoost` | `1.5` | How much Explorer's Luck multiplies the chance when you have learned it. |

### Rubble Finds

Second slot. No cooldown.

Nether stone you break in the Nether can turn up archaeology finds: mostly gold nuggets and quartz, now and then a pottery sherd or a gold ingot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerFindByLevel` | `200, 150, 100` | One find per this many Nether stone breaks on average, at levels 1, 2 and 3. |
| `rareChance` | `0.15` | Share of finds that are a pottery sherd or a gold ingot. |

### Skull Seek

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Seek" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-discovery/3-skull-seek.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A wither skull you throw curves gently toward a creature you studied a moment ago: one you clicked, or the one in your sights.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `5000, 8000, 12000` | How long a study is kept, in milliseconds, at levels 1, 2 and 3. |
| `sightRange` | `32` | How far a creature in your sights counts as studied when you throw, in blocks. |
| `turn` | `0.12` | How sharply the skull turns each step, from 0 to 1. |
| `seekTicks` | `60` | How long the skull keeps turning, in ticks. |

## Enchanting

Nether leading Enchanting makes the Runic Ashwalker.

### Ash Lettering

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Lettering" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/1-ash-lettering.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 min, 2 min, 90 s at levels 1, 2 and 3.

A mob that dies burning while you are on fire or wield Fire Aspect can leave the best enchantment on its gear as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `180000, 120000, 90000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance a burning kill leaves a book, at levels 1, 2 and 3. |

### Kindled Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kindled Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/2-kindled-blade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

A hit with a Fire Aspect weapon makes you count as burning for Magma Skin for a few seconds, so its bonus damage lands without you being on fire.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `kindledMillisByLevel` | `3000, 4000, 5000` | How long you count as burning after a Fire Aspect hit, in milliseconds, at levels 1, 2 and 3. |

### Bartered Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bartered Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-enchanting/3-bartered-lore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Piglin barters credited to you can add an enchanted book of Soul Speed or Fire Protection.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.03, 0.05, 0.08` | Chance a credited barter adds an enchanted book, at levels 1, 2 and 3. |

## Excavation

Nether leading Excavation makes the Earthen Ashwalker.

### Blasting Skull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blasting Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/1-blasting-skull.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A wither skull you throw that hits the ground blasts out a 3 by 3 pocket of soft ground and netherrack, and the drops go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Depth of the 3 by 3 pocket in blocks, at levels 1, 2 and 3. |

### Ash Treasure

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Treasure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/2-ash-treasure.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Nether stone you break in the Nether can turn up Nether finds: gold nuggets, quartz, blaze powder and the odd ancient debris.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.01, 0.02, 0.03` | Chance a break turns up a find, at levels 1, 2 and 3. |
| `debrisChance` | `0.05` | Share of finds that are ancient debris. |

### Crater Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crater Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-excavation/3-crater-salvage.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s.

When a ghast fireball bursts near you, the blocks it knocks loose close to the blast come to you as drops instead of being lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Radius around the blast whose blocks you salvage, at levels 1, 2 and 3. |
| `reach` | `8` | How near the blast you must be to salvage it, in blocks. |

## Golemancy

Nether leading Golemancy makes the Clockwork Ashwalker.

### Hellforge

First slot. No cooldown.

Catch fire and your golems near you burn with you, unharmed: fire and lava cannot hurt them, and their hits ignite and deal your Magma Skin bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 9, 12` | How near your golems must be, in blocks, at levels 1, 2 and 3. |

### Ember Mending

Second slot. No cooldown.

When Blaze Leech would feed you, as fire hurts you or you strike a burning target, your golems near you heal too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health each nearby golem regains, at levels 1, 2 and 3. |
| `range` | `8` | How near your golems must be, in blocks. |

### Wither Recruit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Recruit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-golemancy/3-wither-recruit.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A wither skeleton you kill can rise again as your servant for a minute, sword and all. One recruit at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.143, 0.2` | Chance a wither skeleton you kill rises for you, at levels 1, 2 and 3. |
| `servantTicks` | `1200` | How long a recruit serves, in ticks. |

## Herbalism

Nether leading Herbalism makes the Verdant Ashwalker.

### Fungal Diet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungal Diet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/1-fungal-diet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Nether plants you eat with Crimson Feast count as food for Herbalist's Hippo, and each gives a short Fire Resistance in any world.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireResistTicksByLevel` | `100, 160, 200` | Fire Resistance each plant gives, in ticks, at levels 1, 2 and 3. |

### Fungus Rein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Rein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/2-fungus-rein.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s.

A strider you ride eats a warped fungus from your inventory for a burst of speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burstTicksByLevel` | `80, 120, 160` | How long the burst lasts, in ticks, at levels 1, 2 and 3. |
| `speedBonus` | `0.6` | Speed bonus of the burst, as a share of the strider's speed. |

### Leech Feast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leech Feast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-herbalism/3-leech-feast.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Blaze Leech would feed you, as fire hurts you or you strike a burning target, you also get Herbalist's Hippo's bonus, so a fight in the fire keeps you fed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leechChance` | `0.35` | Chance a fire hit on you, or your hit on a burning target, counts as a Blaze Leech feed. |
| `leechGapMillis` | `1400` | Shortest time between two Blaze Leech feeds, in milliseconds. |
| `hippoShareByLevel` | `0.5, 0.75, 1` | Share of Herbalist's Hippo's bonus each feed adds, at levels 1, 2 and 3. |

## Hunter

Nether leading Hunter makes the Feral Ashwalker.

### Trailing Skull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trailing Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/1-trailing-skull.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A wither skull you throw seeks the creature your Blood Trail follows, one you wounded below half health. A kill with it can drop trophy materials and a head.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seekRangeByLevel` | `16, 24, 32` | How far the trailed creature may be for the skull to seek it, in blocks, at levels 1, 2 and 3. |
| `trophyChanceByLevel` | `0.5, 0.75, 1` | Chance a skull kill drops trophies, at levels 1, 2 and 3. |
| `trailMillis` | `30000` | How long a wounded creature stays trailed, in milliseconds. |
| `turn` | `0.3` | How sharply the skull turns each step, from 0 to 1. |
| `seekTicks` | `60` | How long the skull keeps seeking, in ticks. |

### Lucky Barter

Second slot. No cooldown.

Piglin barters credited to you can pay one more of an item they handed over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance a credited barter adds one more of an item it paid, at levels 1, 2 and 3. |

### Blast Adrenaline

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blast Adrenaline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-hunter/3-blast-adrenaline.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A ghast fireball or explosion that hurts you fills Adrenaline as if you were badly wounded, until the ringing fades.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthFloorByLevel` | `0.75, 0.5, 0.25` | Health share Adrenaline acts as if you were at, at levels 1, 2 and 3. |
| `rushMillisByLevel` | `4000, 5000, 6000` | How long the rush lasts, in milliseconds, at levels 1, 2 and 3. |
| `damageWithoutAdrenaline` | `0.2` | Adrenaline's top damage bonus used when you have not learned Adrenaline. |

## Kinetics

Nether leading Kinetics makes the Kinetic Ashwalker.

### Lava Skater

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Skater" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/1-lava-skater.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s.

Lava Walker carries your sprint: you skate across lava near sprint speed, and jumping off lava bounces you up as Rubber Soul does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sprintShareByLevel` | `0.7, 0.85, 1` | Skating speed as a share of sprint speed, at levels 1, 2 and 3. |
| `bounceBlocksByLevel` | `2, 3, 4` | Height of a bounce off lava in blocks, at levels 1, 2 and 3. |

### Ghast Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/2-ghast-launch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Blasts that Ghast Ward softens throw you as a controlled launch along your look instead of knocking you about, and the landing does not hurt.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `4, 6, 8` | Rough launch distance in blocks, at levels 1, 2 and 3. |
| `speedPerBlock` | `0.18` | Launch speed per block of distance. |
| `lift` | `0.35` | Upward speed the launch adds. |
| `safeFallByLevel` | `10, 15, 20` | Longest fall after a launch that does no damage, in blocks, at levels 1, 2 and 3. |

### Strider Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strider Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-kinetics/3-strider-charge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Spear hits from a strider's back carry its speed as Mounted Shock does, and add fire damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireDamageByLevel` | `1, 2, 3` | Fire damage added to each hit, at levels 1, 2 and 3. |
| `fullSpeed` | `0.3` | Strider speed in blocks per tick that counts as full speed. |
| `speedDamageShare` | `0.5` | Damage added at full strider speed, as a share of the hit. |
| `maxSpeedShare` | `1.5` | Most of full speed counted, so a launched strider cannot multiply a hit without limit. |
| `burnTicks` | `40` | How long a struck target burns, in ticks. |

## Pickaxes

Nether leading Pickaxes makes the Deep Ashwalker.

### Forge Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forge Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/1-forge-hands.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are on fire, ore you mine comes out smelted. At the top level ancient debris comes out as netherite scrap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `smeltedByLevel` | `0.5, 0.75, 1` | Share of raw ore drops smelted while you burn, at levels 1, 2 and 3. |
| `debrisFromLevel` | `3` | First level at which ancient debris comes out as netherite scrap. |

### Skull Blast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Blast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/2-skull-blast.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A wither skull you throw breaks the stone and netherrack around where it hits into your inventory, ore smelted as Autosmelt does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Radius of the blast in blocks, at levels 1, 2 and 3. |

### Brimstone Skin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brimstone Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-pickaxe/3-brimstone-skin.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Breaking Nether stone in the Nether builds Stone Skin's stacking resistance, so a long dig hardens you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `6, 4, 3` | Nether stone breaks per stack, at levels 1, 2 and 3. |
| `tierCapByLevel` | `2, 3, 4` | Most Resistance tiers, at levels 1, 2 and 3; Stone Skin reaches 4 at its top level. |
| `stackDurationMillis` | `6000` | How long stacks last after the last break, in milliseconds. |
| `effectDurationTicks` | `80` | Resistance length each break refreshes, in ticks. |

## Ranged

Nether leading Ranged makes the Far-Sighted Ashwalker.

### Burning Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/1-burning-quiver.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are on fire, your arrows fly burning and set what they hit alight. From level 2, a burning arrow that lands feeds you as Blaze Leech does.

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
<video aria-label="First-person demonstration of Sighted Skull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/2-sighted-skull.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak with a wither skeleton skull in hand to see where a throw would fly, and Force Shot's speed carries into the skull you throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `forceShareByLevel` | `0.5, 0.75, 1` | Share of Force Shot's speed bonus a thrown skull gets, at levels 1, 2 and 3. |
| `forceSpeedBonus` | `1` | Force Shot's speed bonus at its top level, as a share of the skull's speed. |
| `previewBlocks` | `24` | Length of the path preview in blocks. |

### Shrugged Wither

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shrugged Wither" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-ranged/3-shrugged-wither.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Wither Resistance stops Wither on you, your next arrows carry Wither I.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `1, 2, 3` | Arrows charged each time, at levels 1, 2 and 3. |
| `witherTicks` | `60` | How long a charged arrow withers its target, in ticks. |

## Rift

Nether leading Rift makes the Rifted Ashwalker.

### Ashen Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ashen Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/1-ashen-return.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Lava never keeps you: fall into it, or burn low in it, and you blink out to the last solid block you stood on, spending one ender pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthBelowByLevel` | `3, 4, 5` | Health the lava must drop you below to blink, at levels 1, 2 and 3. |
| `fallBlocks` | `4` | Fall in blocks that counts as falling into the lava, which blinks you at any health. |

### Warped Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warped Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-rift/2-warped-step.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Warped fungus you eat with Crimson Feast sends you along your look in a short blink to a safe landing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `8, 12, 16` | Longest blink in blocks, at levels 1, 2 and 3. |

### Strider Gate

Third slot. No cooldown.

A Rift Gate jump you make while riding a strider takes the strider along, and you land back in the saddle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryRangeByLevel` | `64, 128, 256` | Longest jump the strider is carried on, in blocks, at levels 1, 2 and 3. |
| `minimumJump` | `4` | Shortest teleport that counts as a gate jump, in blocks. |

## Seaborne

Nether leading Seaborne makes the Tidal Ashwalker.

### Steam Walker

First slot. Cooldown: 45 s.

Step onto lava while wet and it cools under your feet for a moment, then melts back. Water buckets work in the Nether for you; the water stays still and evaporates after 30 s.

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
<video aria-label="First-person demonstration of Scalding Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/2-scalding-skin.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Soaked through, you count as burning for Magma Skin: your melee hits deal part of its bonus and scald the target without fire touching you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of Magma Skin's bonus damage a wet hit deals, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `20, 40, 60` | How long a scalded target burns, in ticks, at levels 1, 2 and 3. |

### Hot Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-seaborne/3-hot-spring.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

Swimming in water above magma or beside lava feeds you as Blaze Leech does, with Regeneration while you stay in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health restored each time, at levels 1, 2 and 3. |
| `foodRestore` | `1` | Hunger restored each time. |
| `saturationRestore` | `0.6` | Saturation restored each time. |
| `regenTicks` | `100` | Regeneration given each time, in ticks. |

## Stealth

Nether leading Stealth makes the Silent Ashwalker.

### Smoldering Veil

First slot. Cooldown: 6 s, 4 s, 3 s at levels 1, 2 and 3.

While you are on fire you leave a smoke cloud now and then, with no gunpowder spent. Mobs inside it lose track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudMillisByLevel` | `2000, 2000, 3000` | How long each cloud lasts, in milliseconds, at levels 1, 2 and 3. |
| `radius` | `3` | Radius of a cloud in blocks. |

### Gilded Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gilded Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-stealth/2-gilded-shadow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Piglins leave you alone while you sneak, and at the top level always. Piglin Broker also credits you with barters from further away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `alwaysFromLevel` | `3` | First level at which piglins ignore you even when you are not sneaking. |
| `extraBrokerRangeByLevel` | `4, 6, 8` | Blocks added to Piglin Broker's range for crediting your barters, at levels 1, 2 and 3. |

### Ash Cover

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Surviving a ghast fireball throws up ash around you. Ghasts and blazes lose sight of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coverMillisByLevel` | `2000, 3000, 4000` | How long ghasts and blazes lose sight of you, in milliseconds, at levels 1, 2 and 3. |
| `loseSightRange` | `48` | How far away ghasts and blazes already after you drop you, in blocks. |

## Swords

Nether leading Swords makes the Bladed Ashwalker.

### Ember Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/1-ember-bleed.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sword hits while you burn open a Bloody Blade bleed. Its pulses set the target alight and can feed you as Blaze Leech does.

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
<video aria-label="First-person demonstration of Skull Opener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/2-skull-opener.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A wither skull you throw that hits a mob stops it healing, as Witherblade does, and your next sword hit on it within a few seconds cuts deeper.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How long a struck mob stays open, in milliseconds, at levels 1, 2 and 3. |
| `openedHitMultiplier` | `1.5` | Damage multiplier of the follow-up sword hit. |

### Hot Flow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hot Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-swords/3-hot-flow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sword hits while you burn build a Blade Flow that fire damage does not break, and each stack is worth more attack speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `attackSpeedPerStackByLevel` | `0.12, 0.14, 0.16` | Attack speed each stack gives, at levels 1, 2 and 3. |
| `stackCap` | `6` | Most stacks, as Blade Flow allows at its top level. |
| `windowMillis` | `4000` | How long stacks last after the last hit, in milliseconds. |

## Taming

Nether leading Taming makes the Wild Ashwalker.

### Hounds of Hell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hounds of Hell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/1-hounds-of-hell.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While you are in the Nether or on fire, pets near you take no fire, lava or magma damage, and their bites can set targets alight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `6, 9, 12` | How near your pets must be, in blocks, at levels 1, 2 and 3. |
| `igniteChanceByLevel` | `0.3, 0.6, 1` | Chance a pet's bite sets the target alight, at levels 1, 2 and 3. |

### Lava Leash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Leash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/2-lava-leash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

Lava Walker carries your pets with you. Pets close behind follow you across lava without sinking or burning.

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
<video aria-label="First-person demonstration of Blast Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-taming/3-blast-cover.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Ghast Ward spreads over your pets near you, so ghast fireballs and other explosions hurt them less too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | How near your pets must be, in blocks, at levels 1, 2 and 3. |
| `wardShareByLevel` | `0.5, 0.75, 1` | Share of your Ghast Ward cut your pets get, at levels 1, 2 and 3. |

## TragOul

Nether leading TragOul makes the Sanguine Ashwalker.

### Skull Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/1-skull-siphon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A wither skull you throw drinks from what it hits: part of its damage heals you, and what you cannot use goes to your blood reservoir. At the top level, a mob the skull kills bursts in a plague nova.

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
<video aria-label="First-person demonstration of Burning Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/2-burning-siphon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you are on fire, the damage you deal heals you as Soul Siphon does, and more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraHealingByLevel` | `0.1, 0.2, 0.3` | Healing on top of Soul Siphon's own while you burn, as a share of it, at levels 1, 2 and 3. |

### Hellfire Burial

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Burial" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-tragoul/3-hellfire-burial.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mobs that die in lava or fire near you fill your blood reservoir.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsByLevel` | `1, 1.5, 2` | Hearts of blood each burned mob stores, at levels 1, 2 and 3. |
| `reach` | `8` | How near the mob must die, in blocks. |

## Unarmed

Nether leading Unarmed makes the Iron-Fisted Ashwalker.

### Banked Embers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Embers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/1-banked-embers.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Standing in fire or on magma banks heat charges. Your next bare-hand hit spends them all for fire damage and sets the target alight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargeMillis` | `2000` | Time between charges while you stand in the heat, in milliseconds. |
| `maxChargesByLevel` | `2, 3, 5` | Most charges banked at once, at levels 1, 2 and 3. |
| `damagePerChargeByLevel` | `2, 2.5, 3` | Fire damage each charge adds to the hit, at levels 1, 2 and 3. |

### Burning Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/2-burning-grip.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A creature you grab with a sneaking bare-hand hit while you are on fire catches fire and burns for as long as you hold on.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerSecondByLevel` | `1, 2, 3` | Fire damage each second a creature stays held, at levels 1, 2 and 3. |
| `holdMillis` | `6000` | Longest a hold keeps burning, in milliseconds. |
| `holdRange` | `5` | How far the held creature may be before the burn stops, in blocks. |

### Hellfire Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/nether-unarmed/3-hellfire-volley.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A ghast fireball you punch back flies faster and bursts harder.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Nether upgrades](/adapt/upgrades/nether). Skill: [Nether](/adapt/24-skill-nether).
