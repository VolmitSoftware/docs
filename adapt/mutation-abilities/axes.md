---
title: "Mutation Abilities - Axes"
description: "The abilities of every mutation Axes leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Axes leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Axes is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/axes/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/axes/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Axes leading Agility makes the Fleet Reaver.

### Momentum Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Momentum Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/1-momentum-smash.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Axe Ground Smash takes in the speed you brought to it. A smash landed out of a sprint or a high jump deals more damage and throws mobs forward along your run.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.4, 0.6` | Most extra smash damage at full momentum, at levels 1, 2 and 3. |
| `throwBlocksByLevel` | `4, 6, 8` | Blocks launched mobs are thrown forward at full momentum, at levels 1, 2 and 3. |
| `fullSpeed` | `0.28` | Sprinting speed in blocks per tick that counts as full momentum. |
| `fullFall` | `6` | Blocks fallen that count as full momentum, as from a Super Jump. |
| `velocityPerBlock` | `0.12` | Launch speed per block of throw, in blocks per tick. |
| `lift` | `0.35` | Upward speed given to thrown mobs. |

### Hatchet Tether

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hatchet Tether" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/2-hatchet-tether.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 14 s, 11 s, 8 s at levels 1, 2 and 3.

A Throwing Axe that sticks in a block pulls you to it like an Air Dash and spends one dash charge in the air. You land with the axe back in your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 11000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `10, 14, 18` | Farthest pull in blocks at levels 1, 2 and 3. |
| `speedPerBlock` | `0.16` | Pull speed per block of distance, in blocks per tick. |
| `maxSpeed` | `2.4` | Fastest pull, in blocks per tick. |
| `lift` | `0.3` | Upward speed added to the pull. |

### Chase Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chase Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-agility/3-chase-down.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

Striking a creature that already carries 3 Sunder stacks puts you at Wind Up's top speed at once, so you can stay on what you cracked open.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksNeeded` | `3` | Sunder stacks the target must already carry. |
| `holdMillisByLevel` | `3000, 4000, 5000` | How long the top speed holds at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifier` | `1` | Speed effect amplifier that stands for Wind Up's top stage; 1 is Speed II. |

## Architect

Axes leading Architect makes the Stonewrought Reaver.

### Timber Frame

First slot. No cooldown.

Logs felled by Timberfall drop stripped; from level 2 your felled-logs choice cuts them into 4 planks each instead.

| Key | Default | What it does |
|---|---|---|
| `logsAtFirstLevel` | `32` | Logs shaped per felled tree at level 1. |
| `logsAtTopLevel` | `160` | Logs shaped per felled tree at the top level. |
| `planksLevel` | `2` | Level from which the felled-logs choice can cut planks. |
| `fellWindowTicks` | `4` | Ticks after the first log during which the tree's drops are shaped. |
| `cooldownMillis` | `0` | Cooldown after a tree is shaped, in milliseconds. |

### Wrecking Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wrecking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/2-wrecking-throw.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throw an axe into one of your own recent placements and it breaks that block and the matching blocks touching it, handing them back as Mason's Eraser does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `2, 4, 6` | Matching placements broken past the one hit, at levels 1, 2 and 3. |

### Felled Bridge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felled Bridge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-architect/3-felled-bridge.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A tree Timberfall fells beside a drop or over water lays its logs down across the gap, away from you. The bridge counts as your placements, so a Wrecking Throw picks it up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `6, 9, 12` | Longest bridge in blocks at levels 1, 2 and 3. |
| `delayTicks` | `3` | Ticks after the fell before the bridge is laid, once the logs are in. |

## Blocking

Axes leading Blocking makes the Shielded Reaver.

### Axe and Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe and Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/1-axe-and-board.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a shield in your off hand, every axe hit adds a Counter Guard stack. A Ground Smash spends all your stacks and adds damage per stack to each creature it launches.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `3, 4, 5` | Most Counter Guard stacks at levels 1, 2 and 3. |
| `damagePerStackByLevel` | `1, 1.5, 2` | Damage each spent stack adds to every launched creature at levels 1, 2 and 3. |

### Bark Board

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Board" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-blocking/2-bark-board.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you have Bark Hide stacks, blocked hits eat bark instead of your shield's durability, and the spent bark mends your shield a little.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `3, 2, 1` | Blocked hits per Bark Hide stack spent at levels 1, 2 and 3. |
| `mendByLevel` | `2, 3, 4` | Durability each spent stack mends at levels 1, 2 and 3. |

### Board Catch

Third slot. No cooldown.

A thrown axe that hits a creature bounces back toward you. Raise your shield as it arrives to catch it in hand, which also adds a Counter Guard stack and cuts the throw cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `4, 6, 8` | Farthest a hit may be for the axe to bounce back, in blocks, at levels 1, 2 and 3. |
| `cooldownCutByLevel` | `0.25, 0.35, 0.5` | Share of the axe's throw cooldown a catch removes at levels 1, 2 and 3. |
| `returnSpeed` | `1` | Return speed of the bouncing axe in blocks per tick. |
| `guardCap` | `5` | Most Counter Guard stacks catches can build. |

## Brewing

Axes leading Brewing makes the Distilled Reaver.

### Flask Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flask Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/1-flask-axe.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Throwing Axe thrown with a splash or lingering potion in your off hand carries it and breaks it where the axe hits. One potion per throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationShareByLevel` | `0.5, 0.75, 1` | Share of the potion's added effect time it keeps at levels 1, 2 and 3. |
| `extraCooldownMillisByLevel` | `2000, 1000, 0` | Throw cooldown added by carrying a potion at levels 1, 2 and 3, in milliseconds. |
| `maxTracked` | `256` | Most potion throws remembered at once. |

