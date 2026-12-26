---
title: "Skill - Discovery"
description: "Discovery XP sources, adaptations, controls, and configuration"
published: true
date: 2026-12-23T18:15:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Discovery awards XP once for each new block state, item, food, recipe, enchantment, entity, player, effect, biome, dimension, and world. It also scans the targeted block, mirrors collected vanilla experience into Discovery XP, pays for entering new chunks and for opening untouched loot chests, barrels, and minecart chests, and pays for completing advancements from vanilla, datapacks, or other mods: `advancementTaskXP`, `advancementGoalXP`, or `advancementChallengeXP` by frame. Adapt's own advancements, recipe unlocks, and advancements without a display pay nothing. Its 14 adaptations add block and entity details, structure guidance, chest detection, archaeology loot, armor, damage resistance, villager discounts, and faster mending.

[Watch the Discovery Masterwork walkthrough](/adapt/masterworks/discovery) to see **Naturalist**, the 4 masteries, the capstone and each adaptation’s bonuses.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/discovery/level_up.aa88b93a5d70-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/discovery/level_up-pack.b521a6b7b77b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/discovery/level_up-plain.9d6cd479f419-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player controls

Every adaptation has an Enabled control in its level screen. These controls change only your player data; the server controls permitted values, defaults and locks. Personal settings never bypass learned levels, permissions, costs, cooldowns or server limits.

| Adaptation | Additional controls |
|---|---|
| Better Mending (`discovery-better-mending`) | `xp-reserve`: XP point reserve; `repair-limit`: Maximum repaired durability |
| Cartographer Pulse (`discovery-cartographer-pulse`) | `structures`: Structure categories; `color`: Marker color; `direction-line`: Private direction line |
| Experimental Resistance (`discovery-xp-resist`) | `xp-reserve`: XP level reserve |
| Field Notes (`discovery-field-notes`) | `species-damage`: Species damage bonus |
| Insight (`discovery-insight`) | `full-details`: Full overlay details; `players`: Player targets; `hostile`: Hostile targets; `passive`: Passive targets |
| Keen Eye (`discovery-keen-eye`) | `color`: Marker color; `chests`: Chest markers; `spawners`: Spawner markers; `range`: Marker range |
| Relic Appraiser (`discovery-relic-appraiser`) | `confirmation`: Confirm rare item appraisal; `discs`: Music discs; `heads`: Heads; `trims`: Armor trims; `sherds`: Pottery sherds |
| Sixth Sense (`discovery-sixth-sense`) | `structures`: Structure categories; `hud`: Structure HUD; `full-details`: Full structure details; `cue-frequency`: Cue frequency |
| Trailblazer (`discovery-trailblazer`) | `speed-burst`: Discovery speed burst |
| Villager Attraction (`discovery-villager-att`) | `xp-reserve`: XP level reserve |

XP reserve choices retain 0, 5 or 10 points for Better Mending and levels for Resistance or villager benefits. Better Mending can stop at 100%, 50% or 25% durability. Marker colors offer default, aqua, gold and purple. Structure selection uses the server-permitted default, jigsaw-structure, mineshaft, monument, stronghold, fortress or End-city category; range and search limits remain unchanged. Compact Insight shows the species line, while compact Sixth Sense shows direction and distance. Lower cue frequency extends the existing interval. Disabling continuous displays removes that player’s markers or HUD; Polymath removes only its own XP multiplier grants.

Toggle defaults preserve the standard behavior. Size and rate presets default to Full; material, ore and structure filters default to the standard selection. Confirmation, additional gesture restrictions and reserves are off by default. Server policies are configured as `[playerPreferences.<control-id>]` in the adaptation’s TOML file.

## Adaptations

### Experimental Unity (`discovery-unity`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Experimental Unity" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/unity.7b26ef461fa4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Experimental Unity" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/unity.eee241684a07-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Experimental Unity, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/unity-pack.bb3dd609dbf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Experimental Unity, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/unity-plain.b69b05247609-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

7 levels · 3 knowledge, then 2 per level

