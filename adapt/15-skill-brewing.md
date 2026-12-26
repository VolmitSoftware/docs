---
title: "Skill - Brewing"
description: "Brewing XP sources, custom potions, and configuration"
published: true
date: 2026-12-21T09:04:22.003Z
tags: "adapt"
editor: markdown
dateCreated: 2026-08-09T00:00:00.000Z
---
Brewing gains XP from drinking potions and from splash hits; longer and stronger effects pay more. Lingering Brew extends durations, Super Heated Brew speeds stands beside fire or lava, and eleven permanent level-1 adaptations add custom potion recipes.

[Watch the Brewing Masterwork walkthrough](/adapt/masterworks/brewing) to see **Volatile Mix**, the 2 masteries, the capstone and each adaptation’s bonuses.

## Earning XP

Drinking a potion pays a base award plus a bonus from its custom effects, capped by `drinkEffectPowerCap`, and from upgraded (level II) status. Water, mundane, thick, and awkward potions are ignored. Throwing a splash pays the same base award plus a bonus for the splash's total effect power, and records how many entities the cloud caught. Both awards share one cooldown, so a stack does not pay per bottle. Placing a brewing stand records a placement-challenge stat and pays no XP.

**Reaching level 15**

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Reaching level 15" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/brewing/level_up.662de893b9d7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reaching level 15, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/brewing/level_up-pack.99e6bf862531-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reaching level 15, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/progression/brewing/level_up-plain.cf670586acfc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

## Player controls

Every adaptation has an Enabled control in its level screen. These controls change only your player data; the server controls permitted values, defaults and locks. Personal settings never bypass learned levels, permissions, costs, cooldowns or server limits.

| Adaptation | Additional controls |
|---|---|
| Lingering Brew (`brewing-lingering`) | `extended-lore`: Extended potion lore |

Lingering lore applies only to newly enhanced potions and remains subject to `useCustomLore`. Disabling a brewing adaptation prevents that player’s owned brewing stand from applying it; existing potions remain unchanged.

Toggle defaults preserve the standard behavior. Size and rate presets default to Full; material, ore and structure filters default to the standard selection. Confirmation, additional gesture restrictions and reserves are off by default. Server policies are configured as `[playerPreferences.<control-id>]` in the adaptation’s TOML file.

## Adaptations

### Lingering Brew (`brewing-lingering`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lingering Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/lingering.5f2fce76dd5e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Lingering Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/lingering.4d554f193e7d-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Lingering Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/lingering-pack.5f8f6ec483bb-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lingering Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/lingering-plain.28dc819d1e53-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 5 knowledge, then 3 per level

Non-instant effects from the stand owner's brewing stand gain a flat tick bonus plus the original duration times the multiplier. Instant effects are unchanged. The stand records its owner on placement, or on the first open if it has none. The owner's level is used, not the level of the player who takes the bottles.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `baseDurationBoostTicks` | `100` | Flat ticks added to every non-instant effect at level 1. |
| `durationBoostFactorTicks` | `500` | Extra flat ticks added across the full level range. |
| `durationMultiplierFactor` | `0.45` | Size of the percentage stretch at max level, applied against squared level progress. |
| `baseDurationMultiplier` | `0.05` | Percentage stretch applied at every level regardless of progress. |
| `useCustomLore` | `true` | Rewrites the potion's lore with each effect and its new duration, and hides the vanilla effect tooltip. |

### Super Heated Brew (`brewing-super-heated`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Super Heated Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/super_heated.8f01144b17ed-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Super Heated Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/super_heated.c89f8fc82f45-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Super Heated Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/super_heated-pack.53b6a42d62b3-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Super Heated Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/super_heated-plain.9c7fe3fe2c0e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

5 levels · 5 knowledge, then 3 per level

Fire or lava on the block below the stand or on its four sides shortens the brew. The stand owner's level is used, and that owner must be online. An idle stand is skipped until someone touches it. Each check removes `ceil(interval_in_ticks * total_percent)` from the brew timer, where total percent is the fire boost times the fire block count plus the lava boost times the lava block count.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `multiplierFactor` | `1.33` | Scales both heat boosts by level progress. Effective boost is the per-source multiplier times this times level progress. |
| `fireMultiplier` | `0.14` | Fraction of the check interval removed per touching fire block, before level scaling. |
| `lavaMultiplier` | `0.69` | Fraction of the check interval removed per touching lava block, before level scaling. |

### Brewing custom potions

