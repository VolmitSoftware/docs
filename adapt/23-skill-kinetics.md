---
title: "Skill - Kinetics"
description: "Kinetics XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T12:25:40.733Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Kinetics gains XP from mace smashes, spear charges, knockback, slime or bed bounces, piston launches, levitation, large survived falls, falling anvils, and working an anvil or grindstone. A fall that hurts you pays `fallXpPerBlock` per block past the first `fallXpFreeBlocks`, up to `fallXpCap`, at most once per `fallXpCooldownMs`; landing within `fallXpRepeatRadius` blocks of one of your last three paid landings pays nothing. Softened or cushioned falls pay the break-fall award instead. Taking an anvil result pays `anvilUseXpPerLevel` per experience level it cost. Taking a grindstone result pays `grindstoneXpPerEnchantLevel` per enchantment level removed, curses excluded; repairs that strip nothing pay nothing. Its 18 adaptations change movement, mace attacks, and spear combat. Most combat hooks require Paper events. Placed anvils stay tracked through piston movement and falling, so the owner and nearby players receive credit when an anvil hits.

[Watch the Kinetics Masterwork walkthrough](/adapt/masterworks/kinetics) to see **Perpetual Motion**, the 3 masteries, the capstone and each adaptation’s bonuses.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/kinetics/level_up.b86d185826ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/kinetics/level_up.a2ee0d422866-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/kinetics/level_up-pack.066fb8b8324e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/kinetics/level_up-pack.e196a11f1d08-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/kinetics/level_up-plain.e69443de6cf1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/kinetics/level_up-plain.9f9f0c4e8670-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Adaptations

Every adaptation has an Enabled control at the bottom of its level screen. Personal choices are saved per player; the server can lock controls and restrict choices. Full, half and quarter settings only reduce the earned server value. Defaults retain ordinary behavior unless a shared gesture needs one adaptation to take priority.

A spear is any of the seven spear items, wooden through netherite, and a mace is the vanilla mace. Adaptations that use gravity, bounciness, air drag, or scale do nothing on a server version that lacks that attribute.

### Moon Jump (`kinetics-moon-jump`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Moon Jump" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/moon_jump.fe9f612a0187-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Moon Jump" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/moon_jump.c89cd2527a67-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Moon Jump, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/moon_jump-pack.8130ef2ef404-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Moon Jump, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/moon_jump-plain.4e7810bed5e9-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Jump height increases by half a block per level and stays applied while the adaptation is learned. A sneak-jump adds a separate low-gravity hop.

Personal controls: Base jump assistance (on/off); Floaty hop (While sneaking/Every jump/Disabled).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `jumpBonusBase` | `0.06` | Extra jump strength on a sneak-jump at level 0. |
| `jumpBonusFactor` | `0.10` | Extra sneak-jump strength added across levels. |
| `gravityReductionBase` | `0.15` | Fraction of gravity removed during the float window at level 0, 0 to 1. |
| `gravityReductionFactor` | `0.30` | Extra gravity reduction across levels. |
| `floatWindowTicksBase` | `20` | Float window length in ticks at level 0. |
| `floatWindowTicksFactor` | `20` | Extra float window ticks across levels. |
| `masterworkHeldFloatMultiplier` | `2` | Masterwork: the float window, as a multiple of the normal one, that holding sneak can stretch the hop to. |

### Rubber Soul (`kinetics-rubber-soul`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rubber Soul" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rubber_soul.c8d6ba148d50-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Rubber Soul" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rubber_soul.fbc00f50cd32-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rubber Soul, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rubber_soul-pack.15a7746ee654-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rubber Soul, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rubber_soul-plain.b0423fe86e74-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Rubber Soul needs the bounciness attribute and is left out on a server version without it. Passive bounciness is always applied. Effective bounciness caps at 1.0, so a slime bounce does not go higher; sneaking and honey blocks suppress bouncing, but a honey landing still arms the soft-block bonus for the next other surface, including a landing with no horizontal movement.

