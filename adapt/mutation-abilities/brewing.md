---
title: "Mutation Abilities - Brewing"
description: "The abilities of every mutation Brewing leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Brewing leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Brewing is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/brewing/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/brewing/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Brewing leading Agility makes the Fleet Alchemist.

### Fleetfoot Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fleetfoot Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/1-fleetfoot-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Swiftness and Leaping potions from your stand carry your footwork. Whoever drinks one sprints on less hunger, as with Marathoner, and tramples nothing, as with Featherfoot. From level 2 Leaping also gives Roll Landing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hungerSavedByLevel` | `0.2, 0.35, 0.5` | Share of sprint hunger saved at levels 1, 2 and 3. |
| `rollLandingLevel` | `2` | Level from which a Leaping brew also gives Roll Landing. |
| `rollLandingShare` | `0.5` | Share of fall damage a crouched landing takes off. |

### Updraft Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Updraft Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/2-updraft-cloud.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A lingering Leaping cloud you brewed becomes a launch pad. A jump inside it gets your Super Jump lift with no sneak needed, and anyone in it takes no fall damage on the way back down into it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftShareByLevel` | `0.5, 0.75, 1` | Share of your Super Jump lift a jump in the pad gets, at levels 1, 2 and 3. |
| `padMillisByLevel` | `10000, 15000, 20000` | How long the pad works at levels 1, 2 and 3, in milliseconds. |
| `fallbackApex` | `1.5` | Super Jump apex used when Super Jump is disabled, in blocks. |

### Hobbling Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hobbling Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-agility/3-hobbling-splash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A splash of Slowness or Bottled Fatigue you brewed takes the legs out from under what it hits. Nothing hit can jump for a few seconds, and players lose their Wind Up speed and Armor-Up armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `noJumpMillisByLevel` | `2000, 3000, 4000` | How long targets cannot jump at levels 1, 2 and 3, in milliseconds. |
| `perTargetMillisByLevel` | `20000, 16000, 12000` | Time before the same target can be hobbled again, at levels 1, 2 and 3, in milliseconds. |

## Architect

Brewing leading Architect makes the Stonewrought Alchemist.

### Seeping Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeping Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/1-seeping-splash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A splash potion you brewed that breaks on a block you placed seeps through the connected blocks you placed. Each one gives the effect to what stands at it, so one bottle covers a wall or floor you built.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 24` | Most connected placed blocks one splash seeps through, at levels 1, 2 and 3. |
| `durationByLevel` | `0.5, 0.75, 1` | Share of the potion's length each seeped block gives, at levels 1, 2 and 3. |

### Steady Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/2-steady-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drinking a potion you brewed while you are building gives you Steady Hands' grace, no knockback and a softer fall, for part of the potion's time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.5, 1` | Share of the potion's longest effect the grace lasts, at levels 1, 2 and 3. |
| `longestMillisByLevel` | `60000, 120000, 180000` | Longest the grace lasts at levels 1, 2 and 3, in milliseconds. |
| `buildingWindowMillis` | `10000` | How recently you must have placed a block to count as building, in milliseconds. |
| `safeFallBlocks` | `6` | Extra safe fall distance the grace gives, in blocks. |

### Hasted Wand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hasted Wand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-architect/3-hasted-wand.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With Haste from a potion you brewed on you, a Builder's Wand fill reaches into the ring past the wand's face. Each fill burns a little of the Haste.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `4, 8, 12` | Extra blocks each fill places at levels 1, 2 and 3. |
| `hasteSpentTicksByLevel` | `60, 40, 20` | Ticks of Haste each fill burns at levels 1, 2 and 3. |

## Axes

Brewing leading Axes makes the Cleaving Alchemist.

### Splitting Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/1-splitting-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a Strength or Haste potion you brewed and while it lasts each axe hit adds an extra Sunder stack, and Cleave's cone is wider.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widerByLevel` | `0.2, 0.35, 0.5` | How much wider Cleave's cone gets at levels 1, 2 and 3. |
| `toughnessRatio` | `0.5` | Share of each extra stack's armor shred also taken from toughness. |
| `stackTicks` | `120` | How long each extra Sunder stack lasts, in ticks. |

