---
title: "Skill - TragOul"
description: "TragOul XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T05:53:20.353Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
TragOul gains XP from taking damage and awards extra XP for surviving at low health. Its 14 adaptations add reflected damage, healing, corpse attacks, skeleton servants, armor fueled by bones, debuffs, and lethal-hit protection. Some abilities cost health, maximum health, or items. `takeAwaySkillsOnDeath` removes TragOul XP and one level from each TragOul adaptation on death.

[Watch the TragOul Masterwork walkthrough](/adapt/masterworks/tragoul) to see **Lichform**, the 4 masteries, the capstone and each adaptation’s bonuses.

## How you earn TragOul XP

When an entity damages you, qualifying hits add 1 to `trag.hitsrecieved` and the credited final damage to `trag.damage`, then pay `damageReceivedXpMultiplier` times that damage. Credited damage is capped at your remaining health, and each attacker supplies up to your maximum health in credit over ten minutes. XP and those milestone counters share `cooldownDelay`; self-inflicted and fully prevented hits provide no credit.

A survived hit that leaves you at 4 hearts or less also pays `lowHealthSurvivalXP`.

Nothing is credited if you are already dead, invulnerable, or blocking with a shield.

If Adapt's global hardcore reset is on, death wipes all skill data. Otherwise, when `takeAwaySkillsOnDeath` is on, death removes up to `deathXpLoss` TragOul XP, never below zero, and drops every learned TragOul adaptation by one level. Dropped levels forfeit their Vault refunds, and the drop also removes learned adaptations in any skill whose requirement it breaks.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/tragoul/level_up.40d1a7efc1e8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/tragoul/level_up-pack.cb5bbc24f3cc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/tragoul/level_up-plain.0d0612cc897b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player preferences

Every adaptation has an enable switch in the bottom settings row of its level screen. Server policy controls which choices are available; settings change only your player profile. Defaults preserve the standard behavior.

| Adaptation | Personal controls |
| --- | --- |
| Bone Harvest | Collect blood and bone globes independently. Declined globes remain in the world until they expire. |
| Corpse Explosion, Lance, Plague Bearer | Ignore passive mobs; restrict targets to all supported entities, undead, arthropods, or non-player entities. Existing targeting limits still apply. |
| Death Sense | Select the same target presets; use red-to-yellow or blue-to-white health outlines. |
| Life Share, Thorns | Ignore passive mobs. |
| Marrow Armor | Keep 0, 4, or 8 bones after the full absorption cost. |
| Skeletal Servant | Permit replacement at the server's cap; keep a bone reserve; choose assist-and-hunt, defend-owner, or passive behavior; pick Guard, Bowman, or Berserker for each of Servant 1 to 5. |

Blood Pact, Curse of Frailty, Last Rites, Soul Siphon, and Healing have the enable switch. Turning off Skeletal Servant dismisses owned servants without refunding bones or resetting the summon cooldown. Changing stance clears their current targets, and changing a servant slot's role rearms the living servant in that slot at once. Undead includes zombies and variants, skeletons and variants, phantoms, zombified piglins, zoglins, withers, and undead horses; arthropods includes spiders, cave spiders, silverfish, endermites, and bees.

## Adaptations

### Thorns (`tragoul-thorns`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorns" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/thorns.51a952c4eb60-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorns" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/thorns.d1e84a8945a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thorns, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/thorns-pack.53fb1185847a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thorns, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/thorns-pack.6980322caeb1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thorns, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/thorns-plain.bdb8e1bcf769-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thorns, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/thorns-plain.8881719395f9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A hit, including a projectile, reflects `damageMultiplierPerLevel` times the learned level back to the attacker or the shooter, at most once per 1.5 seconds. Reflection follows the attacker across Folia regions and credits damage actually dealt. With `ignore passiveMobs`, passive and neutral mobs stay excluded when provoked, including reflections from skeletal servants, while hostile mobs and players still follow normal combat protection.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `damageMultiplierPerLevel` | `1.75` | Health points reflected per learned level. |
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from reflected damage. |