Each positive vanilla XP award requests 5 Discovery XP, then requests `amount * xpGainedMultiplier * levelPercent` XP for one existing skill line, where `amount` is a random integer from 1 to 3. Both rewards follow skill eligibility, region policy, novelty, pressure, boosts, and earning allowances. Eligible awards include experience-orb pickups, React Fast Drops, claimed or released golem essence, and Grindstone Recovery bonuses. Each direct award triggers Unity once, regardless of its point total. XP spending, balance restoration, and cost refunds do not trigger it.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `xpGainedMultiplier` | `8` | Scales the XP handed to the randomly chosen skill line. |
| `scholarPicks` | `5` | Scholar Mastery: how many skills you can pick that Experimental Unity never feeds, at most 5. |

### World Armor (`discovery-world-armor`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of World Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/world_armor.0838dd3ca097-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of World Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/world_armor.d4c86f63cb05-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of World Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/world_armor-pack.fe4129065a70-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of World Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/world_armor-pack.b8d87084cc20-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of World Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/world_armor-plain.6e6359070aad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of World Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/world_armor-plain.ce0c634f1ccf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

3 levels · 3 knowledge, then 2 per level

Bonus armor scales with the hardness of the surrounding blocks, including stone and deepslate, and is zero in a field.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `maxPlayersPerPass` | `16` | Players whose surroundings are sampled per scheduler pass. |
| `masterworkHitArmor` | `3` | Masterwork: armor points World Armor gains for a few seconds after you take a hit. |
| `masterworkHitArmorTicks` | `120` | Masterwork: how long the extra armor after a hit lasts, in ticks. |
| `survivorArmor` | `3` | Survivor Mastery: armor points World Armor adds while you are in cover. |
| `survivorHoldMillis` | `7000` | Survivor Mastery: how long World Armor holds after you leave cover, in milliseconds. |

### Experimental Resistance (`discovery-xp-resist`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Experimental Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/xp_resist.285d249b9600-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Experimental Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/xp_resist.d128019c3f9f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Experimental Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/xp_resist-pack.ca0df8704558-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Experimental Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/xp_resist-pack.80d02786fd1c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Experimental Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/xp_resist-plain.6146c96d5948-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Experimental Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/xp_resist-plain.b12f80c8e2de-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 5 per level

A hit that would fall below `triggerHealthThreshold` after armor, or kill, spends `max(1, round(levelCostAdd * amplifier - level * levelDrain))` vanilla levels, charged as `VANILLA_EXPERIENCE` under `experience-levels`, and cuts damage by `min(maxEffectiveness, levelPercent^2 + effectivenessBase)`; missing the levels leaves the hit unchanged. A successful save grants 5 Discovery XP and starts a fixed 15-second cooldown.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `effectivenessBase` | `0.15` | Fraction of damage removed at level 0, before the level curve. |
| `maxEffectiveness` | `0.95` | Ceiling on the fraction of damage removed. |
| `levelDrain` | `2` | Vanilla levels shaved off the cost per adaptation level. |
| `levelCostAdd` | `12` | Base vanilla level cost per save before the amplifier and drain. |
| `amplifier` | `1.0` | Multiplier on the base level cost. |
| `triggerHealthThreshold` | `10.0` | Health in points below which a hit is treated as critical (2 points = 1 heart). |
| `masterworkShakeOffRadius` | `8.0` | Masterwork: radius in blocks within which mobs targeting you lose track of you when Experimental Resistance saves you. |

### Villager Attraction (`discovery-villager-att`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Villager Attraction" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/villager_att.b829fb02eee1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Villager Attraction" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/villager_att.a33ec2897264-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Villager Attraction, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/villager_att-pack.834c779e6a8b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Villager Attraction, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/villager_att-plain.8ef579119c21-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 5 knowledge, then 1 per level

