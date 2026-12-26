---
title: "Skill - Taming"
description: "Taming XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T15:17:35.387Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Taming gains XP from taming, breeding, pet damage, and pet kills.

Its 14 adaptations improve pet health, damage, regeneration, targeting, recall, damage sharing, item retrieval, projectile protection, mounted combat, taming, and lethal-hit survival; Beast Recall uses a lead, Alpha's Command uses a bone, and Wild Empathy uses the animal's taming food.

[Watch the Taming Masterwork walkthrough](/adapt/masterworks/taming) to see **Pack Mind**, the 3 masteries, the capstone and each adaptation’s bonuses.

## How you earn Taming XP

- Taming an animal pays `tameSuccessXP` and counts toward `taming.tamed`.
- Breeding pays `breedXp` and counts toward `taming.bred`. The same two parents pay again only after `breedPairCooldownMs`.
- A tamed pet damaging an eligible target that is not from a spawner, trial spawner, egg, bucket, breeding or portal pays credited damage times `tameDamageXPMultiplier` and adds that credited damage to `taming.pet.damage`.
- A mob killed by your pet pays `petKillXP` plus `petKillMaxHealthXpMultiplier` per point of its maximum health and counts toward `taming.pet.kills`. Mobs from spawners, trial spawners, eggs, buckets, breeding, or portals pay nothing. The credit only fires when no player is the mob's killer, and TragOul skeletal servants and Excavation grave mobs are excluded.

Pet damage XP has a `cooldownDelay` millisecond cooldown. Tame and pet-kill XP have no cooldown.

Base damage XP and its damage milestones use final damage after mitigation, capped at the target's remaining health. Each target supplies at most its maximum health in damage credit per skill over ten minutes; healing the target or reconnecting does not refresh that allowance. Self-hits, your own tamed pets, summoned minions, and grave mobs supply no base damage credit.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/taming/level_up.6e0603a25af3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/taming/level_up-pack.22d6f4335c69-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/taming/level_up-plain.485ccfac9a0f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player preferences

Every adaptation has an enable switch in the bottom settings row of its level screen. Server policy controls which choices are available; settings change only your player profile. Defaults preserve the standard behavior.

| Adaptation | Personal controls |
| --- | --- |
| Alpha's Command | Restrict pet and target types; keep 0, 4, or 8 bones in the command hand after use. |
| Battle Bond | Toggle speed separately from the remaining buffs; toggle bond particles and glow. |
| Beast Recall | Restrict pet types; exclude sitting pets; keep 0, 4, or 8 hunger after the full recall cost. |
| Fetch | Fetch all permitted items, food, blocks, or ores/minerals; opt in wolves through red, blue, or yellow collars, or allow every collar color. |
| Guardian Instinct, Shared Pain | Restrict pet types; retain the server health minimum or require at least 50% or 75% of the pet's maximum health after protection. |
| Last Breath | Restrict eligible pet types. Rescue health, protection, teleport, and cooldown remain one action. |
| Mounted Tactics | Toggle mount handling and mounted combat bonuses independently. |
| Pack Leader Aura | Toggle speed and regeneration independently. |
| Wild Empathy | Toggle improved taming and neutral-mob pacification independently. |

Pet presets are all supported pets, wolves, cats, or equines (horses, donkeys, mules, skeleton horses, and zombie horses). They only narrow each adaptation's normal eligibility. Damage, Health Regeneration, Health Boost, and Stable Hand have the enable switch. Health Boost removes only the owner's adaptation bonus when disabled; permanent Stable Hand traits remain. Changing Fetch preferences cancels current fetches and safely returns carried items.

## Adaptations

### Tame Health (`tame-health`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tame Health" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health.04bd0db29983-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tame Health" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health.ff533dda4c26-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tame Health, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health-pack.1b18815d7f5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tame Health, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health-plain.90bec7f8f5fa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 6 per level

