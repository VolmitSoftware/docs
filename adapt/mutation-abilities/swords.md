---
title: "Mutation Abilities - Swords"
description: "The abilities of every mutation Swords leads"
published: true
date: 2026-12-23T15:41:55.568Z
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

**Footwork**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Footwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork.c6eb25551d9a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Footwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-footwork.998af2d5aa7d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Passing Cut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Passing Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut.4f9c780d128f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Passing Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-passing-cut.55d0b4d958ea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Slipped Blow**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slipped Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow.287c43772649-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slipped Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-slipped-blow.28b250789f97-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Sky Duel

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Sky Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/1-sky-duel.049428913117-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a sword hit while you are in the air stops your fall for a moment, a few times before you land. A sword kill in the air refills your Skyrunner charges (your mid-air jumps and dashes), so a fight can stay off the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hoverTicksByLevel` | `4, 6, 8` | Ticks one hit holds you in the air at levels 1, 2 and 3. |
| `hoversByLevel` | `2, 3, 4` | Hovers per airtime at levels 1, 2 and 3. |

### Rising Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rising Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/2-rising-lunge.bdfc7abec931-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3.

Passive: a Lunge Strike (a sword hit while sprinting, which pushes you forward) landed while you are in the air lifts both you and the target a few blocks up, ready for a follow-up hit. It works only while you have Skyrunner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftBlocksByLevel` | `2, 3, 4` | Blocks you and the target rise at levels 1, 2 and 3. |

### Focused Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Focused Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-agility/3-focused-plating.5c4bc2dab92e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you fight with a sword in a Duelist's Verdict duel (exactly one hostile mob or player near you), the Armor-Up armor you built by sprinting stops draining, up to a cap, until the duel ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxArmorByLevel` | `2, 3, 4` | Most Armor-Up armor held through a duel, at levels 1, 2 and 3. |
| `checkTicks` | `10` | Ticks between checks that top the held armor up and see whether the duel ended. |

## Architect {#architect .pt-4 .pt-md-0}

