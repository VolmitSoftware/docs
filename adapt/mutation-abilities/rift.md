---
title: "Mutation Abilities - Rift"
description: "The abilities of every mutation Rift leads"
published: true
date: 2026-11-30T00:00:00.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
These are the abilities of every [mutation](/adapt/35-mutations) Rift leads, by partner. Each mutation has three abilities, in its first, second and third slot, and each has 3 levels. When Rift is the partner, the abilities are on the lead's page.

Each ability's settings are in `adaptations/adapt/mutated/rift/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/rift/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility

Rift leading Agility makes the Fleet Voidwalker.

### Running Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A blink keeps your running speed instead of stopping you, and you arrive with your Skyrunner mid-air charges for wall jumps and air dashes refilled.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptSpeedByLevel` | `0.5, 0.75, 1` | Share of your level run speed kept through the blink at levels 1, 2 and 3. |
| `minSpeed` | `0.1` | Least kept speed, in blocks per tick, worth carrying; slower runs keep the blink's own push. |

### Gate Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gate Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-gate-sprint.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Start a Rift Gate channel at full Wind Up, after an unbroken sprint, and the channel and its Blindness end sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.75, 0.6, 0.45` | Share of the Rift Gate channel kept at levels 1, 2 and 3. |
| `windUpMillis` | `3000` | Unbroken sprint that counts as full Wind Up, in milliseconds. |

### Void Kip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Kip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-void-kip.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Escaping a killing hit through Void Skin turns your next jump into a stronger Kip-Up launch, so you can get clear of where you landed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchMultiplierByLevel` | `1.2, 1.5, 2` | Kip-Up launch strength multiplier at levels 1, 2 and 3. |
| `windowMillisByLevel` | `2000, 3000, 4000` | Time after a save in which a jump launches you, in milliseconds, at levels 1, 2 and 3. |
| `launchSpeed` | `0.5` | Horizontal speed of a plain Kip-Up launch before the multiplier. |
| `speedBurstTicks` | `40` | How long the Kip-Up speed burst lasts after the launch, in ticks. |

## Architect

Rift leading Architect makes the Stonewrought Voidwalker.

### Landing Pad

<div class="adapt-demo">
<video aria-label="First-person demonstration of Landing Pad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-landing-pad.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s, 5 s, 0 s at levels 1, 2 and 3.

An ender pearl that sets you down over a drop lays a tinted glass floor under your feet, so pearls off cliffs or over lava become safe crossings.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 3, 3` | Width of the floor in blocks at levels 1, 2 and 3; odd numbers center it on you. |
| `floorMillis` | `5000` | How long the floor stands, in milliseconds. |
| `dropDepth` | `3` | Blocks of open air under you that count as a drop. |

### Conduit Supply

Second slot. No cooldown.

The Rift Conduit container you last closed feeds your Supply Line from anywhere in its world. When your last block runs out and nothing on you can refill it, the stack comes from that chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `budgetMultiplierByLevel` | `1.5, 2, 3` | Refills from the linked container per minute, as a multiple of Supply Line's own budget, at levels 1, 2 and 3. |

### Panic Room

<div class="adapt-demo">
<video aria-label="First-person demonstration of Panic Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-panic-room.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Void Skin blinks you away from a killing hit, tinted glass walls you in where you land, giving you a few seconds to drink or eat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `60, 80, 100` | How long the glass box stands, in ticks, at levels 1, 2 and 3. |

## Axes

Rift leading Axes makes the Cleaving Voidwalker.

### Splitting Arrival

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

With an axe in your main hand, an ender pearl or blink landing hits like Axe Ground Smash: creatures near you take its damage, get launched and gain one Sunder stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2.5, 3, 4` | Smash radius in blocks at levels 1, 2 and 3. |
| `smashDamage` | `8` | Full Axe Ground Smash damage at its center. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of the full smash damage dealt at levels 1, 2 and 3. |
| `edgeShare` | `0.5` | Share of the center damage still dealt at the edge of the smash. |
| `force` | `0.9` | Speed the smash launches mobs with at its center. |
| `sunderArmor` | `2.25` | Armor removed by the Sunder stack. |
| `sunderToughnessRatio` | `0.5` | Share of the stack's armor shred also taken from armor toughness. |
| `sunderTicks` | `120` | Ticks the Sunder stack lasts. |