### Globe of Pain (`tragoul-globe`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Globe of Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/globe.ffa6983061fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Globe of Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/globe.45f618087085-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Globe of Pain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/globe-pack.d2be4d33b6dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Globe of Pain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/globe-pack.97fd355e7901-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Globe of Pain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/globe-plain.876796b0f3f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Globe of Pain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/globe-plain.ab097437aea2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A melee hit is split as `originalDamage / (sharedTargets + 1)` plus the per-level bonus across the struck mob and nearby valid mobs, then armor and resistance apply per mob. Share radius caps at 24 blocks and shared targets cap at 8.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldown` | `1` | Seconds between activations for one player, floored at 0.5 seconds. |
| `rangePerLevel` | `3.0` | Blocks of share radius added per learned level. |
| `initalRange` | `5.0` | Base share radius in blocks. The misspelling is the real key name. |
| `bonusDamagePerLevel` | `1` | Health points of extra damage per learned level, added to every share. |
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from secondary shared damage, even when provoked. |

### Will of Pain (`tragoul-healing`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Will of Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/healing.364252184f29-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Will of Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/healing.ff5fff2fe815-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Will of Pain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/healing-pack.b086cc962adb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Will of Pain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/healing-plain.f27695ccfb49-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A living attacker that damages you loses a fixed amount of health, and you are healed for what it actually lost, capped by your missing health. Your skeletal servants cannot be drained.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `drainDamageStart` | `0.5` | Health points drained from each attacker at level 1. |
| `drainDamageEnd` | `2.0` | Health points drained at max level. Levels in between interpolate. |
| `masterworkCursedDrainMultiplier` | `2.0` | Masterwork: drain multiplier against an attacker under Curse of Frailty. |
| `bloodReserveDrainPerSecond` | `2.0` | Blood Reserve: most drain taken past full health banked as absorption each second. Drain from farmed mobs, minions and your own pets is never banked. |

### Corpse Lances (`tragoul-lance`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corpse Lances" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/lance.b88c85e3f5a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Corpse Lances" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/lance.142d0588a76f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Corpse Lances, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/lance-pack.c8048cc6e6b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Corpse Lances, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/lance-pack.7f1cf39c86d8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Corpse Lances, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/lance-plain.2457eded2119-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Corpse Lances, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/lance-plain.4de1f030b485-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A kill launches a lance from the corpse at the nearest valid target other than you, dealing the killing blow's final damage, counted only up to the victim's max health, times `seekerDamageMultiplier`, and also times `unarmoredDamageMultiplier` when you wear no armor, never more than `maxLanceDamage`, on a 5 second player cooldown with only one chain at a time. Search radius is `min(32, 5 + 4 x level)`, chain length is `min(6, level)` with each hop at half the previous damage, each connecting lance costs you mitigated health, and when `ignore passiveMobs` is on a nearer protected mob does not block a farther eligible target; direct attacks and player targeting stay unchanged.

The health cost does not knock the affected player back.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `seekerDelay` | `12` | Ticks between launch and impact, clamped to 1 - 40. |
| `seekerDamageMultiplier` | `1.0` | Multiplier on the killing blow's damage, clamped to 0 - 4. |
| `selfDamageAtFirstLevel` | `6.0` | Health points you take per connecting lance at level 1. |
| `selfDamageAtMaxLevel` | `2.0` | Health points you take at max level. Never higher than the level-1 value. |
| `unarmoredDamageMultiplier` | `3.0` | Extra multiplier while no armor is equipped, clamped to 1 - 10. |
| `maxLanceDamage` | `24.0` | Most damage one lance deals after every multiplier. Pair lances start from this cap too. |
| `masteryCharnelBlastedFactor` | `2.0` | Mastery Charnel: what a lance's damage is multiplied by on a mob a corpse blast already hit. |
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from seeking lances and chain hits. |

