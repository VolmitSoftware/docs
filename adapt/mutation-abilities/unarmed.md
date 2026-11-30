---
title: "Mutation Abilities - Unarmed"
description: "The abilities of every mutation Unarmed leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Unarmed leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Unarmed is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/unarmed/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/unarmed/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Unarmed leading Agility makes the Fleet Brawler.

### Rebound Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rebound Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/1-rebound-charge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

A Battering Charge hit springs you back off the target, up and away, with no fall damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reboundByLevel` | `2, 2.5, 3` | Blocks you spring back at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Launch speed per block of rebound. |
| `lift` | `0.55` | Upward speed of the rebound. |
| `softLandingMillis` | `3000` | Time after the rebound a fall does no damage, in milliseconds. |

### Grapple Vault

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grapple Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/2-grapple-vault.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Hurl a mob with Grapple while you are in the air and you push off it as if it were a wall, getting a Wall Jump launch in the other direction.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchShareByLevel` | `0.6, 0.8, 1` | Share of a wall launch you get at levels 1, 2 and 3. |
| `wallJumpPush` | `0.8` | Sideways push of a full wall launch. |
| `wallJumpLift` | `0.7` | Upward speed of a full wall launch. |

### Calm Before Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Calm Before Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-agility/3-calm-before-sprint.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When you end Meditation by moving, your first sprint starts with Wind Up already built, once the Meditation built enough absorption.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `windUpByLevel` | `0.4, 0.7, 1` | Share of Wind Up's top speed you start with at levels 1, 2 and 3. |
| `absorptionNeededByLevel` | `3, 2, 1` | Absorption the Meditation must have built at levels 1, 2 and 3. |
| `windUpTop` | `0.3` | Wind Up's top speed bonus, as a share of your walking speed. |
| `sprintTicks` | `60` | Ticks the built speed lasts once you sprint. |
| `primedMillis` | `5000` | Time after Meditation the sprint stays primed, in milliseconds. |

## Architect

Unarmed leading Architect makes the Stonewrought Brawler.

### Boxed In

<div class="adapt-demo">
<video aria-label="First-person demonstration of Boxed In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/1-boxed-in.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

A mob you hurl with Grapple into a wall gets boxed in by blocks from your hotbar. The box holds it for a short time, then the blocks come back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 80` | Ticks the box holds at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for a wall, in ticks. |

### Breach Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/2-breach-charge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s.

A Battering Charge into a wall of placed blocks smashes through it and sends the blocks to your inventory. You can burst out of your own fort.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 4, 5` | Blocks one charge breaks at levels 1, 2 and 3. |
| `depth` | `2` | How many blocks deep past the punched one the charge reaches. |

### Quiet Room

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-architect/3-quiet-room.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Meditation builds absorption faster when blocks you placed close in around you on most sides. A small hut of your own becomes a place to rest between fights.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `speedByLevel` | `1.5, 1.75, 2` | How many times as fast Meditation builds inside at levels 1, 2 and 3. |
| `sidesByLevel` | `4, 4, 3` | Sides, out of four walls and the roof, that must be placed blocks at levels 1, 2 and 3. |
| `reach` | `3` | Blocks away a wall may stand and still close you in. |
| `meditationGain` | `0.5` | Absorption Meditation builds per second on its own, which this multiplies. |

## Axes

Unarmed leading Axes makes the Cleaving Brawler.

### Knuckle Felling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Felling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/1-knuckle-felling.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Punching the base of a natural tree with an empty hand fells it as Timberfall does, a few logs per punch, and the logs land in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsPerPunchByLevel` | `1, 2, 3` | Logs one punch takes at levels 1, 2 and 3. |
| `treeSizeByLevel` | `16, 32, 48` | Most logs a tree may have to be felled at levels 1, 2 and 3. |

### Stolen Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/2-stolen-hatchet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Disarm that knocks an axe loose flings it straight back at the wielder as a Throwing Axe hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `4, 6, 8` | Damage of the flung axe at levels 1, 2 and 3. |

