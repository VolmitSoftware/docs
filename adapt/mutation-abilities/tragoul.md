---
title: "Mutation Abilities - TragOul"
description: "The abilities of every mutation TragOul leads"
published: true
date: 2026-12-23T12:40:58.700Z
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

**Run Them Dry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run Them Dry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/1-run-them-dry.dd8d984e0483-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run Them Dry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/1-run-them-dry.5a413a68079e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bone Rebuke**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Rebuke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/3-bone-rebuke.01dc1f02a3eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Rebuke" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/3-bone-rebuke.ec0b503cbcb1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Flight Response

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flight Response" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/1-flight-response.09252d2ab4b1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Passive: a heavy hit (one big enough for Blood Pact to roll its buffs) gives you a burst of speed if you have Slipstream and bonus armor from Armor-Up, both for a few seconds. With Untouchable, every jump in the next few seconds also pushes you onward the way you move.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fillByLevel` | `0.5, 0.75, 1` | How full Wind Up speed and Armor-Up armor are set, at levels 1, 2 and 3. |
| `kipTicksByLevel` | `40, 60, 80` | How long Kip-Up works on every jump, in ticks, at levels 1, 2 and 3. |
| `minDamage` | `4` | Damage, after armor, a hit must deal; matches Blood Pact's 2 hearts. |
| `fullSpeed` | `0.3` | Speed bonus of a full Wind Up, as a multiplier of your speed. |
| `fullArmor` | `7.5` | Armor of a full Armor-Up. |
| `boostTicks` | `100` | How long the speed and armor last, in ticks. |
| `jumpVelocity` | `0.2` | Lowest upward speed that counts as a jump. |
| `kipSpeed` | `0.6` | Horizontal speed of each Kip-Up push. |

### Bleeding Path

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/2-bleeding-path.c0f425b3ce60-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Path" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/2-bleeding-path.d1390c75d244-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: once Slipstream has built up your sprint speed, sprinting leaves a trail of blood behind you for a few seconds. Hostile mobs standing on it lose health every second, and Crimson Tide heals you for a share of that damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerSecondByLevel` | `0.5, 1, 1.5` | Health a hostile mob on the trail loses each second at levels 1, 2 and 3. |
| `trailMillisByLevel` | `3000, 4000, 5000` | How long each stretch of trail lasts at levels 1, 2 and 3, in milliseconds. |
| `minimumRunBonus` | `0.15` | Run speed bonus, as a share of walking speed, from which the trail starts; about half of Wind Up's top bonus. |
| `maxPoints` | `12` | Most trail points kept per player. |
| `maxMobs` | `8` | Most mobs the trail hurts each second. |
| `quietTicks` | `60` | Ticks after the trail first bleeds a mob in which further bleeding plays no new cue. |

### Pain Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/3-pain-plating.5c255d66c7e2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Passive: each time a mob or player hits you, Crimson Tide's thorns damage also turns into bonus armor for you, building up with repeated hits to a cap. The armor fades a few seconds after the last hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorPerPointByLevel` | `1, 1.5, 2` | Armor gained per point of Thorns damage, at levels 1, 2 and 3. |
| `maxArmor` | `7.5` | Most armor the plating gives; matches a full Armor-Up. |
| `holdTicks` | `100` | Ticks the plating stays after the last Thorns hit. |

## Architect {#architect .pt-4 .pt-md-0}