While you are online, every animal you own gets the max-health scalar.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `healthBoostFactor` | `2.5` | Extra max-health multiplier added at full level percent. |
| `healthBoostBase` | `0.57` | Max-health multiplier applied at level percent 0. Total is applied as a scalar to the pet's max health. |
| `maxTameablesPerPass` | `128` | Loaded tameables examined per scheduler pass. |
| `masterworkResistanceTicks` | `80` | Masterwork: ticks of Resistance I a pet gets when a hit drops it below a third of its health. |
| `masterworkResistanceCooldownMillis` | `60000` | Masterwork: milliseconds before the same pet can get the low-health Resistance again. |

### Tame Damage (`tame-damage`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tame Damage" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/damage.779c48f8bc66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tame Damage" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/damage.15c3d626450d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tame Damage, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/damage-pack.1154bda440cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tame Damage, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/damage-plain.988c82cd654a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 6 per level

While you are online, every animal you own gets the attack-damage scalar.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `baseDamage` | `0.08` | Attack-damage multiplier applied at level percent 0. |
| `damageFactor` | `0.65` | Extra attack-damage multiplier added at full level percent. Total is applied as a scalar to the pet's attack damage. |
| `maxTameablesPerPass` | `128` | Loaded tameables examined per scheduler pass. |
| `masterworkKillDamageBonus` | `0.25` | Masterwork: extra pet attack damage, as a fraction of base damage, after the pet lands a kill. |
| `masterworkKillBoostTicks` | `100` | Masterwork: ticks the kill damage bonus lasts on the pet. |

### Tame Regeneration (`tame-health-regeneration`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tame Regeneration" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health_regeneration.ace812613f34-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tame Regeneration" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health_regeneration.686c36d7d2f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tame Regeneration, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health_regeneration-pack.641b34971126-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tame Regeneration, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health_regeneration-pack.e03bed438e0b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tame Regeneration, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health_regeneration-plain.93db300febe2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tame Regeneration, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/health_regeneration-plain.cf446af9a985-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 8 knowledge, then 7 per level

When one of your pets takes damage, it heals `regenBase` plus level percent squared times `regenFactor`, capped by missing health. Each pet has a fixed 8000 ms cooldown between heals.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `regenFactor` | `5` | Health points added to the heal at full level percent. |
| `regenBase` | `1` | Health points healed at level percent 0. |

### Pack Leader Aura (`tame-pack-leader-aura`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Leader Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/pack_leader_aura.7ac2c821e8cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Leader Aura" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/pack_leader_aura.763f0385ca82-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Leader Aura, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/pack_leader_aura-pack.eb373e8240d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Leader Aura, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/pack_leader_aura-pack.3f10c042a66e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Leader Aura, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/pack_leader_aura-plain.ec96921cf7dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Leader Aura, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/pack_leader_aura-plain.56d85b5d0358-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge

Pets inside the radius gain Speed and Regeneration for as long as they stay there.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `radiusBase` | `8` | Aura radius in blocks at level percent 0. |
| `radiusFactor` | `14` | Extra aura radius in blocks at full level percent. |
| `maxAmplifier` | `2` | Highest potion amplifier the aura can reach. The applied amplifier is level percent times this, rounded down. |
| `effectTicks` | `80` | Duration in ticks of each speed and regeneration reapplication. |
| `maxOwnersPerPass` | `16` | Owners refreshed per scheduler tick, hard-capped at 16. |
| `maxTameablesPerPass` | `48` | Indexed tameables examined per scheduler tick, hard-capped at 48. |
| `masterworkDamageBonus` | `0.2` | Masterwork: extra attack damage, as a fraction of base damage, for pets inside the aura. |

### Beast Recall (`tame-beast-recall`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Beast Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/beast_recall.40f7b3815a40-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Beast Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/beast_recall.0360ccd13ecd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Beast Recall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/beast_recall-pack.8d15753f5152-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Beast Recall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/beast_recall-pack.2af8db29539e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Beast Recall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/beast_recall-plain.3acaf2923eeb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Beast Recall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/beast_recall-plain.ee263d20fc23-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

