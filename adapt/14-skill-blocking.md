---
title: "Skill - Blocking"
description: "Blocking XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T12:44:23.032Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Blocking gains XP when damage is taken while a shield is raised. Its 14 adaptations cover timed guards, counters, projectile reflection, stationary defense, armor repair, ally protection, shield recovery, Multi-Armor, and recipes for chainmail, saddles, horse armor, and an upgraded shield.

[Watch the Blocking Masterwork walkthrough](/adapt/masterworks/blocking) to see **Guard Chain**, the 4 masteries, the capstone and each adaptation’s bonuses.

## Earning XP

A shield must actually prevent damage for the hit to earn XP or advance blocked-hit milestones. Eligible hits pay `blockedDamageXpMultiplier` per point of damage prevented, at least `blockedAttackMinXp`, on the shared cooldown and record the damage prevented; more than five credited damage counts as a heavy block. Each attacker supplies up to your maximum health in blocked-damage credit over ten minutes. If `passiveXpForUsingShield` is above zero, silent pulse XP requires an actively raised shield and a qualifying block within the last 2500 ms.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/blocking/level_up.e53d7bc52b96-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/blocking/level_up-pack.f39ffeb99328-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/blocking/level_up-plain.b5db356ec727-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player preferences

Every adaptation has an enable switch in the bottom settings row of its level screen. Server policy controls which choices are available; settings change only your player profile. Defaults preserve the standard behavior.

| Adaptation | Personal controls |
| --- | --- |
| Bastion Stance | Require sneak-blocking or activate whenever blocking. |
| Bulwark Bash | Require sneaking during the jumping bash; ignore passive mobs or exclude players. Sprint first, then jump and sneak for the stricter gesture. |
| Counter Guard | Exclude players from retaliation. |
| Interpose | Protect all permitted nearby players or only the same scoreboard team; keep 0%, 25%, or 50% shield durability after the full redirect cost. |
| Mirror Block | Exclude projectiles shot by players from reflection. Excluded projectiles follow ordinary blocking and damage rules. |
| Multi Armor | Enable ground and falling swaps independently; trigger falling swaps after 4, 8, or 12 blocks. |
| Perfect Guard | Disable retaliatory stagger while retaining the timed block. |
| Shield Wall | Protect all permitted nearby players or only the same scoreboard team. |
| Shieldbearer's Resolve | Toggle resistance and faster shield recovery independently. |
| Tempered Guard | Toggle shield and armor repair independently. |

The armor, saddle, and phalanx crafting adaptations have the enable switch. Disabling Multi Armor preserves merged item contents. Personal reserve checks decline the whole action; accepted effects retain their existing costs and cooldowns.

## Adaptations

Damage to another entity also runs the normal PvP and PvE checks.

### Multi-Armor (`blocking-multiarmor`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Multi-Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/multiarmor.2143439b7ee1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Multi-Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/multiarmor.c109636c250d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Multi-Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/multiarmor-pack.c76eaead58a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Multi-Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/multiarmor-pack.4e7cf764ffca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Multi-Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/multiarmor-plain.566a6fa774a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Multi-Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/multiarmor-plain.8c453a516544-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 3 knowledge

Left-click an elytra onto a chestplate, or the reverse, to merge them. One of the two items must be an elytra. Worn, the item is a chestplate on the ground and becomes an elytra once fall distance passes 4 blocks. Swaps are limited to once every 3000 ms. Sneak-drop returns both parts with names, enchantments, damage, lore, and other plugins' item data. The worn part keeps its own lore, including custom enchantment lines from other plugins, with the MultiArmor lines added below it; Adapt identifies merged items by item data, not lore. Destroying the merged item destroys its contents.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `startingSlots` | `1` | Items that can be merged into one MultiArmor before level is added. The cap is this plus your level. |
| `masterworkSwapCooldownMillis` | `250` | Wait between chestplate and elytra swaps while Blocking is masterworked, in milliseconds. |

### Chains of Mephistopheles (`blocking-chainarmorer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chains of Mephistopheles" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/chainarmorer.a8ed01caa432-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chains of Mephistopheles" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/chainarmorer.16af17c3febf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chains of Mephistopheles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/chainarmorer-pack.43baccce37d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chains of Mephistopheles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/chainarmorer-plain.97fc5cfa200c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 1 knowledge