Swords leading Architect makes the **Stonewrought Duelist**. [Swap lead to Architect](/adapt/mutation-abilities/architect#swords)

[← Previous](/adapt/mutation-abilities/swords#agility "Fleet Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#axes "Cleaving Duelist")

**Load-Bearing**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Load-Bearing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing.45b8b5cf18fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Load-Bearing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-load-bearing.4ef60d1f67ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Orrery**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orrery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery.886073115abd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orrery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-orrery.030e4078352b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bulwark**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark.6779bde75266-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-bulwark.d47b2c522a1e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Clearing Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clearing Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/1-clearing-cut.c8d167d722ba-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s, 0.75 s, 0.5 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also removes blocks you placed recently within its reach and puts them back in your inventory. Containers such as chests are left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 750, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `placementsByLevel` | `8, 16, 24` | Most placements one swing cuts at levels 1, 2 and 3. |
| `freshMillis` | `120000` | How long a placement counts as recent, in milliseconds. |
| `maxTracked` | `256` | Most recent placements remembered per player. |

### Brick Parry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brick Parry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/2-brick-parry.82321840c5d8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3.

Place a block between you and a mob or player in the moment before its melee hit lands to cancel the hit. Your Riposte Window also arms as if you had blocked with a shield, so your next sword hit deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `300, 400, 500` | Milliseconds before a swing lands in which the placement counts, at levels 1, 2 and 3. |

### Stonecutter Hone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonecutter Hone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-architect/3-stonecutter-hone.3f67fa7a8539-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click the air with a sword while you carry a stonecutter to do Whetstone Ritual (a sharpening that adds melee damage for a while) without a grindstone. It costs one more experience level than the ritual, and from level 2 the sharpening lasts longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0, 0.25, 0.5` | How much longer a stonecutter sharpening lasts than the ritual's own at levels 1, 2 and 3. |
| `xpLevelCost` | `2` | Experience levels the ritual costs; Whetstone Ritual's default cost. |
| `extraXpLevels` | `1` | Experience levels a stonecutter sharpening costs on top of the ritual's. |
| `durabilityCost` | `15` | Sword durability one sharpening costs; Whetstone Ritual's default cost. |
| `ritualCooldownMillis` | `60000` | Time before the next sharpening of any kind, in milliseconds; Whetstone Ritual's default delay. |

## Axes {#axes .pt-4 .pt-md-0}

Swords leading Axes makes the **Cleaving Duelist**. [Swap lead to Axes](/adapt/mutation-abilities/axes#swords)

[← Previous](/adapt/mutation-abilities/swords#architect "Stonewrought Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#blocking "Shielded Duelist")

**Flying Edge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flying Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge.b1f6276a52d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flying Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-flying-edge.d9a2e30a14a4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Barkblood**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barkblood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood.dda45274d769-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Barkblood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-barkblood.a3e894e604a4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Guardbreaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guardbreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker.fed4a45f9ab5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guardbreaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/1-guardbreaker.a610cc9844f9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 12 s, 10 s at levels 1, 2 and 3.

Passive: a Lunge Strike (a sword hit while sprinting, which pushes you forward) on a target raising a shield arms your Riposte Window, so your next sword hit deals bonus damage. Against a player it also disables the shield for a few seconds, as an axe does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `disableMillisByLevel` | `3000, 4000, 5000` | How long a split shield stays disabled at levels 1, 2 and 3, in milliseconds. |

### Jungle Path

<div class="adapt-demo">
<video aria-label="First-person demonstration of Jungle Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/2-jungle-path.c69bc361e953-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also cuts through the leaves connected to the ones it reaches, and their drops go straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leavesByLevel` | `8, 16, 24` | Most leaves one swing cuts at levels 1, 2 and 3. |
| `reach` | `8` | Farthest a chained leaf may be from you, in blocks. |

### Hewn Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hewn Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-axes/3-hewn-guard.f81a4c14e60b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each kill with a sword hit adds a stack of Bark Hide (two hearts of absorption per stack, which you normally build by breaking logs with an axe), up to a cap. The stacks fade a while after the last one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `2, 3, 4` | Most Bark Hide stacks sword kills build, at levels 1, 2 and 3; Bark Hide's own cap still holds. |

## Blocking {#blocking .pt-4 .pt-md-0}

Swords leading Blocking makes the **Shielded Duelist**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#swords)

[← Previous](/adapt/mutation-abilities/swords#axes "Cleaving Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#brewing "Distilled Duelist")

**Pent Cut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pent Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut.a47d45713488-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pent Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-pent-cut.6a8ab13e6f3c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Deflecting Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deflecting Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/1-deflecting-edge.c81fb394e12e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deflecting Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/1-deflecting-edge.ed164adea590-ingame.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Riposte Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash.b720cd6f6a3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riposte Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/2-riposte-bash.4cc514a466c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your riposte (the next sword hit after a hit lands on your raised shield, which Riposte Window makes stronger) also knocks back the other mobs around you and slows them for a moment. Players and your pets are never pushed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Blocks around you the shove reaches at levels 1, 2 and 3. |
| `knockback` | `0.9` | Horizontal push of the shove. |
| `upwardKnockback` | `0.3` | Upward push of the shove. |
| `stunTicks` | `20` | Ticks of Slowness I on each shoved mob. |
| `maxTargets` | `8` | Most mobs one shove throws back. |

### Crescent Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crescent Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-blocking/3-crescent-mend.dd5a6db3aadf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your sword hit kills a mob or player while you hold a shield in your off hand, the shield regains some durability, and if an axe has disabled it, you can raise it again sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `5, 10, 15` | Shield durability repaired per kill at levels 1, 2 and 3. |
| `cooldownCutMillisByLevel` | `1000, 2000, 3000` | Shield cooldown taken off per kill at levels 1, 2 and 3, in milliseconds. |

## Brewing {#brewing .pt-4 .pt-md-0}

Swords leading Brewing makes the **Distilled Duelist**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#swords)

[← Previous](/adapt/mutation-abilities/swords#blocking "Shielded Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#chronos "Timeless Duelist")

**Tonic Edge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge.5cb86ce9acff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tonic Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-tonic-edge.9edca9dcc9b0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Splash Cut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splash Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut.9c3384b20a8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splash Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-splash-cut.c8cf44b0c856-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Coated Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge.9c7327758761-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/1-coated-edge.0f3a5788a827-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Hold a potion with a harmful effect, such as Poison or Weakness, in your off hand, and each sword hit gives the target that effect for a share of the potion's time. Every few hits use up one potion, leaving an empty bottle. Instant effects such as Harming do not carry over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationShareByLevel` | `0.1, 0.15, 0.2` | Share of each effect's duration one hit lands at levels 1, 2 and 3. |
| `hitsPerPotion` | `5` | Hits one potion coats before it is used up. |
| `minimumTicks` | `20` | Shortest effect one coated hit lands, in ticks. |

### Duelist's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duelist's Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/2-duelists-draught.407efa79171e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you fight with a sword in a Duelist's Verdict duel (exactly one hostile mob or player near you), the good potion effects on you stop running down until the duel ends, up to a time limit each duel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `10000, 20000, 30000` | Most time potion effects are held in one duel, at levels 1, 2 and 3, in milliseconds. |
| `checkTicks` | `20` | Ticks between the checks that give held effects their time back. |

### Herb Cutter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Herb Cutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-brewing/3-herb-cutter.c11ba2cc9503-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also cuts cobwebs, sugar cane and melon stems in its reach. Each one has a chance to add a spider eye, sugar or a glistering melon slice to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance per cut plant to turn up an ingredient at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `8` | Most cobwebs, canes and stems one swing cuts. |

## Chronos {#chronos .pt-4 .pt-md-0}

Swords leading Chronos makes the **Timeless Duelist**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#swords)

[← Previous](/adapt/mutation-abilities/swords#brewing "Distilled Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#crafting "Forged Duelist")

**Echoed Wounds**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Echoed Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/2-echoed-wounds.a7d3c8ea860c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Stolen Second

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Second" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second.e67a61e501bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stolen Second" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/1-stolen-second.22b89a0d0957-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 4.5 s, 3 s at levels 1, 2 and 3.

Passive: a critical sword hit (one landed while falling) spends a little time from a chrono bottle you carry (Time Lord's bottle that fills with time), and your next sword swing within a few seconds is fully charged at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 4500, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spentSeconds` | `2` | Stored seconds one use takes from a chrono bottle. |
| `attackSpeedSurge` | `9` | Attack speed added, as a multiple of your base, until your next sword hit. |
| `surgeTicks` | `60` | Most ticks the swing surge waits for your next sword hit. |

### Rooting Hamstring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooting Hamstring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/2-rooting-hamstring.694762e8b0aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each Hamstring hit (a sword hit on a running target, which slows it) on the same target adds a stack, and stacks fade if a few seconds pass without another. At enough stacks the target is rooted (stopped in place) for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `3, 3, 2` | Hamstring hits on one target that root it at levels 1, 2 and 3. |
| `rootMillisByLevel` | `1000, 1500, 2000` | How long the root holds at levels 1, 2 and 3, in milliseconds. |
| `stackMillis` | `6000` | How long one hamstring stack lasts without another, in milliseconds. |
| `rootAmplifier` | `6` | Slowness amplifier of the root; 6 is Slowness VII. |
| `maxTracked` | `128` | Most targets carrying stacks at once across all players. |

### Read the Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel.1b359060c275-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Read the Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-chronos/3-read-the-duel.66fe829f62e1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: in a duel (exactly one hostile mob or player near you, with Duelist's Verdict), when that target hits you the same way as its last hit, such as another melee hit or another arrow, the hit deals less damage, and less again for each repeat in a row.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `memoryMillis` | `16000` | How long a foe's attack is remembered, in milliseconds; twice Deja Vu's own memory. |
| `weakerPerRepeatByLevel` | `0.1, 0.15, 0.2` | How much weaker each repeat of the same attack is, at levels 1, 2 and 3. |
| `maxRepeats` | `3` | Most repeats that add up; later repeats stay at this many. |

## Crafting {#crafting .pt-4 .pt-md-0}

Swords leading Crafting makes the **Forged Duelist**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#swords)

[← Previous](/adapt/mutation-abilities/swords#chronos "Timeless Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#discovery "Wayfaring Duelist")

### Strip the Fallen

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strip the Fallen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/1-strip-the-fallen.483302fea2d6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Kill an armored mob with a sword for a chance to salvage one armor piece. You get half its crafting materials in place of the armor. An iron chestplate, for example, gives four iron ingots. Equipment bound to the mob cannot be salvaged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.3, 0.5` | Chance a sword kill on an armored mob breaks a piece down, at levels 1, 2 and 3. |

### Weaver's Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weaver's Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/2-weavers-machete.13fd509e3bdd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also cuts bushes, saplings, vines and cobwebs in its reach. Every few bushes or saplings add a stick to your inventory, every few vines a string, and each cobweb gives a string at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsPerItemByLevel` | `16, 12, 8` | Plants cut for one stick or string at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `16` | Most plants one swing cuts. |

### Headsman's Due

<div class="adapt-demo">
<video aria-label="First-person demonstration of Headsman's Due" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-crafting/3-headsmans-due.68f732de5feb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your sword kills a skeleton, zombie or creeper that was already at low health (Duelist's Verdict's finishing range), it may drop its head.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance an Executioner's Edge kill drops the head, at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Swords leading Discovery makes the **Wayfaring Duelist**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#swords)

[← Previous](/adapt/mutation-abilities/swords#crafting "Forged Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#enchanting "Runic Duelist")

**Learned Weakness**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learned Weakness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness.1bd3bde2a953-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Learned Weakness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-learned-weakness.0b79c781eb95-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Delver**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Delver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/2-delver.e16830e1922a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Storied Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Storied Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/1-storied-blade.ea7cac233758-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an Heirloom Edge sword (a sword you renamed at an anvil, which banks damage from its kills) remembers each kind of mob it has killed. The first kill of a new kind banks extra damage on it and, with Explorer's Luck, adds extra damage against that kind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Size of a new species' heirloom bank and Field Notes bonus, as a multiple of a normal one, at levels 1, 2 and 3. |
| `fieldNotesBonus` | `0.15` | Field Notes damage bonus one normal kill banks against a species; new species add the multiple above it. |

### Ruin Whetstone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ruin Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/2-ruin-whetstone.2cc72bfe6180-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you do Whetstone Ritual (sneak and right-click a grindstone with a sword to sharpen it for a while) at a grindstone inside a generated structure, such as a village or a ruin, the sharpening is one step stronger and lasts longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `60000, 120000, 180000` | How long a ruin sharpening lasts at levels 1, 2 and 3, in milliseconds; never shorter than the ritual's own. |

### Duel Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duel Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-discovery/3-duel-notes.106ee481ba9f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: in a duel (exactly one hostile mob or player near you, with Duelist's Verdict), each sword hit on that target shows its remaining health. After a few hits in a row on it, your sword hits ignore part of its armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `4, 3, 2` | Sword hits on the duel foe before its armor is pierced, at levels 1, 2 and 3. |
| `pierceByLevel` | `0.1, 0.15, 0.2` | Share of the foe's armor ignored once pierced, at levels 1, 2 and 3. |
| `resetMillis` | `5000` | Milliseconds without a hit after which the hit count starts over. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Swords leading Enchanting makes the **Runic Duelist**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#swords)

[← Previous](/adapt/mutation-abilities/swords#discovery "Wayfaring Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#excavation "Earthen Duelist")

### Stolen Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/1-stolen-runes.30fc721cc77a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a sword hit on a mob or player wearing or holding enchanted gear takes one level from its highest enchantment for a few seconds and adds that level to your sword for the same time. Your sword holds one borrowed level at a time, and each target can be robbed again only after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `loanMillisByLevel` | `6000, 8000, 10000` | How long the level stays stripped and lent at levels 1, 2 and 3, in milliseconds. |
| `targetCooldownMillisByLevel` | `12000, 10000, 8000` | Time before the same creature can be robbed again at levels 1, 2 and 3, in milliseconds. |

### Lapis Hone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Hone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/2-lapis-hone.1b0e4313deb2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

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
<video aria-label="Third-person demonstration of Flowing Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-enchanting/3-flowing-script.db0a4a75a3b4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your Tempest Flow stacks (attack speed built by sword hits) lapse after your last hit and you took no damage meanwhile, they charge the enchanted book in your off hand. Each full charge raises one of the book's enchantments a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerStackByLevel` | `1, 2, 3` | Echo of Knowledge charge per flow stack, at levels 1, 2 and 3. |
| `chargeThreshold` | `120` | Charge needed to raise one enchantment a level; match Echo of Knowledge. |
| `flowWindowMillis` | `4500` | Milliseconds a flow run lasts after the last hit; match Tempest Flow's window. |

## Excavation {#excavation .pt-4 .pt-md-0}

Swords leading Excavation makes the **Earthen Duelist**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#swords)

[← Previous](/adapt/mutation-abilities/swords#enchanting "Runic Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#golemancy "Clockwork Duelist")

### Trench Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trench Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/1-trench-machete.aa6e11660ce9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also digs dirt, grass blocks, sand and gravel in its reach, and the blocks go straight into your inventory. Each block dug costs sword durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 8, 12` | Most soft blocks one swing digs at levels 1, 2 and 3. |

### Graveside Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Graveside Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill.1e4a76a8f0b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Graveside Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/2-graveside-kill.192b76cd3750-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a sword kill on a mob standing on dirt, sand, gravel or similar soft ground may open a grave, shown on the block under it. Dig that block with a shovel before the grave closes for a chance at treasure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.35, 0.5` | Chance a sword kill on soft ground opens a grave, at levels 1, 2 and 3. |
| `graveMillis` | `30000` | How long a grave stays open for your shovel, in milliseconds. |

### Ground Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte.5ef62906412b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-excavation/3-ground-riposte.a8d613d8dafe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your riposte (the next sword hit after a hit lands on your raised shield, which Riposte Window makes stronger) also throws the target back a few blocks and gives it Slowness for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throwBlocksByLevel` | `2, 3, 4` | About how many blocks the attacker is thrown at levels 1, 2 and 3. |
| `speedPerBlock` | `0.35` | Push speed for each block of throw. |
| `lift` | `0.35` | Upward lift of the throw. |
| `slowMillisByLevel` | `1000, 2000, 3000` | How long the attacker is slowed at levels 1, 2 and 3, in milliseconds. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Swords leading Golemancy makes the **Clockwork Duelist**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#swords)

[← Previous](/adapt/mutation-abilities/swords#excavation "Earthen Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#herbalism "Verdant Duelist")

### Second Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel.1c9deb21b464-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Second Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/1-second-duel.d976b9ba9671-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: hostile mobs and players fighting one of your golems close to it do not count against Duelist's Verdict's duel (exactly one hostile mob or player near you), so your sword hits keep its bonus damage on the one left. At level 3 you also keep its damage reduction.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `4, 6, 8` | Blocks between a mob and the golem it fights for the mob to be left out of the duel count, at levels 1, 2 and 3. |
| `defenceLevel` | `3` | Lowest level at which the widened duel also gives Duelist's Focus's damage reduction. |

### Shared Crescent

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Crescent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/2-shared-crescent.11a8d78f7f57-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Paired Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge.931c21d83352-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Paired Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-golemancy/3-paired-lunge.dab4776b3a79-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when your Lunge Strike (a sword hit while sprinting, which pushes you forward) lands on a target that your golems near it are fighting, those golems strike it at the same moment with their full attack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `4, 6, 8` | Blocks from the target your golems can be at levels 1, 2 and 3. |
| `maxGolems` | `3` | Most golems that strike with one lunge. |
| `fallbackAttack` | `7` | Attack damage for a golem with no attack attribute. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Swords leading Herbalism makes the **Verdant Duelist**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#swords)

[← Previous](/adapt/mutation-abilities/swords#golemancy "Clockwork Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#hunter "Feral Duelist")

### Reaping Machete

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaping Machete" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/1-reaping-machete.7b32d6726e92-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: each Machete swing (left-click with a sword, which cuts plants in front of you) also harvests fully grown wheat, carrots, potatoes, beetroots and nether wart in its reach into your inventory. Some of them are replanted with a seed from the harvest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replantChanceByLevel` | `0.5, 0.75, 1` | Share of reaped crops planted again at levels 1, 2 and 3. |
| `maxCropsPerSwing` | `16` | Most crops one swing reaps. |

### Flower Oil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flower Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil.016d049bb96d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Flower Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-herbalism/2-flower-oil.d1617d6ba8e3-observer.webm" muted loop playsinline controls preload="none"></video>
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
</div>

Third slot. No cooldown.

Passive: a sword kill on a mob standing on grass or farmland makes the crops around the body grow one stage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | Radius around the body in which crops grow, in blocks, at levels 1, 2 and 3. |
| `maxCrops` | `48` | Most crops one kill grows. |

## Hunter {#hunter .pt-4 .pt-md-0}

Swords leading Hunter makes the **Feral Duelist**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#swords)

[← Previous](/adapt/mutation-abilities/swords#herbalism "Verdant Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#kinetics "Kinetic Duelist")

### Bleeding Track

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Track" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track.bb0c5a98b10f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Track" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/1-bleeding-track.66a59e52d02d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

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
<video aria-label="Third-person demonstration of Trophy Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/2-trophy-edge.ed76e30d85c7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a sword kill on a mob you hit several times in a row (big mobs count for more) rolls Stalker's Trail's trophy drops, such as extra leather, bones or a head, as a sneaking kill does, even when you are not sneaking. It needs Apex Predator.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksNeededByLevel` | `5, 4, 3` | Predator Focus stacks on the creature needed for the kill to count as clean, at levels 1, 2 and 3. |
| `decayMillis` | `3500` | Milliseconds after a hit before the focus on that creature lapses; match Apex Predator's decay. |
| `bigGameStep` | `2` | Focus stacks a hit on a large or boss creature adds; match Apex Predator. |

### Riposte Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riposte Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus.90d74857e77f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Riposte Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-hunter/3-riposte-focus.aa73d0b6c280-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Plunging Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut.6cc92f94468a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plunging Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/1-plunging-cut.feab67623d26-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a sword hit releases Tempest Flow's slash (a critical hit at full stacks that also cuts the mobs around the target) after a fall, the hit deals extra damage for each block you fell, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBonusByLevel` | `3, 5, 8` | Most extra damage from the fall at levels 1, 2 and 3. |
| `damagePerBlock` | `1` | Extra damage per block fallen. |
| `minFallBlocks` | `1.5` | Shortest fall in blocks that counts. |

### Duelist's Space

<div class="adapt-demo">
<video aria-label="First-person demonstration of Duelist's Space" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space.4326853a1b3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Duelist&#x27;s Space" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/2-duelists-space.f16944c84c83-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Passive: in a duel (exactly one hostile mob or player near you, with Duelist's Verdict), when that target hits you from close up while you hold a sword, it is shoved back, and your next sword hit on it within a few seconds deals extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spaceBlocks` | `2` | Blocks from you inside which the duel foe's strike shoves it back out. |
| `shoveForce` | `0.8` | Push given to the shoved foe. |
| `bonusByLevel` | `0.2, 0.3, 0.4` | Extra damage of your next sword hit on the shoved foe, at levels 1, 2 and 3. |
| `bonusWindowMillis` | `3000` | Milliseconds after the shove in which your next sword hit gets the bonus. |

### Wind Cutter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wind Cutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter.31eae320014f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wind Cutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-kinetics/3-wind-cutter.8cd3cd794a17-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

Swing a sword (left-click) at the top of a jump to throw a gust that pushes the mobs and players around you away and slightly up. It works only while you have Featherweight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushBlocksByLevel` | `2, 3, 4` | Blocks the gust pushes creatures at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Push speed per block of push. |
| `lift` | `0.3` | Upward speed of the push. |
| `radius` | `4` | Blocks around you the gust reaches. |
| `apexSpeed` | `0.12` | Most vertical speed that still counts as the top of the jump. |
| `maxPushed` | `12` | Most creatures one gust pushes. |

## Nether {#nether .pt-4 .pt-md-0}

Swords leading Nether makes the **Infernal Duelist**. [Swap lead to Nether](/adapt/mutation-abilities/nether#swords)

[← Previous](/adapt/mutation-abilities/swords#kinetics "Kinetic Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#pickaxes "Deep Duelist")

### Cinder Cyclone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cinder Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone.74bee0817610-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cinder Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/1-cinder-cyclone.0ee818a771bc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a sword hit releases Tempest Flow's slash (a critical hit at full stacks that also cuts the mobs around the target), the ground around the target catches fire for a moment. That fire never burns you while you stand in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `1000, 2000, 3000` | How long the ground burns at levels 1, 2 and 3, in milliseconds. |
| `maxCinders` | `12` | Most fire blocks one slash lights. |

### Blaze Heirloom

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blaze Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom.2be0694266a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blaze Heirloom" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/2-blaze-heirloom.60f4cba2d54d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an Heirloom Edge sword (a sword you renamed at an anvil, which banks damage from its kills) counts the blazes it kills. Once it has killed enough, its hits set targets on fire for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blazeKillsByLevel` | `25, 20, 15` | Blaze kills an heirloom sword needs before it burns, at levels 1, 2 and 3. |
| `igniteTicksByLevel` | `40, 60, 80` | How long a hit sets the target burning, in ticks, at levels 1, 2 and 3. |

### Lava Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge.9eb3d7c5b7dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-nether/3-lava-lunge.209d4c8b30a4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a Lunge Strike (a sword hit while sprinting, which pushes you forward) with a strip of lava just ahead of you launches you across it with a short Fire Resistance, and you land on the far side. The lava must be narrow enough, with ground to stand on beyond it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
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

**Pickblade**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pickblade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade.e07c3e7acb9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pickblade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-pickblade.affc20ead5aa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Shatter**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shatter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter.7d9ce3800439-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shatter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-shatter.a4764594d8a3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Stone Splitter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Splitter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/1-stone-splitter.9ff8a3ccf604-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sprint and left-click natural stone with a sword, with a pickaxe on your hotbar, to break a hole two blocks high in front of you and push forward through it. The pickaxe does the mining and loses the durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Blocks deep the hole goes at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per block broken. |
| `throughSurge` | `0.8` | Forward push through the hole. |

### Deep Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill.635f02def98c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/2-deep-kill.0371258a3497-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a sword kill below sea level adds a stack, and every few stacks raise your Resistance by a level, up to your Eternal Pick level. The stacks fade a few seconds after your last kill, and it works only while you have Eternal Pick.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksPerKillByLevel` | `1, 2, 3` | Stone Skin stacks one kill adds, at levels 1, 2 and 3. |
| `killsPerTier` | `4` | Stacks per resistance tier, as Stone Skin counts stone breaks. |
| `stackDurationMillis` | `6000` | How long the stacks last without a new kill, in milliseconds. |
| `effectDurationTicks` | `80` | How long each resistance refresh lasts, in ticks. |
| `maxTier` | `4` | Highest resistance tier the stacks reach; your Stone Skin level caps it too. |

### Whetted Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetted Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-pickaxe/3-whetted-pick.8bf154290383-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click a grindstone holding a pickaxe to do Whetstone Ritual on it: you break blocks faster for the ritual's usual time, more for each sharpness step the ritual gives. It costs pickaxe durability and experience levels and shares the ritual's cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerStepByLevel` | `0.1, 0.15, 0.2` | Break speed added per sharpness step at levels 1, 2 and 3, as a share of your base speed. |
| `xpLevelCost` | `2` | Experience levels one pickaxe sharpening costs; Whetstone Ritual's default cost. |
| `durabilityCost` | `15` | Pickaxe durability one sharpening costs; Whetstone Ritual's default cost. |
| `ritualCooldownMillis` | `60000` | Time before the next sharpening of any kind, in milliseconds; Whetstone Ritual's default delay. |

## Ranged {#ranged .pt-4 .pt-md-0}

Swords leading Ranged makes the **Far-Sighted Duelist**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#swords)

[← Previous](/adapt/mutation-abilities/swords#pickaxes "Deep Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#rift "Rifted Duelist")

### Marked Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marked Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut.21c9f6b63d74-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marked Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/1-marked-cut.64f7d2791654-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: a sword hit makes the target your Trueflight lock (arrows you shoot curve to it) for a few seconds, so you can switch to a bow and fire without aiming at it while you draw. A lock you draw yourself still takes priority.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lockMillisByLevel` | `4000, 6000, 8000` | How long the sword lock lasts at levels 1, 2 and 3, in milliseconds. |

### Arrow Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte.6802b081a5a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/2-arrow-riposte.376a87e0ddfa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your raised shield blocks a projectile, your next arrow that hits a target within a few seconds deals Riposte Window's bonus damage (the extra damage your next sword hit gets after a shield block).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `2000, 3000, 4000` | How long the bow riposte stays armed at levels 1, 2 and 3, in milliseconds. |

### Pulled Shafts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulled Shafts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts.6f1a922a280b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pulled Shafts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-ranged/3-pulled-shafts.e10ddb3e7243-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Land a finishing blow with Duelist's Verdict to recover some of the arrows you recently shot into that target. Arrows from free shots, piercing arrows and arrows that another ability returned do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `1, 2, 3` | Most arrows one kill pulls back, at levels 1, 2 and 3. |
| `memoryMillis` | `60000` | How long an arrow you shot counts as stuck in a creature, in milliseconds. |

## Rift {#rift .pt-4 .pt-md-0}

Swords leading Rift makes the **Rifted Duelist**. [Swap lead to Rift](/adapt/mutation-abilities/rift#swords)

[← Previous](/adapt/mutation-abilities/swords#ranged "Far-Sighted Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#seaborne "Tidal Duelist")

### Rift Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge.1afff78d7f95-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/1-rift-lunge.2d88f82072f9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sprint and left-click the air with a sword at a mob or player a few blocks beyond your reach to teleport right next to it. The swing lands as a hit when you arrive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkBlocksByLevel` | `5, 6, 8` | Blocks past your reach the blink covers at levels 1, 2 and 3. |
| `reach` | `3` | Your normal reach in blocks; only creatures beyond it pull the blink. |
| `standOff` | `1.2` | Blocks short of the target you arrive. |

### Killing Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Killing Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step.e11eba39f615-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Killing Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/2-killing-step.9df467ef88b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s.

Passive: a sword kill readies a free blink (no ender pearl) for a few seconds: press sneak in that time to teleport a short way in the direction you look. It works only while you have Phase Step.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `readyMillisByLevel` | `3000, 4000, 5000` | How long the free blink stays ready after a kill, in milliseconds, at levels 1, 2 and 3. |
| `blinkDistance` | `8` | Farthest the free blink carries you, in blocks. |
| `minDistance` | `2` | Shortest blink worth taking, in blocks. |

### Behind You

<div class="adapt-demo">
<video aria-label="First-person demonstration of Behind You" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you.3624f26fb310-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Behind You" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-rift/3-behind-you.9eab4cd3ec91-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s.

Passive: your riposte (the next sword hit after a hit lands on your raised shield, which Riposte Window makes stronger) teleports you a few blocks behind the target, facing it. Nothing happens when there is no safe ground there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksBehindByLevel` | `2, 3, 4` | Blocks past the target you land at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Swords leading Seaborne makes the **Tidal Duelist**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#swords)

[← Previous](/adapt/mutation-abilities/swords#rift "Rifted Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#stealth "Silent Duelist")

### Whirlpool Cyclone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whirlpool Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone.54c8936a24d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Whirlpool Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/1-whirlpool-cyclone.5d0d5942997e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a sword hit releases Tempest Flow's slash (a critical hit at full stacks that also cuts and bleeds the mobs around the target) while you are in water or rain, the mobs and players around you are dragged in toward you. Slashed targets standing in water or rain bleed for longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `3, 4, 6` | Blocks around you creatures are dragged in from at levels 1, 2 and 3. |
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
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3.

Passive: while you are in water, each Machete swing (left-click with a sword, which cuts plants in front of you) also cuts kelp and seagrass over a wider reach, and the kelp goes straight into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachMultiplierByLevel` | `1.5, 2, 2.5` | Machete's reach times this underwater, at levels 1, 2 and 3. |
| `maxPlantsPerSwing` | `24` | Most sea plants one swing cuts. |

### Brine Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte.ed8210fd3e71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-seaborne/3-brine-riposte.e3e5ced71146-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your riposte (the next sword hit after a hit lands on your raised shield, which Riposte Window makes stronger) heals you a little while you are in water or rain.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health restored by a wet riposte at levels 1, 2 and 3; two points make one heart. |

## Stealth {#stealth .pt-4 .pt-md-0}

Swords leading Stealth makes the **Silent Duelist**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#swords)

[← Previous](/adapt/mutation-abilities/swords#seaborne "Tidal Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#taming "Wild Duelist")

### Unseen Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unseen Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade.dc19f3cd9e3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unseen Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/1-unseen-blade.c66e9879f908-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Hamstring Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade.f60781d1ef78-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hamstring Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/2-hamstring-fade.087c43a95932-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Blind Side" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-stealth/3-blind-side.6114f7d57392-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: in a duel (exactly one hostile mob or player near you), Duelist's Verdict's extra damage against low-health targets starts at a higher share of health when the target cannot see you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraThresholdByLevel` | `0.1, 0.15, 0.2` | Share of max health added to the finishing threshold at levels 1, 2 and 3. |
| `executionThreshold` | `0.3` | Executioner's Edge's own finishing threshold as a share of max health; keep it at Duelist's Verdict's value. |

## Taming {#taming .pt-4 .pt-md-0}

Swords leading Taming makes the **Wild Duelist**. [Swap lead to Taming](/adapt/mutation-abilities/taming#swords)

[← Previous](/adapt/mutation-abilities/swords#stealth "Silent Duelist") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/swords#tragoul "Sanguine Duelist")

### Blood Scent

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Scent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent.c9aa0bc3b5e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Scent" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/1-blood-scent.10904e0df480-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a sword hit on a target that has Witherblade's Wither (your sword hits wither it, bleed it and stop its healing) sends your pets near it to attack it. From level 2, their bites on it renew the Wither and the no-healing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 16` | Most pets sent at the bleeding target at levels 1, 2 and 3. |
| `radiusByLevel` | `8, 10, 12` | Blocks around the bleeding target in which your pets answer, at levels 1, 2 and 3. |
| `refreshFromLevel` | `2` | Lowest level at which a sent pet's bite refreshes the bleed. |
| `huntMillis` | `10000` | How long a sent pet's bites count toward the refresh, in milliseconds. |

### Pack Duel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel.ca95d1c8bc07-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Duel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/2-pack-duel.a9aa902e419f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: hostile mobs and players busy fighting one of your pets near you do not count against Duelist's Verdict's duel (exactly one hostile mob or player near you). You keep its bonus damage and damage reduction against the one left for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRadiusByLevel` | `8, 12, 16` | Blocks from you a pet may fight a foe for that foe to be left out of the duel count, at levels 1, 2 and 3. |

### Pet Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte.dc65c7640565-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-taming/3-pet-riposte.d0b1218f6823-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Reaping Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone.3afc460a1b1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaping Cyclone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/1-reaping-cyclone.b91cf0e53992-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a mob hit by your Tempest Flow slash (a critical hit at full stacks that also cuts and bleeds the mobs around the target) that dies within a few seconds rises as a skeleton servant that fights for you for a short time. Only a few of these servants stand at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantMillisByLevel` | `8000, 14000, 20000` | How long a risen servant lasts at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 2, 2` | Servants this ability keeps up at once at levels 1, 2 and 3. |
| `killWindowMillis` | `6000` | Time after the slash in which a cut creature's death raises it, in milliseconds; the slash bleed runs 5 s. |

### Execution Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Execution Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/2-execution-burst.3a57a9d02c8a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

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
<video aria-label="Third-person demonstration of Marrow Flow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-tragoul/3-marrow-flow.d1ac34937252-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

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
<video aria-label="Third-person demonstration of Pommel Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/1-pommel-strike.2f7210cc2e80-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with your off hand empty, every few sword hits while you hold Tempest Flow stacks (attack speed built by sword hits) add a free punch that deals extra damage and stacks Slowness on the target. With Unbroken Combo, each punch also adds a combo stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyHitsByLevel` | `4, 3, 3` | Sword hits in Blade Flow per free punch, at levels 1, 2 and 3. |
| `punchShareByLevel` | `0.5, 0.75, 1` | Share of a fist's damage the free punch adds, at levels 1, 2 and 3. |
| `fistDamage` | `2` | Damage of a full fist punch. |
| `maxSlownessAmplifier` | `1` | Highest Slowness amplifier the punch's pressure builds to; 0 is Slowness I. |
| `slownessTicks` | `40` | Ticks the pressure's Slowness lasts. |

### Honed Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honed Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles.74a9dedd0d6d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Honed Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/2-honed-knuckles.092d2ad9ae50-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while your Whetstone Ritual sharpening is running (sneak and right-click a grindstone with a sword), your Titan Fists punches, made with no tool in either hand, deal extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `1, 2, 3` | Damage added to an Iron Fists hit at levels 1, 2 and 3. |

### Broken Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Broken Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade.3f0bc740b226-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Broken Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/swords-unarmed/3-broken-blade.7234692e31f9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your sword breaks, or you drop it, within a few seconds of giving or taking a hit, Unbroken Combo starts at once with several combo stacks (each one raises your unarmed damage and the target's Slowness).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Combo Chain stacks you start with at levels 1, 2 and 3. |
| `fightMillis` | `5000` | How long after your last hit given or taken you still count as fighting, in milliseconds. |
| `comboWindowMillis` | `3000` | How long the head start shows on the combo timer, in milliseconds. |

## Fuel

An upgrade that overcharges with Swords's Fuel takes 5 durability from your sword. The settings are in `adaptations/adapt/swords/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the sword. |

## See also

[← Stealth](/adapt/mutation-abilities/stealth) · [All mutations](/adapt/mutation-abilities) · [Taming →](/adapt/mutation-abilities/taming)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Swords upgrades](/adapt/upgrades/swords). Skill: [Swords](/adapt/30-skill-swords).
