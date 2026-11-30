---
title: "Mutation Abilities - TragOul"
description: "The abilities of every mutation TragOul leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) TragOul leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When TragOul is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/tragoul/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/tragoul/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

TragOul leading Agility makes the Fleet Bloodbinder.

### Flight Response

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flight Response" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/1-flight-response.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

A hit big enough to set off Blood Pact also fills your Wind Up speed and Armor-Up armor. For a few seconds after, Kip-Up works on any jump, not only the first.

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

Second slot. No cooldown.

Sprinting fast leaves a trail of your blood. Hostile mobs on it lose health each second, and Soul Siphon heals you for it.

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
<video aria-label="First-person demonstration of Pain Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-agility/3-pain-plating.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Damage Thorns sends back to an attacker builds your Armor-Up armor, even while you stand still. The armor falls away once the fight stops.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorPerPointByLevel` | `1, 1.5, 2` | Armor gained per point of Thorns damage, at levels 1, 2 and 3. |
| `maxArmor` | `7.5` | Most armor the plating gives; matches a full Armor-Up. |
| `holdTicks` | `100` | Ticks the plating stays after the last Thorns hit. |

## Architect

TragOul leading Architect makes the Stonewrought Bloodbinder.

### Bone Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/1-bone-bulwark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

When Marrow Armor spends a bone, a bone block wall rises halfway to the attacker and cuts its line to you until it falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wallMillisByLevel` | `3000, 4000, 6000` | How long the wall stands at levels 1, 2 and 3, in milliseconds. |
| `wallHeight` | `2` | Blocks of wall stacked at the midpoint. |
| `minimumDistance` | `3` | Closest an attacker can be, in blocks, for the wall to rise; nearer ones are already on you. |

### Seeping Pain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeping Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/2-seeping-pain.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Will of Pain drains an attacker, it also drains mobs hunting you from behind placed blocks, reaching further past your walls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseReach` | `6` | Blocks around you mobs are searched for before the extra reach. |
| `extraReachByLevel` | `2, 4, 6` | Blocks of reach added past your walls at levels 1, 2 and 3. |
| `maxMobs` | `4` | Most mobs drained through walls on one hit. |
| `quietTicks` | `60` | Ticks after a drain through a wall in which further drains play no new cue. |

### Bone Sentinel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-architect/3-bone-sentinel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Skeletal Servant raised while you stand on blocks you placed becomes a sentinel: it holds that spot as a guard and lasts longer than a servant that follows you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeFactorByLevel` | `1.5, 2, 2.5` | Lifetime of a sentinel as a multiple of a servant's, at levels 1, 2 and 3; Skeletal Servant's lifetime ceiling still caps it. |
| `sentinelsByLevel` | `1, 1, 2` | Most sentinels at a time at levels 1, 2 and 3; the oldest goes back to following you. |

## Axes

TragOul leading Axes makes the Cleaving Bloodbinder.

### Splintered Bones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splintered Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/1-splintered-bones.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Corpse Explosion bursts into bone splinters that give each mob caught Sunder stacks. From level 2 they also knock down raised shields.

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
<video aria-label="First-person demonstration of Hatchet Servants" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-axes/2-hatchet-servants.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your Skeletal Servants fight with axes, and their hits apply your Sunder and, from level 2, Shield Splitter. They open the armor and shields you then finish.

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

Third slot. No cooldown.

When Last Rites saves you, your next axe swing cleaves in a full circle around you and heals you for each mob it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | Time after the save in which the swing counts, in milliseconds, at levels 1, 2 and 3. |
| `healCapByLevel` | `4, 5, 6` | Most mobs the swing heals you for, counting the one you struck, at levels 1, 2 and 3. |
| `healPerMob` | `1` | Health healed for each mob the swing hits. |
| `radius` | `3.5` | Blocks around you the full circle reaches. |
| `damageShare` | `0.6` | Share of the swing's damage each other mob in the circle takes. |
| `maxTargets` | `8` | Most other mobs the circle hits. |

## Blocking

TragOul leading Blocking makes the Shielded Bloodbinder.

### Spiked Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spiked Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/1-spiked-rim.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s, 1 s, 0.5 s at levels 1, 2 and 3.