Right-clicking a villager with the main hand can apply a temporary Hero of the Village effect until the trade screen closes, then restore the previous effect, at `min(clamp(maxEffectiveness, 0, 1), levelPercent^2 + effectivenessBase)`. The vanilla level cost is `max(1, ceil(levelCostAdd * amplifier - level * levelDrain))`; if it cannot be paid, the trades stay unchanged.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `effectivenessBase` | `0.005` | Proc chance at level 0, 0-1. |
| `maxEffectiveness` | `100` | Ceiling on the proc chance. The code clamps it to 1.0, so the default means no cap. |
| `levelDrain` | `2` | Vanilla levels shaved off the cost per adaptation level. |
| `levelCostAdd` | `10` | Base vanilla level cost per improved trade before the amplifier and drain. |
| `amplifier` | `1.0` | Multiplier on the base level cost. |

### Better Mending (`discovery-better-mending`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Better Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/better_mending.e03c117937d8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Better Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/better_mending.5731252741f5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Better Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/better_mending-pack.c964250b1652-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Better Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/better_mending-plain.ecbc672cb184-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

6 levels · 4 knowledge

Sneak-left-click air or a block with a damaged Mending item in the main hand to spend experience points, not levels, at `repairPerXpBase + levelPercent * repairPerXpFactor` durability per point, up to `maxXpSpendBase + levelPercent * maxXpSpendFactor` points, which is `2 + levelPercent * 4` and `14 + levelPercent * 130` on the defaults. Nothing happens if the item is undamaged, the player has no experience, or the item cooldown `max(6, round(cooldownTicksBase - levelPercent * cooldownTicksReduction))` ticks has not elapsed.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `repairPerXpBase` | `2.0` | Durability points restored per experience point at level 0. |
| `repairPerXpFactor` | `4.0` | Additional durability per experience point unlocked across the level range. |
| `maxXpSpendBase` | `14.0` | Experience points one click can spend at level 0. |
| `maxXpSpendFactor` | `130.0` | Additional experience per click unlocked across the level range. |
| `cooldownTicksBase` | `38.0` | Item cooldown after a mend at level 0, in server ticks (20 ticks = 1 second). |
| `cooldownTicksReduction` | `26.0` | Ticks removed from that cooldown across the level range. |
| `skillXpPerDurability` | `0.35` | Discovery XP per durability point restored. |

### Archaeologist (`discovery-archaeologist`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Archaeologist" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/archaeologist.5b85009694a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Archaeologist" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/archaeologist.4be16e20074c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Archaeologist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/archaeologist-pack.b63532733d55-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Archaeologist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/archaeologist-plain.193871f614da-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

6 levels · 4 knowledge

Brushing `SUSPICIOUS_SAND` or `SUSPICIOUS_GRAVEL` to completion can add a common reward (brick, clay ball, bone, flint, string, or coal) or a rare reward (diamond, emerald, gold ingot, or amethyst shard) on top of the vanilla find. Ordinary sand and gravel do not qualify, and the roll happens only after brushing completes.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `bonusRollChanceBase` | `0.12` | Chance of a bonus reward at level 0, 0-1. |
| `bonusRollChanceFactor` | `0.43` | Additional bonus chance unlocked across the level range. |
| `maxBonusRollChance` | `0.72` | Ceiling on the bonus chance. |
| `rareRewardChanceBase` | `0.04` | Chance the bonus is a rare reward at level 0, 0-1. |
| `rareRewardChanceFactor` | `0.24` | Additional rare chance unlocked across the level range. |
| `maxRareRewardChance` | `0.3` | Ceiling on the rare chance. |
| `cooldownMillisBase` | `1600` | Milliseconds between rewards at level 0. |
| `cooldownMillisFactor` | `1250` | Milliseconds removed from that cooldown across the level range. |
| `xpPerReward` | `10` | Flat Discovery XP per bonus reward. |
| `rewardValueXpMultiplier` | `0.45` | Multiplier on the reward item's value added to that XP. |

### Cartographer Pulse (`discovery-cartographer-pulse`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cartographer Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/cartographer_pulse.0f732f4630f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cartographer Pulse" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/cartographer_pulse.caaec6fac926-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cartographer Pulse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/cartographer_pulse-pack.5fe020033df0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cartographer Pulse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/cartographer_pulse-plain.6585a5f22074-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