Sneak-right-click with a lead in the main hand to teleport the nearest owned pet to a safe spot beside you. The landing needs open feet and head space over solid ground, leads show an item cooldown, and pets inside the minimum distance are ignored.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `radiusBase` | `20` | Search radius in blocks at level percent 0. |
| `radiusFactor` | `38` | Extra search radius in blocks at full level percent. |
| `minRecallDistanceSquared` | `9.0` | Squared block distance a pet must exceed to be worth recalling (9.0 is 3 blocks). |
| `cooldownTicksBase` | `420` | Lead item cooldown in ticks at level percent 0. |
| `cooldownTicksFactor` | `280` | Ticks removed from that cooldown at full level percent, with a floor of 40 ticks. |
| `xpOnRecall` | `26` | Taming XP paid per successful recall. |
| `hungerCost` | `2` | Food points consumed per recall. 0 disables the cost. |
| `maxCandidatesPerActivation` | `16` | Nearby tameables inspected per recall, hard-capped at 32. |
| `maxAffectedPerActivation` | `1` | Pets recalled per activation, hard-capped at 1. 0 disables the effect. |
| `masterworkCooldownMultiplier` | `0.5` | Masterwork: multiplier on the recall cooldown. |

### Shared Pain (`tame-shared-pain`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/shared_pain.07a2f6fe9974-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Pain" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/shared_pain.7eadcc8cb01f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Pain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/shared_pain-pack.ba40d282bb2f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shared Pain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/shared_pain-pack.b09386af5912-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Pain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/shared_pain-plain.7cf9d77f7384-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shared Pain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/shared_pain-plain.d52f8807aa98-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A share of the damage that would reach you after armor is split across nearby pets and removed from your hit, and no pet is taken below its health floor. Fully blocked hits and projectiles intercepted by Guardian Instinct do not trigger Shared Pain.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `redirectPercentBase` | `0.2` | Fraction of incoming damage redirected at level percent 0, 0-1. |
| `redirectPercentFactor` | `0.35` | Extra redirected fraction at full level percent. |
| `maxRedirectPercent` | `0.7` | Hard ceiling on the redirected fraction, 0-1. |
| `petHealthFloorBase` | `1.0` | Health each pet keeps before it stops absorbing, at level percent 0. |
| `petHealthFloorFactor` | `1.0` | Extra health floor at full level percent. |
| `radiusBase` | `8.0` | Pet search radius in blocks at level percent 0. |
| `radiusFactor` | `8.0` | Extra search radius in blocks at full level percent. |
| `maxPets` | `8` | Pets included in one damage split, hard-capped at 16. |
| `xpPerRedirectedDamage` | `2.0` | Taming XP per point of damage the pack actually absorbed. |

### Mounted Tactics (`tame-mounted-tactics`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mounted Tactics" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/mounted_tactics.f5194d9ac4c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mounted Tactics" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/mounted_tactics.71f0fde0a29c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mounted Tactics, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/mounted_tactics-pack.de80720220b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mounted Tactics, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/mounted_tactics-pack.f11bfa4d48dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mounted Tactics, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/mounted_tactics-plain.d99c3426afc4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mounted Tactics, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/mounted_tactics-plain.3702f4b1f26f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