### Woodfire Stand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Woodfire Stand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/2-woodfire-stand.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your brewing stands count a lit campfire under them for Super Heated Brew. Right-click a stand with logs to feed it, and each log speeds the current brew.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLogByLevel` | `0.04, 0.06, 0.08` | How much faster each log makes the current brew, at levels 1, 2 and 3. |
| `maxLogs` | `8` | Most logs one brew takes. |
| `fallbackCampfireBoost` | `0.2` | Campfire speed-up when Super Heated Brew is disabled. |

### Corroding Mist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Corroding Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-axes/3-corroding-mist.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Enemies standing in a lingering cloud you threw slowly gain Sunder stacks, their armor eaten away while they stay inside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyMillisByLevel` | `2000, 1500, 1000` | Time between stacks at levels 1, 2 and 3, in milliseconds. |
| `capShareByLevel` | `0.5, 0.75, 1` | Share of Sunder's stack cap the cloud can reach at levels 1, 2 and 3. |
| `toughnessRatio` | `0.5` | Share of each stack's armor shred also taken from toughness. |

## Blocking

Brewing leading Blocking makes the Shielded Alchemist.

### Coated Rim

<div class="adapt-demo">
<video aria-label="First-person demonstration of Coated Rim" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/1-coated-rim.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drink a harmful potion you brewed while holding a shield and it does not touch you. Instead your next blocked hits put that effect on the attacker.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocked hits one coating lasts at levels 1, 2 and 3. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long the coated effect lasts on an attacker at levels 1, 2 and 3, in milliseconds. |

### Planted Cloud

Second slot. No cooldown.

A lingering potion you brewed and threw at your own feet keeps its full size as long as you hold Bastion Stance inside it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `10000, 15000, 20000` | Longest the cloud is held at full size at levels 1, 2 and 3, in milliseconds. |

### Emergency Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Emergency Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-blocking/3-emergency-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

When an axe knocks your shield out of use or it breaks, a helpful potion you brewed is drunk from your hotbar at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

## Chronos

Brewing leading Chronos makes the Timeless Alchemist.

### Cellar Aging

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cellar Aging" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/1-cellar-aging.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Finished potions left in your brewing stand keep aging and slowly gain length, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepMillisByLevel` | `600000, 420000, 300000` | Time per aging step at levels 1, 2 and 3, in milliseconds. |
| `capPercentByLevel` | `25, 50, 75` | Most extra length aging gives at levels 1, 2 and 3, in percent. |
| `maxStandsPerPlayer` | `16` | Most stands one player has aging at once. |

### Echo Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/2-echo-splash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A splash potion you brewed splashes a second time at the same spot a moment later, the way Temporal Echo replays a shot. The echo is weaker than the first splash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoByLevel` | `0.33, 0.5, 0.66` | Share of the potion's length the echo gives at levels 1, 2 and 3. |
| `delayTicks` | `40` | Ticks between the splash and its echo. |

### Last Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-chronos/3-last-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Hourglass Guard saves you, the first Healing or Regeneration potion you brewed in your hotbar is drunk at once, with no drinking time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingeringByLevel` | `1, 1.5, 2` | How many times as long the potion's effects run, at levels 1, 2 and 3. |

## Crafting

Brewing leading Crafting makes the Forged Alchemist.

### Batch Brewing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Batch Brewing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/1-batch-brewing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Shift-click an ingredient into your stand and it brews more rounds in a row, as Bulk Artisan does for crafts: after each one the finished bottles go to your inventory and fresh bottles and ingredient come from it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `roundsByLevel` | `1, 2, 3` | Extra rounds one shift-click brews at levels 1, 2 and 3. |