### Clap Shake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clap Shake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-axes/3-clap-shake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap aimed into leaves strips them in its cone as Leaf Miner does, dropping what they hold.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `leavesByLevel` | `8, 16, 24` | Leaves one clap strips at levels 1, 2 and 3. |
| `leafReach` | `5` | Blocks from your eyes the clap strips leaves. |

## Blocking

Unarmed leading Blocking makes the Shielded Brawler.

### Iron Guard

First slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3.

Right-click a block or mob with both hands empty just before a hit to parry it without a shield: the hit is negated, half of it goes back to the attacker, the attacker staggers, and your next bare-hand hit within 3 s hits harder.

| Key | Default | What it does |
|---|---|---|
| `windowMillisAtFirstLevel` | `175` | Time after raising empty hands that a hit is still parried at level 1, in milliseconds; half of Mirror Guard's. |
| `windowMillisAtTopLevel` | `275` | Parry window at the top level, in milliseconds. |
| `minFacingAlignment` | `0.15` | Lowest dot product between your view and the attacker's direction that still counts as facing it. |
| `reflectShare` | `0.5` | Share of a parried hit sent back to the attacker or on the returned projectile. |
| `staggerTicksAtFirstLevel` | `20` | Ticks a parried attacker is slowed and weakened at level 1. |
| `staggerTicksAtTopLevel` | `40` | Ticks a parried attacker is slowed and weakened at the top level. |
| `knockback` | `0.45` | Push given to a parried attacker. |
| `riposteBonusAtFirstLevel` | `0.25` | Extra damage on the first bare-hand hit after a parry at level 1. |
| `riposteBonusAtTopLevel` | `0.55` | Extra damage on the first bare-hand hit after a parry at the top level. |
| `riposteWindowMillis` | `3000` | Time after a parry that the counter stays loaded, in milliseconds. |
| `cooldownMillisAtFirstLevel` | `3000` | Time between parries at level 1, in milliseconds. |
| `cooldownMillisAtTopLevel` | `2000` | Time between parries at the top level, in milliseconds. |

### Shield Cracker Clap

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap shoves creatures through their raised shields and knocks the shields out of use, as an axe would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `shieldDownTicksByLevel` | `40, 60, 80` | Ticks a clapped shield stays down at levels 1, 2 and 3. |

### Guarded Stillness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guarded Stillness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-blocking/3-guarded-stillness.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Meditation keeps working with a shield in your off hand, and while you hold the shield raised and stand still it builds absorption faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `extraCapByLevel` | `2, 4, 6` | Absorption cap added on top of Meditation's at levels 1, 2 and 3. |
| `raisedBonusByLevel` | `0.25, 0.5, 0.75` | Extra build speed while the shield is raised at levels 1, 2 and 3. |
| `meditationGain` | `0.5` | Absorption gained each second, as Meditation builds it. |
| `calmMillis` | `8000` | Time after a fight before the shield meditation starts, in milliseconds. |
| `stillSquared` | `0.01` | Squared distance you may drift and still count as still. |

## Brewing

Unarmed leading Brewing makes the Distilled Brawler.

### Stolen Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/1-stolen-tonic.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A Sucker Punch rips one beneficial effect off the target and puts it on you with its time left. Lingering Brew stretches whatever you take.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxTicksByLevel` | `600, 900, 1200` | Most ticks of the effect you take at levels 1, 2 and 3. |

### Still Water

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/2-still-water.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you Meditate, harmful effects on you run out faster. A poisoned brawler can sit and breathe it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `decayByLevel` | `1.5, 2, 2.5` | How many times as fast harmful effects run out at levels 1, 2 and 3. |

### Gust Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-brewing/3-gust-dose.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap blows a lingering potion cloud forward along its cone. Mobs it throws carry the cloud's effect with them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `effectTicksByLevel` | `60, 100, 160` | Ticks of the cloud's effect thrown creatures carry at levels 1, 2 and 3. |
| `blowBlocks` | `4` | Blocks the clap blows the cloud forward. |

## Chronos

Unarmed leading Chronos makes the Timeless Brawler.