Adds the four vanilla armor shapes as `blocking-chainarmorer-helmet`, `blocking-chainarmorer-chestplate`, `blocking-chainarmorer-leggings`, and `blocking-chainarmorer-boots`, all from `IRON_NUGGET`. `permanent` defaults to `true`, so learning it cannot be undone. No adaptation-specific config keys.

### Craftable Saddle (`blocking-saddlecrafter`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Craftable Saddle" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/saddlecrafter.7fd728d6da9a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Craftable Saddle" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/saddlecrafter.2704b745912c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Craftable Saddle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/saddlecrafter-pack.16722a476448-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Craftable Saddle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/saddlecrafter-plain.2c5bc2a008fb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 1 knowledge

Adds `blocking-saddlecrafter`: five `LEATHER` shaped `I I` over `III`. `permanent` defaults to `true`, so learning it cannot be undone. No adaptation-specific config keys.

### Craftable Horse Armor (`blocking-horsearmorer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Craftable Horse Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/horsearmorer.494c8210e935-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Craftable Horse Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/horsearmorer.557af558dcf3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Craftable Horse Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/horsearmorer-pack.197347802b32-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Craftable Horse Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/horsearmorer-plain.48f9bcdf5a3b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 1 knowledge

Adds `blocking-horsearmorerleather`, `blocking-horsearmoreriron`, `blocking-horsearmorergold`, and `blocking-horsearmorerdiamond`: a center `SADDLE` ringed by eight `LEATHER`, `IRON_INGOT`, `GOLD_INGOT`, or `DIAMOND`. `permanent` defaults to `true`, so learning it cannot be undone.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `masteryArmorerReduction` | `0.45` | Mastery Armorer: share of damage a mount no longer takes while its rider holds a raised shield. |

### Counter Guard (`blocking-counter-guard`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Counter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/counter_guard.1bd870013251-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Counter Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/counter_guard.d93f078b9de1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Counter Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/counter_guard-pack.19d1528935c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Counter Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/counter_guard-plain.ebddd1eedd62-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 5 per level

Each hit blocked with a shield adds a counter stack. A later incoming hit can spend stacks and damage the attacker. Projectile hits reflect onto the shooter, not the projectile. Stack gains and spends show `Counter Guard current/max` on the action bar.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `baseStacks` | `2` | Stack cap at level 1. |
| `stackFactor` | `8` | Extra stack cap added across the full level range. |
| `reflectChanceBase` | `0.08` | Chance per incoming hit to reflect at level 1, 0 to 1. |
| `reflectChanceFactor` | `0.27` | Extra reflect chance added across the full level range. |
| `maxReflectChance` | `0.6` | Ceiling on reflect chance no matter the level. |
| `baseReflectDamage` | `1` | Health points reflected at level 1 before the per-stack bonus. |
| `reflectDamageFactor` | `3.5` | Extra reflected health points added across the full level range. |
| `damagePerStack` | `0.28` | Extra reflected health points per stack you currently hold. |
| `stackCostOnReflect` | `1` | Stacks spent per reflect. |
| `xpPerReflectedDamage` | `5.0` | Skill XP per health point reflected. |

### Bastion Stance (`blocking-bastion-stance`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bastion Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bastion_stance.776c81fa4216-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bastion Stance" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bastion_stance.0ecb8c95e4bf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bastion Stance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bastion_stance-pack.9a7ad557a6b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bastion Stance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bastion_stance-pack.175c3fbb2ff8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bastion Stance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bastion_stance-plain.b32722d6a62b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bastion Stance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bastion_stance-plain.563f19f6c5c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Sneak while standing still and blocking with a shield in either hand to hold knockback resistance and reduced projectile damage. The shield may be raised before or after sneak starts. The stance drops when sneak stops, blocking stops, the shield is gone, or the mode leaves Survival or Adventure. Knockback resistance is applied as `KNOCKBACK_RESISTANCE` and `EXPLOSION_KNOCKBACK_RESISTANCE` attribute modifiers.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `knockbackReductionBase` | `0.18` | Knockback resistance at level 1, 0 to 1. |
| `knockbackReductionFactor` | `0.52` | Extra knockback resistance added across the full level range. |
| `maxKnockbackReduction` | `0.75` | Ceiling on knockback resistance. |
| `projectileReductionBase` | `0.12` | Fraction of projectile damage removed at level 1. |
| `projectileReductionFactor` | `0.5` | Extra projectile damage reduction added across the full level range. |
| `maxProjectileReduction` | `0.7` | Ceiling on projectile damage reduction. |
| `projectileNegateChanceBase` | `0.05` | Chance to cancel a projectile hit outright at level 1, 0 to 1. |
| `projectileNegateChanceFactor` | `0.22` | Extra negate chance added across the full level range. |
| `maxProjectileNegateChance` | `0.35` | Ceiling on negate chance. |
| `xpPerMitigatedDamage` | `2.5` | Skill XP per health point of projectile damage removed. |
| `xpOnNegate` | `8.0` | Skill XP for a full projectile negate. |