### Axe Anchor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-axe-anchor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A blink while your thrown axe is still in flight within range takes you to it and brings it back to your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 16, 20` | How near your thrown axe must be for the blink to go to it at levels 1, 2 and 3, in blocks. |

### Tree Taglock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tree Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-tree-taglock.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak-hit a log with a plain ender pearl to tag it. Throwing the pearl fells the whole tree as Timberfall does and sends the logs to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLogsByLevel` | `32, 64, 96` | Most logs one throw fells, at levels 1, 2 and 3. |
| `range` | `48` | Farthest the tagged log can be when you throw the pearl, in blocks. |
| `radius` | `7` | Log search radius around the tagged log and the trunk top, in blocks. |
| `trunkHeight` | `32` | Tallest trunk followed up from the tagged log, in blocks. |

## Blocking

Rift leading Blocking makes the Shielded Voidwalker.

### Blink Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

For a moment after a Rift Blink you block from every side, and projectiles that hit you go back to their shooters.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `guardMillisByLevel` | `500, 750, 1000` | How long you block after a blink at levels 1, 2 and 3, in milliseconds. |
| `sentBackByLevel` | `0.5, 0.75, 1` | Share of a projectile's damage it deals when it hits its shooter, at levels 1, 2 and 3. |
| `returnSpeedFactor` | `0.9` | Speed of a sent back projectile as a share of its incoming speed. |

### Shield Locker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Locker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-shield-locker.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 40 s, 20 s at levels 1, 2 and 3.

When your shield breaks, the next shield in your ender chest moves straight to your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 40000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Arrow Hoard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Hoard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-arrow-hoard.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Arrows and tridents your shield stops are pulled into your ender chest instead of dropping, even while you are not sneaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Blocks from you a stopped projectile may rest and still be pulled, at levels 1, 2 and 3. |
| `tridentLevel` | `3` | Level from which stopped tridents are pulled too. |
| `settleTicks` | `10` | Ticks a stopped projectile gets to bounce and settle before it is pulled. |

## Brewing

Rift leading Brewing makes the Distilled Voidwalker.

### Arrival Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrival Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-arrival-splash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

With a potion in your off hand, an ender pearl landing breaks it over the arrival. Helpful effects land on you and your allies, harmful ones on the mobs around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Splash radius in blocks at levels 1, 2 and 3. |

### Void Refill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Refill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-void-refill.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

When a potion effect runs out, a potion with the same effect is drunk from your ender chest if one is there.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Rebound Splash

Third slot. No cooldown.

A splash potion you throw rebounds off walls, as Pearl Rebound does, and breaks on the next impact. Bank a splash around a corner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reboundsByLevel` | `1, 1, 2` | Walls a thrown potion rebounds off before it breaks, at levels 1, 2 and 3. |

## Chronos

Rift leading Chronos makes the Timeless Voidwalker.

### Blink Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Each Rift Blink or pearl landing leaves a Stasis bubble where you left, freezing projectiles aimed at you and pinning the mobs that chased you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubbleMillisByLevel` | `1500, 2000, 3000` | How long the bubble lasts at levels 1, 2 and 3, in milliseconds. |
| `radius` | `3` | Radius of the bubble in blocks. |
| `slownessAmplifier` | `5` | Slowness amplifier on mobs inside the bubble. |
| `jumpLockAmplifier` | `-6` | Jump lock on mobs inside the bubble, from 0 (none) to -6 (no jumping). |

### Quick Gate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quick Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-quick-gate.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your Rift Gate channels finish sooner, as if Accelerate were running on them, so you spend less time standing exposed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.75, 0.6, 0.5` | Share of the Rift Gate channel kept at levels 1, 2 and 3. |