### Thrifty Steep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrifty Steep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/2-thrifty-steep.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Thrifty Hands works at your stand: a brew can finish without using up its ingredient, which stays in the top slot for the next round.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Chance a brew keeps its ingredient at levels 1, 2 and 3. |

### Pocket Stand

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Stand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-crafting/3-pocket-stand.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click with a brewing stand in hand to open the last brewing stand of yours you used, from a distance, as a Portable Table opens a grid.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 128` | Farthest your stand can be at levels 1, 2 and 3, in blocks. |

## Discovery

Brewing leading Discovery makes the Wayfaring Alchemist.

### Seer's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seer&#x27;s Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/1-seers-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Night Vision potions you brewed make chests and spawners show as Keen Eye shows them, from farther away, and nearby ores show through stone in their own color while they last.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keenRangeByLevel` | `12, 16, 24` | How far chests and spawners show at levels 1, 2 and 3, in blocks. |
| `oreRangeByLevel` | `4, 6, 8` | How far ores show at levels 1, 2 and 3, in blocks. |
| `longestTicks` | `3600` | Longest the sight keeps scanning after one drink, in ticks. |

### Revealing Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Revealing Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/2-revealing-splash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Creatures caught by a splash potion you brewed glow through walls for a while, and the strongest one shows you its Insight health readout.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `glowMillisByLevel` | `5000, 8000, 12000` | How long splashed creatures glow at levels 1, 2 and 3, in milliseconds. |

### Climate Still

<div class="adapt-demo">
<video aria-label="First-person demonstration of Climate Still" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-discovery/3-climate-still.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your brewing stands work faster in the Nether, deserts and badlands, where Super Heated Brew already likes the heat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.1, 0.2, 0.3` | How much faster stands brew in hot biomes at levels 1, 2 and 3. |

## Enchanting

Brewing leading Enchanting makes the Runic Alchemist.

### Enchanted Vials

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Vials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/1-enchanted-vials.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An enchanted book can go into your stand as a last ingredient. Its highest enchantment is spent and the potions gain a matching second effect: Sharpness adds Strength, Protection adds Resistance, Feather Falling adds Slow Falling, Respiration adds Water Breathing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.5, 0.75` | Share of the potion's length the second effect lasts at levels 1, 2 and 3. |
| `shortestTicks` | `600` | Shortest the second effect lasts, in ticks, for instant potions. |

### Distilled Levels

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distilled Levels" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/2-distilled-levels.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Glass bottles brewed with lapis as the ingredient bottle your own experience as bottles o' enchanting, losing some of it along the way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lossByLevel` | `0.3, 0.2, 0.1` | Share of the experience lost on the way at levels 1, 2 and 3. |
| `experiencePerBottle` | `7` | Experience a bottle o' enchanting gives back on average. |

### Cleansing Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cleansing Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-enchanting/3-cleansing-splash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Healing or Regeneration splash you brewed, thrown at a cursed item on the ground, can wash Curse of Vanishing or Binding from it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.4, 0.7, 1` | Chance to wash each curse at levels 1, 2 and 3. |

## Excavation

Brewing leading Excavation makes the Earthen Alchemist.

### Soaked Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soaked Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/1-soaked-ground.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A splash potion you brewed that lands on dirt, sand, gravel, clay or mud soaks into a 3 by 3 patch. Mobs standing on it get the effect for a short time, and Lingering Brew keeps the patch wet longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `patchMillisByLevel` | `6000, 10000, 14000` | How long the patch lasts at levels 1, 2 and 3, in milliseconds. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long each dose from the patch lasts at levels 1, 2 and 3, in milliseconds. |
| `lingeringBonus` | `0.5` | Extra patch time with Lingering Brew learned, as a share. |

### Mud Cellar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Cellar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/2-mud-cellar.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A brewing stand you own that stands on mud, clay or soul soil brews faster, and its potions last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fasterByLevel` | `0.1, 0.2, 0.3` | How much faster the stand brews at levels 1, 2 and 3. |
| `longerByLevel` | `0.1, 0.15, 0.2` | How much longer its potions last at levels 1, 2 and 3. |