### Mirror Block (`blocking-mirror-block`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mirror Block" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/mirror_block.ea093eaa0462-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mirror Block" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/mirror_block.fd419dc06929-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mirror Block, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/mirror_block-pack.8876c0d0c252-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mirror Block, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/mirror_block-pack.d5eceac1993d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mirror Block, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/mirror_block-plain.a641bd1b0b0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mirror Block, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/mirror_block-plain.d153e74f0c24-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

While blocking with a shield, an incoming projectile can be sent back at its shooter. A projectile that was already reflected cannot be reflected again, including after a Ricochet Bolt bounce.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `reflectChanceBase` | `0.1` | Chance to reflect an incoming projectile at level 1, 0 to 1. |
| `reflectChanceFactor` | `0.35` | Extra reflect chance added across the full level range. |
| `maxReflectChance` | `0.7` | Ceiling on reflect chance. |
| `reflectedDamageFactorBase` | `0.45` | Fraction of the original damage the reflected shot carries at level 1. |
| `reflectedDamageFactorIncrease` | `0.35` | Extra damage fraction added across the full level range. |
| `maxReflectedDamageFactor` | `0.95` | Ceiling on reflected damage fraction. |
| `reflectVelocityFactorBase` | `0.42` | Fraction of the original speed the reflected shot flies at, at level 1. |
| `reflectVelocityFactor` | `0.45` | Extra speed fraction added across the full level range. |
| `maxReflectVelocityFactor` | `1.1` | Ceiling on reflected speed fraction. |
| `cooldownMillisBase` | `2000` | Milliseconds between reflects at level 1. |
| `cooldownMillisFactor` | `1200` | Milliseconds of that cooldown removed at max level. |
| `minReflectedVelocitySquared` | `0.08` | Squared speed below which the incoming shot is too slow to bounce meaningfully. |
| `fallbackReflectedSpeed` | `0.95` | Speed given to a reflected shot when the incoming velocity was under that threshold. |
| `xpOnReflect` | `8` | Skill XP per projectile reflected. |
| `masterworkWindowMillis` | `300` | How soon after raising the shield a shot still counts as timed while Blocking is masterworked, in milliseconds. |

### Bulwark Bash (`blocking-bulwark-bash`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bulwark Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bulwark_bash.7ed8632f778d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bulwark Bash" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bulwark_bash.7dddb49c5a98-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bulwark Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bulwark_bash-pack.1c6bcc4274f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bulwark Bash, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bulwark_bash-pack.970be9ddd9f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bulwark Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bulwark_bash-plain.470b45e3c62a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bulwark Bash, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/bulwark_bash-plain.14b90cb268d6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

With a shield in the off hand and not on cooldown, sprint, jump, and strike while falling. Only the struck entity takes bonus damage. Other entities in range are knocked back and slowed. The bash has its own cooldown; the shield stays usable for blocking.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `baseDamage` | `1.0` | Health points added to the primary hit before the level bonus. |
| `damageBonusBase` | `0.3` | Extra health points on the primary hit at level 1. |
| `damageBonusFactor` | `2.2` | Extra health points added across the full level range. |
| `rangeBase` | `2.4` | Shockwave radius in blocks at level 1. |
| `rangeFactor` | `1.8` | Extra radius in blocks added across the full level range. |
| `knockbackBase` | `0.6` | Horizontal launch strength at level 1. |
| `knockbackFactor` | `0.6` | Extra horizontal launch added across the full level range. |
| `upwardKnockbackBase` | `0.18` | Vertical launch strength at level 1. |
| `upwardKnockbackFactor` | `0.14` | Extra vertical launch added across the full level range. |
| `stunTicksBase` | `18` | Slowness duration in ticks at level 1. Never less than 10. |
| `stunTicksFactor` | `24` | Extra slowness ticks added across the full level range. |
| `stunAmplifierBase` | `2` | Slowness amplifier at level 1. |
| `stunAmplifierFactor` | `1` | Extra amplifier added across the full level range. |
| `cooldownTicksBase` | `220` | Bash cooldown in ticks at level 1. Never less than 20. |
| `cooldownTicksFactor` | `120` | Ticks of that cooldown removed at max level. |
| `minFallDistanceForCrit` | `0.08` | Blocks you must have fallen for the hit to count as a jump crit. |
| `recentSprintWindowMillis` | `900` | How long after you stop sprinting the bash still counts you as sprinting. |
| `xpPerTargetHit` | `8` | Skill XP per target affected by the bash. |
| `maxCandidatesPerActivation` | `16` | Nearby living entities inspected per bash. |
| `maxAffectedPerActivation` | `12` | Targets actually affected per bash, primary included. |
| `maxTargetFxPerActivation` | `6` | Affected targets that get their own impact particles. |
| `masteryShieldsmithResistanceTicks` | `60` | Mastery Shieldsmith: how long a shield bash gives Resistance, in ticks. |

