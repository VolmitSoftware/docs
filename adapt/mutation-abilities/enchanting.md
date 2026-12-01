---
title: "Mutation Abilities - Enchanting"
description: "The abilities of every mutation Enchanting leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Enchanting leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Enchanting is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/enchanting/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/enchanting/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Enchanting leading Agility makes the Fleet Runesmith.

### Sprinter's Offer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sprinter&#x27;s Offer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/1-sprinters-offer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchanting boots or leggings can stamp a landing roll on them. While worn, the stamp takes part of every fall, whatever you have learned.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stampChanceByLevel` | `0.333, 0.5, 1` | Chance an enchant on boots or leggings stamps them, at levels 1, 2 and 3. |
| `fallCutByLevel` | `0.15, 0.25, 0.35` | Share of fall damage a stamped piece takes, by the level it was stamped at. |

### Grindstone Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grindstone Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/2-grindstone-spring.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Grinding the enchantments off boots banks them as air dashes, one per level removed. Sneak and swing in mid air to dash before they fade.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumChargesByLevel` | `2, 4, 6` | Most dashes banked at once at levels 1, 2 and 3. |
| `fadeMillisByLevel` | `600000, 900000, 1200000` | Milliseconds banked dashes last at levels 1, 2 and 3. |
| `dashSpeed` | `1.2` | Horizontal speed of a banked dash. |
| `dashLift` | `0.25` | Upward speed of a banked dash. |

### Lightfoot Blessing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lightfoot Blessing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-agility/3-lightfoot-blessing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An enchant that costs 3 levels or more leaves you light on your feet for a while: you jump higher and land softer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumCost` | `3` | Fewest levels an enchant must cost to bless you. |
| `durationMillisByLevel` | `30000, 45000, 60000` | Milliseconds the blessing lasts at levels 1, 2 and 3. |
| `jumpAmplifierByLevel` | `0, 1, 1` | Jump Boost amplifier while blessed at levels 1, 2 and 3; 0 is Jump Boost I. |
| `fallCutByLevel` | `0.3, 0.5, 0.7` | Share of fall damage taken away while blessed at levels 1, 2 and 3. |

## Architect

Enchanting leading Architect makes the Stonewrought Runesmith.

### Warded Masonry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warded Masonry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/1-warded-masonry.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Click a Blast Protection or Unbreaking book onto a stack of building blocks. Blast Protection makes the placed blocks immune to explosions, and Unbreaking makes them slower for anyone else to mine.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerBookByLevel` | `16, 32, 64` | Blocks one book wards at levels 1, 2 and 3. |
| `fatigueTicks` | `60` | Ticks of Mining Fatigue an Unbreaking ward gives anyone else who starts mining it. |
| `fatigueAmplifier` | `0` | Mining Fatigue amplifier an Unbreaking ward gives; 0 is Mining Fatigue I, about three times slower. |

### Builder's Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Builder&#x27;s Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-architect/2-builders-echo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Laying blocks while an enchanted book sits in your off hand charges that book, as Echo of Knowledge does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerChargeByLevel` | `8, 6, 4` | Blocks laid for one charge at levels 1, 2 and 3. |
| `echoPerCharge` | `5` | Echo of Knowledge points in one charge; 120 points raise one enchantment a level. |

### Swift Lift

Third slot. No cooldown.

Use an enchanted book on one of your Elevator blocks. Efficiency links it to an elevator farther away, and Feather Falling makes trips down land softly.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeBonusByLevel` | `4, 8, 12` | Extra blocks an Efficiency book lets the elevator link across at levels 1, 2 and 3. |
| `landingWindowMillis` | `3000` | Milliseconds after a trip down in which fall damage is taken away. |

## Axes

Enchanting leading Axes makes the Cleaving Runesmith.

### Heartwood Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heartwood Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/1-heartwood-tome.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Every log you chop charges the enchanted book in your off hand, as Echo of Knowledge does with experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerLogByLevel` | `2, 3, 4` | Charge each log adds to the off hand book at levels 1, 2 and 3; 120 charge raises one enchantment a level. |

