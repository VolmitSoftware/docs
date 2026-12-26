---
title: "Skill - Unarmed"
description: "Unarmed XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T18:15:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Unarmed gains XP from attacks with no melee tool in the main hand. Axes, pickaxes, hoes, shovels, swords, tridents, spears, and maces disable the skill. Other items still count, and some adaptations also require an empty off hand. Its 12 adaptations add punch damage, sprint charges, combos, disarms, slowing, shockwaves, block breaking, grappling, recovery, and meditation. Glass Cannon scales with worn armor, and Meditation requires empty hands.

[Watch the Unarmed Masterwork walkthrough](/adapt/masterworks/unarmed) to see **Iron Body**, the 3 masteries, the capstone and each adaptation’s bonuses.

## How you earn Unarmed XP

A qualifying hit with a non-melee main hand adds 1 to `unarmed.hits` and the credited damage to `unarmed.damage`, then pays `damageXPMultiplier` times that damage, 10 XP per heart at the default. XP and hit milestones share `cooldownDelay`. Killing a mob with a non-melee main hand pays `killXp`; summoned minions, grave mobs, and your own tamed pets pay nothing.

A hit while falling (fall distance above zero and not on the ground) adds to `unarmed.critical`. A hit above 6 damage adds to `unarmed.heavy`. A kill while not holding a melee tool adds to `unarmed.kills`.

Nothing is credited when the victim is already dead or invulnerable, or when you are invulnerable.

Base damage XP and its damage milestones use final damage after mitigation, capped at the target's remaining health. Each target supplies at most its maximum health in damage credit per skill over ten minutes; healing the target or reconnecting does not refresh that allowance. Self-hits, your own tamed pets, summoned minions, and grave mobs supply no base damage credit.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/unarmed/level_up.4623332f7c33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/unarmed/level_up-pack.c3f1aba10693-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/unarmed/level_up-plain.0bafbdefcae4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player preferences

Every adaptation has an enable switch in the bottom settings row of its level screen. Server policy controls which choices are available; settings change only your player profile. Defaults preserve the standard behavior.

| Adaptation | Personal controls |
| --- | --- |
| Battering Charge | Use fists, a shield, or either; optionally require a sneak-right-click in air to arm the next charge for five seconds. |
| Disarm | Exclude players when the server otherwise permits them; independently disable mob armor disarming. |
| Grapple | Restrict targets to all permitted entities, hostile mobs, or non-player entities; release with either sneak release or another punch, or require another punch. |
| Iron Fists | Toggle combat damage and soft-block breaking independently. |
| Meditation | Use automatic sneaking or require the separate armed toggle. Stillness and empty hands remain required. |
| Shockwave Clap | Require being airborne; keep 0, 5, or 10 hunger after the full clap cost; restrict targets. |

Combo Chain, Glass Cannon, Pressure Point, Second Wind, Sucker Punch, and Power have the enable switch. Changing Grapple preferences releases an unthrown grab, while already committed throws retain their exhaustion and cooldown costs.

## Adaptations

"Bare hands" means neither hand holds a melee tool. Blocks and other non-melee items are allowed.

Sucker Punch, Unarmed Power and Glass Cannon each add a share of your bare fist, and those shares add together rather than multiplying each other: a punch deals the fist times 1 plus every active share, then flat bonuses such as Iron Fists, Combo Chain and Battering Charge are added on top.

### Sucker Punch (`unarmed-sucker-punch`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sucker Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/sucker_punch.ef18bb275af5-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Sucker Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/sucker_punch.d32a6c40ef36-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Sucker Punch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/sucker_punch-pack.dfef5d79f03a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sucker Punch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/sucker_punch-pack.212f5319e9ab-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sucker Punch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/sucker_punch-plain.927a1ad5a65e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sucker Punch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/sucker_punch-plain.2a9978b3d8a1-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge, then 2 per level