### Sap Bottling

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sap Bottling" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/2-sap-bottling.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Chop logs with an empty glass bottle in your off hand and the bottle slowly fills with sap. When it is full it becomes a Bottled Absorption potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `logsPerBottleByLevel` | `16, 12, 8` | Logs per filled bottle at levels 1, 2 and 3. |
| `absorptionTicks` | `1200` | Ticks of Absorption the sap potion gives, as Bottled Absorption does. |

### Sundered Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sundered Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-brewing/3-sundered-brew.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sunder also wears down the target's good potion effects, so a witch or a buffed player loses them faster. At full Sunder stacks one effect is cleared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutPerStackByLevel` | `0.1, 0.15, 0.2` | Share of each good effect's remaining time a hit takes at levels 1, 2 and 3. |
| `clearLevel` | `2` | Level from which a hit at full Sunder stacks clears the longest good effect. |

## Chronos

Axes leading Chronos makes the Timeless Reaver.

### Hanging Moment

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hanging Moment" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/1-hanging-moment.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 14 s, 12 s, 10 s at levels 1, 2 and 3.

Everything Axe Ground Smash launches hangs frozen at the top of its arc, as if caught in a Stasis Field, so you can cleave it before it falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hangMillisByLevel` | `1000, 1500, 2000` | How long launched creatures hang at levels 1, 2 and 3, in milliseconds. |
| `apexTicks` | `6` | Ticks after the smash the creatures reach the top of the arc. |

### Slowing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slowing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/2-slowing-hatchet.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A thrown axe lands several Aberrant Touch stacks at once, enough to root a target with a second throw.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Stacks one throw lands at levels 1, 2 and 3. |
| `rootStacks` | `4` | Stacks that root the target in place. |
| `stackMillis` | `4000` | Milliseconds stacks last after the last throw. |
| `rootMillis` | `2000` | How long a root holds, in milliseconds. |
| `rootAmplifier` | `6` | Slowness amplifier of a root. |
| `maxTracked` | `256` | Most slowed creatures remembered at once. |

### Growth Rings

<div class="adapt-demo">
<video aria-label="First-person demonstration of Growth Rings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-chronos/3-growth-rings.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s.

A hit that breaks your last Bark Hide stack defers part of the rest of that hit as Borrowed Time debt, paid back slowly.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 20000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferByLevel` | `0.3, 0.4, 0.5` | Share of the rest of the hit deferred at levels 1, 2 and 3. |
| `paybackPulses` | `6` | Pulses the deferred damage is paid back over. |

## Crafting

Axes leading Crafting makes the Forged Reaver.

### Salvage Sunder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Sunder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/1-salvage-sunder.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Once Sunder is at its cap on an armored mob, your axe hits can knock a piece of armor off and split it into materials on the ground. Players never lose armor this way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.4, 0.55` | Chance a hit at the Sunder cap knocks a piece off, at levels 1, 2 and 3. |

### Mill Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mill Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/2-mill-cut.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Logs a Timberfall swing fells go into your inventory as planks, four to a log, and some come with sticks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `planksPerLog` | `4` | Planks each log becomes. |
| `logsPerSticksByLevel` | `6, 5, 4` | One log in this many adds sticks, at levels 1, 2 and 3. |
| `sticksPerRoll` | `2` | Sticks a lucky log adds. |

### Tinkered Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tinkered Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-crafting/3-tinkered-edge.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An axe you combine from two axes in a crafting grid, as Tinkerer does, holds more Sunder: past the cap its hits add extra stacks, and the mark stays on that axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraStacksByLevel` | `1, 2, 3` | Extra Sunder stacks a marked axe can add past the cap at levels 1, 2 and 3. |
| `durationTicks` | `120` | Ticks the extra stacks last after the last hit that added one. |