### Blood Pact (`tragoul-blood-pact`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/blood_pact.11e7e77b9ef2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/blood_pact.581ee0694dcd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Pact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/blood_pact-pack.663acb13456c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood Pact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/blood_pact-pack.8c05c1cb2b6c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Pact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/blood_pact-plain.ca6de7b6834e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood Pact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/blood_pact-plain.1ad80b9df0ca-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A hit at or above the damage trigger can grant a random set of Speed, Regeneration, Resistance, Fire Resistance, Absorption, Jump Boost, and Night Vision; Speed and Jump Boost are hidden attributes with no icon, and milk does not remove them. Absorption lasts 20 ticks less, floored at 40, and amplifiers step to 1 at level percent 0.85 for Absorption, Resistance, and Regeneration and at 0.7 for the rest.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `minDamageTriggerHearts` | `2.0` | Hearts of final damage required to roll a proc. Doubled internally into health points. |
| `procChanceBase` | `0.12` | Proc chance at level percent 0, 0-1. |
| `procChanceFactor` | `0.38` | Extra proc chance at full level percent. |
| `maxProcChance` | `0.5` | Ceiling on the proc chance, 0-1. |
| `procCooldownMillisBase` | `18000` | Milliseconds between procs at level percent 0. |
| `procCooldownMillisFactor` | `12000` | Milliseconds removed at full level percent, floored at 500 ms. |
| `effectDurationTicksBase` | `100` | Buff duration in ticks at level percent 0. |
| `effectDurationTicksFactor` | `150` | Extra duration in ticks at full level percent, floored at 40 ticks. |
| `buffCountBase` | `1` | Buffs granted at level percent 0. |
| `buffCountFactor` | `2` | Extra buffs at full level percent. One more is added when the hit was 1.6x the trigger threshold. |
| `bonusBuffChanceBase` | `0.08` | Chance of one extra buff at level percent 0, 0-1. |
| `bonusBuffChanceFactor` | `0.34` | Extra chance at full level percent, capped at 0.9. |
| `xpPerProc` | `24` | TragOul XP per proc. |

### Bone Harvest (`tragoul-bone-harvest`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/bone_harvest.a5170ab2ddda-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Harvest" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/bone_harvest.10ca0d337fe2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Harvest, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/bone_harvest-pack.bba5db06b0bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Harvest, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/bone_harvest-plain.f1573f71b093-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A kill can drop an owner-locked globe, chosen at random, tagged `adapt:tragoul-globe`: `MAGMA_CREAM` for blood or `SNOWBALL` for bone. Walk over it to collect; hoppers cannot take it.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `globeChanceBase` | `0.16` | Chance per kill of a globe at level percent 0, 0-1. |
| `globeChanceFactor` | `0.42` | Extra chance at full level percent. |
| `maxGlobeChance` | `0.7` | Ceiling on the globe chance, 0-1. |
| `globeLifetimeTicksBase` | `120` | Ticks a globe survives at level percent 0. |
| `globeLifetimeTicksFactor` | `220` | Extra ticks at full level percent, floored at 20 ticks. |
| `bloodBuffTicks` | `80` | Regeneration duration in ticks from a blood globe. |
| `bloodBuffAmplifier` | `1` | Regeneration amplifier from a blood globe. |
| `boneBuffTicks` | `100` | Duration in ticks of every buff from a bone globe. |
| `boneBuffAmplifier` | `0` | Amplifier of bone globe buffs. Absorption gets one more at level percent 0.75 and up. |
| `boneBuffCountBase` | `1` | Buffs from a bone globe at level percent 0. |
| `boneBuffCountFactor` | `2` | Extra buffs at full level percent, drawn from the same seven-effect pool as Blood Pact. |
| `xpPerGlobeSpawned` | `8` | TragOul XP paid when a globe spawns. |