### Frozen Arrival

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-frozen-arrival.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A mob you send away with Ender Taglock arrives held in time, pinned in place and unable to attack for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 40, 60` | How long the mob is held after it arrives, at levels 1, 2 and 3, in ticks. |
| `arrivalWaitTicks` | `60` | Longest the hold waits for the taglocked mob to arrive after the pearl lands, in ticks. |

## Crafting

Rift leading Crafting makes the Forged Voidwalker.

### Void Compactor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 30 s, 10 s at levels 1, 2 and 3.

While Void Magnet is armed, materials that reach a full stack in your ender chest are compacted there, iron into blocks and so on.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 30000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `threshold` | `64` | Units of one material the ender chest must hold before a pass compacts it. |

### Conduit Crafter

Second slot. No cooldown.

Crafters touching the far end of a Rift Conduit craft what you send. A crafter learns its recipe the first time it crafts, then works through each delivery and sends the results back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `craftsPerSecondByLevel` | `1, 2, 3` | Crafts each linked crafter makes per second at levels 1, 2 and 3. |
| `craftersByLevel` | `1, 2, 3` | Crafters touching the far container that work at levels 1, 2 and 3. |
| `maxRounds` | `64` | Most one-second rounds of crafting after one delivery. |

### Void Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/3-void-return.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When a tool or piece of armor breaks, it is salvaged as Deconstruction would and the parts wait for you in your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.4, 0.5` | Share of the main crafting material returned at levels 1, 2 and 3. |

## Discovery

Rift leading Discovery makes the Wayfaring Voidwalker.

### Waystones

First slot. No cooldown.

Make a structure in your Atlas a waystone: a Rift Anchor without a block, counted against your anchor cap, that you travel to from the anchor menu like any other, for its ender pearl and channel.

| Key | Default | What it does |
|---|---|---|
| `waystonesBase` | `0` | Waystones a player may set, before adding the level; they also count against the Rift Anchor cap. |

### Tagged Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tagged Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-tagged-study.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A creature you tag with Ender Taglock shows you its Insight readout and stays outlined for you through walls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `outlineTicksByLevel` | `200, 400, 600` | How long the tagged creature stays outlined, at levels 1, 2 and 3, in ticks. |

### Ruin Magnet

Third slot. No cooldown.

Your Void Magnet reaches farther inside the kinds of structures you have found.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusRadiusByLevel` | `2, 4, 6` | Blocks added to your Void Magnet's radius at levels 1, 2 and 3. |
| `maxDropsPerPulse` | `16` | Most drops one pulse pulls. |

## Enchanting

Rift leading Enchanting makes the Runic Voidwalker.

### Lapis Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/1-lapis-rift.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

An enchanting table you use tops its lapis slot up from your ender chest through Inflated Pocket Dimension, enough for the cheapest offer at level 1 and for any offer at level 3. Lapis the table still holds when you close it comes back to your inventory, as it always does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisByLevel` | `1, 2, 3` | Lapis the table is topped up to at levels 1, 2 and 3. 3 covers every offer. |

### Orb Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Experience orbs near where you leave come through the rift with you when you pearl or blink away, so you can leave a fight without leaving its experience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Blocks from where you left within which orbs come along, at levels 1, 2 and 3. |
| `maxOrbs` | `32` | Most orb entities moved by one teleport, at most 32. |

### Void Grind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Enchanted tools and armor your armed Void Magnet reaches are ground down to experience, as a grindstone would, unless they are Soul Linked.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the grindstone's experience paid at levels 1, 2 and 3. |
| `deathDropGuardMillis` | `300000` | Milliseconds after a player dies during which gear near the death spot is never ground. |
| `deathDropRadius` | `8` | Blocks from a recent player death within which gear is never ground. |

## Excavation

Rift leading Excavation makes the Earthen Voidwalker.

### Crater Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crater Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

An ender pearl that lands on soft ground blows out a hollow under you, and the loose soil flies at nearby mobs as clods.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the hollow in blocks at levels 1, 2 and 3. |
| `clodsByLevel` | `2, 4, 6` | Clods thrown at levels 1, 2 and 3, shared among the nearest mobs. |
| `clodDamage` | `3` | Damage of one clod; the clods that hit one mob land as one hit. |
| `clodRange` | `8` | Blocks from the hollow within which mobs are hit. |

### Blink Burrow

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

A blink aimed down into soft ground digs a Burrow shaft and drops you to its bottom.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `3, 5, 7` | Blocks the shaft digs down at levels 1, 2 and 3. |
| `minDownwardAim` | `0.5` | How steeply down you must look for the blink to dig, as the downward part of your aim from 0 to 1. |
| `safeFloorMargin` | `16` | Blocks above the bottom of the world the shaft always stops at. |