The eleven adaptations below add brewing-stand recipes. Each is permanent, cannot be refunded, and is capped at level 1. Blaze powder in the fuel slot is consumed like a vanilla recipe. The ingredient must be left-clicked into the ingredient slot. Hoppers and drags do not start the brew. The player who clicks the ingredient is the player whose adaptation is checked.

### Bottled Absorption (`brewing-absorption`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Absorption" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/absorption.b4dcd3b53e16-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Absorption" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/absorption.3738577791e4-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Absorption, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/absorption-pack.968a16c17ced-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Absorption, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/absorption-plain.245ba8848823-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `QUARTZ`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-absorption-1` | Instant Health | `QUARTZ` | `ABSORPTION` | 1200 ticks (60 s) | 0 | 16 |
| `brewing-absorption-2` | Instant Health | `QUARTZ_BLOCK` | `ABSORPTION` | 600 ticks (30 s) | 1 | 32 |

### Bottled Blindness (`brewing-blindness`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Blindness" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/blindness.b62d1d12d196-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Blindness" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/blindness.6be5104ccb50-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Blindness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/blindness-pack.57c0efcd0b97-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Blindness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/blindness-plain.b2f32186e409-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `INK_SAC`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-blindness-1` | `AWKWARD` | `INK_SAC` | `BLINDNESS` | 600 ticks (30 s) | 0 | 16 |
| `brewing-blindness-2` | `AWKWARD` | `GLOW_INK_SAC` | `BLINDNESS` | 300 ticks (15 s) | 1 | 32 |

### Bottled Darkness (`brewing-darkness`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Darkness" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/darkness.02c21c8c07ac-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Darkness" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/darkness.2fad7ffed79a-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Darkness, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/darkness-pack.94ecd634281f-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Darkness, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/darkness-plain.cd25fea19941-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `BLACK_CONCRETE`. Menu lore claims Darkness stops the drinker sprinting. That is a claim about the vanilla effect, and Adapt does not enforce it.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-darkness` | `NIGHT_VISION` | `BLACK_CONCRETE` | `DARKNESS` | 600 ticks (30 s) | 0 | 16 |

### Bottled Decay (`brewing-decay`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Decay" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/decay.436bebbc1583-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Decay" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/decay.4b38b833cae6-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Decay, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/decay-pack.e15134c07a63-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Decay, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/decay-plain.ed0b82ca52c9-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `WITHER_ROSE`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-decay-1` | `WEAKNESS` | `POISONOUS_POTATO` | `WITHER` | 320 ticks (16 s) | 0 | 16 |
| `brewing-decay-2` | `WEAKNESS` | `CRIMSON_ROOTS` | `WITHER` | 160 ticks (8 s) | 1 | 32 |

| Key | Code default | What it does |
|-----|--------------|--------------|
| `masterworkPassRadius` | `4` | Masterwork: how far a dying mob your Decay splash withered passes its wither, in blocks. |

### Bottled Fatigue (`brewing-fatigue`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Fatigue" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/fatigue.82efbbab65fa-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Fatigue" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/fatigue.93531c88b896-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Fatigue, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/fatigue-pack.d583e5650bdf-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Fatigue, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/fatigue-plain.3fd76a775375-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `SLIME_BALL`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-fatigue-1` | `WEAKNESS` | `SLIME_BALL` | `SLOW_DIGGING` (Mining Fatigue) | 1200 ticks (60 s) | 0 | 16 |
| `brewing-fatigue-2` | `WEAKNESS` | `SLIME_BLOCK` | `SLOW_DIGGING` | 600 ticks (30 s) | 1 | 32 |

| Key | Code default | What it does |
|-----|--------------|--------------|
| `masterworkNoJumpMillis` | `3000` | Masterwork: how long what your Fatigue splash hits cannot jump, in milliseconds. |
| `masterworkPerTargetMillis` | `16000` | Masterwork: time before the same target can be stopped from jumping again, in milliseconds. |

### Bottled Haste (`brewing-haste`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Haste" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/haste.02bf179f001a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Haste" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/haste.15cceabd95f0-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Haste, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/haste-pack.d178f3c3b094-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Haste, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/haste-plain.299bddee10a8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `AMETHYST_SHARD`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-haste-1` | Speed | `AMETHYST_SHARD` | `FAST_DIGGING` (Haste) | 1200 ticks (60 s) | 0 | 16 |
| `brewing-haste-2` | Speed | `AMETHYST_BLOCK` | `FAST_DIGGING` | 600 ticks (30 s) | 1 | 32 |