4 levels · 4 knowledge

Sneak-right-click with a compass in the main hand to point it at the nearest selected structure in range. A successful pulse draws a private direction line and spark ring, reports the target coordinates, and spends the configured food cost. If the search finds no structure, it reports that result and starts the pulse cooldown without spending food.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `searchRangeBase` | `640` | Structure search radius in blocks at level 0. |
| `searchRangeFactor` | `768` | Additional search radius in blocks across the level range. |
| `cooldownMillisBase` | `26000` | Milliseconds between pulses at level 0. |
| `cooldownMillisFactor` | `14000` | Milliseconds removed from that cooldown across the level range. |
| `xpPerPulse` | `25` | Discovery XP per successful pulse. |
| `hungerCost` | `2` | Food points spent per pulse. The pulse is refused below this food level. |
| `masterworkSearchRangeMultiplier` | `1.5` | Masterwork: multiplier on the structure search range. |

### Insight (`discovery-insight`)

**Side view**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Side view" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/insight-side.b32f917415a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Side view, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/insight-side-pack.076d88a5e43e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Side view, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/insight-side-plain.8394f582fae4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

<div class="adapt-demo">
<video aria-label="First-person demonstration of Insight" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/insight.42bbe4f6557b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Insight" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/insight.a926e077f27b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Insight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/insight-pack.b9e2130875fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Insight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/insight-plain.dba0bd9a4cf1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 2 knowledge

With [Gloss entity overlays](/gloss/20-entity-overlays) enabled, look directly at a creature to inspect it. Insight adds hovering species, movement speed, jump strength, armor toughness, knockback resistance, and detection range, when those attributes exist, plus Stable Hand state on affected animals. Looking at another creature moves the Insight details to that target; looking away clears those details. Gloss supplies the name, health bar, hit response, attack, armor, and React stack count. Looking at a bound golem adds the golem's name as the first line of the Insight details, because a bound golem shows no nametag while Gloss entity overlays are on. Looking at one of your bound golems or skeletal servants while you hold the Crook, a Node, a Core, or a Dormant Golem also adds its [Golemancy status](/adapt/34-skill-golemancy#names-and-status) above the Insight details: health, cores, mode, channel, and Masterwork mark for a golem, or health, seconds left, and channel for a servant. Hiding golem status labels in your Animus Binding settings leaves the status out and keeps the name. Without a Gloss build that has the entity-overlay API there is no display and no inspection XP, an older Gloss is reported once and Insight stays unavailable until that server is updated and restarted, and `restrictGlossToInsight` does not turn a disabled Gloss feature on.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `rangeBase` | `6` | Inspection range in blocks at level 0. |
| `rangeFactor` | `18` | Additional inspection range in blocks across the level range. |
| `restrictGlossToInsight` | `false` | Restricts Gloss entity overlays to each active Insight learner's inspected target when true. False keeps nearby Gloss overlays and adds Insight details to the selected target. |
| `xpPerInspection` | `3` | Discovery XP per inspection. |
| `xpCooldownMs` | `10000` | Milliseconds between inspection XP grants for one player. |
| `maxPlayersPerPass` | `32` | Viewers refreshed per scheduler tick, capped internally at 32. |
| `masterworkStudyMillis` | `2000` | Masterwork: how long a look must stay on one creature to mark it, in milliseconds. |
| `masterworkMarkMillis` | `20000` | Masterwork: how long a studied creature stays marked, in milliseconds. |
| `masterworkStudyBonusMultiplier` | `2` | Masterwork: Field Notes bonus multiplier against a studied creature. |
| `readingLingerMillis` | `3000` | Milliseconds a species still counts as being read after Insight last showed one of its creatures. |

### Trailblazer (`discovery-trailblazer`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trailblazer" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/trailblazer.e871c0ee665f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trailblazer" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/trailblazer.505513e769cb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trailblazer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/trailblazer-pack.af22f64d53df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trailblazer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/trailblazer-plain.2b65336c8ed4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 2 per level