### Corpse Explosion (`tragoul-corpse-explosion`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corpse Explosion" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/corpse_explosion.7526aa722176-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Corpse Explosion" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/corpse_explosion.fdd6809d2e39-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Corpse Explosion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/corpse_explosion-pack.2aef48ba0b1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Corpse Explosion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/corpse_explosion-pack.dd538b0065f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Corpse Explosion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/corpse_explosion-plain.558e6f0fad20-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Corpse Explosion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/corpse_explosion-plain.980ab7e08836-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Every mob you or a servant kills damages nearby hostile mobs for a flat amount plus a share of the dead mob's max health. Radius caps at 16 blocks, each victim is stamped `adapt:tragoul_nova_stamp`, and neutrals stay excluded when provoked if `ignore passiveMobs` is true.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `ignorePassiveMobs` | `false` | Exclude neutral enemy species from corpse novas, including servant-triggered novas. Passive animals are always excluded. |
| `radiusBase` | `3.0` | Nova radius in blocks at level percent 0. |
| `radiusFactor` | `3.5` | Extra radius in blocks at full level percent. |
| `baseDamage` | `3.0` | Flat health points of nova damage to every hostile mob hit. |
| `victimHealthFractionBase` | `0.10` | Share of the dead mob's max health added to nova damage at level percent 0. |
| `victimHealthFractionFactor` | `0.40` | Extra share at full level percent. |
| `maxDamage` | `24.0` | Ceiling on nova damage per mob, in health points. |
| `maxTargets` | `12` | Hostile mobs damaged per nova, hard-capped at 16. |
| `chainSuppressionMillis` | `5000` | Milliseconds a nova-damaged mob is barred from starting its own nova. |
| `xpPerMobHit` | `6` | TragOul XP per mob the nova actually damaged. |
| `masterworkChainDepth` | `2` | Masterwork: further nova generations a nova-killed corpse can chain through. |

### Soul Siphon (`tragoul-soul-siphon`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/soul_siphon.bbef4f263f7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soul Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/soul_siphon.338feab45f34-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soul Siphon, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/soul_siphon-pack.316d44d7577a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soul Siphon, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/soul_siphon-plain.1761b777dab9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Damage you are credited for heals you, including melee, arrows, TNT you lit, lingering clouds you threw, and evoker fangs. The heal is the smallest of the damage share, the remaining per-second cap, and your missing health, and damage past the victim's remaining health plus absorption does not count.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `healPercentBase` | `0.05` | Share of the final damage returned as health at level percent 0, 0-1. |
| `healPercentFactor` | `0.32` | Extra share at full level percent. |
| `healCapPerSecondBase` | `2.0` | Health points per second you may heal at level percent 0. |
| `healCapPerSecondFactor` | `6.5` | Extra per-second cap at full level percent, floored at 0.5. |
| `xpPerHeal` | `3` | TragOul XP per siphon heal. |
| `masterworkMaxAbsorption` | `4.0` | Masterwork: most absorption points overflow siphon healing can build up. |
| `masterworkAbsorptionTicks` | `600` | Masterwork: ticks the raised absorption ceiling lasts after the last overflow. |
| `masteryBloodReserveMaxAbsorption` | `20.0` | Mastery Blood Reserve: most absorption points overflow lifesteal can build up. |

### Skeletal Servant (`tragoul-skeletal-servant`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skeletal Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/skeletal_servant.196b599126ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skeletal Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/skeletal_servant.705d9053c847-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skeletal Servant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/skeletal_servant-pack.4b628d9ed0c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skeletal Servant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/skeletal_servant-pack.ea4fe2d1a852-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skeletal Servant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/skeletal_servant-plain.4cbe57efe748-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skeletal Servant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/skeletal_servant-plain.db4c4426b913-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge

Sneak-right-click air or a block with bones in the main hand to raise a skeleton at your feet that takes your current mark; item-use protection blocks the summon, and block-use protection blocks it on that block. Servants are tagged `adapt:tragoul_servant_owner`, do not burn in daylight, drop nothing, cannot damage you, inherit your other TragOul effects, including thorns, siphon, curse, servant-kill novas, and plague, which they keep after Crimson Tide or Plague Nova replaces those adaptations, and wear leather, chainmail, iron, or diamond, and creative mode skips the bone cost. Servants never target your tamed pets, marker armor stands, invulnerable mobs, NPCs, or Adapt minions, such as bound golems and other skeletal servants.

Each servant takes the role of the loadout slot it fills, Servant 1 to Servant 5, one per adaptation level. A slot unlocks at the level that allows that many servants, and a new servant fills the lowest slot no living servant holds. A sixth or seventh servant from the Golemancy bonus takes the role of Servant 1 or Servant 2. Any mix works, including three of one role. Sneak-right-click one of your servants with a bone to move its slot to the next role the server allows; the servant rearms on the spot, keeps its armor and the same share of its health, and the choice is saved like the Settings tab.