### Echo Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/1-echo-knuckles.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every 4th punch in a Combo Chain lands again a second later as a Temporal Echo for part of its damage. The echo adds Aberrant Touch slowness and keeps the chain alive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoShareByLevel` | `0.3, 0.4, 0.5` | Share of the punch's damage the echo deals at levels 1, 2 and 3. |
| `everyPunches` | `4` | Every how many combo stacks a punch echoes. |
| `delayTicks` | `20` | Ticks after the punch the echo lands. |
| `slowTicks` | `40` | Ticks of Slowness the echo adds, as Aberrant Touch does. |

### Hung Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hung Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/2-hung-throw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 12 s, 10 s at levels 1, 2 and 3.

A creature you throw with Grapple stops at the top of its arc, held in a small stasis, then drops. It is open to punches the whole time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the creature hangs at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for the top of its arc, in ticks. |

### Quiet Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-chronos/3-quiet-hours.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you Meditate, the cooldown your Rewind, Instant Recall and Hourglass Guard share runs faster. Rest between fights winds the clock back up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `speedByLevel` | `1.5, 2, 2.5` | How many times as fast the cooldown runs at levels 1, 2 and 3. |

## Crafting

Unarmed leading Crafting makes the Forged Brawler.

### Knuckle Breakdown

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Breakdown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/1-knuckle-breakdown.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 0.5 s.

Punch a dropped item with a bare hand to take it apart as Deconstruction does, no shears needed. Titan Fists makes it return more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `500, 500, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnByLevel` | `0.3, 0.4, 0.5` | Share of the item's main material returned at levels 1, 2 and 3. |
| `ironFistsByLevel` | `0.1, 0.15, 0.25` | Share added while you hold Titan Fists, which took in Iron Fists, at levels 1, 2 and 3. |
| `reach` | `3.5` | How far a punch reaches a dropped item, in blocks. |

### Mindful Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mindful Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/2-mindful-craft.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Meditating near a crafting table you placed charges your next tool or armor made there with extra durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `secondsByLevel` | `10, 8, 5` | Seconds of Meditation that charge the table at levels 1, 2 and 3. |
| `bonusByLevel` | `0.1, 0.2, 0.3` | Extra maximum durability the charged craft gets at levels 1, 2 and 3. |
| `tableReach` | `3` | Blocks around you searched for your crafting table, and how near it you must craft. |

### Padded Cannon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Padded Cannon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-crafting/3-padded-cannon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Glass Cannon still works while you wear leather armor, at part of its bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.65, 0.8` | Share of Glass Cannon's bare-skin bonus kept in leather at levels 1, 2 and 3. |
| `piecesByLevel` | `2, 3, 4` | Most leather pieces worn that still count at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks one firing keeps the bonus working before it fires again. |

## Discovery

Unarmed leading Discovery makes the Wayfaring Brawler.

### Knocking Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knocking Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/1-knocking-fist.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Punch stone or deepslate with an empty hand to sound out the rock: chests, spawners and open caves behind it glow for you for 3 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `6, 9, 12` | Blocks behind the punched face the knock reaches at levels 1, 2 and 3. |
| `glowPulses` | `3` | Seconds a find glows. |
| `maxFinds` | `8` | Most finds one knock shows. |

### Still Compass

Second slot. No cooldown.

While you Meditate, Sixth Sense lists every structure in reach instead of only the nearest, with the way to each.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `rangeByLevel` | `64, 96, 128` | Blocks around you the listing reaches at levels 1, 2 and 3. |
| `searchStepsPerSecond` | `10` | Search steps run each second. |

### Sifting Fists

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sifting Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-discovery/3-sifting-fists.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Punching through gravel, sand or dirt with bare fists can turn up Archaeologist's common finds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.03, 0.04` | Chance per block at levels 1, 2 and 3. |

## Enchanting

Unarmed leading Enchanting makes the Runic Brawler.

### Stripping Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stripping Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/1-stripping-blow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When Disarm knocks an enchanted item from a mob's hand, its highest enchantment can come off as a book beside it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance the best enchantment comes off as a book at levels 1, 2 and 3. |