The first visit to each biome or structure type grants skill XP at that moment and a Speed effect. The XP action-bar ticker shows then when global `actionbarNotifyXp` is enabled.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `firstVisitXpBase` | `40` | Skill XP for a first visit at level 0. |
| `firstVisitXpFactor` | `160` | Additional first-visit XP unlocked across the level range. |
| `structureXpMultiplier` | `2.5` | Multiplier applied when the first visit is a structure type rather than a biome. |
| `speedDurationTicksBase` | `80` | Speed duration in ticks at level 0. |
| `speedDurationTicksFactor` | `120` | Additional speed duration in ticks across the level range. |
| `speedAmplifier` | `1` | Speed tier granted on a fresh discovery. 0 is +20% movement speed and each tier adds another +20%. |

### Field Notes (`discovery-field-notes`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/field_notes.c5d1c62ea8f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/field_notes.7accdc53302e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/field_notes-pack.f4c79fd3558d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/field_notes-plain.bd566ffeefce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 3 per level

The first kill of a mob species pays a skill XP bounty, and later kills of that species bank a permanent damage bonus up to the per-species cap.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `firstKillXpBase` | `120` | Skill XP for a first kill of a species at level 0. |
| `firstKillXpFactor` | `240` | Additional first-kill XP unlocked across the level range. |
| `bonusPerKill` | `0.15` | Damage bonus banked against a species per kill, until the cap. |
| `fieldGuideProgressFactor` | `2.0` | Field Guide Mastery: what a kill banks is multiplied by this while Insight is reading that species. |
| `perSpeciesCapBase` | `0.5` | Cap on the banked bonus per species at level 0. |
| `perSpeciesCapFactor` | `2.5` | Additional per-species cap unlocked across the level range. |
| `observeCooldownMillis` | `600000` | Least time between two observations of one species that bank notes, in milliseconds. |

### Polymath (`discovery-polymath`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Polymath" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/polymath.6ecaa5d9433d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Polymath" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/polymath.8931595af5c7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Polymath, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/polymath-pack.c23310c54ec8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Polymath, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/polymath-plain.26feadcd6fb8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 4 knowledge, then 3 per level

Each skill line at or above the threshold adds a bonus to all XP gain, up to the combined ceiling.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `perSkillBonusBase` | `0.015` | Global XP bonus contributed by each qualifying skill at level 0. |
| `perSkillBonusFactor` | `0.045` | Additional per-skill bonus unlocked across the level range. |
| `skillThreshold` | `5` | Level a skill line must reach to count as qualifying. |
| `maxTotalBonus` | `1.0` | Ceiling on the combined bonus across all qualifying skills. |

### Relic Appraiser (`discovery-relic-appraiser`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Appraiser" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/relic_appraiser.4a0a28918d59-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Relic Appraiser" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/relic_appraiser.44969e4a8203-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Relic Appraiser, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/relic_appraiser-pack.7179112ae5b6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Relic Appraiser, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/relic_appraiser-plain.700e62449ad9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 2 per level

Sneak-right-click a head, skull, music disc, armor trim template, or pottery sherd in the main hand to grant rarity-scaled Discovery XP and a bounded random XP payout to one enabled, permitted skill other than Discovery. The item is stamped with a lore tag and refused on a later attempt, placing and breaking an appraised head or skull keeps that data and lore, and with no eligible skill only the Discovery XP is granted. Golemancy items made from a pottery sherd are never appraised.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `appraiseXpBase` | `60` | Discovery XP for an appraisal at level 0, before rarity weighting. |
| `appraiseXpFactor` | `180` | Additional appraisal XP unlocked across the level range. |
| `randomSkillXpMin` | `20` | Lower bound for the additional random non-Discovery skill XP payout. Values are clamped to `0`-`10000`. |
| `randomSkillXpMax` | `60` | Upper bound for the additional random non-Discovery skill XP payout. Values are clamped to `0`-`10000` and reordered when necessary. Both zero disables this payout. |
| `discRarityWeight` | `1.5` | Rarity multiplier for music discs. |
| `headRarityWeight` | `1.4` | Rarity multiplier for heads and skulls. |
| `trimRarityWeight` | `1.25` | Rarity multiplier for armor trim templates. |
| `sherdRarityWeight` | `1.0` | Rarity multiplier for pottery sherds. |