While you ride a horse-type mount (horses, donkeys, mules, and llamas), a strider, or a pig, you deal more melee damage and take less; horses gain speed and jump, striders gain speed, stop shivering over lava, and grant you Fire Resistance, and pigs grant you Resistance. Bonuses apply when you mount and clear when you dismount, and sprinting on a horse or pig adds a forward shove.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `mountedDamageBonusBase` | `0.08` | Fraction added to your mounted melee damage at level percent 0. |
| `mountedDamageBonusFactor` | `0.22` | Extra fraction at full level percent. |
| `maxMountedDamageBonus` | `0.35` | Ceiling on the mounted damage bonus, 0-1. |
| `mountedDamageReductionBase` | `0.06` | Fraction of incoming damage removed while mounted, at level percent 0. |
| `mountedDamageReductionFactor` | `0.2` | Extra fraction at full level percent. |
| `maxMountedDamageReduction` | `0.28` | Ceiling on the mounted damage reduction, 0-1. |
| `horseSpeedAmplifierBase` | `0` | Speed-effect amplifier the horse speed bonus is derived from, at level percent 0. |
| `horseSpeedAmplifierFactor` | `2` | Amplifier added at full level percent. |
| `striderSpeedAmplifierBase` | `0` | Same amplifier basis for striders, at level percent 0. |
| `striderSpeedAmplifierFactor` | `2` | Amplifier added at full level percent. |
| `horseJumpStrengthBonusBase` | `0.1` | Fraction added to horse jump strength at level percent 0. |
| `horseJumpStrengthBonusFactor` | `0.15` | Extra fraction at full level percent. |
| `pigResistanceAmplifierBase` | `0` | Resistance amplifier given to a pig rider at level percent 0. |
| `pigResistanceAmplifierFactor` | `1` | Amplifier added at full level percent. |
| `horseBaseHorizontalSpeed` | `0.3` | Reference horse speed in blocks per tick used to convert the amplifier into a movement-speed scalar. |
| `striderBaseHorizontalSpeed` | `0.24` | Same reference for striders. |
| `mountMaxHorizontalSpeed` | `0.78` | Hard ceiling in blocks per tick that the speed scalar is clamped against. |
| `horsePushBase` | `0.08` | Forward velocity added per sprinting move on a horse, at level percent 0. |
| `horsePushFactor` | `0.16` | Extra forward velocity at full level percent. |
| `pigPushBase` | `0.05` | Forward velocity added per sprinting move on a pig, at level percent 0. |
| `pigPushFactor` | `0.12` | Extra forward velocity at full level percent. |
| `xpPerMountedDamage` | `1.5` | Taming XP per point of damage you deal while mounted. |

### Fetch (`tame-fetch`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/fetch.fcb981687848-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fetch" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/fetch.0f03b460bb53-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fetch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/fetch-pack.1c2f7e63789f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fetch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/fetch-plain.272815e72729-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge

Idle tamed wolves path to a drop, pick it up within 1.5 blocks, return to within 2 blocks of you, and drop the stack at the wolf; items are never teleported. Sitting, leashed, and riding wolves are skipped, anything a protection plugin would stop you picking up stays where it is, a server with no pathfinder API leaves drops in place, and a wolf more than 11 blocks from you abandons the fetch and drops what it carried.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `fetchRangeBase` | `6.0` | Item search radius in blocks at level percent 0. |
| `fetchRangeFactor` | `10.0` | Extra search radius in blocks at full level percent. |
| `carryRateBase` | `0.35` | Chance per eligible drop that it gets fetched this pass, at level percent 0, 0-1. |
| `carryRateFactor` | `0.5` | Extra chance at full level percent. |
| `maxCarryRate` | `0.9` | Ceiling on that chance, 0-1. |
| `wolfSearchRadius` | `24.0` | Radius in blocks searched for your tamed wolves. |
| `xpPerItemFetched` | `4` | Taming XP per delivered item. |
| `maxWolves` | `6` | Eligible idle wolves used around the owner, hard-capped at 12. |
| `maxCarryPerTick` | `4` | Drops handled per owner per pass, hard-capped at 8. |
| `fetchWalkSpeed` | `1.15` | Pathfinding speed multiplier while walking a fetch, clamped to 0.1 - 4.0. |
| `pathfindRadius` | `9.0` | Farthest drop a wolf may physically fetch, in blocks, clamped internally to 11. Farther drops remain untouched. |
| `fetchDeadlineMillis` | `9000` | Milliseconds a walked fetch may run before it is abandoned, clamped to 1000 - 60000. |
| `maintenanceIntervalTicks` | `5` | Ticks between re-issuing the wolf its path, clamped to 1 - 20. |
| `masterworkFetchWalkSpeed` | `1.5` | Masterwork: movement speed multiplier while a wolf walks a fetch, clamped to 0.1 through 4.0; every eligible drop is fetched. |