### Knockout Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knockout Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/2-knockout-lore.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Sucker Punch that kills a mob wearing enchanted gear drops Arcane Siphon's experience for that gear again at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `siphonTimesByLevel` | `1.5, 2, 2.5` | How many times Arcane Siphon's experience drops at levels 1, 2 and 3. |
| `xpPerEnchant` | `12` | Experience per enchantment, as Arcane Siphon pays it. |

### Unwritten Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unwritten Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-enchanting/3-unwritten-grip.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 10 s, 12 s at levels 1, 2 and 3.

Reach a high Combo Chain and your next punch lifts the highest enchantment off the target's held weapon for a while. It fights you with a plain blade.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 10000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `5, 4, 3` | Combo stacks needed at levels 1, 2 and 3. |
| `ticksByLevel` | `160, 200, 240` | Ticks the enchantment stays off at levels 1, 2 and 3. |

## Excavation

Unarmed leading Excavation makes the Earthen Brawler.

### Earth Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earth Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/1-earth-clap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap on soft ground tears blocks out of the cone in front of you and throws them as Clod Hurler clods, which deal the damage the clap does not.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `blocksByLevel` | `2, 4, 6` | Blocks torn out at levels 1, 2 and 3. |
| `clodShareByLevel` | `0.5, 0.75, 1` | Share of a Clod Hurler clod's damage each clod deals at levels 1, 2 and 3. |
| `clodDamage` | `4` | Damage of one Clod Hurler clod. |
| `tearReach` | `3` | Blocks ahead the clap tears ground from. |

### Planted Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Planted Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/2-planted-throw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a grappled mob onto soft ground and it sinks in up to the waist, stuck for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rootTicksByLevel` | `20, 30, 40` | Ticks the mob stays rooted at levels 1, 2 and 3. |
| `slowAmplifier` | `6` | Slowness amplifier while rooted. |
| `maxFlightTicks` | `60` | Longest a thrown mob is watched for its landing, in ticks. |

### Grave Brawler

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Brawler" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-excavation/3-grave-brawler.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A bare-hand kill on a mob from Grave Digger can roll its grave loot again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.6, 1` | Chance of the second roll at levels 1, 2 and 3. |

## Golemancy

Unarmed leading Golemancy makes the Clockwork Brawler.

### Tag Team

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tag Team" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/1-tag-team.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A creature you Grapple and hurl toward one of your iron golems is caught and slammed by it. The golem's hit counts toward your own Combo Chain.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slamShareByLevel` | `0.5, 0.75, 1` | Share of the golem's attack the slam deals at levels 1, 2 and 3. |
| `catchRadius` | `2.5` | Blocks from your golem the thrown creature must pass to be caught. |
| `fallbackAttack` | `15` | Attack used when the golem's attack cannot be read. |
| `slamLift` | `0.6` | Upward speed of the slam. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched, in ticks. |

### Shared Calm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Calm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-golemancy/2-shared-calm.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Meditating next to your golems heals them while you build absorption.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `healByLevel` | `1, 2, 3` | Health each golem gets back per second at levels 1, 2 and 3. |
| `radius` | `6` | Blocks around you golems must be to share the calm. |

### Golem Toss

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Sneak and grab your own copper or frost golem with empty hands to hurl it. It lands on the first creature in its path, hurting and slowing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 4, 5` | Damage the landing golem deals at levels 1, 2 and 3. |
| `force` | `1.4` | Hurl force. |
| `upward` | `0.4` | Upward part of the hurl. |
| `hitRadius` | `1.3` | Blocks from the flying golem a creature is struck. |
| `slowTicks` | `60` | Ticks of Slowness on the struck creature. |
| `safeMillis` | `4000` | Time the tossed golem takes no fall damage, in milliseconds. |
| `maxFlightTicks` | `40` | Longest the toss is followed, in ticks. |

## Herbalism

Unarmed leading Herbalism makes the Verdant Brawler.

### Thresher's Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thresher&#x27;s Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/1-threshers-fist.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Punching a ripe crop with an empty hand harvests and replants it and the crops beside it. Each crop punched keeps your Combo Chain alive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsByLevel` | `1, 3, 5` | Crops one punch harvests at levels 1, 2 and 3. |