### Sixth Sense (`discovery-sixth-sense`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sixth Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/sixth_sense.6bb5d55728ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sixth Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/sixth_sense.f5ffff7a4bb0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sixth Sense, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/sixth_sense-pack.466cbe5edec4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sixth Sense, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/sixth_sense-plain.f6ae1a801bc6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 2 per level

The action-bar center shows `{symbol} {structure} {direction} {distance}m` (N, NE, E, SE, S, SW, W, or NW) for the nearest supported generated structure, with XP text on the left, notices on the right, and no boss bar. New targets can add a short private direction line and sound, limited by the selected cue frequency. The cue clears inside a supported structure, and the experience bar fills visually without changing stored XP. The default selection searches all 16 supported structure families; a specific category limits the search to that category. Searches cover already-generated terrain within the detection radius and may load existing chunks, but never generate unexplored terrain. Results arrive progressively while the search runs. `JIGSAW` includes villages, pillager outposts, and other jigsaw structures. Walk toward the target to see its direction, distance, and proximity bar update.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `detectionRangeBase` | `48` | Structure detection radius in blocks at level 0. |
| `detectionRangeFactor` | `452` | Additional detection radius in blocks across the level range, reaching 500 at max level with the default ceiling. |
| `maxDetectionRange` | `500` | Configured ceiling for the search and HUD radius. Runtime hard-capped at 500 blocks. |
| `pulseIntervalMillis` | `4000` | Minimum milliseconds between structure searches for one player. Runtime-clamped to 2000-60000. A new search waits for the previous search to finish. Cached HUD guidance refreshes every 2000 ms. |
| `masterworkRevealRange` | `24` | Masterwork: how far from you chests and spawners inside the reached structure are outlined, in blocks. |
| `masterworkRevealLimit` | `12` | Masterwork: most chests and spawners outlined on entering the structure. |
| `masterworkRevealTicks` | `160` | Masterwork: how long the outlines last, in ticks. |

### Keen Eye (`discovery-keen-eye`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Keen Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/keen_eye.c71a7ded65d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Keen Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/keen_eye.63b8883e5440-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Keen Eye, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/keen_eye-pack.67154671592f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Keen Eye, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/discovery/keen_eye-plain.cd6dedbd71aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

5 levels · 3 knowledge, then 2 per level

Chests and spawners in the forward view cone show a private glowing outline.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `rangeBase` | `10` | Line-of-sight range in blocks at level 0. |
| `rangeFactor` | `14` | Additional line-of-sight range in blocks across the level range. |
| `glimmerDurationTicksBase` | `12` | Ticks a highlight stays visible at level 0. |
| `glimmerDurationTicksFactor` | `28` | Additional highlight ticks across the level range. |
| `viewConeCos` | `0.55` | Minimum cosine of the angle between your look direction and the container for it to glimmer. |
| `maxHighlightsPerScan` | `6` | Containers highlighted per scan, capped internally at 8. |
| `scanIntervalMillis` | `1500` | Milliseconds between line-of-sight scans for one player. |
| `maxRememberedGlimmers` | `2048` | Chests and spawners remembered per player, in the player save, as already counted toward the glimmer milestones; the oldest are forgotten past this. |

## Reference

### XP sources

Each discovery pays once. The record is kept per player per key.

