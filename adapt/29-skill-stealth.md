---
title: "Skill - Stealth"
description: "Stealth XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T11:43:20.914Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---

The core Stealth adaptation checks whether nearby mobs or players can see you, then applies concealment and undetected melee damage. Other adaptations add sneaking speed, item collection, temporary protection, vision, trap detection, recovery, decoys, invisibility, teleporting, and smoke.

[Watch the Stealth Masterwork walkthrough](/adapt/masterworks/stealth) to see **Living Shadow**, the 3 masteries, the capstone and each adaptation’s bonuses.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/stealth/level_up.590a5b3020fa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/stealth/level_up-pack.aa545d30df3c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/stealth/level_up-plain.3e14828569b5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Adaptations

Every adaptation has an Enabled control at the bottom of its level screen. Personal choices are saved per player; the server can lock controls and restrict choices. Full, half and quarter settings only reduce the earned server value. Defaults retain ordinary behavior unless a shared gesture needs one adaptation to take priority.

### Silent Step (`stealth-silent-step`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Step" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/silent_step.7c4bcd8938f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Silent Step" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/silent_step.7dd4a6285a50-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silent Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/silent_step-pack.63842f2d6d61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Silent Step, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/silent_step-pack.9ffc3c5f6cbc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silent Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/silent_step-plain.04a2c06a39df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Silent Step, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/silent_step-plain.2cd40ac3fe5c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

2 levels · 1 knowledge, then 2 per level

Sneak outside an observer’s line of sight to stay hidden. Invisibility, a Shadow Decoy or a Smoke Pellet cloud can hide you even when the observer faces you. Mobs that have already detected you, mobs you hurt and blacklisted creatures can keep hunting you. Other mobs drop you as a target. While concealed, you can fall an extra `safeFallBlocksPerLevel` blocks per level without taking damage. An unseen melee hit counts as a backstab and deals more bonus damage to mobs than to players.

The Adapt client shades the edges of your screen while you’re hidden. Other clients keep their usual view unless the server enables `darknessWhileHidden`. Spectators can see invisible players, so they don’t count as observers for detection.