### Field Snack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Snack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/2-field-snack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Second Wind eats a fresh crop from your inventory for a bigger refill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodByLevel` | `2, 3, 4` | Extra food the eaten crop gives at levels 1, 2 and 3. |

### Snaring Finish

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snaring Finish" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-herbalism/3-snaring-finish.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

A Combo Chain finisher on a mob standing on grass sprouts a cobweb at its feet, holding it in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 30, 40` | Ticks the cobweb holds at levels 1, 2 and 3. |

## Hunter

Unarmed leading Hunter makes the Feral Brawler.

### Ground and Pound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground and Pound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/1-ground-and-pound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mob you hurl with Grapple lands wounded and carries Predator Focus stacks, so your next punch on it lands at that ramp. From level 2 it also starts a Blood Trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Predator Focus stacks the landing gives at levels 1, 2 and 3. |
| `perStackBonus` | `0.07` | Damage each stack adds, as Predator Focus ramps. |
| `markMillis` | `5000` | Time the stacks wait for your punch, in milliseconds. |
| `trailLevel` | `2` | Level from which the landing also starts a Blood Trail. |
| `trailTicks` | `200` | Ticks the Blood Trail marks the mob. |
| `maxFlightTicks` | `60` | Longest a thrown mob is watched for its landing, in ticks. |

### Wounded Calm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Calm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/2-wounded-calm.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Meditation builds absorption faster while you are below half health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `speedByLevel` | `1.5, 2, 2.5` | How many times as fast Meditation builds absorption when hurt, at levels 1, 2 and 3. |
| `meditationGain` | `0.5` | Absorption Meditation builds per second on its own, which this multiplies. |
| `woundedShare` | `0.5` | Share of your maximum health below which you count as hurt. |

### Snatched Weapon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snatched Weapon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-hunter/3-snatched-weapon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Items your Disarm knocks loose fly into your inventory, and a mob you disarmed can drop extra loot when it dies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRollByLevel` | `0.2, 0.35, 0.5` | Chance of an extra loot roll when the disarmed mob dies, at levels 1, 2 and 3. |

## Kinetics

Unarmed leading Kinetics makes the Kinetic Brawler.

### Falling Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Falling Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/1-falling-clap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A Shockwave Clap during a fall of 4 blocks or more slams down as a Windburst, throwing mobs under and around you, and cuts the fall damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `radiusByLevel` | `3, 4, 5` | Radius of the slam around you at levels 1, 2 and 3. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of the fall damage cut at levels 1, 2 and 3. |
| `minFall` | `4` | Blocks you must have fallen before the clap slams. |
| `cushionMillis` | `4000` | Time after the clap the fall cut waits for the landing, in milliseconds. |

### Running Ram

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Ram" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/2-running-ram.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Battering Charge hits harder the faster you are moving, the way Charge Lance builds on speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBonusByLevel` | `2, 3, 4` | Most extra damage at full speed at levels 1, 2 and 3. |
| `walkSpeed` | `0.2` | Blocks per tick that count as walking, with no bonus. |
| `topSpeed` | `0.6` | Blocks per tick that give the full bonus. |
| `freshMillis` | `750` | Time a speed sample stays fresh, in milliseconds. |

### Iron Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-kinetics/3-iron-brace.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s.

Take a hit while your Combo Chain is at 3 or more and you get Quake Guard's brace, so the chain is not knocked out of reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceTicksByLevel` | `40, 60, 80` | Ticks the brace lasts at levels 1, 2 and 3. |
| `minStacks` | `3` | Combo stacks you need when the hit lands. |
| `resistance` | `1` | Knockback resistance the brace adds. |

## Nether

Unarmed leading Nether makes the Infernal Brawler.

### Flint Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flint Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/1-flint-knuckles.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Combo Chain run sets the target on fire. While it burns, your punches restore food and saturation as Blaze Leech does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksToIgniteByLevel` | `4, 4, 3` | Combo stacks that set the target on fire at levels 1, 2 and 3. |
| `punchesPerFeedByLevel` | `3, 2, 1` | Punches on a burning target per food refill at levels 1, 2 and 3. |
| `burnTicks` | `80` | Ticks the target burns. |
| `food` | `1` | Food one refill gives, as Blaze Leech does. |
| `saturation` | `0.5` | Saturation one refill gives. |