Hits you block on a shield are still sent back by Thorns, stronger and with a shorter wait. From level 2 the attacker is also weakened by Curse of Frailty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1000, 500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `thornsMultiplierByLevel` | `1, 1.5, 2` | Thorns damage dealt for a blocked hit, as a multiple of Crimson Tide's Thorns, at levels 1, 2 and 3. |
| `frailtyTicksByLevel` | `0, 60, 80` | Curse of Frailty weakness put on the attacker, in ticks, at levels 1, 2 and 3; 0 puts none. |

### Spread Counter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spread Counter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/2-spread-counter.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A hit Mirror Guard sends back also lashes other mobs near the attacker, as Globe of Pain splits a hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraMobsByLevel` | `1, 2, 3` | Most other mobs the counter lashes, at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the counter's damage each other mob takes, at levels 1, 2 and 3. |
| `radius` | `4` | Blocks around the attacker in which other mobs are lashed. |

### Pact Under Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pact Under Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-blocking/3-pact-under-shield.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 18 s, 15 s, 12 s at levels 1, 2 and 3.

Hits you block count toward Blood Pact's damage trigger, so a heavy blow you stop can still grant its buffs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of a blocked hit that counts toward Blood Pact's trigger, at levels 1, 2 and 3. |
| `minDamage` | `4` | Damage a hit must count as to set off Blood Pact; matches Blood Pact's 2 hearts. |

## Brewing

TragOul leading Brewing makes the Distilled Bloodbinder.

### Plague Vintner

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Vintner" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/1-plague-vintner.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A mob you kill while it carries a harmful effect other than Poison or Wither passes part of each effect's remaining time to the mobs nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of each effect's remaining time passed on at levels 1, 2 and 3. |
| `hostsByLevel` | `2, 3, 4` | Most mobs that catch the effects at levels 1, 2 and 3. |
| `radius` | `8` | Blocks around the corpse in which mobs catch the effects. |
| `minimumTicks` | `20` | Shortest remaining time, in ticks, an effect needs to be passed on. |

### Shared Sickness

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Sickness" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/2-shared-sickness.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

Thorns carries your sickness. A mob that hits you while you have Poison, Weakness or Slowness catches the same effect.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of your remaining effect time the attacker catches, at levels 1, 2 and 3. |

### Globe Bottling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Globe Bottling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-brewing/3-globe-bottling.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Walking over a blood globe with an empty glass bottle can fill it with a Healing potion, and a bone globe with a Resistance potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a globe is bottled at levels 1, 2 and 3. |
| `healingTierByLevel` | `1, 1, 2` | Healing potion tier a blood globe fills at levels 1, 2 and 3. |
| `resistanceTicks` | `1200` | Ticks of Resistance a bottled bone globe gives. |

## Chronos

TragOul leading Chronos makes the Timeless Bloodbinder.

### Stolen Seconds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stolen Seconds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/1-stolen-seconds.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each kill adds time to every beneficial effect on you and pays back some of your Borrowed Time debt.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `addedMillisByLevel` | `500, 1000, 2000` | Time added to each beneficial effect per kill at levels 1, 2 and 3, in milliseconds. |
| `repaidByLevel` | `0.5, 1, 2` | Borrowed Time debt paid back per kill at levels 1, 2 and 3, in health. |
| `maxDurationTicks` | `12000` | Longest an effect can be stretched to, in ticks. |

### Unending Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unending Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/2-unending-servant.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When a Skeletal Servant falls, it rises again a few seconds later where it stood before the killing blow. Each servant rises once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthByLevel` | `0.4, 0.6, 0.8` | Share of its most health the servant rises with at levels 1, 2 and 3. |
| `delayTicks` | `60` | Ticks between the fall and the rise. |
| `minimumLifetimeTicks` | `100` | Shortest lifetime a risen servant gets, in ticks. |
| `fallbackLifetimeTicks` | `600` | Lifetime of a risen servant whose first life never ran out, in ticks. |

### Dragging Curse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dragging Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-chronos/3-dragging-curse.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Curse of Frailty slows an attacker's swings as well as its steps, as if time dragged on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowByLevel` | `0.1, 0.2, 0.3` | How much slower a cursed attacker swings, at levels 1, 2 and 3. |
| `dragTicks` | `60` | How long the drag lasts, in ticks. |