### Digger's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Digger&#x27;s Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-excavation/3-diggers-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drink a Haste potion you brewed with a shovel in hand and Tunneler carves on every dig without sneaking while it lasts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longestMillisByLevel` | `30000, 45000, 60000` | Longest the carving lasts at levels 1, 2 and 3, in milliseconds. |
| `durabilityPerBlock` | `1` | Shovel durability each extra block costs. |
| `fallbackBonusBlocks` | `4` | Extra blocks per dig when Tunneler is disabled. |

## Golemancy

Brewing leading Golemancy makes the Clockwork Alchemist.

### Tonic Golem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Golem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/1-tonic-golem.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A helpful splash potion you brewed lasts much longer on your golem, and the golem shares the effect with you and your other golems close to it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthMultiplierByLevel` | `2, 3, 4` | How many times as long the brew lasts on your golem, at levels 1, 2 and 3. |
| `shareRadiusByLevel` | `4, 5, 6` | How close you or another golem must be to share the effect, in blocks, at levels 1, 2 and 3. |

### Golem Salve

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Salve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-golemancy/2-golem-salve.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Healing and Regeneration splash potions you brewed heal your golems several times as much, as Golem Mending's remedies do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `2, 3, 4` | How many times as strong the healing is on your golems, at levels 1, 2 and 3. |

### Patina Brew

Third slot. No cooldown.

A Bottled Decay splash ages your copper golem one patina stage for more armor, and a Bottled Haste splash scrapes it back one stage for more speed. The stage holds for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `600000, 1200000, 1800000` | How long the new stage holds before weathering resumes, at levels 1, 2 and 3, in milliseconds. |

## Herbalism

Brewing leading Herbalism makes the Verdant Alchemist.

### Wild Ingredients

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wild Ingredients" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/1-wild-ingredients.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Small flowers work as brewing ingredients on awkward potions and brew in their suspicious stew effect: poppy gives Night Vision, cornflower Jump Boost, allium Fire Resistance, lily of the valley Poison, and higher levels unlock more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `flowersByLevel` | `2, 4, 8` | Flowers unlocked at levels 1, 2 and 3, out of 8. |
| `baseTicksByLevel` | `600, 900, 1200` | Length of a flower brew at levels 1, 2 and 3, in ticks. |

### Tonic Rain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tonic Rain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/2-tonic-rain.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A splash Healing or Regeneration potion you brewed grows every crop it lands on. One bottle tends a corner of a field.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stagesByLevel` | `1, 2, 3` | Growth stages each crop gains at levels 1, 2 and 3. |

### Compost Fuel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Compost Fuel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-herbalism/3-compost-fuel.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click a brewing stand you own with bone meal to fuel it in place of blaze powder. A farm's compost keeps the cellar running.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `brewsByLevel` | `2, 3, 4` | Brews of fuel one bone meal gives at levels 1, 2 and 3. |
| `fullFuel` | `20` | Most fuel a stand holds, in brews, as a full blaze powder load. |

## Hunter

Brewing leading Hunter makes the Feral Alchemist.

### Scent Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scent Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/1-scent-brew.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A creature splashed by your potion or standing in your lingering cloud leaves a Blood Trail. At the top level, killing it while the trail is live can drop Trophy Skinner materials as if the kill were clean.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `trailTicksByLevel` | `200, 400, 600` | How long the trail lasts at levels 1, 2 and 3, in ticks. |
| `cleanKillLevel` | `3` | Level from which a kill on the trail counts as clean for Trophy Skinner. |
| `unlearnedDropChance` | `0.25` | Trophy chance on a clean kill when Trophy Skinner is not learned. |
| `trailThickness` | `0.06` | Thickness of the trail line. |
| `displayTicks` | `30` | How long each trail segment shows, in ticks. |

