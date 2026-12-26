---
title: "Skill - Nether"
description: "Nether XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T11:42:18.926Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Nether gains XP from wither damage, damaging or killing the Wither, killing wither skeletons, breaking wither roses, mining nether quartz ore, nether gold ore, or ancient debris (`netherQuartzOreXp`, `netherGoldOreXp`, `ancientDebrisXp`), and killing blazes, ghasts, piglins, piglin brutes, hoglins, zoglins, magma cubes, or zombified piglins (`netherMobMaxHealthXpMultiplier` per point of maximum health). Mobs from spawners, trial spawners, spawn eggs, buckets, breeding, nether portals, or golem and snowman builds, summoned minions, grave mobs, and your own pets pay no kill XP. Placed ore pays nothing. Its 14 adaptations add fire, ghast, wither, and magma protection, lava and soul-sand movement, strider control, netherrack mining, piglin barter bonuses, Nether foods, wither loot, fire-based recovery, and thrown wither skulls, and many of those actions pay XP of their own.

Breaking a player-placed wither rose or a rejected replacement earns neither base rose XP nor rose milestone credit. Wither-hit XP requires positive final damage and uses a per-target damage allowance equal to the Wither's maximum health over ten minutes.

[Watch the Nether Masterwork walkthrough](/adapt/masterworks/nether) to see **Lavaborn**, the 2 masteries, the capstone and each adaptation’s bonuses.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/nether/level_up.726b2f057c57-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/nether/level_up-pack.f99512dc128b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/nether/level_up-plain.26f05c38c11a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Adaptations

Every adaptation has an Enabled control at the bottom of its level screen. Personal choices are saved per player; the server can lock controls and restrict choices. Full, half and quarter settings only reduce the earned server value. Defaults retain ordinary behavior unless a shared gesture needs one adaptation to take priority.

Every adaptation works in any dimension: lava, soul sand, blazes and Nether stone count wherever they are.

### Wither Resistance (`nether-wither-resist`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_resist.2e5a2961a6e2-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Wither Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_resist.e3774b5481e1-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Wither Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_resist-pack.f13698f1bb10-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wither Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_resist-plain.2fb5c1a5c774-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 5 knowledge, then 3 per level

Each worn netherite piece adds `basePieceChance + chanceAddition * level` percentage points, summed across helmet, chestplate, leggings, and boots, then clamped to 100%. With the defaults, a full netherite set at level 3 reaches that clamp.

Every wither damage attempt rolls for protection. Successful protection shows its particles and sound at most once per second for each player, including during continuous exposure to a wither rose.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `basePieceChance` | `10` | Percentage points contributed by each netherite piece before level scaling. |
| `chanceAddition` | `5` | Percentage points added per piece per adaptation level. |

### Wither Skull Throw (`nether-skull-toss`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Skull Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/skull_toss.ae2844a541c0-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Wither Skull Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/skull_toss.bbb93d51061d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Wither Skull Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/skull_toss-pack.464d8592865c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wither Skull Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/skull_toss-plain.d52dba13958c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 5 knowledge, then 10 per level

A right-click with a wither skeleton skull in the main hand fires an uncharged, non-bouncing wither skull along the aim, shows the cooldown on that item, consumes the skull except in Creative, never places the skull, and pays 100 Nether XP. A kill from 40 or more blocks completes a hidden challenge, and neutral mobs stay out of the explosion even when provoked if `ignore passiveMobs` is true.

