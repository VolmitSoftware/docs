---
title: "Mutation Abilities - Stealth"
description: "The abilities of every mutation Stealth leads"
published: true
date: 2026-12-15T18:53:11.109Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Seaborne](/adapt/mutation-abilities/seaborne) · [All mutations](/adapt/mutation-abilities) · [Swords →](/adapt/mutation-abilities/swords)

Choose a partner below to see the three abilities you get when **Stealth** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/stealth/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/stealth/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Stealth leading Agility makes the **Fleet Shade**. [Swap lead to Agility](/adapt/mutation-abilities/agility#stealth)

[← Iron-Fisted Tidecaller](/adapt/mutation-abilities/seaborne#unarmed) · [All mutations](/adapt/mutation-abilities) · [Stonewrought Shade →](/adapt/mutation-abilities/stealth#architect)

### Clinging Shadow

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Clinging Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/1-clinging-shadow.77fe9c1e2d92-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: while you sneak in midair beside a wall, as when clinging with Skyrunner, you turn invisible and mobs cannot target you unless one watches you from close range. Letting go leaves a decoy (a copy of you that nearby mobs attack instead) on the wall for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenBeyondByLevel` | `6, 4, 2` | Only a mob watching from within this many blocks sees you while you cling, at levels 1, 2 and 3. |
| `decoyTicks` | `80` | How long the clinging decoy stands, in ticks. |
| `decoyAggroRadius` | `12` | Reach in blocks the clinging decoy pulls mobs from. |
| `checkMillis` | `250` | Time between two checks for close watchers while you cling, in milliseconds. |

### Running Snatch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/2-running-snatch.cec16706a392-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: once you have sprinted for a few seconds without stopping, drops near you fly into your inventory as you run, the way Item Snatch pulls them while you sneak.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `2, 3, 4` | Reach in blocks drops are pulled from at levels 1, 2 and 3. |
| `itemsByLevel` | `8, 16, 32` | Most drops pulled on each pulse at levels 1, 2 and 3. |
| `windUpMillis` | `2000` | How long a sprint must last before Wind Up is full, in milliseconds. |
| `pulseMillis` | `250` | Time between two pulls while you sprint, in milliseconds. |

### Pounce Strike

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Pounce Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-agility/3-pounce-strike.ea188204edc8-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Passive: with Death Mark, a melee hit on a mob that cannot see you, landed right after an air dash or a wall release, kills it outright. This works even if its max health is above Death Mark's cap (the most health a mob can have for Death Mark to kill it), up to a raised cap. Players and bosses never die this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capScaleByLevel` | `1.25, 1.5, 1.75` | How far past Death Mark's health cap a pounce can kill, at levels 1, 2 and 3, as a multiple of the cap. |
| `windowMillis` | `1000` | How long after a dash or wall release the hit must land, in milliseconds. |
| `dashStep` | `0.55` | Horizontal blocks per move, while airborne, that count as an air dash. |

## Architect

Stealth leading Architect makes the **Stonewrought Shade**. [Swap lead to Architect](/adapt/mutation-abilities/architect#stealth)

[← Fleet Shade](/adapt/mutation-abilities/stealth#agility) · [All mutations](/adapt/mutation-abilities) · [Cleaving Shade →](/adapt/mutation-abilities/stealth#axes)

### Smoke Blind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Blind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/1-smoke-blind.290198e20694-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Press sneak with gunpowder in either hand to throw a smoke cloud where you look, using one gunpowder: it blinds everything inside and hides players in it from mobs. A ring of tinted glass also rises around the cloud for a few seconds, blocking sight into it, and drops nothing if broken.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heightByLevel` | `2, 2, 3` | Height of the glass ring in blocks at levels 1, 2 and 3. |
| `lastMillisByLevel` | `3000, 5000, 8000` | How long the ring stands at levels 1, 2 and 3, in milliseconds. |
| `maxBlocks` | `96` | Most glass blocks one ring places. |

### Lifted Traps

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lifted Traps" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/2-lifted-traps.5afa9a730f00-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak, breaking a tripwire, pressure plate or empty trapped chest takes it as an item without triggering it, and a sculk sensor or sculk shrieker too when your tool has Silk Touch. Only a few traps count until you stand up and sneak again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `trapsPerSneakByLevel` | `2, 4, 6` | Traps you can lift per sneak at levels 1, 2 and 3. |

### Safe House

<div class="adapt-demo">
<video aria-label="First-person demonstration of Safe House" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-architect/3-safe-house.c255a742852c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen) under a roof a player built, a second layer of bonus armor builds beside Umbral Form's, at a share of its rate and size. The next hit you take breaks both layers.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillByLevel` | `1.5, 2, 2.5` | Ghost's Armor refill under your roof at levels 1, 2 and 3, as a multiple of its usual rate. |
| `roofReach` | `6` | Blocks over your head searched for the roof. |

## Axes

Stealth leading Axes makes the **Cleaving Shade**. [Swap lead to Axes](/adapt/mutation-abilities/axes#stealth)

[← Stonewrought Shade](/adapt/mutation-abilities/stealth#architect) · [All mutations](/adapt/mutation-abilities) · [Shielded Shade →](/adapt/mutation-abilities/stealth#blocking)

### Ambush Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/1-ambush-cleave.00b5cbe74ff8-pov.webm" muted loop playsinline controls preload="none"></video>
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

### Armed Decoy

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Armed Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/2-armed-decoy.28f9081c5385-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s, 1.5 s, 1 s at levels 1, 2 and 3.

Passive: while you hold an axe, each mob that strikes your decoy (the copy of you Phantom Decoy leaves) takes a hit back for a share of your attack damage and gets shred stacks, which lower its armor and armor toughness for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 1500, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sunderStacksByLevel` | `1, 2, 3` | Sunder stacks put on the hunter at levels 1, 2 and 3. |
| `cleaveShare` | `0.5` | Share of your attack damage the Cleave hit back deals. |
| `shredPerStack` | `2` | Armor points removed per Sunder stack. |
| `toughnessShredRatio` | `0.5` | Share of each stack's armor shred also taken from armor toughness. |
| `sunderTicks` | `120` | How long the Sunder stacks last, in ticks. |

### Quiet Woodcutter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Woodcutter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-axes/3-quiet-woodcutter.0ae96aeade2d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen), chopping logs with an axe does not reveal you, and mobs near you that were hunting you lose track of you. Only a few logs count until you stand up and sneak again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsByLevel` | `4, 8, 16` | Logs you can chop per meld at levels 1, 2 and 3. |
| `hushRadius` | `16` | Reach in blocks of the mobs the falling wood does not alert. |

## Blocking

Stealth leading Blocking makes the **Shielded Shade**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#stealth)

[← Cleaving Shade](/adapt/mutation-abilities/stealth#axes) · [All mutations](/adapt/mutation-abilities) · [Distilled Shade →](/adapt/mutation-abilities/stealth#brewing)

### Shielded Decoy

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Shielded Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/1-shielded-decoy.3bd7a69c6838-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a mob shoots your decoy (the copy of you Phantom Decoy leaves), the arrow is stopped and the shooter takes its damage, a few arrows per decoy. Melee hits on the decoy build counter stacks, and your next melee hit within a few seconds spends them all for extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reflectsByLevel` | `1, 2, 3` | Arrows each decoy sends back at levels 1, 2 and 3. |
| `hitsPerStackByLevel` | `2, 1, 1` | Melee hits on the decoy per counter stack at levels 1, 2 and 3. |
| `maxStacksByLevel` | `3, 4, 5` | Most counter stacks held at levels 1, 2 and 3. |
| `damagePerStack` | `1.5` | Extra damage per stack on your next melee hit. |
| `stackMillis` | `10000` | How long stacks wait for your next hit, in milliseconds. |
| `maxRememberedDecoys` | `1024` | Decoys remembered for their reflect count before the record is cleared. |

### Smoke Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/2-smoke-wall.84912812ba57-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Press sneak with gunpowder in either hand to throw a smoke cloud where you look, using one gunpowder: it blinds everything inside and hides players in it from mobs. While the cloud lasts, any projectile that passes through it deals much less damage to what it hits, your own included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.5, 0.7, 0.9` | Share of projectile damage the smoke takes away at levels 1, 2 and 3. |
| `maxWalls` | `64` | Most smoke walls standing at once across the server. |

### Vanish Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanish Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-blocking/3-vanish-guard.482528873c0a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen), the next hit a mob or player lands on you is blocked completely, with or without a shield. The block ends your invisibility.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `parryShare` | `1` | Share of the hit the parry turns aside. |

## Brewing

Stealth leading Brewing makes the **Distilled Shade**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#stealth)

[← Shielded Shade](/adapt/mutation-abilities/stealth#blocking) · [All mutations](/adapt/mutation-abilities) · [Timeless Shade →](/adapt/mutation-abilities/stealth#chronos)

### Coated Ambush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Ambush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/1-coated-ambush.69d4e2dc892e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: with a potion that has a harmful effect in your off hand, a melee hit on a target that cannot see you (you sneak while it looks away, or you are invisible) uses up the potion. The target gets its harmful effects for longer than the potion would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationScaleByLevel` | `1.5, 2, 3` | How many times the potion's duration the target gets at levels 1, 2 and 3. |

### Laced Smoke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laced Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/2-laced-smoke.45906dd9ccdf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Press sneak with gunpowder in one hand and a lingering potion in the other to throw a smoke cloud where you look: it blinds everything inside and hides players in it from mobs. The potion is used up, and every mob in the cloud gets its effects for a share of their time. Players never do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationShareByLevel` | `0.4, 0.6, 0.8` | Share of the potion's duration the mobs in the cloud get at levels 1, 2 and 3. |
| `maxTargets` | `32` | Most creatures dosed on each pulse. |

### Umbral Refill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Umbral Refill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-brewing/3-umbral-refill.0d826fa0dd52-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each kill you make while sneaking adds a few seconds to each beneficial effect a potion gave you, whether you drank it, were splashed or stood in its cloud. An effect never runs longer than the potion first gave it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillMillisByLevel` | `5000, 8000, 12000` | Time added to each good potion effect per crouched kill at levels 1, 2 and 3, in milliseconds. |

## Chronos

Stealth leading Chronos makes the **Timeless Shade**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#stealth)

[← Distilled Shade](/adapt/mutation-abilities/stealth#brewing) · [All mutations](/adapt/mutation-abilities) · [Forged Shade →](/adapt/mutation-abilities/stealth#crafting)

### Still Shadows

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Shadows" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/1-still-shadows.d1d27a4219d5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen), mobs near you get Slowness. At level 3, projectiles that come near you also stop and hang in the air until you stand up or are revealed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Reach in blocks of the slowing aura at levels 1, 2 and 3. |
| `slownessAmplifierByLevel` | `0, 1, 2` | Slowness amplifier at levels 1, 2 and 3; each step slows by 15%. |
| `projectilesFromLevel` | `3` | Level from which projectiles near you hang in the air. |
| `slownessTicks` | `30` | How long each slowness pulse lasts, in ticks. |
| `pulseMillis` | `1000` | Time between two aura pulses, in milliseconds. |
| `maxEntities` | `32` | Most entities checked on each pulse. |
| `maxProjectiles` | `16` | Most projectiles held at once. |

### Retracing Decoy

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Retracing Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/2-retracing-decoy.e3f8aa6a2b79-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each decoy you leave with Phantom Decoy (a copy of you that nearby mobs attack instead of you) walks back along the path you took over the last few seconds, leading the mobs chasing it away from you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replayMillisByLevel` | `2000, 3000, 4000` | How much of your recent path the decoy replays at levels 1, 2 and 3, in milliseconds. |
| `sampleMillis` | `250` | Time between two recorded points of your path, in milliseconds. |
| `stepTicks` | `5` | Ticks the decoy spends on each recorded point. |

### Felt Before

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felt Before" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-chronos/3-felt-before.bb8f8b45eb47-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a hit breaks Umbral Form's armor layer (bonus armor it builds while you sneak unseen), your next few hits of that same damage type, such as arrows or falling, deal less damage to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `2, 3, 4` | Hits of the same kind reduced after the break at levels 1, 2 and 3. |
| `reduction` | `0.3` | Share of each felt hit taken away, as Deja Vu reduces. |

## Crafting

Stealth leading Crafting makes the **Forged Shade**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#stealth)

[← Timeless Shade](/adapt/mutation-abilities/stealth#chronos) · [All mutations](/adapt/mutation-abilities) · [Wayfaring Shade →](/adapt/mutation-abilities/stealth#discovery)

### Quiet Disassembly

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Disassembly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/1-quiet-disassembly.1a4b440c9667-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a melee hit on a mob that cannot see you (you sneak while it looks away, or you are invisible) has a chance to take apart the sword, axe or crossbow it holds. The mob loses the weapon, and part of the materials it is made from go into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance an unseen hit takes the weapon apart at levels 1, 2 and 3. |
| `yieldByLevel` | `0.25, 0.4, 0.5` | Share of the weapon's materials you get at levels 1, 2 and 3. |

### Snatch and Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snatch and Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/2-snatch-and-pack.e9ac0713e75f-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Stolen Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-crafting/3-stolen-pattern.0f1b040dcae1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a melee hit on a pillager, vindicator or piglin that cannot see you (you sneak while it looks away, or you are invisible) may copy the pattern of the sword, axe or crossbow it holds. The next time you craft that weapon, part of its materials come back to you. Patterns are lost when you log out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.3, 0.4` | Chance an unseen hit lifts the pattern at levels 1, 2 and 3. |
| `savedByLevel` | `0.25, 0.35, 0.5` | Share of the weapon's ingredients given back on the next craft at levels 1, 2 and 3. |

## Discovery

Stealth leading Discovery makes the **Wayfaring Shade**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#stealth)

[← Forged Shade](/adapt/mutation-abilities/stealth#crafting) · [All mutations](/adapt/mutation-abilities) · [Runic Shade →](/adapt/mutation-abilities/stealth#enchanting)

### Shadow Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/1-shadow-survey.450bf861ce95-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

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
<video aria-label="First-person demonstration of Relic Pilfer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/2-relic-pilfer.33bab76dd8d0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your first melee hit on each mob that cannot see you (you sneak while it looks away, or you are invisible) has a small chance to steal a relic: a pottery sherd, an armor trim template or a mob head. With Explorer's Luck you can appraise relics for skill XP.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Chance an unseen hit lifts a relic at levels 1, 2 and 3. |

### Stone Ghost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-discovery/3-stone-ghost.34b217b3b955-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Umbral Form keeps you invisible (it turns you invisible while you sneak unseen) and you stand on stone underground, a second layer of bonus armor builds beside Umbral Form's, at a share of its rate and size. The next hit you take breaks both layers.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.2, 0.35, 0.5` | How much faster Ghost's Armor refills underground at levels 1, 2 and 3. |
| `stoneHardness` | `1.5` | Least hardness of the block underfoot that counts as stone. |
| `ceilingReach` | `4` | Blocks over your head searched for a stone ceiling. |

## Enchanting

Stealth leading Enchanting makes the **Runic Shade**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#stealth)

[← Wayfaring Shade](/adapt/mutation-abilities/stealth#discovery) · [All mutations](/adapt/mutation-abilities) · [Earthen Shade →](/adapt/mutation-abilities/stealth#excavation)

### Lifted Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lifted Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/1-lifted-enchant.08f94434aa7a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: a melee hit on a mob that cannot see you (you sneak while it looks away, or you are invisible) takes the highest enchantment off its gear and gives it to you on an enchanted book. Each mob loses one enchantment at most, and at level 1 the book is one level lower. Gear the mob picked up off the ground, such as a dropped player item, is left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelsLostByLevel` | `1, 0, 0` | Enchantment levels lost on the way to the book at levels 1, 2 and 3. |

### Thorny Double

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Thorny Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/2-thorny-double.e89622b54dc6-ingame.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Enchanted Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-enchanting/3-enchanted-snatch.e7be965ee1c5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak, enchanted gear and enchanted books near you fly into your inventory, from farther away than Item Snatch reaches for other drops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `2, 3, 4` | Blocks added to Item Snatch's reach for enchanted items at levels 1, 2 and 3. |
| `snatchReach` | `3` | Item Snatch's own reach the bonus adds to, in blocks. |
| `maxItems` | `16` | Most enchanted drops pulled on each pulse. |
| `pulseMillis` | `200` | Time between two pulls while you sneak, in milliseconds. |

## Excavation

Stealth leading Excavation makes the **Earthen Shade**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#stealth)

[← Runic Shade](/adapt/mutation-abilities/stealth#enchanting) · [All mutations](/adapt/mutation-abilities) · [Clockwork Shade →](/adapt/mutation-abilities/stealth#golemancy)

### Dust Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dust Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/1-dust-cloud.821663f5029e-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Mound Decoy with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy.1d0170a6ec66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mound Decoy with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy.7a46d39bc37e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<details class="col-12 col-md-6 mx-0 pa-0">
<summary class="ma-0">Watch in plain Minecraft</summary>
<div class="d-flex">
<div class="adapt-demo ma-0 flex-grow-1">
<video aria-label="Third-person demonstration of Mound Decoy in plain Minecraft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-plain.c9a31bd2770b-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>
</div>
</details>

<details class="col-12 col-md-6 mx-0 pa-0">
<summary class="ma-0">Watch with the resource pack only</summary>
<div class="d-flex">
<div class="adapt-demo ma-0 flex-grow-1">
<video aria-label="Third-person demonstration of Mound Decoy with the resource pack only" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-pack.d5f53853b530-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>
</div>
</details>

<details class="col-12 col-md-6 mx-0 pa-0">
<summary class="ma-0">Watch with Adapt on Metal Ultra</summary>
<div class="d-flex">
<div class="adapt-demo ma-0 flex-grow-1">
<video aria-label="Third-person demonstration of Mound Decoy with the Adapt client and Metal Ultra" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/2-mound-decoy-metal.b9e1c9b180dc-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>
</div>
</details>

Second slot. No cooldown.

Passive: when you leave a decoy with Phantom Decoy (a copy of you that nearby mobs attack instead of you) while holding dirt, sand, gravel or another soft ground block in your main hand, one block is used up and the decoy stands longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeByLevel` | `1.5, 2, 2.5` | How many times Phantom Decoy's lifetime a packed decoy stands, at levels 1, 2 and 3. |

### Sounding Steps

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sounding Steps" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-excavation/3-sounding-steps.32adb7da00bb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak, ore blocks around you get an outline only you can see, through walls, renewed every few seconds while you stay crouched.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Reach in blocks of the ore outlines at levels 1, 2 and 3. |
| `maxMarkers` | `24` | Most ore blocks outlined per scan. |
| `markerTicks` | `50` | How long an ore outline lasts, in ticks. |
| `pulseMillis` | `2000` | Time between two scans while you sneak, in milliseconds. |

## Golemancy

Stealth leading Golemancy makes the **Clockwork Shade**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#stealth)

[← Earthen Shade](/adapt/mutation-abilities/stealth#excavation) · [All mutations](/adapt/mutation-abilities) · [Verdant Shade →](/adapt/mutation-abilities/stealth#herbalism)

### Golem Double

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Golem Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/1-golem-double.07d83740b848-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you leave a decoy with Phantom Decoy while one of your golems is nearby, the golem takes the decoy's place: mobs hunting you turn on it, and it takes less damage for a few seconds. While it stands in for you, press swap hands to trade places with it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.25, 0.4, 0.5` | Share of damage the wrapped golem is spared at levels 1, 2 and 3. |
| `wrapMillisByLevel` | `3000, 4000, 5000` | How long the golem stays wrapped at levels 1, 2 and 3, in milliseconds. |
| `golemRadius` | `16` | Reach in blocks searched for your golem. |
| `aggroRadius` | `12` | Reach in blocks of the hunters sent at the golem. |

### Overflow Snatch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overflow Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/2-overflow-snatch.4d77703b7371-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak with your inventory and hotbar full, drops near you are sent to your nearest Gatherer golem (a golem with a Gatherer Core, which collects items and carries them home) instead of staying on the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `8, 16, 32` | Reach in blocks of the Gatherer golem the drops go to at levels 1, 2 and 3. |
| `snatchReach` | `3` | Item Snatch's reach for the drops, in blocks. |
| `maxItems` | `16` | Most drops sent on each pulse. |
| `pulseMillis` | `250` | Time between two sends while you sneak, in milliseconds. |

### Flanking Assassin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flanking Assassin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-golemancy/3-flanking-assassin.d6b1b46e37bb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Death Mark, once a mob has been fighting one of your golems for a moment, your melee hits on it count as unseen for Death Mark (an unseen hit kills a mob under a health cap outright, or robs it), even while it faces you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `unawareMillisByLevel` | `1500, 1000, 500` | How long a creature must fight your golem before it counts as unaware, at levels 1, 2 and 3, in milliseconds. |
| `openingMillis` | `500` | How long the opening stays for the hit that set it, in milliseconds. |
| `maxTracked` | `4096` | Creatures tracked at once before the record is cleared. |

## Herbalism

Stealth leading Herbalism makes the **Verdant Shade**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#stealth)

[← Clockwork Shade](/adapt/mutation-abilities/stealth#golemancy) · [All mutations](/adapt/mutation-abilities) · [Feral Shade →](/adapt/mutation-abilities/stealth#hunter)

### Hedge Hide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hedge Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/1-hedge-hide.b26bbdc54a35-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak in tall grass, crops or flowers, you turn invisible and mobs cannot target you unless one watches you from close range. From level 2, crop drops near you fly into your inventory, and seeds, carrots and potatoes among them are planted on empty farmland beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `concealedBeyondByLevel` | `6, 4, 2` | Only a mob watching from within this many blocks sees you while you sneak in plants, at levels 1, 2 and 3. |
| `snatchFromLevel` | `2` | Level from which the cover pulls crop drops and sows their seeds. |
| `snatchRange` | `4` | Reach in blocks crop drops are pulled from. |
| `maxItemsPerPulse` | `8` | Most drops pulled each pulse. |
| `sowReach` | `2` | Reach in blocks searched for empty farmland to sow on. |
| `pulseMillis` | `500` | Time between two cover pulses while you sneak in plants, in milliseconds. |

### Scarecrow Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scarecrow Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-scarecrow-decoy.295d80e5706e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Scarecrow Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/2-scarecrow-decoy.f3e6c075aae2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a decoy you leave with Phantom Decoy while standing on farmland stands longer, and while it stands, crops on farmland around it grow a stage now and then.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeByLevel` | `1.5, 1.75, 2` | How many times Phantom Decoy's lifetime the decoy stands on farmland, at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 3, 4` | Radius in blocks of the growth pulses at levels 1, 2 and 3. |
| `pulseTicks` | `20` | Ticks between two growth pulses. |
| `growChance` | `0.2` | Chance that each crop in range grows one stage on a pulse. |

### Hidden Forage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidden Forage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-herbalism/3-hidden-forage.4a1f6ba42cb3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each kill you make while sneaking in tall grass, crops or flowers fills your food bar by a few hunger points and some saturation.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodByLevel` | `2, 3, 4` | Extra hunger and saturation per crouched kill among plants at levels 1, 2 and 3. |

## Hunter

Stealth leading Hunter makes the **Feral Shade**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#stealth)

[← Verdant Shade](/adapt/mutation-abilities/stealth#herbalism) · [All mutations](/adapt/mutation-abilities) · [Kinetic Shade →](/adapt/mutation-abilities/stealth#kinetics)

### Stalker's Ramp

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stalker's Ramp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/1-stalkers-ramp.8ecf3ebba331-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a melee hit on a target that cannot see you (you sneak while it looks away, or you are invisible) starts the ramp of Apex Predator, which stands in for Predator Focus, on it already part way up and makes it glow for a few seconds. Further hits climb that same ramp as Apex Predator does. Without Apex Predator there is no ramp to start.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `startShareByLevel` | `0.5, 0.75, 1` | Share of Apex Predator's full ramp an ambush starts at, at levels 1, 2 and 3. |
| `trailTicks` | `200` | How long the blood trail marks the target, in ticks. |

### Decoy Instinct

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Decoy Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/2-decoy-instinct.e0a8bfaeb037-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each decoy you leave with Phantom Decoy is a copy of you that mobs attack instead of you. With Blood Frenzy, the first time a mob strikes each one, you get a share of Blood Frenzy's attack damage bonus for a moment, as if the hit had landed on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthShareByLevel` | `0.5, 0.75, 1` | Share of Hunter's Strength damage bonus given at levels 1, 2 and 3. |
| `ticksPerHunterLevel` | `25` | Strength time per Hunter's Strength level, in ticks, as Hunter's Strength gives. |
| `maxRememberedDecoys` | `1024` | Decoys remembered as already struck before the record is cleared. |

### Snare Ambush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Ambush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-hunter/3-snare-ambush.cf44b1a87580-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your first melee hit on a mob rooted by a Stalker's Trail snare (a trap that stops a mob in place) deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierShareByLevel` | `0.75, 0.9, 1` | Share of Assassinate's multiplier the first hit gets at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2` | Assassinate's damage multiplier the opener borrows. |
| `maxRemembered` | `4096` | Attacker and mob pairs remembered as opened before the record is cleared. |

## Kinetics

Stealth leading Kinetics makes the **Kinetic Shade**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#stealth)

[← Feral Shade](/adapt/mutation-abilities/stealth#hunter) · [All mutations](/adapt/mutation-abilities) · [Infernal Shade →](/adapt/mutation-abilities/stealth#nether)

### Low Glide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Low Glide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/1-low-glide.00df4d9c12e6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak right out of a sprint to keep sliding at a share of your sprint speed, instead of Surface Skate braking you to a halt. From level 2 you also turn invisible for a moment while you stay crouched in the slide, so mobs cannot target you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptSpeedByLevel` | `0.5, 0.75, 1` | Share of the skate speed kept when you drop into a crouch at levels 1, 2 and 3. |
| `hiddenFromLevel` | `2` | Level from which the crouched slide veils you. |
| `slideMillis` | `1500` | How long a crouched slide lasts for hiding, in milliseconds. |
| `sprintMemoryMillis` | `250` | How recent the last sprint step must be when you crouch, in milliseconds. |

### Pinned Pockets

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pinned Pockets" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/2-pinned-pockets.b672a7251da9-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Grounded Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-kinetics/3-grounded-ghost.3863eca1483e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Umbral Form's armor layer (bonus armor it builds while you sneak unseen) is full, you resist knockback. The resistance goes as soon as the layer is no longer full.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `resistanceByLevel` | `0.3, 0.5, 0.7` | Knockback resistance while the layer is full at levels 1, 2 and 3; 1 stops all knockback. |
| `checkMillis` | `250` | Time between two checks of the layer, in milliseconds. |

## Nether

Stealth leading Nether makes the **Infernal Shade**. [Swap lead to Nether](/adapt/mutation-abilities/nether#stealth)

[← Kinetic Shade](/adapt/mutation-abilities/stealth#kinetics) · [All mutations](/adapt/mutation-abilities) · [Deep Shade →](/adapt/mutation-abilities/stealth#pickaxes)

### Ember Pellet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Pellet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/1-ember-pellet.35fbff746d63-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Press sneak with gunpowder in either hand to throw a smoke cloud where you look, using one gunpowder: it blinds everything inside and hides players in it from mobs. In the Nether, or near fire or lava, the cloud also sets mobs inside on fire and gives you Fire Resistance while you stand in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireMillisByLevel` | `1000, 2000, 3000` | Burn time put on mobs in the cloud at levels 1, 2 and 3, in milliseconds. |
| `fireResistanceMillisByLevel` | `3000, 4000, 5000` | Fire Resistance you get in the cloud at levels 1, 2 and 3, in milliseconds. |
| `fireReach` | `2` | Reach in blocks around the cloud searched for fire or lava outside the Nether. |
| `maxTargets` | `32` | Most creatures affected on each pulse. |

### Lava Snatch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/2-lava-snatch.8a1d14165760-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak, drops near you that sit in lava or fire, or are already burning, fly into your inventory before they burn up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `2, 3, 4` | Reach in blocks over lava and fire at levels 1, 2 and 3. |
| `maxItems` | `16` | Most drops saved on each pulse. |
| `pulseMillis` | `150` | Time between two pulls while you sneak, in milliseconds. |

### Crouched Ember

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crouched Ember" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-nether/3-crouched-ember.5990ab33de1a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each mob or player you kill while sneaking gives you Fire Resistance for a few seconds. Kills made by your golems do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireResistanceMillisByLevel` | `5000, 10000, 15000` | Fire Resistance given per crouched kill at levels 1, 2 and 3, in milliseconds. |

## Pickaxes

Stealth leading Pickaxes makes the **Deep Shade**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#stealth)

[← Infernal Shade](/adapt/mutation-abilities/stealth#nether) · [All mutations](/adapt/mutation-abilities) · [Far-Sighted Shade →](/adapt/mutation-abilities/stealth#ranged)

### Burglar's Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burglar's Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/1-burglars-pick.2416440e0d8a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and break a tripwire, tripwire hook or pressure plate with a pickaxe to take it as an item without triggering it. From level 2 empty trapped chests work too, and at level 3 sculk sensors and sculk shriekers when the pickaxe has Silk Touch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chestsFromLevel` | `2` | Level from which empty trapped chests are lifted too. |
| `sculkFromLevel` | `3` | Level from which sculk sensors and shriekers are lifted too, with a Silk Touch pickaxe. |

### Sneak Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sneak Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/2-sneak-rations.13457208ca12-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each ore block you break while sneaking gives you back part of a hunger point (half a drumstick), and the parts add up across ores.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodPerOreByLevel` | `0.5, 1, 1.5` | Hunger points given back per ore mined crouched at levels 1, 2 and 3; halves add up. |

### Hidey Hole

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidey Hole" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-pickaxe/3-hidey-hole.809943fbabc6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 40 s, 30 s, 20 s at levels 1, 2 and 3.

Sneak inside a one by two hole you mined yourself a short time ago, walled in on at least three sides, to turn invisible at once, so mobs cannot target you, for as long as you stay crouched in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `40000, 30000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holeMillisByLevel` | `15000, 30000, 45000` | How recently the hole must have been mined at levels 1, 2 and 3, in milliseconds. |
| `wallsNeeded` | `3` | Solid sides each of the two hole blocks needs, out of 4. |
| `maxRemembered` | `64` | Blocks you mined remembered per player. |
| `checkMillis` | `250` | Time between two hole checks while you crouch, in milliseconds. |

## Ranged

Stealth leading Ranged makes the **Far-Sighted Shade**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#stealth)

[← Deep Shade](/adapt/mutation-abilities/stealth#pickaxes) · [All mutations](/adapt/mutation-abilities) · [Rifted Shade →](/adapt/mutation-abilities/stealth#rift)

### Decoy Archer

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Decoy Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/1-decoy-archer.e1d969897951-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you carry arrows, a decoy you leave with Phantom Decoy shoots one of your arrows now and then at a mob attacking it, counted as your own shot. Arrows that hit no mob come back to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shotMillisByLevel` | `2000, 1500, 1000` | Time between the decoy's shots at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `3, 5, 8` | Most arrows the decoy shoots at levels 1, 2 and 3. |
| `range` | `16` | Reach in blocks of the mobs the decoy shoots at. |
| `arrowSpeed` | `2.5` | Arrow speed in blocks per tick. |

### Smoke Arrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Arrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/2-smoke-arrow.5aad3f16a97d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Shoot a fully drawn bow with gunpowder in your off hand, and the arrow bursts into a smoke cloud where it lands, using one gunpowder. The cloud blinds everything inside and hides players in it from mobs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sizeByLevel` | `0.5, 0.75, 1` | Size of the arrow's cloud against a thrown pellet at levels 1, 2 and 3. |
| `fullDraw` | `0.95` | Draw force that counts as a full draw, from 0 to 1. |
| `maxTrackedArrows` | `512` | Arrows in flight tracked at once before the record is cleared. |

### Hunter's Sight Line

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunter's Sight Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-ranged/3-hunters-sight-line.5440a107edcd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak and draw a bow or crossbow, mobs in the direction you aim get an outline only you can see, through walls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Reach in blocks of the outlines at levels 1, 2 and 3. |
| `coneDot` | `0.8` | How wide the aim cone is, as the lowest dot to a mob; 1 is a straight line. |
| `maxMarks` | `16` | Most mobs outlined at once. |
| `pulseMillis` | `500` | Time between two outline refreshes, in milliseconds. |

## Rift

Stealth leading Rift makes the **Rifted Shade**. [Swap lead to Rift](/adapt/mutation-abilities/rift#stealth)

[← Far-Sighted Shade](/adapt/mutation-abilities/stealth#ranged) · [All mutations](/adapt/mutation-abilities) · [Tidal Shade →](/adapt/mutation-abilities/stealth#seaborne)

### Void Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/1-void-step.c2ba717d425e-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Pearl Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/2-pearl-decoy.da7c05a6696a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw an ender pearl while your decoy (the copy of you Phantom Decoy leaves) stands, and the decoy teleports to where the pearl lands instead of you, taking the mobs chasing it along. It works once per decoy, and a pearl that lands too far from the decoy teleports you as normal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest the decoy can be sent at levels 1, 2 and 3, in blocks. |
| `keepMillis` | `1000` | How long after the landing your own pearl teleport is held back, in milliseconds. |
| `maxRememberedDecoys` | `1024` | Decoys remembered as already sent before the record is cleared. |

### Quiet Spoils

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-rift/3-quiet-spoils.b38b667defb1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a melee hit on a mob that cannot see you (you sneak while it looks away, or you are invisible) kills it, or it dies right after, a few of its drops go straight into your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dropsByLevel` | `1, 2, 3` | Drops sent to your ender chest per unseen kill at levels 1, 2 and 3. |
| `strikeMillis` | `1000` | How recent the unseen hit must be when the mob dies, in milliseconds. |
| `maxTracked` | `4096` | Struck mobs tracked at once before the record is cleared. |

## Seaborne

Stealth leading Seaborne makes the **Tidal Shade**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#stealth)

[← Rifted Shade](/adapt/mutation-abilities/stealth#rift) · [All mutations](/adapt/mutation-abilities) · [Bladed Shade →](/adapt/mutation-abilities/stealth#swords)

### Below the Surface

<div class="adapt-demo">
<video aria-label="First-person demonstration of Below the Surface" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/1-below-the-surface.1cc4855f77d4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak in water, you turn invisible and mobs near you cannot see or target you, even when they look at you. A mob watching from farther out still breaks the cover. From level 3, guardians and drowned never target you while you sneak in water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenWithinByLevel` | `8, 16, 24` | Mobs within this many blocks do not see you while you sneak in water, at levels 1, 2 and 3. |
| `watchRadius` | `24` | Farthest a watching mob can be and still see you, in blocks. |
| `aquaticFromLevel` | `3` | Level from which guardians and drowned cannot target you while you stay down. |
| `checkMillis` | `250` | Time between two checks for watchers while you stay down, in milliseconds. |

### Held Breath

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/2-held-breath.0dc7cecf77da-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each kill you make while sneaking in water gives you back some air bubbles, so you can stay under longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubblesByLevel` | `3, 5, 8` | Air bubbles given back per crouched kill underwater at levels 1, 2 and 3; a full bar is 10. |

### Bait Decoy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bait Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy.668425c75466-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bait Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-seaborne/3-bait-decoy.8cf04bc21aea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a decoy you leave with Phantom Decoy in water draws every guardian and drowned near it for a few seconds. They target the decoy instead of you, so their beams and tridents go at it while you swim past.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `3000, 5000, 8000` | How long the decoy holds the aquatic mobs at levels 1, 2 and 3, in milliseconds. |
| `drawRadius` | `24` | Reach in blocks the decoy draws guardians and drowned from. |
| `drawTicks` | `10` | Ticks between two draws. |

## Swords

Stealth leading Swords makes the **Bladed Shade**. [Swap lead to Swords](/adapt/mutation-abilities/swords#stealth)

[← Tidal Shade](/adapt/mutation-abilities/stealth#seaborne) · [All mutations](/adapt/mutation-abilities) · [Wild Shade →](/adapt/mutation-abilities/stealth#taming)

### Shadow Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/1-shadow-riposte.b6e7ef901900-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a mob or player hits you in melee while you sneak and no other mob hunts you, part of the hit is blocked and you Shadow Step behind the attacker (Phantom Decoy's teleport) with no Smoke Pellet used. With Death Mark, your next hit on it counts as unseen. It needs Shadow Step ready and has its own cooldown.

| Key | Default | What it does |
|---|---|---|
| `parryAtFirstLevel` | `0.5` | Share of the hit parried at level 1. |
| `parryAtTopLevel` | `0.7` | Share of the hit parried at the top level. |
| `huntRadius` | `16` | Reach in blocks within which a mob other than the attacker targeting you stops the riposte. |
| `cooldownMillis` | `15000` | Cooldown after a riposte, in milliseconds. |

### Decoy Blade

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Decoy Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/2-decoy-blade.d28b117beee7-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold a sword, each mob that strikes your decoy (the copy of you Phantom Decoy leaves) starts to bleed, taking damage over a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Bleed strength at levels 1, 2 and 3, as a share of the full bleed. |
| `bleedPerPulse` | `1` | Full bleed damage per pulse, before the level share. |
| `bleedMillis` | `3000` | How long the bleed lasts, in milliseconds. |

### Silent Lunge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Lunge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-swords/3-silent-lunge.e856111ff48a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a sword hit while sprinting, soon after you stop sneaking, pushes you a little farther forward, gives you extra reach for a moment and turns you invisible briefly.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `1, 1.5, 2` | Blocks of reach added to the lunge at levels 1, 2 and 3. |
| `surgePerBlock` | `0.25` | Forward push per block of extra reach. |
| `fromSneakMillis` | `1500` | How soon after leaving a sneak the lunge must start, in milliseconds. |
| `coverTicks` | `20` | How long the reach and veil last, in ticks. |

## Taming

Stealth leading Taming makes the **Wild Shade**. [Swap lead to Taming](/adapt/mutation-abilities/taming#stealth)

[← Bladed Shade](/adapt/mutation-abilities/stealth#swords) · [All mutations](/adapt/mutation-abilities) · [Sanguine Shade →](/adapt/mutation-abilities/stealth#tragoul)

### Silent Pack

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Silent Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/1-silent-pack.35741d6d32b2-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are invisible, or sneaking with no mob seeing you, mobs cannot target your pets near you. Each pet's first bite on a mob that is not targeting that pet deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRadiusByLevel` | `4, 6, 8` | Reach in blocks of the pets that share your cover at levels 1, 2 and 3. |
| `biteShareByLevel` | `0.5, 0.75, 1` | Share of Assassinate's multiplier a pet's first bite gets at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2` | Assassinate's damage multiplier the bites borrow. |
| `maxRememberedBites` | `4096` | Pet and mob pairs remembered as already bitten before the record is cleared. |

### Pack Swap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/2-pack-swap.ebe1639faa15-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

Sneak and press swap hands while you have no decoy standing to trade places with your nearest pet. The pet appears where you stood.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Reach in blocks of the pet you can swap with at levels 1, 2 and 3. |

### Den Meal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Den Meal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-taming/3-den-meal.fcde03dde0b8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each kill you make while sneaking heals every hurt pet near you by a little health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Reach in blocks for the pets healed at levels 1, 2 and 3. |
| `healByLevel` | `2, 3, 4` | Health given to each pet at levels 1, 2 and 3; 2 is one heart. |
| `maxPets` | `8` | Most pets healed per kill. |

## TragOul

Stealth leading TragOul makes the **Sanguine Shade**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#stealth)

[← Wild Shade](/adapt/mutation-abilities/stealth#taming) · [All mutations](/adapt/mutation-abilities) · [Iron-Fisted Shade →](/adapt/mutation-abilities/stealth#unarmed)

### Silent Harvest

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/1-silent-harvest.4225ac511c9e-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Umbral Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/2-umbral-blood.02ecee8b86bb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Crimson Tide, each kill you make while sneaking stores some blood in its reservoir (spare health that Trag'oul abilities costing health spend first), up to the reservoir's size.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `heartsByLevel` | `1, 1.5, 2` | Hearts of blood stored per crouched kill at levels 1, 2 and 3. |

### Plague Smoke

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Smoke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-tragoul/3-plague-smoke.051413e16a42-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Press sneak with gunpowder in either hand to throw a smoke cloud where you look, using one gunpowder: it blinds everything inside and hides players in it from mobs. The first time a mob inside has Poison or Wither, every other mob in the cloud gets the same effect for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spreadMillisByLevel` | `3000, 5000, 7000` | How long the spread effect lasts at levels 1, 2 and 3, in milliseconds. |
| `maxTargets` | `32` | Most creatures checked on each pulse. |

## Unarmed

Stealth leading Unarmed makes the **Iron-Fisted Shade**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#stealth)

[← Sanguine Shade](/adapt/mutation-abilities/stealth#tragoul) · [All mutations](/adapt/mutation-abilities) · [Fleet Duelist →](/adapt/mutation-abilities/swords#agility)

### Silent Chokehold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Chokehold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/1-silent-chokehold.75d8c449b250-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="Third-person demonstration of Swinging Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/2-swinging-decoy.5d52f8e93659-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Passive: while your main hand holds no tool, each mob that strikes your decoy (the copy of you Phantom Decoy leaves) takes a hit back for a share of your attack damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fistShareByLevel` | `0.25, 0.4, 0.5` | Share of your fist damage dealt back at levels 1, 2 and 3. |

### Quiet Recovery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/stealth-unarmed/3-quiet-recovery.7cdb7af0c32e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each melee kill you make while sneaking with an empty main hand restores some hunger and saturation and gives you a short Regeneration, as Second Wind does. It also adds a few seconds to any Invisibility you have, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `invisibilityMillisByLevel` | `2000, 3000, 4000` | Invisibility added per crouched bare hand kill at levels 1, 2 and 3, in milliseconds. |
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