### Snare Bait

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Bait" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-hunter/2-snare-bait.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A lingering potion thrown onto your Hunter's Snare soaks into it. When a monster trips the snare, the cloud bursts out around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `2, 3, 4` | Width of the burst at levels 1, 2 and 3, in blocks. |

### Brewed Instinct

Third slot. No cooldown.

The Regeneration, Speed, Strength and Resistance you get from Hunter's on-hit adaptations last longer, stretched like the potions from your own stand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.25, 0.4, 0.6` | How much longer the buffs last at levels 1, 2 and 3. |
| `windowMillis` | `150` | How soon after a hit a buff counts as Hunter's, in milliseconds. |

## Kinetics

Brewing leading Kinetics makes the Kinetic Alchemist.

### Concussion Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Concussion Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/1-concussion-flask.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Splash potions you throw burst with Windburst force, throwing nearby mobs outward and up. Your pets and allies are skipped.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Burst radius at levels 1, 2 and 3, in blocks. |
| `forceShareByLevel` | `0.5, 0.75, 1` | Share of Windburst's throw the burst uses at levels 1, 2 and 3. |
| `fallbackForce` | `1` | Throw force when Windburst is disabled. |

### Springing Mist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Springing Mist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/2-springing-mist.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

You and your allies landing inside a lingering cloud you threw bounce as with Rubber Soul and take no fall damage there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceShareByLevel` | `0.5, 0.75, 1` | Share of Rubber Soul's bounce at levels 1, 2 and 3. |
| `fallbackBounciness` | `0.5` | Least bounce used, and the bounce when Rubber Soul is disabled. |

### Weighted Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weighted Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-kinetics/3-weighted-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drinking a potion you brewed while a mace or spear is in your main hand gives you Heavy Frame's knockback resistance for a while, without the slowdown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceMillisByLevel` | `10000, 15000, 20000` | How long the brace lasts at levels 1, 2 and 3, in milliseconds. |
| `fallbackResistance` | `0.6` | Knockback resistance when Heavy Frame is disabled. |

## Nether

Brewing leading Nether makes the Infernal Alchemist.

### Soulfire Distillery

First slot. Cooldown: 45 s.

Your brewing stands over soul fire or lava brew Strength, Fire Resistance, Speed and Regeneration one level higher, up to III, for two thirds of the duration.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillis` | `45000` | Cooldown after the ability fires, in milliseconds. |
| `potionsAtFirstLevel` | `1` | Potions of one brew raised at level 1. |
| `potionsAtTopLevel` | `3` | Potions of one brew raised at the top level. |
| `durationKept` | `0.6667` | Share of the duration a raised potion keeps. |

### Fungal Base

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungal Base" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/2-fungal-base.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Crimson or warped fungus stands in for nether wart. Crimson brews awkward potions that also carry Fire Resistance, warped ones that carry Slow Falling, and potions brewed from them keep it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `200, 400, 600` | Length of the extra effect at levels 1, 2 and 3, in ticks. |
| `brewingTicks` | `400` | Brewing time of a fungus base, in ticks. |

### Quenching Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quenching Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-nether/3-quenching-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drinking a potion you brewed while burning puts the fire out and turns the burn time left into Regeneration.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnSecondsPerRegenSecondByLevel` | `2, 1.5, 1` | Seconds of burn that make one second of Regeneration, at levels 1, 2 and 3. |
| `maxRegenerationTicks` | `400` | Longest Regeneration one drink gives, in ticks. |

## Pickaxes

Brewing leading Pickaxes makes the Deep Alchemist.

### Prospector's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector&#x27;s Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/1-prospectors-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drinking a potion you brewed starts a free Quarry Sense scan, and it repeats while the potion lasts. No pickaxe or sneak click needed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `everyMillisByLevel` | `20000, 15000, 10000` | Time between scans at levels 1, 2 and 3, in milliseconds. |
| `longestMillisByLevel` | `60000, 120000, 180000` | Longest the scans keep repeating at levels 1, 2 and 3, in milliseconds. |
| `fallbackRadius` | `12` | Scan radius when Quarry Sense is disabled, in blocks. |