Personal controls: Base landing bounce (on/off); Extra springy-block bounce (on/off). The base bounce switch controls ordinary landing bounciness; Springy landing bonus controls the additional springy-surface bounce.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `bouncinessBase` | `0.15` | Bounciness attribute added at all times, at level 0. |
| `bouncinessFactor` | `0.35` | Extra passive bounciness across levels. |
| `softBlockBonusBase` | `0.3` | Extra bounciness after landing on slime, honey, or a bed, at level 0. |
| `softBlockBonusFactor` | `0.5` | Extra bouncy-block bounciness across levels. |
| `bonusWindowTicks` | `40` | How long the bouncy-block bonus lasts, in ticks. |

### Soft Catch (`kinetics-soft-catch`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/soft_catch.3b7a9864cc6d-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Soft Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/soft_catch.d9e676aa810a-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Soft Catch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/soft_catch-pack.ec4c70d7b3ac-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soft Catch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/soft_catch-plain.9ea8c8586a6b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Fall damage is reduced on slime, honey, any bed, a hay bale, powder snow, sponge, or wet sponge.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `reductionBase` | `0.35` | Fraction of fall damage removed at level 0, 0 to 1. |
| `reductionFactor` | `0.45` | Extra fall damage reduction across levels. |
| `postBounceGraceTicks` | `30` | Ticks after a bouncy landing during which any fall still gets the reduction. |
| `xpPerDamagePrevented` | `1.5` | Kinetics XP per half-heart of fall damage removed. |
| `xpPerEventCap` | `50` | Maximum XP from one softened fall. |

### Surface Skate (`kinetics-surface-skate`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surface Skate" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/surface_skate.803b50969b3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Surface Skate" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/surface_skate.ae48d7c86dda-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Surface Skate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/surface_skate-pack.a30d51ac7db8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Surface Skate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/surface_skate-plain.b24ec7c1d351-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Sprinting cancels a fraction of the supporting surface's friction loss through the friction attribute, up to 95% at max level, and the surface stays that slick until the player comes to rest or sneaks. On versions without the friction attribute the player instead keeps that fraction of their momentum after letting go. The player is never accelerated from rest. A grounded sneak press brakes once rather than locking movement while sneak remains held.

In the demonstration, gold, red, and lime mark the player's starting position and resting positions after two equal-duration sprint inputs on stone. The learned run uses Always, sneak to brake to retain momentum after movement input ends; the player then crouches, restoring normal friction before settling to a stop.

Personal controls: Skating control (While sprinting/Always, sneak to brake). Armed mode enables eligible sliding without sprinting; sneak remains the brake.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `slidePercentBase` | `0.15` | Base percentage of each surface's friction loss cancelled while sprinting. Clamped to `0`-`1`. |
| `slidePercentFactor` | `0.8` | Additional percentage at max level. Clamped to `0` through `1 - slidePercentBase`, so the total never exceeds 100%. |
| `sneakBrakePercent` | `1.0` | Horizontal velocity removed on a grounded sneak press. Clamped to `0`-`1`. `1.0` is a complete stop and `0` disables the brake. |
| `masterworkHopPerSpeed` | `1.2` | Masterwork: upward speed gained per block per tick of horizontal speed a sneak brake sheds. |
| `masterworkHopMax` | `0.42` | Masterwork: most upward speed in blocks per tick one skid hop can give. |

### Terminal Toggle (`kinetics-terminal-toggle`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Terminal Toggle" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/terminal_toggle.29581263b6af-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Terminal Toggle" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/terminal_toggle.9b3d8ff6a04c-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Terminal Toggle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/terminal_toggle-pack.a7dc821db7dc-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Terminal Toggle, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/terminal_toggle-pack.991b39f6b972-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Terminal Toggle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/terminal_toggle-plain.ec65680ceaf1-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Terminal Toggle, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/terminal_toggle-plain.3faee60b4e81-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 2 knowledge, then 4 per level

While falling, each sneak press swaps dive and hang: dive cuts air drag and raises gravity, and hang does the opposite. Landing clears the mode.

Personal controls: Midair mode cycle (Dive then hang/Hang then dive/Dive only/Hang only); Switch gesture (Tap sneak/Double-tap sneak).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `dragDeltaBase` | `0.2` | Air drag shift at level 0, as a scalar fraction. |
| `dragDeltaFactor` | `0.4` | Extra air drag shift across levels. |
| `gravityDeltaBase` | `0.2` | Gravity shift at level 0, as a scalar fraction. |
| `gravityDeltaFactor` | `0.4` | Extra gravity shift across levels. |
| `minAirTicks` | `6` | Ticks you must already be airborne before a sneak press can toggle a mode. |
| `masterworkShockMinAirTicks` | `20` | Masterwork: airborne game ticks a dive needs before its landing releases a shockwave. |
| `masterworkShockRadius` | `3` | Masterwork: radius in blocks of the dive landing shockwave. |
| `masterworkShockForce` | `0.6` | Masterwork: push force of the dive landing shockwave. |

