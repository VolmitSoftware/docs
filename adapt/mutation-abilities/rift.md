---
title: "Mutation Abilities - Rift"
description: "The abilities of every mutation Rift leads"
published: true
date: 2026-12-15T22:15:53.865Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Ranged](/adapt/mutation-abilities/ranged) · [All mutations](/adapt/mutation-abilities) · [Seaborne →](/adapt/mutation-abilities/seaborne)

Choose a partner below to see the three abilities you get when **Rift** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/rift/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/rift/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Rift leading Agility makes the **Fleet Voidwalker**. [Swap lead to Agility](/adapt/mutation-abilities/agility#rift)

[← Previous](/adapt/mutation-abilities/ranged#unarmed "Iron-Fisted Marksman") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#architect "Stonewrought Voidwalker")

### Running Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink.8fc4c7741f1f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Phase Step blink (double jump to teleport where you look) keeps a share of your running speed, so you land still moving the way you blinked. If you land in midair, your Skyrunner charges (each pays for a midair jump, wall jump or air dash) refill.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptSpeedByLevel` | `0.5, 0.75, 1` | Share of your level run speed kept through the blink at levels 1, 2 and 3. |
| `minSpeed` | `0.1` | Least kept speed, in blocks per tick, worth carrying; slower runs keep the blink's own push. |

### Gate Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gate Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-gate-sprint.524185d8b697-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: if you have been sprinting without a break for a few seconds when you start a Rift Gate channel (the wait, blind and floating, before a recall gate teleports you), the channel is shorter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.75, 0.6, 0.45` | Share of the Rift Gate channel kept at levels 1, 2 and 3. |
| `windUpMillis` | `3000` | Unbroken sprint that counts as full Wind Up, in milliseconds. |

### Void Kip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Kip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-void-kip.6284fb9dd84e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: after Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot), your next jump within a few seconds launches you forward the way you face, with a burst of speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchMultiplierByLevel` | `1.2, 1.5, 2` | Kip-Up launch strength multiplier at levels 1, 2 and 3. |
| `windowMillisByLevel` | `2000, 3000, 4000` | Time after a save in which a jump launches you, in milliseconds, at levels 1, 2 and 3. |
| `launchSpeed` | `0.5` | Horizontal speed of a plain Kip-Up launch before the multiplier. |
| `speedBurstTicks` | `40` | How long the Kip-Up speed burst lasts after the launch, in ticks. |

## Architect {#architect .pt-4 .pt-md-0}

Rift leading Architect makes the **Stonewrought Voidwalker**. [Swap lead to Architect](/adapt/mutation-abilities/architect#rift)

[← Previous](/adapt/mutation-abilities/rift#agility "Fleet Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#axes "Cleaving Voidwalker")

### Landing Pad

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Landing Pad" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-landing-pad.cf73ac67b9f5-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s, 5 s, 0 s at levels 1, 2 and 3.

Passive: when an ender pearl lands you with open air or lava under your feet, a tinted glass floor appears beneath you for a few seconds and stops your fall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 5000, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 3, 3` | Width of the floor in blocks at levels 1, 2 and 3; odd numbers center it on you. |
| `floorMillis` | `5000` | How long the floor stands, in milliseconds. |
| `dropDepth` | `3` | Blocks of open air under you that count as a drop. |

### Conduit Supply

<div class="adapt-demo">
<video aria-label="First-person demonstration of Conduit Supply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-conduit-supply.96679a2b4cc6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: the Rift Conduit container (one you linked to another with an ender pearl) you last closed becomes your home supply. When you place the last block of a stack and nothing on you refills it, a matching stack comes from that container, from anywhere in its world. Needs Master Builder.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `budgetMultiplierByLevel` | `1.5, 2, 3` | Refills from the linked container per minute, as a multiple of Supply Line's own budget, at levels 1, 2 and 3. |

### Panic Room

<div class="adapt-demo">
<video aria-label="First-person demonstration of Panic Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-panic-room.920dc4e7e570-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot), tinted glass walls you in where you land for a few seconds, then breaks away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `60, 80, 100` | How long the glass box stands, in ticks, at levels 1, 2 and 3. |

## Axes {#axes .pt-4 .pt-md-0}

Rift leading Axes makes the **Cleaving Voidwalker**. [Swap lead to Axes](/adapt/mutation-abilities/axes#rift)

[← Previous](/adapt/mutation-abilities/rift#architect "Stonewrought Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#blocking "Shielded Voidwalker")

### Splitting Arrival

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Splitting Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival.8ddf7e00c20c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl with an axe in your main hand, you smash the ground on arrival. Targets around you take damage, less at the edge, are launched, and have their armor shredded (armor points removed) for a few seconds.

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
<video aria-label="First-person demonstration of Axe Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-axe-anchor.327934aba037-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: if you Phase Step blink (double jump to teleport where you look) while your Worldsplitter axe (left-click the air with an axe to throw it) is still flying nearby, you land where the axe is and it returns to your hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 16, 20` | How near your thrown axe must be for the blink to go to it at levels 1, 2 and 3, in blocks. |

### Tree Taglock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tree Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-tree-taglock.3fb2bb0c4570-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and left-click a log while holding a plain ender pearl to tag that tree with the pearl. Right-click the tagged pearl later to use it up and fell the tree's logs from afar, up to a cap, straight into your inventory. Leaves are left standing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxLogsByLevel` | `32, 64, 96` | Most logs one throw fells, at levels 1, 2 and 3. |
| `range` | `48` | Farthest the tagged log can be when you throw the pearl, in blocks. |
| `radius` | `7` | Log search radius around the tagged log and the trunk top, in blocks. |
| `trunkHeight` | `32` | Tallest trunk followed up from the tagged log, in blocks. |

## Blocking {#blocking .pt-4 .pt-md-0}

Rift leading Blocking makes the **Shielded Voidwalker**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#rift)

[← Previous](/adapt/mutation-abilities/rift#axes "Cleaving Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#brewing "Distilled Voidwalker")

### Blink Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark.fd022c91a1db-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: for a moment after each Phase Step blink (double jump to teleport where you look), hits from mobs and players cannot hurt you, and projectiles that hit you fly back at whoever shot them with a share of their damage. No shield is needed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `guardMillisByLevel` | `500, 750, 1000` | How long you block after a blink at levels 1, 2 and 3, in milliseconds. |
| `sentBackByLevel` | `0.5, 0.75, 1` | Share of a projectile's damage it deals when it hits its shooter, at levels 1, 2 and 3. |
| `returnSpeedFactor` | `0.9` | Speed of a sent back projectile as a share of its incoming speed. |

### Shield Locker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Locker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-shield-locker.846cfe013c07-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 40 s, 20 s at levels 1, 2 and 3.

Passive: when a shield you hold breaks, the next shield in your ender chest moves into your off hand, as long as that hand is empty.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 40000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Arrow Hoard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrow Hoard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-arrow-hoard.c2d492b0df7e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: arrows your raised shield blocks are moved into your ender chest once they come to rest near you, sneaking or not. At higher levels blocked tridents are taken too. Arrows that could not be picked up, such as Infinity arrows, are left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 6, 8` | Blocks from you a stopped projectile may rest and still be pulled, at levels 1, 2 and 3. |
| `tridentLevel` | `3` | Level from which stopped tridents are pulled too. |
| `settleTicks` | `10` | Ticks a stopped projectile gets to bounce and settle before it is pulled. |

## Brewing {#brewing .pt-4 .pt-md-0}

Rift leading Brewing makes the **Distilled Voidwalker**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#rift)

[← Previous](/adapt/mutation-abilities/rift#blocking "Shielded Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#chronos "Timeless Voidwalker")

### Arrival Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrival Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-arrival-splash.326a5f72d810-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Passive: when an ender pearl lands you while you hold a potion in your off hand, one potion breaks over your arrival. Its helpful effects go to you, players near you and your pets, and its harmful effects go to the other mobs around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Splash radius in blocks at levels 1, 2 and 3. |

### Void Refill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Refill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-void-refill.b5fe2fe6574e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Passive: when a potion effect on you runs out, a drinkable potion with that effect is drunk straight from your ender chest, giving you all of its effects again. The empty bottle stays in your ender chest. Splash and lingering potions are never used.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

### Rebound Splash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rebound Splash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-rebound-splash.da95a7048e39-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: splash and lingering potions you throw bounce off walls instead of breaking, then break on the next thing they hit, letting you bank one past a corner. Floors and ceilings break them as usual.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reboundsByLevel` | `1, 1, 2` | Walls a thrown potion rebounds off before it breaks, at levels 1, 2 and 3. |

## Chronos {#chronos .pt-4 .pt-md-0}

Rift leading Chronos makes the **Timeless Voidwalker**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#rift)

[← Previous](/adapt/mutation-abilities/rift#brewing "Distilled Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#crafting "Forged Voidwalker")

### Blink Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake.4270e4ba3b05-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: each Phase Step blink (double jump to teleport where you look) or ender pearl landing leaves a stasis field where you stood. The field is a sphere where mobs slow to a crawl and cannot jump, and projectiles hang still in the air, for a moment. It never slows players or your pets.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bubbleMillisByLevel` | `3000, 4000, 6000` | How long the bubble lasts at levels 1, 2 and 3, in milliseconds. |
| `radius` | `6` | Radius of the bubble in blocks. |
| `slownessAmplifier` | `5` | Slowness amplifier on mobs inside the bubble. |
| `jumpLockAmplifier` | `-6` | Jump lock on mobs inside the bubble, from 0 (none) to -6 (no jumping). |

### Quick Gate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quick Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-quick-gate.b412437ee550-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your Rift Gate channel (the wait, blind and floating, before a recall gate teleports you to its bound spot) is shorter, so you stand exposed for less time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.75, 0.6, 0.5` | Share of the Rift Gate channel kept at levels 1, 2 and 3. |

### Frozen Arrival

<div class="adapt-demo">
<video aria-label="First-person demonstration of Frozen Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-frozen-arrival.4bd098d0a83c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mob you send with Ender Taglock (sneak and hit it holding an ender pearl, then throw that pearl to teleport the mob where it lands) arrives rooted (stopped in place) and cannot hurt anyone until the hold ends.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `20, 40, 60` | How long the mob is held after it arrives, at levels 1, 2 and 3, in ticks. |
| `arrivalWaitTicks` | `60` | Longest the hold waits for the taglocked mob to arrive after the pearl lands, in ticks. |

## Crafting {#crafting .pt-4 .pt-md-0}

Rift leading Crafting makes the **Forged Voidwalker**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#rift)

[← Previous](/adapt/mutation-abilities/rift#chronos "Timeless Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#discovery "Wayfaring Voidwalker")

### Void Compactor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor.fbd8b717e030-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 30 s, 10 s at levels 1, 2 and 3.

Passive: Pocket Realm's magnet pulls nearby drops into your ender chest. While you sneak with it, any ingot, raw ore, coal, redstone, lapis, glowstone dust, diamond or emerald your ender chest holds enough of is pressed into blocks there. Blocks that do not fit go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 30000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `threshold` | `64` | Units of one material the ender chest must hold before a pass compacts it. |

### Conduit Crafter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Conduit Crafter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/2-conduit-crafter.0dce07209fdd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: crafters touching one of your Rift Conduit containers (two containers linked with an ender pearl) learn the recipe they first craft with redstone. When you close the other container, they craft from what it sent over and the results come back to the container you closed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `craftsPerSecondByLevel` | `1, 2, 3` | Crafts each linked crafter makes per second at levels 1, 2 and 3. |
| `craftersByLevel` | `1, 2, 3` | Crafters touching the far container that work at levels 1, 2 and 3. |
| `maxRounds` | `64` | Most one-second rounds of crafting after one delivery. |

### Void Return

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/3-void-return.3b96cbde478b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a tool, weapon or piece of armor breaks, a share of the main material it was crafted from (the iron of an iron pickaxe, say) goes into your ender chest. What does not fit goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.25, 0.4, 0.5` | Share of the main crafting material returned at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Rift leading Discovery makes the **Wayfaring Voidwalker**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#rift)

[← Previous](/adapt/mutation-abilities/rift#crafting "Forged Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#enchanting "Runic Voidwalker")

### Waystones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Waystones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/1-waystones.eb0aad6525f0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Right-click a structure in your Explorer's Atlas (Omniscience's list of your finds) to make it a waystone: a Rift Anchor with no block, which you travel to from Pocket Realm's anchor menu like any anchor, paying its ender pearl and channel. Waystones count against your anchor cap.

| Key | Default | What it does |
|---|---|---|
| `waystonesBase` | `0` | Waystones a player may set, before adding the level; they also count against the Rift Anchor cap. |

### Tagged Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tagged Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-tagged-study.b2889b93d217-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you tag a mob with Ender Taglock (sneak and hit it holding an ender pearl), its Insight readout (health and other details) shows on your action bar, and it glows for you alone, through walls, for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `outlineTicksByLevel` | `200, 400, 600` | How long the tagged creature stays outlined, at levels 1, 2 and 3, in ticks. |

### Ruin Magnet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ruin Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-ruin-magnet.756d055e42c1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak with Pocket Realm's magnet (it pulls nearby drops into your ender chest) inside a structure such as a village, temple or stronghold, it reaches farther. Only structure types Explorer's Luck has recorded you entering count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusRadiusByLevel` | `2, 4, 6` | Blocks added to your Void Magnet's radius at levels 1, 2 and 3. |
| `maxDropsPerPulse` | `16` | Most drops one pulse pulls. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Rift leading Enchanting makes the **Runic Voidwalker**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#rift)

[← Previous](/adapt/mutation-abilities/rift#discovery "Wayfaring Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#excavation "Earthen Voidwalker")

### Lapis Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lapis Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/1-lapis-rift.a0bc75a72973-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you put an item in an enchanting table, lapis from your ender chest tops up the table's lapis slot, more at higher levels. Lapis left in the table goes to your inventory when you close it, as usual. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisByLevel` | `1, 2, 3` | Lapis the table is topped up to at levels 1, 2 and 3. 3 covers every offer. |

### Orb Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift.8727b4f61191-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl, experience orbs near where you left are moved to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 9, 12` | Blocks from where you left within which orbs come along, at levels 1, 2 and 3. |
| `maxOrbs` | `32` | Most orb entities moved by one teleport, at most 32. |

### Void Grind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind.a4f159593592-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you sneak with Pocket Realm's magnet (it pulls nearby drops into your ender chest), enchanted tools, weapons and armor that drop within its reach are destroyed for experience, a share of what a grindstone gives. Your Soulforged linked item, thrown gear and gear near a recent player death are spared.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the grindstone's experience paid at levels 1, 2 and 3. |
| `deathDropGuardMillis` | `300000` | Milliseconds after a player dies during which gear near the death spot is never ground. |
| `deathDropRadius` | `8` | Blocks from a recent player death within which gear is never ground. |

## Excavation {#excavation .pt-4 .pt-md-0}

Rift leading Excavation makes the **Earthen Voidwalker**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#rift)

[← Previous](/adapt/mutation-abilities/rift#enchanting "Runic Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#golemancy "Clockwork Voidwalker")

### Crater Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crater Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing.c5d7f5ea1d92-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Passive: when an ender pearl lands you on soft ground (dirt, sand, gravel, clay, mud or snow), the ground under you is blown out and drops as items, and clods of it strike the nearest mobs, or players where PvP is allowed, for damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Width of the hollow in blocks at levels 1, 2 and 3. |
| `clodsByLevel` | `2, 4, 6` | Clods thrown at levels 1, 2 and 3, shared among the nearest mobs. |
| `clodDamage` | `3` | Damage of one clod; the clods that hit one mob land as one hit. |
| `clodRange` | `8` | Blocks from the hollow within which mobs are hit. |

### Blink Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow.e54061d1b041-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when you Phase Step blink (double jump to teleport where you look) while looking steeply down and land on dirt, sand, gravel or other shovel ground, a shaft is dug straight down from there and you drop to its bottom.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `3, 5, 7` | Blocks the shaft digs down at levels 1, 2 and 3. |
| `minDownwardAim` | `0.5` | How steeply down you must look for the blink to dig, as the downward part of your aim from 0 to 1. |
| `safeFloorMargin` | `16` | Blocks above the bottom of the world the shaft always stops at. |

### Earthbound Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthbound Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl.9e7e0e64dae6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when an ender pearl lands you on soft ground (dirt, grass, sand, gravel, clay, mud, soul sand or snow), the landing hurts you less.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.5, 0.75, 1` | Share of ender pearl damage taken away at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Rift leading Golemancy makes the **Clockwork Voidwalker**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#rift)

[← Previous](/adapt/mutation-abilities/rift#excavation "Earthen Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#herbalism "Verdant Voidwalker")

### Retinue Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Retinue Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift.7789272771f2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look), land an ender pearl, or travel by Rift Gate or a Rift Anchor, your nearest golems set to follow you come along and arrive beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Most golems brought along at levels 1, 2 and 3. |
| `reachByLevel` | `8, 12, 16` | Blocks from where you left within which a following golem is brought, at levels 1, 2 and 3. |

### Taglock Swap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Taglock Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap.4db9377ccec6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak and hit one of your own golems while holding a plain ender pearl to tag it with the pearl. Right-click the tagged pearl later to use it up and swap places with that golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest the golem can be when you throw the pearl, at levels 1, 2 and 3, in blocks. |

### Remote Cargo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remote Cargo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/3-remote-cargo.59a0b2796b4d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click one of your golems with a Reliquary Portkey (Remote Access's key for opening a container from anywhere) to bind it to that golem. Right-click the Portkey anywhere in the golem's world to open what it carries and take items out. Items you put in come back to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemsByLevel` | `1, 2, 3` | Golems you can keep bound at levels 1, 2 and 3; binding another forgets the oldest. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Rift leading Herbalism makes the **Verdant Voidwalker**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#rift)

[← Previous](/adapt/mutation-abilities/rift#golemancy "Clockwork Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#hunter "Feral Voidwalker")

### Chorus Orchard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Orchard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/1-chorus-orchard.02f959d19ace-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: harvesting a ripe crop grows the chorus flowers near it one step each, a few flowers per harvest. Eating chorus fruit teleports you to the spot you look at, within range, instead of a random spot.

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
<video aria-label="First-person demonstration of Seed Supply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply.ae28780d33d0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a stack of seeds in your hotbar runs out, the same seeds come from your ender chest into that slot, so Wildgrowth's sowing keeps going. Needs Wildgrowth and Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seedsByLevel` | `16, 32, 64` | Most seeds one refill takes from the ender chest at levels 1, 2 and 3. |

### Chorus Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape.eb7126b8c3cb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a hit would kill you and you carry no plain ender pearl, Voidborn can spend chorus fruit instead to save you (teleport you to a safe spot). Each save uses some chorus fruit, fewer at higher levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fruitByLevel` | `3, 2, 1` | Chorus fruit spent in place of one ender pearl, at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

Rift leading Hunter makes the **Feral Voidwalker**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#rift)

[← Previous](/adapt/mutation-abilities/rift#herbalism "Verdant Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#kinetics "Kinetic Voidwalker")

### Predator Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Predator Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink.b3a76880b7dc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your first melee hit soon after a Phase Step blink (double jump to teleport where you look) starts Apex Predator's stacks (bonus damage for hitting one target again and again) partway up. From level 2 that hit also leaves a Stalker's Trail blood trail, seen only by you, on a mob whatever its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rampShareByLevel` | `0.5, 0.75, 1` | Share of the Apex Predator ramp the first hit after a blink starts at, at levels 1, 2 and 3. |
| `windowMillis` | `2000` | How long after a blink the first hit still counts, in milliseconds. |
| `trailLevel` | `2` | Level from which that hit also starts a Blood Trail whatever the target's health. |
| `maxTrails` | `64` | Most trails a hunter's Stalker's Trail keeps when this ability adds one. |

### Trail Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl.8e25192bda23-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Passive: while one of your Stalker's Trail blood trails shows (a trail only you see, left by a badly wounded mob), an ender pearl you land teleports you next to that mob instead of where the pearl fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 48` | Farthest the trail's newest point can be from where you threw, in blocks, at levels 1, 2 and 3. |

### Cornered Void

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Void" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void.85f907e45532-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot), you get Hunter's Regeneration, Speed and Resistance at once for a few seconds, each at the level your Hunter skill gives it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `strengthByLevel` | `0.5, 0.75, 1` | Share of the reactions' usual time they last, at levels 1, 2 and 3. |
| `reactionTicks` | `60` | How long each reaction lasts at full strength, in ticks. |
| `maxAmplifier` | `2` | Highest effect amplifier a reaction gives, whatever its level. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Rift leading Kinetics makes the **Kinetic Voidwalker**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#rift)

[← Previous](/adapt/mutation-abilities/rift#hunter "Feral Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#nether "Infernal Voidwalker")

### Arrival Shock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Arrival Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock.ec262763ff0b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3.

Passive: when an ender pearl lands you, mobs, and players where PvP is allowed, around you are thrown back. For a few seconds after, you resist knockback, gain armor toughness and can fall a few blocks farther without damage.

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
<video aria-label="First-person demonstration of Slingshot Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink.aec1e7ba31aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) while running, the blink reaches farther the faster you were moving, up to a cap, and you land still carrying that speed in the blink's direction.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxExtraBlocksByLevel` | `2, 3, 4` | Most blocks your running speed can add to a blink at levels 1, 2 and 3. |
| `blocksPerSpeed` | `12` | Blocks added for each block per tick of level speed you had before the blink. |
| `minSpeed` | `0.15` | Least level speed, in blocks per tick, that counts as running. |
| `maxCarriedSpeed` | `1.2` | Most level speed, in blocks per tick, kept after the blink. |

### Anchor Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Anchor Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift.e23d1942be79-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you end Levitation with Voidborn (sneak while levitating) while holding a mace in midair, you dive down fast. On landing, mobs and players around you take damage that grows with how far you fell, up to a cap.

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

## Nether {#nether .pt-4 .pt-md-0}

Rift leading Nether makes the **Infernal Voidwalker**. [Swap lead to Nether](/adapt/mutation-abilities/nether#rift)

[← Previous](/adapt/mutation-abilities/rift#kinetics "Kinetic Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#pickaxes "Deep Voidwalker")

### Shortcut Through Hell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shortcut Through Hell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/1-shortcut-through-hell.548b72776476-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Rift Gate channel (the wait, blind and floating, before a recall gate teleports you) is shorter, and at the top level you arrive with no Blindness.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.75, 0.6, 0.5` | Share of a Rift Gate channel kept at levels 1, 2 and 3. |
| `noBlindnessLevel` | `3` | Level from which a channel leaves no Blindness after arrival. |

### Lava Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch.469a45463a61-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an item on the ground near you that lava or fire starts to burn goes into your ender chest instead, if there is room. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | How near the burning item must be, in blocks, at levels 1, 2 and 3. |

### Molten Rebound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Molten Rebound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound.3950a801858e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: an ender pearl you throw that lands in lava bounces back up off the surface instead of being lost. Once its bounces are used, its next lava landing sets you down on the nearest safe block nearby.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bouncesByLevel` | `1, 2, 3` | Lava bounces per pearl at levels 1, 2 and 3. |
| `minLift` | `0.6` | Least upward speed a pearl leaves the lava with. |
| `landingRadius` | `4` | How far from a final lava landing the nearest solid block is looked for, in blocks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Rift leading Pickaxes makes the **Deep Voidwalker**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#rift)

[← Previous](/adapt/mutation-abilities/rift#nether "Infernal Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#ranged "Far-Sighted Voidwalker")

### Burrowing Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burrowing Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl.e926750365bb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when an ender pearl you throw hits stone, cobblestone, deepslate, tuff, andesite, diorite, granite or calcite, it bores a hole into that rock and you arrive inside. The mined rock goes into your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 3` | Plug width across the struck face, in blocks, at levels 1, 2 and 3. |
| `depthByLevel` | `1, 2, 3` | Plug depth into a wall, or second floor dimension, in blocks, at levels 1, 2 and 3. |
| `heightByLevel` | `2, 2, 3` | Plug height on a wall, or depth into a floor or ceiling, in blocks, at levels 1, 2 and 3; at least 2 leaves room to stand. |

### Ore Taglock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock.017d5e4675fc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

Sneak and left-click an ore while holding a plain ender pearl to tag that ore with the pearl. Right-click the tagged pearl later to use it up and mine the ore from afar with a pickaxe from your off hand or hotbar. The drops go to your inventory, smelted when you hold Motherlode.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest a tagged ore can be when you throw the pearl, at levels 1, 2 and 3, in blocks. |

### Petrified Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Petrified Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape.ce398fa276f1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot), you also gain Resistance for a few seconds, stronger at higher levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `2, 3, 4` | Stone Skin stacks granted at levels 1, 2 and 3; each is one Resistance level, at most 4. |
| `durationTicks` | `200` | How long the stacks last, in ticks. |

## Ranged {#ranged .pt-4 .pt-md-0}

Rift leading Ranged makes the **Far-Sighted Voidwalker**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#rift)

[← Previous](/adapt/mutation-abilities/rift#pickaxes "Deep Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#seaborne "Tidal Voidwalker")

### Quiver Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiver Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift.d36151131304-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak with Pocket Realm's magnet (it pulls nearby drops into your ender chest), your arrows stuck in blocks and dropped arrows near you fly into your inventory. Right-click a bow or crossbow with no arrows on you to take a handful from your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 10, 16` | Arrow pull radius in blocks at levels 1, 2 and 3. |
| `maxArrowsPerPulse` | `16` | Most arrows one pulse pulls. |
| `arrowsFromEnderChest` | `16` | Arrows taken from the ender chest when you draw with none on you. |

### Blink Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw.bbe6fe60243f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: if you Phase Step blink (double jump to teleport where you look) while drawing a bow, the arrow you loose right after landing homes in on the mob or player in your sights. It does nothing while you hold Trueflight, which steers your shots itself.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lockRangeByLevel` | `12, 16, 20` | How far the arrow loosed after the blink can lock on at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `1000` | How long after the blink the loosed arrow still locks on, in milliseconds. |
| `seekTicks` | `60` | Longest the arrow steers toward its target, in ticks. |

### Banked Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl.5db71830da94-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: ender pearls you throw bounce off blocks a few more times, after Phase Step's own bounce, before they land you, and each bounce keeps the pearl's speed. Needs Trueflight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReboundsByLevel` | `1, 1, 2` | Rebounds added to a thrown pearl at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Rift leading Seaborne makes the **Tidal Voidwalker**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#rift)

[← Previous](/adapt/mutation-abilities/rift#ranged "Far-Sighted Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#stealth "Silent Voidwalker")

### Deep Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink.668c483cfa67-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Phase Step blink (double jump to teleport where you look) that you start in water reaches farther and refills part of your air. Ender pearls you throw in water fly straight instead of sinking until they leave the water.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceMultiplierByLevel` | `1.25, 1.5, 2` | Blink length multiplier underwater at levels 1, 2 and 3. |
| `bubblesByLevel` | `3, 5, 10` | Air bubbles refilled by an underwater blink at levels 1, 2 and 3; one bubble is 30 ticks of air. |
| `straightPearlTicks` | `60` | Longest time an underwater pearl keeps flying straight, in ticks. |

### Salvage Portkey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Portkey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey.be277fae21f9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and left-click the air with a Reliquary Portkey (Remote Access's key for opening a bound container from anywhere) to bind the underwater chest or barrel you are looking at, from far beyond normal reach. Right-click the Portkey to open it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 128` | Farthest a sunken container can be bound from at levels 1, 2 and 3, in blocks; never above 128. |

### Surface Shift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surface Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift.1086a521b6c8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 90 s, 1 min, 45 s at levels 1, 2 and 3.

Passive: when you start to drown, you teleport straight up to the nearest open air above you instead of taking the damage. It fails when no such spot lies within reach above you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `90000, 60000, 45000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxRiseByLevel` | `8, 16, 24` | Most blocks searched upward for air at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Rift leading Stealth makes the **Silent Voidwalker**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#rift)

[← Previous](/adapt/mutation-abilities/rift#seaborne "Tidal Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#swords "Bladed Voidwalker")

### Ghost Wake

<div class="adapt-demo">
<video aria-label="Third-person demonstration of Ghost Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake.cc7317bb6267-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 16 s, 12 s, 8 s at levels 1, 2 and 3.

Double jump to blink with Phase Step. A double appears where you took off and draws nearby mobs away from your landing spot. The blink uses no Smoke Pellet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 12000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `decoyTicksByLevel` | `40, 60, 80` | How long the decoy stands at levels 1, 2 and 3, in ticks. |
| `aggroRadius` | `12` | Reach of the decoy's pull on mobs, in blocks. |

### Hushed Magnet

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hushed Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet.5b8989dec4e7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you sneak with Pocket Realm's magnet (it pulls nearby drops into your ender chest), a second pull with no sound or particles draws nearby drops into your inventory, reaching farther at higher levels. From level 2, what you cannot carry goes into your ender chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusRadiusByLevel` | `0, 2, 4` | Blocks added to your Void Magnet's radius at levels 1, 2 and 3. |
| `enderOverflowLevel` | `2` | Level from which drops you cannot carry go into your ender chest. |
| `maxDropsPerPulse` | `16` | Most drops one pulse pulls. |

### Void Fade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade.eae771de6c91-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot), you turn invisible for a few seconds and mobs cannot target you. Hitting anything ends it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fadeTicksByLevel` | `40, 60, 80` | How long you stay melded after a save, in ticks, at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Rift leading Swords makes the **Bladed Voidwalker**. [Swap lead to Swords](/adapt/mutation-abilities/swords#rift)

[← Previous](/adapt/mutation-abilities/rift#stealth "Silent Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#taming "Wild Voidwalker")

### Through Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Through Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut.c9a50df33495-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: a Phase Step blink is a double jump to teleport where you look. When you blink with a sword in your main hand, each mob, or player where PvP is allowed, along the path takes a share of your sword's damage. Each also starts to bleed (small damage over a few seconds).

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
<video aria-label="First-person demonstration of Parting Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut.c487d6803f86-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot) while you hold a sword, the attacker takes a cut for a share of your attack damage, if it was near where you stood.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageShareByLevel` | `0.5, 0.75, 1` | Share of your sword's attack damage the cut deals, at levels 1, 2 and 3. |
| `reach` | `8` | Farthest the attacker can be from where you stood for the cut to reach, in blocks. |

### Bleeding Pull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull.e2d4008a771f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mob you hit with a sword while it has Witherblade's Wither (your sword hits give Wither and a bleed) is marked. While you sneak with Pocket Realm's magnet, each marked mob that still has Wither is dragged a step toward you every second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepByLevel` | `1, 1.5, 2` | Blocks a bleeding creature is dragged per pulse at levels 1, 2 and 3. |
| `reach` | `16` | Farthest a bleeding creature can be, in blocks, and still be dragged. |
| `closest` | `1.5` | Closest a creature is dragged to you, in blocks. |

## Taming {#taming .pt-4 .pt-md-0}

Rift leading Taming makes the **Wild Voidwalker**. [Swap lead to Taming](/adapt/mutation-abilities/taming#rift)

[← Previous](/adapt/mutation-abilities/rift#swords "Bladed Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#tragoul "Sanguine Voidwalker")

### Pack Step

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step.54e1579ba78d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl, your nearest pets from where you left come with you and arrive beside you. Pets told to sit stay behind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 1, 2` | Most pets brought along at levels 1, 2 and 3. |
| `reachByLevel` | `8, 10, 12` | Blocks from where you left within which a pet is brought, at levels 1, 2 and 3. |
| `alreadyNearBlocks` | `4` | Blocks from your arrival within which a pet already counts as beside you and stays put. |

### Void Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/2-void-rations.72cadb15b553-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click one of your hurt pets with an empty hand to feed it a food it likes from your ender chest, which heals it. Wolves take meat, cats and ocelots fish, horses and llamas wheat, apples or hay, camels cactus and foxes berries. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health one bite heals at levels 1, 2 and 3. |

### Pet Anchor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor.ca0f028adbf2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Voidborn saves you from a killing hit (an ender pearl teleports you to a safe spot), you land beside your nearest pet instead, if one is close enough.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Farthest a pet can be from where you were hit, in blocks, at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Rift leading TragOul makes the **Sanguine Voidwalker**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#rift)

[← Previous](/adapt/mutation-abilities/rift#taming "Wild Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/rift#unarmed "Iron-Fisted Voidwalker")

### Servant Gate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Servant Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate.722c035f6690-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you Phase Step blink (double jump to teleport where you look) or land an ender pearl, your nearest skeleton servants (raised by Skeletal Servant or Deathless) from where you left come along and arrive around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `servantsByLevel` | `1, 2, 3` | Most servants brought along at levels 1, 2 and 3. |
| `reachByLevel` | `8, 16, 24` | Blocks from where you left within which a servant is brought, at levels 1, 2 and 3. |

### Void Ossuary

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void Ossuary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary.d320098c63e0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s.

Passive: when a hit lands and you carry no bones, Deathless spends a bone from your ender chest to absorb part of it, as it would a bone from your inventory. That bone absorbs a share of the usual part, rising with level. Light hits do not spend one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of Marrow Armor's usual absorbed part a bone from the ender chest absorbs, at levels 1, 2 and 3. |
| `minDamage` | `2` | Smallest hit, after armor, that spends a bone from the ender chest. |

### Banked Globes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Banked Globes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes.8aec7283ebc0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Bone Harvest globes (blood or bone globes your kills can drop, giving a buff when picked up) that you leave lying for a few seconds go to your ender chest. Hold a banked globe in your main hand and right-click to take its buff.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bankAfterMillisByLevel` | `5000, 4000, 3000` | Milliseconds a globe lies uncollected before it goes to the ender chest, at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Rift leading Unarmed makes the **Iron-Fisted Voidwalker**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#rift)

[← Previous](/adapt/mutation-abilities/rift#tragoul "Sanguine Voidwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/seaborne#agility "Fleet Tidecaller")

### Blink Jab

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab.cebf48dcf70d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Passive: when you Phase Step blink (double jump to teleport where you look) while facing a mob close by, you land just behind it, facing it. Punch it with an empty main hand right after landing for bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `4, 5, 6` | How near a mob must be to pull the blink behind it at levels 1, 2 and 3, in blocks. |
| `punchBonusByLevel` | `0.4, 0.55, 0.75` | Extra punch damage, as a share of your fist damage, for the punch after the blink at levels 1, 2 and 3. |
| `punchWindowMillis` | `1000` | How long after the blink the punch still counts, in milliseconds. |
| `minFacing` | `0.7` | How squarely you must face a mob for the blink to target it, from -1 to 1. |

### Phase Dodge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Phase Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge.37e3e9ca6afa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s.

Passive: while both your hands are empty, a melee hit on you has a chance to miss as you teleport a step to the side. It fails when there is no safe spot beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 8000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance a melee hit passes through you at levels 1, 2 and 3, from 0 to 1. |
| `stepBlocks` | `1.5` | How far the dodge moves you to the side, in blocks. |

### Knuckle Stash

<div class="adapt-demo">
<video aria-label="First-person demonstration of Knuckle Stash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/3-knuckle-stash.02d12efc356a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you kill a mob with your bare hand, its drops go straight into your ender chest, up to a cap per kill, and the rest fall as usual. Needs Pocket Realm.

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

[← Ranged](/adapt/mutation-abilities/ranged) · [All mutations](/adapt/mutation-abilities) · [Seaborne →](/adapt/mutation-abilities/seaborne)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Rift upgrades](/adapt/upgrades/rift). Skill: [Rift](/adapt/27-skill-rift).