| Role | Weapons | Fights |
|------|---------|--------|
| Guard | Sword and shield | `guardHealthMultiplier` health and `guardDamageMultiplier` melee damage, armor in each slot at `guardArmorChance`. The shield stops `guardFrontBlockFraction` of any hit from within 60 degrees of where the guard faces. A guard more than `guardLeashRadius` blocks from you drops its target and walks back. |
| Bowman | Bow | `bowmanHealthMultiplier` health, armor at `bowmanArmorChance`, arrows deal `bowmanArrowDamageMultiplier` times their damage. Shoots like a skeleton and steps away from a target that closes inside `bowmanRetreatDistance` blocks. |
| Berserker | Axe | `berserkerHealthMultiplier` health, the axe's higher damage times `berserkerDamageMultiplier`, armor at `berserkerArmorChance`, `berserkerSpeedMultiplier` movement speed, and `berserkerChaseMultiplier` times the search radius and follow range. Half a swing after a landed hit it strikes again for `berserkerFollowUpFraction` of that hit, while it still targets the victim. |

Servants last `durationTicksBase` plus `durationTicksFactor` at full level percent, never past `lifetimeCeilingTicks` (2 minutes by default): 40 seconds at level 1 and 80 seconds at level 2. From `permanentAtLevel` (level 3) they never expire; they still leave when they die, when the cap replaces the oldest, or when you log out, die, change dimension, unlearn or turn off the adaptation, or the server stops. Lifetime granted past the ceiling, from higher levels or Golemancy, adds `damageBonusPerExtraTenSeconds` damage per 10 seconds instead: 6% at level 4 and 12% at level 5 without Golemancy. Bone golem labels show no timer for a permanent servant.

Your Golemancy skill level raises the servant cap by one for every `golemancyCapBonusEveryLevels` levels, up to `golemancyCapBonusMax` extra servants and never past 16, and lengthens servant lifetime by `golemancyDurationBonusPerLevel` per level, up to `golemancyDurationBonusMax`; each extra servant still costs `healthCostPerMinion` maximum health. With Golemancy's [Bone Frame](/adapt/34-skill-golemancy#bone-frame-golem-bone-frame), your servants also answer Crook signals, show status labels, wear a Bone Lattice of runes, and pay Golemancy XP for their kills, and with [Golem Mending](/adapt/34-skill-golemancy#golem-mending-golem-mending), bone meal heals them.

With Bone Frame, you can bind one of your servants with Animus Binding into a bone golem. A bound servant leaves your pack and your servant cap and never expires. Its `healthCostPerMinion` maximum health cost stays reserved while it lives or remains packed. Death, release, or unlearning Skeletal Servant ends that cost.