A sprinting punch with the main hand exactly `AIR` adds `baseDamage + levelPercent * damageFactor` times your fist. XP is 6.221 times the resulting damage, plus 0.42 times that damage when the punch exceeds 5, and a kill whose final damage was at least the victim's max health counts as a one-punch kill.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `baseDamage` | `0.2` | Share of your fist added at level percent 0. |
| `damageFactor` | `0.55` | Extra fraction at full level percent. |
| `masterworkShieldLockTicks` | `40` | Ticks a masterworked sprint punch keeps a blocking player's shield down. |

### Unarmed Power (`unarmed-power`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unarmed Power" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/power.3d5833febc32-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Unarmed Power" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/power.bd729b41e63c-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Unarmed Power, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/power-pack.203141bbce68-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unarmed Power, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/power-pack.a33732cc2d6f-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unarmed Power, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/power-plain.ead562178e77-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unarmed Power, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/power-plain.e08ca756dd35-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

7 levels · 6 knowledge, then 3 per level

While neither hand holds a melee tool, attack damage gains a `MULTIPLY_SCALAR_1` modifier of level percent times `damageFactor`, reapplied when your hands change. XP per hit is 0.321 times level percent times damage.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `damageFactor` | `2.57` | Attack-damage multiplier reached at full level percent. |
| `masterworkAttackSpeedBonus` | `0.25` | Attack speed multiplier a masterworked player gains bare-handed; 0.25 recharges punches 25% faster. |

### Glass Cannon (`unarmed-glass-cannon`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Glass Cannon" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/glass_cannon.cf0c164e7354-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Glass Cannon" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/glass_cannon.d760e45188bb-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Glass Cannon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/glass_cannon-pack.fd4009e3aec6-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Glass Cannon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/glass_cannon-pack.bf7914ee958b-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Glass Cannon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/glass_cannon-plain.877a24c03a25-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Glass Cannon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/glass_cannon-plain.40a7b9619727-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

7 levels · 6 knowledge, then 3 per level

With no armor, your fist becomes `fist * (maxDamageFactor + level * maxDamagePerLevelMultiplier)` plus `perLevelBonusMultiplier` per learned level; with any armor, it becomes `fist - (fist * armor)` plus that same flat bonus, and both branches keep the higher of the result and the fist, so Glass Cannon never lowers a punch. What this adds over the fist is Glass Cannon's share. Armor is Adapt's fraction summed across the four slots; a leather helmet is 0.04, an iron helmet is 0.08, and a diamond helmet is 0.12.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `perLevelBonusMultiplier` | `0.25` | Flat health points of bonus damage per learned level, added in both branches. |
| `maxDamageFactor` | `2.0` | Damage multiplier at zero armor before the per-level term. |
| `maxDamagePerLevelMultiplier` | `0.15` | Extra zero-armor multiplier per learned level. |
| `masterworkShatterRange` | `3.5` | Radius in blocks of the masterwork shatter around an armorless kill. |
| `masterworkShatterForce` | `0.8` | Knockback of the masterwork shatter. |
| `masterworkShatterUpwardForce` | `0.3` | Upward part of the masterwork shatter knockback. |
| `masterworkShatterMaxTargets` | `8` | Most enemies one masterwork shatter hits. |

### Battering Charge (`unarmed-battering-charge`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Battering Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/battering_charge.09cd4aadd27c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Battering Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/battering_charge.1840f4cb477a-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Battering Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/battering_charge-pack.78042421ebe6-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Battering Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/battering_charge-pack.1949e6f996ec-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Battering Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/battering_charge-plain.fe28ebe0fb49-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Battering Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/battering_charge-plain.c2a74180b008-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge

A sprinting hit with empty hands, or with a shield in either hand, adds flat damage and knockback along your look; the movement sample must be under 750 ms old, so a sprint flag while standing still does not count. A shield shows the cooldown on that item, fists use an internal cooldown, and riding disables the charge. With the Adapt client mod and arming turned on, each arming also readies one lunge dash: the next sprinting attack within three seconds spends it.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `damageBase` | `0.5` | Flat health points added to the impact at level percent 0. |
| `damageFactor` | `4.2` | Extra flat damage at full level percent. |
| `knockbackBase` | `0.5` | Velocity added to the target along your look direction at level percent 0. |
| `knockbackFactor` | `1.2` | Extra knockback velocity at full level percent. |
| `cooldownTicksBase` | `80` | Ticks between charges at level percent 0. |
| `cooldownTicksFactor` | `50` | Ticks removed at full level percent, floored at 10. |
| `minimumVelocitySquared` | `0.05` | Squared horizontal blocks per tick you must actually be moving. Sprinting is roughly 0.08. |
| `xpPerDamage` | `3.3` | Unarmed XP per point of the resulting hit damage. |
| `primedTrailIntervalMillis` | `120` | Milliseconds between dust puffs while the charge is primed. |