## Discovery

Axes leading Discovery makes the Wayfaring Reaver.

### Clearing Sight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clearing Sight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/1-clearing-sight.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Felling a tree with Timberfall opens the view: chests and spawners near the stump glow for you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Blocks around the stump searched at levels 1, 2 and 3. |
| `glowMillisByLevel` | `5000, 8000, 10000` | How long the glow lasts at levels 1, 2 and 3, in milliseconds. |
| `maxHighlights` | `8` | Most blocks lit per fell, at most Keen Eye's own limit. |

### Scout's Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scout&#x27;s Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/2-scouts-hatchet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Throwing Axe that hits a creature reads it for you: its health, armor and where it is stay on your screen after you look away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `readoutMillisByLevel` | `6000, 10000, 15000` | How long the readout stays at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest a hit counts at levels 1, 2 and 3, in blocks. |
| `refreshTicks` | `10` | Ticks between readout refreshes. |

### Forest Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Forest Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-discovery/3-forest-armor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Logs and leaves around you count as hard ground, as for World Armor, so a thick forest gives you armor the way a cave does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxArmorByLevel` | `2, 4, 6` | Most armor from nearby trees at levels 1, 2 and 3. |
| `armorPerBlock` | `0.25` | Armor each sampled log or leaf block adds. |
| `reach` | `4` | Blocks around you sampled in each direction. |
| `intervalMillis` | `2000` | Milliseconds between samples for one player. |

## Enchanting

Axes leading Enchanting makes the Runic Reaver.

### Borrowed Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/1-borrowed-edge.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Throw your axe with an enchanted book in your off hand and that throw carries the book's weapon enchantments, such as Fire Aspect, Knockback or Looting. The book is not used up but needs a rest between throws.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Weapon enchantments a throw carries at levels 1, 2 and 3. |
| `maxTracked` | `512` | Most throws and struck mobs remembered at once. |

### Unwritten Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unwritten Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/2-unwritten-armor.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each Sunder stack you put on a target also weakens the Protection on its armor by one level while the stack lasts. Enchanted gear stops being a wall against your axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxIgnoredByLevel` | `1, 2, 3` | Most Protection levels ignored at levels 1, 2 and 3. |
| `protectionCap` | `20` | Protection levels that count at most, as vanilla caps the reduction. |

### Linked Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Linked Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-enchanting/3-linked-throw.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Mark your axe with Soul Link and a thrown axe that misses flies back to your hand after a moment instead of lying where it fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnMillisByLevel` | `4000, 3000, 2000` | How long before the axe comes back at levels 1, 2 and 3, in milliseconds. |

## Excavation

Axes leading Excavation makes the Earthen Reaver.

### Stump Puller

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stump Puller" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/1-stump-puller.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Felling a tree with Timberfall tears up the dirt and roots under the stump into your inventory. Each felled tree rolls Treasure Hunter once on the soil it lifted.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `1, 2, 3` | Blocks of soil lifted under the stump at levels 1, 2 and 3. |
| `treasureShareByLevel` | `0.5, 0.75, 1` | Share of Treasure Hunter's chance each felled tree rolls with, at levels 1, 2 and 3. |
| `treasureChance` | `0.1` | Treasure chance used when Treasure Hunter is not registered. |

### Rooting Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rooting Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/2-rooting-smash.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Ground Smash that lands on dirt, grass, sand or mud sinks the creatures it hits into the soft ground. They come down stuck in place for a moment, and Soft Fall takes the edge off your own landing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stuckMillisByLevel` | `1000, 1500, 2000` | How long struck creatures stay stuck at levels 1, 2 and 3, in milliseconds. |
| `airTicks` | `10` | Ticks added to the hold to cover the time aloft. |
| `slowAmplifier` | `6` | Slowness amplifier that holds creatures in place. |
| `sink` | `0.6` | Downward speed that drives struck creatures into the ground. |

### Spade Haft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spade Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-excavation/3-spade-haft.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your axe digs dirt, grass and podzol as a shovel would, and what it breaks goes into your inventory, so clearing a forest floor needs no tool swap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shovelSpeedByLevel` | `0.5, 0.75, 1` | Share of the matching shovel's speed at levels 1, 2 and 3. |
| `hasteTicks` | `20` | Ticks the Haste lasts after each dig starts. |
| `maxHaste` | `50` | Highest Haste amplifier the speed may reach. |

## Golemancy

Axes leading Golemancy makes the Clockwork Reaver.