## Crafting

TragOul leading Crafting makes the Forged Bloodbinder.

### Scrap Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scrap Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/1-scrap-lance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

A kill on a mob that carried a weapon or armor piece fires that piece as a Corpse Lance, for more damage. From level 2 it breaks into Deconstruction's materials where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.3, 0.5` | Extra lance damage over Corpse Lances at levels 1, 2 and 3. |
| `salvageLevel` | `2` | Lowest level at which the scrap breaks into Deconstruction's materials where it lands. |

### Bone Block Marrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Block Marrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/2-bone-block-marrow.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s.

Out of loose bones, Marrow Armor breaks a bone block into nine charges, and each charge soaks more of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraShareByLevel` | `0.1, 0.15, 0.2` | Share of the hit a bone block charge soaks on top of a bone's, at levels 1, 2 and 3. |
| `maximumShare` | `0.85` | Most of a hit one charge can soak. |
| `minimumDamage` | `2` | Smallest hit, after armor, that spends a charge. |

### Skull Raised

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Raised" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-crafting/3-skull-raised.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Raise a Skeletal Servant with a wither skeleton skull in your off hand and it wears the skull and hits harder. At level 3 its hits wither. The skull is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Attack damage the skull adds at levels 1, 2 and 3. |
| `witherLevel` | `3` | Lowest level at which the servant's hits wither. |
| `witherTicks` | `60` | Ticks of Wither each hit leaves once it withers. |

## Discovery

TragOul leading Discovery makes the Wayfaring Bloodbinder.

### Grave Reading

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Reading" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/1-grave-reading.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The first kill of a species you have never killed banks a larger Field Notes bounty, and from level 2 always drops a Bone Harvest globe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bountyByLevel` | `1.5, 1.75, 2` | Field Notes bounty on the first kill of a species, as a multiple of the usual, at levels 1, 2 and 3. |
| `bonusPerKill` | `0.15` | The usual Field Notes damage bonus banked per kill, which the bounty multiplies. |
| `globeLevel` | `2` | Lowest level at which the first kill always drops a Bone Harvest globe. |

### Studied Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-discovery/2-studied-lance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 5 s.

Kills fire a Corpse Lance at the creature you last looked over with Insight first, if it is in reach.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Blocks from the corpse the studied creature may be at levels 1, 2 and 3. |
| `lookRange` | `24` | Farthest a creature can be looked over from, in blocks. |
| `lookIntervalMillis` | `500` | Time between two looks while you move, in milliseconds. |
| `memoryMillis` | `30000` | How long a studied creature stays remembered after you look away, in milliseconds. |

### Fossil Marrow

Third slot. No cooldown.

Bone globes you collect and bones Archaeologist digs up for you are worth several bones for Marrow Armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonesByLevel` | `2, 3, 4` | Bones a bone globe or a dug up bone is worth at levels 1, 2 and 3. |
| `maxBonesAtOnce` | `16` | Most bones paid out at once. |

## Enchanting

TragOul leading Enchanting makes the Runic Bloodbinder.

### Cursed Communion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cursed Communion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/1-cursed-communion.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 s.

Each curse on the armor you wear makes Will of Pain drain more and adds Thorns damage. Binding and Vanishing become something you want.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainPerCurseByLevel` | `0.2, 0.35, 0.5` | Will of Pain drain added per worn curse, as a share of Crimson Tide's drain, at levels 1, 2 and 3. |
| `thornsPerCurseByLevel` | `0.5, 0.75, 1` | Thorns damage added per worn curse, at levels 1, 2 and 3. |

### Marrow Lapis

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Lapis" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/2-marrow-lapis.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Every Bone Harvest globe you collect banks marrow that stands in for lapis. When you enchant, it pays the lapis back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisPerGlobeByLevel` | `1, 2, 3` | Lapis each collected globe banks at levels 1, 2 and 3. |
| `bankCap` | `64` | Most lapis the marrow bank holds. |

### Inscribed Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inscribed Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-enchanting/3-inscribed-servant.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Skeletal Servant raised while you hold an enchanted book in your off hand takes enchantments from it onto its weapon for as long as it lives. The book is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 1, 2` | Enchantments carried from the book at levels 1, 2 and 3. |

## Excavation