### Bottled Life (`brewing-healthboost`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Life" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/healthboost.b1e180cc459e-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Life" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/healthboost.53d7021a02c3-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Life, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/healthboost-pack.ee919c047c26-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Life, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/healthboost-plain.f4ff98ec2017-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `ENCHANTED_GOLDEN_APPLE`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-healthboost-1` | Instant Health | `GOLDEN_APPLE` | `HEALTH_BOOST` | 1200 ticks (60 s) | 0 | 16 |
| `brewing-healthboost-2` | Instant Health | `ENCHANTED_GOLDEN_APPLE` | `HEALTH_BOOST` | 1200 ticks (60 s) | 1 | 32 |

### Bottled Hunger (`brewing-hunger`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Hunger" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/hunger.d8038429f342-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Hunger" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/hunger.279d3fe1986e-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Hunger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/hunger-pack.a51ae561569c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Hunger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/hunger-plain.5f88f3785bf8-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `ROTTEN_FLESH`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-hunger-1` | `AWKWARD` | `ROTTEN_FLESH` | `HUNGER` | 1200 ticks (60 s) | 0 | 16 |
| `brewing-hunger-2` | `WEAKNESS` | `ROTTEN_FLESH` | `HUNGER` | 600 ticks (30 s) | 1 | 32 |

### Bottled Nausea (`brewing-nausea`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Nausea" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/nausea.0e61b54acce9-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Nausea" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/nausea.299504b2e5b0-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Nausea, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/nausea-pack.2050b8c83188-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Nausea, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/nausea-plain.e649d997a607-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `CRIMSON_FUNGUS`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-nausea-1` | `AWKWARD` | `BROWN_MUSHROOM` | `CONFUSION` (Nausea) | 600 ticks (30 s) | 0 | 16 |
| `brewing-nausea-2` | `AWKWARD` | `CRIMSON_FUNGUS` | `CONFUSION` | 300 ticks (15 s) | 1 | 32 |

| Key | Code default | What it does |
|-----|--------------|--------------|
| `masterworkStumbleSpeed` | `0.6` | Masterwork: sideways speed a mob hit by your Nausea splash stumbles off with. |
| `masterworkStumbleLift` | `0.2` | Masterwork: upward speed added to the stumble. |

### Bottled Resistance (`brewing-resistance`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/resistance.d6553302090a-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Resistance" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/resistance.c95c8ee0c253-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Resistance, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/resistance-pack.e94dea37aa0c-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Resistance, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/resistance-plain.88dbbae60be4-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `IRON_BLOCK`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-resistance-1` | `AWKWARD` | `IRON_INGOT` | `RESISTANCE` | 1200 ticks (60 s) | 0 | 16 |
| `brewing-resistance-2` | `AWKWARD` | `IRON_BLOCK` | `RESISTANCE` | 600 ticks (30 s) | 1 | 32 |

### Bottled Saturation (`brewing-saturation`)

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Saturation" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/saturation.06bac790f1ed-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video aria-label="Third-person demonstration of Bottled Saturation" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/saturation.933b5cccb0e3-observer.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="pack" aria-label="First-person demonstration of Bottled Saturation, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/saturation-pack.87d94566d194-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bottled Saturation, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/brewing/saturation-plain.a30c77dbbbb0-pov.webm" autoplay muted loop playsinline controls preload="metadata"></video>
</div>

Menu icon: `BAKED_POTATO`.

| Recipe id | Base potion | Ingredient | Effect | Duration | Amplifier | Fuel |
|-----------|-------------|------------|--------|----------|-----------|------|
| `brewing-saturation-1` | Regeneration | `BAKED_POTATO` | `SATURATION` | 1 tick (instant) | 4 | 16 |
| `brewing-saturation-2` | Regeneration | `HAY_BLOCK` | `SATURATION` | 1 tick (instant) | 8 | 32 |

## Reference

### Skill configuration defaults

Written to `plugins/Adapt/skills/adapt/brewing.toml` on first load.