### Iron Echo Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Echo Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/1-iron-echo-slam.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An Axe Ground Smash makes your golems nearby slam the ground with you, damaging and launching the mobs around each of them for part of your smash's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems that slam with you at levels 1, 2 and 3. |
| `rangeByLevel` | `6, 9, 12` | Blocks around you golems join from at levels 1, 2 and 3. |
| `shareByLevel` | `0.25, 0.35, 0.5` | Share of your smash damage each golem's slam deals at levels 1, 2 and 3. |
| `golemRadius` | `3` | Radius of each golem's slam, in blocks. |

### Overflow Cart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Overflow Cart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/2-overflow-cart.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Logs and leaves that do not fit in your inventory go to your nearest Gatherer golem instead of the ground, and it carries them home.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `8, 12, 16` | Blocks around you the Gatherer golem is found in at levels 1, 2 and 3. |

### Bark Plating

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Plating" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-golemancy/3-bark-plating.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each log you chop while Bark Hide is up also gives your nearest golem absorption, so a long chop with your golems around leaves them padded for the next fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLogByLevel` | `2, 3, 4` | Absorption added to the golem per log at levels 1, 2 and 3. |
| `capByLevel` | `8, 12, 16` | Most absorption a golem holds at levels 1, 2 and 3. |
| `golemRange` | `16` | Blocks around you the golem is found in. |
| `holdTicks` | `1200` | Ticks the plating's ceiling lasts after the last log. |

## Herbalism

Axes leading Herbalism makes the Verdant Reaver.

### Forest Keeper

First slot. No cooldown.

Every natural tree Timberfall fells replants itself from a sapling you carry, and the saplings around it grow one stage.

| Key | Default | What it does |
|---|---|---|
| `saplingsAtFirstLevel` | `4` | Saplings grown one stage per felled tree at level 1. |
| `saplingsAtTopLevel` | `24` | Saplings grown one stage per felled tree at the top level. |
| `radiusAtFirstLevel` | `6` | Blocks around the stump searched for saplings at level 1. |
| `radiusAtTopLevel` | `12` | Blocks around the stump searched for saplings at the top level. |
| `heightRange` | `2` | Blocks above and below the stump searched for saplings. |
| `delayTicks` | `3` | Ticks after the first log before the stump is replanted, once the tree has fallen. |
| `cooldownMillis` | `0` | Cooldown after a tree is tended, in milliseconds. |

### Leaf Litter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leaf Litter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/2-leaf-litter.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Leaves your axe chains through are composted on the spot into bone meal for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `leavesPerMealByLevel` | `16, 12, 8` | Leaves per bone meal at levels 1, 2 and 3. |

### Pollard Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pollard Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-herbalism/3-pollard-cut.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Cleave's cone also harvests ripe sweet berries, glow berries and cocoa it passes through and replants them, as Harvest and Replant does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `plantsByLevel` | `2, 4, 6` | Most plants harvested per swing at levels 1, 2 and 3. |
| `radius` | `3` | Cone reach in blocks without Sundering Cleave. |
| `halfArcDegrees` | `45` | Half the cone's width in degrees without Sundering Cleave. |

## Hunter

Axes leading Hunter makes the Feral Reaver.

### Tracking Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tracking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/1-tracking-throw.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Throwing Axe hit starts Blood Trail on the mob at any health, and your next axe hit on it soon after lands with Predator Focus ramped up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `6000, 8000, 10000` | How long after the throw the follow-up hit counts at levels 1, 2 and 3, in milliseconds. |
| `rampByLevel` | `0.5, 0.75, 1` | Share of Predator Focus's full ramp the follow-up hit gets at levels 1, 2 and 3. |
| `bonusPerStack` | `0.07` | Damage bonus per ramp stack, as Predator Focus's own per-stack bonus. |

### Rebound Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rebound Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/2-rebound-slam.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

An Axe Ground Smash landed while Hunter's Heights is on you reaches wider and hits harder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Blocks added to the smash radius at levels 1, 2 and 3. |
| `damageByLevel` | `2, 3, 4` | Damage added to the smash at levels 1, 2 and 3. |

### Spreading Wounds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spreading Wounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-hunter/3-spreading-wounds.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Cleave's side hits on a mob below half health start a Blood Trail on it, and cleaved mobs already on a trail take extra damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 2, 3` | Extra damage a cleaved mob already on a trail takes at levels 1, 2 and 3. |

## Kinetics

Axes leading Kinetics makes the Kinetic Reaver.

### Bouncing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bouncing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/1-bouncing-hatchet.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Throwing Axe that hits a block bounces once toward the nearest creature, and that hit throws it as Windburst does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seekByLevel` | `4, 6, 8` | Blocks around the impact the bounce seeks a creature in, at levels 1, 2 and 3. |
| `throwByLevel` | `0.5, 0.75, 1` | Share of Windburst's throw the bounce hit gives at levels 1, 2 and 3. |
| `bounceDamageShare` | `0.5` | Share of the axe's melee damage the bounce hit deals. |
| `force` | `1.2` | Throw strength used when Windburst is not registered. |
| `lift` | `0.5` | Upward part of the throw, as a share of its strength. |