### Acid Flask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Acid Flask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-pickaxe/2-acid-flask.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A harmful splash potion you brewed that hits stone, deepslate or ore eats through it, breaking blocks there at your hotbar pickaxe's tier. Ore it breaks drops as if mined.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 4, 8` | Most blocks one splash eats at levels 1, 2 and 3. |

### Mineral Brew

Third slot. No cooldown.

Redstone you mined yourself goes further in your stand: a potion lengthened with it gains more of the added length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `addedMultiplierByLevel` | `1.15, 1.3, 1.5` | How many times the usual added length your own redstone gives, at levels 1, 2 and 3. |

## Ranged

Brewing leading Ranged makes the Far-Sighted Alchemist.

### Stand Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stand Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-ranged/1-stand-fletching.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click your brewing stand with arrows in hand: a finished potion in it tips a bundle of them, with Lingering Brew's longer lengths when you have it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `8, 12, 16` | Arrows one potion tips at levels 1, 2 and 3. |
| `lingeringShareByLevel` | `0.5, 0.75, 1` | Share of Lingering Brew's longer length the arrows get, at levels 1, 2 and 3. |

### Eagle Draught

Second slot. No cooldown.

A spider eye brews a Night Vision potion into an Eagle Draught. While it lasts, each shot you loose marks where it will land, and drawing a bow spots targets from twice Heartseeker's lock range.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `draughtMillisByLevel` | `180000, 300000, 480000` | How long an Eagle Draught lasts when brewed at levels 1, 2 and 3, in milliseconds. |
| `spotTicks` | `60` | How long a spotted target glows, in ticks. |
| `fallbackLockRange` | `32` | Lock range doubled for spotting when Heartseeker is disabled, in blocks. |

### Tipped Recovery

Third slot. No cooldown.

Arrows you get back with Arrow Recovery from a creature under one of your potions can come back tipped with that potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.6` | Chance a recovered arrow comes back tipped, at levels 1, 2 and 3. |

## Rift

Brewing leading Rift makes the Rifted Alchemist.

### Bottled Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/1-bottled-blink.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An ender pearl brews an awkward potion into a Rift Potion. Drinking it blinks you along your look to a safe spot; the splash version flings each mob it hits away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `4, 6, 8` | Farthest the drink blinks you at levels 1, 2 and 3, in blocks. |
| `flingStrength` | `1.2` | Sideways speed a splash flings mobs with. |
| `flingLift` | `0.5` | Upward speed a splash flings mobs with. |

### Brewed Delivery

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Delivery" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/2-brewed-delivery.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A brewing stand you own sends finished potions straight into your ender chest when the brew completes. Leave a cellar running and drink from it anywhere.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bottlesByLevel` | `1, 2, 3` | Bottles each brew sends at levels 1, 2 and 3. |

### Steady Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steady Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-rift/3-steady-rift.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Rift Resistance counts as one of your brews: it lasts several times as long, long enough to matter in a fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `2, 3, 4` | How many times as long Rift Resistance lasts at levels 1, 2 and 3. |
| `longestTicks` | `600` | Longest Rift Resistance can be stretched to, in ticks. |

## Seaborne

Brewing leading Seaborne makes the Tidal Alchemist.

### Cold Steep

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cold Steep" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/1-cold-steep.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A brewing stand of yours touching water brews faster. Its potions last longer on anyone who drinks them while wet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.25, 1.5, 2` | Brew speed of a stand touching water at levels 1, 2 and 3, as a multiple. |
| `wetLongerByLevel` | `0.15, 0.3, 0.5` | How much longer its potions last when drunk in water, at levels 1, 2 and 3. |