### Combo Chain (`unarmed-combo-chain`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Combo Chain" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/combo_chain.e0770f7686b9-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Combo Chain" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/combo_chain.e1af9b36e10a-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Combo Chain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/combo_chain-pack.cc5f0118dfae-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Combo Chain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/combo_chain-pack.be27b599a53d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Combo Chain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/combo_chain-plain.a191ea3925d8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Combo Chain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/combo_chain-plain.0527f074ee6e-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

6 levels · 4 knowledge, then 3 per level

Only the main hand is checked: consecutive punches add stacks of bonus damage, a punch into a target that is still flinching from your last hit counts too (at most one every 250 ms), and a missed swing after the grace window clears the chain.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `maxStacksBase` | `2` | Stack ceiling at level percent 0. |
| `maxStacksFactor` | `8` | Extra stack ceiling at full level percent. |
| `damagePerStackBase` | `0.2` | Flat health points of bonus damage per stack at level percent 0. |
| `damagePerStackFactor` | `0.85` | Extra damage per stack at full level percent. |
| `comboWindowMillisBase` | `1300` | Milliseconds allowed between hits at level percent 0. |
| `comboWindowMillisFactor` | `1400` | Extra window milliseconds at full level percent, floored at 250. |
| `missResetGraceMillis` | `280` | Milliseconds after a hit during which a whiffed swing does not break the chain. |
| `xpPerBonusDamage` | `4.1` | Unarmed XP per point of combo bonus damage dealt. |
| `masteryRushdownOpeningStacks` | `3` | Mastery Rushdown: combo stacks a sprinting first punch starts at. |

### Disarm (`unarmed-disarm`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Disarm" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/disarm.54d13684d582-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Disarm" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/disarm.8d00f3f1f9f9-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Disarm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/disarm-pack.6064626b63fc-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Disarm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/disarm-pack.247790a1af79-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Disarm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/disarm-plain.308cb2ef7b9b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Disarm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/disarm-plain.ff38a172817b-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 5 knowledge, then 4 per level

A bare-hand hit can knock the target's main-hand item away, or an off-hand shield if the main hand is empty. A player's item always drops. A mob's item drops only at that slot's own death drop chance and is otherwise lost, so a disarm never yields more than a kill. Armor knocked off a mob follows the same rule. A Backpack whose window is open is never knocked away. Players never lose armor, and skeletal servants are never disarmed.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `allowDisarmPlayers` | `true` | False limits disarms to mobs. |
| `mobArmorDropChance` | `0.5` | Chance a successful disarm on a mob also knocks off one worn armor piece, 0-1. The piece drops only at that slot's death drop chance and is otherwise lost. |
| `chanceBase` | `0.04` | Disarm chance per hit at level percent 0, 0-1. |
| `chanceFactor` | `0.18` | Extra chance at full level percent, capped at 1. |
| `pickupDelayTicks` | `60` | Ticks before anyone can pick the knocked item back up. |
| `targetCooldownMillis` | `8000` | Milliseconds before the same target can be disarmed again. |
| `xpPerDisarm` | `28` | Unarmed XP per successful disarm. |

### Pressure Point (`unarmed-pressure-point`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pressure Point" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/pressure_point.5c140c45b53e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Pressure Point" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/pressure_point.5de8ec5a156d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Pressure Point, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/pressure_point-pack.fcb9704e131d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pressure Point, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/pressure_point-pack.daf840430bd5-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pressure Point, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/pressure_point-plain.7b5838b8147a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pressure Point, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/pressure_point-plain.ba5351381150-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge, then 3 per level