### Rock Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rock Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/2-rock-breaker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your fists break netherrack, soul sand and soul soil at a stone tool's speed, and netherrack drops when punched out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.5, 0.75, 1` | Share of a stone tool's speed your fists reach at levels 1, 2 and 3. |
| `netherrackToolSpeed` | `13.3` | How many times faster a stone pickaxe breaks netherrack than a bare hand. |
| `soulToolSpeed` | `4` | How many times faster a stone shovel breaks soul sand and soul soil than a bare hand. |
| `hasteTicks` | `20` | Ticks the faster digging lasts after each punch. |
| `windowTicks` | `100` | Ticks one firing keeps the speed working before it fires again. |

### Smothering Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smothering Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-nether/3-smothering-blow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A bare-hand kill while you are burning puts the fire out and gives you Fire Resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceTicksByLevel` | `60, 100, 160` | Ticks of Fire Resistance at levels 1, 2 and 3. |

## Pickaxes

Unarmed leading Pickaxes makes the Deep Brawler.

### Knuckle Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/1-knuckle-chisel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s.

A bare-hand punch on an ore can chisel ore off it as Ore Chisel does. From level 2, iron, gold and copper come out as ingots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceShareByLevel` | `0.3, 0.5, 0.7` | Share of Ore Chisel's chance a punch has at levels 1, 2 and 3. |
| `chiselChance` | `0.29` | Ore Chisel's chance at its top level, which the share scales. |
| `smeltLevel` | `2` | Level from which iron, gold and copper come out as ingots. |

### Wall Driver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wall Driver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/2-wall-driver.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A creature you throw with Grapple into stone breaks a hole in it and takes extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Extra damage the thrown creature takes at levels 1, 2 and 3. |
| `depthByLevel` | `1, 2, 2` | How many blocks deep the hole goes at levels 1, 2 and 3. |
| `maxFlightTicks` | `40` | Longest a thrown creature is watched for a wall, in ticks. |

### Quarry Rest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Rest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-pickaxe/3-quarry-rest.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Meditating underground slowly repairs the pickaxes on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `repairByLevel` | `1, 2, 3` | Durability each hotbar pickaxe gets back per second at levels 1, 2 and 3. |

## Ranged

Unarmed leading Ranged makes the Far-Sighted Brawler.

### Living Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Living Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/1-living-arrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s.

A mob thrown by Grapple flies like your arrows: faster as with Force Shot, piercing mobs in its way, and from level 2 bouncing off a wall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 6000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `piercesByLevel` | `1, 2, 3` | Creatures the thrown body pierces at levels 1, 2 and 3. |
| `bouncesByLevel` | `0, 1, 1` | Times it bounces off a wall at levels 1, 2 and 3. |
| `speed` | `1.5` | How many times faster the throw flies, as Force Shot speeds an arrow. |
| `pierceDamage` | `4` | Damage each pierced creature takes. |
| `hitRadius` | `1.2` | Blocks from the thrown body a creature must be to be pierced. |
| `maxFlightTicks` | `40` | Longest the flight is followed, in ticks. |

### Arrow Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/2-arrow-catch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

With empty hands, a punch timed at an incoming arrow catches it, and the arrow goes into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `3` | Blocks from your eyes an arrow can be caught. |
| `coneDot` | `0.6` | Look dot an arrow must be inside to be caught. |

### Banked Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-ranged/3-banked-combo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Combo Chain stacks you have when you switch to a bow carry into your next shot, each one adding damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.04, 0.06, 0.08` | Extra shot damage per banked stack at levels 1, 2 and 3. |
| `holdMillis` | `5000` | Time the stacks stay banked after the switch, in milliseconds. |
| `maxTrackedShots` | `64` | Most banked shots remembered before old ones are dropped. |

## Rift