TragOul leading Excavation makes the Earthen Bloodbinder.

### Shallow Grave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shallow Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/1-shallow-grave.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A kill on dirt, sand or gravel sinks the corpse into a grave. Dig the grave with a shovel to roll Grave Digger's loot again, and at level 3 gain a Bone Harvest globe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 2, 2` | Extra Grave Digger loot rolls a dug grave gives at levels 1, 2 and 3. |
| `gravesByLevel` | `3, 4, 5` | Most open graves at once at levels 1, 2 and 3; the oldest closes first. |
| `globeLevel` | `3` | Lowest level at which a dug grave also grants a Bone Harvest globe's boon. |

### Buried Alive

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Alive" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/2-buried-alive.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Last Rites saves you on soft ground, you sink into it and the earth closes over you for a moment before you climb back up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `buriedTicksByLevel` | `40, 60, 80` | Ticks you stay buried at levels 1, 2 and 3. |

### Soul Soil Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Soil Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-excavation/3-soul-soil-siphon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Standing on soul sand or soul soil, Soul Siphon heals you more for the damage you deal.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.1, 0.2, 0.3` | Extra share of Soul Siphon's healing at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a heal in which further healing plays no new cue. |

## Golemancy

TragOul leading Golemancy makes the Clockwork Bloodbinder.

### Blood Mortar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Mortar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/1-blood-mortar.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Soul Siphon healing past your full health mends your most hurt golem nearby before any reaches your blood reservoir.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemHealthPerPointByLevel` | `2, 3, 4` | Golem health mended for each point of spare healing, at levels 1, 2 and 3. |
| `reachByLevel` | `8, 12, 16` | Blocks around you a golem can be to be mended, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a golem is mended in which further mending plays no new cue. |

### Golem Nova

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Nova" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/2-golem-nova.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs your golems kill burst in your Corpse Explosion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Corpse Explosion damage the burst deals at levels 1, 2 and 3. |
| `maxTargets` | `12` | Most mobs one burst hits. |

### Raised by Iron

<div class="adapt-demo">
<video aria-label="First-person demonstration of Raised by Iron" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-golemancy/3-raised-by-iron.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Raise a servant with the Crook in your off hand and it rises beside the golem you look at, already holding its post.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 32, 48` | Farthest golem you can raise beside, in blocks, at levels 1, 2 and 3. |
| `besideBlocks` | `1.5` | Blocks from the golem, toward you, the servant rises. |

## Herbalism

TragOul leading Herbalism makes the Verdant Bloodbinder.

### Fertile Death

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fertile Death" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/1-fertile-death.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each kill grows the crops near the corpse. From level 2 the grass under it turns to podzol with a mushroom.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 6` | Blocks around the corpse whose crops grow, at levels 1, 2 and 3. |
| `stagesByLevel` | `1, 2, 3` | Growth stages each crop gains at levels 1, 2 and 3. |
| `podzolLevel` | `2` | Lowest level at which the grass under the corpse turns to podzol with a mushroom. |
| `maxCrops` | `48` | Most crops one kill grows. |

### Field Hands

Second slot. No cooldown.

Skeletal Servants standing idle on farmland harvest and replant the ripe crops around them, as Harvest and Replant does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Blocks around a servant it reaches for crops at levels 1, 2 and 3. |
| `maxServants` | `4` | Most servants that harvest in one pulse. |
| `windowTicks` | `200` | Ticks the ability stays active after it fires before its cue may play again. |

### Briar Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Briar Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-herbalism/3-briar-blood.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Mobs that hit you while you stand in crops or a berry bush get more of it back from Thorns.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Thorns damage in your field, as a multiple of Crimson Tide's Thorns, at levels 1, 2 and 3. |

## Hunter

TragOul leading Hunter makes the Feral Bloodbinder.

### Tracking Lance

First slot. Cooldown: 5 s.

Kills fire a Corpse Lance at the mob your Blood Trail follows instead of the nearest one, and a lance hit renews its trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Blocks from the corpse a trailed mob may be at levels 1, 2 and 3. |
| `renewTicks` | `200` | Ticks a lance hit renews the trail for. |
| `maxTrails` | `64` | Most trails Blood Trail keeps when a lance renews one. |

### Bone Hounds

Second slot. No cooldown.