### Heavy Frame (`kinetics-heavy-frame`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heavy Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/heavy_frame.3341f34a77f9-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Heavy Frame" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/heavy_frame.19a62402f082-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Heavy Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/heavy_frame-pack.90c8e5b54fb3-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Heavy Frame, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/heavy_frame-pack.a91127241f1d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Heavy Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/heavy_frame-plain.ea39a76bf680-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Heavy Frame, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/heavy_frame-plain.4d0598bf78ad-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Sneaking with a mace or spear in the main hand applies transient knockback resistance, explosion knockback resistance, and a movement-speed penalty until sneak is released or the held item changes. It is not a potion effect and shows no status icon.

Personal controls: Stance control (Hold sneak/Tap to toggle stance).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `kbResistBase` | `0.3` | Knockback resistance added while planted, at level 0. |
| `kbResistFactor` | `0.5` | Extra knockback resistance across levels. |
| `explosionResistBase` | `0.3` | Explosion knockback resistance added while planted, at level 0. |
| `explosionResistFactor` | `0.5` | Extra explosion knockback resistance across levels. |
| `speedPenaltyBase` | `0.15` | Fraction of movement speed lost while planted, at level 0. |
| `speedPenaltyFactor` | `0.15` | Extra speed penalty across levels. |
| `masterworkShoveForce` | `0.8` | Masterwork: force of the shove that throws a melee attacker off a planted player. |
| `masterworkShoveCooldownMs` | `500` | Masterwork: minimum milliseconds between shoves from one planted player. |

### Mass Shift (`kinetics-mass-shift`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mass Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mass_shift.62cb75a95749-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Mass Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mass_shift.a31676095cfe-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mass Shift, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mass_shift-pack.1c890ee184a9-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mass Shift, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mass_shift-plain.9bf37b579bc2-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 5 knowledge, then 6 per level

Sneak plus swap-hands cancels the offhand swap and picks a form from pitch: above 25 degrees selects Titan, below 25 selects Pocket, and a level look selects Normal. Titan adds 20% attack damage and max health (`MULTIPLY_SCALAR_1`), step height +1.0, camera distance +2.0, and Slowness I; Pocket subtracts 20% damage and health and grants Speed I; health clamps to the new maximum, the form lasts until it is changed, death or logout resets it, and those modifiers are not config keys.

Personal controls: Form selection (Look direction/Cycle Titan, Pocket, normal).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `titanScaleBase` | `0.25` | Scale attribute added in Titan form, at level 0. |
| `titanScaleFactor` | `0.35` | Extra Titan scale across levels. |
| `pocketScaleBase` | `0.25` | Scale attribute subtracted in Pocket form, at level 0. |
| `pocketScaleFactor` | `0.25` | Extra Pocket shrink across levels. |
| `masterworkTitanKnockbackResistance` | `0.5` | Masterwork: knockback resistance Titan form grants. |
| `masterworkPocketFallReduction` | `0.5` | Masterwork: fraction of fall damage Pocket form removes on any block, from 0 to 1. |

### Meteor Cadence (`kinetics-meteor-cadence`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Meteor Cadence" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/meteor_cadence.44574dfaf81b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Meteor Cadence" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/meteor_cadence.a37176a7c1ef-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Meteor Cadence, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/meteor_cadence-pack.dd06b42d930a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Meteor Cadence, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/meteor_cadence-pack.79f16ee0d7d9-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Meteor Cadence, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/meteor_cadence-plain.d17582f4f18b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Meteor Cadence, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/meteor_cadence-plain.3a34b5941ee1-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Holding sneak while falling with a mace in the main hand dives until sneak is released or the player touches ground. The dive adds no damage of its own; smash damage still comes from fall distance.