### Kelp Tincture

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kelp Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-seaborne/2-kelp-tincture.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your stand takes sea reagents. Dried kelp brews a Brine Draught that gives Brine Skin's regeneration in water, and a nautilus shell brews a Tide Draught that gives Dolphin's Grace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `draughtTicksByLevel` | `1200, 2400, 3600` | How long a draught lasts when brewed at levels 1, 2 and 3, in ticks. |
| `strengthByLevel` | `1, 2, 2` | Strength of Brine Skin's regeneration and Dolphin's Grace at levels 1, 2 and 3. |

### Ink Bottle

Third slot. No cooldown.

A splash of Blindness or Bottled Darkness you brewed that lands in water spreads like Ink Veil's cloud, wider than the splash and blinding every monster in it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 4, 5` | How much wider than the splash the ink spreads at levels 1, 2 and 3, in blocks. |
| `blindMillisByLevel` | `4000, 6000, 8000` | How long the ink blinds at levels 1, 2 and 3, in milliseconds. |
| `splashRadius` | `4` | Radius of a plain splash the ink grows from, in blocks. |

## Stealth

Brewing leading Stealth makes the Silent Alchemist.

### Veil Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Veil Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/1-veil-cloud.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Lingering potions you throw leave a cloud that hides you and your teammates inside it as Smoke Pellet does. From level 2, mobs inside lose their targets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenShareByLevel` | `0.4, 0.7, 1` | Share of the cloud's life it hides you at levels 1, 2 and 3. |
| `targetDropLevel` | `2` | Level from which mobs inside lose their targets. |

### Vanishing Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanishing Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/2-vanishing-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 40 s, 30 s, 20 s at levels 1, 2 and 3.

Drink an Invisibility potion you brewed while sneaking and a Shadow Decoy drops where you stood, drawing the hunters while you walk off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `40000, 30000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyMillisByLevel` | `3000, 4000, 5000` | How long the decoy lasts at levels 1, 2 and 3, in milliseconds. |

### Shaded Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shaded Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-stealth/3-shaded-brew.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Brewing stands you own in darkness get a larger Lingering Brew bonus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra share of Lingering Brew's added length at levels 1, 2 and 3. |
| `darkLight` | `4` | Highest light level that counts as darkness. |

## Swords

Brewing leading Swords makes the Bladed Alchemist.

### Cutting Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cutting Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/1-cutting-splash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your harmful splash potions cut as well as sting: everything they hit bleeds as from Bloody Blade, and your next sword hit on a bleeding target gets Executioner's Edge's bonus whatever its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bleedMillisByLevel` | `2000, 3000, 4000` | How long a splashed target bleeds at levels 1, 2 and 3, in milliseconds. |
| `executeHitsByLevel` | `1, 1, 2` | Sword hits on a bleeding target that get the execute bonus, at levels 1, 2 and 3. |
| `damagePerPulse` | `0.5` | Damage each bleed pulse deals. |
| `markGraceMillis` | `2000` | How long the execute mark outlives the bleed, in milliseconds. |
| `fallbackBonus` | `0.3` | Execute bonus used when Executioner's Edge is disabled, as a share of the hit. |

### Whetstone Oil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetstone Oil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/2-whetstone-oil.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a Strength potion with flint to make whetstone oil. Drinking it with a sword in hand sharpens the sword as Whetstone Ritual does, with no grindstone and no levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sharpMillisByLevel` | `120000, 180000, 240000` | How long the sharpening lasts at levels 1, 2 and 3, in milliseconds. |
| `attackDamage` | `3` | Attack damage the sharpening adds, as one tier of Whetstone Ritual. |

### Kill Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Kill Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-swords/3-kill-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A sword kill stretches the potions you brewed that are running on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraTicksByLevel` | `60, 100, 160` | Ticks added to each of your brewed effects per sword kill, at levels 1, 2 and 3. |
| `longestTicks` | `12000` | Longest an effect can be stretched to, in ticks. |

## Taming

Brewing leading Taming makes the Wild Alchemist.

