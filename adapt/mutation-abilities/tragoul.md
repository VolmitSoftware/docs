---
title: "Mutation Abilities - TragOul"
description: "The abilities of every mutation TragOul leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Taming](/adapt/mutation-abilities/taming) · [All mutations](/adapt/mutation-abilities) · [Unarmed →](/adapt/mutation-abilities/unarmed)

Choose a partner below to see the three abilities you get when **TragOul** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/tragoul/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/tragoul/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

TragOul leading Agility makes the **Fleet Bloodbinder**. [Swap lead to Agility](/adapt/mutation-abilities/agility#tragoul)

[← Previous](/adapt/mutation-abilities/taming#unarmed "Iron-Fisted Packmaster") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#architect "Stonewrought Bloodbinder")

### Run Them Dry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run Them Dry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/1-run-them-dry.dd8d984e0483-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run Them Dry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/1-run-them-dry.5a413a68079e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: hitting something while sprinting no longer resets Slipstream's built speed. Sprint again and the run carries on. The faster you are running, the more Crimson Tide heals you for each hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierPerBonusByLevel` | `0.5, 0.75, 1` | Crimson Tide's siphon share and per-second cap grow by this much per point of Slipstream bonus, at levels 1, 2 and 3. |
| `playerMultiplierCap` | `1.25` | Highest siphon multiplier against a player. |
| `carryMillis` | `750` | Milliseconds after a hit in which a sprint stop counts as carried, as after a slide. |
| `footfallBonus` | `0.6` | Slipstream bonus, as a share of walking speed, from which footfalls leave red dust. |
| `footfallMillis` | `250` | Milliseconds between footfall puffs. |

### Bleeding Path

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/2-bleeding-path.c0f425b3ce60-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/2-bleeding-path.d1390c75d244-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: while Slipstream's speed is up you leave a trail of blood. Creatures that walk on it bleed, slow down and feed Crimson Tide.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerSecondByLevel` | `2, 3, 4` | Armor-ignoring health a creature on the trail loses each second at levels 1, 2 and 3. |
| `trailMillisByLevel` | `4000, 5000, 6000` | How long each stretch of trail lasts at levels 1, 2 and 3, in milliseconds. |
| `minimumRunBonus` | `0.15` | Slipstream run bonus, as a share of walking speed, from which the trail starts. |
| `maxPoints` | `24` | Most trail points kept per player. |
| `maxTargets` | `10` | Most creatures the trail hurts at once. |
| `pulseMillis` | `500` | Milliseconds between bleed pulses. |
| `playerShare` | `0.5` | Share of the bleed a player takes. |
| `slownessTicks` | `14` | Ticks the Slowness I from a pulse lasts, so it ends soon after leaving the trail. |

### Bone Rebuke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Rebuke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/3-bone-rebuke.01dc1f02a3eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Rebuke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/3-bone-rebuke.ec0b503cbcb1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Requires [Untouchable](/adapt/upgrades/agility#untouchable-upgraded-agility-untouchable) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: when Untouchable makes you sidestep an arrow or other projectile while sprinting, it turns into a bone shard that flies back into the shooter, hitting it with Crimson Tide's thorns and draining it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Shard damage as a multiple of Crimson Tide's thorns, at levels 1, 2 and 3. |
| `playerMultiplier` | `1` | Shard damage as a multiple of Crimson Tide's thorns when the shooter is a player. |
| `range` | `48` | Farthest shooter, in blocks, that gets a shard. |
| `perShooterCooldownMillis` | `1000` | Milliseconds before the same shooter can get another shard. |

## Architect {#architect .pt-4 .pt-md-0}

TragOul leading Architect makes the **Stonewrought Bloodbinder**. [Swap lead to Architect](/adapt/mutation-abilities/architect#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#agility "Fleet Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#axes "Cleaving Bloodbinder")

### Ossuary Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ossuary Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/1-ossuary-wall.422d13aa7dd3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3, counted from when it ends. Requires [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Sneak and press swap hands with a block in your hand to raise a wall of that block where you look, three blocks high and as wide as your Master Builder face plus two. It costs blood, throws back and hurts whatever it rises under, cannot be broken and sinks top row first when its time is up. Blocks that cannot stand as a look show as bone.

How to use: Sneak + swap hands holding a block, aiming at a block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraWidth` | `2` | Blocks added to Master Builder's face width, which is twice its reach plus one. |
| `maxWidth` | `9` | Widest the wall can be, in blocks. |
| `height` | `3` | Rows of blocks in the wall. |
| `range` | `8` | How far you can aim the wall, in blocks. |
| `durationTicksByLevel` | `300, 400, 500` | How long the wall stands at levels 1, 2 and 3, in ticks, before it starts to sink. |
| `damageByLevel` | `4, 6, 8` | Damage to everything thrown back at levels 1, 2 and 3. |
| `bloodHeartsByLevel` | `3, 3, 2` | Hearts of blood the wall costs at levels 1, 2 and 3, taken from Crimson Tide's reservoir first, then health. |
| `floorHearts` | `2` | Hearts of health the cost never takes you below. |
| `riseDelayTicks` | `2` | Ticks the wall waits before its first row rises, so thrown creatures clear the cells. |
| `riseTicksPerRow` | `2` | Ticks between one row rising and the next. |
| `sinkTicksPerRow` | `10` | Ticks between one row sinking and the next, top row first. |
| `frontBlocks` | `1` | Blocks in front of the wall, toward you, whose creatures are also thrown back. |
| `throwSpeed` | `0.95` | Horizontal speed of a thrown creature, in blocks per tick. |
| `throwLift` | `0.3` | Upward speed of a thrown creature, in blocks per tick. |
| `curseTicks` | `100` | Ticks Curse of Frailty lasts on thrown creatures. |
| `snapUp` | `1` | Blocks above the aimed block a wall column may stand. |
| `snapDown` | `3` | Blocks below the aimed block a wall column may stand. |

### Blood Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/2-blood-masonry.3a41ea748a59-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3, counted from when it ends. Requires [Skyhook](/adapt/upgrades/architect#skyhook-upgraded-architect-skyhook) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Sneak and press swap hands with a Mason's Template that holds a copy to raise that copy where you look, at once and without spending blocks. It costs blood by size, cannot be broken, leaves room round other players and their animals, and sinks top row first when its time is up. Stamped doors do not open.

How to use: Sneak + swap hands holding a Mason's Template with a copy, aiming at a block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `64, 128, 216` | Most cells a structure holds at levels 1, 2 and 3. |
| `durationTicksByLevel` | `600, 900, 1200` | How long the structure stands at levels 1, 2 and 3, in ticks, before it sinks. |
| `cellsPerHeart` | `24` | Cells paid for by each heart of blood. |
| `minHearts` | `2` | Least hearts of blood a structure costs. |
| `floorHearts` | `2` | Hearts of health the cost never takes you below. |
| `range` | `24` | How far you can aim the structure, in blocks. |
| `playerGap` | `2` | Blocks left open round other players, their tamed animals and their mounts. |
| `buildBlocksPerTick` | `64` | Most cells laid in one tick. |
| `sinkTicksPerRow` | `2` | Ticks between one layer sinking and the next, top layer first. |

### Bone Sentinel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/3-bone-sentinel.2d413cb8d6ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/3-bone-sentinel.6faefa680d77-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Skeletal Servant](/adapt/32-skill-tragoul#skeletal-servant-tragoul-skeletal-servant).

Raise a servant by hand while you stand on a settled build of your own, at least 64 blocks you placed more than ten minutes ago nearby, and it becomes a sentinel. It guards that spot, or the chalk rectangle in your hotbar that holds it, never leaves, stays while you are online in that world, has double health and takes no servant slot. What it kills drops nothing.

How to use: Sneak + right-click with bones standing on a settled build.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sentinelsByLevel` | `1, 2, 3` | Most sentinels at once at levels 1, 2 and 3; a new one sends the oldest away. |
| `healthMultiplier` | `2` | A sentinel's maximum health as a multiple of a servant's. |
| `minBuildBlocks` | `64` | Blocks of your own placing, near you, that a build needs before a servant raised there becomes a sentinel. |
| `settleMillis` | `600000` | How long a block counts as settled once placed, in milliseconds. |
| `buildRadius` | `12` | How far from you, in blocks, placed blocks count toward the build. |
| `guardRadius` | `12` | Blocks round the post a sentinel guards when no chalk rectangle holds it. |
| `maxGuideSize` | `32` | Longest side of a chalk rectangle, in blocks, a sentinel will guard. |
| `guideSlack` | `3` | Blocks above and below a chalk rectangle that a sentinel may stand and fight. |
| `auditMillis` | `10000` | How often a sentinel's build is checked again, in milliseconds; below the minimum it goes. |
| `ringTicks` | `6000` | Ticks one ring at a sentinel's feet lasts before it is drawn again. |
| `ringRadius` | `0.7` | Radius of the ring at a sentinel's feet, in blocks. |

## Axes {#axes .pt-4 .pt-md-0}

TragOul leading Axes makes the **Cleaving Bloodbinder**. [Swap lead to Axes](/adapt/mutation-abilities/axes#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#architect "Stonewrought Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#blocking "Shielded Bloodbinder")

### Splintered Bones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splintered Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/1-splintered-bones.c89855e5c78d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splintered Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/1-splintered-bones.299927c36c58-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Corpse Explosion](/adapt/32-skill-tragoul#corpse-explosion-tragoul-corpse-explosion) and [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Passive: a mob that dies carrying Sundering Cleave's shred bursts in a stronger blood nova, more for each stack it carried. Every mob that nova hits is shredded by the same stacks for a few seconds. From level 2, a player the nova hits while holding up a shield cannot raise it for 3 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusPerStackByLevel` | `0.15, 0.2, 0.25` | Extra nova damage per shred stack the corpse carried, as a share, at levels 1, 2 and 3. |
| `shredTicks` | `120` | Ticks the shred the nova passes on lasts. |
| `shieldBreakLevel` | `2` | Lowest level at which a player the nova hits while blocking cannot raise the shield. |
| `shieldDisableTicks` | `60` | Ticks a knocked down shield cannot be raised. |

### Red Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/2-red-return.6b1e0f97fe3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Red Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/2-red-return.9d27d85ddc30-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: when a thrown axe's landing smash hits creatures, they are dragged toward you as the axe flies home, stopping early at walls. Each one is drained into you through Crimson Tide and gets a Sundering Cleave shred stack. Players are drained but never pulled. The pull has its own cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `3, 4, 5` | Health drained from each reeled creature into you, through Crimson Tide, at levels 1, 2 and 3. |
| `playerDrainByLevel` | `1, 1.5, 2` | Health drained from a player the smash hit, at levels 1, 2 and 3. |
| `pullTicks` | `8` | Ticks the pull lasts. |
| `stopDistance` | `2` | Blocks in front of you where reeled creatures are left. |
| `arriveDistance` | `0.4` | Horizontal distance from the stop point at which a creature counts as arrived. |
| `maxSpeed` | `1.6` | Fastest horizontal speed of the pull, in blocks per tick. |
| `maxLift` | `0.25` | Most upward speed the pull adds, in blocks per tick. |

### Reaper's Arc

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaper&#x27;s Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/3-reapers-arc.a71751f7e76b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaper&#x27;s Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/3-reapers-arc.37112328714d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave).

Passive: an axe swing kills outright every mob in its arc that is at or below a share of its maximum health, up to 8 at once, as long as the mob is not too big. Each counts as your kill. Larger creatures and players below the share take extra damage from that swing instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thresholdByLevel` | `0.2, 0.25, 0.3` | Share of maximum health at or below which a mob in the arc is executed, at levels 1, 2 and 3. |
| `bonusByLevel` | `0.3, 0.4, 0.5` | Extra damage a wounded creature too big to execute takes from the swing, as a share, at levels 1, 2 and 3. |
| `maxHealthCap` | `60` | Most maximum health a mob can have and still be executed. |
| `maxPerSwing` | `8` | Most mobs one swing executes. |

## Blocking {#blocking .pt-4 .pt-md-0}

TragOul leading Blocking makes the **Shielded Bloodbinder**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#axes "Cleaving Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#brewing "Distilled Bloodbinder")

### Spiked Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spiked Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/1-spiked-rim.759494a7ef90-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spiked Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/1-spiked-rim.3a4e4ab9bcf1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1 s, 0.5 s at levels 1, 2 and 3. Requires [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: when your shield blocks a hit, the attacker or shooter takes Crimson Tide's thorns damage (the damage sent back at whoever hurts you), more at higher levels, and from level 2 is weakened. Players take normal thorns and are not weakened.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1000, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thornsMultiplierByLevel` | `1, 1.5, 2` | Thorns damage dealt for a blocked hit, as a multiple of Crimson Tide's Thorns, at levels 1, 2 and 3. |
| `frailtyTicksByLevel` | `0, 60, 80` | Curse of Frailty weakness put on the attacker, in ticks, at levels 1, 2 and 3; 0 puts none. |
| `playerThornsMultiplierCap` | `1` | Most Thorns multiples a blocked hit from a player sends back, whatever the level. |
| `playerCooldownMillis` | `1000` | Milliseconds between Thorns replies to blocked hits from players, at least the level's own wait. |

### Charnel Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charnel Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/2-charnel-wall.740f8a5360d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Charnel Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/2-charnel-wall.af2c3149cea6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall), [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide) and [Plague Nova](/adapt/upgrades/tragoul#plague-nova-upgraded-tragoul-plague-nova).

Passive: while your Living Wall stands, every monster pressing against it or within a block in front of it is drained into you each second, up to 8 at once, and a monster you kill against it bursts in a wider Plague Nova. Players are never drained.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerSecondByLevel` | `1.5, 2, 2.5` | Health drained each second from every mob against the wall, at levels 1, 2 and 3. |
| `maxTargets` | `8` | Most mobs drained at once. |
| `pulseSeconds` | `1` | Seconds between drain pulses; each pulse drains the per-second amount times this. |
| `frontReach` | `1.5` | Blocks in front of the wall's face a mob still counts as against it. |
| `deathReach` | `2` | Blocks in front of the wall within which a mob you kill gets the wider nova. |
| `novaRadiusBonus` | `0.5` | Share of Plague Nova's radius added to the burst of a mob that dies against the wall. |

### Bone Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/3-bone-riposte.d1a9c58fb393-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/3-bone-riposte.819e32aea654-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Mirror Guard](/adapt/upgrades/blocking#mirror-guard-upgraded-blocking-mirror-guard) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: when Mirror Guard cancels a melee hit, your next hit on that attacker within a moment deals the cancelled hit's damage again on top, ignoring armor, and heals you for it. Players take at most 8 extra.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `1, 1.5, 2` | Share of the cancelled hit the charged hit deals again, at levels 1, 2 and 3. |
| `maxBonus` | `20` | Most extra damage one charged hit deals to a mob. |
| `playerMaxBonus` | `8` | Most extra damage one charged hit deals to a player. |
| `windowMillis` | `2500` | Milliseconds after the cancel in which the charged hit still counts. |

## Brewing {#brewing .pt-4 .pt-md-0}

TragOul leading Brewing makes the **Distilled Bloodbinder**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#blocking "Shielded Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#chronos "Timeless Bloodbinder")

### Plague Vintner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Vintner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/1-plague-vintner.d0efed601687-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plague Vintner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/1-plague-vintner.4cc5c1c727dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Plague Nova](/adapt/upgrades/tragoul#plague-nova-upgraded-tragoul-plague-nova).

Passive: when a mob dies carrying a harmful potion effect you gave it, every such effect (Slowness, Weakness, Mining Fatigue, Blindness, Darkness, Nausea, Hunger, Glowing, Poison, Wither, Levitation) spreads through your plague to the hostile mobs around it, one level stronger, and keeps spreading as they die. Instant effects never spread and players are never infected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `targetsByLevel` | `6, 7, 8` | Most mobs infected per death at levels 1, 2 and 3. |
| `radiusByLevel` | `11, 14, 17` | Blocks around the corpse in which mobs catch the effects, at levels 1, 2 and 3 (Plague Nova's spread radius). |
| `spreadTicksByLevel` | `140, 180, 220` | Least ticks a spread effect lasts, at levels 1, 2 and 3 (Plague Nova's spread time). A longer remaining time is kept. |
| `amplifierCapByLevel` | `1, 1, 2` | Most levels a spread effect may rise over the brewed potion, at levels 1, 2 and 3. |
| `generationsByLevel` | `3, 3, 4` | Generations an effect can jump through, at levels 1, 2 and 3. |
| `levitationCapTicks` | `60` | Longest a spread Levitation lasts, in ticks. |
| `effects` | `"minecraft:slowness", "minecraft:weakness", "minecraft:mining_fatigue", "minecraft:blindness", "minecraft:darkness", "minecraft:nausea", "minecraft:hunger", "minecraft:glowing", "minecraft:poison", "minecraft:wither", "minecraft:levitation"` | Harmful effects that spread; instant effects never do. |

### Witch's Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Witch&#x27;s Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/2-witchs-blood.24dc7aad4941-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Witch&#x27;s Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/2-witchs-blood.5f7b318fc517-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Requires [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: after you throw a harmful splash or lingering potion, your blood carries its harmful effects for a while. Every melee hit you land and every attacker Crimson Tide's thorns strike gets a short dose. Players get only a brief level I dose with no vision or levitation effects.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coatingTicksByLevel` | `400, 600, 800` | Ticks the coating lasts after a throw, at levels 1, 2 and 3. |
| `applyTicksByLevel` | `60, 80, 100` | Ticks each dose lasts, at levels 1, 2 and 3. |
| `perTargetCooldownMillis` | `1000` | Milliseconds before the same mob can catch another dose. |
| `instantDamage` | `2` | Damage a coated Instant Damage component deals per hit. |
| `levitationTicks` | `20` | Longest a Levitation dose lasts, in ticks. |
| `playerMaxAmplifier` | `0` | Highest amplifier a dose gives another player; 0 is level I. |
| `playerMaxTicks` | `30` | Longest a dose lasts on another player, in ticks. |
| `playerCooldownMillis` | `3000` | Milliseconds before the same player can catch another dose. |
| `playerDenied` | `"minecraft:blindness", "minecraft:darkness", "minecraft:nausea", "minecraft:levitation"` | Effects that are never given to another player. |

### Bloodwine

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bloodwine" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/3-bloodwine.83cd662e6d79-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bloodwine" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/3-bloodwine.114026e9348e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: during a fight, effects from potions you drank or splashed stop wearing off while Crimson Tide's reservoir holds blood. Each effect held costs a little blood every second. Effects from abilities are not held. Healing drunk at full health fills the reservoir.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costPerEffectByLevel` | `0.3, 0.2, 0.1` | Health of blood paid each second for every effect held, at levels 1, 2 and 3. |
| `maxEffects` | `6` | Most effects held at once. |
| `combatWindowMillis` | `10000` | Milliseconds after your last hit dealt or taken that a fight still counts. |
| `holdTicks` | `20` | Ticks added to a held effect each second. |
| `minTicks` | `60` | Least ticks an effect needs left to be held. |
| `maxTicks` | `12000` | Most ticks an effect may have left and still be held. |

## Chronos {#chronos .pt-4 .pt-md-0}

TragOul leading Chronos makes the **Timeless Bloodbinder**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#brewing "Distilled Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#crafting "Forged Bloodbinder")

### Reckoning

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reckoning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/1-reckoning.07db45902f3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reckoning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/1-reckoning.78032c5b0fc3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance) and [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: when Second Chance rewinds you, every creature that hurt you during the time you undid takes that damage back, ignoring armor, up to a limit for each creature and for how many are hit. Players take half. The blood reservoir is restored to what it held at the rewind point if that was more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnShareByLevel` | `0.6, 0.8, 1` | Share of the damage each attacker dealt that it takes back, at levels 1, 2 and 3. |
| `perCreatureCap` | `20` | Most damage one creature takes back. |
| `playerCap` | `8` | Most damage one player takes back, after the player share. |
| `playerShare` | `0.5` | Share of a creature's bill a player attacker takes. |
| `maxCreatures` | `12` | Most creatures billed by one rewind. |
| `rangeBlocks` | `24` | How far from where you rewound from an attacker can stand and still be billed, in blocks. |
| `maxHits` | `128` | Most hits kept in the ledger per player. |
| `ledgerMillis` | `15000` | Longest a hit stays in the ledger, in milliseconds. |

### Killing Jar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Killing Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/2-killing-jar.ccdb74f1c7e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Killing Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/2-killing-jar.c79aca176fcc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Frozen Moment](/adapt/upgrades/chronos#frozen-moment-upgraded-chronos-frozen-moment), [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide) and [Plague Nova](/adapt/upgrades/tragoul#plague-nova-upgraded-tragoul-plague-nova).

Passive: hostile monsters inside your Frozen Moment field are drained into you every second, and one that dies inside bursts in a blood nova that reaches the whole field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerSecondByLevel` | `1, 1.5, 2` | Health drained each second from every held mob, at levels 1, 2 and 3. |
| `maxDrained` | `10` | Most mobs drained at once. |
| `pulseSeconds` | `1` | Seconds between drain pulses; each pulse drains the per-second amount times this. |
| `burstFactor` | `1.5` | Damage of the burst from a mob that dies in the field, as a share of a normal Plague Nova's. |

### Dragging Curse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dragging Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/3-dragging-curse.1c43e9350dce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dragging Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/3-dragging-curse.d0e7f029568d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Curse of Frailty](/adapt/32-skill-tragoul#curse-of-frailty-tragoul-curse-of-frailty) and [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance).

Passive: a mob or player that hits you attacks more slowly for a few seconds. Mobs miss some swings outright, and every miss takes time off Second Chance's recharge and drains the mob into you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowByLevel` | `0.1, 0.2, 0.3` | How much slower a cursed player swings, at levels 1, 2 and 3. |
| `mobWhiffByLevel` | `0.2, 0.3, 0.4` | Share of a cursed mob's swings that fall short, at levels 1, 2 and 3. |
| `dragTicks` | `60` | How long the drag lasts, in ticks. |
| `refundMillisByLevel` | `2000, 3000, 4000` | Time each lost swing takes off Second Chance's recharge, at levels 1, 2 and 3, in milliseconds. |
| `floorFraction` | `0.5` | Share of the full recharge that refunds can never cut below. |
| `maxDrainPerSwing` | `20` | Most damage one lost swing drains from its mob into you. |
| `chargeSlackMillis` | `1000` | Milliseconds a recharge deadline may move later before it counts as a fresh charge. |

## Crafting {#crafting .pt-4 .pt-md-0}

TragOul leading Crafting makes the **Forged Bloodbinder**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#chronos "Timeless Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#discovery "Wayfaring Bloodbinder")

### Scrap Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/1-scrap-lance.cf62c82e4261-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s. Requires [Corpse Lances](/adapt/32-skill-tragoul#corpse-lances-tragoul-lance).

Passive: when you kill a mob that wore armor or held a weapon or tool, that piece flies from its body as an extra Plague Nova lance (a seeking bolt) at the nearest other target, with bonus damage. From level 2 the piece breaks into its crafting materials where it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.25, 0.5, 0.75` | Extra lance damage over Corpse Lances at levels 1, 2 and 3. |
| `salvageLevel` | `2` | Lowest level at which the scrap breaks into Deconstruction's materials where it lands. |

### Bone Block Marrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Block Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/2-bone-block-marrow.004b9eb728f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Block Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/2-bone-block-marrow.14e9f7e85e59-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s, 2 s, 1.5 s at levels 1, 2 and 3. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: once you run out of bones for Deathless (which spends one bone to soak up part of a heavy hit), a bone block from your inventory breaks into nine charges, and each hit after that spends one. A charge soaks up more of the hit than a bone, and unused charges stay with you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2000, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraShareByLevel` | `0.15, 0.225, 0.3` | Share of the hit a bone block charge soaks on top of a bone's, at levels 1, 2 and 3. |
| `maximumShare` | `0.85` | Most of a hit one charge can soak. |
| `minimumDamage` | `2` | Smallest hit, after armor, that spends a charge. |

### Skull Raised

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Raised" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/3-skull-raised.0399282e9eeb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 24 s, 16 s, 8 s at levels 1, 2 and 3.

Raised servants wear a copy of your first carried mob head and hit harder. Your off hand picks the head. At rank three a wither skeleton skull also inflicts Wither.

How to use: Sneak and right-click with bones while carrying a mob head.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `24000, 16000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 4, 6` | Attack damage the skull adds at levels 1, 2 and 3. |
| `witherLevel` | `3` | Lowest level at which the servant's hits wither. |
| `witherTicks` | `60` | Ticks of Wither each hit of a wither skull servant leaves once it withers. |

## Discovery {#discovery .pt-4 .pt-md-0}

TragOul leading Discovery makes the **Wayfaring Bloodbinder**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#crafting "Forged Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#enchanting "Runic Bloodbinder")

### Omen

<div class="adapt-demo">
<video aria-label="First-person demonstration of Omen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/1-omen.8a798d0e0180-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Death Sense](/adapt/32-skill-tragoul#death-sense-tragoul-death-sense).

Passive: Death Sense shows you every hostile and neutral mob around you through walls, not only wounded ones, and only you see it. The colour tells you how many hits of your weapon it takes to kill: red for one, gold for two or three, white for more. Players are shown only when wounded.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Blocks around you in which mobs are outlined at levels 1, 2 and 3. |
| `goldMaxHits` | `3` | Most hits of your weapon a mob can have left and still show gold; more hits show white. |
| `neutralTypes` | `"minecraft:wolf", "minecraft:bee", "minecraft:enderman", "minecraft:polar_bear", "minecraft:piglin", "minecraft:zombified_piglin", "minecraft:iron_golem", "minecraft:llama", "minecraft:trader_llama", "minecraft:panda", "minecraft:dolphin"` | Neutral mob types that are outlined besides the hostile ones. |
| `pingSpacingMillis` | `2000` | Shortest time between two one-hit clicks, in milliseconds. |
| `rememberMillis` | `5000` | How long a one-hit mob stays known after it was last seen, in milliseconds, before it counts as new again. |
| `weaponReadMillis` | `500` | How old the weapon read may be before another thread asks for a fresh one, in milliseconds. |

### Studied Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/2-studied-lance.7efc2cc2e5c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/2-studied-lance.6230e362daec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Corpse Lances](/adapt/32-skill-tragoul#corpse-lances-tragoul-lance) and [Omniscience](/adapt/upgrades/discovery#omniscience-upgraded-discovery-omniscience).

Passive: every kill also throws an extra lance from the body at the creature you last read with Omniscience, if it is in reach, or else at the nearest target. A studied creature the lance hits is exposed for 6 seconds and takes more damage from you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 20, 24` | Blocks from the corpse the studied creature may be at levels 1, 2 and 3. |
| `exposedBonusByLevel` | `0.2, 0.3, 0.4` | Extra damage you deal to an exposed creature, as a fraction, at levels 1, 2 and 3. |
| `exposedMillis` | `6000` | How long a creature stays exposed after a lance hits it, in milliseconds. |
| `memoryMillis` | `30000` | How long a creature stays studied after Omniscience last read it, in milliseconds. |
| `flightTicks` | `100` | How many ticks the gold trail of a flying lance is drawn at most. |

### Lived Experience

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lived Experience" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/3-lived-experience.86f60afe9975-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lived Experience" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/3-lived-experience.215d046a3818-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: while you are below half health, the part of a hit that lands under that line is paid from your experience points instead of your health, up to a set amount of health each fight. Hits from players are only half paid this way. A fight ends 10 seconds after your last hit dealt or taken. Turn it off to keep your levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pointsPerHealthByLevel` | `20, 15, 10` | Experience points one health costs at levels 1, 2 and 3. |
| `capPerFightByLevel` | `10, 15, 20` | Most health the experience pays in one fight at levels 1, 2 and 3. |
| `healthLine` | `0.5` | Share of maximum health below which hits are paid from experience. |
| `playerShare` | `0.5` | Share of a hit from a player that experience pays. |
| `fightWindowMillis` | `10000` | Time after your last hit dealt or taken that ends a fight and resets the cap, in milliseconds. |
| `excludedCauses` | `"VOID", "KILL", "WORLD_BORDER", "SUICIDE"` | Damage causes experience never pays for. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

TragOul leading Enchanting makes the **Runic Bloodbinder**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#discovery "Wayfaring Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#excavation "Earthen Bloodbinder")

### Cursed Communion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cursed Communion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/1-cursed-communion.74f3aec528e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cursed Communion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/1-cursed-communion.c507f8faa1b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s. Requires [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Passive: each enchanted armor piece you wear makes Crimson Tide punish attackers harder, and a piece with a curse counts twice. A mob or player that hits you loses extra health, which you gain, and takes extra thorns damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerPieceByLevel` | `0.1, 0.175, 0.25` | Will of Pain drain added per enchanted piece worn, as a share of Crimson Tide's drain, at levels 1, 2 and 3. A cursed piece counts twice. |
| `thornsPerPieceByLevel` | `0.25, 0.4, 0.5` | Thorns damage added per enchanted piece worn, at levels 1, 2 and 3. A cursed piece counts twice. |

### Marrow Lapis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Lapis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/2-marrow-lapis.dc2b235fc402-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each Bone Harvest globe (a blood or bone orb your kills can drop) you pick up banks some marrow, up to a cap. When you enchant at an enchanting table, banked marrow gives back the lapis lazuli the enchantment used.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisPerGlobeByLevel` | `2, 4, 6` | Lapis each collected globe banks at levels 1, 2 and 3. |
| `bankCap` | `64` | Most lapis the marrow bank holds. |

### Inscribed Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inscribed Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/3-inscribed-servant.aec1631d3cd1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click with bones to raise a skeletal servant while you hold an enchanted book in your off hand. The servant's weapon takes enchantments from the book for as long as it lives, and the book is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 4` | Enchantments carried from the book at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

TragOul leading Excavation makes the **Earthen Bloodbinder**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#enchanting "Runic Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#golemancy "Clockwork Bloodbinder")

### Shallow Grave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shallow Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/1-shallow-grave.45e1a53eb7cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shallow Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/1-shallow-grave.b5e4b434d992-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Dig up a kill on soft ground for two to four extra Grave Digger rolls. Keep up to twelve graves and gain a Bone Harvest boon at top rank.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `2, 3, 4` | Extra Grave Digger loot rolls a dug grave gives at levels 1, 2 and 3. |
| `gravesByLevel` | `4, 8, 12` | Most open graves at once at levels 1, 2 and 3; the oldest closes first. |
| `globeLevel` | `3` | Lowest level at which a dug grave also grants a Bone Harvest globe's boon. |

### Buried Alive

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Alive" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/2-buried-alive.34d34c64589a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Buried Alive" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/2-buried-alive.4eac0e361b9a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Last Rites](/adapt/32-skill-tragoul#last-rites-tragoul-last-rites).

Last Rites pulls you under soft ground. Stay in the refuge to recover up to half your maximum health as you emerge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `buriedTicksByLevel` | `40, 60, 80` | Ticks you stay buried at levels 1, 2 and 3. |
| `healthByLevel` | `0.2, 0.35, 0.5` | Share of maximum health restored on emerging at each rank. |

### Grave Soil Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Soil Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/3-grave-soil-siphon.861a6e430081-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Soil Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/3-grave-soil-siphon.306aa1b60a21-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Soul Siphon](/adapt/32-skill-tragoul#soul-siphon-tragoul-soul-siphon).

Passive: while you stand on soft ground a shovel digs, such as dirt, sand, gravel or soul soil, damage you deal heals you for an extra share on top of Crimson Tide's healing, with its own limit each second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.25, 0.5, 0.75` | Extra share of Soul Siphon's healing at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a heal in which further healing plays no new cue. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

TragOul leading Golemancy makes the **Clockwork Bloodbinder**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#excavation "Earthen Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#herbalism "Verdant Bloodbinder")

### Blood Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/1-blood-mortar.6367f59cb858-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/1-blood-mortar.ee9133f302b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Soul Siphon](/adapt/32-skill-tragoul#soul-siphon-tragoul-soul-siphon).

Passive: when Crimson Tide's healing from damage you deal would go past your full health, your most hurt bound golem nearby is mended by several times the spare amount. What it receives is taken back out of your blood reservoir (where Crimson Tide stores that spare healing).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemHealthPerPointByLevel` | `2, 3, 4` | Golem health mended for each point of spare healing, at levels 1, 2 and 3. |
| `reachByLevel` | `12, 18, 24` | Blocks around you a golem can be to be mended, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a golem is mended in which further mending plays no new cue. |

### Golem Nova

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Nova" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/2-golem-nova.3fd893589a9b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Nova" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/2-golem-nova.9590dc60798e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Corpse Explosion](/adapt/32-skill-tragoul#corpse-explosion-tragoul-corpse-explosion).

Passive: a mob killed by one of your bound golems bursts in a blood nova like Plague Nova's, damaging the hostile mobs around its body for a share of your nova's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Corpse Explosion damage the burst deals at levels 1, 2 and 3. |
| `maxTargets` | `12` | Most mobs one burst hits. |

### Raised by Iron

<div class="adapt-demo">
<video aria-label="First-person demonstration of Raised by Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/3-raised-by-iron.5e24c19c03ee-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Animus Binding](/adapt/34-skill-golemancy#animus-binding-golem-animus-binding).

A skeletal servant raised while you look at one of your working or posted golems a few blocks away appears beside that golem and stands guard there instead of following you.

How to use: Sneak + right-click with bones looking at your working golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 48, 64` | Farthest golem you can raise beside, in blocks, at levels 1, 2 and 3. |
| `besideBlocks` | `1.5` | Blocks from the golem, toward you, the servant rises. |
| `minimumDistance` | `6` | Closest a golem can be, in blocks, and still take the servant. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

TragOul leading Herbalism makes the **Verdant Bloodbinder**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#golemancy "Clockwork Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#hunter "Feral Bloodbinder")

### Fertile Death

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fertile Death" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/1-fertile-death.2fe8ed4591ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Wild kills feed nearby crops and grow mushrooms on grass from rank II. When no crops grow, store the pulse. Sneak and right-click a crop to spend it on the field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `storedByLevel` | `3, 5, 8` | Growth pulses saved from wild kills away from crops at each rank. |
| `radiusByLevel` | `3, 4, 6` | Blocks around the corpse whose crops grow, at levels 1, 2 and 3. |
| `stagesByLevel` | `1, 2, 3` | Growth stages each crop gains at levels 1, 2 and 3. |
| `podzolLevel` | `2` | Lowest level at which the grass under the corpse turns to podzol with a mushroom. |
| `maxCrops` | `48` | Most crops one kill grows. |

### Field Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/2-field-hands.e12d9ac0fe84-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/2-field-hands.b2b7b604863b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Idle servants on farmland divide the work, harvesting and replanting separate ripe crops within 6 to 12 blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Blocks around a servant it reaches for crops at levels 1, 2 and 3. |
| `maxServants` | `4` | Most servants that harvest in one pulse. |
| `windowTicks` | `200` | Ticks the ability stays active after it fires before its cue may play again. |

### Briar Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Briar Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/3-briar-blood.09e6ddcb2fc7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Briar Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/3-briar-blood.0d667576542a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s. Requires [Crimson Tide](/adapt/upgrades/tragoul#crimson-tide-upgraded-tragoul-crimson-tide).

Crops and berry bushes within two blocks amplify your Thorns damage. Guard the edge of a field without trampling it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Thorns damage in your field, as a multiple of Crimson Tide's Thorns, at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

TragOul leading Hunter makes the **Feral Bloodbinder**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#herbalism "Verdant Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#kinetics "Kinetic Bloodbinder")

### Tracking Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tracking Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/1-tracking-lance.26c4b3a517fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tracking Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/1-tracking-lance.b319e8e9712e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s. Requires [Corpse Lances](/adapt/32-skill-tragoul#corpse-lances-tragoul-lance) and [Blood Trail](/adapt/22-skill-hunter#blood-trail-hunter-blood-trail).

Passive: each kill also fires an extra Plague Nova lance (a seeking bolt) from the body at the nearest other target. A target it hurts but does not kill gets a blood trail only you see, and later lances go for that trailed mob first while it is in reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 36, 48` | Blocks from the corpse a trailed mob may be at levels 1, 2 and 3. |
| `renewTicks` | `200` | Ticks a lance hit renews the trail for. |
| `maxTrails` | `64` | Most trails Blood Trail keeps when a lance renews one. |

### Bone Hounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/2-bone-hounds.9760524a7ad4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Hounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/2-bone-hounds.ad693e380fd6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your skeletal servants near you go after the mob your Stalker's Trail blood trail leads to (a mob you badly wounded), and their hits on it keep the trail fresh.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `20, 30, 40` | Blocks from you within which servants pick up the trail, at levels 1, 2 and 3. |
| `renewTicks` | `200` | Ticks a servant's hit renews the trail for. |
| `maxTracked` | `64` | Most trails a renewal keeps tracked. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Marked Attacker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marked Attacker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/3-marked-attacker.b5530da1f00f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marked Attacker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/3-marked-attacker.13844c652319-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 5 s, 3 s at levels 1, 2 and 3. Requires [Curse of Frailty](/adapt/32-skill-tragoul#curse-of-frailty-tragoul-curse-of-frailty) and [Blood Trail](/adapt/22-skill-hunter#blood-trail-hunter-blood-trail).

Passive: a mob that hits you is marked with a blood trail only you see, like the ones Stalker's Trail leaves on mobs you badly wound, whatever health it has left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `trailTicksByLevel` | `400, 700, 1200` | How long the trail lasts, in ticks, at levels 1, 2 and 3. |
| `trailRange` | `32` | Blocks within which you can see the trail. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

TragOul leading Kinetics makes the **Kinetic Bloodbinder**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#hunter "Feral Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#nether "Infernal Bloodbinder")

### Pain Ballast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/1-pain-ballast.6e42446a8410-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pain Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/1-pain-ballast.cbeaeb39c206-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: each hit Deathless soaks up with a bone (one bone takes part of a heavy hit) stores extra fall height, up to a cap. Your next mace smash attack (a mace hit while falling) deals damage as if you had fallen that much farther, and uses up the store.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerAbsorbByLevel` | `1, 1.5, 2` | Blocks of fall each absorbed hit stores at levels 1, 2 and 3. |
| `maxBlocksByLevel` | `6, 9, 12` | Most stored fall at levels 1, 2 and 3, in blocks. |
| `heldMillis` | `30000` | How long stored fall waits for a smash after the last absorbed hit, in milliseconds. |

### Corpse Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corpse Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/2-corpse-shove.d7af94e4b9ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Corpse Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/2-corpse-shove.885c7a8e61fc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Corpse Explosion](/adapt/32-skill-tragoul#corpse-explosion-tragoul-corpse-explosion).

Passive: mobs hit by Plague Nova's blood nova (the burst from each mob you kill that damages hostile mobs around it) are thrown a few blocks away from the body and lifted off the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `3, 4, 6` | Blocks each mob is thrown at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Horizontal speed given for each block of throw. |
| `lift` | `0.35` | Upward speed given with the throw. |

### Falling Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Falling Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/3-falling-servant.ae2af0b44cce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Falling Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/3-falling-servant.e5bf133ea38d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 18 s, 12 s, 8 s at levels 1, 2 and 3.

Passive: when you drop two or more blocks, such as off a ledge, and land a melee hit on the way down, your nearest skeletal servant leaps down beside your target. Where it lands, hostile mobs around it take a share of your strike's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of your falling strike dealt around the servant at levels 1, 2 and 3. |
| `minimumFall` | `2` | Blocks fallen before a melee hit counts as a falling strike. |
| `servantReach` | `16` | Blocks from the target a servant can be to dive in. |
| `searchDepth` | `32` | Blocks below the target searched for ground. |
| `radius` | `3` | Blocks around the servant the landing reaches. |
| `maxTargets` | `8` | Most mobs the landing hits. |

## Nether {#nether .pt-4 .pt-md-0}

TragOul leading Nether makes the **Infernal Bloodbinder**. [Swap lead to Nether](/adapt/mutation-abilities/nether#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#kinetics "Kinetic Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#pickaxes "Deep Bloodbinder")

### Wither Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-nether/1-wither-blood.7e72edd59896-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 4.5 s, 3 s at levels 1, 2 and 3.

Passive: when you kill a mob, a few hostile mobs around its body get Wither for a few seconds, wither skeletons and withers excepted. Killing a wither skeleton also adds blood to Crimson Tide's blood reservoir (stored spare healing that this skill's health costs use first).

| Key | Default | What it does |
|---|---|---|
| `radiusAtFirstLevel` | `4` | Radius around the corpse that Wither spreads to at level 1, in blocks. |
| `radiusAtTopLevel` | `6` | Radius around the corpse that Wither spreads to at the top level, in blocks. |
| `maxTargetsAtFirstLevel` | `4` | Most hostiles withered by one kill at level 1. |
| `maxTargetsAtTopLevel` | `8` | Most hostiles withered by one kill at the top level. |
| `witherTicksAtFirstLevel` | `80` | Wither I duration at level 1, in ticks. |
| `witherTicksAtTopLevel` | `160` | Wither I duration at the top level, in ticks. |
| `skeletonBloodAtFirstLevel` | `4` | Blood a wither skeleton kill stores in the reservoir at level 1; 2 is one heart. |
| `skeletonBloodAtTopLevel` | `8` | Blood a wither skeleton kill stores in the reservoir at the top level; 2 is one heart. |
| `cooldownMillisAtFirstLevel` | `6000` | Time between spreads at level 1, in milliseconds. |
| `cooldownMillisAtTopLevel` | `3000` | Time between spreads at the top level, in milliseconds. |

### Wither Servants

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Servants" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-nether/2-wither-servants.c815b4304cb2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 22 s, 15 s at levels 1, 2 and 3.

A skeletal servant raised in the Nether wears a wither skeleton skull, and each of its hits gives Wither for a few seconds.

How to use: Sneak + right-click with bones in the Nether.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 22000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `witherTicksByLevel` | `40, 60, 80` | Ticks of Wither I each hit leaves at levels 1, 2 and 3. |

### Fed Flames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed Flames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-nether/3-fed-flames.ad7669378de0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fed Flames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-nether/3-fed-flames.741ddcd151b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Passive: when a mob or player that is on fire hits you, Crimson Tide's drain (health taken from whoever hurts you and given to you) takes extra from it, and its fire burns a few seconds longer, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainMultiplierByLevel` | `1.5, 1.75, 2` | Will of Pain drain on a burning attacker, as a multiple of Crimson Tide's drain, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `60, 100, 140` | Burn time added to the attacker, in ticks, at levels 1, 2 and 3. |
| `maxBurnTicks` | `160` | Longest burn the added flames can build to, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

TragOul leading Pickaxes makes the **Deep Bloodbinder**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#nether "Infernal Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#ranged "Far-Sighted Bloodbinder")

### Bone Diggers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Diggers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/1-bone-diggers.7744b6aca7d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Diggers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/1-bone-diggers.4aa289b6e862-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you mine stone, deepslate or ore with a pickaxe, a few of your skeletal servants nearby each break one more rock or ore block next to it, as your pickaxe would. Ore they break goes straight to your inventory, and each servant rests a few seconds between blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restMillisByLevel` | `3000, 2000, 1000` | Time each servant rests between two blocks, in milliseconds, at levels 1, 2 and 3. |
| `servantReach` | `8` | Blocks from the mined block a servant may be to help. |
| `maxServants` | `3` | Most servants that dig beside one block you mine. |

### Stone Thorns

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Thorns" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/2-stone-thorns.609a8404f124-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Thorns" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/2-stone-thorns.e6c2f3e30579-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s. Requires [Stone Skin](/adapt/25-skill-pickaxes#stone-skin-pickaxe-stone-skin).

Passive: while you have Resistance, such as the Resistance Eternal Pick builds as you mine, a mob or player that hits you takes extra thorns damage on top of Crimson Tide's, more for each level of Resistance, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStack` | `1` | Thorns damage added for each Stone Skin stack. |
| `maxBonusByLevel` | `2, 3, 4` | Most Thorns damage the stacks add, at levels 1, 2 and 3. |

### Cave In

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/3-cave-in.7a48728bf605-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cave In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/3-cave-in.387727cbb667-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Last Rites](/adapt/32-skill-tragoul#last-rites-tragoul-last-rites).

Last Rites seals you in stone underground. Up to six temporary hearts protect you for another fifteen seconds after the seal breaks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sealTicksByLevel` | `40, 60, 80` | Ticks the stone stays closed at levels 1, 2 and 3. |
| `wardByLevel` | `1, 2, 3` | Absorption levels granted by a successful seal at each rank. |
| `wardTicks` | `300` | Ticks of absorption beyond the seal duration. |

## Ranged {#ranged .pt-4 .pt-md-0}

TragOul leading Ranged makes the **Far-Sighted Bloodbinder**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#pickaxes "Deep Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#rift "Rifted Bloodbinder")

### Corpse Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corpse Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-ranged/1-corpse-archer.3052b357362c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

Passive: when you kill a mob while carrying plain arrows, one arrow shoots out of its body at the nearest other target for a share of Plague Nova's lance damage (the killing blow's damage, much more if you wear no armor, up to Corpse Lances' `maxLanceDamage`). It uses one arrow, counts as your own shot and cannot be picked up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 0.9, 1` | Arrow damage as a share of the Corpse Lances damage at levels 1, 2 and 3. |
| `speed` | `2` | Speed of the corpse arrow in blocks per tick; arrow damage grows with speed, so the base damage is divided by it. |

### Servant Quiver

<div class="adapt-demo">
<video aria-label="First-person demonstration of Servant Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-ranged/2-servant-quiver.ce9eccda70d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Servant Quiver" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-ranged/2-servant-quiver.6586c17d6839-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: bow shots from your skeletal servants pierce through a target, using one plain arrow from your inventory for every two shots. From level 2 those shots also slow what they hit, and at level 3 they lift it briefly with Levitation. Without arrows, servants shoot plain shots.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pierceLevel` | `1` | Pierce level the servants' shots carry. |
| `pinTicks` | `40` | Ticks of Slowness a pinning shot leaves, from level 2. |
| `pinAmplifier` | `2` | Slowness amplifier of a pinning shot. |
| `floatTicks` | `20` | Ticks of Levitation a floating shot leaves, at level 3. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Barbed Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barbed Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-ranged/3-barbed-return.f82bea39add9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Barbed Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-ranged/3-barbed-return.3890e748fdee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Passive: when a projectile hits you, its shooter takes an extra share of Crimson Tide's thorns damage (the damage sent back at whoever hurts you), however far away it stands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Extra damage dealt to the shooter, as a share of Crimson Tide's Thorns, at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

TragOul leading Rift makes the **Rifted Bloodbinder**. [Swap lead to Rift](/adapt/mutation-abilities/rift#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#ranged "Far-Sighted Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#seaborne "Tidal Bloodbinder")

### Void Rites

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/1-void-rites.4cbdbd865b73-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/1-void-rites.fc2ac1090543-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Last Rites](/adapt/32-skill-tragoul#last-rites-tragoul-last-rites).

Passive: when Deathless saves you from a killing blow (leaving you at half a heart instead of dying), you blink to a safe spot a few blocks away. Every mob that was hunting you loses some health, and you heal by what they lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkByLevel` | `6, 9, 12` | Farthest blink from where you were saved, in blocks, at levels 1, 2 and 3. |
| `drainByLevel` | `1, 2, 3` | Health drained from each mob that was hunting you, at levels 1, 2 and 3. |

### Pearl Grave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/2-pearl-grave.b571e18984ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/2-pearl-grave.011664b6795c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 14 s, 9 s at levels 1, 2 and 3.

Passive: when your ender pearl carries you away, a skeletal servant you left behind sinks into the ground and rises again where you land, so it arrives with you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 14000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 2, 3` | Servants one pearl carries at levels 1, 2 and 3. |
| `carryRange` | `24` | Blocks from where you threw that a servant can be to follow you. |
| `minimumGap` | `4` | Blocks from where you land inside which a servant is already close enough to stay. |

### Rift Drained

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Drained" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/3-rift-drained.a717dd562578-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Drained" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/3-rift-drained.ac924bff9dfa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Will of Pain](/adapt/32-skill-tragoul#will-of-pain-tragoul-healing).

Passive: Crimson Tide's drain takes health from whoever hurts you and gives it to you. When you blink or pearl away, the nearest hostile mob you left behind stays tied to you for a while and is drained too whenever something hits you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 36, 48` | Blocks away the tied mob can be and still be drained, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a drain in which further drains play no new cue. |
| `markRadius` | `6` | Blocks around where a rift teleport starts searched for the mob to tie. |
| `markMillis` | `10000` | How long a mob stays tied after the teleport, in milliseconds. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

TragOul leading Seaborne makes the **Tidal Bloodbinder**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#rift "Rifted Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#stealth "Silent Bloodbinder")

### Drowned Rites

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/1-drowned-rites.4137a285f8c5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Sneak and right-click with bones to raise a skeletal servant while you stand in or next to water, and it swims fast and breathes underwater. From level 2 it fights with a trident, and at level 3 its hits in the rain call down lightning that deals extra damage, once every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blessingTicks` | `12000` | Ticks the sea servant's swimming and water breathing last. |
| `tridentLevel` | `2` | Lowest level at which the servant fights with a trident. |
| `lightningLevel` | `3` | Lowest level at which the servant's hits call lightning in rain. |
| `lightningDamage` | `4` | Damage the lightning adds to the struck mob. |
| `lightningCooldownMillis` | `3000` | Time between two lightning strikes of one servant, in milliseconds. |

### Fish Bones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fish Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/2-fish-bones.082336ea1a33-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fish Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/2-fish-bones.e245d23996ad-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s, 2 s, 1.25 s at levels 1, 2 and 3. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: while you are in water or rain, a raw cod or salmon is spent in place of the bone Marrow Armor or Deathless uses to soften a hit, so your bones last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2000, 1250` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Tidal Pain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/3-tidal-pain.de7cb265cac0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tidal Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/3-tidal-pain.77b305aecd36-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Will of Pain](/adapt/32-skill-tragoul#will-of-pain-tragoul-healing).

Passive: while you are in water or rain, health Crimson Tide drains from an attacker (each mob or player that hurts you loses some health to you) that would heal you past full becomes absorption instead, up to a cap. The absorption fades a while after it last grew.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxWardByLevel` | `4, 6, 8` | Most absorption the ward holds at levels 1, 2 and 3. |
| `wardTicks` | `200` | Ticks the ward lasts after it last grew. |
| `quietTicks` | `60` | Ticks after the ward grows in which further growth plays no new cue. |

## Stealth {#stealth .pt-4 .pt-md-0}

TragOul leading Stealth makes the **Silent Bloodbinder**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#seaborne "Tidal Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#swords "Bladed Bloodbinder")

### False Corpse

<div class="adapt-demo">
<video aria-label="First-person demonstration of False Corpse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/1-false-corpse.50fae541752b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of False Corpse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/1-false-corpse.21b7272e2e6c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Last Rites](/adapt/32-skill-tragoul#last-rites-tragoul-last-rites).

Passive: when Deathless saves you from a killing blow (leaving you at half a heart instead of dying), a decoy (a copy of you) appears where you fell and the mobs that were hunting you attack it instead. You stay invisible until you hit something, or for a while at most.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `60, 100, 140` | Ticks the decoy holds the hunters at levels 1, 2 and 3. |
| `pullRadius` | `16` | Blocks around the decoy in which mobs turn on it. |
| `invisibleCapTicks` | `400` | Longest the invisibility lasts if you never strike, in ticks. |

### Quiet Servants

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Servants" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/2-quiet-servants.f04a1d40c353-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your skeletal servants make no sound, and the first hit each one lands on a mob that is not targeting it is a sneak attack that deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.65, 0.8` | Share of Assassinate's bonus a first hit carries at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Grave Shroud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/3-grave-shroud.8ef03ce47605-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/3-grave-shroud.d8ba4b783246-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3. Requires [Corpse Explosion](/adapt/32-skill-tragoul#corpse-explosion-tragoul-corpse-explosion).

Passive: each mob you kill leaves a small smoke cloud on its body for a few seconds, alongside Plague Nova's blood nova. While you stand in the cloud you are invisible, and mobs hunting you lose track of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudTicksByLevel` | `20, 40, 60` | Ticks the smoke cloud lasts at levels 1, 2 and 3. |
| `radius` | `2.5` | Blocks from the corpse that count as inside the cloud. |
| `shakeRadius` | `16` | Blocks around you in which hunting mobs lose you while you stand in the cloud. |

## Swords {#swords .pt-4 .pt-md-0}

TragOul leading Swords makes the **Bladed Bloodbinder**. [Swap lead to Swords](/adapt/mutation-abilities/swords#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#stealth "Silent Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#taming "Wild Bloodbinder")

### Blood Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-swords/1-blood-lance.619a9e747082-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s. Requires [Corpse Lances](/adapt/32-skill-tragoul#corpse-lances-tragoul-lance).

Passive: when you kill a mob while holding a sword, an extra Plague Nova lance (a seeking bolt) flies from its body at the nearest other target. A target it hurts but does not kill bleeds (takes damage over time) and is poisoned. From level 2, its kills count toward your Heirloom Edge sword's damage bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `0.75, 0.9, 1` | Length of the bleed and poison the lance carries, as a share of your sword's own, at levels 1, 2 and 3. |
| `bleedPerPulse` | `0.5` | Damage each bleed pulse of the lance deals. |
| `poisonAmplifier` | `1` | Amplifier of the poison the lance carries; 0 is Poison I. |
| `heirloomLevel` | `2` | Lowest level at which a lance kill banks an extra Heirloom Edge kill on your held sword. |

### Armed Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Armed Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-swords/2-armed-servant.f26ccf5cfacd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click with bones to raise a skeletal servant while you hold a sword in your off hand. The servant fights in melee with a copy of that sword, enchantments included, at reduced damage that rises with level. Your own sword is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.7, 0.85, 1` | Share of the sword's hit the servant deals at levels 1, 2 and 3. |

### Shared Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-swords/3-shared-wound.ec511f037812-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-swords/3-shared-wound.c77da60ba1b9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Globe of Pain splits one of your sword hits onto nearby mobs (each takes a share of the hit), a few of those mobs also start to bleed with Witherblade's bleed (damage every quarter second for a few seconds).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `2, 3, 5` | Most sharing mobs that bleed, at levels 1, 2 and 3. |

## Taming {#taming .pt-4 .pt-md-0}

TragOul leading Taming makes the **Wild Bloodbinder**. [Swap lead to Taming](/adapt/mutation-abilities/taming#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#swords "Bladed Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#unarmed "Iron-Fisted Bloodbinder")

### Shared Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/1-shared-siphon.67330d90764c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/1-shared-siphon.07935df39ee7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Soul Siphon](/adapt/32-skill-tragoul#soul-siphon-tragoul-soul-siphon).

Passive: when Crimson Tide's healing (health you drain from attackers and a share of the damage you deal) would go past your full health, your most hurt pet nearby is healed by a share of the spare amount.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the spare healing the pet gets at levels 1, 2 and 3. |
| `reachByLevel` | `10, 15, 20` | Blocks around you a pet can be to share the healing, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a pet is healed in which further healing plays no new cue. |

### Bone Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/2-bone-treats.34141584e7b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/2-bone-treats.dacf49c7a7a2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: each time Deathless spends a bone to soak up part of a hit (one bone per heavy hit), your nearest hurt wolf heals some health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health the wolf gets back at levels 1, 2 and 3. |
| `reach` | `16` | Blocks around you a wolf can be to get the bone. |

### Pain Shared Out

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Shared Out" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/3-pain-shared-out.848a7da9245f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pain Shared Out" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/3-pain-shared-out.9c4f32f46986-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Passive: when you hit a target in melee, up to a few mobs your pets bit in the last few seconds take the same damage as your target, as long as they are within range of you. It works like Globe of Pain's split but reaches wherever your pets are fighting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | Blocks from you within which pet-bitten mobs share your hit, at levels 1, 2 and 3. |
| `maxTargets` | `4` | Most pet-bitten mobs one hit is split onto. |
| `biteMemoryMillis` | `5000` | How long a mob counts as bitten after a pet's bite, in milliseconds. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

TragOul leading Unarmed makes the **Iron-Fisted Bloodbinder**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#taming "Wild Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/unarmed#agility "Fleet Brawler")

### Blood Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/1-blood-knuckles.450447dd9b5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/1-blood-knuckles.ec4b8957a41c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s.

Passive: each hit you land without a melee weapon on a hostile mob or player adds a streak stack and heals you a little per stack, up to a limit each second. Stacks reset after a few seconds without a hit. An Unbroken Combo finisher (sneak and punch at full combo stacks) also heals you for a share of its damage.

| Key | Default | What it does |
|---|---|---|
| `siphonPerStackAtFirstLevel` | `0.2` | Health siphoned per streak stack on each bare-hand hit at level 1. |
| `siphonPerStackAtTopLevel` | `0.4` | Health siphoned per streak stack on each bare-hand hit at the top level. |
| `siphonCapPerSecondAtFirstLevel` | `5` | Most health siphoned per second at level 1; Crimson Tide's cap. |
| `siphonCapPerSecondAtTopLevel` | `9` | Most health siphoned per second at the top level; Crimson Tide's cap. |
| `maxStacks` | `8` | Most streak stacks. |
| `streakWindowMillis` | `3000` | Time a streak survives without a bare-hand hit, in milliseconds. |
| `finisherHealShare` | `0.5` | Share of a finisher's damage healed back. |
| `finisherCooldownMillis` | `8000` | Time between finisher heals, in milliseconds; Unbroken Combo's finisher cooldown. |

### Fist Lances

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fist Lances" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/2-fist-lances.ed5692b1bde5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fist Lances" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/2-fist-lances.bc979f715bc0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 5 s. Requires [Corpse Lances](/adapt/32-skill-tragoul#corpse-lances-tragoul-lance) and [Unbroken Combo](/adapt/upgrades/unarmed#unbroken-combo-upgraded-unarmed-unbroken-combo).

Passive: when you kill a mob with no melee weapon in hand during a combo (stacks built by hits landed without a weapon), an extra Plague Nova lance (a seeking bolt) flies from its body at the nearest other target. It deals extra damage for each combo stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.75, 1, 1.25` | Lance damage added for each Combo Chain stack at levels 1, 2 and 3. |
| `comboWindowMillis` | `3000` | How recent your last combo hit must be for the stacks to count, in milliseconds. |

### Marrow Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/3-marrow-jab.9d7a4a36d30e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/3-marrow-jab.9ec5647fe546-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Marrow Armor](/adapt/32-skill-tragoul#marrow-armor-tragoul-marrow-armor).

Passive: each time Deathless spends a bone to soak up part of a hit (one bone per heavy hit), your next punch with an empty main hand within a few seconds deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `3, 4, 6` | Damage added to the loaded punch at levels 1, 2 and 3. |
| `loadedMillis` | `10000` | How long a loaded punch waits for you, in milliseconds. |

## Fuel

An upgrade that overcharges with TragOul's Fuel takes 1 heart of your own health. The settings are in `adaptations/adapt/tragoul/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `health` | `2` | Health taken per use. |

## See also

[← Taming](/adapt/mutation-abilities/taming) · [All mutations](/adapt/mutation-abilities) · [Unarmed →](/adapt/mutation-abilities/unarmed)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [TragOul upgrades](/adapt/upgrades/tragoul). Skill: [TragOul](/adapt/32-skill-tragoul).