| Key | Code default | What it does |
|-----|--------------|--------------|
| `enabled` | `true` | Turns the whole Brewing skill off when false. |
| `skillColor` | `"&d"` | Legacy ampersand color code used for this skill in menus and text. |
| `xpMultiplier` | `1.0` | Scales every gameplay XP award of this skill before anti-farming rules and boosts. `2` doubles it, `0.5` halves it, `0` stops it. Orb and admin XP is not scaled. |
| `xpSources` | `{}` | Multiplier per XP source, on top of `xpMultiplier`; `0` stops a source. Source names: `drink`, `splash`, `general` for unlabelled XP, and the id of an adaptation or upgrade without `adapt:` for the XP it pays. Example: `[xpSources]` then `drink = 0.0`. |
| `xpProtections` | all `"inherit"` | Per-skill overrides of the XP anti-farming rules: `all`, `freshness`, `novelty`, `earningLimits`, `placedBlocks`, `repeatBlocks`, `spawnedMobs`, `combatBudget`, `itemTransfer`, `upgradeXpCap`. Each is `"inherit"` (follow `xpProtections` in `adapt.toml`), `"on"` (apply for this skill even when the global switch is off) or `"off"`. A rule left at inherit takes `all`. `repeatBlocks` is the same-spot decay that pays less each time one block spot is mined again; `"off"` pays that skill full block XP at a stone generator. |
| `challengeBrew1k` | `1000` | XP paid by the consumed, stand-placed and strong-potion milestones. The larger tier of each pair pays double. |
| `challengeBrewSplash1k` | `1000` | XP paid by the splash and splash-hit milestones. The larger tier of each pair pays double. |
| `splashXP` | `100` | Flat XP paid for drinking a potion and for landing a splash potion. Despite the name it covers both. |
| `cooldownDelay` | `2500` | Milliseconds between Brewing XP awards. |
| `splashMultiplier` | `0.4` | Multiplier applied to a potion's summed effect power, where each effect counts as amplifier plus one times its duration in seconds. Drinking also adds this multiplier times 25, or times 50 for an upgraded potion. |
| `drinkEffectPowerCap` | `100` | Most custom-effect power a drink counts, so lengthened potions pay at most 40 XP more than plain ones at the default multiplier. |
| `masterworkMixRadius` | `6.0` | Masterwork: blocks around the creature a set-off mix spreads both brews. |
| `masterworkMixMillis` | `5000` | Masterwork: milliseconds a set-off mix's stronger effects last. |
| `masterworkMixWindowMillis` | `3000` | Masterwork: milliseconds a creature counts as under a brew that acts at once, such as Harming. |
| `poisonersRackCloudRadius` | `3` | Poisoner's Rack: blocks around a harmful brew's splash its cloud reaches. |
| `poisonersRackCloudMillis` | `4000` | Poisoner's Rack: milliseconds a harmful brew's cloud stays. |
| `poisonersRackDoseFraction` | `0.25` | Poisoner's Rack: share of the brew's time a creature walking into the cloud gets. |
| `tonicRackDurationBonus` | `0.25` | Tonic Rack: share of its brewed time a drunk Absorption, Life, Resistance or Haste tonic runs longer. |
| `capstoneSameBrewRadius` | `6` | Capstone: blocks around the creature the same brew twice spreads. |
| `capstoneSameBrewLevels` | `1` | Capstone: levels the same brew twice adds to its effects. |

### Challenges

| Challenge | Threshold |
|---|---|
| `challenge_brew_1k` | 1000 |
| `challenge_brew_5k` | 5000 |
| `challenge_brewsplash_1k` | 1000 |
| `challenge_brewsplash_5k` | 5000 |
| `challenge_brew_stands_10` | 10 |
| `challenge_brew_stands_50` | 50 |
| `challenge_brew_strong_25` | 25 |
| `challenge_brew_strong_250` | 250 |
| `challenge_brew_splash_hits_50` | 50 |
| `challenge_brew_splash_hits_500` | 500 |
| `challenge_brewing_lingering_200` | 200 |
| `challenge_brewing_lingering_5k` | 5000 |
| `challenge_brewing_super_heated_100` | 100 |
| `challenge_brewing_super_heated_2500` | 2500 |
| `challenge_brewing_absorption_25` | 25 |
| `challenge_brewing_blindness_25` | 25 |
| `challenge_brewing_darkness_25` | 25 |
| `challenge_brewing_decay_25` | 25 |
| `challenge_brewing_fatigue_25` | 25 |
| `challenge_brewing_haste_25` | 25 |
| `challenge_brewing_health_boost_25` | 25 |
| `challenge_brewing_hunger_25` | 25 |
| `challenge_brewing_nausea_25` | 25 |
| `challenge_brewing_resistance_25` | 25 |
| `challenge_brewing_saturation_25` | 25 |

## See also

Catalog: [Skills](/adapt/10-skills-catalog). Rules: [Concepts](/adapt/02-concepts).

Upgrades after a mutation: [Brewing upgrades](/adapt/upgrades/brewing).