Personal controls: Private threat outlines (on/off); Private detection status (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `radiusBase` | `6` | Mob scan radius in blocks, before level scaling. Clamped to 1-16. |
| `radiusFactor` | `8` | Extra mob scan radius gained at max level. |
| `playerDetectionRadiusBase` | `10` | Player scan radius in blocks, before level scaling. Clamped to 1-24. |
| `playerDetectionRadiusFactor` | `14` | Extra player scan radius gained at max level. |
| `darknessWhileHidden` | `false` | Applies Darkness while hidden on clients without the Adapt vignette. |
| `dimDurationTicksBase` | `20` | Base duration of Darkness in ticks when enabled. The scaled duration has a minimum of 160 ticks. |
| `dimDurationTicksFactor` | `20` | Extra ticks of Darkness at maximum level, added before the 160-tick minimum applies. |
| `dimAmplifier` | `0` | Strength of Darkness when enabled. |
| `mobBackstabBase` | `1.5` | Damage multiplier against mobs, before level scaling. |
| `mobBackstabFactor` | `0.5` | Extra damage multiplier against mobs at max level. |
| `playerBackstabBase` | `1.25` | Damage multiplier against players, before level scaling. |
| `playerBackstabFactor` | `0.35` | Extra damage multiplier against players at max level. |
| `xpPerTargetDrop` | `2` | Skill XP per mob that dropped you as its target during a scan. |
| `xpPerBonusDamage` | `3.0` | Skill XP per point of final backstab damage. |
| `showThreatGlows` | `true` | Shows per-viewer glowing on nearby threats while sneaking. Red means can detect, gray means almost. |
| `almostLookDotMargin` | `0.2` | How far below the detection threshold still counts as an almost-detect. Clamped to 0-2. |
| `detectionLookDotThreshold` | `0.2` | Dot product of the observer's look vector toward you at or above which the observer detects you. Clamped to -1 to 1. |
| `allMobsAffectStealthVisibility` | `true` | True lets every nearby mob, passive included, break your hidden state with line of sight. False restricts that to blacklisted types. |
| `targetingBlacklistTypes` | `["WARDEN", "WITHER", "PHANTOM", "ENDER_DRAGON"]` | Entity types exempt from targeting suppression. These keep hunting you, and invisibility, decoys and smoke do not hide you from them. |
| `safeFallBlocksPerLevel` | `2` | Extra safe fall distance in blocks per level while a Silent Step session is active. |
| `retaliationMemoryMillis` | `10000` | Milliseconds a mob you hurt may keep targeting you while you sneak. |
| `threatScanIntervalMillis` | `250` | Milliseconds between threat-awareness scans while sneaking. |
| `maxTargetDropEntitiesPerScan` | `32` | Maximum mobs inspected by each target-drop scan. |
| `maxThreatEntitiesPerScan` | `32` | Maximum mobs and players inspected by each threat-awareness scan. |
| `threatScanCompletionDelayTicks` | `2` | Ticks a scan waits for per-entity checks before applying a partial result. Clamped to 1-4. |

### Sneak Speed (`stealth-speed`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sneak Speed" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/speed.a7a8d9ef0bc3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sneak Speed" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/speed.436db8f15060-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sneak Speed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/speed-pack.df7e327b5d4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sneak Speed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/speed-pack.d67486b7a638-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sneak Speed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/speed-plain.89c261b9f839-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sneak Speed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/speed-plain.b8818b3c27bb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 5 knowledge, then 4 per level

Sneaking or crawling on the ground in survival or adventure raises sneak speed, including while you stand still, and can apply auto-step. Riding, flying, and gliding turn it off.

Use the personal controls to toggle automatic steps up and down or set maximum stealth speed to full, half or quarter speed.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `setInterval` | `50` | Milliseconds between refresh passes. Also the adaptation's registered tick interval. |
| `baselineWalkSpeed` | `0.2` | Walk speed used as the reference when the player's live walk speed is effectively zero. |
| `maxSpeedBonus` | `0.4666666666666667` | Walk-speed-equivalent bonus at max level. The default lands max level exactly on the vanilla sneak-speed cap. |
| `crawlBonusMultiplier` | `1.15` | Multiplier applied to the bonus while crawling on land. |
| `minWalkSpeed` | `-1` | Lower clamp on the walk speed used in the scalar math. |
| `maxWalkSpeed` | `1` | Upper clamp on the walk speed used in the scalar math. |
| `enableAutoStep` | `true` | Master switch for both auto-step behaviors. |
| `enableAutoStepUp` | `true` | Applies the step height modifier so one-block ledges are walked up. |
| `stepHeightBonus` | `0.4` | Extra step height in blocks applied while active. |
| `enableAutoStepDown` | `true` | Allows stepping down one block while moving. |
| `autoStepProbeDistance` | `0.45` | Forward probe distance in blocks for the step-down check. |
| `autoStepForwardPush` | `0.36` | Horizontal push applied during each step-down teleport. |
| `autoStepUseInput` | `true` | Uses raw movement input for step-down direction when the server exposes it. |
| `autoStepVelocityThreshold` | `0.01` | Minimum horizontal velocity before step-down runs. |
| `autoStepCooldownMs` | `90` | Minimum milliseconds between step-down teleports. |
| `doubleHeadroomHeightThreshold` | `1.7` | Bounding box height above which a step-down destination needs two blocks of headroom. |
| `crawlHeightMax` | `0.61` | Bounding box height at or below which the player counts as crawling on land. |
| `requireGrounded` | `true` | Requires the player to be on the ground for the boost to run. |
| `allowWhileInWater` | `false` | Allows the boost while in water or swimming. |
| `movementVelocityThreshold` | `0.005` | Minimum horizontal speed for movement to count toward Stealth statistics. |
| `activationSoundVolume` | `0.12` | Volume of the soft wool step when the speed boost starts. |
| `activationSoundPitch` | `0.9` | Pitch of the activation sound. |
| `activationSoundCooldownMs` | `250` | Minimum milliseconds between activation sounds. |
| `statIntervalMs` | `200` | Minimum milliseconds between stat increments while moving. |

### Item Snatch (`stealth-snatch`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Item Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/snatch.861510cff61f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Item Snatch" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/snatch.d968de2444c3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Item Snatch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/snatch-pack.dcb788e7efc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Item Snatch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/snatch-pack.065fdd150658-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Item Snatch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/snatch-plain.200e811011b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Item Snatch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/snatch-plain.960b8b61ad46-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 12 knowledge, then 4 per level

While you sneak, nearby drops you could pick up by hand move into your inventory on a repeating pulse; a full inventory is skipped and stacks are not converted. Each pulse inspects at most 128 entities, takes at most 32 items, and holds a pulled item for 5000 ms so it is not pulled twice.

Personal controls: Collection control (While sneaking/Automatic collection); Collected items (All eligible items/Blocks only/Food only). Automatic collection stays armed until its mode or Enabled control is changed.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `snatchRate` | `250` | Milliseconds between repeat snatch pulses while the player stays sneaking. |
| `radiusFactor` | `5.55` | Blocks of snatch radius gained at max level. Radius is `levelPercent * radiusFactor + 1`, clamped to 1-8 blocks. |

### Ghost's Armor (`stealth-ghost-armor`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghost&#x27;s Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/ghost_armor.74304967c9b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghost&#x27;s Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/ghost_armor.9d2436ab7bbb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ghost&#x27;s Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/ghost_armor-pack.18614f821fec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ghost&#x27;s Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/ghost_armor-plain.65bde732372b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

7 levels · 1 knowledge, then 3 per level

While you are alive and not being hit, a bonus armor buffer refills; the next hit that armor would reduce consumes the whole buffer. Armor-ignoring damage, including the void and starvation, ignores it, applied armor is clamped to 0-20, and consumption pays `min(10, 2.5 * incoming damage)` XP.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `maxArmor` | `16` | Armor points the buffer holds at max level. |
| `minArmor` | `2` | Armor points the buffer holds at level 1. |
| `maxArmorPerTick` | `3` | Armor points added per refresh at max level. |
| `minArmorPerTick` | `1` | Armor points added per refresh at level 1. |

### Stealth Vision (`stealth-vision`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stealth Vision" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/vision.5aeb9d3ba4f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stealth Vision" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/vision.5d1e703846e1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stealth Vision, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/vision-pack.52b433e1a9b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stealth Vision, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/vision-plain.b1ef6fac2483-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

1 level · 5 knowledge

While you sneak you gain Night Vision, incoming Blindness is refused, and invisible players get a private outline. Night Vision comes in once sneak has been held for `sneakHoldTicks` and stays for `releaseGraceTicks` after you stand up, so a quick release and re-sneak keeps it; it removes only the Night Vision this adaptation applied. Outlines use a 1500 ms lease refreshed about every 500 ms, range is the server view distance clamped to 16-160 blocks, and each pass inspects at most 128 players.

Personal controls: Night vision (on/off); Prevent blindness (on/off); Invisible player outlines (on/off).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `sneakHoldTicks` | `10` | Ticks sneak must be held before Night Vision comes in. Higher values ignore longer sneak taps. |
| `releaseGraceTicks` | `30` | Ticks Night Vision stays after sneak is released; sneaking again within it keeps the vision. |

### Enderveil (`stealth-enderveil`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enderveil" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/enderveil.5ad4a136ace9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Enderveil" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/enderveil.522701f012fa-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Enderveil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/enderveil-pack.0c60b848fe92-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Enderveil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/enderveil-plain.f7236a3e8cfc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

2 levels · 4 knowledge, then 6 per level

Endermen cannot target you while you sneak at level 1, and cannot target you at all at level 2. There are no adaptation-specific config keys.

### Shadow Decoy (`stealth-shadow-decoy`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadow_decoy.67e54ece8a13-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Decoy" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadow_decoy.be7ee1abb398-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Decoy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadow_decoy-pack.7fad2f78a322-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Decoy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadow_decoy-plain.2825fa4fe24f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Release sneak to leave a moving double wearing your gear. It takes a few steps, turns toward threats and reacts to hits. Nearby hunters pursue the double. Your own armor and both hands stay hidden while you’re invisible, so you can slip away without leaving a trail. When you reappear, other players see the gear you currently have equipped.

By default you can keep one double active, or two with the Stealth capstone. The double takes no damage. Adapt’s area and chain attacks skip it, and the decoy leaves your pets and other friendly creatures alone.

Personal controls: Decoy gesture (Release sneak/Double sneak/Empty-hand right-click then release sneak). Armed release requires an empty-main-hand right-click in air while sneaking, followed by releasing sneak. Double sneak uses a 350 ms window. When an existing decoy can be swapped by double sneak, that gesture takes priority and does not replace the decoy.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldownMillisBase` | `18000` | Milliseconds between decoys, before level scaling. |
| `cooldownMillisFactor` | `12000` | Milliseconds removed from the cooldown at max level. Floors at 1000 ms. |
| `decoyTicksBase` | `60` | Decoy lifetime in ticks, before level scaling. |
| `decoyTicksFactor` | `80` | Extra lifetime ticks gained at max level. Floors at 20 ticks. |
| `decoyRadiusBase` | `8` | Aggro redirect radius in blocks, before level scaling. |
| `decoyRadiusFactor` | `10` | Extra redirect radius gained at max level. |
| `decoyEyeHeight` | `1.62` | Eye height used when facing the fake player at viewers. |
| `tabListRemoveDelayTicks` | `40` | Ticks before the skinned fake player is pulled from the tab list. |
| `legacyFallbackEnabled` | `true` | Falls back to a visible armor stand when packet NPC creation fails. |
| `ownerInvisibilityRefreshTicks` | `30` | Duration in ticks of each owner Invisibility refresh. |
| `ownerInvisibilityAmplifier` | `0` | Amplifier of the owner Invisibility effect. |
| `ownerEquipmentHideResendMillis` | `250` | Milliseconds between resends of the owner equipment-hide packets. |
| `aggroRedirectIntervalMillis` | `150` | Milliseconds between aggro redirect scans. Floors at 25 ms. |
| `maxAggroEntitiesPerScan` | `32` | Maximum mobs dispatched by each redirect scan. |
| `maxPacketViewers` | `64` | Maximum players sent decoy and equipment packets for one decoy. |
| `maxViewerAddsPerRefresh` | `8` | Maximum newly tracked viewers initialized per refresh. |
| `maxViewerLookUpdatesPerRefresh` | `16` | Maximum viewer-facing rotations sent per refresh. |
| `decoyHitKnockback` | `0.28` | Horizontal knockback applied to the decoy when hit. |
| `decoyHitLift` | `0.08` | Vertical lift applied to the decoy when hit. |
| `decoySwingDetectionReach` | `4.5` | Ray distance in blocks used to detect swings at the decoy. |
| `decoySkinLayerMask` | `127` | Bitmask of visible skin layers on the fake player. |
| `xpOnDecoy` | `18` | Skill XP granted per decoy spawned. |
| `masterworkSmokeRadius` | `4.0` | Masterwork: radius of the smoke cloud a dissolving decoy leaves. |
| `masterworkSmokePulses` | `6` | Masterwork: pulses of that smoke cloud, half a second each. |

### Shadowmeld (`stealth-shadowmeld`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadowmeld" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadowmeld.d61501c48026-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadowmeld" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadowmeld.a61431b47a9d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadowmeld, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadowmeld-pack.df1bbf0d8c68-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shadowmeld, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadowmeld-pack.32d7e979bd88-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadowmeld, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadowmeld-plain.ff89d98bad2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shadowmeld, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/shadowmeld-plain.8eab45f740b7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 4 knowledge, then 5 per level

Keep sneaking while undetected to hide yourself, your armor and the items in both hands. Mobs lose their target. Attacking, taking damage, interacting, being spotted or standing up ends Shadowmeld. If another effect still conceals you, it lasts until its own timer runs out.

Personal controls: Meld activation (Eligible sneaking/Double sneak to arm). Double sneak means two presses within 350 ms; ordinary concealment and stillness requirements still apply.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `meldDelayStartMillis` | `3000` | Milliseconds of unbroken eligible sneaking before melding, at level 1. |
| `meldDelayEndMillis` | `250` | Milliseconds of unbroken eligible sneaking before melding, at max level. |
| `xpOnMeld` | `6` | Skill XP granted the moment you meld. |

### Smoke Pellet (`stealth-smoke-pellet`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Pellet" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/smoke_pellet.eab044869b77-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoke Pellet" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/smoke_pellet.7c27df5f4186-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smoke Pellet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/smoke_pellet-pack.536841335b3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smoke Pellet, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/smoke_pellet-pack.f7f50fa3cea3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoke Pellet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/smoke_pellet-plain.c4dac9cb896e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smoke Pellet, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/smoke_pellet-plain.ec2b79385936-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 4 knowledge

Sneak with gunpowder in either hand to spend one and throw a Smoke Pellet. It bursts against the first block or living creature in its path. The smoke blinds creatures, hides players and makes mobs drop their targets. Each pulse refreshes concealment for a couple of seconds. During that time, mobs within 64 blocks, including angry wardens, cannot target a hidden player again.

Personal controls: Gunpowder hand (Either hand/Main hand/Off hand); Smoke gesture (Single sneak/Double sneak); Gunpowder reserve in selected hand (No reserve/Keep 1 gunpowder/Keep 4 gunpowder). Double sneak means two presses within 350 ms. The reserve is the minimum gunpowder left in the selected hand after spending.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `radiusBase` | `2.5` | Cloud radius in blocks, before level scaling. |
| `radiusFactor` | `2.5` | Extra cloud radius gained at max level. |
| `radiusMax` | `6.0` | Hard cap on the cloud radius after scaling. |
| `pulsesBase` | `8` | Number of 10-tick cloud pulses, before level scaling. |
| `pulsesFactor` | `10` | Extra pulses gained at max level. Minimum 1. |
| `raycastRange` | `24.0` | Maximum throw distance in blocks. Clamped to 2-64. |
| `cooldownMillis` | `1500` | Milliseconds between throws. |
| `xpOnThrow` | `10` | Skill XP granted per pellet thrown. |

### Cutpurse (`stealth-cutpurse`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutpurse" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/cutpurse.a9cd47e2db9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cutpurse" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/cutpurse.82825a70f390-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cutpurse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/cutpurse-pack.4a76722c74a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cutpurse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/cutpurse-plain.0f2d3c29e883-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 4 knowledge

An undetected direct melee hit on a pillager, vindicator, piglin, or piglin brute can roll that mob's own loot table into your inventory, or onto the ground if you are full. The mob survives, spawn method does not matter, only a non-empty result counts, and the mob is stamped `cutpurse_picked` so it cannot be picked again.

Personal controls: Eligible targets (All eligible mobs/Illagers/Piglins).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `stealChanceBase` | `0.25` | Chance per qualifying hit that a steal is attempted, 0-1, before level scaling. |
| `stealChanceFactor` | `0.4` | Extra steal chance gained at max level. |
| `stealChanceMax` | `0.9` | Hard cap on the steal chance, 0-1. |
| `lootQualityBase` | `0.0` | Luck value passed to the loot table roll, before level scaling. |
| `lootQualityFactor` | `2.0` | Extra luck gained at max level. |
| `lootStacksBase` | `1` | Item stacks taken per successful steal, before level scaling. |
| `lootStacksFactor` | `2` | Extra stacks gained at max level. Minimum 1. |
| `xpOnSteal` | `15` | Skill XP granted per successful steal. |
| `masterworkBlindTicks` | `40` | Masterwork: ticks a robbed mob stays blinded. |

### Trap Sense (`stealth-trap-sense`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trap Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/trap_sense.5edde284686f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trap Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/trap_sense.ef6d67398b3f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trap Sense, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/trap_sense-pack.71f7f94f0858-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trap Sense, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/trap_sense-plain.3ec80668dc55-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 3 knowledge

While you sneak, nearby `TRAPPED_CHEST`, `TRIPWIRE`, `TRIPWIRE_HOOK`, `SCULK_SENSOR`, `CALIBRATED_SCULK_SENSOR`, `SCULK_SHRIEKER`, and any `*_PRESSURE_PLATE` are outlined for you only, at most 96 markers per scan: sculk RGB `40, 220, 210`, tripwire and hooks RGB `255, 220, 45`, everything else RGB `255, 70, 70`. Below max level, sneaking can suppress movement vibrations (`STEP`, `SWIM`, `FLAP`, `HIT_GROUND`, `ELYTRA_GLIDE`, `SPLASH`, `BOUNCE` where present, `TELEPORT`, `ENTITY_MOUNT`, `ENTITY_DISMOUNT`); at max level every movement vibration is suppressed even while not sneaking, and the block that would have heard you is outlined.

Personal controls: Private trap outlines (on/off); Trapped chests (on/off); Tripwires (on/off); Pressure plates (on/off); Sculk traps (on/off). Filters and the outline switch affect sensing only. Earned sculk movement protection remains active while the adaptation is enabled.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `rangeBase` | `4.0` | Trap reveal radius in blocks, before level scaling. |
| `rangeFactor` | `4.0` | Extra reveal radius gained at max level. The result is clamped to 3-8 blocks. |
| `mercyMaxChance` | `0.7` | Suppression chance at max level, used as a ceiling. Effective chance below max level is this value scaled by `level / maxLevel`. |
| `scanIntervalMillis` | `500` | Milliseconds between trap scans while sneaking. Floors at 200 ms. |

### Assassinate (`stealth-assassinate`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Assassinate" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/assassinate.ceae83b9d5b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Assassinate" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/assassinate.b4e0f80545bd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Assassinate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/assassinate-pack.35fd501435bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Assassinate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/assassinate-plain.d40da1d43689-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 6 knowledge

An undetected melee hit on a mob whose max health is within the cap deals your held weapon's own attack damage (1 for a bare hand, plus the item's attack damage attribute) times `damageMultiplierBase + levelPercent * damageMultiplierFactor`, at most `maxDamage`. That is 2.0, 2.3, 2.6 and 2.9 times the weapon at levels 1 to 4, so a netherite sword strikes for 16 to 23.2. Strength, crits, enchantments and every other damage bonus are left out of the strike, and the target's armor and protection still reduce it. Players, wardens, and mobs that implement the boss interface are excluded.

Personal controls: Require sneaking (on/off); Eligible targets (All eligible mobs/Hostile monsters/Animals).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `healthCapBase` | `22.0` | Maximum health a target may have to be executable, before level scaling. |
| `healthCapFactor` | `38.0` | Extra executable health gained at max level. |
| `damageMultiplierBase` | `1.7` | Weapon damage multiplier before level scaling. |
| `damageMultiplierFactor` | `1.2` | Extra weapon damage multiplier gained at max level. |
| `maxDamage` | `30` | Most damage one strike deals, before the target's armor. |
| `cooldownBase` | `40000` | Milliseconds between executions, before level scaling. |
| `cooldownFactor` | `20000` | Milliseconds removed from the cooldown at max level. Floors at 8000 ms. |
| `xpOnExecution` | `45` | Skill XP granted per execution. |
| `masterworkKillCooldownMillis` | `0` | Masterwork: cooldown left after a strike that kills, in milliseconds; 0 resets it fully. |

### Decoy Swap (`stealth-decoy-swap`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Decoy Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/decoy_swap.dfb3ea7d3507-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Decoy Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/decoy_swap.9939d80f4cff-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Decoy Swap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/decoy_swap-pack.1f624410b721-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Decoy Swap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/decoy_swap-plain.bac65dd4b2e3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 4 knowledge

With Shadow Decoy active, double-tap sneak to trade places with your double. The swap leaves a wisp of smoke where you started. With the Stealth capstone, repeated swaps cycle through your doubles, oldest first. It fails across worlds or beyond swap range. A failed swap restores the decoy and costs no cooldown or XP.

Personal controls: Swap gesture (Double sneak/Sneak and swap hands). The alternate gesture is sneak plus swap hands. Double sneak reserves an existing decoy from Shadow Decoy’s release or double-sneak creation; creating a new decoy never swaps it in the same input event.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `swapRangeBase` | `10.0` | Maximum distance in blocks to your decoy, before level scaling. |
| `swapRangeFactor` | `20.0` | Extra swap range gained at max level. |
| `cooldownBase` | `12000` | Milliseconds between swaps, before level scaling. |
| `cooldownFactor` | `8000` | Milliseconds removed from the cooldown at max level. Floors at 2000 ms. |
| `doubleTapWindowMillis` | `400` | Maximum milliseconds between the two sneak presses to count as a double tap. |
| `xpOnSwap` | `12` | Skill XP granted per successful swap. |
| `masterworkDecoyLifeTicks` | `80` | Masterwork: after a swap your decoy lasts at least this many more ticks. |

### Umbral Recovery (`stealth-umbral-recovery`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Umbral Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/umbral_recovery.c5e7d093c91c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Umbral Recovery" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/umbral_recovery.5c357e5377f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Umbral Recovery, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/umbral_recovery-pack.908fbad851e3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Umbral Recovery, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/stealth/umbral_recovery-plain.8259f51d16c2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 3 knowledge, then 4 per level

A kill while crouched restores hunger and, if Invisibility is already active, extends it; nothing happens when hunger is already full and you are visible. Saturation rises with the hunger refund but never above the new food level.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `refundBase` | `2` | Food points restored per sneaking kill, before level scaling. |
| `refundFactor` | `4` | Extra food points restored at max level. Minimum 1. |
| `extensionTicksBase` | `40` | Ticks added to an active Invisibility per sneaking kill, before level scaling. |
| `extensionTicksFactor` | `120` | Extra extension ticks gained at max level. |
| `maxInvisibilityTicks` | `1200` | Ceiling on the Invisibility duration reachable through extension. |
| `xpOnRecovery` | `8` | Skill XP granted per recovery. |

## Reference

Base damage XP and its damage milestones use final damage after mitigation, capped at the target's remaining health. Each target supplies at most its maximum health in damage credit per skill over ten minutes; healing the target or reconnecting does not refresh that allowance. Self-hits, your own tamed pets, summoned minions, and grave mobs supply no base damage credit.

### Skill XP sources

| Trigger | Award | Notes |
|---------|-------|-------|
| Passive sneak pulse (every `1412` ms) | `sneakXP` scaled by elapsed time over the interval | Requires at least a quarter block of displacement between pulses while sneaking, without riding, swimming, sprinting, flying, or gliding, in survival or adventure mode. |
| Damaging any valid living entity while sneaking | Damage dealt times `sneakCombatXPMultiplier` | Rate-limited by `sneakCombatXpCooldown`. Damage milestones count only qualifying credited hits. Parrots and invalid targets are excluded. |
| First melee hit on a mob that is not targeting you | `unawareOpenerXp`, plus `unseenOpenerBonusXp` when you are sneaking and the mob is not looking at you | The base needs no sneaking. "Not looking" means you are more than 60 degrees off its gaze. Mobs from spawners, trial spawners, eggs, buckets, breeding, or portals pay nothing. Each mob pays once per player every ten minutes; summoned minions, grave mobs, and your own tamed pets pay nothing. |
| Killing while sneaking | `sneakKillXP` | Tragoul skeletal servants and Excavation grave mobs are excluded. |
| Launching a projectile while sneaking | No XP | Adds `stealth.arrows.sneaking` only. |

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/stealth.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Set to false to disable the whole skill. |
| `skillColor` | `"&8"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `opener`, `combat`, `kill`, `sneak`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `opener = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `challengeSneak1kReward` | `1750` | XP paid for `challenge_sneak_1k`. |
| `challengeSneak5kReward` | `3500` | XP paid for `challenge_sneak_5k`. |
| `challengeSneak20kReward` | `8750` | XP paid for `challenge_sneak_20k`. |
| `sneakXP` | `0.4` | Base passive sneak XP per interval, before cadence scaling. |
| `sneakCombatXPMultiplier` | `3.0` | Multiplier applied to damage dealt while sneaking when converting it to XP. |
| `sneakCombatXpCooldown` | `1250` | Milliseconds between XP awards for sneaking combat damage. |
| `sneakKillXP` | `60` | XP for a kill made while sneaking. |
| `challengeStealthDmg500Reward` | `1500` | XP paid for `challenge_stealth_dmg_500`. |
| `challengeStealthDmg5kReward` | `5000` | XP paid for `challenge_stealth_dmg_5k`. |
| `challengeStealthKills10Reward` | `1000` | XP paid for `challenge_stealth_kills_10`. |
| `challengeStealthKills100Reward` | `5000` | XP paid for `challenge_stealth_kills_100`. |
| `challengeStealthArrows50Reward` | `1250` | XP paid for `challenge_stealth_arrows_50`. |
| `challengeStealthArrows500Reward` | `5000` | XP paid for `challenge_stealth_arrows_500`. |
| `unawareOpenerXp` | `75` | XP for the first melee hit on a mob that is not targeting you. |
| `unseenOpenerBonusXp` | `100` | Extra XP for that first hit when you are sneaking and the mob is not looking at you. |
| `masterworkDecoyStrikeShare` | `0.4` | Masterwork: share of the owner's attack damage a Shadow Decoy strike deals. |
| `masterworkDecoyStrikeMillis` | `1000` | Masterwork: milliseconds between two decoy strikes on the same mob. |
| `masterworkDecoyStrikeReach` | `3.5` | Masterwork: blocks from the decoy a drawn mob can be struck. |
| `masteryNightcloakSpeedup` | `2.0` | Mastery Nightcloak: how many times faster Shadowmeld returns after you attack. |
| `masteryKnifeWorkHideMillis` | `2000` | Mastery Knife Work: how long an Assassinate kill hides you, in milliseconds. |
| `capstoneDecoys` | `2` | Capstone: how many Shadow Decoys stand at once. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_sneak_1k` | 1000 | `challengeSneak1kReward` |
| `challenge_sneak_5k` | 5000 | `challengeSneak5kReward` |
| `challenge_sneak_20k` | 20000 | `challengeSneak20kReward` |
| `challenge_stealth_dmg_500` | 500 | `challengeStealthDmg500Reward` |
| `challenge_stealth_dmg_5k` | 5000 | `challengeStealthDmg5kReward` |
| `challenge_stealth_kills_10` | 10 | `challengeStealthKills10Reward` |
| `challenge_stealth_kills_100` | 100 | `challengeStealthKills100Reward` |
| `challenge_stealth_arrows_50` | 50 | `challengeStealthArrows50Reward` |
| `challenge_stealth_arrows_500` | 500 | `challengeStealthArrows500Reward` |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Stealth upgrades](/adapt/upgrades/stealth).