### Felling Dive

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Dive" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/2-felling-dive.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

With an axe in hand, holding sneak while falling dives like Meteor Cadence, and the Axe Ground Smash that ends the dive lands wider and harder for every block fallen.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 2, 3` | Blocks added to the smash radius at levels 1, 2 and 3. |
| `damagePerBlockByLevel` | `0.3, 0.4, 0.5` | Damage added per block fallen at levels 1, 2 and 3. |
| `minimumFall` | `2` | Blocks of fall a dive needs before it counts. |
| `maxCountedFall` | `30` | Most blocks of fall counted for damage. |
| `downwardAcceleration` | `0.08` | Downward speed added each move while diving when Meteor Cadence is not registered. |
| `terminalSpeed` | `3` | Fastest dive, in blocks per tick. |

### Barked Footing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barked Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-kinetics/3-barked-footing.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each Bark Hide stack you carry makes you harder to move, as Heavy Frame does. A woodsman full of bark holds his ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.05, 0.08, 0.1` | Knockback resistance per Bark Hide stack at levels 1, 2 and 3. |
| `capByLevel` | `0.4, 0.6, 0.8` | Most knockback resistance at levels 1, 2 and 3. |
| `holdTicks` | `200` | Ticks the resistance holds after the last chop or hit refreshed it. |

## Nether

Axes leading Nether makes the Infernal Reaver.

### Stem Feller

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stem Feller" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/1-stem-feller.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A sneaking Timberfall swing at a crimson or warped stem fells the whole fungus: stems, wart blocks, shroomlights and vines. Stems add Bark Hide absorption and stack Fire Resistance up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireMillisPerStemByLevel` | `2000, 3000, 5000` | Fire Resistance added per stem at levels 1, 2 and 3, in milliseconds. |
| `fireMillisCapByLevel` | `15000, 30000, 45000` | Most Fire Resistance the stems can stack at levels 1, 2 and 3, in milliseconds. |
| `reach` | `8` | Blocks from the cut stem the fungus is followed. |
| `maxBlocks` | `160` | Most blocks felled per fungus. |

### Ash Smash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ash Smash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/2-ash-smash.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A Ground Smash on netherrack, soul sand or basalt throws up ash and embers. Mobs it launches catch fire, and off soul sand they are slowed when they land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burnMillisByLevel` | `2000, 3000, 4000` | How long launched mobs burn at levels 1, 2 and 3, in milliseconds. |
| `slowMillisByLevel` | `2000, 3000, 4000` | How long mobs launched off soul sand stay slowed after landing at levels 1, 2 and 3, in milliseconds. |
| `airTicks` | `15` | Ticks of slowness added to cover the flight before landing. |
| `slowAmplifier` | `1` | Slowness amplifier; 0 is Slowness I. |

### Charred Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charred Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-nether/3-charred-bark.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you hold Bark Hide absorption, burning no longer eats it, and Ghast Ward's cut on fireballs and blasts is stronger.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardMultiplierByLevel` | `1.25, 1.5, 1.75` | Multiplier on Ghast Ward's cut at levels 1, 2 and 3. |
| `baseCut` | `0.2` | Cut used when Ghast Ward is not registered, as a share of the hit. |
| `maxCut` | `0.8` | Largest share of a fireball or blast the cut may take. |

## Pickaxes

Axes leading Pickaxes makes the Deep Reaver.

### Floor Breaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Floor Breaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/1-floor-breaker.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Ground Smash that lands on stone, deepslate or ore cracks the floor around you into your inventory, ore smelted as Autosmelt does. Each block it breaks adds a little damage to the launch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `1, 1, 2` | Blocks of floor cracked around you at levels 1, 2 and 3. |
| `damagePerBlockByLevel` | `0.5, 0.75, 1` | Damage added to the smash per block broken at levels 1, 2 and 3. |
| `maxExtraDamage` | `8` | Most damage the broken floor may add. |

### Ore Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/2-ore-hatchet.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A thrown axe that strikes an ore block splits it out of the wall into your inventory, smelted as Autosmelt does, and from level 2 it follows the vein a short way.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `1, 3, 6` | Ore blocks split per throw at levels 1, 2 and 3. |