Bare-hand hits apply Slowness, and Weakness once it is unlocked, raising the current amplifier by one up to the cap and refreshing the duration.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `maxSlownessAmplifierBase` | `0` | Highest Slowness amplifier at level percent 0. |
| `maxSlownessAmplifierFactor` | `2` | Extra amplifier headroom at full level percent. |
| `slownessDurationTicks` | `60` | Ticks of Slowness applied per strike. |
| `weaknessUnlockPercent` | `0.6` | Level percent at which Weakness starts being applied too. |
| `maxWeaknessAmplifier` | `1` | Highest Weakness amplifier once unlocked. |
| `weaknessDurationTicks` | `50` | Ticks of Weakness applied per strike. |
| `xpPerStrike` | `3.1` | Unarmed XP per strike. |
| `masterworkSpreadRadius` | `4` | Radius in blocks a masterworked pressured victim's effects jump to the nearest enemy. |

### Shockwave Clap (`unarmed-shockwave-clap`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shockwave Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/shockwave_clap.48d36bb3003b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Shockwave Clap" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/shockwave_clap.f9ddab69419f-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Shockwave Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/shockwave_clap-pack.76035cb72735-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shockwave Clap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/shockwave_clap-pack.a47bba28ec7f-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shockwave Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/shockwave_clap-plain.2375bc6897eb-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shockwave Clap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/shockwave_clap-plain.5b9e8f19a551-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 6 knowledge, then 5 per level

With both hands free of tools, sneak and left-click air or a block to shove entities in a cone backward and upward, dealing no damage. Hunger is spent before targets are resolved, and your pets are never thrown.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `rangeBase` | `3.5` | Cone reach in blocks at level percent 0. |
| `rangeFactor` | `3` | Extra reach in blocks at full level percent. |
| `forceBase` | `0.8` | Outward velocity applied to each target at level percent 0. |
| `forceFactor` | `1.2` | Extra outward velocity at full level percent. |
| `upwardForceBase` | `0.25` | Upward velocity component at level percent 0. |
| `upwardForceFactor` | `0.2` | Extra upward velocity at full level percent. |
| `coneDotThreshold` | `0.45` | Dot product against your look direction a target must exceed. Lower widens the cone. |
| `cooldownMillisBase` | `10000` | Milliseconds between claps at level percent 0. |
| `cooldownMillisFactor` | `6000` | Milliseconds removed at full level percent, floored at 1000. |
| `hungerCost` | `2` | Food points spent per clap. The clap fails if you have less. |
| `xpPerTargetHit` | `14` | Unarmed XP per target actually knocked back. |
| `maxCandidatesPerActivation` | `16` | Nearby living entities inspected per clap, hard-capped at 32. |
| `maxAffectedPerActivation` | `12` | Targets knocked back per clap, hard-capped at 16 and by the candidate limit. |
| `maxTargetFxPerActivation` | `8` | Knocked-back targets that get their own cloud particles, hard-capped at 12. |
| `masterworkDamage` | `2` | Damage a masterworked clap deals to every enemy it pushes. |

### Iron Fists (`unarmed-iron-fists`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/iron_fists.7d064856020f-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Iron Fists" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/iron_fists.a9e2c0072942-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/iron_fists-pack.c7f1d7bd2437-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Iron Fists, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/iron_fists-pack.5b2c3bf41c4b-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/iron_fists-plain.d67ffc32a7a8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Iron Fists, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/iron_fists-plain.94b926e3b893-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge, then 3 per level

Bare-hand hits deal flat bonus damage. Punching dirt, sand, leaves, or any block at or under the softness threshold applies a block-break-speed modifier of `0.2 * (amplifier + 1)`, not a Haste potion.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `damageBase` | `0.5` | Flat health points added per hit at level percent 0. |
| `damageFactor` | `2.5` | Extra flat damage at full level percent. |
| `softBlockMaxHardness` | `0.8` | Highest block hardness that still counts as soft. |
| `hasteDurationTicks` | `25` | Ticks the mining buff lasts after each punch. 0 disables it. |
| `hasteAmplifierFactor` | `2` | Amplifier reached at full level percent. |
| `xpPerHit` | `2.4` | Unarmed XP per bare-hand hit. |