Personal controls: Require sneak to throw (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from skull explosion damage; direct projectile hits are unchanged. |
| `baseCooldown` | `15` | Seconds between throws at level 0. |
| `levelCooldown` | `5` | Seconds removed from the cooldown per adaptation level, floored at 1 second. |
| `masterworkSeekRange` | `24` | How far ahead a thrown skull looks for a hostile to curve toward while Nether is masterworked, in blocks. |
| `masterworkSeekConeDegrees` | `30` | How wide the cone in front of you is that a seeking skull picks its target from, in degrees from your aim. |
| `masterworkSeekTurn` | `0.1` | How sharply a seeking skull turns each step, from 0 to 1. |
| `masterworkSeekTicks` | `60` | How long a seeking skull keeps turning, in ticks. |
| `witherboundRadius` | `8` | Witherbound Mastery: blocks around a mob that dies withered by you that its Wither spreads to. |

### Fire Resistance (`nether-fire-resist`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fire Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/fire_resist.2f4a06e33f73-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Fire Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/fire_resist.b00a560dc251-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Fire Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/fire_resist-pack.cd683fd11fe4-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fire Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/fire_resist-pack.07c688b46464-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fire Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/fire_resist-plain.10715520c708-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fire Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/fire_resist-plain.c1d11220a43f-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 6 knowledge, then 4 per level

Each burn tick is cancelled with chance `fireResistBase + fireResistFactor * level`, using the raw level rather than level progress. Lava damage is not covered.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `fireResistBase` | `0.10` | Chance to cancel burn damage at level 0, 0 to 1. |
| `fireResistFactor` | `0.25` | Chance added per adaptation level, 0 to 1. |
| `masterworkLavaChanceFactor` | `0.5` | Share of the burn negate chance that also negates lava contact damage while Nether is masterworked. |

### Lava Walker (`nether-lava-walker`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Walker" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/lava_walker.903f694d4c5a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Lava Walker" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/lava_walker.6f3c8231edde-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lava Walker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/lava_walker-pack.0e120c2c0484-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lava Walker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/lava_walker-plain.d412c0955536-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge

Walking into lava moves the player along the look direction, cancels fall distance, and extinguishes fire. An empty food bar, flight, gliding, or riding blocks the stride.

Personal controls: Sneak to drop through (on/off); Food reserve (No reserve/Keep 4 food/Keep 8 food).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `strideBase` | `0.18` | Horizontal push per stride at level 0, in blocks per tick. |
| `strideFactor` | `0.6` | Extra push added across levels. |
| `hungerCostBase` | `3` | Food points removed per stride at level 0. |
| `hungerCostFactor` | `2` | Food points subtracted from that cost across levels, floored at 1. |
| `cooldownMillisBase` | `900` | Milliseconds between strides at level 0. |
| `cooldownMillisFactor` | `700` | Milliseconds removed from the gap across levels, floored at 100. |
| `fireResistTicks` | `80` | Fire Resistance duration granted per stride, in ticks. |
| `xpPerStride` | `3.5` | Nether XP per stride. |
| `blocksPerHunger` | `8` | On modded servers: blocks walked on solid lava per hunger charge. |
| `masterworkFireResistTicks` | `200` | Masterwork: ticks of Fire Resistance each lava step grants. |

### Ghast Ward (`nether-ghast-ward`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghast Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ghast_ward.7b44d0f89b9c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Ghast Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ghast_ward.fe3cebb00189-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Ghast Ward, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ghast_ward-pack.8f8bf9bc9e07-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ghast Ward, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ghast_ward-pack.fc7b5a9fdf29-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ghast Ward, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ghast_ward-plain.7028d882ed63-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ghast Ward, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ghast_ward-plain.197ec0f46fa4-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

6 levels · 4 knowledge

Ghast fireballs, other explosions, and wither-skeleton arrows deal less damage, and a ghast fireball also clamps remaining burn time.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `ghastProjectileReductionBase` | `0.14` | Fraction of ghast fireball damage removed at level 0, 0 to 1. |
| `ghastProjectileReductionFactor` | `0.54` | Extra ghast reduction across levels. |
| `maxGhastProjectileReduction` | `0.8` | Ceiling on ghast reduction. |
| `explosionReductionBase` | `0.08` | Fraction of explosion damage removed at level 0, 0 to 1. |
| `explosionReductionFactor` | `0.42` | Extra explosion reduction across levels. |
| `maxExplosionReduction` | `0.65` | Ceiling on explosion reduction. |
| `fireproofKnockbackFactor` | `0.5` | Fireproof Mastery: share of a warded fireball's knockback that is left; 0.5 is half. |
| `fireproofBlastWindowMillis` | `500` | Fireproof Mastery: milliseconds after a warded fireball hit during which its blast knockback is cut and the fire it lights is put out. |
| `witherSkeletonReductionBase` | `0.1` | Fraction of wither skeleton arrow damage removed at level 0, 0 to 1. |
| `witherSkeletonReductionFactor` | `0.4` | Extra arrow reduction across levels. |
| `maxWitherSkeletonReduction` | `0.55` | Ceiling on arrow reduction. |
| `maxFireTicksBase` | `80` | Burn ticks you are clamped to after a ghast fireball, at level 0. |
| `maxFireTicksFactor` | `70` | Ticks subtracted from that clamp across levels, floored at 0. |
| `xpPerMitigatedDamage` | `4.2` | Nether XP per point of damage the ward removed. |

### Blaze Leech (`nether-blaze-leech`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blaze Leech" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/blaze_leech.411370ab6a5e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Blaze Leech" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/blaze_leech.51c43bbcd5e5-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Blaze Leech, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/blaze_leech-pack.9b838b1fe0d4-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blaze Leech, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/blaze_leech-plain.8405f1fd8e38-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 3 knowledge

Taking damage from fire, lava, or standing on magma blocks, or hitting a burning target, can restore food and saturation and apply Regeneration.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `triggerChanceBase` | `0.16` | Chance to leech at level 0, 0 to 1. |
| `triggerChanceFactor` | `0.34` | Extra trigger chance across levels. |
| `maxTriggerChance` | `0.7` | Ceiling on trigger chance. |
| `regenTicksBase` | `28` | Regeneration duration in ticks at level 0. The result is floored at 20. |
| `regenTicksFactor` | `42` | Extra regeneration ticks across levels. |
| `regenAmplifierBase` | `0` | Regeneration amplifier at level 0 (0 is Regeneration I). |
| `regenAmplifierFactor` | `1` | Extra amplifier across levels, floored to a whole number. |
| `foodRestoreBase` | `1` | Food points restored per proc at level 0. |
| `foodRestoreFactor` | `2` | Extra food points restored across levels. |
| `saturationRestore` | `0.6` | Saturation points restored per proc, flat. |
| `cooldownMillisBase` | `1400` | Milliseconds between procs at level 0. |
| `cooldownMillisFactor` | `900` | Milliseconds removed from the gap across levels, floored at 100. |
| `xpOnDefensiveProc` | `6` | Nether XP when the proc came from damage you took. |
| `xpOnOffensiveProc` | `5` | Nether XP when the proc came from hitting a burning target. |

### Piglin Broker (`nether-piglin-broker`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Piglin Broker" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/piglin_broker.b64249de67f1-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Piglin Broker" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/piglin_broker.87d7bb303b3c-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Piglin Broker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/piglin_broker-pack.b4c02612cf50-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Piglin Broker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/piglin_broker-plain.e8721ef0fa6c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 4 knowledge

When a piglin barter resolves, the nearest player with this adaptation inside range is credited, even if that player did not throw the gold.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `brokerRange` | `18` | Blocks from the piglin searched for an eligible broker. |
| `extraRollChanceBase` | `0.1` | Chance to duplicate one outcome item at level 0, 0 to 1. |
| `extraRollChanceFactor` | `0.45` | Extra duplication chance across levels. |
| `maxExtraRollChance` | `0.6` | Ceiling on duplication chance. |
| `rareBonusChanceBase` | `0.03` | Chance for a premium bonus item at level 0, 0 to 1. |
| `rareBonusChanceFactor` | `0.2` | Extra premium chance across levels. |
| `maxRareBonusChance` | `0.25` | Ceiling on premium chance. |
| `amountMultiplierBase` | `1.0` | Stack size multiplier on the duplicated item at level 0, floored at 1. |
| `amountMultiplierFactor` | `0.5` | Extra stack multiplier across levels. The result is capped by the item's max stack size. |
| `xpOnBoostedBarter` | `12` | Nether XP when a barter was improved. |
| `masterworkProvokedMillis` | `30000` | Time piglins may attack you after you hit one, open a container they guard or break their gold while Nether is masterworked, in milliseconds. |

### Soul Strider (`nether-soul-strider`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Strider" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/soul_strider.97ea79cc68fe-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Soul Strider" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/soul_strider.ce7b238fef40-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Soul Strider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/soul_strider-pack.6dd8980e49ca-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soul Strider, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/soul_strider-pack.87010e0a11c2-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soul Strider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/soul_strider-plain.797d025ca174-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soul Strider, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/soul_strider-plain.222bed36e119-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 3 knowledge

Soul sand and soul soil do not slow movement in any dimension, and a speed bonus is applied. The soul-speed burst fires only at max level.

Personal controls: Soul-surface slow immunity (on/off); Mastery speed burst (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `strideSpeedBase` | `0.20` | Reference stride speed. The movement speed bonus is `(levelPercent * factor) / base`. |
| `strideSpeedFactor` | `0.10` | Extra stride speed across levels. |
| `burstTicks` | `60` | Soul-speed burst duration in ticks. |
| `burstAmplifier` | `1` | Burst strength. The speed multiplier is `0.2 * (amplifier + 1)`. |
| `burstGapMillis` | `600` | Milliseconds you must be off soul ground before stepping back on can fire a burst. |
| `burstCooldownMillis` | `3000` | Milliseconds between bursts. |
| `xpPerStride` | `2.0` | Nether XP per XP interval while striding. |
| `xpIntervalMillis` | `1500` | Milliseconds between stride XP awards. |

### Magma Skin (`nether-magma-skin`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Magma Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/magma_skin.b610d1228860-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Magma Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/magma_skin.dbe8f939269e-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Magma Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/magma_skin-pack.1144d2bb1cd0-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Magma Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/magma_skin-plain.8b2f537b0f96-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

4 levels · 4 knowledge, then 3 per level

While the player is on fire, a melee attacker is ignited, and this player's melee hits deal bonus damage and ignite the target.

Personal controls: Burning retaliation (on/off); Ignite struck targets (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `reflectFireTicksBase` | `40` | Ticks an attacker is set alight at level 0. |
| `reflectFireTicksFactor` | `60` | Extra attacker burn ticks across levels. |
| `bonusDamageBase` | `0.5` | Flat damage added to your melee hits at level 0, in half-hearts. |
| `bonusDamageFactor` | `2.5` | Extra flat damage across levels. |
| `bonusFireTicksBase` | `40` | Ticks your target is set alight at level 0. |
| `bonusFireTicksFactor` | `40` | Extra target burn ticks across levels. |
| `xpOnReflect` | `6` | Nether XP each time an attacker is ignited. |
| `xpPerBonusDamage` | `3` | Nether XP per point of bonus damage dealt. |

### Netherrack Mason (`nether-netherrack-mason`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Netherrack Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/netherrack_mason.e2b1ab095d2c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Netherrack Mason" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/netherrack_mason.324e668599a1-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Netherrack Mason, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/netherrack_mason-pack.e8bfb8df1dc2-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Netherrack Mason, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/netherrack_mason-plain.6b79da8998a9-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

4 levels · 3 knowledge

Mining `NETHERRACK`, `BASALT`, `POLISHED_BASALT`, `SMOOTH_BASALT`, `BLACKSTONE`, `POLISHED_BLACKSTONE`, `GILDED_BLACKSTONE`, `CHISELED_POLISHED_BLACKSTONE`, `POLISHED_BLACKSTONE_BRICKS`, or `CRACKED_POLISHED_BLACKSTONE_BRICKS` applies `BLOCK_BREAK_SPEED` at `0.20 * tier`, not Haste.

Personal controls: Mining assistance (on/off); Bonus drops (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `hasteTierBase` | `1` | Mining speed tier at level 0, floored at 1. |
| `hasteTierFactor` | `1.5` | Extra tier across levels, rounded to a whole number. |
| `hasteDurationTicks` | `120` | How long each mining speed application lasts, in ticks. |
| `hasteRefreshMillis` | `4000` | Milliseconds before the modifier is reapplied. |
| `bonusDropChanceBase` | `0.08` | Chance of a bonus drop per block at level 0, 0 to 1. |
| `bonusDropChanceFactor` | `0.35` | Extra bonus drop chance across levels. |
| `maxBonusDropChance` | `0.4` | Ceiling on bonus drop chance. |
| `premiumDropChance` | `0.25` | Chance that a bonus drop is a premium item (gold nugget, quartz, iron nugget, or nether brick) instead of a copy of the mined block. |
| `xpPerBlock` | `1.5` | Nether XP per eligible block broken. |
| `xpOnBonusDrop` | `5` | Extra Nether XP when a bonus drop lands. |

### Strider Bond (`nether-strider-bond`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Strider Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/strider_bond.3d183470748a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Strider Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/strider_bond.d900e69e0450-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Strider Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/strider_bond-pack.613a0e425d46-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Strider Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/strider_bond-pack.5086c7af71b4-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Strider Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/strider_bond-plain.1d7672387c6e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Strider Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/strider_bond-plain.291a555b15e4-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

4 levels · 4 knowledge, then 3 per level

The ridden strider stops shivering and gains speed `0.2 * (amplifier + 1)` on the strider itself, including outside lava. From `safetyUnlockLevel` upward, a dismount over lava teleports the rider to safe ground, including while still airborne above the strider, only if the adaptation remains learned and enabled, the dismount was not cancelled, the rider stays unmounted, and solid ground does not already separate the rider from the lava; on Folia the search uses only ground owned by the rider's region, and the first rescue completes a hidden challenge.

Personal controls: Mounted speed (on/off); Dismount protection (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `striderSpeedAmplifierBase` | `0` | Speed amplifier at level 0. |
| `striderSpeedAmplifierFactor` | `1.5` | Extra amplifier across levels, rounded to a whole number. |
| `speedTicks` | `60` | How long each speed application lasts, in ticks. |
| `safetyUnlockLevel` | `2` | Adaptation level required before the lava dismount rescue works. |
| `searchRadiusBase` | `4` | Blocks searched outward for safe ground at level 0. |
| `searchRadiusFactor` | `4` | Extra search radius across levels. |
| `searchRadiusMax` | `8` | Hard cap on the search radius, keeping the scan local. |
| `xpPerRide` | `2` | Nether XP per XP interval while riding. |
| `xpIntervalMillis` | `1500` | Milliseconds between riding XP awards. |
| `xpPerRescue` | `30` | Nether XP for a successful lava rescue. |
| `rescueXpCooldownMillis` | `60000` | Milliseconds after a paid rescue before another rescue pays XP; the rescue itself always happens. |

### Crimson Feast (`nether-crimson-feast`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crimson Feast" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/crimson_feast.c6a00d86f00e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Crimson Feast" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/crimson_feast.dcdaef4416af-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Crimson Feast, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/crimson_feast-pack.14d0c8294793-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crimson Feast, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/crimson_feast-plain.d625dd881e14-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

4 levels · 3 knowledge, then 2 per level

A right-click eats `CRIMSON_FUNGUS`, `WARPED_FUNGUS`, `CRIMSON_ROOTS`, `WARPED_ROOTS`, `NETHER_SPROUTS`, `WEEPING_VINES`, or `TWISTING_VINES` in any dimension; a full hunger bar requires sneak. Any other food grants Fire Resistance.

Personal controls: Require sneak to eat flora (on/off); Nether meal protection (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `floraFoodBase` | `2` | Food points restored per flora item at level 0, floored at 1. |
| `floraFoodFactor` | `4` | Extra food points across levels. |
| `floraSaturationBase` | `1.5` | Saturation restored per flora item at level 0. |
| `floraSaturationFactor` | `3` | Extra saturation across levels. |
| `resistTicksBase` | `60` | Fire Resistance duration in ticks at level 0. |
| `resistTicksFactor` | `140` | Extra Fire Resistance ticks across levels. |
| `eatCooldownMillis` | `350` | Milliseconds between flora bites. |
| `xpPerFungus` | `4` | Nether XP per flora item eaten. |
| `xpPerNetherMeal` | `3` | Nether XP for eating anything else. |
| `eatTicks` | `24` | On modded servers: ticks it takes to eat Nether flora. |
| `masterworkMaxResistTicks` | `6000` | Longest Fire Resistance meals can stack up to while Nether is masterworked, in ticks. |

### Ashwalker (`nether-ashwalker`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ashwalker" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ashwalker.9abbf63658c5-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Ashwalker" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ashwalker.98f4daa31c26-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ashwalker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ashwalker-pack.c81460e74ee3-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ashwalker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/ashwalker-plain.3b102ab4c616-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 4 knowledge, then 3 per level

Standing on magma blocks causes no damage at any learned level, and campfire damage is cancelled from `campfireUnlockLevel`; both also clear fire ticks. Soul fire is reduced only at max level, not cancelled.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `campfireUnlockLevel` | `2` | Adaptation level required before campfire burns are cancelled. |
| `soulFireReduction` | `0.8` | Fraction of soul fire damage removed at max level, 0 to 1. |
| `soulFireMaxFireTicks` | `20` | Burn ticks you are clamped to after soul fire damage. |
| `immunitySoundVolume` | `0.0` | Volume of Ashwalker's extinguish cue after fully cancelling magma or campfire damage, clamped to 0-1. 0 is silent. |
| `xpPerNegatedDamage` | `3` | Nether XP per point of damage cancelled or reduced. |

### Wither Harvest (`nether-wither-harvest`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wither Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_harvest.0a9f53656fbf-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Wither Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_harvest.4e20eb2e5aa6-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Wither Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_harvest-pack.7e30285a8bf4-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wither Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/nether/wither_harvest-plain.3b5c3d4d639e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

4 levels · 4 knowledge, then 3 per level

A wither skeleton kill adds extra bones and coal, and adds a skull only when that mob did not already drop one. Spawner, trial spawner, egg and other farmed wither skeletons give no extra drops, and neither do kills by a golem or by your pet; Taming leading Nether pays a share for your pet's kills through Pack Harvest.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `bonusBonesBase` | `1` | Extra bones dropped at level 0, floored at 1. |
| `bonusBonesFactor` | `2` | Extra bones added across levels. |
| `bonusCoalBase` | `0.5` | Extra coal dropped at level 0, floored at 1. |
| `bonusCoalFactor` | `2` | Extra coal added across levels. |
| `skullChanceBase` | `0.03` | Chance to add a wither skeleton skull at level 0, 0 to 1. |
| `skullChanceFactor` | `0.12` | Extra skull chance across levels. |
| `maxSkullChance` | `0.15` | Ceiling on skull chance. |
| `xpPerHarvest` | `12` | Nether XP per harvested wither skeleton. |
| `xpOnSkull` | `40` | Extra Nether XP when the roll adds a skull. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/nether.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `skillColor` | `"&8"` | Legacy ampersand color code used for Nether in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `ore`, `kill`, `wither`, `rose`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `ore = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `enabled` | `true` | Turns the whole Nether skill on or off. |
| `witherDamageXp` | `26.0` | XP for taking a tick of Wither effect damage within 40 seconds of a wither skeleton hit or a Wither skull. Withering from a wither rose or a potion pays nothing. |
| `witherDamageXpCooldown` | `1500` | Milliseconds between wither-damage XP awards. |
| `witherAttackXp` | `15` | XP for landing a melee hit on a Wither boss. |
| `witherAttackXpCooldown` | `1500` | Milliseconds between wither-attack XP awards. |
| `witherSkeletonKillXp` | `225` | XP for killing a wither skeleton. |
| `witherKillXp` | `900` | XP for killing the Wither. |
| `witherRoseBreakXp` | `125` | XP for breaking a wither rose. |
| `witherRoseBreakCooldown` | `1200` (written as `60 * 20`) | Ticks between wither-rose payouts, converted to milliseconds at 50 ms per tick, so 60 seconds. |
| `challengeNetherReward` | `500` | Base XP for the Nether kill-count challenges. Later tiers pay 2x and 5x. |
| `challengeWitherDmgReward` | `500` | Base XP for the wither-damage challenges. The second tier pays 2x. |
| `challengeWitherSkelReward` | `500` | Base XP for the wither-skeleton challenges. The second tier pays 2x. |
| `challengeWitherBossReward` | `1000` | Base XP for the Wither boss challenges. The second tier pays 2x. |
| `challengeRosesReward` | `500` | Base XP for the wither-rose challenges. The second tier pays 2x. |
| `netherMobMaxHealthXpMultiplier` | `2` | XP per point of maximum health for killing blazes, ghasts, piglins, piglin brutes, hoglins, zoglins, magma cubes, and zombified piglins. |
| `netherQuartzOreXp` | `62.5` | XP for mining nether quartz ore. |
| `netherGoldOreXp` | `52.5` | XP for mining nether gold ore. |
| `ancientDebrisXp` | `105` | XP for mining ancient debris. |
| `masterworkLavaSightPulseMillis` | `500` | How often a masterworked player is checked for lava to give or take back Lavaborn, in milliseconds. |
| `masterworkLavaSwimSpeed` | `0.2` | Masterwork: speed in blocks per tick a masterworked player swims under lava. `0.2` matches swimming in water. |
| `masterworkLavaHungerMultiplier` | `2.0` | Masterwork: how many times faster hunger drains while a masterworked player's eyes are under lava. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_nether_50` | 50 | `challengeNetherReward` |
| `challenge_nether_500` | 500 | `challengeNetherReward` x3 |
| `challenge_nether_5k` | 5000 | `challengeNetherReward` x8 |
| `challenge_wither_dmg_500` | 500 | `challengeWitherDmgReward` |
| `challenge_wither_dmg_5k` | 5000 | `challengeWitherDmgReward` x3 |
| `challenge_wither_skel_25` | 25 | `challengeWitherSkelReward` |
| `challenge_wither_skel_250` | 250 | `challengeWitherSkelReward` x3 |
| `challenge_wither_boss_1` | 1 | `challengeWitherBossReward` |
| `challenge_wither_boss_10` | 10 | `challengeWitherBossReward` x2 |
| `challenge_roses_10` | 10 | `challengeRosesReward` |
| `challenge_roses_100` | 100 | `challengeRosesReward` x3 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Nether upgrades](/adapt/upgrades/nether).