### Quarry Swing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Swing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-pickaxe/3-quarry-swing.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Cleave that catches two or more creatures adds a Stone Skin stack, so a crowd hardens you as much as a stretch of rock would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `2, 3, 4` | Most Stone Skin stacks cleaves can build at levels 1, 2 and 3. |
| `stacksPerTier` | `2` | Stacks per tier of Resistance, as Stone Skin counts them. |
| `creaturesNeeded` | `2` | Creatures one swing must catch, the main target included. |
| `stackMillis` | `8000` | Milliseconds a stack lasts after the last cleave that added one. |
| `effectTicks` | `160` | Ticks the resistance lasts after each stack. |

## Ranged

Axes leading Ranged makes the Far-Sighted Reaver.

### Ranger's Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ranger&#x27;s Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/1-rangers-hatchet.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Throwing Axe flies at your Force Shot speed, and Arrow Recovery puts it back in your hand when it hits. From level 2 it pierces like your arrows, and at level 3 it bounces once off a block like Ricochet Bolt.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedBonus` | `0.3` | Speed bonus used when Force Shot is not registered, as a share of the throw. |
| `pierceLevel` | `2` | Level from which the axe pierces one more creature. |
| `bounceLevel` | `3` | Level from which a block hit bounces into a creature. |
| `extraHitShare` | `0.5` | Share of the axe's melee damage a pierce or bounce hit deals. |
| `pierceReach` | `6` | Blocks past the first creature a pierce reaches. |
| `bounceReach` | `5` | Blocks around a block hit the bounce seeks a creature in. |
| `maxTracked` | `256` | Most throws remembered at once. |

### Recoil Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Recoil Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/2-recoil-throw.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Throwing an axe in midair pushes you backward as Lunge Shot does, so a jump and throw doubles as a retreat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pushShareByLevel` | `0.5, 0.75, 1` | Share of Lunge Shot's push at levels 1, 2 and 3. |
| `push` | `1` | Push in blocks per tick when Lunge Shot is not registered. |

### Felling Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-ranged/3-felling-blow.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An axe hit on a floating mob ends its Levitation and slams it down, dealing damage when it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slamByLevel` | `3, 5, 7` | Damage the slam deals on landing at levels 1, 2 and 3. |
| `slamSpeed` | `1.5` | Downward speed of the slam, in blocks per tick. |
| `maxWaitTicks` | `60` | Most ticks to wait for the mob to land before the slam is dropped. |

## Rift

Axes leading Rift makes the Rifted Reaver.

### Homing Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homing Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/1-homing-hatchet.971daf9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A thrown axe comes back to your hand through the void when it hits, and a creature it struck is dragged toward you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnRangeByLevel` | `16, 24, 32` | Farthest a hit may be from you for the axe to come back, in blocks, at levels 1, 2 and 3. |
| `dragBlocksByLevel` | `2, 3, 4` | Blocks a struck creature is dragged toward you at levels 1, 2 and 3. |
| `velocityPerBlock` | `0.22` | Launch speed per block of drag, in blocks per tick. |
| `lift` | `0.2` | Upward speed added to the drag so targets clear the ground. |

### Long Chop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Chop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/2-long-chop.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s, 1.5 s, 1 s at levels 1, 2 and 3.

Axe Chop reaches through the void: right click a log column you are looking at from a distance and its top log comes off and lands in your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 1500, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Reach to the log in blocks at levels 1, 2 and 3. |
| `columnHeight` | `32` | Most logs climbed to find the top of a column. |

### Splitting Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-rift/3-splitting-blink.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A Shield Splitter hit on a blocking enemy blinks it backward through the void, breaking its footing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `2, 3, 4` | Blocks the blocker is blinked back at levels 1, 2 and 3. |

## Seaborne

Axes leading Seaborne makes the Tidal Reaver.

### Tidebound Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidebound Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/1-tidebound-axe.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Throwing Axe flies back to your hand after it hits, as a Loyalty trident does, and faster while you are wet. From level 2, in rain, Storm Strike calls lightning where it lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `returnSpeed` | `1.2` | Return speed of the axe in blocks per tick while dry. |
| `wetSpeedByLevel` | `1.25, 1.5, 2` | Return speed multiplier while you are wet at levels 1, 2 and 3. |
| `maxReturnTicks` | `40` | Most ticks a return may take, however far the axe flew. |
| `lightningLevel` | `2` | Level from which Storm Strike calls lightning where the axe lands in rain. |

### Jet Cleave

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A Hydro Jet with an axe in hand makes your next axe hit cleave all the way around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1000, 1500, 2000` | How long after the jet the hit still counts at levels 1, 2 and 3, in milliseconds. |
| `jetSpeed` | `0.5` | Speed in blocks per tick that marks a sneak in water as a jet. |
| `radius` | `3` | Reach of the ring without Sundering Cleave, in blocks. |
| `damageShare` | `0.5` | Share of the hit dealt to each mob in the ring without Sundering Cleave. |
| `maxTargets` | `8` | Most mobs the ring strikes. |

### Driftwood Hide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Driftwood Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-seaborne/3-driftwood-hide.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Logs you chop in the rain or standing in water feed Tidal Ward, even during its pause after a hit, up to the ward's cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wardPerLogByLevel` | `1, 1.5, 2` | Ward points added per log at levels 1, 2 and 3. |