Unarmed leading Rift makes the Rifted Brawler.

### Punt Through

<div class="adapt-demo">
<video aria-label="First-person demonstration of Punt Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/1-punt-through.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A Sucker Punch knocks the mob through a rift: it lands further along your look, as an Ender Taglock target would, and takes fall damage from the drop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 6, 8` | Blocks the mob is sent along your look at levels 1, 2 and 3. |
| `dropBlocks` | `3` | Blocks above the landing the mob comes out, so it takes fall damage. |

### Pocket Disarm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Disarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/2-pocket-disarm.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Items Disarm knocks out of a mob's hand drop into your ender chest instead of onto the ground. Weapons first, then shields, then anything held.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shieldLevel` | `2` | Level from which shields go to the ender chest as well as weapons. |
| `anyItemLevel` | `3` | Level from which any held item goes to the ender chest. |

### Blink Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-rift/3-blink-charge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Battering Charge that would fall short blinks you the last stretch into the target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkByLevel` | `2, 3, 4` | Extra blocks the blink closes at levels 1, 2 and 3. |
| `reach` | `3` | Blocks a punch reaches on its own; targets nearer than this need no blink. |
| `stopShort` | `1.2` | Blocks short of the target you arrive. |
| `damage` | `4` | Damage the blinked charge deals. |
| `knockback` | `1` | Push of the blinked charge, as Battering Charge shoves. |

## Seaborne

Unarmed leading Seaborne makes the Tidal Brawler.

### Drowning Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowning Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/1-drowning-grip.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Grapple a creature while you are in water to drag it under. It cannot swim up and loses air while you hold it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 80` | Ticks the creature is held under at levels 1, 2 and 3. |
| `bubblesByLevel` | `1, 2, 3` | Bubbles of air it loses each second at levels 1, 2 and 3. |
| `sinkSpeed` | `0.15` | Downward speed it is held at. |

### Tidal Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/2-tidal-clap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap underwater pushes a wave: creatures in the cone are carried much further, and loose items in it wash back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `extraBlocksByLevel` | `2, 3, 4` | Extra blocks of push underwater at levels 1, 2 and 3. |
| `forcePerBlock` | `0.25` | Push added per extra block. |
| `itemPull` | `0.6` | Speed loose items wash back toward you. |
| `maxItems` | `16` | Most items one clap washes back. |

### Breath Taken

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breath Taken" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-seaborne/3-breath-taken.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A bare-hand kill in water refills your air and gives you Dolphin's Grace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graceTicksByLevel` | `60, 100, 160` | Ticks of Dolphin's Grace at levels 1, 2 and 3. |

## Stealth

Unarmed leading Stealth makes the Silent Brawler.

### Pickpocket Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pickpocket Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/1-pickpocket-jab.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Disarm from a hit the mob did not see coming can put the knocked loose item straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.5, 1` | Chance the item goes to your inventory at levels 1, 2 and 3. |

### Nerve Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nerve Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-stealth/2-nerve-strike.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pressure Point from a hit the mob did not see coming stacks faster and silences the mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsByLevel` | `2, 2, 3` | Slowness steps an unseen hit adds at once at levels 1, 2 and 3. |
| `maxSlownessAmplifier` | `3` | Highest Slowness amplifier the extra steps reach. |
| `slownessTicks` | `60` | Ticks the extra Slowness lasts. |
| `silenceTicks` | `60` | Ticks the mob stays silent. |

### Smoke Clap

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap inside your Phantom Decoy smoke blows a cloud of it forward over the mobs in front of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `distanceByLevel` | `4, 6, 8` | Blocks ahead the smoke lands at levels 1, 2 and 3. |
| `cloudRadius` | `3` | Radius of the blown cloud in blocks. |
| `cloudPulses` | `8` | Pulses the blown cloud lasts, half a second each. |

## Swords

Unarmed leading Swords makes the Bladed Brawler.

### Catch Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/1-catch-blade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