Unlearning Skeletal Servant dismisses your ordinary servants and bound bone golems. Bound golems drop their cores, runes, and supplied equipment. Packed bone golems in your inventory return their contents immediately. A packed bone golem stored elsewhere returns its contents when you next place it.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `boneCostBase` | `8` | Bones per summon at level percent 0. |
| `boneCostReduction` | `5` | Bones removed from that cost at full level percent, floored at 1. |
| `durationTicksBase` | `0` | Servant lifetime in ticks at level percent 0. |
| `durationTicksFactor` | `4000` | Extra lifetime ticks at full level percent, floored at 100. |
| `lifetimeCeilingTicks` | `2400` | Longest a servant lasts in ticks. Lifetime past it becomes damage instead of time. |
| `permanentAtLevel` | `3` | Level from which summoned servants never expire. 0 keeps every servant timed. |
| `damageBonusPerExtraTenSeconds` | `0.015` | Extra servant damage per 10 seconds of lifetime past the ceiling, as a fraction. 0.015 is 1.5%. |
| `cooldownMillisBase` | `10000` | Milliseconds between summons at level percent 0. |
| `cooldownMillisFactor` | `9000` | Milliseconds removed at full level percent, floored at 1000. |
| `servantCapPerLevel` | `1.0` | Living servants allowed per learned level, hard-capped at 16 per owner. |
| `replaceOldestAtCap` | `true` | True recycles your oldest servant when summoning at the cap. False refuses the summon. |
| `playerThreatWindowMillis` | `5000` | Milliseconds the last thing you hit or that hit you stays the pack's mark. |
| `enchantChanceBase` | `0.0` | Chance an equipped piece is enchanted at level percent 0, 0-1. |
| `enchantChanceFactor` | `0.45` | Extra enchant chance at full level percent. |
| `guardHealthMultiplier` | `1.2` | Guard max health as a multiple of a plain servant's. |
| `guardDamageMultiplier` | `0.75` | Guard melee damage as a multiple of a plain servant's. |
| `guardArmorChance` | `0.8` | Chance per armor slot that a new guard spawns wearing something, 0-1. |
| `guardFrontBlockFraction` | `0.4` | Share of a hit from within 60 degrees of the guard's facing that its shield stops, 0-1. |
| `guardLeashRadius` | `8` | Blocks a guard may stray from you before it walks back. 0 lets guards roam. |
| `bowmanHealthMultiplier` | `0.75` | Bowman max health as a multiple of a plain servant's. |
| `bowmanArrowDamageMultiplier` | `1.25` | Bowman arrow damage as a multiple of a plain archer servant's. |
| `bowmanArmorChance` | `0.35` | Chance per armor slot that a new bowman spawns wearing something, 0-1. |
| `bowmanRetreatDistance` | `5` | Blocks inside which a bowman steps back from its target. 0 holds its ground. |
| `berserkerHealthMultiplier` | `0.8` | Berserker max health as a multiple of a plain servant's. |
| `berserkerDamageMultiplier` | `1.0` | Berserker melee damage as a multiple of a plain servant's, on top of the axe's higher damage. |
| `berserkerArmorChance` | `0.3` | Chance per armor slot that a new berserker spawns wearing something, 0-1. |
| `berserkerSpeedMultiplier` | `1.15` | Berserker movement speed as a multiple of a plain skeleton's. |
| `berserkerChaseMultiplier` | `1.5` | Berserker search radius and follow range as a multiple of a plain servant's; search stays capped at 24. |
| `berserkerFollowUpFraction` | `0.35` | Share of a landed berserker hit struck again half a swing later, 0-1. 0 turns it off. |
| `healthBonusPerLevel` | `3.0` | Health points of max health added to a servant per learned level. |
| `attackBonusPerLevel` | `1.0` | Health points of attack damage added to a servant per learned level. |
| `retargetIntervalTicks` | `20` | Ticks between retarget pulses, floored at 10. |
| `targetSearchRadius` | `12` | Blocks a servant scans for hostile mobs, capped at 24. |
| `xpPerSummon` | `30` | TragOul XP per summon into a free pack slot. A summon that replaces the oldest servant pays none. |
| `healthCostEnabled` | `true` | True applies the owner max-health upkeep while servants and bone golems live. |
| `healthCostPerMinion` | `2.0` | Health points removed from your max health per living servant or bone golem. |
| `minimumOwnerMaxHealth` | `4.0` | Lowest max health the upkeep can push you to. |
| `golemancyCapBonusEveryLevels` | `20` | Golemancy skill levels for each extra living servant on top of the level cap. 0 turns the bonus off. |
| `golemancyCapBonusMax` | `2` | Most extra living servants Golemancy levels can add, still within the hard cap of 16. |
| `golemancyDurationBonusPerLevel` | `0.01` | Fraction of servant lifetime added per Golemancy skill level. 0.01 is 1% longer per level. |
| `golemancyDurationBonusMax` | `0.5` | Most extra servant lifetime Golemancy levels can add, as a fraction. 0.5 is 50% longer. |