## Stealth

Axes leading Stealth makes the Silent Reaver.

### Silent Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silent Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/1-silent-hatchet.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Throwing Axe that hits a creature that cannot see you lands Assassinate damage. From level 2, if it kills, the axe comes straight back to your hand with its throw cooldown cleared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `assassinateByLevel` | `0.6, 0.8, 1` | Share of Assassinate's strike the throw lands at levels 1, 2 and 3. |
| `assassinateMultiplier` | `2.5` | Assassinate's damage multiplier on the axe's melee damage. |
| `returnLevel` | `2` | Level from which a kill brings the axe straight back. |
| `killWindowMillis` | `1000` | Milliseconds after the hit a death still counts as the throw's kill. |

### Leaf Curtain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Leaf Curtain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/2-leaf-curtain.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 12 s at levels 1, 2 and 3.

Sneak-breaking leaves with an axe drops a curtain of leaves around you. You are hidden as inside a Smoke Pellet cloud, with no gunpowder spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `2000, 3000, 4000` | How long you stay hidden at levels 1, 2 and 3, in milliseconds. |

### Blinding Splinter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blinding Splinter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-stealth/3-blinding-splinter.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 24 s, 18 s at levels 1, 2 and 3.

When a mob spots you while you hold an axe, a Throwing Axe at it within 2 seconds throws splinters in its eyes. It goes blind and you slip into Shadowmeld at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 24000, 18000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindMillisByLevel` | `2000, 3000, 4000` | How long the mob stays blind at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `2000` | Milliseconds after a mob spots you that a throw at it counts. |
| `meldTicks` | `60` | Ticks of Shadowmeld concealment the splinters give you. |
| `maxTracked` | `256` | Most mobs remembered as having spotted someone at once. |

## Swords

Axes leading Swords makes the Bladed Reaver.

### Red Arc

<div class="adapt-demo">
<video aria-label="First-person demonstration of Red Arc" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/1-red-arc.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Mobs caught in your axe's Cleave cone start a Bloody Blade bleed, so one wide swing opens up a group. The extra bleeds are weaker than a sword's own.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobsByLevel` | `2, 3, 4` | Cleaved mobs that start bleeding per swing at levels 1, 2 and 3. |
| `strengthByLevel` | `0.5, 0.7, 0.9` | Strength of the bleed next to a sword's own at levels 1, 2 and 3. |
| `damagePerPulse` | `1` | Damage of a full-strength bleed pulse. |
| `durationMillis` | `3000` | Bleed length in milliseconds when Bloody Blade is not registered. |

### Axe Riposte

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Riposte" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/2-axe-riposte.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Riposte Window arms for your axe as well as your sword. The first axe hit inside the window gets the riposte bonus and puts Sunder stacks on the target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Sunder stacks the riposte puts on at levels 1, 2 and 3. |

### Flowing Axe

<div class="adapt-demo">
<video aria-label="First-person demonstration of Flowing Axe" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-swords/3-flowing-axe.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Axe hits build Blade Flow stacks, at a smaller step than a sword's, so a long axe fight speeds up instead of staying slow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedPerStackByLevel` | `0.04, 0.06, 0.08` | Attack speed added per stack at levels 1, 2 and 3, as a share of base speed. |
| `capByLevel` | `3, 4, 5` | Most stacks at levels 1, 2 and 3. |
| `windowMillis` | `3000` | Milliseconds a stack holds after the last axe hit. |

## Taming

Axes leading Taming makes the Wild Reaver.

### Fetch the Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fetch the Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/1-fetch-the-hatchet.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your nearest idle wolf runs to a thrown axe and brings it back to you. A creature the axe hit is marked for your pets as with Alpha's Command, with no bone spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wolfRangeByLevel` | `12, 16, 24` | Blocks around you a wolf and your pets are found in, at levels 1, 2 and 3. |
| `markMillisByLevel` | `4000, 6000, 8000` | How long the struck creature stays marked at levels 1, 2 and 3, in milliseconds. |
| `runSpeed` | `1.4` | Wolf running speed as a path speed. |
| `blocksPerTick` | `0.35` | Blocks a wolf covers per tick, used to time the fetch. |
| `maxFetchTicks` | `100` | Longest a fetch may take, in ticks. |