### Shield Wall (`blocking-shield-wall`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shield_wall.9699a86ae4d9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shield Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shield_wall.e9de77fd464b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shield Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shield_wall-pack.38aa10f81fd5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shield Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shield_wall-pack.aa9567835013-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shield Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shield_wall-plain.e7da54b0f4df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shield Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shield_wall-plain.0237169d9d0f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

While blocking, projectile damage to players behind the shield is reduced for blockers in range, inside the arc, and facing the shot. The strongest reduction wins. Only players are covered, and the XP goes to the blocker.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `rangeBase` | `3.0` | Blocks between blocker and ally allowed at level 1. |
| `rangeFactor` | `4.0` | Extra range in blocks added across the full level range. |
| `arcDegreesBase` | `60` | Width of the protection cone in degrees at level 1. |
| `arcDegreesFactor` | `90` | Extra cone degrees added across the full level range. |
| `damageReductionBase` | `0.18` | Fraction of the projectile's damage removed at level 1. |
| `damageReductionFactor` | `0.5` | Extra damage reduction added across the full level range. |
| `maxDamageReduction` | `0.6` | Ceiling on damage reduction. |
| `minFacingAlignment` | `0.1` | How squarely the blocker must face into the incoming shot to count. |
| `xpPerDamageShielded` | `3.0` | Skill XP per health point of damage taken off the ally. |

### Perfect Guard (`blocking-perfect-guard`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Perfect Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/perfect_guard.9d7c59edefa3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Perfect Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/perfect_guard.18bfebecf68c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Perfect Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/perfect_guard-pack.c435347bb75e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Perfect Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/perfect_guard-pack.b64b8d3b48aa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Perfect Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/perfect_guard-plain.f8be6d0741d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Perfect Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/perfect_guard-plain.1eaba132aa37-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 4 per level

A hit that lands while the shield is still coming up, or soon after it is up, cancels when you face it, melee or projectile. A shield held longer blocks the ordinary way. A living attacker that can be damaged is slowed and knocked back.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `raiseDelayMillis` | `250` | Milliseconds a raised shield takes to start blocking. Hits in this time are guarded too, and the timed window follows it. |
| `windowMillisBase` | `150` | Milliseconds after the shield comes up in which a hit is parried, at level 1. |
| `windowMillisFactor` | `150` | Extra window milliseconds added across the full level range. |
| `staggerTicksBase` | `20` | Slowness duration in ticks put on the attacker at level 1. |
| `staggerTicksFactor` | `40` | Extra stagger ticks added across the full level range. |
| `staggerAmplifierBase` | `1` | Slowness amplifier at level 1. |
| `staggerAmplifierFactor` | `2` | Extra amplifier added across the full level range. |
| `staggerKnockback` | `0.55` | Shove strength applied to the staggered attacker. |
| `minFacingAlignment` | `0.15` | How squarely you must face the attacker for the parry to count. |
| `cooldownMillis` | `1500` | Milliseconds between successful parries. |
| `xpOnNegate` | `14` | Skill XP per hit negated. |
| `masterworkCooldownMillis` | `0` | Cooldown between parries while Blocking is masterworked, in milliseconds. |
| `masteryTurnaboutWindowMillis` | `100` | Mastery Turnabout: how much longer the Perfect Guard timing window is, in milliseconds. |

### Tempered Guard (`blocking-tempered-guard`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tempered Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/tempered_guard.78716771935d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tempered Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/tempered_guard.44a3ba7b0e20-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tempered Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/tempered_guard-pack.2e64d67c27ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tempered Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/tempered_guard-plain.a26a7c0f4a20-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 4 per level