### Earthbound Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthbound Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Ender pearl landings on dirt, sand, gravel or other soft ground hurt you less.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.5, 0.75, 1` | Share of ender pearl damage taken away at levels 1, 2 and 3. |

## Golemancy

Rift leading Golemancy makes the Clockwork Voidwalker.

### Retinue Rift

First slot. No cooldown.

Golems following you arrive beside you after a pearl, a blink or a Rift Gate trip, so they never fall behind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems brought along at levels 1, 2 and 3. |
| `reachByLevel` | `8, 12, 16` | Blocks from where you left within which a following golem is brought, at levels 1, 2 and 3. |

### Taglock Swap

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Ender Taglock works on your own golems. Sneak-hit one with a plain ender pearl to tag it, then throw the pearl to swap places with it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest the golem can be when you throw the pearl, at levels 1, 2 and 3, in blocks. |

### Remote Cargo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remote Cargo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/3-remote-cargo.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click one of your golems with a Reliquary Portkey to bind it, then use the Portkey anywhere in its world to open its cargo and take what it carries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Golems you can keep bound at levels 1, 2 and 3; binding another forgets the oldest. |

## Herbalism

Rift leading Herbalism makes the Verdant Voidwalker.

### Chorus Orchard

First slot. No cooldown.

Each mature crop you harvest grows the chorus flowers near it one step, as forced growth. Chorus fruit sends you to the spot you look at instead of a random one.

| Key | Default | What it does |
|---|---|---|
| `rangeBase` | `4` | Aimed chorus range before level scaling, in blocks. |
| `rangePerLevel` | `4` | Aimed chorus range added per level, in blocks. |
| `flowersBase` | `0` | Chorus flowers one harvest grows, before adding the level. |
| `reachBase` | `2` | Sideways reach from the harvested crop to the flowers, before adding the level, in blocks (at most 8). |
| `reachHeight` | `2` | Reach above and below the harvested crop, in blocks (at most 4). |
| `maxStemHeight` | `4` | Tallest straight stem a flower grows on before it stops rising. |
| `aimCooldownMillis` | `1000` | Cooldown after an aimed landing, in milliseconds. |
| `ripenCooldownMillis` | `1000` | Cooldown after harvests grow flowers, in milliseconds. |

### Seed Supply

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seed Supply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Seed Sower runs out of seeds in a hotbar slot, Inflated Pocket Dimension refills it from your ender chest and the sowing keeps going.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seedsByLevel` | `16, 32, 64` | Most seeds one refill takes from the ender chest at levels 1, 2 and 3. |

### Chorus Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Void Skin can spend chorus fruit in place of an ender pearl when you have none.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fruitByLevel` | `3, 2, 1` | Chorus fruit spent in place of one ender pearl, at levels 1, 2 and 3. |

## Hunter

Rift leading Hunter makes the Feral Voidwalker.

### Predator Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Predator Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

After a blink, your next melee hit starts your Apex Predator ramp partway up. From level 2 it also starts a blood trail on that target whatever its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rampShareByLevel` | `0.5, 0.75, 1` | Share of the Apex Predator ramp the first hit after a blink starts at, at levels 1, 2 and 3. |
| `windowMillis` | `2000` | How long after a blink the first hit still counts, in milliseconds. |
| `trailLevel` | `2` | Level from which that hit also starts a Blood Trail whatever the target's health. |
| `maxTrails` | `64` | Most trails a hunter's Stalker's Trail keeps when this ability adds one. |

### Trail Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

A pearl thrown while one of your blood trails shows lands you at the newest point of the trail instead of where it falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 48` | Farthest the trail's newest point can be from where you threw, in blocks, at levels 1, 2 and 3. |

### Cornered Void

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Void" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

A Void Skin save sets off all of your Hunter hit reactions at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of the reactions' usual time they last, at levels 1, 2 and 3. |
| `reactionTicks` | `60` | How long each reaction lasts at full strength, in ticks. |
| `maxAmplifier` | `2` | Highest effect amplifier a reaction gives, whatever its level. |

## Kinetics

Rift leading Kinetics makes the Kinetic Voidwalker.