Your Skeletal Servants follow your Blood Trail. They go after the trailed mob first, and their hits keep the trail fresh.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 16, 24` | Blocks from you within which servants pick up the trail, at levels 1, 2 and 3. |
| `renewTicks` | `200` | Ticks a servant's hit renews the trail for. |
| `maxTracked` | `64` | Most trails a renewal keeps tracked. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Marked Attacker

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

A mob that Curse of Frailty weakens for hitting you is marked with your Blood Trail at once, no matter how much health it has left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `trailTicksByLevel` | `200, 300, 400` | How long the trail lasts, in ticks, at levels 1, 2 and 3. |
| `trailRange` | `32` | Blocks within which you can see the trail. |

## Kinetics

TragOul leading Kinetics makes the Kinetic Bloodbinder.

### Pain Ballast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/1-pain-ballast.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each hit Marrow Armor absorbs adds fall to your next mace smash, so a beating hits back harder from the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerAbsorbByLevel` | `1, 1.5, 2` | Blocks of fall each absorbed hit stores at levels 1, 2 and 3. |
| `maxBlocksByLevel` | `6, 9, 12` | Most stored fall at levels 1, 2 and 3, in blocks. |
| `heldMillis` | `30000` | How long stored fall waits for a smash after the last absorbed hit, in milliseconds. |

### Corpse Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corpse Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/2-corpse-shove.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Corpse Explosion throws the mobs it hits outward from the corpse, as Windburst does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocks each mob is thrown at levels 1, 2 and 3. |
| `speedPerBlock` | `0.3` | Horizontal speed given for each block of throw. |
| `lift` | `0.35` | Upward speed given with the throw. |

### Falling Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Falling Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-kinetics/3-falling-servant.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Raise a Skeletal Servant while you fall and it drops to the ground ahead of you. Your next falling strike also lands part of its damage on the mobs around it.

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

## Nether

TragOul leading Nether makes the Infernal Bloodbinder.

### Wither Blood

First slot. Cooldown: 6 s, 4.5 s, 3 s at levels 1, 2 and 3.

Every kill spreads Wither I to the hostiles around the corpse, and a wither skeleton kill fills your blood reservoir.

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
<video aria-label="First-person demonstration of Wither Servants" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-nether/2-wither-servants.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Raise a servant with a wither skeleton skull in your off hand and it wears the skull, using it up. Its hits wither.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `witherTicksByLevel` | `40, 60, 80` | Ticks of Wither I each hit leaves at levels 1, 2 and 3. |

### Fed Flames

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fed Flames" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-nether/3-fed-flames.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Will of Pain drains a burning attacker harder, and the flames on it grow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainMultiplierByLevel` | `1.5, 1.75, 2` | Will of Pain drain on a burning attacker, as a multiple of Crimson Tide's drain, at levels 1, 2 and 3. |
| `burnTicksByLevel` | `40, 60, 80` | Burn time added to the attacker, in ticks, at levels 1, 2 and 3. |
| `maxBurnTicks` | `160` | Longest burn the added flames can build to, in ticks. |

## Pickaxes

TragOul leading Pickaxes makes the Deep Bloodbinder.

### Bone Diggers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Diggers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/1-bone-diggers.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When you mine stone, deepslate or ore, your Skeletal Servants nearby each break a block of it beside yours at your pickaxe's tier. Ore they break drops to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `restMillisByLevel` | `4000, 3000, 2000` | Time each servant rests between two blocks, in milliseconds, at levels 1, 2 and 3. |
| `servantReach` | `8` | Blocks from the mined block a servant may be to help. |
| `maxServants` | `3` | Most servants that dig beside one block you mine. |

### Stone Thorns

Second slot. Cooldown: 1 s.

Thorns hits back harder for each Stone Skin stack you hold.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStack` | `1` | Thorns damage added for each Stone Skin stack. |
| `maxBonusByLevel` | `2, 3, 4` | Most Thorns damage the stacks add, at levels 1, 2 and 3. |

### Cave In

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-pickaxe/3-cave-in.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Last Rites saves you underground, the stone around you closes in for a moment and seals you away from what was hitting you. The rock goes back as it was.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sealTicksByLevel` | `40, 60, 80` | Ticks the stone stays closed at levels 1, 2 and 3. |