### Timber Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/2-timber-reroll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak right-click an enchanting table to reroll its offers for logs when you are out of lapis.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `16, 12, 8` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `100` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

### Chopping Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chopping Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-axes/3-chopping-block.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With a book of two or more enchantments in your off hand, chopping a log with your axe splits single books off it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 2, 3` | Single books split off per chop at levels 1, 2 and 3. |

## Blocking

Enchanting leading Blocking makes the Shielded Runesmith.

### Rune Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/1-rune-shield.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Click Protection, Thorns and Sharpness books onto a shield. Protection and Thorns work while it is raised, and Sharpness adds to the hits you land with it in your off hand.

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
<video aria-label="First-person demonstration of Held Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/2-held-knowledge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Hits you block with a shield while an enchanted book is in your main hand charge that book, as if you had picked up experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerBlockByLevel` | `2, 3, 4` | Experience each blocked hit counts as at levels 1, 2 and 3. |
| `chargePerExperience` | `2` | Charge each point of that experience gives; 120 charge raises one enchantment a level. |

### Warding Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warding Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-blocking/3-warding-tome.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Sneak with an enchanted book in your off hand and no shield to raise it against one hit. Protection stored in the book makes the block stronger.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseReduction` | `0.5` | Share of the hit any raised book takes. |
| `reductionPerProtection` | `0.1` | Extra share of the hit for each Protection level stored in the book. |
| `maximumReduction` | `0.9` | Largest share of a hit the book can take. |

## Brewing

Enchanting leading Brewing makes the Distilled Runesmith.

### Steeped Enchant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Enchant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/1-steeped-enchant.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchant an item with a potion in your off hand and the potion soaks into it. While you wear or hold the item you have that effect at level I, for a set time of use in total.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `useMillisByLevel` | `300000, 600000, 1200000` | Milliseconds of use the soaked effect lasts at levels 1, 2 and 3. |

### Brewed Insight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Insight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/2-brewed-insight.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drinking a potion while an enchanted book is in your other hand charges the book, more for longer potions.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerChargeByLevel` | `30, 20, 15` | Seconds of potion for one charge at levels 1, 2 and 3. |
| `echoPerCharge` | `5` | Echo of Knowledge points in one charge; 120 points raise one enchantment a level. |

### Witch Siphon

<div class="adapt-demo">
<video aria-label="First-person demonstration of Witch Siphon" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-brewing/3-witch-siphon.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A mob you kill under potion effects pays bonus experience for each effect and may drop a matching splash potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerEffect` | `3` | Bonus experience for each effect on the mob. |
| `potionChanceByLevel` | `0.2, 0.3, 0.4` | Chance of a matching splash potion at levels 1, 2 and 3. |
| `maximumPotionTicks` | `600` | Longest effect a dropped potion carries, in ticks. |

## Chronos

Enchanting leading Chronos makes the Timeless Runesmith.

### Aged Tomes

First slot. No cooldown.

Enchanted books you carry age like wine: time in your inventory slowly adds Echo of Knowledge charge.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ageMillisByLevel` | `900000, 720000, 600000` | Milliseconds between agings at levels 1, 2 and 3. |
| `chargeShareByLevel` | `0.05, 0.08, 0.1` | Share of one enchantment level each aging adds at levels 1, 2 and 3. |

### Fate Glimpse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fate Glimpse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/2-fate-glimpse.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak right-click an enchanting table with a Time in a Bottle in your off hand to roll new offers for bottled time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerLookByLevel` | `30, 20, 10` | Bottled seconds one reroll costs at levels 1, 2 and 3. |
| `tableCooldownTicks` | `20` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

### Spent Hours

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spent Hours" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-chronos/3-spent-hours.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each enchant you commit pours time into the Time in a Bottle you carry.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsByLevel` | `10, 20, 30` | Seconds poured in per enchant at levels 1, 2 and 3. |
| `maximumSeconds` | `3600` | Most seconds a bottle can hold through this ability. |