### Marrow Armor (`tragoul-marrow-armor`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marrow Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/marrow_armor.190a40c01570-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marrow Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/marrow_armor.e7377c8863b8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marrow Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/marrow_armor-pack.82d0fe299843-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marrow Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/marrow_armor-pack.50ac4967ef99-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marrow Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/marrow_armor-plain.efd86b4efc9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marrow Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/marrow_armor-plain.6e931cb2e130-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A hit at or above the trigger consumes one bone from your inventory and removes a share of that hit. With no bones, nothing is absorbed.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `minDamageToTrigger` | `2.0` | Health points of final damage required before a bone is spent. |
| `absorbPercentBase` | `0.20` | Share of the hit removed at level percent 0, 0-1. |
| `absorbPercentFactor` | `0.30` | Extra share at full level percent. |
| `maxAbsorbPercent` | `0.6` | Ceiling on the absorbed share, 0-1. |
| `internalCooldownMillisBase` | `4000` | Milliseconds between absorbs at level percent 0. |
| `internalCooldownMillisFactor` | `2000` | Milliseconds removed at full level percent, floored at 500. |
| `xpPerAbsorb` | `8` | TragOul XP per absorbed hit. |
| `masteryHexedHideAbsorbFactor` | `2.0` | Mastery Hexed Hide: what the absorbed share of a hit is multiplied by when the attacker is under the curse. |

### Curse of Frailty (`tragoul-curse-of-frailty`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Curse of Frailty" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/curse_of_frailty.cccaf9b4567a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Curse of Frailty" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/curse_of_frailty.cb5a08e9d7b7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Curse of Frailty, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/curse_of_frailty-pack.320dd68bbeaf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Curse of Frailty, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/curse_of_frailty-plain.ab8aa233892e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

An attacker gains Weakness, and Slowness once it is unlocked; the Weakness amplifier steps to 1 at level percent 0.8. Your pets, marker armor stands, invulnerable entities, NPCs, and skeletal servants are never cursed.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `curseDurationTicksBase` | `60` | Curse duration in ticks at level percent 0. |
| `curseDurationTicksFactor` | `100` | Extra duration in ticks at full level percent, floored at 40. |
| `slownessUnlockPercent` | `0.6` | Level percent at which Slowness is added to the curse. |
| `slownessAmplifier` | `0` | Amplifier of the Slowness component, clamped to 0 - 4. |
| `perAttackerCooldownMillis` | `4000` | Milliseconds before the same attacker can be cursed again, floored at 250. |
| `xpPerCurse` | `5` | TragOul XP per curse applied. |
| `masterworkSpreadRadius` | `3.0` | Masterwork: radius in blocks around a cursed attacker within which hostile mobs are cursed too. |
| `masterworkSpreadMaxTargets` | `8` | Masterwork: most extra hostile mobs one curse spreads to. |

### Death Sense (`tragoul-death-sense`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Death Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/death_sense.304ac4090046-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Death Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/death_sense.20ed87fa161f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Death Sense, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/death_sense-pack.0658dc8b2eec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Death Sense, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/death_sense-plain.d265dfb0171d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge

Wounded damageable entities and players inside the radius glow through walls for you only. Color follows remaining health: dark red at 0.25 and below, red at 0.5, gold at 0.75, and yellow above that.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `radiusBase` | `8` | Sense radius in blocks at level percent 0. |
| `radiusFactor` | `8` | Extra radius in blocks at full level percent. |
| `maxRadius` | `32` | Ceiling on the sense radius, itself capped at 32 blocks. |
| `healthThresholdStart` | `0.5` | Health fraction at or below which a target is sensed, at level 1. |
| `healthThresholdEnd` | `0.9` | Same threshold at max level. |
| `maxOwnersPerTick` | `24` | Learned owners refreshed per scheduler tick, hard-capped at 24. |
| `maxTargetInspectionsPerTick` | `48` | Tracked targets inspected per scheduler tick, hard-capped at 48. |
| `maxMarksPerTick` | `12` | Per-owner glows refreshed per scheduler tick, hard-capped at 12. |