Personal controls: Dive control (While sneaking/Every eligible fall).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `gravityBoostBase` | `0.3` | Gravity increase while diving, at level 0, as a scalar fraction. |
| `gravityBoostFactor` | `0.6` | Extra gravity increase across levels. |
| `dragCutBase` | `0.2` | Air drag reduction while diving, at level 0. |
| `dragCutFactor` | `0.4` | Extra drag reduction across levels. |
| `downwardAccelerationBase` | `0.2` | Downward velocity added per tick while diving, at level 0. Clamped to 2.0. |
| `downwardAccelerationFactor` | `0.3` | Extra per-tick downward push across levels. |
| `terminalFallSpeed` | `3.5` | Fastest downward speed this dive will push you to, in blocks per tick. Clamped to 10. |
| `masterworkSafeFallDistance` | `64` | Masterwork: extra safe fall distance in blocks held while diving. |

### Breachwright (`kinetics-breachwright`)

**Side view**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-side.4af9a1c8fdb6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-side.d63757e4bfdb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-side-pack.5b2e2699b02d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-side-pack.405a338b3bfe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-side-plain.3e9f0aa90f9b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-side-plain.4653b0456965-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breachwright" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright.3d32fd0eb256-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breachwright" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright.bb3a2ff8d564-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breachwright, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-pack.e28f7e9a5457-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breachwright, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-pack.f74e3e958bef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breachwright, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-plain.62ec89f1e4cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breachwright, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/breachwright-plain.7aa22345f524-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

A landed mace smash removes armor and armor toughness from that target. At level five with the default settings, the reduction is 6 armor and 4 toughness for seven seconds. The demonstration uses [Discovery Insight](/adapt/18-skill-discovery) with Gloss to show the target's values before the smash, during the reduction, and after it expires.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `armorShredBase` | `2` | Armor points removed at level 0. |
| `armorShredFactor` | `4` | Extra armor points removed across levels. |
| `toughnessShredBase` | `1` | Armor toughness removed at level 0. |
| `toughnessShredFactor` | `3` | Extra toughness removed across levels. |
| `shredTicksBase` | `80` | Shred duration in ticks at level 0. |
| `shredTicksFactor` | `60` | Extra shred duration in ticks across levels. |
| `targetCooldownMs` | `3000` | Milliseconds before the same target can be shredded again. |

### Windburst (`kinetics-windburst`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Windburst" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/windburst.787ab4dea8fb-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Windburst" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/windburst.49a7486fb161-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Windburst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/windburst-pack.48150d5b4be5-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Windburst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/windburst-pack.1d86be56cad7-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Windburst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/windburst-plain.3c67f66b0381-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Windburst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/windburst-plain.229c23ee2bcd-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 4 per level

A mace smash past the fall-distance requirement throws at most 16 nearby living entities and grants +1.0 explosion knockback resistance for 20 ticks. The player's pets and mobs protected as friendly are skipped.