### Alpha's Command (`tame-alphas-command`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Alpha&#x27;s Command" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/alphas_command.d07a907aed64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Alpha&#x27;s Command" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/alphas_command.9a92d5964109-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Alpha&#x27;s Command, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/alphas_command-pack.b914a8fb360e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Alpha&#x27;s Command, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/alphas_command-pack.619ded211afb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Alpha&#x27;s Command, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/alphas_command-plain.6af813cbcd67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Alpha&#x27;s Command, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/alphas_command-plain.c3b97e829671-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

With a bone in the main hand, sneak-left-click or sneak-melee to mark a target; nearby wolves, cats, and llamas stand up and chase it until focus ends, the target dies, or the hit is no longer legal. One bone is consumed outside creative mode; pets gain attack damage `3.0 * (amplifier + 1)` and movement speed `0.2 * (amplifier + 1)`, rechecked against PvP and PvE, and your pets, NPCs, invulnerable entities, and TragOul servants are never valid targets.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `commandRangeBase` | `8.0` | Raycast and pet-gather radius in blocks at level percent 0. |
| `commandRangeFactor` | `12.0` | Extra radius in blocks at full level percent. |
| `focusTicksBase` | `60` | Focus duration in ticks at level percent 0. |
| `focusTicksFactor` | `120` | Extra focus ticks at full level percent, with a floor of 20 ticks. |
| `focusSpeedAmplifier` | `0` | Amplifier for the attack-damage and movement-speed buff given to commanded pets. |
| `commandCooldownMillis` | `3000` | Milliseconds between commands for one player. |
| `xpPerCommand` | `12` | Taming XP per successful command. |
| `maxPets` | `12` | Pets commanded per activation, hard-capped at 24. |
| `masterworkFocusAmplifierBonus` | `1` | Masterwork: extra focus buff tiers for commanded pets; commands also spend no bone. |

### Guardian Instinct (`tame-guardian-instinct`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Guardian Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/guardian_instinct.0f9d45a4dd2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Guardian Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/guardian_instinct.35ef93e8adf1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Guardian Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/guardian_instinct-pack.353a41fd56d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Guardian Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/guardian_instinct-pack.317e8d1c563c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Guardian Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/guardian_instinct-plain.9ea10d22b81d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Guardian Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/guardian_instinct-plain.481ad5112300-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A nearby pet can intercept an incoming projectile, lunge toward you, take the shot at reduced damage, and cancel your hit. Interception uses the damage remaining after your defenses and does not also charge Shared Pain.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `interceptChanceBase` | `0.35` | Chance per incoming projectile that a pet intercepts, at level percent 0, 0-1. |
| `interceptChanceFactor` | `0.45` | Extra chance at full level percent. |
| `maxInterceptChance` | `0.8` | Ceiling on the intercept chance, 0-1. |
| `petReductionBase` | `0.4` | Fraction of the intercepted damage removed before the pet takes it, at level percent 0. |
| `petReductionFactor` | `0.35` | Extra fraction at full level percent. |
| `maxPetReduction` | `0.7` | Ceiling on that reduction, 0-1. |
| `radiusBase` | `8.0` | Radius in blocks searched for an intercepting pet, at level percent 0. |
| `radiusFactor` | `8.0` | Extra radius in blocks at full level percent. |
| `leapStrength` | `0.8` | Velocity applied to the pet as it lunges toward you. |
| `cooldownMillis` | `1200` | Milliseconds between intercepts for one player. |
| `xpPerDamageIntercepted` | `2.0` | Taming XP per point of the original incoming damage. |