## Crafting

Enchanting leading Crafting makes the Forged Runesmith.

### Runed Reforge

First slot. No cooldown.

With a Runed Book in your main hand and Masterwork gear in your off hand, right-click to press its Masterwork bonus into the book; right-click with the full book and gear that has no bonus to set it there. One bonus per item.

| Key | Default | What it does |
|---|---|---|
| `keptAtFirstLevel` | `0.7` | Share of the bonus durability a book keeps at level 1. |
| `keptAtTopLevel` | `1` | Share of the bonus durability a book keeps at the top level. |
| `edgeLevel` | `2` | Level from which the Masterwork Edge moves with the bonus. |

### Masterwork Offers

Second slot. No cooldown.

Enchanting table offers on Masterwork gear gain extra bookshelf power.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `powerByLevel` | `2, 4, 6` | Bookshelf power added at levels 1, 2 and 3. |

### Donor Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Donor Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-crafting/3-donor-salvage.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak while a transfer moves the last enchantment off a donor, and the bare donor breaks down into part of its main crafting ingredient, as Deconstruction returns it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnByLevel` | `0.25, 0.4, 0.5` | Share of the main ingredient returned at levels 1, 2 and 3. |

## Discovery

Enchanting leading Discovery makes the Wayfaring Runesmith.

### Ruin Table

First slot. No cooldown.

An enchanting table near a structure can offer its treasure enchantment: Swift Sneak by an ancient city, Soul Speed by a bastion, Frost Walker by an igloo or Mending by a stronghold.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `range` | `32` | Blocks from a structure the table may stand. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance each offer turns into the treasure enchantment at levels 1, 2 and 3. |

### Relic Grind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/2-relic-grind.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Gear you find in a structure chest always gives up its enchantments as books at the grindstone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 1, 2` | Books one found piece gives up at levels 1, 2 and 3. |
| `highestFirstLevel` | `3` | Level from which the highest enchantments come first. |

### Seeking Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-discovery/3-seeking-tome.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Click a treasure book such as Mending, Frost Walker or Soul Speed onto a compass, and using the compass points it at the nearest structure that holds that enchantment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pulsesByLevel` | `1, 2, 3` | Pulses one book charges at levels 1, 2 and 3. |
| `searchChunks` | `64` | Chunks searched for the structure. |

## Excavation

Enchanting leading Excavation makes the Earthen Runesmith.

### Haunted Graves

First slot. No cooldown.

Earthen digs can open a grave whose mob wears one enchanted piece. Killing it pays more experience and can siphon that enchantment into a book.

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

Second slot. No cooldown.

Clicking an enchanted book onto an OMNI tool enchants the tools inside it too, not only the one showing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `toolsByLevel` | `2, 3, 5` | Tools one book enchants, the one showing included, at levels 1, 2 and 3. |

### Earthen Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthen Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-excavation/3-earthen-reroll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak right-click an enchanting table to reroll its offers for clay balls or mud instead of lapis.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `4, 3, 2` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `100` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

## Golemancy

Enchanting leading Golemancy makes the Clockwork Runesmith.

### Golem Inscription

First slot. No cooldown.

Use an enchanted book on your golem to write it onto the golem. Sharpness adds attack, Protection cuts the damage it takes and Efficiency speeds its work.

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
<video aria-label="First-person demonstration of Siphoning Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-golemancy/2-siphoning-golems.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs in enchanted gear that your golems kill pay you part of the experience Arcane Siphon would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerEnchantment` | `12` | Experience a full siphon pays for each enchantment on the mob's gear. |
| `shareByLevel` | `0.3, 0.5, 0.7` | Share of the siphon you get from a golem's kill at levels 1, 2 and 3. |

### Curse Sink

Third slot. No cooldown.