When a blocked hit spends shield durability, a roll may repair the shield first, then the first damaged armor piece. One repair restores at most `maxWearShareRepaired` of the durability that hit wore off the shield (rounded down, at least 1), shared between shield and armor.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `repairChanceBase` | `0.15` | Chance per blocked hit to repair something at level 1, 0 to 1. |
| `repairChanceFactor` | `0.4` | Extra repair chance added across the full level range. |
| `maxRepairChance` | `0.55` | Ceiling on repair chance. |
| `repairAmountBase` | `2` | Durability points restored per proc at level 1. |
| `repairAmountFactor` | `6` | Extra durability points added across the full level range. |
| `xpPerDurabilityRepaired` | `2.0` | Skill XP per durability point restored. |
| `maxWearShareRepaired` | `0.75` | Most of a blocked hit's shield wear one repair can restore, shared between shield and armor. |

### Shieldbearer's Resolve (`blocking-shieldbearers-resolve`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shieldbearer&#x27;s Resolve" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shieldbearers_resolve.072f0b60046a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shieldbearer&#x27;s Resolve" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shieldbearers_resolve.beed75700d19-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shieldbearer&#x27;s Resolve, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shieldbearers_resolve-pack.17077d8c909d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shieldbearer&#x27;s Resolve, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shieldbearers_resolve-pack.2851d9efdb38-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shieldbearer&#x27;s Resolve, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shieldbearers_resolve-plain.9c304195467b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shieldbearer&#x27;s Resolve, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/shieldbearers_resolve-plain.cd30f8e6f52b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

An axe swing that puts the shield on cooldown grants Resistance and removes part of that cooldown. No recovery happens unless the attacker swung an axe and the shield actually entered cooldown.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `recoverySpeedBase` | `0.2` | Fraction of the remaining shield cooldown removed at level 1. |
| `recoverySpeedFactor` | `0.45` | Extra fraction removed across the full level range. |
| `maxRecoverySpeed` | `0.7` | Ceiling on how much of the cooldown can be removed. |
| `resistanceAmplifierBase` | `0` | Resistance amplifier granted at level 1. |
| `resistanceAmplifierFactor` | `2.2` | Extra amplifier added across the full level range. |
| `minResistanceTicks` | `40` | Shortest Resistance duration in ticks, whatever the cooldown was. |
| `minCooldownTicks` | `20` | Shortest shield cooldown the recovery can leave behind. |
| `reprocessGuardMillis` | `500` | Milliseconds before another disable can be processed, so one axe hit does not fire twice. |
| `xpOnResolve` | `12` | Skill XP per recovery. |

### Phalanx Crafter (`blocking-phalanx-crafter`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phalanx Crafter" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/phalanx_crafter.42fdfad78146-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phalanx Crafter" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/phalanx_crafter.9ad53e511335-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Phalanx Crafter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/phalanx_crafter-pack.dedd778b07ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Phalanx Crafter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/phalanx_crafter-plain.9656cf28d40c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

2 levels · 2 knowledge, then 3 per level

Level 1 adds a shaped crafting-table recipe for an ordinary shield. Level 2 upgrades an existing shield into a Netherite-Reinforced Shield that blocks like a normal shield, has 1,200 maximum durability, is fully repaired, keeps the input enchantments and banner face, and uses a gold display name. Crafting the netherite recipe below level 2 is cancelled with a deny sound. Any existing banner base color or pattern, including an explicitly white face, is preserved. A shield with no banner face receives a black face with an orange border and a light-gray rhombus.

Level 1 field shield (`W` = white wool, `P` = oak planks, `I` = iron ingot):

```none
WWW
PIP
.P.
```

Level 2 reinforced shield (`N` = netherite ingot, `S` = any shield):

```none
.N.
NSN
.N.
```

Recipe keys are `blocking-phalanx-field-shield` (`WHITE_WOOL` x3 on top, `OAK_PLANKS` / `IRON_INGOT` / `OAK_PLANKS` in the middle, one `OAK_PLANKS` below center, giving a plain `SHIELD`) and `blocking-phalanx-netherite-shield` (four `NETHERITE_INGOT` around a `SHIELD`, level 2 only). No adaptation-specific config keys.