### Launch and Snap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Launch and Snap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/2-launch-and-snap.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Creatures your Ground Smash launches are fair game: pets within reach leap and bite them while they are in the air, with Tame Damage added to the bite.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petRangeByLevel` | `6, 8, 10` | Blocks around you pets join from at levels 1, 2 and 3. |
| `biteByLevel` | `1.2, 1.35, 1.5` | Multiplier on each pet's bite at levels 1, 2 and 3. |
| `biteDamage` | `3` | Bite damage for a pet without an attack damage attribute. |
| `leapSpeed` | `0.9` | Leap speed toward the prey, in blocks per tick. |
| `leapLift` | `0.45` | Upward speed of the leap. |
| `biteDelayTicks` | `4` | Ticks between the leap and the bite. |

### Bark Coat

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Coat" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-taming/3-bark-coat.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Felling logs with your axe also coats your nearest pet in bark. It gets Bark Hide's absorption, which it loses as it takes hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most bark stacks a pet holds at levels 1, 2 and 3; each is two hearts. |
| `logsPerStackByLevel` | `8, 6, 4` | Logs per stack at levels 1, 2 and 3. |
| `petRange` | `16` | Blocks around you the pet is found in. |
| `holdTicks` | `1200` | Ticks the coat's ceiling lasts after the last stack. |

## TragOul

Axes leading TragOul makes the Sanguine Reaver.

### Blood Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/1-blood-cleave.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each extra mob a Cleave swing hits heals you a little. A Cleave kill can fire a Corpse Lance from that body without waiting on the lance cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healPerTargetByLevel` | `0.5, 0.75, 1` | Health healed per extra mob cleaved at levels 1, 2 and 3. |
| `healCapByLevel` | `3, 4, 5` | Most health one swing heals at levels 1, 2 and 3. |
| `lanceCooldownMillisByLevel` | `10000, 8000, 6000` | Time between corpse lances at levels 1, 2 and 3, in milliseconds. |
| `lanceDamage` | `4` | Damage a corpse lance deals. |
| `lanceRange` | `8` | Blocks from the body a lance seeks an enemy in. |
| `killWindowMillis` | `1000` | Milliseconds after a cleave a death still counts as its kill. |
| `maxTracked` | `256` | Most cleaved mobs remembered at once. |

### Grave Hatchet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Hatchet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/2-grave-hatchet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Kill with a Throwing Axe and it bounces off the corpse at the nearest other hostile mob for half damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bounceRangeByLevel` | `6, 8, 10` | Blocks from the corpse a bounce seeks a hostile mob in at levels 1, 2 and 3. |
| `bouncesByLevel` | `1, 1, 2` | Most bounces per kill at levels 1, 2 and 3; a bounce that kills may bounce again. |
| `damageShare` | `0.5` | Share of the axe's melee damage each bounce deals. |
| `killWindowMillis` | `1000` | Milliseconds after the hit a death still counts as the throw's kill. |
| `maxTracked` | `256` | Most struck mobs remembered at once. |

### Bone Bark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Bark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-tragoul/3-bone-bark.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

With no bones in your inventory, Marrow Armor can spend a Bark Hide stack instead and take part of a heavy hit with it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `absorbByLevel` | `0.3, 0.4, 0.5` | Share of the hit the spent bark takes at levels 1, 2 and 3. |
| `heavyHit` | `6` | Damage a hit must reach to count as heavy. |

## Unarmed

Axes leading Unarmed makes the Iron-Fisted Reaver.

### Haft Shove

<div class="adapt-demo">
<video aria-label="First-person demonstration of Haft Shove" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/1-haft-shove.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Cleave's side hits shove each creature back and up the way Shockwave Clap does, and the main target can lose its weapon as from Disarm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shoveShareByLevel` | `0.5, 0.75, 1` | Share of Shockwave Clap's shove at levels 1, 2 and 3. |
| `disarmChanceByLevel` | `0.1, 0.15, 0.2` | Chance the main target drops its weapon at levels 1, 2 and 3. |
| `shove` | `0.9` | Outward shove at full strength, in blocks per tick. |
| `lift` | `0.4` | Upward shove at full strength, in blocks per tick. |

### Empty Handed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Empty Handed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/2-empty-handed.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

For a few seconds after you throw your axe, your bare hand hits add Sunder stacks as axe hits do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `3000, 4000, 5000` | How long after a throw bare hand hits Sunder, at levels 1, 2 and 3, in milliseconds. |

### Bark Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/axes-unarmed/3-bark-knuckles.44a8909-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each Bark Hide stack you carry hardens your fists, adding bare hand damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.5, 0.75, 1` | Bare hand damage added per Bark Hide stack at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Axes's Fuel takes 5 durability from your axe. The settings are in `adaptations/adapt/axes/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the axe. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Axes upgrades](/adapt/upgrades/axes). Skill: [Axes](/adapt/13-skill-axes).