### Arrival Shock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrival Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Landing from an ender pearl throws the mobs around you as Windburst does and braces you as Quake Guard does for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 4` | Reach of the burst in blocks at levels 1, 2 and 3. |
| `braceMillisByLevel` | `2000, 3000, 4000` | How long the brace lasts at levels 1, 2 and 3, in milliseconds. |
| `force` | `1.2` | Speed the burst throws mobs away with. |
| `knockbackResistance` | `0.6` | Knockback resistance while braced; 1 ignores all knockback. |
| `toughness` | `4` | Armor toughness while braced. |
| `safeFall` | `4` | Extra blocks you can fall without damage while braced. |

### Slingshot Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slingshot Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A blink adds your running speed to the blink's length, and you keep that speed when you come out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxExtraBlocksByLevel` | `2, 3, 4` | Most blocks your running speed can add to a blink at levels 1, 2 and 3. |
| `blocksPerSpeed` | `12` | Blocks added for each block per tick of level speed you had before the blink. |
| `minSpeed` | `0.15` | Least level speed, in blocks per tick, that counts as running. |
| `maxCarriedSpeed` | `1.2` | Most level speed, in blocks per tick, kept after the blink. |

### Anchor Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anchor Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Anti-Levitation drops you with a mace in hand, the fall becomes a Meteor Cadence dive, and landing smashes the ground around you harder the farther you fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallCapByLevel` | `8, 12, 16` | Most blocks of fall the landing smash counts, at levels 1, 2 and 3. |
| `damagePerBlock` | `0.75` | Damage the landing smash deals for each block fallen. |
| `radius` | `3` | Reach of the landing smash around you, in blocks. |
| `minimumFall` | `2` | Shortest fall that smashes on landing, in blocks. |
| `gravityBoost` | `0.6` | Gravity multiplier bonus while diving. |
| `dragCut` | `0.4` | Air drag reduction while diving. |
| `acceleration` | `0.35` | Downward velocity added each tick while diving, in blocks per tick. |
| `terminalFallSpeed` | `3.5` | Fastest fall speed the dive itself produces, in blocks per tick. |

## Nether

Rift leading Nether makes the Infernal Voidwalker.

### Shortcut Through Hell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shortcut Through Hell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/1-shortcut-through-hell.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A Rift Gate channel you start in the Nether takes less time, and at the top level leaves no Blindness when you arrive.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.75, 0.6, 0.5` | Share of a Nether Rift Gate channel kept at levels 1, 2 and 3. |
| `noBlindnessLevel` | `3` | Level from which a Nether channel leaves no Blindness after arrival. |

### Lava Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your Void Magnet catches items about to burn in lava or fire near you and sends them to your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | How near the burning item must be, in blocks, at levels 1, 2 and 3. |

### Molten Rebound

Third slot. No cooldown.

An ender pearl that lands in lava bounces off it instead of being lost. Once its bounces are spent, you land on the nearest solid block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bouncesByLevel` | `1, 2, 3` | Lava bounces per pearl at levels 1, 2 and 3. |
| `minLift` | `0.6` | Least upward speed a pearl leaves the lava with. |
| `landingRadius` | `4` | How far from a final lava landing the nearest solid block is looked for, in blocks. |

## Pickaxes

Rift leading Pickaxes makes the Deep Voidwalker.

### Burrowing Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burrowing Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

An ender pearl that lands on stone bores a plug into it and you arrive inside. The stone goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Plug width across the struck face, in blocks, at levels 1, 2 and 3. |
| `depthByLevel` | `1, 2, 3` | Plug depth into a wall, or second floor dimension, in blocks, at levels 1, 2 and 3. |
| `heightByLevel` | `2, 2, 3` | Plug height on a wall, or depth into a floor or ceiling, in blocks, at levels 1, 2 and 3; at least 2 leaves room to stand. |

### Ore Taglock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

Sneak-hit an ore with a plain ender pearl to tag it. Throwing the pearl mines the ore with your pickaxe from afar and pulls its drops into your inventory, smelted when Autosmelt works for you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest a tagged ore can be when you throw the pearl, at levels 1, 2 and 3, in blocks. |

### Petrified Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Petrified Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Void Skin saves you, you also gain Stone Skin stacks for a short while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Stone Skin stacks granted at levels 1, 2 and 3; each is one Resistance level, at most 4. |
| `durationTicks` | `200` | How long the stacks last, in ticks. |

## Ranged

Rift leading Ranged makes the Far-Sighted Voidwalker.

### Quiver Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiver Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

While your Void Magnet is armed it also pulls your stuck and dropped arrows to you. Drawing a bow with no arrows on you takes some from your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 10, 16` | Arrow pull radius in blocks at levels 1, 2 and 3. |
| `maxArrowsPerPulse` | `16` | Most arrows one pulse pulls. |
| `arrowsFromEnderChest` | `16` | Arrows taken from the ender chest when you draw with none on you. |