| Trigger | Key recorded | XP | Stat |
|---------|--------------|----|------|
| Looking at a block, or clicking one | block data string | `discoverBlockBaseXP + value * discoverBlockValueXPMultiplier` | `discovery.blocks` |
| Any item seen (pickup, consume, the material of a seen block, an opened container, or your own inventory) | `Material` | `discoverItemBaseXP + value * discoverItemValueXPMultiplier` | `discovery.items` |
| Enchantment on a seen item | enchantment name plus roman level | `discoverEnchantBaseXP + min(discoverEnchantMaxXP, level * discoverEnchantLevelXPMultiplier)` | none |
| Taking a craft result | recipe key | `discoverRecipeBaseXP` | none |
| Eating or drinking | `Material` | `discoverFoodTypeXP` | `discovery.foods` |
| Right-clicking an entity | `EntityType` | `discoverEntityTypeXP` | `discovery.mobs` |
| Right-clicking a player | that player's UUID | `discoverPlayerXP` | none |
| Active potion effect on an entity you right-click | effect type plus roman amplifier | `discoverPotionXP` | none |
| Looking at a block in a new biome | biome key | `discoverBiomeXP` | `discovery.biomes` |
| Changing world, 15 ticks after Adapt notices the change (on Folia, within 10 ticks of arrival) | world identity plus seed | `discoverWorldXP` | none |
| The dimension of a newly seen world | `World.Environment` | `discoverEnvironmentXP` | none |
| Collecting vanilla experience | not a discovery | the raw vanilla amount, up to `orbXpPerWindow` per `orbXpWindowSeconds` | none |
| Entering a chunk for the first time | world plus chunk position | `discoverChunkXP` | none |
| Opening a naturally generated loot container before anyone else | not a discovery | `discoverLootContainerXP` | none |
| Completing a non-Adapt advancement with a display | not a discovery | `advancementTaskXP`, `advancementGoalXP`, or `advancementChallengeXP` by frame | none |

Vanilla experience pays Discovery XP point for point, but each player gets at most `orbXpPerWindow` points of it in any rolling `orbXpWindowSeconds` window; the rest of a large dump, such as furnace output stored up for a long time or an XP farm, pays nothing. Normal mining, smelting and combat stay well under the cap.

Each player remembers the chunks they have entered in 32 by 32 chunk regions, up to 1,024 regions (about a million chunks). Past that, the oldest regions are forgotten and their chunks pay again.

The look-ahead check takes up to `maxTargetChecksPerPass` players per skill tick and looks five blocks ahead, ignoring fluids. Looking at the same block again is skipped.

Opening a container pays item discovery XP for every item type inside that you have not found before. Your own inventory is checked every `inventorySweepMillis`, so items given by commands or other plugins count as well. Both reads take at most `itemScanSlotsPerTick` slots per player per tick, so a container with hundreds of thousands of slots is read over several ticks and each type pays once. Closing the container stops the read, and opening it again continues where it stopped. A container read to the end is not read again for `containerRescanSeconds`. Only inventories held by a block, an entity or your own ender chest count, so plugin menus pay nothing for their icons unless `discoverVirtualContainers` is on.