Personal controls: Hostile targets only (on/off); Require sneak for shockwave (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `radiusBase` | `2.5` | Shockwave radius in blocks at level 0. |
| `radiusFactor` | `2.5` | Extra radius in blocks across levels. |
| `forceBase` | `0.6` | Outward velocity applied to each target at level 0. |
| `forceFactor` | `0.8` | Extra outward velocity across levels. |
| `minFallDistanceBase` | `3` | Fall distance in blocks needed to trigger a burst at level 0. |
| `minFallDistanceFactor` | `-1` | Change to that requirement across levels. Negative means higher levels need less height. |
| `cooldownMs` | `4000` | Milliseconds between bursts. |
| `xpPerBurst` | `8` | Kinetics XP per burst. |
| `masterworkDamageBase` | `2` | Masterwork: damage the shockwave deals to each mob it throws at level 1. |
| `masterworkDamageFactor` | `4` | Masterwork: additional shockwave damage at max level. |

### Quake Guard (`kinetics-quake-guard`)

**Side view**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-side.a22668b29e41-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-side.1fa1d07925d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-side-pack.361fc4022f28-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-side-pack.f996224548f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-side-plain.a4799badad38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-side-plain.b141a8f36824-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quake Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard.f480d73643fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quake Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard.d2f586557b0f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quake Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-pack.a2b33b957293-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quake Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-pack.d403441f4faf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quake Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-plain.2369c34e95a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quake Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/quake_guard-plain.2cc62632e7e5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quake Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/kinetics-quake-guard.124958a7570a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quake Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/kinetics-quake-guard-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Each landed mace smash grants a short brace of knockback resistance, armor toughness, and extra safe fall distance. At level five with the default settings, the brace adds 0.8 knockback resistance, 6 toughness, and 6 blocks of safe fall distance for four seconds. In the demonstration, another player uses [Discovery Insight](/adapt/18-skill-discovery) with Gloss to inspect the temporary resistance and toughness after the smash.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `kbResistBase` | `0.3` | Knockback resistance granted after a smash, at level 0. |
| `kbResistFactor` | `0.5` | Extra knockback resistance across levels. |
| `toughnessBase` | `2` | Armor toughness granted after a smash, at level 0. |
| `toughnessFactor` | `4` | Extra toughness across levels. |
| `safeFallBase` | `2` | Safe fall distance in blocks granted after a smash, at level 0. |
| `safeFallFactor` | `4` | Extra safe fall distance across levels. |
| `braceTicksBase` | `40` | Brace duration in ticks at level 0. |
| `braceTicksFactor` | `40` | Extra brace duration in ticks across levels. |

### Rebound Anvil (`kinetics-rebound-anvil`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rebound Anvil" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rebound_anvil.c9bc778133df-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Rebound Anvil" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rebound_anvil.b2ef3736f70d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Rebound Anvil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rebound_anvil-pack.e2934e9e0581-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rebound Anvil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rebound_anvil-pack.c5342e80f9b5-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rebound Anvil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rebound_anvil-plain.8d9dbb6a4ba0-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rebound Anvil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/rebound_anvil-plain.d5390bb476a1-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 4 knowledge, then 5 per level

After a successful mace smash, bounciness rises and fall damage is cut for a short window. A smash against an elevated target lets the following drop reach the ground during that rebound window.

Personal controls: Rebound bounce (on/off); Landing cushion (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `bouncinessBase` | `0.5` | Bounciness added during the window, at level 0. |
| `bouncinessFactor` | `0.6` | Extra bounciness across levels. |
| `fallReliefBase` | `0.4` | Fraction of the fall damage multiplier removed during the window, at level 0. |
| `fallReliefFactor` | `0.4` | Extra fall relief across levels. |
| `windowTicksBase` | `40` | Rebound window length in ticks at level 0. |
| `windowTicksFactor` | `30` | Extra window length in ticks across levels. |
| `skyfallChains` | `3` | Skyfall Mastery: smashes in a row during the bounce that keep your fall height. |

### Phalanx Reach (`kinetics-phalanx-reach`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phalanx Reach" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/phalanx_reach.2eb2c9399eaf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phalanx Reach" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/phalanx_reach.4c6d5fcf9f90-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Phalanx Reach, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/phalanx_reach-pack.b503441fbf1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Phalanx Reach, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/phalanx_reach-plain.2a6b045c0188-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Entity interaction range is higher while a spear is in the main hand, and it drops when that spear leaves the hand. For example, hold a spear in your main hand to open a villager's trade menu from farther away. The demonstration attempts the interaction from the same position before and after learning Phalanx Reach, then switches away from the spear and tries a second equally distant villager.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `reachBase` | `0.5` | Blocks of extra entity interaction range while holding a spear, at level 0. |
| `reachFactor` | `1.25` | Extra reach in blocks across levels. |

### Charge Lance (`kinetics-charge-lance`)

**Side view**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-side.5a521d51372a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-side.9e6914e36cad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-side-pack.bb1bef577c06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-side-pack.ee2c2d37427e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-side-plain.7e7a396a2c42-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-side-plain.03d8e76f3094-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charge Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance.9da524b92eb3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Charge Lance" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance.254dbe52fe9f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Charge Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-pack.362306ec9417-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Charge Lance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-pack.3d1bb1666cc3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Charge Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-plain.8facc3a160d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Charge Lance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/charge_lance-plain.c76a2e1708d4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge, then 4 per level

Spear damage scales with recent horizontal speed and does not apply while riding. Standing still or teleporting does not build that speed. Sprint toward a target and strike while moving to receive the bonus. The demonstration compares an unlearned running spear hit with a level-five running hit, using Gloss to show the target's actual health loss.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `speedDamageFactorBase` | `0.8` | Bonus damage fraction per block-per-tick of horizontal speed, at level 0. |
| `speedDamageFactorFactor` | `1.2` | Extra speed-to-damage conversion across levels. |
| `minSpeed` | `0.18` | Horizontal speed in blocks per tick below which no bonus applies. |
| `bonusCapBase` | `0.5` | Ceiling on the bonus damage fraction at level 0. |
| `bonusCapFactor` | `0.75` | Extra ceiling across levels. |
| `cooldownMs` | `1500` | Milliseconds between charge bonuses. |
| `masterworkPinTicks` | `40` | Masterwork: ticks a charge hit at the bonus cap pins its target. |
| `masterworkPinTier` | `1` | Masterwork: slowness amplifier of the pin a capped charge hit applies. |
| `chargerDashMillis` | `1200` | Charger Mastery: milliseconds after a lunge in which spear hits are scored at the lunge's dash speed. |

### Impale Pin (`kinetics-impale-pin`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Impale Pin" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/impale_pin.541cb2a8c2f5-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Impale Pin" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/impale_pin.cdc7570b3f7c-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Impale Pin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/impale_pin-pack.9094c7945dc8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Impale Pin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/impale_pin-plain.a5f8e2839dc3-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 2 knowledge, then 4 per level

A spear hit inside the distance band applies Slowness. Distance is measured from the eye to the nearest point on the target hitbox, so elevation and a large mob do not change the check.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `sweetMin` | `3.0` | Minimum distance in blocks for a hit to pin. |
| `sweetMaxBase` | `5.0` | Maximum distance in blocks at level 0. |
| `sweetMaxFactor` | `1.5` | Extra maximum distance across levels. |
| `slowTierBase` | `0` | Slowness amplifier at level 0 (0 is Slowness I). |
| `slowTierFactor` | `2` | Extra amplifier across levels, rounded to a whole number. |
| `durationTicksBase` | `40` | Slowness duration in ticks at level 0. The result is floored at 10. |
| `durationTicksFactor` | `50` | Extra slowness duration in ticks across levels. |
| `targetCooldownMs` | `2500` | Milliseconds before the same target can be pinned again. |
| `masterworkNeighbourRadius` | `1.5` | Masterwork: radius in blocks around a pinned target in which the pin catches one more mob. |
| `pikemanShoveMillis` | `2500` | Pikeman Mastery: milliseconds between shoves of a pinned enemy inside your spear's dead zone. |

### Lunge Conductor (`kinetics-lunge-conductor`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lunge Conductor" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/lunge_conductor.77d98b9a85ee-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Lunge Conductor" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/lunge_conductor.0f0ba0dc8bbe-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Lunge Conductor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/lunge_conductor-pack.3203bf437882-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lunge Conductor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/lunge_conductor-pack.35dcfcf9fae3-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lunge Conductor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/lunge_conductor-plain.8e3ad89dc8ef-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lunge Conductor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/lunge_conductor-plain.93e81183b668-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 3 knowledge, then 4 per level

A spear lunge gains power and a forward dash. The dash is horizontal only, so existing vertical motion stays, and a lunge during the cooldown is unchanged.

Personal controls: Extra lunge travel (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `powerBonusBase` | `1` | Lunge power added at level 0, rounded to a whole number. |
| `powerBonusFactor` | `2` | Extra lunge power across levels. |
| `dashBoostBase` | `0.2` | Forward velocity added when the lunge resolves, at level 0. |
| `dashBoostFactor` | `0.3` | Extra forward velocity across levels. |
| `cooldownMs` | `2500` | Milliseconds between boosted lunges. |
| `masterworkLift` | `0.35` | Masterwork: upward speed in blocks per tick a lunge adds. |

### Mounted Shock (`kinetics-mounted-shock`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mounted Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mounted_shock.a803bf363285-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Mounted Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mounted_shock.86d2eeceaf01-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Mounted Shock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mounted_shock-pack.1fa94f821ac8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mounted Shock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mounted_shock-pack.baeef4b3c2b7-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mounted Shock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mounted_shock-plain.fb7f8af86ce9-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mounted Shock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/mounted_shock-plain.4d7a5da34bf6-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 3 knowledge, then 4 per level

Spear hits while riding scale with the mount's speed, not the rider's, and stack with Taming mounted damage.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `mountSpeedFactorBase` | `1.0` | Bonus damage fraction per block-per-tick of mount speed, at level 0. |
| `mountSpeedFactorFactor` | `1.5` | Extra speed-to-damage conversion across levels. |
| `bonusCapBase` | `0.4` | Ceiling on the bonus damage fraction at level 0. |
| `bonusCapFactor` | `0.6` | Extra ceiling across levels. |
| `cooldownMs` | `2000` | Milliseconds between boosted mounted charges. |
| `masterworkShockRadius` | `3` | Masterwork: radius in blocks of the shockwave a mounted charge hit releases around its target. |
| `masterworkShockForce` | `0.7` | Masterwork: push force of the mounted charge shockwave. |

### Dead Zone (`kinetics-dead-zone`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dead Zone" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/dead_zone.ab07c23fbd0b-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Dead Zone" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/dead_zone.086899cd1353-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Dead Zone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/dead_zone-pack.56e4a37b99e0-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dead Zone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/dead_zone-pack.35156ac2cd28-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dead Zone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/dead_zone-plain.8067364be207-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dead Zone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/kinetics/dead_zone-plain.66253211c6a8-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

3 levels · 4 knowledge, then 5 per level

An attacker inside the radius, while a spear is held, is shoved outward and slightly upward. That shove arms bonus damage on the next spear hit.

Personal controls: Hostile targets only (on/off); Require sneaking (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `deadZoneRangeBase` | `2.0` | Radius in blocks inside which attackers get shoved, at level 0. |
| `deadZoneRangeFactor` | `1.0` | Extra radius in blocks across levels. |
| `shoveForceBase` | `0.5` | Outward velocity applied to the attacker at level 0. |
| `shoveForceFactor` | `0.6` | Extra shove force across levels. |
| `riposteWindowTicks` | `30` | Ticks the boosted counterattack stays armed after a shove. |
| `riposteBonusBase` | `0.2` | Bonus damage fraction on the riposte at level 0. |
| `riposteBonusFactor` | `0.4` | Extra riposte bonus across levels. |
| `cooldownMs` | `3000` | Milliseconds between shoves. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/kinetics.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole Kinetics skill on or off. |
| `skillColor` | `"&6"` | Legacy ampersand color code used for Kinetics in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `smash`, `mace-hit`, `mounted-charge`, `spear-charge`, `spear-jab`, `knockback-dealt`, `knockback-taken`, `break-fall`, `fall`, `bounce`, `launch`, `levitation-received`, `levitation-applied`, `levitation-airtime`, `anvil-crush`, `anvil-share`, `anvil-use`, `grindstone-use`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `smash = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `cooldownDelay` | `1000` | Milliseconds between combat XP awards (smash, mace hit, spear jab, charge, mounted charge share one cooldown). |
| `smashHitXp` | `24` | XP for a mace smash attack that lands. |
| `plainMaceHitXp` | `6` | XP for an ordinary mace hit with no smash. |
| `spearJabXp` | `12` | XP for a spear hit inside the sweet range band. |
| `spearChargeXp` | `24` | XP for a spear hit that counts as charged. |
| `mountedChargeXp` | `28` | XP for a spear hit landed while riding a vehicle. |
| `sweetRangeMin` | `3.0` | Minimum distance in blocks for a spear jab reward. |
| `sweetRangeMax` | `6.0` | Maximum distance in blocks for a spear jab reward. |
| `chargeMinSpeed` | `0.18` | Horizontal speed in blocks per tick, while sprinting, that makes a spear hit count as charged. |
| `lungeChargeWindowMs` | `1200` | Milliseconds after a lunge during which any spear hit counts as charged regardless of speed. |
| `breakFallXpPerBlock` | `1.2` | XP per block of a survived fall of 3 blocks or more. |
| `breakFallCap` | `25` | Maximum XP from one broken fall. |
| `bounceXp` | `8` | XP for bouncing off a slime block, honey block, or bed. |
| `bounceChainBonus` | `4` | Extra XP per additional bounce in the same chain. |
| `bounceChainWindowMs` | `4000` | Milliseconds allowed between bounces to stay in one chain. |
| `bounceCap` | `40` | Maximum XP from one bounce. |
| `launchXp` | `8` | XP for being launched by a slime block or piston. |
| `launchMinDeltaY` | `0.6` | Upward movement in blocks, from a standstill or a fall, needed to count as a launch. |
| `motionRewardCooldownMs` | `1000` | Milliseconds between bounce or launch rewards. |
| `motionRewardMinDistance` | `1.5` | Horizontal blocks you must cover between bounce or launch rewards, which is what stops a fixed bounce farm. |
| `kbDealtBaseXp` | `6` | XP for knockback you deal at vanilla base magnitude. Scales with actual magnitude. Pushing spawner, egg or bred mobs, your own pets, minions or armor stands pays nothing. |
| `kbTakenBaseXp` | `3` | XP for knockback you take at vanilla base magnitude. Scales with actual magnitude. |
| `kbMinMagnitude` | `0.25` | Knockback vector length below which nothing is paid. |
| `kbXpCap` | `24` | Maximum XP from one knockback event. |
| `kbCooldownMs` | `750` | Milliseconds between knockback rewards, shared by dealt and taken. |
| `selfKnockbackFactor` | `0.35` | Multiplier applied when you knocked yourself back. |
| `levitationReceiveXp` | `10` | Base XP when Levitation is applied to you. Scaled by amplifier and duration. |
| `levitationApplyXp` | `10` | Base XP per target when you apply Levitation with a splash potion or lingering cloud. |
| `levitationPulseXp` | `1.6` | XP per skill interval while you are levitating. |
| `levitationXpCap` | `30` | Maximum XP from one levitation award. |
| `levitationCooldownMs` | `1500` | Milliseconds between levitation rewards. |
| `anvilBaseXp` | `20` | Flat starting value of an anvil crush payout. |
| `anvilFallFactor` | `6` | XP added per block the anvil fell. |
| `anvilHealthFactor` | `0.6` | Scales the payout by the victim's max health (health x factor / 20 added as a multiplier). |
| `anvilKillBonusMultiplier` | `1.5` | Multiplier used when the anvil got the kill. A non-kill uses damage dealt over max health instead, floored at 0.1. |
| `anvilPerEventCap` | `250` | Maximum XP from one anvil crush. |
| `anvilCooldownMs` | `4000` | Milliseconds between anvil payouts for the same player, and between share payouts. |
| `anvilLocationCooldownMs` | `8000` | Milliseconds before the same block position can pay out again, which is what stops stacked-anvil farms. |
| `anvilShareRadius` | `8` | Blocks around the victim searched for players to share with. At most 8 recipients. |
| `anvilShareFactor` | `0.35` | Fraction of the owner's payout each nearby player receives. |
| `anvilLedgerTtlMs` | `120000` | Milliseconds a placed-anvil ownership record stays valid. |
| `anvilAdvancementMinFall` | `8` | Minimum anvil fall distance in blocks for a kill to count toward the challenge. |
| `anvilDropReward` | `500` | XP paid by the anvil-drop challenge. |
| `anvilUseXpPerLevel` | `15` | XP per experience level spent taking an anvil result. |
| `grindstoneXpPerEnchantLevel` | `10` | XP per enchantment level a grindstone removes, curses excluded. |
| `fallXpPerBlock` | `1.5` | XP per block fallen past fallXpFreeBlocks when the fall hurts you. |
| `fallXpFreeBlocks` | `3` | Blocks of a damaging fall that pay nothing. |
| `fallXpCap` | `40` | Most XP one damaging fall can pay. |
| `fallXpCooldownMs` | `30000` | Milliseconds between paid damaging falls. |
| `fallXpRepeatRadius` | `8` | A damaging fall that lands within this many blocks of one of your last three paid landings pays nothing. |
| `masterworkMomentumSpeed` | `8.0` | Masterwork: horizontal speed in blocks per second above which movement stores Momentum. |
| `masterworkMomentumMax` | `100.0` | Masterwork: most Momentum a player can store. |
| `masterworkMomentumPerBlock` | `2.5` | Masterwork: Momentum stored per block covered above the Momentum speed. |
| `masterworkMomentumDamage` | `0.6` | Masterwork: share of extra damage a mace or spear hit deals at full Momentum. |
| `masterworkMomentumKnockback` | `0.6` | Masterwork: push in blocks per tick a full-Momentum hit adds to the target. |
| `capstoneMomentumFadeMillis` | `4000` | Capstone: milliseconds of standing still after which stored Momentum fades. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_kinetics_anvil_drop` | 1 | `anvilDropReward` |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Kinetics upgrades](/adapt/upgrades/kinetics).