TragOul leading Architect makes the **Stonewrought Bloodbinder**. [Swap lead to Architect](/adapt/mutation-abilities/architect#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#agility "Fleet Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#axes "Cleaving Bloodbinder")

**Ossuary Wall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ossuary Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/1-ossuary-wall.422d13aa7dd3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Blood Masonry**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/2-blood-masonry.3a41ea748a59-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Bone Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/1-bone-bulwark.598efbfb3086-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when Deathless spends a bone to soak up part of a hit from a mob or player a few blocks away, a short pillar of bone blocks rises halfway between you and it. The pillar vanishes after a few seconds, and breaking it drops nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wallMillisByLevel` | `3000, 4000, 6000` | How long the wall stands at levels 1, 2 and 3, in milliseconds. |
| `wallHeight` | `2` | Blocks of wall stacked at the midpoint. |
| `minimumDistance` | `3` | Closest an attacker can be, in blocks, for the wall to rise; nearer ones are already on you. |

### Seeping Pain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeping Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/2-seeping-pain.75bd7a04198b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a mob or player hits you, Crimson Tide's drain (health taken from whoever hurts you and given to you) also reaches up to a few other mobs hunting you from behind blocks placed by players, such as your walls. Its reach grows at higher levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseReach` | `6` | Blocks around you mobs are searched for before the extra reach. |
| `extraReachByLevel` | `2, 4, 6` | Blocks of reach added past your walls at levels 1, 2 and 3. |
| `maxMobs` | `4` | Most mobs drained through walls on one hit. |
| `quietTicks` | `60` | Ticks after a drain through a wall in which further drains play no new cue. |

### Bone Sentinel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/3-bone-sentinel.2d413cb8d6ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/3-bone-sentinel.6faefa680d77-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click with bones to raise a skeletal servant while you stand on a block placed by a player, and it becomes a sentinel that guards that spot instead of following you. A sentinel lasts longer than a normal servant, and when you have too many, the oldest goes back to following you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeFactorByLevel` | `1.5, 2, 2.5` | Lifetime of a sentinel as a multiple of a servant's, at levels 1, 2 and 3; Skeletal Servant's lifetime ceiling still caps it. |
| `sentinelsByLevel` | `1, 1, 2` | Most sentinels at a time at levels 1, 2 and 3; the oldest goes back to following you. |

## Axes {#axes .pt-4 .pt-md-0}

TragOul leading Axes makes the **Cleaving Bloodbinder**. [Swap lead to Axes](/adapt/mutation-abilities/axes#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#architect "Stonewrought Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#blocking "Shielded Bloodbinder")

**Reaper's Arc**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaper&#x27;s Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/3-reapers-arc.a71751f7e76b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaper&#x27;s Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/3-reapers-arc.37112328714d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Red Return**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/2-red-return.6b1e0f97fe3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Red Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/2-red-return.9d27d85ddc30-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Splintered Bones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splintered Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/1-splintered-bones.c89855e5c78d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splintered Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/1-splintered-bones.299927c36c58-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: mobs hit by Plague Nova's blood nova (the burst from each mob you kill that damages hostile mobs around it) lose some armor and armor toughness for a few seconds, more at higher levels. From level 2, a player it hits while holding up a shield cannot raise the shield for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Sunder stacks each nova victim gets, and its stack cap, at levels 1, 2 and 3. |
| `armorPerStack` | `2` | Armor removed per Sunder stack. |
| `toughnessRatio` | `0.5` | Armor toughness removed per stack, as a share of the armor removed. |
| `sunderTicks` | `100` | Ticks the Sunder stacks last. |
| `shieldBreakLevel` | `2` | Lowest level at which the splinters knock down raised shields. |
| `shieldDisableTicks` | `100` | Ticks a knocked down shield cannot be raised. |

### Hatchet Servants

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hatchet Servants" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/2-hatchet-servants.3f1265716358-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: skeletal servants you raise by hand carry an axe instead of their usual weapon. Their axe hits lower the target's armor and armor toughness for a few seconds, building up to a cap, and from level 2 a player they hit while holding up a shield cannot raise it for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sunderCapByLevel` | `2, 3, 4` | Most Sunder stacks servant hits build on one target at levels 1, 2 and 3. |
| `armorPerStack` | `1.5` | Armor removed per Sunder stack. |
| `toughnessRatio` | `0.5` | Armor toughness removed per stack, as a share of the armor removed. |
| `sunderTicks` | `100` | Ticks the Sunder stacks last after the last hit. |
| `shieldLevel` | `2` | Lowest level at which servant hits knock down raised shields. |
| `shieldDisableTicks` | `100` | Ticks a knocked down shield cannot be raised. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Death Swing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Death Swing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/3-death-swing.b76da83826d1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: after Deathless saves you from a killing blow (leaving you at half a heart instead of dying), your next melee hit with an axe within a few seconds also strikes the hostile mobs around you for part of its damage. You heal a little for each mob it hits, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | Time after the save in which the swing counts, in milliseconds, at levels 1, 2 and 3. |
| `healCapByLevel` | `4, 5, 6` | Most mobs the swing heals you for, counting the one you struck, at levels 1, 2 and 3. |
| `healPerMob` | `1` | Health healed for each mob the swing hits. |
| `radius` | `3.5` | Blocks around you the full circle reaches. |
| `damageShare` | `0.6` | Share of the swing's damage each other mob in the circle takes. |
| `maxTargets` | `8` | Most other mobs the circle hits. |

## Blocking {#blocking .pt-4 .pt-md-0}

TragOul leading Blocking makes the **Shielded Bloodbinder**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#axes "Cleaving Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#brewing "Distilled Bloodbinder")

**Charnel Wall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charnel Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/2-charnel-wall.740f8a5360d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Charnel Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/2-charnel-wall.af2c3149cea6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bone Riposte**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/3-bone-riposte.d1a9c58fb393-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/3-bone-riposte.819e32aea654-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Spiked Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spiked Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/1-spiked-rim.759494a7ef90-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spiked Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/1-spiked-rim.3a4e4ab9bcf1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1 s, 0.5 s at levels 1, 2 and 3.

Passive: when your shield blocks a hit from a mob or player, it still takes Crimson Tide's thorns damage (the damage sent back at whoever hurts you), more at higher levels. From level 2 the attacker also gets Weakness for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1000, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thornsMultiplierByLevel` | `1, 1.5, 2` | Thorns damage dealt for a blocked hit, as a multiple of Crimson Tide's Thorns, at levels 1, 2 and 3. |
| `frailtyTicksByLevel` | `0, 60, 80` | Curse of Frailty weakness put on the attacker, in ticks, at levels 1, 2 and 3; 0 puts none. |

### Spread Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spread Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/2-spread-counter.9b969b9058d0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Mirror Guard cancels a melee hit (you raised your shield just before it landed, facing the attacker), a few other mobs near the attacker also take a share of the damage it sends back. Players near the attacker are not hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraMobsByLevel` | `1, 2, 3` | Most other mobs the counter lashes, at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the counter's damage each other mob takes, at levels 1, 2 and 3. |
| `radius` | `4` | Blocks around the attacker in which other mobs are lashed. |

### Pact Under Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pact Under Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/3-pact-under-shield.0e0747c4071a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 18 s, 15 s, 12 s at levels 1, 2 and 3.

Passive: when your shield blocks a hit, a share of the blocked damage counts toward Blood Pact (random buffs such as Speed, Regeneration or Resistance after a heavy hit). If the hit then counts as heavy enough, you get those buffs without Blood Pact's chance roll.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of a blocked hit that counts toward Blood Pact's trigger, at levels 1, 2 and 3. |
| `minDamage` | `4` | Damage a hit must count as to set off Blood Pact; matches Blood Pact's 2 hearts. |

## Brewing {#brewing .pt-4 .pt-md-0}

TragOul leading Brewing makes the **Distilled Bloodbinder**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#blocking "Shielded Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#chronos "Timeless Bloodbinder")

**Witch's Blood**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Witch&#x27;s Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/2-witchs-blood.24dc7aad4941-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Witch&#x27;s Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/2-witchs-blood.5f7b318fc517-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Bloodwine**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bloodwine" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/3-bloodwine.83cd662e6d79-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bloodwine" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/3-bloodwine.114026e9348e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Plague Vintner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Vintner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/1-plague-vintner.d0efed601687-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plague Vintner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/1-plague-vintner.4cc5c1c727dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you kill a mob that has a harmful effect other than Poison or Wither, such as Slowness or Weakness, the nearest few hostile mobs around its body catch that effect at the same strength for part of its remaining time. Plague Nova already spreads Poison and Wither.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of each effect's remaining time passed on at levels 1, 2 and 3. |
| `hostsByLevel` | `2, 3, 4` | Most mobs that catch the effects at levels 1, 2 and 3. |
| `radius` | `8` | Blocks around the corpse in which mobs catch the effects. |
| `minimumTicks` | `20` | Shortest remaining time, in ticks, an effect needs to be passed on. |

### Shared Sickness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Sickness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/2-shared-sickness.e4fdb10fe959-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

Passive: while you have Poison, Weakness or Slowness, Crimson Tide's thorns pass it on: a mob or player that hits you catches each of those effects at the same strength for part of the time you have left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of your remaining effect time the attacker catches, at levels 1, 2 and 3. |

### Globe Bottling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Globe Bottling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/3-globe-bottling.211aeda9551b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3, started by a bottled globe.

Passive: when you walk over a Bone Harvest globe (a blood or bone orb your kills can drop) while carrying an empty glass bottle, it may be bottled instead of giving its buffs. A blood globe becomes a Potion of Healing and a bone globe a potion of Resistance, each using one bottle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a globe is bottled at levels 1, 2 and 3. |
| `healingTierByLevel` | `1, 1, 2` | Healing potion tier a blood globe fills at levels 1, 2 and 3. |
| `resistanceTicks` | `1200` | Ticks of Resistance a bottled bone globe gives. |

## Chronos {#chronos .pt-4 .pt-md-0}

TragOul leading Chronos makes the **Timeless Bloodbinder**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#brewing "Distilled Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#crafting "Forged Bloodbinder")

**Killing Jar**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Killing Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/2-killing-jar.ccdb74f1c7e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Killing Jar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/2-killing-jar.c79aca176fcc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Reckoning**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reckoning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/1-reckoning.07db45902f3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reckoning" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/1-reckoning.78032c5b0fc3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Stolen Seconds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Seconds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/1-stolen-seconds.8fef6e600588-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each mob you kill adds a little time to every beneficial effect on you, up to a cap. It also clears some of the damage Borrowed Time has delayed (part of each hit you take, dealt to you over the next few seconds) before it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `addedMillisByLevel` | `500, 1000, 2000` | Time added to each beneficial effect per kill at levels 1, 2 and 3, in milliseconds. |
| `repaidByLevel` | `0.5, 1, 2` | Borrowed Time debt paid back per kill at levels 1, 2 and 3, in health. |
| `maxDurationTicks` | `12000` | Longest an effect can be stretched to, in ticks. |

### Unending Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unending Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/2-unending-servant.a541fb4b0b16-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when one of your skeletal servants dies, it rises again a few seconds later where it stood, with part of its health and the time it had left. A servant that has risen this way does not rise again.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthByLevel` | `0.4, 0.6, 0.8` | Share of its most health the servant rises with at levels 1, 2 and 3. |
| `delayTicks` | `60` | Ticks between the fall and the rise. |
| `minimumLifetimeTicks` | `100` | Shortest lifetime a risen servant gets, in ticks. |
| `fallbackLifetimeTicks` | `600` | Lifetime of a risen servant whose first life never ran out, in ticks. |

### Dragging Curse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dragging Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/3-dragging-curse.1c43e9350dce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dragging Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/3-dragging-curse.d0e7f029568d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mob or player that hits you attacks more slowly for a few seconds. A player's attack speed drops, and a mob has some of its hits fail outright.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowByLevel` | `0.1, 0.2, 0.3` | How much slower a cursed attacker swings, at levels 1, 2 and 3. |
| `dragTicks` | `60` | How long the drag lasts, in ticks. |

## Crafting {#crafting .pt-4 .pt-md-0}

TragOul leading Crafting makes the **Forged Bloodbinder**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#chronos "Timeless Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#discovery "Wayfaring Bloodbinder")

### Scrap Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/1-scrap-lance.cf62c82e4261-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

Passive: when you kill a mob that wore armor or held a weapon or tool, that piece flies from its body as an extra Plague Nova lance (a seeking bolt) at the nearest other target, with bonus damage. From level 2 the piece breaks into its crafting materials where it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.3, 0.5` | Extra lance damage over Corpse Lances at levels 1, 2 and 3. |
| `salvageLevel` | `2` | Lowest level at which the scrap breaks into Deconstruction's materials where it lands. |

### Bone Block Marrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Block Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/2-bone-block-marrow.004b9eb728f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Block Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/2-bone-block-marrow.14e9f7e85e59-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s.

Passive: once you run out of bones for Deathless (which spends one bone to soak up part of a heavy hit), a bone block from your inventory breaks into nine charges, and each hit after that spends one. A charge soaks up more of the hit than a bone, and unused charges stay with you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraShareByLevel` | `0.1, 0.15, 0.2` | Share of the hit a bone block charge soaks on top of a bone's, at levels 1, 2 and 3. |
| `maximumShare` | `0.85` | Most of a hit one charge can soak. |
| `minimumDamage` | `2` | Smallest hit, after armor, that spends a charge. |

### Skull Raised

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Raised" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/3-skull-raised.0399282e9eeb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click with bones to raise a skeletal servant while you hold a wither skeleton skull in your off hand. The servant wears the skull, which is used up, and deals more damage, and from level 3 its hits also give Wither.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Attack damage the skull adds at levels 1, 2 and 3. |
| `witherLevel` | `3` | Lowest level at which the servant's hits wither. |
| `witherTicks` | `60` | Ticks of Wither each hit leaves once it withers. |

## Discovery {#discovery .pt-4 .pt-md-0}

TragOul leading Discovery makes the **Wayfaring Bloodbinder**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#crafting "Forged Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#enchanting "Runic Bloodbinder")

**Lived Experience**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lived Experience" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/3-lived-experience.86f60afe9975-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lived Experience" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/3-lived-experience.215d046a3818-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Omen**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Omen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/1-omen.8a798d0e0180-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Grave Reading

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Reading" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/1-grave-reading.287d5c608c7a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your first kill of a kind of mob you have no Explorer's Luck bonus against yet (each kill of a kind adds bonus damage against it) banks a larger bonus than usual. From level 2 that kill also always drops a Bone Harvest globe (an orb that gives buffs when you walk over it).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bountyByLevel` | `1.5, 1.75, 2` | Field Notes bounty on the first kill of a species, as a multiple of the usual, at levels 1, 2 and 3. |
| `bonusPerKill` | `0.15` | The usual Field Notes damage bonus banked per kill, which the bounty multiplies. |
| `globeLevel` | `2` | Lowest level at which the first kill always drops a Bone Harvest globe. |

### Studied Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/2-studied-lance.7efc2cc2e5c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/2-studied-lance.6230e362daec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 5 s.

Passive: each kill also fires an extra Plague Nova lance (a seeking bolt) from the body. It goes first for the mob or player you last looked at, the one Omniscience showed stats for, if it is in reach, or else for the nearest target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Blocks from the corpse the studied creature may be at levels 1, 2 and 3. |
| `lookRange` | `24` | Farthest a creature can be looked over from, in blocks. |
| `lookIntervalMillis` | `500` | Time between two looks while you move, in milliseconds. |
| `memoryMillis` | `30000` | How long a studied creature stays remembered after you look away, in milliseconds. |

### Fossil Marrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fossil Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/3-fossil-marrow.d33cfc686add-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Bone Harvest bone globe (a white orb your kills can drop) you pick up also gives you a few bones for Deathless (which spends one bone to soak up part of a heavy hit). When brushing suspicious sand or gravel gives you bones, you get extra bones for each one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonesByLevel` | `2, 3, 4` | Bones a bone globe or a dug up bone is worth at levels 1, 2 and 3. |
| `maxBonesAtOnce` | `16` | Most bones paid out at once. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

TragOul leading Enchanting makes the **Runic Bloodbinder**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#discovery "Wayfaring Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#excavation "Earthen Bloodbinder")

### Cursed Communion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cursed Communion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/1-cursed-communion.74f3aec528e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cursed Communion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/1-cursed-communion.c507f8faa1b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s.

Passive: each Curse of Binding or Curse of Vanishing on the armor you wear makes Crimson Tide punish attackers harder. A mob or player that hits you loses extra health, which you gain, and takes extra thorns damage, more for each curse.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerCurseByLevel` | `0.2, 0.35, 0.5` | Will of Pain drain added per worn curse, as a share of Crimson Tide's drain, at levels 1, 2 and 3. |
| `thornsPerCurseByLevel` | `0.5, 0.75, 1` | Thorns damage added per worn curse, at levels 1, 2 and 3. |

### Marrow Lapis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Lapis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/2-marrow-lapis.dc2b235fc402-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each Bone Harvest globe (a blood or bone orb your kills can drop) you pick up banks some marrow, up to a cap. When you enchant at an enchanting table, banked marrow gives back the lapis lazuli the enchantment used.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisPerGlobeByLevel` | `1, 2, 3` | Lapis each collected globe banks at levels 1, 2 and 3. |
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
| `enchantmentsByLevel` | `1, 1, 2` | Enchantments carried from the book at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

TragOul leading Excavation makes the **Earthen Bloodbinder**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#enchanting "Runic Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#golemancy "Clockwork Bloodbinder")

**Grave Soil Siphon**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Soil Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/3-grave-soil-siphon.861a6e430081-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Soil Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/3-grave-soil-siphon.306aa1b60a21-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Shallow Grave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shallow Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/1-shallow-grave.45e1a53eb7cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shallow Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/1-shallow-grave.b5e4b434d992-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you kill a mob standing on dirt, grass, sand, gravel or similar ground, the block under it becomes a grave. Break it with a shovel to dig up extra bones, bone meal and other grave finds. From level 3 a dug grave also gives you the buffs of a Bone Harvest globe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 2, 2` | Extra Grave Digger loot rolls a dug grave gives at levels 1, 2 and 3. |
| `gravesByLevel` | `3, 4, 5` | Most open graves at once at levels 1, 2 and 3; the oldest closes first. |
| `globeLevel` | `3` | Lowest level at which a dug grave also grants a Bone Harvest globe's boon. |

### Buried Alive

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Alive" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/2-buried-alive.34d34c64589a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Buried Alive" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/2-buried-alive.4eac0e361b9a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Deathless saves you from a killing blow (leaving you at half a heart instead of dying) while you stand on soft ground at least two blocks deep, such as dirt, sand or gravel, you sink into it and the ground closes over you. A few seconds later you are lifted back out and the ground is put back as it was. If the server stops first, the ground is put back when its chunk next loads.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `buriedTicksByLevel` | `40, 60, 80` | Ticks you stay buried at levels 1, 2 and 3. |

### Soul Soil Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Soil Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/3-soul-soil-siphon.56fd89203c58-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you stand on soul sand or soul soil, damage you deal heals you for an extra share on top of Crimson Tide's healing (which returns a share of all damage you cause as health), with its own limit each second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.1, 0.2, 0.3` | Extra share of Soul Siphon's healing at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a heal in which further healing plays no new cue. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

TragOul leading Golemancy makes the **Clockwork Bloodbinder**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#excavation "Earthen Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#herbalism "Verdant Bloodbinder")

### Blood Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/1-blood-mortar.6367f59cb858-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/1-blood-mortar.ee9133f302b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Crimson Tide's healing from damage you deal would go past your full health, your most hurt bound golem nearby is mended by several times the spare amount. What it receives is taken back out of your blood reservoir (where Crimson Tide stores that spare healing).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemHealthPerPointByLevel` | `2, 3, 4` | Golem health mended for each point of spare healing, at levels 1, 2 and 3. |
| `reachByLevel` | `8, 12, 16` | Blocks around you a golem can be to be mended, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a golem is mended in which further mending plays no new cue. |

### Golem Nova

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Nova" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/2-golem-nova.3fd893589a9b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Nova" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/2-golem-nova.9590dc60798e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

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

Third slot. No cooldown.

Sneak and right-click with bones to raise a skeletal servant while you hold the Artificer's Crook in your off hand and look at one of your golems. The servant appears beside that golem and stays there on guard instead of following you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 32, 48` | Farthest golem you can raise beside, in blocks, at levels 1, 2 and 3. |
| `besideBlocks` | `1.5` | Blocks from the golem, toward you, the servant rises. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

TragOul leading Herbalism makes the **Verdant Bloodbinder**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#golemancy "Clockwork Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#hunter "Feral Bloodbinder")

### Fertile Death

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fertile Death" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/1-fertile-death.2fe8ed4591ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each mob you kill makes the crops around its body grow by one or more stages at once. From level 2, a grass block under the body turns to podzol with a brown mushroom on top.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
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

Passive: each of your skeletal servants standing idle on farmland harvests a ripe crop near it every couple of seconds. The crop drops its items on the ground and is replanted where it stood.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Blocks around a servant it reaches for crops at levels 1, 2 and 3. |
| `maxServants` | `4` | Most servants that harvest in one pulse. |
| `windowTicks` | `200` | Ticks the ability stays active after it fires before its cue may play again. |

### Briar Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Briar Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/3-briar-blood.09e6ddcb2fc7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Briar Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/3-briar-blood.0d667576542a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Passive: while you stand in a crop or a sweet berry bush, a mob or player that hits you takes extra thorns damage on top of Crimson Tide's (the damage sent back at whoever hurts you).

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

First slot. Cooldown: 5 s.

Passive: each kill also fires an extra Plague Nova lance (a seeking bolt) from the body at the nearest other target. A target it hurts but does not kill gets a blood trail only you see, and later lances go for that trailed mob first while it is in reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Blocks from the corpse a trailed mob may be at levels 1, 2 and 3. |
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
| `rangeByLevel` | `12, 16, 24` | Blocks from you within which servants pick up the trail, at levels 1, 2 and 3. |
| `renewTicks` | `200` | Ticks a servant's hit renews the trail for. |
| `maxTracked` | `64` | Most trails a renewal keeps tracked. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Marked Attacker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marked Attacker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/3-marked-attacker.b5530da1f00f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marked Attacker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-hunter/3-marked-attacker.13844c652319-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: a mob that hits you is marked with a blood trail only you see, like the ones Stalker's Trail leaves on mobs you badly wound, whatever health it has left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `trailTicksByLevel` | `200, 300, 400` | How long the trail lasts, in ticks, at levels 1, 2 and 3. |
| `trailRange` | `32` | Blocks within which you can see the trail. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

TragOul leading Kinetics makes the **Kinetic Bloodbinder**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#hunter "Feral Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#nether "Infernal Bloodbinder")

### Pain Ballast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/1-pain-ballast.6e42446a8410-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pain Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/1-pain-ballast.cbeaeb39c206-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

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

Second slot. No cooldown.

Passive: mobs hit by Plague Nova's blood nova (the burst from each mob you kill that damages hostile mobs around it) are thrown a few blocks away from the body and lifted off the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocks each mob is thrown at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Horizontal speed given for each block of throw. |
| `lift` | `0.35` | Upward speed given with the throw. |

### Falling Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Falling Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/3-falling-servant.ae2af0b44cce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Falling Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/3-falling-servant.e5bf133ea38d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Sneak and right-click with bones while falling to raise a skeletal servant on the ground a few blocks ahead of you. If your next melee hit within a few seconds also lands while you fall, hostile mobs around that servant take a share of its damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of your falling strike dealt around the servant at levels 1, 2 and 3. |
| `minimumFall` | `2` | Blocks fallen before a raise counts as mid-fall. |
| `aheadBlocks` | `3` | Blocks ahead of you the servant lands. |
| `searchDepth` | `32` | Blocks below you searched for ground. |
| `windowMillis` | `5000` | Time after the raise in which your strike counts, in milliseconds. |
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

Second slot. No cooldown.

Sneak and right-click with bones to raise a skeletal servant while you hold a wither skeleton skull in your off hand. The servant wears the skull, which is used up, and each of its hits gives Wither for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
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
| `burnTicksByLevel` | `40, 60, 80` | Burn time added to the attacker, in ticks, at levels 1, 2 and 3. |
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
| `restMillisByLevel` | `4000, 3000, 2000` | Time each servant rests between two blocks, in milliseconds, at levels 1, 2 and 3. |
| `servantReach` | `8` | Blocks from the mined block a servant may be to help. |
| `maxServants` | `3` | Most servants that dig beside one block you mine. |

### Stone Thorns

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Thorns" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/2-stone-thorns.609a8404f124-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Thorns" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/2-stone-thorns.e6c2f3e30579-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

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

Third slot. No cooldown.

Passive: when Deathless saves you from a killing blow (leaving you at half a heart instead of dying) with blocks above you, such as underground, stone fills the open space around you. A few seconds later it turns back into what was there, and it never fills a spot where a mob or player stands. If the server stops first, the stone is cleared when its chunk next loads.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sealTicksByLevel` | `40, 60, 80` | Ticks the stone stays closed at levels 1, 2 and 3. |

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
| `shareByLevel` | `0.6, 0.8, 1` | Arrow damage as a share of the Corpse Lances damage at levels 1, 2 and 3. |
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

First slot. No cooldown.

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

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Throw an ender pearl, then sneak and right-click with bones while it is still in the air to raise a skeletal servant. When the pearl lands, the servant is moved to that spot instead of staying at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 1, 2` | Servants one pearl carries at levels 1, 2 and 3. |

### Rift Drained

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Drained" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/3-rift-drained.a717dd562578-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Drained" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/3-rift-drained.ac924bff9dfa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Crimson Tide's drain takes health from whoever hurts you and gives it to you. When a mob or player hits you, it also drains the mob held in an Ender Taglock pearl you carry, if it is in range. The pearl is an ender pearl you tagged by sneaking and hitting the mob with it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Blocks away the tagged creature can be and still be drained, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a drain in which further drains play no new cue. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

TragOul leading Seaborne makes the **Tidal Bloodbinder**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#rift "Rifted Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#stealth "Silent Bloodbinder")

### Drowned Rites

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/1-drowned-rites.4137a285f8c5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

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

Second slot. Cooldown: 2.5 s.

Passive: when a hit lands while you are in water or rain and you have no bones left for Deathless (which spends one bone to soak up part of a heavy hit), one raw cod or salmon is used instead and soaks up part of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `boneShareByLevel` | `0.5, 0.75, 1` | Share of a bone's absorption one fish gives at levels 1, 2 and 3. |
| `minimumDamage` | `2` | Smallest hit, after armor, that spends a fish. |

### Tidal Pain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/3-tidal-pain.de7cb265cac0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tidal Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/3-tidal-pain.77b305aecd36-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you are in water or rain, health Crimson Tide drains from an attacker (each mob or player that hurts you loses some health to you) that would heal you past full becomes absorption instead, up to a cap. The absorption fades a while after it last grew.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxWardByLevel` | `2, 4, 6` | Most absorption the ward holds at levels 1, 2 and 3. |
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

First slot. No cooldown.

Passive: when Deathless saves you from a killing blow (leaving you at half a heart instead of dying), a decoy (a copy of you) appears where you fell and the mobs that were hunting you attack it instead. You stay invisible until you hit something, or for a while at most.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 100` | Ticks the decoy holds the hunters at levels 1, 2 and 3. |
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
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of Assassinate's bonus a first hit carries at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Grave Shroud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/3-grave-shroud.8ef03ce47605-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/3-grave-shroud.d8ba4b783246-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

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

First slot. Cooldown: 5 s.

Passive: when you kill a mob while holding a sword, an extra Plague Nova lance (a seeking bolt) flies from its body at the nearest other target. A target it hurts but does not kill bleeds (takes damage over time) and is poisoned. From level 2, its kills count toward your Heirloom Edge sword's damage bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `0.5, 0.75, 1` | Length of the bleed and poison the lance carries, as a share of your sword's own, at levels 1, 2 and 3. |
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
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of the sword's hit the servant deals at levels 1, 2 and 3. |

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
| `mobsByLevel` | `1, 2, 3` | Most sharing mobs that bleed, at levels 1, 2 and 3. |

## Taming {#taming .pt-4 .pt-md-0}

TragOul leading Taming makes the **Wild Bloodbinder**. [Swap lead to Taming](/adapt/mutation-abilities/taming#tragoul)

[← Previous](/adapt/mutation-abilities/tragoul#swords "Bladed Bloodbinder") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/tragoul#unarmed "Iron-Fisted Bloodbinder")

### Shared Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/1-shared-siphon.67330d90764c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/1-shared-siphon.07935df39ee7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Crimson Tide's healing (health you drain from attackers and a share of the damage you deal) would go past your full health, your most hurt pet nearby is healed by a share of the spare amount.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the spare healing the pet gets at levels 1, 2 and 3. |
| `reachByLevel` | `8, 10, 12` | Blocks around you a pet can be to share the healing, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a pet is healed in which further healing plays no new cue. |

### Bone Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/2-bone-treats.34141584e7b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/2-bone-treats.dacf49c7a7a2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each time Deathless spends a bone to soak up part of a hit (one bone per heavy hit), your nearest hurt wolf heals some health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health the wolf gets back at levels 1, 2 and 3. |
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

Second slot. Cooldown: 5 s.

Passive: when you kill a mob with no melee weapon in hand during a combo (stacks built by hits landed without a weapon), an extra Plague Nova lance (a seeking bolt) flies from its body at the nearest other target. It deals extra damage for each combo stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.5, 0.75, 1` | Lance damage added for each Combo Chain stack at levels 1, 2 and 3. |
| `comboWindowMillis` | `3000` | How recent your last combo hit must be for the stacks to count, in milliseconds. |

### Marrow Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/3-marrow-jab.9d7a4a36d30e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/3-marrow-jab.9ec5647fe546-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each time Deathless spends a bone to soak up part of a hit (one bone per heavy hit), your next punch with an empty main hand within a few seconds deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `2, 3, 4` | Damage added to the loaded punch at levels 1, 2 and 3. |
| `loadedMillis` | `10000` | How long a loaded punch waits for you, in milliseconds. |

## Fuel

An upgrade that overcharges with TragOul's Fuel takes 1 heart of your own health. The settings are in `adaptations/adapt/tragoul/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `health` | `2` | Health taken per use. |

## See also

[← Taming](/adapt/mutation-abilities/taming) · [All mutations](/adapt/mutation-abilities) · [Unarmed →](/adapt/mutation-abilities/unarmed)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [TragOul upgrades](/adapt/upgrades/tragoul). Skill: [TragOul](/adapt/32-skill-tragoul).