### Blink Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

A blink while you draw a bow keeps the draw, and the arrow you loose within a second of landing locks on as a Heartseeker shot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lockRangeByLevel` | `12, 16, 20` | How far the arrow loosed after the blink can lock on at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `1000` | How long after the blink the loosed arrow still locks on, in milliseconds. |
| `seekTicks` | `60` | Longest the arrow steers toward its target, in ticks. |

### Banked Pearl

Third slot. No cooldown.

With Ricochet Bolt learned, thrown pearls rebound more times, and each bounce keeps its speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReboundsByLevel` | `1, 1, 2` | Rebounds added to a thrown pearl at levels 1, 2 and 3. |

## Seaborne

Rift leading Seaborne makes the Tidal Voidwalker.

### Deep Blink

First slot. No cooldown.

A blink underwater goes further and refills part of your air bar, and a pearl thrown underwater flies straight instead of sinking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceMultiplierByLevel` | `1.25, 1.5, 2` | Blink length multiplier underwater at levels 1, 2 and 3. |
| `bubblesByLevel` | `3, 5, 10` | Air bubbles refilled by an underwater blink at levels 1, 2 and 3; one bubble is 30 ticks of air. |
| `straightPearlTicks` | `60` | Longest time an underwater pearl keeps flying straight, in ticks. |

### Salvage Portkey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Portkey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and left-click the water with a Reliquary Portkey to bind the sunken chest or barrel you are looking at, then open it from the surface.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 128` | Farthest a sunken container can be bound from at levels 1, 2 and 3, in blocks; never above 128. |

### Surface Shift

Third slot. Cooldown: 90 s, 1 min, 45 s at levels 1, 2 and 3.

When your air runs out, you blink straight up to the nearest air above you instead of starting to drown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `90000, 60000, 45000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxRiseByLevel` | `8, 16, 24` | Most blocks searched upward for air at levels 1, 2 and 3. |

## Stealth

Rift leading Stealth makes the Silent Voidwalker.

### Ghost Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ghost Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 12 s, 8 s at levels 1, 2 and 3.

A Phase Step blink leaves a Phantom Decoy where you stood, with no Smoke Pellet, and the mobs hunting you turn on it while you land somewhere else.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `40, 60, 80` | How long the decoy stands at levels 1, 2 and 3, in ticks. |
| `aggroRadius` | `12` | Reach of the decoy's pull on mobs, in blocks. |

### Hushed Magnet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hushed Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While your Void Magnet is armed, a silent pulse reaching a little past it pulls nearby drops into your inventory without breaking Shadowmeld. From level 2, what you cannot carry goes into your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusRadiusByLevel` | `0, 2, 4` | Blocks added to your Void Magnet's radius at levels 1, 2 and 3. |
| `enderOverflowLevel` | `2` | Level from which drops you cannot carry go into your ender chest. |
| `maxDropsPerPulse` | `16` | Most drops one pulse pulls. |

### Void Fade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Void Skin blinks you away from a killing hit, you land in Shadowmeld, invisible and untargeted. Striking ends it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fadeTicksByLevel` | `40, 60, 80` | How long you stay melded after a save, in ticks, at levels 1, 2 and 3. |

## Swords

Rift leading Swords makes the Bladed Voidwalker.

### Through Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Through Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A blink that passes through creatures cuts each one with your held sword and starts a bleed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of your sword's damage each cut deals at levels 1, 2 and 3. |
| `sweepWidth` | `0.6` | How far from the blink's line a creature is still cut, in blocks, beyond its own width. |
| `maxTargets` | `8` | Most creatures one blink cuts. |
| `bleedMillis` | `3000` | How long each bleed lasts, in milliseconds. |
| `bleedDamage` | `0.5` | Damage each bleed pulse deals, every quarter second. |