### Grapple (`unarmed-grapple`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grapple" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/grapple.b77b442a686c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Grapple" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/grapple.d6a1f35e329f-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Grapple, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/grapple-pack.0a48142857aa-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grapple, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/grapple-pack.8fe33f9e2320-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grapple, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/grapple-plain.84363693c17a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grapple, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/grapple-plain.1c6f8549968d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 6 knowledge, then 5 per level

With both hands free of tools, sneak and punch to grab a target. Keep sneaking to carry it in front of you. With the Adapt client you can see the carrier brace both arms. Punch again or release sneak to throw the target where you look, subject to your release preference. The throw starts the cooldown. You can grab another player where PvP is allowed. Bosses are immune.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `forceBase` | `0.9` | Throw velocity along your look direction at level percent 0. |
| `forceFactor` | `1.4` | Extra throw velocity at full level percent. |
| `upwardBoost` | `0.2` | Upward velocity component at level percent 0. |
| `upwardBoostFactor` | `0.25` | Extra upward component at full level percent. |
| `maxHurlRange` | `6` | Blocks the target may be from you when the hurl resolves, or it is cancelled. |
| `grabTimeoutMillis` | `5000` | Milliseconds an unused grab stays held. |
| `cooldownMillisBase` | `9000` | Milliseconds between grapples at level percent 0. |
| `cooldownMillisFactor` | `5000` | Milliseconds removed at full level percent, floored at 1000. |
| `exhaustionPerThrow` | `2.0` | Exhaustion added to you per throw. 0 disables the cost. |
| `xpPerHurl` | `32` | Unarmed XP per throw. |
| `maxHoldMassBase` | `40` | On modded servers: heaviest creature a hold can lift at level 1. |
| `maxHoldMassFactor` | `80` | On modded servers: holdable mass added at max level. |
| `masterworkLandingRange` | `2.5` | Radius in blocks of the masterwork shockwave where a hurled creature lands. |
| `masterworkLandingForce` | `0.7` | Knockback of the masterwork landing shockwave. |
| `masterworkLandingUpwardForce` | `0.3` | Upward part of the masterwork landing shockwave knockback. |
| `masterworkLandingMaxTargets` | `8` | Most enemies one masterwork landing shockwave pushes. |
| `landingDamageBase` | `2` | Damage a hurled creature takes where Grapple lands it at level 1, as pairs deal it. |
| `landingDamageFactor` | `4` | Additional landing damage granted at max level. |
| `masterworkMaxFlightTicks` | `60` | Longest a masterwork hurl is followed for its landing, in ticks. |
| `masteryWrestlerWeaknessAmplifier` | `0` | Mastery Wrestler: Weakness amplifier on a grabbed player while held; 0 is Weakness I. |

### Second Wind (`unarmed-second-wind`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/second_wind.3a9d57e77ab1-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Second Wind" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/second_wind.9918c8c48fa1-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Second Wind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/second_wind-pack.9ae325977153-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Second Wind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/second_wind-pack.d1dc600b7a5e-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Second Wind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/second_wind-plain.754f112f564a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Second Wind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/second_wind-plain.d2d52c6ee90b-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge, then 3 per level

A direct bare-hand kill on a non-player mob restores hunger and saturation and starts Regeneration. Friendly targets, including your pets, are skipped, food is clamped to 20, and saturation is clamped to your current food level.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `foodRestoreBase` | `1` | Food points restored per kill at level percent 0. |
| `foodRestoreFactor` | `4` | Extra food points at full level percent. |
| `saturationRestore` | `1.5` | Saturation restored per kill. |
| `regenDurationTicksBase` | `40` | Ticks of Regeneration at level percent 0. |
| `regenDurationTicksFactor` | `80` | Extra ticks at full level percent, floored at 20. |
| `regenAmplifier` | `0` | Amplifier of the Regeneration burst. |
| `cooldownMillis` | `3000` | Milliseconds between triggers. |
| `xpPerSecondWind` | `18` | Unarmed XP per trigger. |
| `masterworkComboExtensionMillis` | `2000` | Masterwork: milliseconds a bare-hand kill holds the Combo Chain window open past its usual length, until the next hit. Needs Combo Chain. |