### Interpose (`blocking-interpose`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/interpose.99ffb652d1f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Interpose" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/interpose.53482727acca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Interpose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/interpose-pack.816f65388eb8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Interpose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/interpose-pack.6de2d4ddddf7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Interpose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/interpose-plain.fb85efd2ec32-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Interpose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/blocking/interpose-plain.24f77056e25f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Sneak while blocking to pull part of a nearby ally's damage onto the shield instead of health. If several blockers qualify, the closest one takes it.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `redirectShareBase` | `0.22` | Fraction of the ally's damage pulled onto your shield at level 1. |
| `redirectShareFactor` | `0.4` | Extra redirect fraction added across the full level range. |
| `maxRedirectShare` | `0.6` | Ceiling on the redirect fraction. |
| `rangeBase` | `3.5` | Blocks between you and the ally allowed at level 1. |
| `rangeFactor` | `4.5` | Extra range in blocks added across the full level range. |
| `lowHealthThreshold` | `0.4` | Fraction of max health the ally must be at or below before Interpose fires. |
| `durabilityPerDamage` | `1.0` | Shield durability spent per health point redirected, rounded up, minimum 1. |
| `exhaustionPerRedirect` | `1.0` | Exhaustion added to you per redirect. |
| `xpPerDamageRedirected` | `3.0` | Skill XP per health point redirected. |
| `masterworkRangeMultiplier` | `2.0` | Multiplier on the reach while Blocking is masterworked. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/blocking.toml` on first load.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `enabled` | `true` | Turns the whole Blocking skill off when false. |
| `skillColor` | `"&8"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `blocked-hit`, `shield-hold`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `blocked-hit = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `challengeBlock1kReward` | `500` | XP paid by the smaller tier of each Blocking milestone pair, and by `challenge_block_5k`. |
| `cooldownDelay` | `1500` | Milliseconds between blocked-hit XP awards. |
| `passiveXpForUsingShield` | `0` | Silent XP per skill interval while actively blocking after a qualifying block within 2500 ms. 0 turns it off. |
| `blockedDamageXpMultiplier` | `6` | XP per point of damage your shield blocks. |
| `blockedAttackMinXp` | `10` | Least XP a credited blocked hit pays. |
| `masterworkRiposteMillis` | `3000` | Masterwork: how long a Perfect Guard keeps the Riposte open, in milliseconds. |
| `masterworkWallAreaMultiplier` | `2.0` | Masterwork: how many times more area Shield Wall covers during a Riposte. |
| `capstoneRiposteMillis` | `4000` | Capstone: how long a Perfect Guard keeps the Riposte open, in milliseconds. |
| `capstoneRiposteStepMillis` | `500` | Capstone: how much longer each Counter Guard strike keeps the Riposte open, in milliseconds. |
| `capstoneRiposteMaxMillis` | `6000` | Capstone: longest a Riposte can stay open with counters, in milliseconds. |

### Challenges

| Challenge | Threshold |
|---|---|
| `challenge_block_1k` | 1000 |
| `challenge_block_5k` | 5000 |
| `challenge_block_50k` | 50000 |
| `challenge_block_dmg_1k` | 1000 |
| `challenge_block_dmg_10k` | 10000 |
| `challenge_block_proj_100` | 100 |
| `challenge_block_proj_1k` | 1000 |
| `challenge_block_melee_500` | 500 |
| `challenge_block_melee_5k` | 5000 |
| `challenge_block_heavy_50` | 50 |
| `challenge_block_heavy_500` | 500 |
| `challenge_blocking_multi_200` | 200 |
| `challenge_blocking_multi_5k` | 5000 |
| `challenge_blocking_chain_25` | 25 |
| `challenge_blocking_saddle_25` | 25 |
| `challenge_blocking_horse_armor_10` | 10 |
| `challenge_blocking_counter_500` | 500 |
| `challenge_blocking_bastion_500` | 500 |
| `challenge_blocking_mirror_100` | 100 |
| `challenge_blocking_bulwark_500` | 500 |
| `challenge_blocking_shieldwall_500` | 500 |
| `challenge_blocking_shieldwall_5k` | 5000 |
| `challenge_blocking_perfect_100` | 100 |
| `challenge_blocking_perfect_1k` | 1000 |
| `challenge_blocking_tempered_500` | 500 |
| `challenge_blocking_tempered_5k` | 5000 |
| `challenge_blocking_resolve_100` | 100 |
| `challenge_blocking_resolve_1k` | 1000 |
| `challenge_blocking_phalanx_25` | 25 |
| `challenge_blocking_interpose_250` | 250 |
| `challenge_blocking_interpose_2k` | 2000 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Blocking upgrades](/adapt/upgrades/blocking).