### Parting Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Parting Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Void Skin's escape blink leaves an after image where you stood, and it cuts the attacker once with your sword.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of your sword's attack damage the cut deals, at levels 1, 2 and 3. |
| `reach` | `8` | Farthest the attacker can be from where you stood for the cut to reach, in blocks. |

### Bleeding Pull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While your Void Magnet is armed, each pulse drags the creatures your sword has bled a step toward you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepByLevel` | `1, 1.5, 2` | Blocks a bleeding creature is dragged per pulse at levels 1, 2 and 3. |
| `reach` | `16` | Farthest a bleeding creature can be, in blocks, and still be dragged. |
| `closest` | `1.5` | Closest a creature is dragged to you, in blocks. |

## Taming

Rift leading Taming makes the Wild Voidwalker.

### Pack Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A thrown ender pearl or a Rift Blink brings your nearest pets along, landing beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 1, 2` | Most pets brought along at levels 1, 2 and 3. |
| `reachByLevel` | `8, 10, 12` | Blocks from where you left within which a pet is brought, at levels 1, 2 and 3. |
| `alreadyNearBlocks` | `4` | Blocks from your arrival within which a pet already counts as beside you and stays put. |

### Void Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/2-void-rations.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak right-click one of your hurt pets with an empty hand and Inflated Pocket Dimension pulls a food it likes out of your ender chest and feeds it, healing it as Tame Regeneration does.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health one bite heals at levels 1, 2 and 3. |

### Pet Anchor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Void Skin blinks you to safety, you land beside your nearest pet instead of a random safe spot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Farthest a pet can be from where you were hit, in blocks, at levels 1, 2 and 3. |

## TragOul

Rift leading TragOul makes the Sanguine Voidwalker.

### Servant Gate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Servant Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

When you Rift Blink or land an ender pearl, your Skeletal Servants nearby come with you and arrive around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 2, 3` | Most servants brought along at levels 1, 2 and 3. |
| `reachByLevel` | `8, 16, 24` | Blocks from where you left within which a servant is brought, at levels 1, 2 and 3. |

### Void Ossuary

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Ossuary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s.

With no bones in your inventory, Marrow Armor reaches into your ender chest for one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of Marrow Armor's usual absorbed part a bone from the ender chest absorbs, at levels 1, 2 and 3. |
| `minDamage` | `2` | Smallest hit, after armor, that spends a bone from the ender chest. |

### Banked Globes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Globes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Bone Harvest globes you leave behind are not lost. After a short while they go to your ender chest; right-click a banked globe to take its buff.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankAfterMillisByLevel` | `5000, 4000, 3000` | Milliseconds a globe lies uncollected before it goes to the ender chest, at levels 1, 2 and 3. |

## Unarmed

Rift leading Unarmed makes the Iron-Fisted Voidwalker.

### Blink Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

A blink toward a mob close by ends right behind it, and your next punch within a second counts as a Sucker Punch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `4, 5, 6` | How near a mob must be to pull the blink behind it at levels 1, 2 and 3, in blocks. |
| `punchBonusByLevel` | `0.4, 0.55, 0.75` | Extra punch damage, as a share of your fist damage, for the punch after the blink at levels 1, 2 and 3. |
| `punchWindowMillis` | `1000` | How long after the blink the punch still counts, in milliseconds. |
| `minFacing` | `0.7` | How squarely you must face a mob for the blink to target it, from -1 to 1. |

### Phase Dodge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

With empty hands, a melee hit can pass through you as you phase a step aside.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance a melee hit passes through you at levels 1, 2 and 3, from 0 to 1. |
| `stepBlocks` | `1.5` | How far the dodge moves you to the side, in blocks. |

### Knuckle Stash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Stash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/3-knuckle-stash.ef8820c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Drops from mobs you kill with bare hands go straight into your ender chest, as your Void Magnet would send them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `4, 8, 16` | Most items one kill sends to the ender chest at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Rift's Fuel takes 1 ender pearl. The settings are in `adaptations/adapt/rift/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `pearls` | `1` | Ender pearls taken per use. |

## See also

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Rift upgrades](/adapt/upgrades/rift). Skill: [Rift](/adapt/27-skill-rift).