Click your golem with a cursed item to move the curses onto the golem. A cursed golem hits harder but takes more damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cursesByLevel` | `1, 2, 3` | Curses one golem can carry at levels 1, 2 and 3. |
| `attackPerCurse` | `2` | Attack damage each carried curse adds. |
| `damageTakenPerCurse` | `0.1` | Extra share of damage a golem takes for each carried curse. |

## Herbalism

Enchanting leading Herbalism makes the Verdant Runesmith.

### Verdant Table

First slot. No cooldown.

Flowers, azaleas and spore blossoms close to your enchanting table count as bookshelves, so a garden can stand in for a library.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsPerShelf` | `2` | Plants that make up one bookshelf. |
| `maximumShelvesByLevel` | `8, 12, 15` | Most bookshelves the garden counts as at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the table searched for plants. |

### Fortune Seeds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fortune Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/2-fortune-seeds.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Click a Fortune book onto a stack of seeds and the crops grown from them drop as if harvested with Fortune. The book is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fortuneByLevel` | `1, 2, 3` | Highest Fortune the seeds carry at levels 1, 2 and 3. |
| `seedsPerBookByLevel` | `16, 32, 64` | Most seeds one book covers at levels 1, 2 and 3. |

### Rooted Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooted Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-herbalism/3-rooted-runes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An enchanted hoe in your hand ages the crops around you, one stage for every two levels of Efficiency and Fortune it carries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumStepsByLevel` | `1, 2, 3` | Most growth stages per spot at levels 1, 2 and 3. |
| `radius` | `6` | Blocks around you the hoe reaches. |
| `samples` | `16` | Spots tried each pulse. |

## Hunter

Enchanting leading Hunter makes the Feral Runesmith.

### Bane of the Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bane of the Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/1-bane-of-the-trophy.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Enchant a weapon with a Trophy Skinner head in your off hand and it keeps a bane for that kind of mob: extra damage to it from then on. The head is used up, and a weapon holds one bane.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.1, 0.2, 0.3` | Extra damage the bane deals to its kind of mob, by the level it was made at. |

### Trophy Reroll

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Reroll" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/2-trophy-reroll.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak right-click an enchanting table to reroll its offers for Trophy Skinner materials instead of lapis.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `3, 2, 1` | Items one reroll takes at levels 1, 2 and 3. |
| `tableCooldownTicks` | `100` | Ticks the enchanting table waits after a reroll, shared with Offer Reroll. |

### Siphon Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Siphon Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-hunter/3-siphon-focus.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each hit you land in a row on a mob in enchanted gear raises the chance its death siphons one of those enchantments into a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chancePerStackByLevel` | `0.05, 0.08, 0.12` | Book chance each focused hit adds at levels 1, 2 and 3. |
| `maximumChance` | `0.4` | Highest book chance focus can reach. |
| `decayMillis` | `4000` | Milliseconds between hits before the focus is lost. |

## Kinetics

Enchanting leading Kinetics makes the Kinetic Runesmith.

### Weighted Books

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weighted Books" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/1-weighted-books.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Click a Feather Falling book onto a mace to make it Density, or a Knockback book to make it Wind Burst, level for level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pastCapByLevel` | `0, 1, 2` | Levels past the usual cap a converted enchantment may reach at levels 1, 2 and 3. |

### Heavy Lessons

Second slot. No cooldown.

Experience from mobs your mace smash kills charges the enchanted book in your off hand at a higher rate.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of the kill's experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on smash kill charge at levels 1, 2 and 3. |
| `windowMillis` | `2000` | Milliseconds after a smash in which the kill still counts. |

### Featherbound Boots

