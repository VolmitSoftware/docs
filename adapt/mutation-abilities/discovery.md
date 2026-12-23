---
title: "Mutation Abilities - Discovery"
description: "The abilities of every mutation Discovery leads"
published: true
date: 2026-12-23T15:47:45.634Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Crafting](/adapt/mutation-abilities/crafting) · [All mutations](/adapt/mutation-abilities) · [Enchanting →](/adapt/mutation-abilities/enchanting)

Choose a partner below to see the three abilities you get when **Discovery** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/discovery/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/discovery/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Discovery leading Agility makes the **Fleet Seeker**. [Swap lead to Agility](/adapt/mutation-abilities/agility#discovery)

[← Previous](/adapt/mutation-abilities/crafting#unarmed "Iron-Fisted Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#architect "Stonewrought Seeker")

**Handhold**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Handhold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold.cc87f337528c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Handhold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold.f2285af61ef9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Uncharted Ground**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Uncharted Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground.a8a2ad2646bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Uncharted Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground.c01ac5aade5c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Clean Getaway**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clean Getaway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway.8320cc01639f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clean Getaway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway.f555f3b400de-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Lookout Pulse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lookout Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-lookout-pulse.645252d0f846-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s.

Sneak and right-click with a compass while you are in the air high above the ground (gliding, falling or clinging to a wall) to send a long-range Cartographer Pulse. It marks up to several structures of different kinds with direction lines only you see and points your compass at the nearest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumHeight` | `10` | Blocks of air below you a pulse needs to count as sent from high up. |
| `rangeMultiplierByLevel` | `1.5, 1.75, 2` | Pulse range multiplier at levels 1, 2 and 3. |
| `marksByLevel` | `1, 2, 3` | Structures marked at levels 1, 2 and 3, each of a different kind. |
| `structureTypes` | `"minecraft:jigsaw", "minecraft:ruined_portal", "minecraft:mineshaft", "minecraft:desert_pyramid", "minecraft:jungle_temple", "minecraft:shipwreck"` | Structure kinds searched, in order, until enough are marked. |
| `extraSearches` | `1` | Searches allowed past the number of marks, for kinds that are not in range. |
| `lineTicks` | `80` | How long each direction line shows, in ticks. |

### Perched Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Perched Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-perched-eye.9ec066c80dfd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you cling to a wall with Skyrunner (sneak beside a wall in mid-air), chests and spawners all around you glow for you through blocks. The outlines refresh every second while you cling.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Reach of the outline at levels 1, 2 and 3, in blocks. |
| `maxOutlines` | `12` | Most containers outlined per pulse. |
| `outlineTicks` | `30` | How long each outline shows, in ticks. |

### Calculated Fall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Calculated Fall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-calculated-fall.d6e2d3897923-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Passive: when a fall would leave you at low health or kill you, you land in a roll that spends a few experience levels and takes away part of the fall damage. Without enough levels you take the full fall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthThreshold` | `10` | Health a fall must leave you at or below to set the roll off, as Experimental Resistance's threshold. |
| `levelCostByLevel` | `3, 2, 1` | Levels a roll costs at levels 1, 2 and 3. |
| `reduction` | `0.5` | Share of the fall the roll takes away. |
| `proneTicks` | `10` | Ticks you stay low after the roll. |

## Architect {#architect .pt-4 .pt-md-0}

Discovery leading Architect makes the **Stonewrought Seeker**. [Swap lead to Architect](/adapt/mutation-abilities/architect#discovery)

[← Previous](/adapt/mutation-abilities/discovery#agility "Fleet Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#axes "Cleaving Seeker")

**Borrowed Plans**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Plans" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/1-borrowed-plans.dda2d576d5e0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Panic Room**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Panic Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room.f4ddc5c80e1a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Panic Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room.d37d79438025-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**False Door**

<div class="adapt-demo">
<video aria-label="First-person demonstration of False Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door.66ea27dd4e25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of False Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door.de4aa4b4846e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Pulse Chalk Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Chalk Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/1-pulse-chalk-line.5f8493d8c1e3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click with a compass to send a Cartographer Pulse: when it finds a structure, a line only you see is drawn along the ground toward it for a while. From level 2, placing a block on that line paves the next stretch of ground along it with the same block, taken from your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `guideBlocksByLevel` | `24, 40, 64` | Guide length at levels 1, 2 and 3, in blocks. |
| `roadFromLevel` | `2` | The level from which a block placed on the guide lays a road. |
| `roadBlocks` | `8` | Most road blocks laid per placed block. |
| `segmentBlocks` | `4` | Blocks per drawn guide segment. |
| `guideMillis` | `60000` | How long the guide stays, in milliseconds. |

### Rubble Payment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rubble Payment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-rubble-payment.4dfa2a56a427-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), it takes building blocks from your inventory instead of the levels, a set number per level. It pays this way only when you carry enough full solid blocks to cover the whole price.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerLevelByLevel` | `16, 12, 8` | Building blocks taken for each level the save costs, at levels 1, 2 and 3. |

### Overlook Platform

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overlook Platform" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-overlook-platform.c4305d2974eb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min, 90 s, 1 min at levels 1, 2 and 3.

Passive: the first time you enter a biome or structure type, Skyhook's floor (the temporary blocks that form under you while you sneak) gets its block budget refilled and its cooldown cleared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 90000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillByLevel` | `0.5, 0.75, 1` | Share of the block budget refilled at levels 1, 2 and 3. |

## Axes {#axes .pt-4 .pt-md-0}

Discovery leading Axes makes the **Cleaving Seeker**. [Swap lead to Axes](/adapt/mutation-abilities/axes#discovery)

[← Previous](/adapt/mutation-abilities/discovery#architect "Stonewrought Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#blocking "Shielded Seeker")

**Read the Grain**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Grain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/2-read-the-grain.ec1def8d3b2b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pack Cleave**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave.e7be5e71d278-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave.4f8220928fa0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Seeking Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/3-seeking-throw.509cd1671201-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Timber Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-timber-survey.e84322fdded6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your action bar names the nearest kind of tree around you whose logs you have never broken, with its direction and distance, and a short line points to it. The first log of each new kind you break with an axe gives you experience and refills Bark Hide's absorption hearts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bountyExperience` | `30` | Experience points of a full bounty, before the level's share. |
| `bountyShareByLevel` | `0.5, 0.75, 1` | Share of the bounty paid at levels 1, 2 and 3. |
| `refillStacksByLevel` | `2, 4, 8` | Bark Hide stacks refilled at levels 1, 2 and 3, never past Bark Hide's ceiling. |
| `reach` | `32` | How far around you new wood is looked for, in blocks. |
| `gridStep` | `4` | Blocks between the sampled columns. |
| `canopyDepth` | `10` | Blocks below the top of a column searched for a log. |
| `scanMillis` | `4000` | Milliseconds between wood searches for one player. |

### Keen Felling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Keen Felling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/2-keen-felling.5cac1bb677e4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Hold an axe and look at a log: the bottom log of its trunk glows for you. Break that glowing log with an axe to bring down the rest of the tree's logs at once, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLogsByLevel` | `12, 20, 32` | Most logs felled at levels 1, 2 and 3. |
| `radius` | `6` | How far from the heart log the tree's logs are gathered, in blocks. |
| `trunkSearch` | `12` | How far up and down the trunk is followed, in blocks. |
| `lookReach` | `8` | How far you can look at a log to mark its heart, in blocks. |

### Heartwood Ward

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/3-heartwood-ward.b4e0f5ebe201-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), it spends your Bark Hide stacks first (the absorption hearts chopping logs gives you). Each stack covers a few levels of the price, and any rest is paid in levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelsPerStackByLevel` | `2, 3, 4` | Levels of the save's price one Bark Hide stack covers at levels 1, 2 and 3. |

## Blocking {#blocking .pt-4 .pt-md-0}

Discovery leading Blocking makes the **Shielded Seeker**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#discovery)

[← Previous](/adapt/mutation-abilities/discovery#axes "Cleaving Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#brewing "Distilled Seeker")

**Known Habits**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Known Habits" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits.3d8846c0868f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Known Habits" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits.2303f4c910ec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Read the Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/1-read-the-strike.d7a954f0599c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold a shield in either hand, the next attack from the mob or player you look at, or just looked at, is parried: the hit is cancelled, the attacker is pushed back and you get a little experience. Each attacker can be parried only once in a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1500, 2000, 3000` | How long after you look away the parry stays ready, at levels 1, 2 and 3, in milliseconds. |
| `creatureCooldownMillisByLevel` | `20000, 15000, 10000` | How long before the same creature can be parried again, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerParry` | `3` | Experience points each parry pays, never for a farmed creature. |
| `knockback` | `0.6` | Speed the parried creature is pushed back with. |
| `gazeRange` | `16` | Farthest a creature can be read from, in blocks. |

### Aimed Warning

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aimed Warning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-aimed-warning.4fcdbcefe7a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: skeletons, pillagers and other shooting mobs that target you glow red for you, even through walls. Raise a shield right after one starts glowing and keep it up, and its first shot at you flies back the way it came.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Reach of the warning at levels 1, 2 and 3, in blocks. |
| `raiseMillisByLevel` | `500, 750, 1000` | Time after the glow to raise the shield at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1` | Speed of the returned arrow as a share of its incoming speed. |
| `maxShooters` | `8` | Most new shooters marked per scan. |

### Lesson Learned

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lesson Learned" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/3-lesson-learned.5907a5119409-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), it takes durability from a shield in either hand instead of the levels. The shield needs enough durability left to pay, and an unbreakable shield never pays.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `50, 40, 30` | Shield durability one save costs at levels 1, 2 and 3. |

## Brewing {#brewing .pt-4 .pt-md-0}

Discovery leading Brewing makes the **Distilled Seeker**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#discovery)

[← Previous](/adapt/mutation-abilities/discovery#blocking "Shielded Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#chronos "Timeless Seeker")

**Ready Remedy**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ready Remedy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy.d493b75533ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ready Remedy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy.f6fd3dd7b01c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Tailored Brew**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tailored Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew.40cbce5f7f22-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tailored Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew.fa5330097014-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Local Remedy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Local Remedy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-local-remedy.5c41bf9e3a8e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: the first time you enter a biome while carrying an empty glass bottle, one bottle becomes a potion suited to it. It is Fire Resistance in hot biomes and the Nether, Water Breathing by water, Night Vision underground, Speed in grasslands and Regeneration elsewhere. With Master Distiller it lasts longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minutesByLevel` | `1, 2, 3` | Potion length at levels 1, 2 and 3, in minutes. |
| `lingeringBonusByLevel` | `0, 0.5, 1` | Extra length with Master Distiller, which stands in for Lingering Brew, at levels 1, 2 and 3. |

### Potion Pawn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Pawn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn.17838299cfc3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Potion Pawn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn.8bce7b3392dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), it also drinks a healing or regeneration potion from your inventory and takes fewer levels. The potion heals you or gives you Regeneration and leaves an empty bottle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fewerLevelsByLevel` | `1, 2, 3` | Levels taken off the save's price for the potion, at levels 1, 2 and 3. |

### Specimen Jar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Specimen Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-specimen-jar.0a13a887bde2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your first kill of a kind of mob, while you have Explorer's Luck, has a chance to drop a brewing material from it, such as a spider eye, slime ball, magma cream, blaze powder, phantom membrane or ghast tear.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance of the ingredient at levels 1, 2 and 3. |

## Chronos {#chronos .pt-4 .pt-md-0}

Discovery leading Chronos makes the **Timeless Seeker**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#discovery)

[← Previous](/adapt/mutation-abilities/discovery#brewing "Distilled Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#crafting "Forged Seeker")

**Spent Years**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spent Years" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years.466fb06927a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spent Years" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years.a39f61abd74d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Seen It Coming**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seen It Coming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming.66b6a1e4a5e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seen It Coming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming.921798e8b51f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### First Sight Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Sight Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/1-first-sight-mark.b1229cefed6e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click with a clock to return to the spot where you first stood in your newest biome or structure type, while that mark lasts and you are within reach of it. Each new first visit moves the mark, and each mark takes you back once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillisByLevel` | `30000, 60000, 120000` | How long the mark lasts at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `128, 256, 512` | Farthest you can be from the mark and return, at levels 1, 2 and 3, in blocks. |

### Timeworn Relics

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timeworn Relics" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-timeworn-relics.1ba7847f60fe-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you appraise a relic (sneak and right-click with a music disc, mob head, armor trim template or pottery sherd), the first chrono bottle in your inventory also stores time, more for rarer relics.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsByLevel` | `30, 60, 90` | Seconds stored for a music disc, the rarest relic, at levels 1, 2 and 3. |
| `headShare` | `0.75` | Share of the time a mob head stores. |
| `trimShare` | `0.5` | Share of the time an armor trim template stores. |
| `sherdShare` | `0.25` | Share of the time a pottery sherd stores. |
| `maxStoredSeconds` | `600` | Most seconds a bottle can hold through this ability. |

### Stalled Spawner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stalled Spawner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-stalled-spawner.9584e98429c7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 2 min, 90 s, 1 min at levels 1, 2 and 3.

Right-click with a clock while looking at a spawner or trial spawner to stop it from spawning mobs for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 90000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stallMillisByLevel` | `30000, 60000, 90000` | How long the spawner stops at levels 1, 2 and 3, in milliseconds. |
| `spawnRadius` | `6` | Distance from the spawner within which its spawns are stopped, in blocks. |

## Crafting {#crafting .pt-4 .pt-md-0}

Discovery leading Crafting makes the **Forged Seeker**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#discovery)

[← Previous](/adapt/mutation-abilities/discovery#chronos "Timeless Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#enchanting "Runic Seeker")

**Trim Lore**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trim Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore.15113aa04a54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trim Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore.37b508ba42e4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Remembered Stores**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remembered Stores" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/1-remembered-stores.8ee3fe5a90a0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pattern Book**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pattern Book" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/2-pattern-book.83c7fef4ed7e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Novel Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Novel Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/1-novel-craft.734c68f13b91-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The first time you finish crafting an item type, you earn experience for each different material in the recipe. From level 2 you also get a second result. If you dye a filled shulker box, the original keeps its contents and the extra box is empty. Adapt backpacks give experience only.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerMaterialByLevel` | `2, 3, 5` | Experience points per different material at levels 1, 2 and 3. |
| `doubleFromLevel` | `2` | The level from which a first craft gives a second result. |

### Fine Brushwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fine Brushwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/2-fine-brushwork.d76875767f82-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: brushes you craft are marked as yours. Each suspicious sand or gravel you finish brushing with one of them gets extra rolls for Archaeologist rewards, each with a chance of a common or a rare find.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 1, 2` | Extra reward rolls at levels 1, 2 and 3. |
| `chanceShareByLevel` | `0.5, 1, 1` | Share of Archaeologist's reward chance each extra roll gets at levels 1, 2 and 3. |
| `rollChanceWithoutArchaeologist` | `0.12` | Reward chance used when you have not learned Archaeologist. |
| `rareChanceWithoutArchaeologist` | `0.04` | Rare reward chance used when you have not learned Archaeologist. |

### Appraised Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Appraised Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-appraised-salvage.21363a0ddfd7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click while holding gear you found in a structure's loot chest to appraise it: it breaks into part of the materials it was crafted from and gives you experience. Only gear from chests whose loot rolled as you opened them counts, and damaged armor must be repaired first.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experienceByLevel` | `5, 8, 12` | Experience points per appraised piece at levels 1, 2 and 3. |
| `materialShareByLevel` | `0.5, 0.75, 1` | Share of the materials given back at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Discovery leading Enchanting makes the **Runic Seeker**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#discovery)

[← Previous](/adapt/mutation-abilities/discovery#crafting "Forged Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#excavation "Earthen Seeker")

**Studied Runes**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes.249dd6a866fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes.5c8b9866c99e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Far-Travelled**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far-Travelled" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/2-far-travelled.33faea698703-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Lorekeeper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lorekeeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/1-lorekeeper.d56192cb9ce9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lorekeeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/1-lorekeeper.9c0e94bd259f-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you open a structure chest whose loot is rolled as you open it, one enchanted book from that roll has some of its enchantments raised one level each, never past their normal maximum. More of them rise at higher levels.

| Key | Default | What it does |
|---|---|---|
| `raisesBase` | `1` | Enchantments on the book raised at level 1; each level doubles it. |
| `cooldownMillis` | `0` | Cooldown after a book rises, in milliseconds. |

### Brushed Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brushed Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/2-brushed-tome.bb4815e334de-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each suspicious sand or gravel you finish brushing has a chance to also give you an enchanted book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Chance of a book per finished block at levels 1, 2 and 3. |
| `minEnchantLevels` | `5` | Fewest enchanting levels the book is made with. |
| `maxEnchantLevels` | `20` | Most enchanting levels the book is made with. |

### Rune Insight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Insight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-rune-insight.cbbb0c3bafd5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: look at a mob or player and your action bar lists the enchantments on its armor. From level 2 it also lists those on its held items, and at level 3 it shows their levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature's gear can be read from, in blocks. |

## Excavation {#excavation .pt-4 .pt-md-0}

Discovery leading Excavation makes the **Earthen Seeker**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#discovery)

[← Previous](/adapt/mutation-abilities/discovery#enchanting "Runic Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#golemancy "Clockwork Seeker")

**Unearth**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unearth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth.39ca69e0450d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unearth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth.e7e31bb01df8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Dig In**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dig In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in.2d005fbb7c64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dig In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in.c50b77bccd5f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Underway**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Underway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway.d22826fb57b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Underway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway.7fce721f496a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Buried Lead

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Lead" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-buried-lead.0a3581cb1f5d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your action bar names the nearest buried treasure or suspicious sand or gravel near you, with its direction and distance, and a short line points to it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 32, 48` | Tracking reach at levels 1, 2 and 3, in blocks. |
| `pulseMillis` | `4000` | Milliseconds between tracking pulses. |

### Deep Brush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Brush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-deep-brush.48c7b015425c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each suspicious sand or gravel you finish brushing also has a chance to give you treasure from Gravekeeper's finds, such as flint, pottery sherds or an emerald.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 1, 2` | Treasure rolls at levels 1, 2 and 3. |
| `chanceShareByLevel` | `0.5, 1, 1` | Share of the treasure chance each roll gets at levels 1, 2 and 3. |
| `treasureChance` | `0.2` | Treasure chance used when you have not learned Gravekeeper. |

### Earthen Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-earthen-armor.7786a26c5e15-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you stand in a hole or shaft you dug yourself through dirt, sand, gravel or clay, those soft blocks around you count as stone for World Armor (bonus armor from hard blocks like stone around you).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `3000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `stoneShareByLevel` | `0.5, 0.75, 1` | How much soft ground counts as stone at levels 1, 2 and 3. |
| `shaftDigs` | `4` | Soft blocks you broke nearby that make a shaft yours. |
| `shaftRadius` | `2` | Horizontal reach of the shaft around you, in blocks. |
| `shaftDepth` | `8` | Vertical reach of the shaft around you, in blocks. |
| `shaftMemoryMillis` | `600000` | How long a dig still counts, in milliseconds. |
| `rememberedDigs` | `64` | Most digs remembered per player. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Discovery leading Golemancy makes the **Clockwork Seeker**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#discovery)

[← Previous](/adapt/mutation-abilities/discovery#excavation "Earthen Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#herbalism "Verdant Seeker")

**Breach Team**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Team" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team.a1b8ed278534-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breach Team" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team.7cf02d1c29fb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Shared Field Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Field Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes.ac5cd22883ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Field Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes.6e1540941685-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your golems' hits on a mob get a share of Explorer's Luck's banked damage against its kind (extra damage that grows with each kill of that kind). From level 2, a golem's kill of a kind you have never killed counts as your own kill for Explorer's Luck and pays you its first-kill skill XP.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Field Notes bonus your golems get at levels 1, 2 and 3. |
| `bountyFromLevel` | `2` | The level from which a golem's first kill of a species pays you its bounty. |

### Explorer's Escort

<div class="adapt-demo">
<video aria-label="First-person demonstration of Explorer's Escort" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-explorers-escort.0d3d3c6b696a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: the first time you enter a biome or structure type, your nearby golems that are following you are healed and get a burst of speed for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health restored to each following golem at levels 1, 2 and 3. |
| `speedTicksByLevel` | `200, 300, 400` | Speed length at levels 1, 2 and 3, in ticks. |
| `speedBonus` | `0.4` | Movement speed added to each golem, as a share. |
| `escortRange` | `32` | How far from you a following golem shares the reward, in blocks. |
| `maxGolems` | `8` | Most golems that share the reward. |

### Pointed Gaze

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pointed Gaze" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze.5be686ffbf06-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pointed Gaze" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze.ee9cb3a2d893-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Look at a hostile mob for a moment and your golems near you go after it for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gazeMillisByLevel` | `1500, 1000, 500` | How long you hold the look at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 24` | Reach of the signal at levels 1, 2 and 3, in blocks. |
| `holdMillis` | `10000` | How long golems keep after the creature, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature can be marked from, in blocks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Discovery leading Herbalism makes the **Verdant Seeker**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#discovery)

[← Previous](/adapt/mutation-abilities/discovery#golemancy "Clockwork Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#hunter "Feral Seeker")

**Harvest Lessons**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvest Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons.0f3209b52904-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Harvest Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons.b3ec6e7cf713-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Native Thicket**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Native Thicket" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket.c2872b798342-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Native Thicket" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket.781779a432fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**While You Wander**

<div class="adapt-demo">
<video aria-label="First-person demonstration of While You Wander" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander.fe2a9d3ce47b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of While You Wander" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander.262864e4b667-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Botanist's Atlas

<div class="adapt-demo">
<video aria-label="First-person demonstration of Botanist's Atlas" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-botanists-atlas.dad66f82de59-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: the first time you enter a biome you get one of its native plants, such as a sapling, cactus, kelp or seeds. Glow berries, cocoa, pitcher plants and spore blossoms near you also glow for you through blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 24` | Reach of the rare plant outlines at levels 1, 2 and 3, in blocks. |
| `maxOutlines` | `10` | Most plants outlined per pulse. |
| `pulseMillis` | `5000` | Milliseconds between pulses. |

### Seed Vault

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seed Vault" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-seed-vault.18f10f44cd19-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each suspicious sand or gravel you finish brushing has a chance to give you torchflower seeds or a pitcher pod, and rarely a sniffer egg instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.08, 0.12` | Chance of a seed per finished block at levels 1, 2 and 3. |
| `eggShare` | `0.2` | Share of the seed chance that turns up a sniffer egg instead. |

### Native Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Native Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-ground.20c0bb2f7969-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s.

Sneak and right-click with a compass while holding a sapling, seeds or another wild plant in your off hand to point the compass at the nearest land where that plant grows wild, instead of a structure. A line only you see shows the way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `500, 1000, 1500` | Search reach at levels 1, 2 and 3, in blocks; only loaded land is read. |
| `sampleStep` | `16` | Blocks between the read spots, at least 4. |
| `lineTicks` | `80` | How long the direction line shows, in ticks. |

## Hunter {#hunter .pt-4 .pt-md-0}

Discovery leading Hunter makes the **Feral Seeker**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#discovery)

[← Previous](/adapt/mutation-abilities/discovery#herbalism "Verdant Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#kinetics "Kinetic Seeker")

**Known Prey**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Known Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey.3f847019a09e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Known Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey.d61ae735e170-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sighted**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sighted" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted.0103c52fbabe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sighted" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted.6e498359c0dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Tripwire Instinct**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tripwire Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct.c7e078a03d4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tripwire Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct.502bf0a1d77e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Studied Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-studied-prey.c23f155f5004-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Look at a mob, not a player, for a couple of seconds to mark it for a while. A marked mob leaves a red trail only you see, and Explorer's Luck's banked damage against its kind (extra damage that grows with each kill of that kind) counts for more on your hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillis` | `2000` | How long you must hold the look to mark a creature, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature can be studied from, in blocks. |
| `markMillisByLevel` | `10000, 20000, 30000` | How long a mark lasts at levels 1, 2 and 3, in milliseconds. |
| `bonusMultiplierByLevel` | `1.25, 1.5, 2` | Field Notes bonus multiplier on a marked creature at levels 1, 2 and 3. |
| `trailRange` | `48` | How far the marked creature's trail can be followed, in blocks. |
| `maxTracked` | `64` | Most trails kept at once on the server. |

### Cornered in Stone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered in Stone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-cornered-in-stone.db32a380e85b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you take a hit while World Armor is giving you armor (bonus armor from hard blocks like stone around you), you gain extra armor for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorByLevel` | `1, 2, 3` | Armor points added at levels 1, 2 and 3. |
| `durationTicks` | `120` | How long the extra armor lasts, in ticks. |

### Lucky Dig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucky Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-lucky-dig.40de873fc469-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Hunter's Luck, taking damage raises your luck for a while, at a hunger cost. While it is on you, each suspicious sand or gravel you finish brushing has an extra chance at one of Archaeologist's rare rewards. These are a diamond, an emerald, gold ingots or amethyst shards.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 3` | Rare find chance multiplier at levels 1, 2 and 3. |
| `rareChanceWithoutArchaeologist` | `0.04` | Rare find chance used when you have not learned Archaeologist. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Discovery leading Kinetics makes the **Kinetic Seeker**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#discovery)

[← Previous](/adapt/mutation-abilities/discovery#hunter "Feral Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#nether "Infernal Seeker")

### Pulse Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/1-pulse-leap.638bbb903045-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and right-click with a compass to send a Cartographer Pulse: when it finds a structure, you are also launched toward it and drift down with lighter gravity until you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `6, 9, 12` | Blocks of launch at levels 1, 2 and 3. |
| `speedPerRootBlock` | `0.35` | Horizontal speed per square root of the launch blocks. |
| `lift` | `0.6` | Upward speed of the launch. |
| `gravityCut` | `0.6` | Share of gravity taken away while you hang. |
| `maxHangTicks` | `200` | Longest hang, in ticks, in case you never touch the ground. |

### Summit Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Summit Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey.f55df31ebf87-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Summit Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey.fe5e3353603f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Passive: at the top of each jump while Featherweight is active (your higher, floating jumps), your action bar lists the nearest few structures around you with direction and distance for a few seconds, and a short line points to each.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `listedByLevel` | `2, 3, 4` | Structures listed at levels 1, 2 and 3. |
| `baseRange` | `256` | Search range before the level's bonus, in blocks. |
| `rangeBonusByLevel` | `0.25, 0.5, 1` | Search range bonus at levels 1, 2 and 3, as a share. |
| `listTicks` | `100` | How long the list shows, in ticks. |

### First Footfall

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Footfall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall.999eca6b9e19-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of First Footfall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall.e4f92969a09a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you land from a fall in a biome you have not discovered yet, part of the fall damage is taken away and you get a burst of speed for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of the fall damage taken away at levels 1, 2 and 3. |
| `burstTicks` | `100` | Speed burst length before the level's multiplier, in ticks. |
| `burstMultiplierByLevel` | `1.25, 1.5, 2` | Speed burst length multiplier at levels 1, 2 and 3. |
| `speedBonus` | `0.4` | Movement speed added during the burst, as a share. |

## Nether {#nether .pt-4 .pt-md-0}

Discovery leading Nether makes the **Infernal Seeker**. [Swap lead to Nether](/adapt/mutation-abilities/nether#discovery)

[← Previous](/adapt/mutation-abilities/discovery#kinetics "Kinetic Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#pickaxes "Deep Seeker")

### Ember Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Eye with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye.df265e66632a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye.41051a542b9c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<details class="col-12 col-md-6 mx-0 pa-0">
<summary class="ma-0">Watch in plain Minecraft</summary>
<div class="d-flex">
<div class="adapt-demo ma-0 flex-grow-1">
<video aria-label="First-person demonstration of Ember Eye in plain Minecraft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye-plain.20b28a226c9b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>
</div>
</details>

First slot. No cooldown.

Passive: ancient debris, gilded blackstone, chests and spawners near you glow for you through rock. The scan repeats on a slow pulse.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 10, 16` | Reach through rock at levels 1, 2 and 3, in blocks. |
| `pulseMillis` | `10000` | Milliseconds between pulses. |
| `maxOutlines` | `12` | Most blocks of each kind outlined per pulse. |

### Basalt Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Basalt Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor.ed7c7c521c4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Basalt Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor.f1cb13bf6e7f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: basalt, blackstone and nether bricks around you count as extra hard rock for World Armor (bonus armor from hard blocks like stone around you), so you get more armor in basalt deltas and fortresses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `3000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `deepslateShareByLevel` | `0.25, 0.5, 0.75` | Extra weight of each nether rock block at levels 1, 2 and 3, as a share of deepslate's World Armor weight. |

### Lava Reading

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Reading with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/3-lava-reading.1e8bef5cc4e6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

<details class="col-12 col-md-6 mx-0 pa-0">
<summary class="ma-0">Watch in plain Minecraft</summary>
<div class="d-flex">
<div class="adapt-demo ma-0 flex-grow-1">
<video aria-label="First-person demonstration of Lava Reading in plain Minecraft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/3-lava-reading-plain.ee5db2fc1879-pov.webm" muted loop playsinline controls preload="none"></video>
</div>
</div>
</details>

Third slot. No cooldown.

Look at lava for a moment and a line only you see marks the shortest straight crossing of that pool. Your action bar shows its length in blocks and about how much food walking across it would cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 32, 48` | Longest crossing read at levels 1, 2 and 3, in blocks each way. |
| `lookMillis` | `1000` | How long you look at the lava before it is read, in milliseconds. |
| `lookReach` | `32` | Farthest lava you can read from, in blocks. |
| `foodPerBlock` | `0.25` | Food a Lava Walker crossing costs per block of lava, for the estimate shown. |
| `lineTicks` | `100` | How long the crossing line shows, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Discovery leading Pickaxes makes the **Deep Seeker**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#discovery)

[← Previous](/adapt/mutation-abilities/discovery#nether "Infernal Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#ranged "Far-Sighted Seeker")

### Prospector's Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector's Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye.d9b251f45f1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Prospector&#x27;s Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye.68ec72b1bd3f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: ore within a few blocks in front of you glows for you through stone, for each kind of ore you have mined enough of while you have this ability. Deepslate ores count with their stone kind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Reach of the ore outlines at levels 1, 2 and 3, in blocks. |
| `minedPerFamilyByLevel` | `128, 96, 64` | Ore of one kind you must have mined to see that kind, at levels 1, 2 and 3. |
| `viewConeCos` | `0.5` | Narrowest view alignment (cosine) that still outlines an ore. |
| `maxOutlines` | `10` | Most ores outlined per pulse. |
| `pulseMillis` | `1500` | Milliseconds between scans. |

### Lode Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lode Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/2-lode-compass.3191ccfc10d4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and right-click with a compass while holding an ore, raw ore, ingot or gem in your off hand to point the compass at the nearest block of that ore instead of a structure. A line only you see shows the way, and your action bar shows the distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 32, 48` | Vein search reach at levels 1, 2 and 3, in blocks. |
| `sampleStep` | `2` | Blocks between the read positions; veins are wider than one block. |
| `lineTicks` | `80` | How long the direction line shows, in ticks. |

### Stone Bound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Bound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound.968d6bd740dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Bound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound.3c02f64c1c10-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Eternal Pick stack you carry (gained by mining natural blocks, fading when you stop) raises your World Armor (bonus armor from hard blocks like stone around you) by a share, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `1000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `perStackByLevel` | `0.1, 0.15, 0.2` | World Armor raised per Stone Skin stack at levels 1, 2 and 3, as a share. |
| `maxStacks` | `5` | Most Stone Skin stacks counted. |

## Ranged {#ranged .pt-4 .pt-md-0}

Discovery leading Ranged makes the **Far-Sighted Seeker**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#discovery)

[← Previous](/adapt/mutation-abilities/discovery#pickaxes "Deep Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#rift "Rifted Seeker")

### Studied Target

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Target" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/1-studied-target.f7298a7fab3e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Look at a mob for a moment to lock onto it for a while, shown by a red ring. Your next arrow curves to it in flight, and from level 3 it does so even when the mob is behind cover.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gazeMillisByLevel` | `1500, 1250, 1000` | How long you study a creature at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 36, 48` | Farthest a creature can be locked from at levels 1, 2 and 3, in blocks. |
| `lockMillisByLevel` | `5000, 8000, 10000` | How long a lock waits for the shot at levels 1, 2 and 3, in milliseconds. |
| `throughCoverLevel` | `3` | The level from which the arrow seeks a locked creature behind cover. |
| `maxFlightMillis` | `6000` | Longest a seeking arrow steers, in milliseconds. |

### Pulse Flare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Flare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare.aeff39de2110-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pulse Flare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare.58acdbc6cc16-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click with a compass while holding a bow or crossbow in your off hand: when the Cartographer Pulse finds a structure, it also fires a burning, glowing arrow toward it and leaves a red line only you see pointing there. Each flare uses one arrow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `flareTicksByLevel` | `600, 1200, 1800` | How long the flare and its marker last at levels 1, 2 and 3, in ticks. |
| `flareSpeed` | `3` | Speed of the flare arrow. |
| `lineBlocks` | `24` | Length of the marker line, in blocks. |

### Distant Lessons

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distant Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons.0eaf125e3613-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Distant Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons.3c35051ed3f3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mob you kill with a shot from far away counts twice for Explorer's Luck, banking twice the extra damage against its kind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `30, 25, 20` | Distance a kill needs at levels 1, 2 and 3, in blocks. |

## Rift {#rift .pt-4 .pt-md-0}

Discovery leading Rift makes the **Rifted Seeker**. [Swap lead to Rift](/adapt/mutation-abilities/rift#discovery)

[← Previous](/adapt/mutation-abilities/discovery#ranged "Far-Sighted Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#seaborne "Tidal Seeker")

### Seeker's Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeker's Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye.ff677072b461-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seeker&#x27;s Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye.b3cf45cf8217-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and left-click with an ender eye to choose a structure kind, then right-click with it to use the eye up and find the nearest structure of that kind. A particle trail points the way, your compass points to it and your action bar shows its distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `500, 1000, 2000` | Search reach at levels 1, 2 and 3, in blocks. |
| `flightBlocks` | `12` | How far the eye's trail reaches, in blocks. |

### Survey Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/2-survey-pearl.a5ed730d26ef-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an ender pearl you throw lands, chests and spawners around the landing spot glow for you through blocks for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach around the landing at levels 1, 2 and 3, in blocks. |
| `glowTicks` | `100` | How long the glow lasts, in ticks. |
| `maxOutlines` | `12` | Most blocks outlined per landing. |

### Atlas Recall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Atlas Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall.c24ca4241f59-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Atlas Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall.c5586e7058e6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Voidborn saves you from a killing blow (using an ender pearl) but finds no safe spot nearby and would send you to world spawn, you land on the nearest structure your Omniscience Atlas has recorded instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `300, 600, 1000` | Farthest Atlas structure used at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `1000` | How soon after the lethal hit the spawn blink is caught, in milliseconds. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Discovery leading Seaborne makes the **Tidal Seeker**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#discovery)

[← Previous](/adapt/mutation-abilities/discovery#rift "Rifted Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#stealth "Silent Seeker")

### Seafloor Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seafloor Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey.0526bdb7aff6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seafloor Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey.0a7bae9b38fe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are in water, your action bar names the nearest shipwreck, ocean ruin, ocean monument or buried treasure with its direction and distance, and a short line points to it. From level 2, chests and spawners near you also glow for you through blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseRange` | `160` | Sea structure search range before the multiplier, in blocks. |
| `rangeMultiplierByLevel` | `1.5, 2, 3` | Search range multiplier at levels 1, 2 and 3. |
| `maxRange` | `600` | Longest search range, in blocks. |
| `pulseMillis` | `4000` | Milliseconds between survey pulses while in water. |
| `keenEyeFromLevel` | `2` | The level from which Keen Eye outlines chests all around you. |
| `keenEyeReach` | `16` | Reach of the chest outlines, in blocks. |
| `maxOutlines` | `8` | Most chests outlined per pulse. |

### Tidal Brush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Brush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush.8c36d897eee2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tidal Brush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush.c169d433c9ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you finish brushing suspicious sand or gravel while in water or rain, you get extra common archaeology finds such as brick, clay or flint. Each block also has a chance to give a nautilus shell or prismarine crystals.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 2.5` | Brushing speed at levels 1, 2 and 3; each whole step above 1 is one extra find and the rest is the chance of another. |
| `seaFindChance` | `0.25` | Chance a finished block also gives a sea find. |
| `shellShare` | `0.3` | Share of sea finds that are a nautilus shell rather than prismarine crystals. |

### Brine Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending.27308845c95c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending.bc57468127e9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you are in water or rain, Better Mending (sneak and left-click with a damaged Mending item to repair it with experience points) repairs more durability per experience point.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Repair per experience point multiplier at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Discovery leading Stealth makes the **Silent Seeker**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#discovery)

[← Previous](/adapt/mutation-abilities/discovery#seaborne "Tidal Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#swords "Bladed Seeker")

### Unseen Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unseen Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study.37350ce5a636-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unseen Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study.36a132d205c0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Look at a mob and your action bar shows whether it can see you. If it can, keep looking at it while you sneak for a moment: it loses track of you and cannot target you again for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `1500, 1250, 1000` | How long you study a creature while sneaking at levels 1, 2 and 3, in milliseconds. |
| `targetCooldownMillisByLevel` | `20000, 15000, 10000` | How long before the same creature can be studied again at levels 1, 2 and 3, in milliseconds. |
| `lostMillis` | `5000` | How long a studied creature cannot take you as its target again, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature can be studied from, in blocks. |

### Blindside Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blindside Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes.8a29e2c3afe6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blindside Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes.93ae880c2b1f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you hit a mob that is not after you and has no line of sight to you, Explorer's Luck's banked damage against its kind (extra damage that grows with each kill of that kind) counts for more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Field Notes bonus multiplier on unseen hits at levels 1, 2 and 3. |

### Vanishing Lesson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanishing Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson.96fb596db7d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vanishing Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson.74e9acef21c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), a smoke cloud bursts around you for a few seconds. Inside it you turn invisible, mobs drop their aggression and cannot target you, and everything inside is blinded, you included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudSecondsByLevel` | `2, 3, 4` | How long the cloud lasts at levels 1, 2 and 3, in seconds. |
| `radius` | `3` | Radius of the cloud in blocks. |

## Swords {#swords .pt-4 .pt-md-0}

Discovery leading Swords makes the **Bladed Seeker**. [Swap lead to Swords](/adapt/mutation-abilities/swords#discovery)

[← Previous](/adapt/mutation-abilities/discovery#stealth "Silent Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#taming "Wild Seeker")

### Studied Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/1-studied-strike.6dea479e0fb4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Look at a mob or player for a few seconds until sparks burst over it. Your next sword hit on it deals extra damage, as Duelist's Verdict's bonus against low-health targets would, whatever its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `3000, 2500, 2000` | How long you study a creature at levels 1, 2 and 3, in milliseconds. |
| `finishingBonus` | `0.35` | Finishing bonus without Duelist's Verdict, as a share of the hit. |
| `gazeRange` | `16` | Farthest a creature can be studied from, in blocks. |

### Last Lesson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson.0bbaf7180a81-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Last Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson.dc9302b0c4eb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), your next sword hit within a few seconds heals you for a share of its damage. Only the first sword hit after the save counts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `0.3, 0.4, 0.5` | Share of the hit's damage healed at levels 1, 2 and 3. |
| `windowMillis` | `4000` | How long after the save the healing hit may land, in milliseconds. |

### Ground Truth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Truth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth.16a28718de87-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Truth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth.71e41c169a08-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while exactly one hostile mob or player is near you, World Armor (bonus armor from hard blocks like stone around you) gives you more armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `updateMillis` | `1000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |
| `multiplierByLevel` | `1.5, 1.75, 2` | World Armor multiplier in a duel at levels 1, 2 and 3. |
| `engageRadius` | `8` | Radius in which foes count toward the duel, in blocks. |

## Taming {#taming .pt-4 .pt-md-0}

Discovery leading Taming makes the **Wild Seeker**. [Swap lead to Taming](/adapt/mutation-abilities/taming#discovery)

[← Previous](/adapt/mutation-abilities/discovery#swords "Bladed Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#tragoul "Sanguine Seeker")

### Pack Scouts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Scouts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts.416848839522-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Scouts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts.424977a09634-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: chests and spawners near your closest few pets glow for you through blocks. From level 2, when one of your pets is the first to reach a biome or structure type you have never visited, you get experience and a short burst of speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Outline reach around each pet at levels 1, 2 and 3, in blocks. |
| `petsByLevel` | `2, 3, 4` | Pets that scout at levels 1, 2 and 3. |
| `trailblazerFromLevel` | `2` | The level from which a pet's first visit earns a reward. |
| `petRange` | `48` | How far from you a pet can be and still scout, in blocks. |
| `maxOutlinesPerPet` | `4` | Most outlines around one pet per pulse. |
| `experiencePerVisit` | `10` | Experience points a pet's first visit pays you. |
| `speedBonus` | `0.2` | Movement speed added after a pet's first visit, as a share. |
| `speedTicks` | `100` | How long the speed burst lasts, in ticks. |
| `pulseMillis` | `2000` | Milliseconds between scouting pulses. |

### Studied Taming

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Taming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming.784b7c0545e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Taming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming.e691a6e77061-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Look at an untamed animal for a moment, then feed it its taming food: Wild Empathy (a better chance to tame an animal) gets an extra chance to tame it at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `2000, 1500, 1000` | How long you study the animal at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Tame chance added at levels 1, 2 and 3, in points of chance. |
| `gazeRange` | `16` | Farthest an animal can be studied from, in blocks. |

### Pack Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes.82fa86f6208a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes.a88a88a27375-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when one of your pets kills a mob, it can count as your own kill for Explorer's Luck, banking extra damage against that kind of mob and paying its first-kill skill XP.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Chance a pet kill counts as yours at levels 1, 2 and 3, so on average its share of a kill. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Discovery leading TragOul makes the **Sanguine Seeker**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#discovery)

[← Previous](/adapt/mutation-abilities/discovery#taming "Wild Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#unarmed "Iron-Fisted Seeker")

### Blood Ledger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Ledger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger.826f3a894c1a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Ledger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger.95f72d199f8c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Experimental Resistance spends experience levels to soften a hit that would leave you at low health. When it saves you, it pays first from Crimson Tide's blood reservoir (healing past full health that your hits store), then from level 2 with bones from your inventory. Only what is left costs levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bloodPerLevel` | `2` | Crimson Tide blood, in health points, that pays one level of a save. |
| `bonesFromLevel` | `2` | The ability level from which bones also pay. |
| `bonesPerLevelByLevel` | `2, 2, 1` | Bones that pay one level of a save, at levels 1, 2 and 3. |

### Learned Bleeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learned Bleeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding.8e760af8a4fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Learned Bleeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding.dbd1039923e5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you hit a mob whose kind you have banked damage against with Explorer's Luck, Crimson Tide (all damage you deal heals you for a share) heals you extra, up to a limit each second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Extra siphon healing at levels 1, 2 and 3, as a share of the siphon's own. |
| `healCapPerSecond` | `2` | Most extra health healed per second. |

### Pilgrim's Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pilgrim's Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant.da8a2f050f1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pilgrim&#x27;s Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant.50e891465f4f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: the first time you enter each kind of structure, a skeleton servant that fights for you rises beside you for a while. It costs no bones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeTicksByLevel` | `600, 900, 1200` | How long the servant stays at levels 1, 2 and 3, in ticks. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Discovery leading Unarmed makes the **Iron-Fisted Seeker**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#discovery)

[← Previous](/adapt/mutation-abilities/discovery#tragoul "Sanguine Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#agility "Fleet Runesmith")

### Stone Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/1-stone-knuckles.66d8d778e419-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while World Armor gives you armor (bonus armor from hard blocks like stone around you), your punches with an empty main hand deal extra damage for each point of it, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerPointByLevel` | `0.15, 0.25, 0.35` | Bare hand damage per World Armor point at levels 1, 2 and 3. |
| `capByLevel` | `3, 4, 5` | Most extra damage per punch at levels 1, 2 and 3. |

### Weak Point

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/2-weak-point.2feb81793678-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your first punch with an empty main hand on a mob of a kind you have no banked kill damage against gives it Slowness II and Weakness II for a few seconds. Each mob can be struck this way only once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseTicks` | `60` | Slowness and weakness length before the level's extra, in ticks. |
| `extraTicksByLevel` | `40, 60, 80` | Extra length at levels 1, 2 and 3, in ticks. |
| `rememberedCreatures` | `512` | Creatures remembered as already struck before the memory resets. |

### Bare Brushing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Brushing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing.29d434ff1c2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bare Brushing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing.9a225cb79d5e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click suspicious sand or gravel with an empty hand to brush it, faster than with a brush. A block brushed clean this way gives you one Archaeologist reward, with a better chance of a rare one, but its own buried item is lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 1.75, 2` | Brushing speed at levels 1, 2 and 3, against a brush's. |
| `rareBonusByLevel` | `0.02, 0.04, 0.06` | Rare find chance added at levels 1, 2 and 3. |
| `strokeMillis` | `600` | Milliseconds between strokes at brush speed; each stroke dusts one stage. |
| `rareChanceWithoutArchaeologist` | `0.04` | Rare find chance used when you have not learned Archaeologist. |

## Fuel

An upgrade that overcharges with Discovery's Fuel takes 1 paper or map. The settings are in `adaptations/adapt/discovery/fuel.toml`.

## See also

[← Crafting](/adapt/mutation-abilities/crafting) · [All mutations](/adapt/mutation-abilities) · [Enchanting →](/adapt/mutation-abilities/enchanting)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Discovery upgrades](/adapt/upgrades/discovery). Skill: [Discovery](/adapt/18-skill-discovery).