### Pet Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/1-pet-tonic.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Splash and lingering potions you brewed never hurt your own pets, and a helpful one that lands on a pet lasts longer on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthMultiplierByLevel` | `1.5, 2, 3` | How many times as long a helpful brew lasts on your pets, at levels 1, 2 and 3. |

### Shared Bottle

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Bottle" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/2-shared-bottle.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Drinking a helpful potion you brewed gives the same effects to your pets close by, for part of the length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | How close a pet must be, in blocks, at levels 1, 2 and 3. |
| `shareByLevel` | `0.25, 0.4, 0.5` | Share of the potion's length the pets get, at levels 1, 2 and 3. |
| `maxPets` | `8` | Most pets one drink reaches. |

### Saving Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Saving Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-taming/3-saving-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Last Breath saves a pet, a Healing or Regeneration potion you brewed is taken from your inventory and used on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 8, 12` | Health the potion gives the saved pet at levels 1, 2 and 3. |
| `perPetMillisByLevel` | `180000, 120000, 60000` | Time before the same pet can be dosed again, at levels 1, 2 and 3, in milliseconds. |

## TragOul

Brewing leading TragOul makes the Sanguine Alchemist.

### Sanguine Distill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sanguine Distill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/1-sanguine-distill.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A blood globe from Bone Harvest you pick up charges your stand: the next brew there raises some of its potions one level past their cap, and while you are under one of them Soul Siphon heals more.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `potionsByLevel` | `1, 2, 3` | Potions one blood charge raises at levels 1, 2 and 3. |
| `siphonBonusByLevel` | `0.2, 0.35, 0.5` | Extra Soul Siphon healing while a raised potion runs, at levels 1, 2 and 3. |
| `maxCharges` | `3` | Most blood charges you can hold. |
| `maxExtraPerHit` | `4` | Most extra healing one hit gives. |

### Life Tincture

<div class="adapt-demo">
<video aria-label="First-person demonstration of Life Tincture" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/2-life-tincture.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 min.

Drinking a Bottled Life you brewed winds back Last Rites, cutting what is left of its cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `600000, 600000, 600000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.15, 0.25, 0.35` | Share of Last Rites' remaining cooldown cut at levels 1, 2 and 3. |

### Pact Vintage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pact Vintage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-tragoul/3-pact-vintage.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

The effects Blood Pact grants you are treated as your own brews and last longer.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.25, 0.5, 0.75` | How much longer Blood Pact's effects last at levels 1, 2 and 3. |

## Unarmed

Brewing leading Unarmed makes the Iron-Fisted Alchemist.

### Knuckle Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/1-knuckle-tonic.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Drinking a potion you brewed coats your fists: your next bare-hand hits give its effect to what you hit. A Poison or Weakness brew turns into a brawler's tool.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `3, 4, 6` | Bare-hand hits one drink coats at levels 1, 2 and 3. |
| `effectMillisByLevel` | `3000, 4000, 5000` | How long each hit's effect lasts at levels 1, 2 and 3, in milliseconds. |

### Brawler's Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brawler&#x27;s Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/2-brawlers-draught.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Brew a Strength potion with an iron ingot to make a Brawler's Draught. Its Strength only works while your hands are empty, but it is one level higher.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthLevelByLevel` | `2, 2, 3` | Strength level the draught gives bare hands at levels 1, 2 and 3. |
| `baseTicksByLevel` | `1200, 1800, 2400` | How long a draught lasts when brewed at levels 1, 2 and 3, in ticks. |

### Bare Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/brewing-unarmed/3-bare-tonic.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With no armor on, the way Glass Cannon fights, potions you brewed last longer on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `longerByLevel` | `0.2, 0.35, 0.5` | How much longer your brews last with no armor, at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Brewing's Fuel takes a quarter of the potion in your Bandolier or off hand. The settings are in `adaptations/adapt/brewing/fuel.toml`.

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Brewing upgrades](/adapt/upgrades/brewing). Skill: [Brewing](/adapt/15-skill-brewing).