### Stable Hand (`tame-stable-hand`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stable Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/stable_hand.f3512cd671e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stable Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/stable_hand.b50caa9e3f9e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stable Hand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/stable_hand-pack.95806880e96a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stable Hand, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/stable_hand-pack.979c2ce78579-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stable Hand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/stable_hand-plain.5aaaa268bde6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stable Hand, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/stable_hand-plain.5575b3d371de-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 5 per level

Taming or breeding an animal permanently applies the bias as a scalar on movement speed, jump strength, and max health, plus `bias * 10` blocks of safe fall distance.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `biasBase` | `0.1` | Attribute bias at level percent 0, as a fraction. |
| `biasFactor` | `0.2` | Extra bias at full level percent. |
| `maxBias` | `0.3` | Ceiling on the bias, 0-1. |
| `xpPerAnimal` | `20` | Taming XP per animal that receives the bias. |

### Wild Empathy (`tame-wild-empathy`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wild Empathy" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/wild_empathy.c232662135d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wild Empathy" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/wild_empathy.ebafd16b6001-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wild Empathy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/wild_empathy-pack.87bac8934175-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wild Empathy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/wild_empathy-plain.f5dbe2b523cb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 4 per level

Right-click an untamed animal with its taming food to roll an instant tame that consumes one item: `BONE` for wolves, `COD` or `SALMON` for cats and ocelots, and `WHEAT_SEEDS`, `MELON_SEEDS`, `PUMPKIN_SEEDS`, `BEETROOT_SEEDS`, `TORCHFLOWER_SEEDS`, or `PITCHER_POD` for parrots. Untamed wolves, bees, polar bears, llamas, pandas, and goats can also be calmed with no gesture.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `tamingOddsBase` | `0.25` | Chance per feed that the animal is tamed outright, at level percent 0, 0-1. |
| `tamingOddsFactor` | `0.4` | Extra chance at full level percent. |
| `maxTamingOdds` | `0.6` | Ceiling on the taming chance, 0-1. |
| `angerResistanceBase` | `0.3` | Chance per targeting attempt that the mob is calmed, at level percent 0, 0-1. |
| `angerResistanceFactor` | `0.45` | Extra chance at full level percent. |
| `maxAngerResistance` | `0.75` | Ceiling on the anger resistance, 0-1. |
| `xpPerTame` | `60` | Taming XP per forced tame. |

### Battle Bond (`tame-battle-bond`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Battle Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/battle_bond.0717461c0199-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Battle Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/battle_bond.c1ec8b9a9992-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Battle Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/battle_bond-pack.6ec1d7d63a99-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Battle Bond, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/battle_bond-pack.c6dc4abbf9cc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Battle Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/battle_bond-plain.454bd089d3d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Battle Bond, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/battle_bond-plain.cae4b6abd466-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge

When one of your pets lands a kill, you and nearby owned pets gain Speed, Regeneration, and Strength where the server exposes Strength. The menu tier is the amplifier plus 1, so displayed tier 1 is amplifier 0.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `maxBuffTier` | `1` | Highest potion amplifier reachable. The applied amplifier is level percent times (this + 1), rounded down and clamped here. |
| `buffTicksBase` | `80` | Buff duration in ticks at level percent 0. |
| `buffTicksFactor` | `120` | Extra duration in ticks at full level percent, with a floor of 20 ticks. |
| `packRadius` | `16` | Radius in blocks searched for pack members to buff. |
| `xpPerKill` | `10` | Taming XP per Battle Bond trigger. |
| `maxPack` | `12` | Pack members buffed per kill, hard-capped at 24. |
| `glowTicks` | `30` | Ticks bonded pets glow, clamped to 10 - 60. |

### Last Breath (`tame-last-breath`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/last_breath.36f86600d42a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Last Breath" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/last_breath.42e21fec9929-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Last Breath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/last_breath-pack.f2cade279de7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Last Breath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/last_breath-pack.d6b780ad4953-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Last Breath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/last_breath-plain.f01859fbec06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Last Breath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/taming/last_breath-plain.d6763dcd6dc3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge

A killing blow on a pet is refused: the pet is set to 1 HP, made immune for the invulnerability window, and teleported to a safe spot beside you.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `cooldownMillisBase` | `300000` | Per-pet cooldown in milliseconds at level percent 0. |
| `cooldownMillisFactor` | `180000` | Milliseconds removed from that cooldown at full level percent. |
| `minCooldownMillis` | `60000` | Floor on the per-pet cooldown in milliseconds. |
| `invulnTicks` | `60` | Ticks of invulnerability after a save, with a floor of 10. |
| `xpPerSave` | `40` | Taming XP per save. |
| `masterworkRegenerationTicks` | `100` | Masterwork: ticks of Regeneration a pet gets when Last Breath saves it. |
| `masterworkRegenerationAmplifier` | `1` | Masterwork: Regeneration amplifier for a saved pet, where 0 is Regeneration I. |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/taming.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole Taming skill on or off. |
| `skillColor` | `"&6"` | Legacy ampersand color code used for Taming in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `tame`, `breed`, `pet-combat`, `pet-kill`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `tame = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `cooldownDelay` | `1500` | Milliseconds between pet-damage XP awards for one player. |
| `tameDamageXPMultiplier` | `8.0` | Skill XP per point of damage your pets deal. |
| `tameSuccessXP` | `150` | Skill XP paid when you tame an animal. |
| `petKillXP` | `25` | Skill XP paid when one of your pets kills a mob. |
| `challengeTamingReward` | `500` | Knowledge paid by the breeding challenges. |
| `challengePetDmgReward` | `500` | Knowledge paid by the pet damage challenges. |
| `challengeTamedReward` | `500` | Knowledge paid by the tamed-animal challenges. |
| `challengePetKillsReward` | `500` | Knowledge paid by the pet kill challenges. |
| `breedXp` | `40` | XP for breeding two animals. |
| `breedPairCooldownMs` | `300000` | Milliseconds before the same two parents can pay breeding XP again. |
| `petKillMaxHealthXpMultiplier` | `1` | Extra pet kill XP per point of the victim's maximum health. |
| `masterworkPackRange` | `32.0` | Masterwork: blocks from the owner Alpha's Command gathers every combat pet. |
| `masterworkPackLeap` | `0.9` | Masterwork: speed in blocks per tick a commanded pet leaps at the mark with. |
| `masteryPackStrengthReach` | `8.0` | Pack Strength Mastery: blocks between two pets that the leader aura passes across. |
| `masteryWhistleCallPets` | `6` | Whistle Call Mastery: most pets one Beast Recall brings. |
| `masteryWhistleCallBondMillis` | `5000` | Whistle Call Mastery: how long each recalled pet holds Battle Bond's buffs, in milliseconds. |
| `capstonePackHeal` | `8.0` | Capstone: health every pet of the pack regains when your Alpha's Command mark dies; 2 is one heart. |
| `masteryOathboundResistanceMillis` | `3000` | Oathbound Mastery: how long a pet that took your share of a hit holds Resistance, in milliseconds. |
| `masteryOathboundResistanceAmplifier` | `0` | Oathbound Mastery: amplifier of that Resistance; 0 is Resistance I, and values above 3 count as 3. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_taming_10` | 10 | `challengeTamingReward` |
| `challenge_taming_50` | 50 | `challengeTamingReward` x 3 |
| `challenge_taming_500` | 500 | `challengeTamingReward` x 8 |
| `challenge_pet_dmg_500` | 500 | `challengePetDmgReward` |
| `challenge_pet_dmg_5k` | 5000 | `challengePetDmgReward` x 3 |
| `challenge_tamed_10` | 10 | `challengeTamedReward` |
| `challenge_tamed_100` | 100 | `challengeTamedReward` x 3 |
| `challenge_pet_kills_25` | 25 | `challengePetKillsReward` |
| `challenge_pet_kills_250` | 250 | `challengePetKillsReward` x 3 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Taming upgrades](/adapt/upgrades/taming).