When Disarm knocks a sword from a mob, it can land in your empty main hand. Your first hit with it is an Executioner's Edge hit, whatever the target's health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.33, 0.66, 1` | Chance the sword lands in your hand at levels 1, 2 and 3. |
| `executeBonus` | `0.5` | Damage bonus of the first hit, as Executioner's Edge at its top level adds. |
| `edgeMillis` | `10000` | Time the execution waits for its hit, in milliseconds. |

### Hand to Hilt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand to Hilt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/2-hand-to-hilt.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Draw a sword mid chain and your Combo Chain stacks turn into Blade Flow stacks, so switching weapons keeps your pace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `comboPerFlowByLevel` | `2, 1.5, 1` | Combo stacks per Blade Flow stack at levels 1, 2 and 3. |
| `flowWindowMillis` | `4500` | How long the converted Blade Flow stacks last, in milliseconds. |

### Low Tackle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Low Tackle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-swords/3-low-tackle.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Battering Charge hit slows its target as Hamstring would, and a sprinting player loses the sprint. A runner you tackle stays down for your sword.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks of Slowness at levels 1, 2 and 3. |
| `slowAmplifier` | `1` | Slowness amplifier, as Hamstring applies it. |

## Taming

Unarmed leading Taming makes the Wild Brawler.

### Pack Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/1-pack-combo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your Combo Chain stacks also lift your nearby pets' damage. From level 2, at 5 stacks every one of them jumps your target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.04, 0.06, 0.1` | Pet damage added per combo stack at levels 1, 2 and 3. |
| `petRadius` | `8` | Blocks around you pets must be to share the combo. |
| `pounceLevel` | `2` | Level from which a full combo sends the pets at your target. |
| `pounceStacks` | `5` | Combo stacks that send the pets at your target. |
| `windowTicks` | `100` | Ticks one firing keeps the pet bonus working before it fires again. |

### Tossed to the Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tossed to the Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/2-tossed-to-the-pack.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw a grappled mob and your pets turn on it, with their first bites hitting harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biteBonusByLevel` | `0.3, 0.5, 0.7` | Extra damage of each pet's first bite at levels 1, 2 and 3. |
| `petRadius` | `16` | Blocks around you pets must be to join in. |
| `biteMillis` | `6000` | Time the first bite bonus waits, in milliseconds. |

### Pack Second Wind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Second Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-taming/3-pack-second-wind.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

The Second Wind from a bare-hand kill also heals your pets nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health each pet gets back at levels 1, 2 and 3. |
| `petRadius` | `8` | Blocks around you pets must be to be healed. |

## TragOul

Unarmed leading TragOul makes the Sanguine Brawler.

### Red Haymaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Haymaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/1-red-haymaker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Unbroken Combo's finisher spends your Crimson Tide blood: each heart adds damage, and the target bleeds as much again over 4 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerHeartByLevel` | `0.5, 1, 1.5` | Damage each spent heart adds at levels 1, 2 and 3. |
| `heartsByLevel` | `6, 8, 10` | Most hearts one finisher spends at levels 1, 2 and 3. |
| `bleedTicks` | `4` | Seconds the bleed lasts; the same damage again is split over them. |

### Still Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/2-still-blood.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Meditation's pulses also fill Crimson Tide's blood reservoir.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `100` | Ticks one firing keeps the effect working before it fires again. |
| `heartsByLevel` | `0.5, 1, 1.5` | Hearts of blood each pulse stores at levels 1, 2 and 3. |

### Plague Clap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/unarmed-tragoul/3-plague-clap.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shockwave Clap spreads the Poison and Wither on the creatures in its cone to everything else in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `6.5` | How far the clap reaches, in blocks. |
| `force` | `1.6` | How hard the clap pushes. |
| `upwardForce` | `0.4` | Upward part of the push. |
| `coneDot` | `0.45` | Look dot a creature needs to be inside the cone. |
| `maxPushed` | `12` | Most creatures one clap pushes. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the remaining Poison or Wither time spread at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Unarmed's Fuel takes 1 point of hunger. The settings are in `adaptations/adapt/unarmed/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `hunger` | `1` | Hunger points taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Unarmed upgrades](/adapt/upgrades/unarmed). Skill: [Unarmed](/adapt/33-skill-unarmed).