## Ranged

TragOul leading Ranged makes the Far-Sighted Bloodbinder.

### Corpse Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corpse Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-ranged/1-corpse-archer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

A kill fires one arrow from your inventory out of the corpse at the nearest mob. It is your own shot, so Arrow Piercing, Ricochet Bolt and Heartseeker carry it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Arrow damage as a share of the Corpse Lances damage at levels 1, 2 and 3. |
| `speed` | `2` | Speed of the corpse arrow in blocks per tick; arrow damage grows with speed, so the base damage is divided by it. |

### Servant Quiver

Second slot. No cooldown.

Your Skeletal Servants draw arrows from your inventory, one for every two shots, and those shots carry Arrow Piercing, then Pinning Shot, then Floaters.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pierceLevel` | `1` | Pierce level the servants' shots carry. |
| `pinTicks` | `40` | Ticks of Slowness a pinning shot leaves, from level 2. |
| `pinAmplifier` | `2` | Slowness amplifier of a pinning shot. |
| `floatTicks` | `20` | Ticks of Levitation a floating shot leaves, at level 3. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Barbed Return

Third slot. Cooldown: 1 s.

Thorns answers arrows. When a shot hits you, the shooter takes extra Thorns damage wherever it stands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Extra damage dealt to the shooter, as a share of Crimson Tide's Thorns, at levels 1, 2 and 3. |

## Rift

TragOul leading Rift makes the Rifted Bloodbinder.

### Void Rites

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/1-void-rites.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When Last Rites saves you, you blink to a safe spot nearby and every mob that was hunting you is drained by Will of Pain.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkByLevel` | `6, 9, 12` | Farthest blink from where you were saved, in blocks, at levels 1, 2 and 3. |
| `drainByLevel` | `1, 2, 3` | Health drained from each mob that was hunting you, at levels 1, 2 and 3. |

### Pearl Grave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Grave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/2-pearl-grave.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Raise a Skeletal Servant while your ender pearl is in flight and it rises where the pearl lands instead of at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 1, 2` | Servants one pearl carries at levels 1, 2 and 3. |

### Rift Drained

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Drained" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-rift/3-rift-drained.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Will of Pain drains an attacker, the creature in your Ender Taglock pearl is drained too, even far away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Blocks away the tagged creature can be and still be drained, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a drain in which further drains play no new cue. |

## Seaborne

TragOul leading Seaborne makes the Tidal Bloodbinder.

### Drowned Rites

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/1-drowned-rites.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Skeletal Servant raised in or beside water swims fast and breathes water. From level 2 it carries a trident, and at level 3 its hits call Storm Strike lightning in rain.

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
<video aria-label="First-person demonstration of Fish Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/2-fish-bones.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s.

Out of bones and in water or rain, Marrow Armor spends raw cod or salmon to soften heavy hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `boneShareByLevel` | `0.5, 0.75, 1` | Share of a bone's absorption one fish gives at levels 1, 2 and 3. |
| `minimumDamage` | `2` | Smallest hit, after armor, that spends a fish. |

### Tidal Pain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-seaborne/3-tidal-pain.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you are wet, health Will of Pain would drain past your full health becomes a ward of absorption.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxWardByLevel` | `2, 4, 6` | Most absorption the ward holds at levels 1, 2 and 3. |
| `wardTicks` | `200` | Ticks the ward lasts after it last grew. |
| `quietTicks` | `60` | Ticks after the ward grows in which further growth plays no new cue. |

## Stealth

TragOul leading Stealth makes the Silent Bloodbinder.

### False Corpse

<div class="adapt-demo">
<video aria-label="First-person demonstration of False Corpse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/1-false-corpse.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When Last Rites saves you, a Shadow Decoy falls where you stood and the hunters turn on it, while your invisibility lasts until you strike.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `40, 60, 100` | Ticks the decoy holds the hunters at levels 1, 2 and 3. |
| `pullRadius` | `16` | Blocks around the decoy in which mobs turn on it. |
| `invisibleCapTicks` | `400` | Longest the invisibility lasts if you never strike, in ticks. |