Discoveries with a value of 24 or more play the rare-find timeline effect instead of the plain particle.

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/discovery.toml` on first load.

| Key | Code default | Behavior / units |
|-----|--------------|------------------|
| `enabled` | `true` | Turns the whole skill on or off. |
| `skillColor` | `"&b"` | Legacy ampersand color code for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `new`, `chunk`, `loot-container`, `advancement`, `world`, `orbs`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `new = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `showParticles` | `true` | Plays the discovery particle and sound flourishes. |
| `forceDiscoveryParticles` | `true` | Sends the new block reveal particles forced, so they show on reduced particle settings and are never thinned under load. |
| `discoverBiomeXP` | `15` | XP for a biome you have never been in. |
| `discoverPotionXP` | `36` | XP for a potion effect and amplifier pair you have never seen. |
| `discoverEntityTypeXP` | `125` | XP for an entity type you have never inspected. |
| `discoverFoodTypeXP` | `75` | XP the first time you consume a given food. |
| `discoverPlayerXP` | `125` | XP for a player you have never inspected. |
| `discoverEnvironmentXP` | `750` | XP for a dimension you have never entered. |
| `advancementTaskXP` | `150` | XP for completing a task advancement from vanilla, a datapack, or another mod. |
| `advancementGoalXP` | `400` | XP for completing a goal advancement from vanilla, a datapack, or another mod. |
| `advancementChallengeXP` | `1000` | XP for completing a challenge advancement from vanilla, a datapack, or another mod. |
| `discoverWorldXP` | `750` | XP for a world you have never entered, keyed by identity and seed. |
| `discoverEnchantMaxXP` | `250` | Ceiling on the level-scaled part of an enchantment discovery. |
| `discoverEnchantLevelXPMultiplier` | `52` | XP per enchantment level, before the ceiling. |
| `discoverEnchantBaseXP` | `5` | Flat XP added to every enchantment discovery. |
| `discoverItemBaseXP` | `10` | Flat XP added to every item discovery. |
| `discoverRecipeBaseXP` | `15` | XP for a recipe you have never crafted. |
| `discoverItemValueXPMultiplier` | `1` | Multiplier applied to an item's value in an item discovery. |
| `discoverBlockBaseXP` | `3` | Flat XP added to every block discovery. |
| `discoverBlockValueXPMultiplier` | `0.333` | Multiplier applied to a block's value in a block discovery. |
| `maxTargetChecksPerPass` | `64` | Players given a look-ahead ray trace per skill tick, taken from a rotating cursor. |
| `discoverChunkXP` | `2` | XP the first time you enter each chunk. |
| `discoverLootContainerXP` | `40` | XP for opening a naturally generated loot container before anyone else. |
| `discoverContainerItems` | `true` | Pays item discovery XP for new item types in opened containers and in your own inventory. |
| `discoverVirtualContainers` | `false` | Also counts inventories no block or entity holds, such as plugin menus. |
| `itemScanSlotsPerTick` | `2048` | Most container and inventory slots read for one player per tick while looking for new item types. |
| `containerRescanSeconds` | `300` | Seconds after a container has been read to the end before reopening it reads it again. |
| `inventorySweepMillis` | `1000` | Milliseconds between checks of each player's own inventory for new item types. |
| `orbXpWindowSeconds` | `60` | Length of the rolling window over which vanilla experience pays Discovery XP. |
| `orbXpPerWindow` | `250` | Most vanilla experience points per player per window that pay Discovery XP; `0` removes the limit. |
| `masterworkStudiedRange` | `24` | How far from you a Studied creature glows for you through walls, in blocks. |
| `masterworkMaxStudiedGlows` | `16` | Most Studied creatures glowing at once for one player, nearest first. |
| `masterworkFightGapMillis` | `30000` | Milliseconds a Studied creature must go without hitting you before its next hit starts a new fight and deals nothing. |
| `capstoneStudiedRange` | `32` | Capstone: how far from you a Studied creature glows for you through walls, in blocks. |
| `capstoneCritMultiplier` | `1.5` | Capstone: damage multiplier of your first hit on a Studied creature in each fight; 1.5 is the vanilla critical hit. |
| `insightReadRange` | `32` | Farthest creature a look counts as an Insight read for mutated Discovery abilities, in blocks. |
| `insightReadHoldMillis` | `500` | How long a look must stay on one creature to count as a read, in milliseconds. Checks run every half second. |

### Challenges

| Challenge | Threshold | Reward knob |
|---|---|---|
| `challenge_discover_items_50` | 50 | 500 |
| `challenge_discover_items_250` | 250 | 1500 |
| `challenge_discover_blocks_50` | 50 | 500 |
| `challenge_discover_blocks_250` | 250 | 1500 |
| `challenge_discover_mobs_25` | 25 | 500 |
| `challenge_discover_mobs_75` | 75 | 1500 |
| `challenge_discover_biomes_10` | 10 | 500 |
| `challenge_discover_biomes_40` | 40 | 1500 |
| `challenge_discover_foods_10` | 10 | 500 |
| `challenge_discover_foods_30` | 30 | 1500 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Discovery upgrades](/adapt/upgrades/discovery).