<div class="adapt-demo">
<video aria-label="First-person demonstration of Featherbound Boots" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-kinetics/3-featherbound-boots.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When a mace smash misses and you land hard, the Feather Falling on your boots counts for more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weightByLevel` | `1.5, 2, 2.5` | How many times over Feather Falling counts at levels 1, 2 and 3. |
| `cutPerLevel` | `0.12` | Share of fall damage one Feather Falling level takes, as vanilla counts it. |
| `maximumCut` | `0.8` | Largest extra share of the fall this can take. |

## Nether

Enchanting leading Nether makes the Infernal Runesmith.

### Blackstone Library

First slot. No cooldown.

Nether bricks and blackstone around your enchanting table power it like bookshelves, and its offers lean toward Fire Aspect, Flame and Fire Protection.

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
<video aria-label="First-person demonstration of Fireproof Bond" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/2-fireproof-bond.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Items you have Soul Linked that drop near you never burn in lava or fire.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Linked items protected each minute at levels 1, 2 and 3. |
| `ownerRadius` | `16` | Blocks from a dropped linked item that its owner may stand. |

### Hellfire Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellfire Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-nether/3-hellfire-study.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Experience you gain in the Nether charges the enchanted book in your main hand, faster at higher levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Multiplier on Nether experience charge at levels 1, 2 and 3. |

## Pickaxes

Enchanting leading Pickaxes makes the Deep Runesmith.

### Ore Fed Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Fed Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-pickaxe/1-ore-fed-echo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Experience from ore you mine charges the enchanted book in your off hand, as Echo of Knowledge does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of ore experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `oreMultiplierByLevel` | `1.5, 2, 3` | Multiplier on ore experience charge at levels 1, 2 and 3. |

### Salvaged Enchant

Second slot. No cooldown.

When a pickaxe breaks for good, one of its enchantments can be saved as a book that drops at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance a breaking pickaxe leaves a book, at levels 1, 2 and 3. |

### Lapis Seam

Third slot. No cooldown.

Lapis you mine yourself pays twice: each enchant you pay at the table hands some of it back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `savedByLevel` | `1, 2, 3` | Most mined lapis one enchant hands back, at levels 1, 2 and 3. |
| `maximumStored` | `256` | Most mined lapis remembered at once. |

## Ranged

Enchanting leading Ranged makes the Far-Sighted Runesmith.

### Book Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Book Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/1-book-shot.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The enchanted book in your off hand lends its enchantments to your bow shots: Sharpness as Power, Fire Aspect as Flame, Knockback as Punch, and Looting adds drops.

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

Second slot. No cooldown.

Experience from a long range bow kill goes to your bow's Mending first and repairs more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairPerExperience` | `2` | Durability one point of experience repairs before the level multiplier, as vanilla Mending does. |
| `repairMultiplierByLevel` | `1.5, 1.75, 2` | Repair multiplier at levels 1, 2 and 3. |
| `rangeByLevel` | `20, 16, 12` | Blocks a kill must be from you at levels 1, 2 and 3. |

### Orb Charged Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Charged Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-ranged/3-orb-charged-draw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Experience from your bow kills flies straight to you, and each orb adds damage to your next shot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerOrb` | `3` | Experience counted as one orb. |
| `damagePerOrb` | `1` | Damage each stored orb adds to the next shot. |
| `maximumOrbsByLevel` | `3, 4, 5` | Most orbs stored for the next shot at levels 1, 2 and 3. |

## Rift

Enchanting leading Rift makes the Rifted Runesmith.

### Ender Shelf

First slot. No cooldown.

Enchanted books kept in your ender chest add bookshelf power at any enchanting table you use.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksPerShelf` | `2` | Books that make up one bookshelf. |
| `maximumShelvesByLevel` | `6, 10, 15` | Most bookshelves the ender chest counts as at levels 1, 2 and 3. |

### Soulbound Rift

Second slot. Cooldown: 30 min, 20 min, 15 min at levels 1, 2 and 3.

Items you marked with Soul Link go into your ender chest when you die instead of dropping. Only so many are saved, and only now and then.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1800000, 1200000, 900000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Linked items saved per death at levels 1, 2 and 3. |

### Inked Pearls

<div class="adapt-demo">
<video aria-label="First-person demonstration of Inked Pearls" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-rift/3-inked-pearls.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Click a Feather Falling book onto your ender pearls and they land you without damage. A Punch book instead knocks back mobs where you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pearlsPerBookByLevel` | `4, 8, 16` | Pearls one book covers at levels 1, 2 and 3. |
| `landingWindowMillis` | `1000` | Milliseconds after an inked pearl lands in which its landing damage is taken away. |
| `knockRadius` | `3` | Blocks around a Punch pearl's landing that mobs are knocked back from. |
| `knockSpeed` | `1` | Speed mobs are knocked back at. |

