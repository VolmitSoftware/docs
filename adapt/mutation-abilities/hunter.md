---
title: "Mutation Abilities - Hunter"
description: "The abilities of every mutation Hunter leads"
published: true
date: 2026-12-15T22:15:53.865Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Herbalism](/adapt/mutation-abilities/herbalism) · [All mutations](/adapt/mutation-abilities) · [Kinetics →](/adapt/mutation-abilities/kinetics)

Choose a partner below to see the three abilities you get when **Hunter** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/hunter/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/hunter/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Hunter leading Agility makes the **Fleet Predator**. [Swap lead to Agility](/adapt/mutation-abilities/agility#hunter)

[← Previous](/adapt/mutation-abilities/herbalism#unarmed "Iron-Fisted Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#architect "Stonewrought Predator")

### Startle Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Startle Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/1-startle-leap.7d4926d444f0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when a mob or player hits you in melee while you sprint, you are thrown clear, away from the attacker. With Blood Frenzy, the Regeneration from that hit lasts longer and you also get a short burst of Speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwBlocksByLevel` | `3, 4, 5` | How far you are thrown at levels 1, 2 and 3, in blocks. |
| `longerByLevel` | `0.25, 0.5, 0.75` | How much longer Blood Frenzy's regeneration and speed last at levels 1, 2 and 3. |
| `pushPerBlock` | `0.3` | Push per block thrown. |
| `lift` | `0.4` | Upward lift of the throw. |
| `frenzySpeedTicks` | `60` | Length of Blood Frenzy's speed burst the extra speed is a share of, in ticks. |

### Running Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/2-running-kill.204f81fb8be4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a kill you make while running at Slipstream's top speed rolls for Stalker's Trail trophies (extra drops and sometimes a head) as if you had sneaked, and may also drop a feather or a rabbit's foot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraChanceByLevel` | `0.1, 0.15, 0.2` | Chance of the extra feather or rabbit's foot at levels 1, 2 and 3. |

### Ghost Slide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghost Slide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/3-ghost-slide.288792146347-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Passive: when you start a Slipstream slide (sprint, then sneak) while invisible, the slide carries you farther, and mobs hunting you that you pass close by during it lose track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.2, 0.35, 0.5` | How much further the slide carries you at levels 1, 2 and 3. |
| `slideTicks` | `20` | How long passing mobs are shaken off after the slide starts, in ticks. |
| `passRadius` | `2` | How close a mob must be to lose track of you, in blocks. |

## Architect {#architect .pt-4 .pt-md-0}

Hunter leading Architect makes the **Stonewrought Predator**. [Swap lead to Architect](/adapt/mutation-abilities/architect#hunter)

[← Previous](/adapt/mutation-abilities/hunter#agility "Fleet Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#axes "Cleaving Predator")

### Sudden Blind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sudden Blind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/1-sudden-blind.daff1e49e196-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3.

Passive: when a mob hits you in melee, a wall of tinted glass two blocks high rises in the open space between you and it, then vanishes after a few seconds. Killing that mob before the wall vanishes rolls for Stalker's Trail trophies (extra drops, sometimes a head) as if you had sneaked.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 3, 3` | Wall width at levels 1, 2 and 3, in blocks. |
| `lastsTicksByLevel` | `60, 80, 100` | How long the wall stands at levels 1, 2 and 3, in ticks. |

### Chalked Trail

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chalked Trail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/2-chalked-trail.d06d297010b3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while a mob is on your blood trail, white ash marks are left on the ground along its path. Each mark stays for a while, so you can still follow the path after the blood trail itself has ended.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lastsMillisByLevel` | `30000, 45000, 60000` | How long each chalk mark lasts at levels 1, 2 and 3, in milliseconds. |
| `spacing` | `1.5` | Least distance between two chalk marks, in blocks. |
| `maxMarks` | `48` | Most chalk marks one player has down at once. |

### Home Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Home Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/3-home-ground.63d676ee40ab-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your hits on a target standing on a block you placed add extra Apex Predator stacks, so your damage bonus on it climbs faster. Placed blocks stop counting after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraStacksByLevel` | `1, 1, 2` | Extra ramp stacks per hit at levels 1, 2 and 3. |
| `memoryMillisByLevel` | `600000, 1200000, 1800000` | How long a placed block counts as your ground at levels 1, 2 and 3, in milliseconds. |
| `maxBlocks` | `2048` | Placed blocks remembered per player. |

## Axes {#axes .pt-4 .pt-md-0}

Hunter leading Axes makes the **Cleaving Predator**. [Swap lead to Axes](/adapt/mutation-abilities/axes#hunter)

[← Previous](/adapt/mutation-abilities/hunter#architect "Stonewrought Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#blocking "Shielded Predator")

### Wounded Swing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Swing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/1-wounded-swing.b22f5021c949-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are below full health, your axe hits widen Sundering Cleave's arc (the side hits on targets in front of you), more the lower your health. With Blood Frenzy, those side hits also gain a share of its low-health boost, so they hit harder as your health falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusShareByLevel` | `0.5, 0.75, 1` | Share of Blood Frenzy's low-health boost added to side hits at levels 1, 2 and 3. |
| `coneWidthByLevel` | `1.5, 1.75, 2` | How many times as wide Sundering Cleave's cone gets near zero health, at levels 1, 2 and 3. |
| `maxHalfArcDegrees` | `90` | Widest half angle the widened cone may reach, in degrees. |

### Bark Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/2-bark-mend.1d1b71f56412-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when a hit you take sets off Blood Frenzy while you carry Bark Hide absorption (a layer of absorption hearts for each log you break with an axe), one layer is spent to make Blood Frenzy's Regeneration last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `20, 40, 60` | Regeneration ticks added per spent layer at levels 1, 2 and 3. |

### Big Game Sunder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Big Game Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/3-big-game-sunder.4eb2d8df4122-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Apex Predator, your axe hits on big game (ravagers, iron golems, wardens, elder guardians and bosses) deal extra damage for each Sundering Cleave shred stack it carries. Keep hitting it with an axe to build more shred.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusPerStackByLevel` | `0.03, 0.04, 0.05` | Damage added per Sundering Cleave layer on big game at levels 1, 2 and 3. 0.03 is 3%. |

## Blocking {#blocking .pt-4 .pt-md-0}

Hunter leading Blocking makes the **Shielded Predator**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#hunter)

[← Previous](/adapt/mutation-abilities/hunter#axes "Cleaving Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#brewing "Distilled Predator")

### Cornered Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/1-cornered-quarry.e1df8f88969b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold a shield in your off hand, melee hits from a target on your blood trail that stands in front of you have a chance to be stopped, without raising the shield. Each stopped hit adds an Apex Predator stack on that target, so your next hits on it deal more damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stopChanceByLevel` | `0.333, 0.5, 0.667` | Chance a front melee hit from a trailed mob is stopped at levels 1, 2 and 3. |

### Tusk Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tusk Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/2-tusk-guard.e463248ea6ed-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Apex Predator, when big game (ravagers, iron golems, wardens, elder guardians and bosses) hits you while your shield is raised, you take no knockback from that hit and the shield loses less durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wearCutByLevel` | `0.5, 0.7, 0.9` | Share of the shield wear taken away at levels 1, 2 and 3. |
| `windowMillis` | `250` | How long after the blocked hit knockback and wear are cut, in milliseconds. |

### Trail Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/3-trail-return.43f2f98774e9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Mirror Guard, projectiles that strike your raised shield are steered at the nearest target on your blood trail within range, instead of going back at the shooter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seekByLevel` | `8, 12, 16` | Farthest trailed mob a sent-back shot seeks at levels 1, 2 and 3, in blocks. |
| `minSpeed` | `1.2` | Slowest speed a bent shot flies at. |

## Brewing {#brewing .pt-4 .pt-md-0}

Hunter leading Brewing makes the **Distilled Predator**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#hunter)

[← Previous](/adapt/mutation-abilities/hunter#blocking "Shielded Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#chronos "Timeless Predator")

### Trophy Reagents

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Reagents" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/1-trophy-reagents.7245e54d6977-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your Stalker's Trail trophy kills (kills made while sneaking or with a long-range shot) of spiders, blazes, ghasts, rabbits, phantoms, magma cubes and big game may drop an extra brewing item, such as a spider eye or blaze powder. At the top level, big game drops two.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.5, 0.75` | Chance of the ingredient at levels 1, 2 and 3. |
| `bigGameReagent` | `"minecraft:ghast_tear"` | Ingredient big game drops, as it has no ingredient of its own. |

### Reflex Swig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reflex Swig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/2-reflex-swig.adfc45d45f45-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Passive: when a hit leaves you below a share of your health, you instantly drink the first Potion of Healing or Regeneration in your hotbar, without switching to it or stopping. The empty bottle stays in its slot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthFraction` | `0.5` | Share of your health a hit must drop you below. |

### Blooded Vial

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blooded Vial" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/3-blooded-vial.0e1ca7ce99d0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: killing a mob on your blood trail may drop a Blooded Vial, a honey bottle that gives you Strength for a while when you drink it, along with what honey normally does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance of a vial at levels 1, 2 and 3. |
| `draughtTicksByLevel` | `600, 900, 1200` | Strength the vial gives at levels 1, 2 and 3, in ticks. |

## Chronos {#chronos .pt-4 .pt-md-0}

Hunter leading Chronos makes the **Timeless Predator**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#hunter)

[← Previous](/adapt/mutation-abilities/hunter#brewing "Distilled Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#crafting "Forged Predator")

### Patient Predator

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patient Predator" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/1-patient-predator.f2c049a1b363-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Apex Predator remembers your stacks on your last few targets for a while. If you switch targets or stop hitting, then come back to one of them in time, your next hit on it picks up its old stacks again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptMillisByLevel` | `10000, 20000, 30000` | How long a mob's stacks are kept at levels 1, 2 and 3, in milliseconds. |
| `targetsByLevel` | `2, 3, 4` | Mobs whose stacks are kept at once at levels 1, 2 and 3. |

### Hunted Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunted Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/2-hunted-mark.9855098310d6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 90 s, 70 s, 50 s at levels 1, 2 and 3.

Passive: when a hit leaves you below half health, the spot where you stood a moment before is marked for a while. Your next Second Chance rewind input (sneak and press swap hands) takes you back to that spot instead, restoring the health you had there if it was higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `90000, 70000, 50000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `backMillisByLevel` | `1000, 2000, 3000` | How far back the mark reaches at levels 1, 2 and 3, in milliseconds. |
| `markMillis` | `30000` | How long the mark waits for your rewind, in milliseconds. |

### Clean Hour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clean Hour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/3-clean-hour.0e12a768e8e2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Time Lord, each Stalker's Trail trophy kill (a kill made while sneaking or with a long-range shot) adds stored time to the first chrono bottle you carry that is not full. Big game (ravagers, iron golems, wardens, elder guardians and bosses) adds extra time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsByLevel` | `2, 3, 5` | Seconds banked per clean kill at levels 1, 2 and 3. |
| `bigGameSecondsByLevel` | `10, 8, 6` | Extra seconds banked for big game at levels 1, 2 and 3. |

## Crafting {#crafting .pt-4 .pt-md-0}

Hunter leading Crafting makes the **Forged Predator**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#hunter)

[← Previous](/adapt/mutation-abilities/hunter#chronos "Timeless Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#discovery "Wayfaring Predator")

### Field Dressing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Dressing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/1-field-dressing.df7a059f772c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Field Workshop, a few of the drops from each mob you kill are turned into useful items on the spot: bones into bone meal, string into white wool and rotten flesh into leather. Items Drop to Inventory then sends them to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `2, 4, 8` | Drop items converted per kill at levels 1, 2 and 3. |

### Lucky Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucky Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/2-lucky-craft.5c39957f88cd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: for a while after a hit you take gives you Hunter's Luck, any tool or armor you craft that comes out without a Grand Artisan masterwork bonus (extra durability and an enchantment) gets a second chance to roll one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.08, 0.12` | Second Masterwork chance at levels 1, 2 and 3. |
| `windowMillis` | `60000` | How long the luck lasts after the hit, in milliseconds. |

### Honed Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honed Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/3-honed-focus.441e55e11c39-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: once your Apex Predator stacks on a target reach their cap, each further hit on it with a masterwork weapon (one that rolled a Grand Artisan masterwork bonus) counts as one more stack, up to a few. The more extra durability the masterwork bonus gave, the more extra stacks it allows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityPerStepByLevel` | `150, 120, 100` | Masterwork durability per extra ramp step at levels 1, 2 and 3. |
| `maxSteps` | `3` | Most extra ramp steps. |

## Discovery {#discovery .pt-4 .pt-md-0}

Hunter leading Discovery makes the **Wayfaring Predator**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#hunter)

[← Previous](/adapt/mutation-abilities/hunter#crafting "Forged Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#enchanting "Runic Predator")

### Big Game Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Big Game Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/1-big-game-compass.33baa52cb4d7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Omniscience, your action bar shows the nearest ravager, warden or elder guardian within range, with its distance and compass direction. The readout updates every couple of seconds while one is near.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `64, 96, 128` | How far the quarry is sensed at levels 1, 2 and 3, in blocks. |
| `verticalReach` | `48` | How far above and below you the search reaches, in blocks. |
| `quarries` | `"minecraft:ravager", "minecraft:warden", "minecraft:elder_guardian"` | Entity ids counted as quarry. |

### First Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/2-first-trophy.51af5e8921b1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: the first time you kill each kind of mob (the kill Explorer's Luck rewards), it rolls for Stalker's Trail trophies (extra drops and sometimes the mob's head) as if you had sneaked, with a better head chance. If the kill was already a sneaking or long-range kill, you get an extra head roll instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `headMultiplierByLevel` | `1.5, 2, 3` | Times Trophy Skinner's head chance on a first kill at levels 1, 2 and 3. |

### Snare Alarm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Alarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/3-snare-alarm.aa8ae74cc52c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Omniscience, when one of your Stalker's Trail snares roots or catches a mob, your action bar shows that mob's direction and distance for a while, as long as you stay within range of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shownMillisByLevel` | `10000, 20000, 30000` | How long the catch is shown at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `64, 128, 256` | Farthest you can be from the catch at levels 1, 2 and 3, in blocks. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Hunter leading Enchanting makes the **Runic Predator**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#hunter)

[← Previous](/adapt/mutation-abilities/hunter#discovery "Wayfaring Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#excavation "Earthen Predator")

### Enchanted Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/1-enchanted-quarry.1f08e93bf907-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: killing a mob on your blood trail that wears or holds enchanted gear may drop one of that gear's enchantments as an enchanted book, on top of Arcane Siphon's own chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bookChanceByLevel` | `0.5, 0.75, 1` | Chance of the book at levels 1, 2 and 3. |

### Trophy Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/2-trophy-tome.850e1060f952-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a Stalker's Trail trophy kill (made while sneaking or with a long-range shot) of big game may drop an enchanted book for hunting its kind. Big game is ravagers, iron golems, wardens, elder guardians and bosses. Smite is for undead, Impaling for elder guardians, Sharpness for the rest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.35, 0.5` | Chance of the book at levels 1, 2 and 3. |

### Rune Trail

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Trail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/3-rune-trail.56f75318fd80-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while the nearest mob on your blood trail wears or holds enchanted gear, your action bar names the enchantments on that gear, with their levels. Higher levels name more of them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shownByLevel` | `1, 2, 99` | Enchantments named at levels 1, 2 and 3; the all-at value or more names every one. |
| `allAt` | `99` | Count at which every enchantment is named. |

## Excavation {#excavation .pt-4 .pt-md-0}

Hunter leading Excavation makes the **Earthen Predator**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#hunter)

[← Previous](/adapt/mutation-abilities/hunter#enchanting "Runic Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#golemancy "Clockwork Predator")

### Go to Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Go to Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/1-go-to-ground.181a2395560f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 25 s, 20 s, 15 s at levels 1, 2 and 3.

Passive: when you survive a hit while standing on dirt, grass, sand, gravel or other soft ground, you sink two blocks into it and the ground closes over you for a few seconds, then you return to the surface. Mobs hunting you lose track of you, and any Regeneration you have becomes one level stronger.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `underTicksByLevel` | `40, 60, 60` | How long you stay under at levels 1, 2 and 3, in ticks. |
| `shakeRadius` | `24` | How far around you hunting mobs lose you, in blocks. |

### Ambush Shaft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/2-ambush-shaft.7d297e798b82-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while a solid block is just above your head, as in a shaft you dug, each hit you land adds several Apex Predator stacks at once instead of one. Kills you make from there roll for Stalker's Trail trophies (extra drops, sometimes a head) as if you had sneaked.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Ramp stacks a shaft hit lands at levels 1, 2 and 3. |
| `coverDepth` | `3` | How far above your head ground counts as cover, in blocks. |

### Lucky Sifting

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucky Sifting" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/3-lucky-sifting.bcb5393d5455-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: for a while after a hit you take gives you Hunter's Luck, sand and gravel you break may drop a small extra treasure, such as a gold nugget, flint or an emerald.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.02, 0.04, 0.06` | Extra treasure chance per block at levels 1, 2 and 3. 0.02 is 2 points. |
| `windowMillis` | `60000` | How long the luck lasts after the hit, in milliseconds. |
| `treasures` | `"minecraft:gold_nugget", "minecraft:iron_nugget", "minecraft:flint", "minecraft:emerald", "minecraft:amethyst_shard", "minecraft:prismarine_crystals"` | Treasures the extra roll picks from. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Hunter leading Golemancy makes the **Clockwork Predator**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#hunter)

[← Previous](/adapt/mutation-abilities/hunter#excavation "Earthen Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#herbalism "Verdant Predator")

### Shared Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/1-shared-instinct.133e6744a160-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a hit you take sets off Blood Frenzy, your golems near you get Strength and Speed for a few seconds. When it sets off Hunter's Resistance, they also get your Resistance for part of its time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | How far from you golems share the buffs at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the buff's length the golems get at levels 1, 2 and 3. |
| `frenzyTicks` | `100` | Full length of the strength and speed golems take from Blood Frenzy, in ticks. |

### Gatherer Spoils

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gatherer Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/2-gatherer-spoils.22ab80254ab0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you kill a mob and its drops do not all fit in your inventory, the rest land beside your nearest Gatherer golem (a golem with Forgemaster's Gatherer Core) instead of at your feet, for it to gather.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | How far your Gatherer golem may be at levels 1, 2 and 3, in blocks. |

### Iron Adrenaline

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Adrenaline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/3-iron-adrenaline.329fb3f1e250-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Blood Frenzy, your melee hits deal extra damage while your nearest golem is more hurt than you. The bonus grows with the gap, as if Blood Frenzy's low-health boost read the golem's health instead of yours.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 8, 10` | How far your golem may be at levels 1, 2 and 3, in blocks. |
| `weightByLevel` | `0.5, 0.75, 1` | Weight of the golem's missing health at levels 1, 2 and 3. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Hunter leading Herbalism makes the **Verdant Predator**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#hunter)

[← Previous](/adapt/mutation-abilities/hunter#golemancy "Clockwork Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#kinetics "Kinetic Predator")

### Swarm Call

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/1-swarm-call.414250c2a1c7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: with Wildgrowth, when a mob hits you, in melee or with a projectile, while you hold a flower in your main hand, bees near you turn and attack it. Players who hit you are never targeted.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `2, 4, 8` | Most bees sent at levels 1, 2 and 3. |
| `beeRadius` | `16` | How far from you bees answer the call, in blocks. |
| `flowers` | `"minecraft:dandelion", "minecraft:poppy", "minecraft:blue_orchid", "minecraft:allium", "minecraft:azure_bluet", "minecraft:red_tulip", "minecraft:orange_tulip", "minecraft:white_tulip", "minecraft:pink_tulip", "minecraft:oxeye_daisy", "minecraft:cornflower", "minecraft:lily_of_the_valley", "minecraft:torchflower", "minecraft:sunflower", "minecraft:lilac", "minecraft:rose_bush", "minecraft:peony", "minecraft:pink_petals", "minecraft:wither_rose"` | Items that count as a flower in hand. |

### Baited Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Baited Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/2-baited-snare.1c5468d6aea1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Right-click a block with a snare while holding wheat, carrots or seeds in your off hand to bait the snare with one of them. For a while, nearby animals that eat that food (cows and sheep for wheat, pigs and horses for carrots, chickens for seeds) walk to it and are held still beside it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lureRadiusByLevel` | `8, 12, 16` | How far animals smell the bait at levels 1, 2 and 3, in blocks. |
| `holdTicksByLevel` | `200, 400, 600` | How long a lured animal is held at levels 1, 2 and 3, in ticks. |
| `holdRadius` | `1.6` | How close to the snare an animal is held, in blocks. |
| `baitMillis` | `120000` | How long bait keeps drawing animals, in milliseconds. |
| `animalsPerBait` | `3` | Animals one bait draws and holds. |
| `maxBaitsPerPlayer` | `4` | Baited snares one player may have at once. |
| `maxBaits` | `64` | Baited snares on the server at once. |

### Rooted Stand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Stand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/3-rooted-stand.ffdb5c9d6e54-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a hit you take gives you Resistance from Hunter's Resistance while you stand on grass, dirt, farmland, moss or mycelium, that Resistance is one level stronger and lasts longer. Resistance you already had before the hit is not boosted.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `1.25, 1.5, 2` | How many times as long the resistance lasts at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Hunter leading Kinetics makes the **Kinetic Predator**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#hunter)

[← Previous](/adapt/mutation-abilities/hunter#herbalism "Verdant Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#nether "Infernal Predator")

### Wounded Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/1-wounded-charge.755d7ed875a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a hit you take sets off Blood Frenzy, your next melee hit with a spear within a few seconds deals extra damage, a share of Lancer's top running bonus, as if you had charged in at full speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `3000` | How long after the hit the charge waits for a spear hit, in milliseconds. |
| `chargeShareByLevel` | `0.5, 0.75, 1` | Share of Lancer's full charge damage the hit deals at levels 1, 2 and 3. |

### Big Game Breach

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Big Game Breach" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/2-big-game-breach.f1e825f1fb3c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Apex Predator, a mace smash attack that lands on big game (ravagers, iron golems, wardens, elder guardians and bosses) strips extra armor from it for a while, on top of Comet's shred.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stripByLevel` | `1.25, 1.5, 2` | How many times Comet's armor strip big game takes at levels 1, 2 and 3. |

### Trail Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/3-trail-lunge.05d3731d6e3d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when you lunge with a spear enchanted with Lunge while facing a mob on your blood trail (the trail a mob leaves once your hit leaves it badly wounded), the lunge steers you straight at it if it is within reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 8, 10` | Farthest trailed mob the lunge homes onto at levels 1, 2 and 3, in blocks. |
| `minAim` | `0.5` | How closely you must face the prey, as the cosine of the angle off your aim. |
| `speedPerBlock` | `0.22` | Lunge speed per block of distance to the prey. |
| `maxSpeed` | `2.2` | Fastest the homing lunge may launch you. |
| `lift` | `0.15` | Upward lift added to the lunge. |

## Nether {#nether .pt-4 .pt-md-0}

Hunter leading Nether makes the **Infernal Predator**. [Swap lead to Nether](/adapt/mutation-abilities/nether#hunter)

[← Previous](/adapt/mutation-abilities/hunter#kinetics "Kinetic Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#pickaxes "Deep Predator")

### Fire Blooded

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fire Blooded" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/1-fire-blooded.aeeedbe8b033-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: burns from lava and magma blocks set off Blood Frenzy (bonus damage, a speed burst and Regeneration), which normally ignores them, at most once every few seconds. Each of these frenzies costs food as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalMillisByLevel` | `3000, 2000, 1000` | Shortest time between two burns that count as a hit at levels 1, 2 and 3, in milliseconds. |

### Nether Trophies

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nether Trophies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/2-nether-trophies.c0dc94279e8a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your Stalker's Trail trophy kills (kills made while sneaking or with a long-range shot) of blazes, ghasts and wither skeletons may drop an extra blaze rod, ghast tear or wither skeleton skull.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance of the extra rare drop at levels 1, 2 and 3. |

### Ember Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/3-ember-snare.3bb9d2b1348a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mob your snare roots or catches (Stalker's Trail snares, set by right-clicking a block with a crafted snare) is set on fire for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireTicksByLevel` | `40, 60, 80` | How long the caught mob burns at levels 1, 2 and 3, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Hunter leading Pickaxes makes the **Deep Predator**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#hunter)

[← Previous](/adapt/mutation-abilities/hunter#nether "Infernal Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#ranged "Far-Sighted Predator")

### Spawner Hunt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spawner Hunt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/1-spawner-hunt.dc242dfa5d00-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: once you have killed enough mobs that came out of one spawner, breaking that spawner with any pickaxe drops it as an item, with no Silk Touch or sneaking needed. Its kill count then starts over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsByLevel` | `40, 30, 20` | Kills from one spawner needed at levels 1, 2 and 3. |
| `spawnerReach` | `4` | How far from a spawned mob its spawner is looked for, in blocks. |
| `maxTracked` | `4096` | Spawner mobs remembered at once. |

### Stone Trail

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Trail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/2-stone-trail.78ca804e7fd4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when the nearest mob on your blood trail is hidden from you behind a few solid blocks, it glows red for you through them, so you can keep following it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throughBlocksByLevel` | `4, 8, 12` | Most solid blocks the glow shows through at levels 1, 2 and 3. |
| `maxDistance` | `48` | Farthest prey that can glow through rock, in blocks. |

### Hard Hide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hard Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/3-hard-hide.f781a5e39892-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Passive: with Eternal Pick, a hit you take within a few seconds of breaking a block with a pickaxe adds one of its mining stacks, the stacks that raise your Resistance every few steps.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `miningMillis` | `3000` | How long after a pickaxe break you count as mining, in milliseconds. |

## Ranged {#ranged .pt-4 .pt-md-0}

Hunter leading Ranged makes the **Far-Sighted Predator**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#hunter)

[← Previous](/adapt/mutation-abilities/hunter#pickaxes "Deep Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#rift "Rifted Predator")

### Called Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Called Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/1-called-shot.e3ad3fe382ef-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold a Tracker's Compass set to a kind of mob, the nearest wild one of that kind glows gold for you, far beyond the compass's range. With the compass in your off hand, start drawing a bow while aiming at the glowing mob, and the arrow you shoot curves onto it.

| Key | Default | What it does |
|---|---|---|
| `glowRangeAtFirstLevel` | `96` | How far the quarry glows for you at level 1, in blocks. |
| `glowRangeAtTopLevel` | `128` | How far the quarry glows for you at the top level, in blocks. |
| `lockRangeAtFirstLevel` | `40` | Farthest a drawn bow locks on at level 1, in blocks. |
| `lockRangeAtTopLevel` | `64` | Farthest a drawn bow locks on at the top level, in blocks. |
| `aimConeDegrees` | `12` | Widest angle between your aim and the quarry that still locks, in degrees. |
| `rescanPulses` | `6` | Glow pulses a found quarry, or finding none, is kept before the area is searched again. |
| `lockMillis` | `4000` | How long a lock waits for the shot, in milliseconds. |
| `maxFlightMillis` | `6000` | Longest a called arrow steers, in milliseconds. |
| `initialArcDistance` | `12` | Distance the opening curve lasts, in blocks. |
| `initialArcControlDistance` | `8` | How far ahead the opening curve bends from, in blocks. |
| `lungeRadius` | `2.5` | Distance from the quarry where the arrow turns hardest, in blocks. |
| `turnDegreesPerTick` | `10` | Steering per tick in flight, in degrees. |
| `lungeTurnDegreesPerTick` | `18` | Steering per tick near the quarry, in degrees. |
| `cooldownMillis` | `0` | Cooldown after a called shot, in milliseconds. |

### Spooked Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spooked Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/2-spooked-draw.f401b237ca5b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Passive: after any hit you take, the next arrow you shoot within a few seconds flies faster, and the target it strikes is rooted (stopped in place) for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How long after the hit the arrow is on edge at levels 1, 2 and 3, in milliseconds. |
| `speedFactor` | `1.5` | How many times as fast the edged arrow flies. |
| `pinTicks` | `40` | How long a struck target is pinned, in ticks. |
| `flightTicks` | `200` | How long an edged arrow keeps its pin, in ticks. |
| `maxArrows` | `256` | Edged arrows in flight at once on the server. |

### Long Game

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Game" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/3-long-game.642f81d322ba-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Apex Predator, your arrows and other projectiles deal extra damage to big game (ravagers, iron golems, wardens, elder guardians and bosses).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bigGameBonus` | `0.6` | Full bonus on big game, as Big Game Hunter gives in melee at its top level. 0.6 is 60%. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the full bonus at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Hunter leading Rift makes the **Rifted Predator**. [Swap lead to Rift](/adapt/mutation-abilities/rift#hunter)

[← Previous](/adapt/mutation-abilities/hunter#ranged "Far-Sighted Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#seaborne "Tidal Predator")

### Pearl Yank

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Yank" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/1-pearl-yank.d5e72e671dbc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when an ender pearl you throw lands, the nearest mob on your blood trail within range is teleported to the landing spot too, so it arrives right beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest trailed mob the pearl pulls at levels 1, 2 and 3, in blocks. |

### Hunted Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunted Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/2-hunted-blink.5633a2724e85-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a hit you take sets off Blood Frenzy, Phase Step's blink (double jump to teleport ahead) is ready again at once, at most once every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalMillisByLevel` | `12000, 9000, 6000` | Shortest time between two rearms at levels 1, 2 and 3, in milliseconds. |

### Pearl Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/3-pearl-snare.e81ad496be80-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your snare roots or catches a mob, it is tagged for a while, and the next ender pearl you throw teleports it to where the pearl lands, beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tagMillisByLevel` | `10000, 20000, 30000` | How long the tag lasts at levels 1, 2 and 3, in milliseconds. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Hunter leading Seaborne makes the **Tidal Predator**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#hunter)

[← Previous](/adapt/mutation-abilities/hunter#rift "Rifted Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#stealth "Silent Predator")

### Blood in the Water

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood in the Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/1-blood-in-the-water.6ee5f56ba557-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s.

Passive: when you hit a mob on your blood trail while it is in water, nearby dolphins and axolotls attack it, and it gets Slowness for a few seconds so it cannot outswim you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `huntersByLevel` | `1, 2, 4` | Dolphins and axolotls sent at levels 1, 2 and 3. |
| `reachByLevel` | `12, 18, 24` | How far the sea hunters answer at levels 1, 2 and 3, in blocks. |
| `slowTicks` | `100` | How long the prey is slowed, in ticks. |
| `slowAmplifier` | `1` | Amplifier of the prey's slowness. |

### Shark Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shark Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/2-shark-burst.1ac84d8399e8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Passive: when you take a hit while in water, you are thrown forward where you look and get Dolphin's Grace for a moment, so you can dart away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 2.5` | How many times normal swim speed the burst reaches at levels 1, 2 and 3. |
| `swimSpeed` | `0.4` | Normal swim speed the burst multiplies, in blocks per tick. |
| `burstTicks` | `40` | How long the burst keeps you gliding through water, in ticks. |

### Sea Trophies

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Trophies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/3-sea-trophies.1014c6bfc895-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your Stalker's Trail trophy kills (made while sneaking or with a long-range shot) of mobs in water may drop a prismarine shard or an ink sac, and rarely a nautilus shell, or a trident from a drowned.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rareChanceByLevel` | `0.03, 0.05, 0.08` | Chance of the rare trophy at levels 1, 2 and 3. |
| `commonChance` | `0.5` | Chance of prismarine or an ink sac. |

## Stealth {#stealth .pt-4 .pt-md-0}

Hunter leading Stealth makes the **Silent Predator**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#hunter)

[← Previous](/adapt/mutation-abilities/hunter#seaborne "Tidal Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#swords "Bladed Predator")

### Ambush Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/1-ambush-instinct.27eba95ea674-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a hit you take turns you invisible through Vanishing Step, mobs near you that are hunting you lose track of you, and no mob can make you its target for a few seconds after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `2000, 3000, 4000` | How long mobs cannot pick you up at levels 1, 2 and 3, in milliseconds. |
| `dropRadius` | `24` | How far around you hunting mobs drop you, in blocks. |

### Smoke Flight

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Smoke Flight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/2-smoke-flight.d5ed49730ce3-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

Passive: when a hit you take sets off Blood Frenzy and you carry gunpowder, one is used to leave a smoke cloud where you stand for a few seconds. Mobs inside it lose track of any player and cannot pick a new player target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudRadius` | `3` | Radius of the smoke cloud, in blocks. |
| `cloudMillis` | `6000` | How long the smoke cloud lasts, in milliseconds. |
| `maxClouds` | `32` | Smoke clouds on the server at once. |

### Shadow Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/3-shadow-mend.aac1bade9373-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a hit you take while invisible or inside a Smoke Flight cloud sets off Blood Frenzy's Regeneration, that Regeneration is one level stronger and lasts longer. Regeneration you already had before the hit is not boosted.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `1.25, 1.5, 2` | How many times as long the regeneration lasts at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Hunter leading Swords makes the **Bladed Predator**. [Swap lead to Swords](/adapt/mutation-abilities/swords#hunter)

[← Previous](/adapt/mutation-abilities/hunter#stealth "Silent Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#taming "Wild Predator")

### Patient Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patient Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/1-patient-kill.f845f30a3855-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Duelist's Verdict, a sword hit that would leave its target below a share of its maximum health kills it outright. The share grows with each Apex Predator stack you have on that target (one per hit in a row on it), up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.02, 0.035, 0.05` | Finishing threshold added per stack at levels 1, 2 and 3. 0.02 is 2% of its health. |
| `capByLevel` | `0.2, 0.3, 0.4` | Highest finishing threshold at levels 1, 2 and 3. |

### Trail Closer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Closer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/2-trail-closer.a0aa46d3ad0c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Passive: when you sprint and hit a target on your blood trail with a sword, you are pushed farther forward on top of Lunge Strike's lunge (the dash a sprinting sword hit gives), so you stay on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `1, 2, 3` | Extra lunge at levels 1, 2 and 3, in blocks. |
| `surgePerBlock` | `0.3` | Push given per block of extra lunge. |

### Desperate Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Desperate Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/3-desperate-bleed.ec89a95fcbd9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a sword hit gives a target Witherblade's Wither (it bleeds and cannot heal) while you are below full health, that Wither lasts longer, more the lower your health is.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraMillisByLevel` | `1000, 2000, 3000` | Wound time added near zero health at levels 1, 2 and 3, in milliseconds. |

## Taming {#taming .pt-4 .pt-md-0}

Hunter leading Taming makes the **Wild Predator**. [Swap lead to Taming](/adapt/mutation-abilities/taming#hunter)

[← Previous](/adapt/mutation-abilities/hunter#swords "Bladed Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#tragoul "Sanguine Predator")

### Pack Hunt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Hunt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/1-pack-hunt.00a05cfbe118-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

Passive: a few of your pets near you go after the nearest mob on your blood trail, or, while you hold a Tracker's Compass, the nearest mob of its kind. They never chase far from you, and their bites add to your Apex Predator stacks on it and deal more damage for each stack.

| Key | Default | What it does |
|---|---|---|
| `rangeAtFirstLevel` | `16` | How far from you the pack picks up a quarry at level 1, in blocks. |
| `rangeAtTopLevel` | `32` | How far from you the pack picks up a quarry at the top level, in blocks. |
| `leash` | `32` | Farthest a hunting pet goes from you, in blocks. |
| `recallMargin` | `16` | Extra reach past the leash searched for pets to call back, in blocks. |
| `petsAtFirstLevel` | `2` | Pets that join a hunt at level 1. |
| `petsAtTopLevel` | `4` | Pets that join a hunt at the top level. |
| `perStackAtFirstLevel` | `0.05` | Pet damage added per Apex Predator ramp stack on the quarry at level 1. 0.05 is 5%. |
| `perStackAtTopLevel` | `0.1` | Pet damage added per ramp stack on the quarry at the top level. |
| `cooldownMillis` | `5000` | Cooldown between two hunts, in milliseconds. |

### Pack Adrenaline

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Adrenaline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/2-pack-adrenaline.38c9cd368fcf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a hit you take sets off Blood Frenzy, your pets near you get Speed and Strength for a few seconds, so they fight harder alongside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | How far from you pets share the frenzy at levels 1, 2 and 3, in blocks. |
| `frenzyTicks` | `100` | Full length of Blood Frenzy's speed and strength for pets, in ticks; pets get half. |

### Trophy Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/3-trophy-treats.0f5f730b736a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you make a Stalker's Trail trophy kill (a kill made while sneaking or with a long-range shot), your tamed wolves near the body heal some health and get Strength for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health each wolf regains at levels 1, 2 and 3. |
| `strengthTicks` | `100` | How long the wolves' strength lasts, in ticks. |
| `feedRadius` | `8` | How far from the body wolves eat, in blocks. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Hunter leading TragOul makes the **Sanguine Predator**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#hunter)

[← Previous](/adapt/mutation-abilities/hunter#taming "Wild Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#unarmed "Iron-Fisted Predator")

### Bleeding Kin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Kin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/1-bleeding-kin.e95cc768615d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each melee hit on a mob on your blood trail also hurts the nearest other mob of the same kind near it, for a share of the hit's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | How far the kin may be at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.3, 0.4, 0.5` | Share of the hit the kin takes at levels 1, 2 and 3. |

### Bleeding Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/2-bleeding-snare.51027c699e0d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a mob your snare roots or catches bleeds for a few seconds, losing some health every second, and you heal for whatever it loses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1, 1.5, 2` | Health drained each second at levels 1, 2 and 3. |
| `drains` | `4` | Seconds the snared mob bleeds, about as long as a snare holds it. |

### Trophy Bones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/3-trophy-bones.c3a3c9cfdc79-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a Stalker's Trail trophy kill (made while sneaking or with a long-range shot) may also drop a Bone Harvest globe, a blood or bone globe that gives you a buff when you pick it up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.6` | Chance of the globe at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Hunter leading Unarmed makes the **Iron-Fisted Predator**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#hunter)

[← Previous](/adapt/mutation-abilities/hunter#tragoul "Sanguine Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#agility "Fleet Meteor")

### Cornered Brawler

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Brawler" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/1-cornered-brawler.23796fbe9023-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Blood Frenzy, your hits without a weapon deal extra damage the lower your health is. With Unbroken Combo, a hit you take that sets off Blood Frenzy also adds a few combo stacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `boostByLevel` | `1.25, 1.5, 2` | How many times Blood Frenzy's low-health boost bare-hand hits get at levels 1, 2 and 3. |
| `stacksByLevel` | `2, 3, 4` | Combo stacks a frenzied hit adds at levels 1, 2 and 3. |

### Trail Pounce

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/2-trail-pounce.7e2b81118a92-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a sprinting hit without a weapon on a target on your blood trail deals extra damage and starts its blood trail over at full length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra punch damage at levels 1, 2 and 3. 0.2 is 20%. |

### Clean Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clean Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/3-clean-fist.9a29cc543854-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a kill you make with a hit without a weapon rolls for Stalker's Trail trophies (extra drops and sometimes a head) even if you were not sneaking, at a share of the usual trophy chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Stalker's Trail's trophy chance a bare-hand kill rolls at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Hunter's Fuel takes 2 points of hunger. The settings are in `adaptations/adapt/hunter/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `hunger` | `2` | Hunger points taken per use. |

## See also

[← Herbalism](/adapt/mutation-abilities/herbalism) · [All mutations](/adapt/mutation-abilities) · [Kinetics →](/adapt/mutation-abilities/kinetics)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Hunter upgrades](/adapt/upgrades/hunter). Skill: [Hunter](/adapt/22-skill-hunter).
