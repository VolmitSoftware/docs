---
title: "Mutation Abilities - Enchanting"
description: "The abilities of every mutation Enchanting leads"
published: true
date: 2026-12-23T15:38:49.297Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Discovery](/adapt/mutation-abilities/discovery) · [All mutations](/adapt/mutation-abilities) · [Excavation →](/adapt/mutation-abilities/excavation)

Choose a partner below to see the three abilities you get when **Enchanting** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/enchanting/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/enchanting/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Enchanting leading Agility makes the **Fleet Runesmith**. [Swap lead to Agility](/adapt/mutation-abilities/agility#enchanting)

[← Previous](/adapt/mutation-abilities/discovery#unarmed "Iron-Fisted Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#architect "Stonewrought Runesmith")

**Blur Ward**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blur Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward.189ad0239360-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blur Ward" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-blur-ward.87da610b2627-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Windcut**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Windcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut.f52d61baf0b7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Windcut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-windcut.c1b797ee37c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Updraft Edge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Updraft Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge.99f2486831d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Updraft Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-updraft-edge.d097bd986454-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Sprinter's Offer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sprinter's Offer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-sprinters-offer.ce6f2e7c1a61-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: enchanting boots or leggings at an enchanting table may stamp them with a landing mark. Whoever wears a stamped piece takes less fall damage from then on, even a player without this ability. A piece is stamped only once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stampChanceByLevel` | `0.333, 0.5, 1` | Chance an enchant on boots or leggings stamps them, at levels 1, 2 and 3. |
| `fallCutByLevel` | `0.15, 0.25, 0.35` | Share of fall damage a stamped piece takes, by the level it was stamped at. |

### Grindstone Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grindstone Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-grindstone-spring.5d3cdae759f1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Use a grindstone to remove the enchantments from boots and store them as air dashes, one per enchantment level removed. While in the air, sneak and left-click to dash forward where you look, using one dash. Stored dashes fade after a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumChargesByLevel` | `2, 4, 6` | Most dashes banked at once at levels 1, 2 and 3. |
| `fadeMillisByLevel` | `600000, 900000, 1200000` | Milliseconds banked dashes last at levels 1, 2 and 3. |
| `dashSpeed` | `1.2` | Horizontal speed of a banked dash. |
| `dashLift` | `0.25` | Upward speed of a banked dash. |

### Lightfoot Blessing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lightfoot Blessing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-lightfoot-blessing.502de56b76cd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each enchant you make at an enchanting table gives you Jump Boost and cuts your fall damage for a while. Cheap offers with a small level requirement do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumCost` | `3` | Fewest levels an enchant must cost to bless you. |
| `durationMillisByLevel` | `30000, 45000, 60000` | Milliseconds the blessing lasts at levels 1, 2 and 3. |
| `jumpAmplifierByLevel` | `0, 1, 1` | Jump Boost amplifier while blessed at levels 1, 2 and 3; 0 is Jump Boost I. |
| `fallCutByLevel` | `0.3, 0.5, 0.7` | Share of fall damage taken away while blessed at levels 1, 2 and 3. |

## Architect {#architect .pt-4 .pt-md-0}

Enchanting leading Architect makes the **Stonewrought Runesmith**. [Swap lead to Architect](/adapt/mutation-abilities/architect#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#agility "Fleet Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#axes "Cleaving Runesmith")

**Wide Script**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wide Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script.2d12d83de95a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wide Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-wide-script.856bd526f53e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Silken Erasure**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silken Erasure" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/3-silken-erasure.35fc617d2787-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Warded Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry.16336ccb5da2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warded Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry.6a28fd3fc0bb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Pick up a book with Blast Protection or Unbreaking and click it onto a stack of blocks to ward it, using up the book. Blocks you place from a Blast Protection stack survive explosions, and anyone but you who starts mining an Unbreaking block gets Mining Fatigue for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerBookByLevel` | `16, 32, 64` | Blocks one book wards at levels 1, 2 and 3. |
| `fatigueTicks` | `60` | Ticks of Mining Fatigue an Unbreaking ward gives anyone else who starts mining it. |
| `fatigueAmplifier` | `0` | Mining Fatigue amplifier an Unbreaking ward gives; 0 is Mining Fatigue I, about three times slower. |

### Builder's Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Builder's Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-builders-echo.20c14bfddfb0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while an enchanted book is in your off hand, every few blocks you place add a little charge to it. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerChargeByLevel` | `8, 6, 4` | Blocks laid for one charge at levels 1, 2 and 3. |
| `echoPerCharge` | `5` | Echo of Knowledge points in one charge; 120 points raise one enchantment a level. |

### Swift Lift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swift Lift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/3-swift-lift.afb017a50f4d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click an Elevator block while holding an enchanted book to use up the book. Efficiency links the elevator to another one farther above or below than it normally reaches, and Feather Falling removes the fall damage after you ride it down.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeBonusByLevel` | `4, 8, 12` | Extra blocks an Efficiency book lets the elevator link across at levels 1, 2 and 3. |
| `landingWindowMillis` | `3000` | Milliseconds after a trip down in which fall damage is taken away. |

## Axes {#axes .pt-4 .pt-md-0}

Enchanting leading Axes makes the **Cleaving Runesmith**. [Swap lead to Axes](/adapt/mutation-abilities/axes#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#architect "Stonewrought Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#blocking "Shielded Runesmith")

**Sunder Rune**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sunder Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune.307b289bcf31-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sunder Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-sunder-rune.074ecc558dfb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Ring Count**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ring Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count.6bfa6590f633-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ring Count" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-ring-count.21ef613102ef-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Runic Hurl**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runic Hurl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl.3e96de7c2daa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Runic Hurl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-runic-hurl.a548c90202e5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Heartwood Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-heartwood-tome.fc7f22ef0b62-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each log you break while holding an enchanted book in your off hand adds charge to the book. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerLogByLevel` | `2, 3, 4` | Charge each log adds to the off hand book at levels 1, 2 and 3; 120 charge raises one enchantment a level. |

### Timber Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-timber-reroll.3cbc25759507-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click an enchanting table to roll it new offers, paid with logs from your inventory. It steps in only when you cannot pay for the lapis reroll (Fate Weaver or Offer Reroll), and the table then waits a few seconds before the next reroll.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `16, 12, 8` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `100` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

### Chopping Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chopping Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-chopping-block.aa976bb86365-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Hold a book of two or more enchantments in your off hand and right-click a log with an axe to split single-enchantment books off it into your inventory. The original book always keeps at least one enchantment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 2, 3` | Single books split off per chop at levels 1, 2 and 3. |

## Blocking {#blocking .pt-4 .pt-md-0}

Enchanting leading Blocking makes the **Shielded Runesmith**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#axes "Cleaving Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#brewing "Distilled Runesmith")

**Spellguard**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spellguard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard.df779149373f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spellguard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-spellguard.412fd4fa5b34-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sigil Circle**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sigil Circle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle.6843c456db91-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sigil Circle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-sigil-circle.8084dde74fc9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Rune Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield.6d0697f0b236-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield.d211f3aafa6d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Click a book with Protection, Thorns or Sharpness onto a shield to put those enchantments on it, using up the book (Thorns and Sharpness at higher levels). While the shield is raised, Protection cuts damage and Thorns hurts mobs that hit you. Sharpness adds to your melee hits while the shield is in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelCapByLevel` | `2, 3, 4` | Highest enchantment level a shield takes at levels 1, 2 and 3. |
| `thornsLevel` | `2` | Level from which Thorns books apply. |
| `sharpnessLevel` | `3` | Level from which Sharpness books apply. |
| `protectionPerLevel` | `0.04` | Share of damage each Protection level cuts while the shield is raised. |
| `maximumProtection` | `0.6` | Largest share of damage shield Protection can cut. |
| `thornsPerLevel` | `1` | Damage each shield Thorns level deals back while raised. |

### Held Knowledge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Held Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-held-knowledge.0d9fcb917f7b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each hit that lands on you while you hold up a shield in your off hand and an enchanted book in your main hand charges the book. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerBlockByLevel` | `2, 3, 4` | Experience each blocked hit counts as at levels 1, 2 and 3. |
| `chargePerExperience` | `2` | Charge each point of that experience gives; 120 charge raises one enchantment a level. |

### Warding Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warding Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-warding-tome.b0b27cdc939d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: while you sneak with an enchanted book in your off hand and no shield in your main hand, the book takes a share of the next hit from a mob or player. A book that stores Protection takes a larger share.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseReduction` | `0.5` | Share of the hit any raised book takes. |
| `reductionPerProtection` | `0.1` | Extra share of the hit for each Protection level stored in the book. |
| `maximumReduction` | `0.9` | Largest share of a hit the book can take. |

## Brewing {#brewing .pt-4 .pt-md-0}

Enchanting leading Brewing makes the **Distilled Runesmith**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#blocking "Shielded Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#chronos "Timeless Runesmith")

**Coated Steel**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel.6fd7989f2ef2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Coated Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-coated-steel.3681cb389760-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Ascendant Draught**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ascendant Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught.98b8111d1e4b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ascendant Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-ascendant-draught.9b5cd6bc9780-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Runed Splash**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runed Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash.b13dffc6ac6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Runed Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-runed-splash.9db0971c5067-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Steeped Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-steeped-enchant.bac4885ccc82-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchant an item at an enchanting table with a potion in your off hand to soak the potion's effect into the item, leaving an empty bottle. While you hold or wear the item you have that effect at level one, until its total time of use runs out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `useMillisByLevel` | `300000, 600000, 1200000` | Milliseconds of use the soaked effect lasts at levels 1, 2 and 3. |

### Brewed Insight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Insight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-brewed-insight.b2997b883b07-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: drinking a potion while holding an enchanted book in your other hand charges the book, more for potions with longer effects. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerChargeByLevel` | `30, 20, 15` | Seconds of potion for one charge at levels 1, 2 and 3. |
| `echoPerCharge` | `5` | Echo of Knowledge points in one charge; 120 points raise one enchantment a level. |

### Witch Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Witch Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-witch-siphon.a33af036a7fd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mob you kill while it has potion effects drops extra experience for each effect and may also drop a splash potion of one of them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerEffect` | `3` | Bonus experience for each effect on the mob. |
| `potionChanceByLevel` | `0.2, 0.3, 0.4` | Chance of a matching splash potion at levels 1, 2 and 3. |
| `maximumPotionTicks` | `600` | Longest effect a dropped potion carries, in ticks. |

## Chronos {#chronos .pt-4 .pt-md-0}

Enchanting leading Chronos makes the **Timeless Runesmith**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#brewing "Distilled Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#crafting "Forged Runesmith")

**Stasis Script**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stasis Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script.812a12769056-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stasis Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-stasis-script.dda2524e9cdb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Replayed Runes**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Replayed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes.ed6b011f5793-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Replayed Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-replayed-runes.14628ba4df39-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Quickened Edge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quickened Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/3-quickened-edge.d36fc2ef26c4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Aged Tomes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Aged Tomes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/1-aged-tomes.26152e9bfb15-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: every so often, each enchanted book in your inventory gains a little charge. When a book's charge fills, one of its enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ageMillisByLevel` | `900000, 720000, 600000` | Milliseconds between agings at levels 1, 2 and 3. |
| `chargeShareByLevel` | `0.05, 0.08, 0.1` | Share of one enchantment level each aging adds at levels 1, 2 and 3. |

### Fate Glimpse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fate Glimpse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-fate-glimpse.dfd7400d3347-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click an enchanting table with a chrono bottle (Time in a Bottle) in your off hand to roll it new offers, paid with time stored in the bottle. It steps in when the lapis reroll does not go through, even while that reroll is cooling down.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerLookByLevel` | `30, 20, 10` | Bottled seconds one reroll costs at levels 1, 2 and 3. |
| `tableCooldownTicks` | `20` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

### Spent Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spent Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/3-spent-hours.49c7e732bcd0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each enchant you make at an enchanting table adds stored time to the first chrono bottle (Time in a Bottle) in your inventory, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsByLevel` | `10, 20, 30` | Seconds poured in per enchant at levels 1, 2 and 3. |
| `maximumSeconds` | `3600` | Most seconds a bottle can hold through this ability. |

## Crafting {#crafting .pt-4 .pt-md-0}

Enchanting leading Crafting makes the **Forged Runesmith**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#chronos "Timeless Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#discovery "Wayfaring Runesmith")

### Runed Reforge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Runed Reforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/1-runed-reforge.bea541576b26-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft the Runed Book, hold it in your main hand with masterwork gear from Grand Artisan in your off hand, and right-click to move the gear's bonus durability into the book, keeping a share of it. Right-click with the filled book and gear that has no bonus to set the bonus there, using up the book.

| Key | Default | What it does |
|---|---|---|
| `keptAtFirstLevel` | `0.7` | Share of the bonus durability a book keeps at level 1. |
| `keptAtTopLevel` | `1` | Share of the bonus durability a book keeps at the top level. |
| `edgeLevel` | `2` | Level from which the Masterwork Edge moves with the bonus. |

### Masterwork Offers

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Offers" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/2-masterwork-offers.d6d14b5953d7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you enchant gear that has a masterwork bonus (rolled by Grand Artisan when you craft it), the enchanting table's offers come out as if more bookshelves stood around it, higher in level and in cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `powerByLevel` | `2, 4, 6` | Bookshelf power added at levels 1, 2 and 3. |

### Donor Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Donor Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/3-donor-salvage.2600daba669a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while using Arcane Hand to move the last enchantment off a piece of gear (right-click it onto other gear), and the stripped piece breaks down into a share of the materials it was crafted from, which go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnByLevel` | `0.25, 0.4, 0.5` | Share of the main ingredient returned at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Enchanting leading Discovery makes the **Wayfaring Runesmith**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#crafting "Forged Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#excavation "Earthen Runesmith")

### Ruin Table

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ruin Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/1-ruin-table.1e0d98c295ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an enchanting table near an ancient city, bastion remnant, igloo or stronghold may turn some offers into that structure's treasure enchantment at level one, Swift Sneak, Soul Speed, Frost Walker or Mending in that order. Taking such an offer puts that enchantment on the item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `32` | Blocks from a structure the table may stand. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance each offer turns into the treasure enchantment at levels 1, 2 and 3. |

### Relic Grind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/2-relic-grind.31d7b06706e8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: enchanted gear in a structure chest whose loot you open first is marked as found. Grinding a found piece at a grindstone also gives you some of its enchantments as books, the highest ones first at this ability's top level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 1, 2` | Books one found piece gives up at levels 1, 2 and 3. |
| `highestFirstLevel` | `3` | Level from which the highest enchantments come first. |

### Seeking Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/3-seeking-tome.63ce46ba3e79-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Pick up a book with Mending, Frost Walker, Soul Speed or Swift Sneak and click it onto a compass to charge it, using up the book. Right-click with the compass to point it at the nearest stronghold, igloo, bastion remnant or ancient city matching that enchantment and show the distance, using one charge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pulsesByLevel` | `1, 2, 3` | Pulses one book charges at levels 1, 2 and 3. |
| `searchChunks` | `64` | Chunks searched for the structure. |

## Excavation {#excavation .pt-4 .pt-md-0}

Enchanting leading Excavation makes the **Earthen Runesmith**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#discovery "Wayfaring Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#golemancy "Clockwork Runesmith")

### Haunted Graves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Haunted Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves.8889f1a3c363-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Haunted Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/1-haunted-graves.2e9d19f7d08a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging dirt, grass, podzol or similar soil with a shovel can open a grave that raises a zombie or skeleton against you, at most once every few seconds. The mob wears one enchanted piece, and killing it gives extra experience and may drop that enchantment as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Time between two graves for one player, in milliseconds. |
| `payoutByLevel` | `1.5, 2, 3` | Experience a haunted grave mob drops, as a multiple of its own, at levels 1, 2 and 3. |
| `bonusExperience` | `5` | Flat experience added to a haunted grave mob's drop. |
| `bookChanceByLevel` | `0.3, 0.45, 0.6` | Chance a haunted grave mob gives up its enchantment as a book, at levels 1, 2 and 3. |
| `maxPieceLevel` | `2` | Highest level of the enchantment on a grave mob's piece. |

### Omni Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Omni Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/2-omni-binding.294719255fa9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pick up an enchanted book and click it onto your omni-tool (several tools merged into one by Omni-Tool) to enchant the tool showing and the tools stored inside it. Each tool takes only the enchantments it can hold, up to a number of tools, and the book is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `toolsByLevel` | `2, 3, 5` | Tools one book enchants, the one showing included, at levels 1, 2 and 3. |

### Earthen Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/3-earthen-reroll.8c44c4c73f4c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click an enchanting table to roll it new offers, paid with clay balls or mud from your inventory. It steps in only when you cannot pay for the lapis reroll (Fate Weaver or Offer Reroll), and the table then waits a few seconds before the next reroll.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `4, 3, 2` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `100` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Enchanting leading Golemancy makes the **Clockwork Runesmith**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#excavation "Earthen Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#herbalism "Verdant Runesmith")

**Golem Tooling**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Tooling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling.1abfe11722a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Tooling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-golem-tooling.57bab8517bbf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rune Link**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Link" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link.97f7f0d2da41-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Link" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-rune-link.043eaa458f56-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Golem Inscription

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Inscription" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription.5786a5d84c6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Inscription" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/1-golem-inscription.4c1e25a8b39e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click a golem you built with Golemancy while holding an enchanted book to write the book's Sharpness, Protection or Efficiency onto it, using up the book. Sharpness adds to its attack damage, Protection cuts the damage it takes and Efficiency makes it work faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Enchantments one golem can hold at levels 1, 2 and 3. |
| `strengthByLevel` | `0.5, 0.75, 1` | Strength written enchantments work at, at levels 1, 2 and 3. |
| `attackPerLevel` | `1` | Attack damage each Sharpness level adds to the golem. |
| `protectionPerLevel` | `0.04` | Share of damage each Protection level cuts from the golem. |
| `maximumProtection` | `0.6` | Largest share of damage Protection can cut. |
| `workSpeedPerLevel` | `0.1` | Extra work speed each Efficiency level gives. |

### Siphoning Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siphoning Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-siphoning-golems.951b31bbd491-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when one of your golems kills a mob that wears or holds enchanted gear, you receive experience points, more for each different enchantment on that gear. You do not need to be near the kill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerEnchantment` | `12` | Experience a full siphon pays for each enchantment on the mob's gear. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of the siphon you get from a golem's kill at levels 1, 2 and 3. |

### Curse Sink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Curse Sink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/3-curse-sink.4ca6b3e097d3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click a golem you built with Golemancy while holding a cursed item to move its curses onto the golem, leaving the item clean. Each curse the golem carries adds to its attack damage but makes it take more damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cursesByLevel` | `1, 2, 3` | Curses one golem can carry at levels 1, 2 and 3. |
| `attackPerCurse` | `2` | Attack damage each carried curse adds. |
| `damageTakenPerCurse` | `0.1` | Extra share of damage a golem takes for each carried curse. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Enchanting leading Herbalism makes the **Verdant Runesmith**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#golemancy "Clockwork Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#hunter "Feral Runesmith")

### Verdant Table

<div class="adapt-demo">
<video aria-label="First-person demonstration of Verdant Table" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/1-verdant-table.879752153c6e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: flowers, azaleas and spore blossoms close to an enchanting table you use count as bookshelves, every couple of plants as one, up to a cap. Its offers come out higher in level and in cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsPerShelf` | `2` | Plants that make up one bookshelf. |
| `maximumShelvesByLevel` | `8, 12, 15` | Most bookshelves the garden counts as at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the table searched for plants. |

### Fortune Seeds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fortune Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/2-fortune-seeds.d43fb301d466-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Pick up a book with Fortune and click it onto a stack of seeds, carrots, potatoes or nether wart to mark the stack, using up the book. Crops you plant from it drop extra items the first time you harvest them, as if broken with Fortune. A melon or pumpkin keeps the Fortune of the stem it grew from.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fortuneByLevel` | `1, 2, 3` | Highest Fortune the seeds carry at levels 1, 2 and 3. |
| `seedsPerBookByLevel` | `16, 32, 64` | Most seeds one book covers at levels 1, 2 and 3. |

### Rooted Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes.9fe3259e194c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rooted Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes.3f6e11179748-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold a hoe with Efficiency or Fortune in your main hand, crops around you keep growing, a few random spots at a time. Each spot gains one growth stage for every two levels of Efficiency and Fortune on the hoe, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumStepsByLevel` | `1, 2, 3` | Most growth stages per spot at levels 1, 2 and 3. |
| `radius` | `6` | Blocks around you the hoe reaches. |
| `samples` | `16` | Spots tried each pulse. |

## Hunter {#hunter .pt-4 .pt-md-0}

Enchanting leading Hunter makes the **Feral Runesmith**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#herbalism "Verdant Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#kinetics "Kinetic Runesmith")

### Bane of the Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bane of the Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/1-bane-of-the-trophy.99aff4656b74-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchant a melee weapon at an enchanting table while holding a zombie, skeleton, wither skeleton, creeper or piglin head in your off hand. One head is used up and the weapon gets a bane: it deals extra damage to that kind of mob from then on. A weapon holds one bane.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.1, 0.2, 0.3` | Extra damage the bane deals to its kind of mob, by the level it was made at. |

### Trophy Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/2-trophy-reroll.6868a9c57229-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click an enchanting table to roll it new offers, paid with mob drops from your inventory: gunpowder, bones, rotten flesh, string, blaze powder, ender pearls, redstone, porkchops or leather. It steps in only when you cannot pay for the lapis reroll, and the table then waits a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `3, 2, 1` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `100` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

### Siphon Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siphon Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus.1d5e90392138-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Siphon Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus.8c38cd8f2f17-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each hit you land on the same mob wearing or holding enchanted gear adds a focus stack, and stacks reset when you switch targets or stop hitting for a few seconds. When you kill it, each stack raises the chance it drops one of its gear's enchantments as a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerStackByLevel` | `0.05, 0.08, 0.12` | Book chance each focused hit adds at levels 1, 2 and 3. |
| `maximumChance` | `0.4` | Highest book chance focus can reach. |
| `decayMillis` | `4000` | Milliseconds between hits before the focus is lost. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Enchanting leading Kinetics makes the **Kinetic Runesmith**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#hunter "Feral Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#nether "Infernal Runesmith")

**Gravity Well**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gravity Well" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well.290bfc1b7222-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gravity Well" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-gravity-well.810a7374ac09-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Joust**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Joust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust.ec8b32efa62c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Joust" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-joust.499fa1891a00-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Weighted Books

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weighted Books" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books.d1da7c01a67f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Weighted Books" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books.6493b3bdad4a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Pick up a book with Feather Falling or Knockback and click it onto a mace to put Density or Wind Burst on the mace at the same level, using up the book. At higher levels these can go past their usual maximum level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pastCapByLevel` | `0, 1, 2` | Levels past the usual cap a converted enchantment may reach at levels 1, 2 and 3. |

### Heavy Lessons

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heavy Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/2-heavy-lessons.022f65548efe-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a mob you hit with a mace smash attack (a hit while falling) dies soon after, its experience also charges the enchanted book in your off hand. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of the kill's experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on smash kill charge at levels 1, 2 and 3. |
| `windowMillis` | `2000` | Milliseconds between a smash and the kill for the kill to count. |

### Featherbound Boots

<div class="adapt-demo">
<video aria-label="First-person demonstration of Featherbound Boots" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-featherbound-boots.41e264f5fe20-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold a mace, the Feather Falling on your boots cuts more of your fall damage than it normally would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weightByLevel` | `1.5, 2, 2.5` | How many times over Feather Falling counts at levels 1, 2 and 3. |
| `cutPerLevel` | `0.12` | Share of fall damage one Feather Falling level takes, as vanilla counts it. |
| `maximumCut` | `0.8` | Largest extra share of the fall this can take. |

## Nether {#nether .pt-4 .pt-md-0}

Enchanting leading Nether makes the **Infernal Runesmith**. [Swap lead to Nether](/adapt/mutation-abilities/nether#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#kinetics "Kinetic Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#pickaxes "Deep Runesmith")

### Blackstone Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blackstone Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/1-blackstone-library.b12a5f311fc9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: nether bricks and blackstone close to an enchanting table you use count as bookshelves. With any around, its offers also tend to turn into Fire Aspect, Flame or Fire Protection when the item can take them, and at the top level these can go past their usual maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerShelf` | `1` | Nether stone blocks that make up one bookshelf. |
| `maximumShelves` | `15` | Most bookshelves nether stone counts as. |
| `leanByLevel` | `0.25, 0.4, 0.5` | Chance each offer turns into a fire enchantment at levels 1, 2 and 3. |
| `pastCapByLevel` | `0, 0, 1` | Levels past the usual maximum a fire offer may reach at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the table searched for nether stone. |

### Fireproof Bond

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fireproof Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond.8cbb3a285773-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fireproof Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond.e420eacb71dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an item linked by Soulforged or Soul Link (sneak and right-click an anvil holding it) drops near you, it cannot be destroyed, so lava, fire and explosions leave it alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Linked items protected each minute at levels 1, 2 and 3. |
| `ownerRadius` | `16` | Blocks from a dropped linked item that its owner may stand. |

### Hellfire Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study.1f7197017193-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellfire Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study.b4a993c3be07-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: experience you collect also charges the enchanted book in your main hand. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Multiplier on experience charge at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Enchanting leading Pickaxes makes the **Deep Runesmith**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#nether "Infernal Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#ranged "Far-Sighted Runesmith")

### Ore Fed Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Fed Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo.c43b428bae35-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Fed Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo.b6250239a69c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you mine ore that drops experience while holding an enchanted book in your off hand, the book gains charge from it, and the orbs still drop. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of ore experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `oreMultiplierByLevel` | `1.5, 2, 3` | Multiplier on ore experience charge at levels 1, 2 and 3. |

### Salvaged Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvaged Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant.657fe4ec6856-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Salvaged Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/2-salvaged-enchant.307c46f257ca-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when one of your enchanted pickaxes breaks from wear, it may leave one of its enchantments, picked at random and never a curse, as an enchanted book at your feet. Eternal Pick keeps pickaxes from breaking, so the two do not combine.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a breaking pickaxe leaves a book, at levels 1, 2 and 3. |

### Lapis Seam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Seam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/3-lapis-seam.770148bc284a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: lapis lazuli you mine from ore is counted. Each enchant you make at an enchanting table hands back some of the lapis it used, drawn from that count, until the mined lapis is spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `savedByLevel` | `1, 2, 3` | Most mined lapis one enchant hands back, at levels 1, 2 and 3. |
| `maximumStored` | `256` | Most mined lapis remembered at once. |

## Ranged {#ranged .pt-4 .pt-md-0}

Enchanting leading Ranged makes the **Far-Sighted Runesmith**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#pickaxes "Deep Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#rift "Rifted Runesmith")

### Book Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Book Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/1-book-shot.2d6b105115d4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while an enchanted book is in your off hand, your bow and crossbow shots borrow its weapon enchantments. Sharpness adds damage like Power, Fire Aspect sets the target on fire, Knockback pushes it back and Looting may add extra drops. The book is not used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lentByLevel` | `1, 2, 3` | Enchantments the book lends at levels 1, 2 and 3. |
| `levelCapByLevel` | `1, 2, 10` | Highest level a lent enchantment works at, at levels 1, 2 and 3. |
| `powerPerLevel` | `0.25` | Damage share each lent Power level adds, as vanilla Power counts it. |
| `flameTicks` | `100` | Ticks a lent Flame sets the target burning. |
| `punchPerLevel` | `0.5` | Knockback speed each lent Punch level adds. |
| `lootingChance` | `0.5` | Chance each lent Looting level adds one more drop. |

### Distant Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distant Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/2-distant-mending.b058afa361b9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your shot kills a mob far from you while you hold a damaged bow or crossbow with Mending, the kill's experience repairs that weapon first, at a better rate than vanilla Mending. Only what is left over drops as orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairPerExperience` | `2` | Durability one point of experience repairs before the level multiplier, as vanilla Mending does. |
| `repairMultiplierByLevel` | `1.5, 1.75, 2` | Repair multiplier at levels 1, 2 and 3. |
| `rangeByLevel` | `20, 16, 12` | Blocks a kill must be from you at levels 1, 2 and 3. |

### Orb Charged Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Charged Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/3-orb-charged-draw.239a71c9cdaf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when your shot kills a mob, its experience comes straight to you instead of dropping, and every few points of it store an orb of bonus damage for your next shot, up to a cap. Your next bow or crossbow shot spends all stored orbs, hit or miss.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerOrb` | `3` | Experience counted as one orb. |
| `damagePerOrb` | `1` | Damage each stored orb adds to the next shot. |
| `maximumOrbsByLevel` | `3, 4, 5` | Most orbs stored for the next shot at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Enchanting leading Rift makes the **Rifted Runesmith**. [Swap lead to Rift](/adapt/mutation-abilities/rift#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#ranged "Far-Sighted Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#seaborne "Tidal Runesmith")

**Rift Rend**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Rend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend.6ee5117dbcc6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Rend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-rift-rend.b3af31816ccb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pearl Strike**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike.e193b44a5098-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-pearl-strike.8d6abbc58e29-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Ender Shelf

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Shelf" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/1-ender-shelf.1f315026da48-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: enchanted books stored in your ender chest count as bookshelves around any enchanting table you use, every couple of books as one, up to a cap. Its offers come out higher in level and in cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksPerShelf` | `2` | Books that make up one bookshelf. |
| `maximumShelvesByLevel` | `6, 10, 15` | Most bookshelves the ender chest counts as at levels 1, 2 and 3. |

### Soulbound Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soulbound Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/2-soulbound-rift.0599228a7e33-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soulbound Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/2-soulbound-rift.9585ba1e3c93-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 min, 20 min, 15 min at levels 1, 2 and 3.

Sneak and right-click an anvil with an item to mark it through Soul Link or Soulforged. When you die and lose your inventory, Soulbound Rift moves linked drops into free ender chest slots, including items you marked earlier. It acts before the usual return on respawn and costs no experience levels. If you keep your inventory, the items stay with you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1800000, 1200000, 900000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Linked items saved per death at levels 1, 2 and 3. |

### Inked Pearls

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inked Pearls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-inked-pearls.bd1a1e27e2c7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Pick up a book with Feather Falling or Punch and click it onto a stack of ender pearls to ink them, using up the book. Pearls inked with Feather Falling land you without the usual pearl damage, and pearls inked with Punch knock mobs away from where they land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pearlsPerBookByLevel` | `4, 8, 16` | Pearls one book covers at levels 1, 2 and 3. |
| `landingWindowMillis` | `1000` | Milliseconds after an inked pearl lands in which its landing damage is taken away. |
| `knockRadius` | `3` | Blocks around a Punch pearl's landing that mobs are knocked back from. |
| `knockSpeed` | `1` | Speed mobs are knocked back at. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Enchanting leading Seaborne makes the **Tidal Runesmith**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#rift "Rifted Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#stealth "Silent Runesmith")

### Drowned Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drowned Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/1-drowned-library.8692ee473097-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an enchanting table with water right above it counts nearby prismarine, sea lanterns and conduits as bookshelves. Its offers also tend to turn into water enchantments that fit the item: Respiration, Depth Strider, Riptide, Loyalty, Luck of the Sea or Lure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shelvesPerBlockByLevel` | `0.5, 0.75, 1` | Bookshelves each sea block counts as at levels 1, 2 and 3. |
| `weightByLevel` | `1.5, 2, 3` | How strongly offers lean to water enchantments at levels 1, 2 and 3; 2 means half the offers turn. |
| `maximumShelves` | `15` | Most bookshelves sea blocks count as. |
| `radius` | `3` | Blocks around the table searched for sea blocks. |

### Catch Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catch Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo.44d7b68c7e1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catch Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/2-catch-echo.70002cef3a18-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you reel in a catch while holding an enchanted book in your other hand, the catch's experience also charges the book. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of fishing experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Multiplier on fishing experience charge at levels 1, 2 and 3. |

### Tide Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/3-tide-binding.be5eaebdb932-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While standing in water with an anvil open, put a trident with Loyalty in the left slot and an item with Riptide in the right, then right-click the trident to move Riptide onto it, for experience levels. It works the other way round too, and at higher levels Riptide also joins Channeling.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelCost` | `5` | Levels a tide pairing always costs. |
| `extraCostByLevel` | `2, 1, 0` | Extra levels on top of the base cost at levels 1, 2 and 3. |
| `channelingLevel` | `2` | Level from which Riptide and Channeling may pair. |

## Stealth {#stealth .pt-4 .pt-md-0}

Enchanting leading Stealth makes the **Silent Runesmith**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#seaborne "Tidal Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#swords "Bladed Runesmith")

### Shadow Rune

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Rune" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/1-shadow-rune.9f005c29c280-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchant leggings at an enchanting table while sneaking, and the top offer becomes Swift Sneak, at a higher level the more the offer costs. While you wear leggings with Swift Sneak, each of its levels also makes you sneak faster.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerLevelByLevel` | `0.2, 0.35, 0.5` | Sneak speed each worn Swift Sneak level adds at levels 1, 2 and 3. |

### Hidden Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hidden Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study.67a2f1bc315d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hidden Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/2-hidden-study.b05c20917cc2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: experience you collect while Umbral Form or Shadowmeld hides you (sneaking out of sight) also charges the enchanted book in your off hand. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `1` | Charge each point of experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on hidden experience charge at levels 1, 2 and 3. |

### Thorned Shadow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorned Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow.71d5091619ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorned Shadow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-stealth/3-thorned-shadow.da6e21fc71ed-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a mob hits you in melee while Umbral Form or Shadowmeld hides you, it takes extra thorns damage for each Thorns level on your armor and goes blind for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerThorns` | `1` | Damage one Thorns level deals before the multiplier. |
| `thornsMultiplierByLevel` | `2, 3, 4` | Thorns multiplier while hidden at levels 1, 2 and 3. |
| `blindTicks` | `40` | Ticks the finder stays blind. |

## Swords {#swords .pt-4 .pt-md-0}

Enchanting leading Swords makes the **Bladed Runesmith**. [Swap lead to Swords](/adapt/mutation-abilities/swords#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#stealth "Silent Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#taming "Wild Runesmith")

### Blood Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/1-blood-ink.aa6d1228cc92-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you kill a mob with a sword while holding an enchanted book in your off hand, the book gains charge, more for mobs with more maximum health. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.5, 0.75` | Share of the victim's maximum health added as charge at levels 1, 2 and 3; 120 charge raises one enchantment a level. |

### Heirloom Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heirloom Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/2-heirloom-ink.4f4560b670d2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: anvil work on a sword that has banked damage from Heirloom Edge (a named sword that grows stronger with kills) costs fewer experience levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `discountByLevel` | `0.25, 0.4, 0.5` | Share of the anvil cost taken away at levels 1, 2 and 3. |

### Rune Reader

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Reader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader.2c8106a85160-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Reader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader.ab4c0931d5a6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you hit a target with a sword while it is the only hostile mob or player near you, your action bar lists the enchantments on its gear, and your hit ignores some of its armor's Protection.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoredByLevel` | `1, 2, 3` | Protection levels your sword ignores at levels 1, 2 and 3. |
| `protectionPerLevel` | `0.04` | Share of damage one Protection level takes away, as vanilla counts it. |
| `duelRadius` | `12` | Blocks around you checked for other enemies before a fight counts as a duel. |
| `readoutMillis` | `2000` | Milliseconds between gear readouts. |

## Taming {#taming .pt-4 .pt-md-0}

Enchanting leading Taming makes the **Wild Runesmith**. [Swap lead to Taming](/adapt/mutation-abilities/taming#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#swords "Bladed Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#tragoul "Sanguine Runesmith")

### Collar Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Collar Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/1-collar-binding.cf6ca46af324-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click your pet with an enchanted book in hand to bind the book's Protection, Sharpness and Thorns into its collar. Protection cuts the damage the pet takes, Sharpness adds to its attacks and Thorns hurts whatever attacks it. The whole book is used up, other enchantments included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 2, 3` | Books one pet can take at levels 1, 2 and 3. |
| `protectionPerLevel` | `0.03` | Share of damage each Protection level cuts. |
| `maximumProtection` | `0.6` | Largest share of damage Protection can cut. |
| `bitePerLevel` | `0.5` | Bite damage each Sharpness level adds. |
| `thornsPerLevel` | `1` | Damage each Thorns level deals back to what attacks the pet. |

### Library Cat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Library Cat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/2-library-cat.48be7f972d6f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while a cat you tamed sits near an enchanting table you use, the table's offers come out as if more bookshelves stood around it, higher in level and in cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `powerByLevel` | `1, 2, 3` | Bookshelf power the cat adds at levels 1, 2 and 3. |
| `radius` | `3` | Blocks from the table the cat may sit. |

### Bred Knowledge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bred Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge.63bfd8ff9e53-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bred Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge.02f79d5eb84e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you breed two animals while holding an enchanted book in either hand, the breeding experience also charges the book. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of breeding experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on breeding experience charge at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Enchanting leading TragOul makes the **Sanguine Runesmith**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#taming "Wild Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#unarmed "Iron-Fisted Runesmith")

### Blood Offer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Offer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/1-blood-offer.d4d21fe9c7ce-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you enchant at an enchanting table, the experience levels it takes are given back and paid with your health instead, a set amount per level. It stops before your health runs low, and any levels your health cannot cover are paid as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthPerLevelByLevel` | `3, 2.5, 2` | Health paid for each level at levels 1, 2 and 3; 2 health is one heart. |
| `levelsByLevel` | `3, 6, 10` | Most levels one enchant pays in health at levels 1, 2 and 3. |
| `healthKept` | `2` | Health always left after paying. |

### Pained Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pained Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo.ac3362253481-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pained Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo.ff1ae7f651a0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: health that Crimson Tide or Will of Pain drains from a mob or player that hurt you, and Crimson Tide's thorns damage, charges the enchanted book in your main hand. When the charge fills, one of the book's enchantments rises a level, up to the vanilla maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthPerChargeByLevel` | `2, 1.5, 1` | Health drained for one charge at levels 1, 2 and 3. |
| `echoPerCharge` | `5` | Echo of Knowledge points in one charge; 120 points raise one enchantment a level. |

### Thorn Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorn Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding.8c95a271d759-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorn Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding.3b7469b97e3a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a mob or player hits you while you wear armor with Thorns, it takes extra damage for every Thorns level you wear, on top of vanilla Thorns. Each Thorns piece also loses at most one durability point from that hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerThornsByLevel` | `0.5, 1, 1.5` | Extra damage for each Thorns level you wear, at levels 1, 2 and 3. |
| `wearWindowMillis` | `100` | Milliseconds after a hit in which Thorns wear on armor is cut back to one point. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Enchanting leading Unarmed makes the **Iron-Fisted Runesmith**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#enchanting)

[← Previous](/adapt/mutation-abilities/enchanting#tragoul "Sanguine Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#agility "Fleet Dredger")

### Knuckle Script

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script.306b1193b8a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Knuckle Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script.d1b253f3ba62-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click the air holding an enchanted book with Sharpness, Smite, Fire Aspect, Knockback or Looting to use up the book. For a while, your bare-hand punches then work as if your fist carried those enchantments.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `300000, 600000, 1200000` | Milliseconds the ink lasts at levels 1, 2 and 3. |
| `lootingChance` | `0.5` | Chance each inked Looting level adds one more drop. |

### Thorny Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorny Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles.92f4c95fd251-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thorny Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles.ac4c2d720147-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your bare-hand punches deal extra damage for each Thorns level on the armor you wear, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumThornsByLevel` | `1, 2, 3` | Highest Thorns level a punch uses at levels 1, 2 and 3. |
| `damagePerLevel` | `1` | Damage each Thorns level adds to a punch. |

### Hex Punch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hex Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch.fa65d5c1597d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hex Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch.414dffa0935b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while taking a grindstone result from an item with Curse of Binding or Vanishing to load that curse onto your fist for a few punches. Each bare-hand hit spends one: Binding roots the target (stops it in place), and Vanishing turns it invisible and makes it drop its target, for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `punchesByLevel` | `3, 4, 5` | Hexed punches one lifted curse gives at levels 1, 2 and 3. |
| `ticksByLevel` | `40, 60, 80` | Ticks each hex lasts at levels 1, 2 and 3. |
| `rootAmplifier` | `6` | Slowness amplifier Binding roots a target with. |

## Fuel

An upgrade that overcharges with Enchanting's Fuel takes 1 vanilla XP level. The settings are in `adaptations/adapt/enchanting/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `levels` | `1` | Vanilla XP levels taken per use. |

## See also

[← Discovery](/adapt/mutation-abilities/discovery) · [All mutations](/adapt/mutation-abilities) · [Excavation →](/adapt/mutation-abilities/excavation)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Enchanting upgrades](/adapt/upgrades/enchanting). Skill: [Enchanting](/adapt/19-skill-enchanting).