## Seaborne

Enchanting leading Seaborne makes the Tidal Runesmith.

### Drowned Library

First slot. No cooldown.

An enchanting table under water counts prismarine, sea lanterns and conduits as bookshelves, and its offers lean toward Respiration, Depth Strider, Riptide, Loyalty, Luck of the Sea and Lure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shelvesPerBlockByLevel` | `0.5, 0.75, 1` | Bookshelves each sea block counts as at levels 1, 2 and 3. |
| `weightByLevel` | `1.5, 2, 3` | How strongly offers lean to water enchantments at levels 1, 2 and 3; 2 means half the offers turn. |
| `maximumShelves` | `15` | Most bookshelves sea blocks count as. |
| `radius` | `3` | Blocks around the table searched for sea blocks. |

### Catch Echo

Second slot. No cooldown.

Experience from fishing charges the enchanted book in your hand more than other experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of fishing experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Multiplier on fishing experience charge at levels 1, 2 and 3. |

### Tide Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tide Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-seaborne/3-tide-binding.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Under water, right-clicking a trident in an anvil can put Riptide and Loyalty on it together, or Riptide and Channeling from the second level, at a higher cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelCost` | `5` | Levels a tide pairing always costs. |
| `extraCostByLevel` | `2, 1, 0` | Extra levels on top of the base cost at levels 1, 2 and 3. |
| `channelingLevel` | `2` | Level from which Riptide and Channeling may pair. |

## Stealth

Enchanting leading Stealth makes the Silent Runesmith.

### Shadow Rune

First slot. No cooldown.

Enchanting leggings while sneaking always offers Swift Sneak. Each Swift Sneak level you wear adds to your sneaking speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerLevelByLevel` | `0.2, 0.35, 0.5` | Sneak speed each worn Swift Sneak level adds at levels 1, 2 and 3. |

### Hidden Study

Second slot. No cooldown.

Experience you collect while Shadowmeld or Umbral Form's veil hides you charges the enchanted book in your off hand at a higher rate.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `1` | Charge each point of experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on hidden experience charge at levels 1, 2 and 3. |

### Thorned Shadow

Third slot. No cooldown.

A mob that finds you and hits you while you are hidden takes your Thorns at extra strength and goes blind for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerThorns` | `1` | Damage one Thorns level deals before the multiplier. |
| `thornsMultiplierByLevel` | `2, 3, 4` | Thorns multiplier while hidden at levels 1, 2 and 3. |
| `blindTicks` | `40` | Ticks the finder stays blind. |

## Swords

Enchanting leading Swords makes the Bladed Runesmith.

### Blood Ink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Ink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/1-blood-ink.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sword kills charge the enchanted book in your off hand, as Echo of Knowledge does, by the victim's maximum health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.5, 0.75` | Share of the victim's maximum health added as charge at levels 1, 2 and 3; 120 charge raises one enchantment a level. |

### Heirloom Ink

Second slot. No cooldown.

Anvil work on a sword with Heirloom Edge costs fewer levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `discountByLevel` | `0.25, 0.4, 0.5` | Share of the anvil cost taken away at levels 1, 2 and 3. |

### Rune Reader

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Reader" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-swords/3-rune-reader.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Fighting a single enemy, you read the enchantments on its gear, and your sword ignores some of its Protection.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoredByLevel` | `1, 2, 3` | Protection levels your sword ignores at levels 1, 2 and 3. |
| `protectionPerLevel` | `0.04` | Share of damage one Protection level takes away, as vanilla counts it. |
| `duelRadius` | `12` | Blocks around you checked for other enemies before a fight counts as a duel. |
| `readoutMillis` | `2000` | Milliseconds between gear readouts. |