### Quiet Servants

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Servants" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/2-quiet-servants.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your Skeletal Servants move without a sound, and their first hit on a mob that has not seen them carries part of Assassinate's multiplier.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of Assassinate's bonus a first hit carries at levels 1, 2 and 3. |
| `windowTicks` | `100` | Ticks the ability stays active after it fires before its cue may play again. |

### Grave Shroud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Shroud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-stealth/3-grave-shroud.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Corpse Explosion leaves a smoke cloud on the corpse that hides you while you stand in it, as a Smoke Pellet cloud does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudTicksByLevel` | `20, 40, 60` | Ticks the smoke cloud lasts at levels 1, 2 and 3. |
| `radius` | `2.5` | Blocks from the corpse that count as inside the cloud. |
| `shakeRadius` | `16` | Blocks around you in which hunting mobs lose you while you stand in the cloud. |

## Swords

TragOul leading Swords makes the Bladed Bloodbinder.

### Blood Lance

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-swords/1-blood-lance.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

While you hold a sword, a kill fires a Corpse Lance carrying your Bloody Blade bleed and Poisoned Blade poison. From level 2 a lance kill banks an Heirloom Edge kill on your sword.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `0.5, 0.75, 1` | Length of the bleed and poison the lance carries, as a share of your sword's own, at levels 1, 2 and 3. |
| `bleedPerPulse` | `0.5` | Damage each bleed pulse of the lance deals. |
| `poisonAmplifier` | `1` | Amplifier of the poison the lance carries; 0 is Poison I. |
| `heirloomLevel` | `2` | Lowest level at which a lance kill banks an extra Heirloom Edge kill on your held sword. |

### Armed Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Armed Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-swords/2-armed-servant.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Skeletal Servant raised while you hold a sword in your off hand carries a copy of it, Whetstone sharp and all, and fights in melee.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of the sword's hit the servant deals at levels 1, 2 and 3. |

### Shared Wound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Wound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-swords/3-shared-wound.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mobs that share a sword hit through Globe of Pain bleed as Bloody Blade makes them bleed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `1, 2, 3` | Most sharing mobs that bleed, at levels 1, 2 and 3. |

## Taming

TragOul leading Taming makes the Wild Bloodbinder.

### Shared Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/1-shared-siphon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Healing from Will of Pain and Soul Siphon that you cannot use goes to your most hurt pet nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the spare healing the pet gets at levels 1, 2 and 3. |
| `reachByLevel` | `8, 10, 12` | Blocks around you a pet can be to share the healing, at levels 1, 2 and 3. |
| `quietTicks` | `60` | Ticks after a pet is healed in which further healing plays no new cue. |

### Bone Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/2-bone-treats.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Marrow Armor spends a bone to soften a hit, your nearest hurt wolf gets the bone and heals.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `2, 3, 4` | Health the wolf gets back at levels 1, 2 and 3. |
| `reach` | `16` | Blocks around you a wolf can be to get the bone. |

### Pain Shared Out

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pain Shared Out" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-taming/3-pain-shared-out.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Globe of Pain splits your melee hits onto the mobs your pets are biting, wherever they are in the fight, not only those beside your target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | Blocks from you within which pet-bitten mobs share your hit, at levels 1, 2 and 3. |
| `maxTargets` | `4` | Most pet-bitten mobs one hit is split onto. |
| `biteMemoryMillis` | `5000` | How long a mob counts as bitten after a pet's bite, in milliseconds. |

## Unarmed

TragOul leading Unarmed makes the Iron-Fisted Bloodbinder.

### Blood Knuckles

First slot. Cooldown: 8 s.

Every bare-hand hit of a streak on a hostile mob or player heals you for each stack, capped per second as Crimson Tide is, and Unbroken Combo's finisher heals you for half its damage.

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

Second slot. Cooldown: 5 s.

A bare hand kill mid combo fires a Corpse Lance that carries your Combo Chain, hitting harder for each stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.5, 0.75, 1` | Lance damage added for each Combo Chain stack at levels 1, 2 and 3. |
| `comboWindowMillis` | `3000` | How recent your last combo hit must be for the stacks to count, in milliseconds. |

### Marrow Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/tragoul-unarmed/3-marrow-jab.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A hit Marrow Armor absorbs loads your next bare hand punch with the bone it spent.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [TragOul upgrades](/adapt/upgrades/tragoul). Skill: [TragOul](/adapt/32-skill-tragoul).