### Plague Bearer (`tragoul-plague-bearer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Bearer" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/plague_bearer.5d64e57916ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plague Bearer" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/plague_bearer.05bdccc9e9ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Plague Bearer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/plague_bearer-pack.a04dc737c365-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Plague Bearer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/plague_bearer-pack.9a33ab732679-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Plague Bearer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/plague_bearer-plain.1006f2120fcf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Plague Bearer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/plague_bearer-plain.1d66fb1c877e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Poison or Wither you applied, including a splash plus your own hit, jumps to nearby mobs when the mob dies with the effect still on it, and Wither is used if both are present. Marks are `adapt:tragoul_plague_owner`, `adapt:tragoul_plague_generation`, and `adapt:tragoul_plague_stamp`; radius caps at 24 blocks, and neutrals stay excluded when provoked if `ignore passiveMobs` is true.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `ignorePassiveMobs` | `false` | Exclude passive and neutral mobs from poison and wither spread; directly applied effects are unchanged. |
| `spreadRadiusStart` | `8` | Spread radius in blocks at level 1. |
| `spreadRadiusEnd` | `20` | Spread radius in blocks at max level. |
| `spreadDurationTicksBase` | `80` | Effect duration in ticks on infected mobs at level percent 0. |
| `spreadDurationTicksFactor` | `120` | Extra duration in ticks at full level percent, floored at 40. |
| `maxGenerations` | `3` | How many times one affliction may re-spread, hard-capped at 4. |
| `maxSpreadTargets` | `6` | Mobs infected per death, hard-capped at 8. |
| `amplifierBonus` | `1` | Amplifier levels added when the affliction jumps. |
| `afflictionFreshnessMillis` | `15000` | Milliseconds a mark stays valid, clamped to 1000 - 60000. |
| `xpPerInfection` | `6` | TragOul XP per infected mob. |

### Last Rites (`tragoul-last-rites`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/last_rites.64bffe233aa8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Last Rites" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/last_rites.596c9b995059-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Last Rites, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/last_rites-pack.94e2293a9f7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Last Rites, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/last_rites-pack.493da22a0cf9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Last Rites, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/last_rites-plain.7378fa265b09-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Last Rites, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/tragoul/last_rites-plain.7e89391a4208-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 6 knowledge

A hit that would kill you is refused: you are set to 1 HP and gain Invisibility plus Resistance, and hostile mobs in range that were targeting you lose that target. Its cooldown continues across reconnects, server restarts, configuration reloads, unlearning, and personal-setting changes.

Personal controls include Death-save priority: First, Normal, or Last. Only one eligible death save activates per hit; see [death-save selection](/adapt/03-player-usage#personal-settings).

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `spiritDurationTicks` | `60` | Ticks of Invisibility and Resistance after death is refused. |
| `resistanceAmplifier` | `3` | Amplifier of the Resistance effect during the spirit state. |
| `targetClearRadius` | `12` | Blocks searched for mobs targeting you, whose target is cleared. |
| `cooldownMillisBase` | `600000` | Milliseconds between saves at level percent 0. |
| `cooldownMillisFactor` | `300000` | Milliseconds removed at full level percent, floored at 30000. |
| `xpPerSave` | `120` | TragOul XP per death defied. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/tragoul.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `deathXpLoss` | `250` | TragOul XP removed on death when `takeAwaySkillsOnDeath` is true, clamped so XP never goes below zero. |
| `takeAwaySkillsOnDeath` | `false` | True makes death cost TragOul XP and drop every learned TragOul adaptation by one level. |
| `enabled` | `true` | Turns the whole TragOul skill on or off. |
| `skillColor` | `"&b"` | Legacy ampersand color code used for TragOul in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `damage-received`, `low-health`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `damage-received = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `showParticles` | `true` | Emits the skill's own damage and death particle effects. Sounds still play. |
| `cooldownDelay` | `450` | Milliseconds between XP awards for taking damage. |
| `damageReceivedXpMultiplier` | `14.4` | Skill XP per point of damage you take. |
| `lowHealthSurvivalXP` | `84` | Extra skill XP when a survived hit leaves you at 8 health (4 hearts) or less. |
| `challengeTragReward` | `500` | Knowledge paid by the TragOul challenges. |
| `masterworkSpiritMultiplier` | `2.0` | Masterwork: how many times longer the Last Rites spirit lasts. |
| `masterworkKillHealthFraction` | `0.5` | Masterwork: share of max health a kill made as a spirit returns the player at. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_trag_1k` | 1000 | `challengeTragReward` |
| `challenge_trag_10k` | 10000 | `challengeTragReward` x 3 |
| `challenge_trag_100k` | 100000 | `challengeTragReward` x 8 |
| `challenge_trag_hits_500` | 500 | `challengeTragReward` |
| `challenge_trag_hits_5k` | 5000 | `challengeTragReward` x 3 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [TragOul upgrades](/adapt/upgrades/tragoul).