## Taming

Enchanting leading Taming makes the Wild Runesmith.

### Collar Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Collar Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/1-collar-binding.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Use an enchanted book on your pet to bind it. Protection cuts damage it takes, Sharpness adds bite damage and Thorns hurts what attacks it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 2, 3` | Books one pet can take at levels 1, 2 and 3. |
| `protectionPerLevel` | `0.03` | Share of damage each Protection level cuts. |
| `maximumProtection` | `0.6` | Largest share of damage Protection can cut. |
| `bitePerLevel` | `0.5` | Bite damage each Sharpness level adds. |
| `thornsPerLevel` | `1` | Damage each Thorns level deals back to what attacks the pet. |

### Library Cat

Second slot. No cooldown.

Your cat sitting within 3 blocks of an enchanting table adds bookshelf power to its offers.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `powerByLevel` | `1, 2, 3` | Bookshelf power the cat adds at levels 1, 2 and 3. |
| `radius` | `3` | Blocks from the table the cat may sit. |

### Bred Knowledge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bred Knowledge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-taming/3-bred-knowledge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Experience from breeding your animals charges the enchanted book in your hand at a higher rate.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargePerExperience` | `2` | Charge each point of breeding experience gives before the level multiplier; 120 charge raises one enchantment a level. |
| `multiplierByLevel` | `2, 3, 4` | Multiplier on breeding experience charge at levels 1, 2 and 3. |

## TragOul

Enchanting leading TragOul makes the Sanguine Runesmith.

### Blood Offer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Offer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/1-blood-offer.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

The levels an enchant takes are paid in health instead, never leaving you below one heart.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthPerLevelByLevel` | `3, 2.5, 2` | Health paid for each level at levels 1, 2 and 3; 2 health is one heart. |
| `levelsByLevel` | `3, 6, 10` | Most levels one enchant pays in health at levels 1, 2 and 3. |
| `healthKept` | `2` | Health always left after paying. |

### Pained Echo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pained Echo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/2-pained-echo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

The health Will of Pain drains charges the enchanted book in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthPerChargeByLevel` | `2, 1.5, 1` | Health drained for one charge at levels 1, 2 and 3. |
| `echoPerCharge` | `5` | Echo of Knowledge points in one charge; 120 points raise one enchantment a level. |

### Thorn Binding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorn Binding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-tragoul/3-thorn-binding.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

The Thorns on your armor bites back harder when you are struck, and the extra wear Thorns puts on that armor is spared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerThornsByLevel` | `0.5, 1, 1.5` | Extra damage for each Thorns level you wear, at levels 1, 2 and 3. |
| `wearWindowMillis` | `100` | Milliseconds after a hit in which Thorns wear on armor is cut back to one point. |

## Unarmed

Enchanting leading Unarmed makes the Iron-Fisted Runesmith.

### Knuckle Script

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Script" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/1-knuckle-script.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and use a weapon book to ink your fists for a while: bare hand punches use its Sharpness, Smite, Fire Aspect, Knockback or Looting. The book is used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `300000, 600000, 1200000` | Milliseconds the ink lasts at levels 1, 2 and 3. |
| `lootingChance` | `0.5` | Chance each inked Looting level adds one more drop. |

### Thorny Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thorny Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/2-thorny-knuckles.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

The Thorns on your armor also bites what you punch with a bare hand, at a lower level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maximumThornsByLevel` | `1, 2, 3` | Highest Thorns level a punch uses at levels 1, 2 and 3. |
| `damagePerLevel` | `1` | Damage each Thorns level adds to a punch. |

### Hex Punch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hex Punch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/enchanting-unarmed/3-hex-punch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A curse you lift at a grindstone while sneaking stays on your fist. Your next punches turn it on the target: Binding roots it, Vanishing hides it and makes it forget its target.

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

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Enchanting upgrades](/adapt/upgrades/enchanting). Skill: [Enchanting](/adapt/19-skill-enchanting).