### Meditation (`unarmed-meditation`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Meditation" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/meditation.674b56b697bb-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Meditation" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/meditation.70e2376818e2-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Meditation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/meditation-pack.ecfc322eb986-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Meditation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/meditation-pack.280631de20bb-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Meditation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/meditation-plain.15ca67036b64-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Meditation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/unarmed/meditation-plain.82254a6a71c3-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 5 knowledge, then 4 per level

With both hands completely empty, after the combat lockout, sneak and stand still to gain absorption once per second up to the cap. Moving, releasing sneak, picking an item up, or dealing or taking a hit ends it.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `absorptionCapBase` | `2` | Absorption health points you can hold at level percent 0. |
| `absorptionCapFactor` | `10` | Extra absorption cap at full level percent. |
| `gainPerPulse` | `0.5` | Absorption health points gained each second while meditating. |
| `combatLockoutMillis` | `8000` | Milliseconds after any combat before meditation can resume. |
| `stationaryEpsilonSquared` | `0.01` | Squared blocks of drift per pulse still treated as standing still. |
| `xpPerPulse` | `1.2` | Silent Unarmed XP per pulse. |
| `masterworkCombatLockoutMillis` | `2000` | Milliseconds after combat before a masterworked player's meditation can resume. |
| `masterworkStationaryEpsilonSquared` | `0.04` | Maximum squared movement distance still considered stationary for a masterworked player. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/unarmed.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole Unarmed skill on or off. |
| `skillColor` | `"&e"` | Legacy ampersand color code used for Unarmed in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `combat`, `kill`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `combat = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `damageXPMultiplier` | `5.0` | Skill XP per point of damage you deal without a melee tool. |
| `killXp` | `300` | Skill XP for a kill made without a melee tool. |
| `cooldownDelay` | `1250` | Milliseconds between XP awards for unarmed damage. |
| `challengeUnarmedReward` | `500` | Knowledge paid by the hit-count challenges. |
| `challengeUnarmedDmgReward` | `500` | Knowledge paid by the damage challenges. |
| `challengeUnarmedKillsReward` | `750` | Knowledge paid by the kill challenges. |
| `challengeUnarmedCritReward` | `750` | Knowledge paid by the falling-hit challenges. |
| `challengeUnarmedHeavyReward` | `750` | Knowledge paid by the heavy-hit challenges. |
| `masterworkFrontalBlock` | `0.5` | Masterwork: share of frontal damage a bare-handed sneak blocks. `0.5` halves the hit. |
| `masterworkDeflectMillis` | `300` | Masterwork: how long after starting a sneak a projectile is deflected, in milliseconds. |
| `masterworkDeflectStacks` | `2` | Masterwork: Combo Chain stacks a deflect adds. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_unarmed_100` | 100 | `challengeUnarmedReward` |
| `challenge_unarmed_1k` | 1000 | `challengeUnarmedReward` x 3 |
| `challenge_unarmed_10k` | 10000 | `challengeUnarmedReward` x 8 |
| `challenge_unarmed_dmg_1k` | 1000 | `challengeUnarmedDmgReward` |
| `challenge_unarmed_dmg_10k` | 10000 | `challengeUnarmedDmgReward` x 3 |
| `challenge_unarmed_kills_25` | 25 | `challengeUnarmedKillsReward` |
| `challenge_unarmed_kills_250` | 250 | `challengeUnarmedKillsReward` x 3 |
| `challenge_unarmed_crit_25` | 25 | `challengeUnarmedCritReward` |
| `challenge_unarmed_crit_250` | 250 | `challengeUnarmedCritReward` x 3 |
| `challenge_unarmed_heavy_25` | 25 | `challengeUnarmedHeavyReward` |
| `challenge_unarmed_heavy_250` | 250 | `challengeUnarmedHeavyReward` x 3 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Unarmed upgrades](/adapt/upgrades/unarmed).
