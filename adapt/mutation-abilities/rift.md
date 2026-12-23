---
title: "Mutation Abilities - Rift"
description: "The abilities of every mutation Rift leads"
published: true
date: 2026-12-23T15:48:27.922Z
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

**Slip Through**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slip Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through.5c9f49ae0767-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slip Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/2-slip-through.6ed3f3b1bc56-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Skywalk**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skywalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk.6e58e441f4fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skywalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/3-skywalk.e7b1a04c718c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Running Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink.4e3fa7fc7a1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Running Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-agility/1-running-blink.7f5fddb39141-observer.webm" muted loop playsinline controls preload="none"></video>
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

Passive: if you have been sprinting without a break for a few seconds when you start a Rift Gate channel (the wait, floating, before a recall gate teleports you), the channel is shorter.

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

**Mortar Mark**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mortar Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark.eea256ca53ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mortar Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/2-mortar-mark.dde8d465aa49-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Sky Footing**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sky Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing.be59e3cd955e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sky Footing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/1-sky-footing.6c0422df9439-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Beat the Bounds**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Beat the Bounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds.9e4b3f7ec3c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Beat the Bounds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-architect/3-beat-the-bounds.b95bdfa8b5a5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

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

**Hatchet Door**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hatchet Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door.887a6a7e3e05-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hatchet Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/3-hatchet-door.1d4f4d6a6f69-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Next in Line**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Next in Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line.b4b15cf9839d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Next in Line" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/2-next-in-line.60b637d08286-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Splitting Arrival

<div class="adapt-demo">
<video aria-label="First-person demonstration of Splitting Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival.0663945592aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Splitting Arrival" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-axes/1-splitting-arrival.335f6453fc3e-observer.webm" muted loop playsinline controls preload="none"></video>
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

**Rift Wall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall.6279ec007a80-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rift Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/2-rift-wall.e599dbb99db4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Stepping Between**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stepping Between" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between.d03950c06ddd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stepping Between" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/3-stepping-between.ba15f01c0c3e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Blink Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark.3314060c7341-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-blocking/1-blink-bulwark.9fa616ca1581-observer.webm" muted loop playsinline controls preload="none"></video>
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

**True Pour**

<div class="adapt-demo">
<video aria-label="First-person demonstration of True Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour.b6f5d7f02cf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of True Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/1-true-pour.168f60628a6d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Slow Drip**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slow Drip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip.2775a212121d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slow Drip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/2-slow-drip.13f41a9f6ed5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Left Behind**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Left Behind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind.02e78877f8d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Left Behind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-brewing/3-left-behind.72592b873a94-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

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

**Taken Back**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Taken Back" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back.5400ce14be8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Taken Back" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/2-taken-back.97f6b78d61e3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Second Hand**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Second Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand.d52ef6ec7d7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Second Hand" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/3-second-hand.1d9778e79bcc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Blink Wake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blink Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake.849c03757abd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-chronos/1-blink-wake.815a50c2edcf-observer.webm" muted loop playsinline controls preload="none"></video>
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

Passive: your Rift Gate channel (the wait, floating, before a recall gate teleports you to its bound spot) is shorter, so you stand exposed for less time.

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
<video aria-label="First-person demonstration of Void Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor.1767f591c04a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/1-void-compactor.c246b2ba3678-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 30 s, 10 s at levels 1, 2 and 3.

Passive: Pocket Realm's magnet pulls nearby drops into your ender chest. While you sneak with it, any ingot, raw ore, coal, redstone, lapis, glowstone dust, diamond or emerald your ender chest holds enough of is pressed into blocks there. Blocks that do not fit go to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 30000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `threshold` | `64` | Units of one material the ender chest must hold before a pass compacts it. |

### Conduit Crafter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Conduit Crafter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/2-conduit-crafter.1eafe86e0bf7-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Void Return" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-crafting/3-void-return.c300a3098c4a-pov.webm" muted loop playsinline controls preload="none"></video>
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

**Far Glance**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far Glance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance.a7788aaf353c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Far Glance" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/3-far-glance.39b5a05c8e4b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Horizon Leap**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Horizon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap.7d27b907ef48-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Horizon Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/2-horizon-leap.008cd1fc9371-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Waystones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Waystones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-discovery/1-waystones.d1849ed343fe-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Lapis Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/1-lapis-rift.091f72af2836-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you put an item in an enchanting table, lapis from your ender chest tops up the table's lapis slot, more at higher levels. Lapis left in the table goes to your inventory when you close it, as usual. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisByLevel` | `1, 2, 3` | Lapis the table is topped up to at levels 1, 2 and 3. 3 covers every offer. |

### Orb Rift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Orb Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift.e56f1c6ba167-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Orb Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/2-orb-rift.960a5c3c7851-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Void Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind.ff9774204340-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Grind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-enchanting/3-void-grind.37c7f2d53e75-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Crater Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing.5f63bba1945b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Crater Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/1-crater-landing.6facfc9cb6cc-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Blink Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow.d3e8319b6e23-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/2-blink-burrow.da28fedd3f08-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Earthbound Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl.28682500956a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthbound Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-excavation/3-earthbound-pearl.526f8f971b2e-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Retinue Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift.7edb95e5f9d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Retinue Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/1-retinue-rift.ba096cd90557-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Taglock Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap.73a929187e35-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Taglock Swap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/2-taglock-swap.b5a4a84d7556-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak and hit one of your own golems while holding a plain ender pearl to tag it with the pearl. Right-click the tagged pearl later to use it up and swap places with that golem.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest the golem can be when you throw the pearl, at levels 1, 2 and 3, in blocks. |

### Remote Cargo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remote Cargo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-golemancy/3-remote-cargo.ed2d8e955498-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Chorus Orchard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/1-chorus-orchard.8f98fe105b65-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Seed Supply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply.5467b489276d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seed Supply" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/2-seed-supply.270fd12d26c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a stack of seeds in your hotbar runs out, the same seeds come from your ender chest into that slot, so Wildgrowth's sowing keeps going. Needs Wildgrowth and Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `seedsByLevel` | `16, 32, 64` | Most seeds one refill takes from the ender chest at levels 1, 2 and 3. |

### Chorus Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chorus Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape.2bb5ad81782e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chorus Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-herbalism/3-chorus-escape.4d7578bf4530-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Predator Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink.429da4ee4d3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Predator Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/1-predator-blink.e992a7e58d35-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Trail Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl.137ccc6b0b32-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/2-trail-pearl.02b6b4ef21d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Passive: while one of your Stalker's Trail blood trails shows (a trail only you see, left by a badly wounded mob), an ender pearl you land teleports you next to that mob instead of where the pearl fell.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 48` | Farthest the trail's newest point can be from where you threw, in blocks, at levels 1, 2 and 3. |

### Cornered Void

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Void" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void.c2015891adff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cornered Void" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-hunter/3-cornered-void.4ce706ea480e-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Arrival Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock.779351f882cf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Arrival Shock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/1-arrival-shock.c5206ff0bf05-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Slingshot Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink.9009a78b33c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slingshot Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/2-slingshot-blink.3e73c7924e28-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Anchor Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift.60bf78c14272-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Anchor Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-kinetics/3-anchor-rift.6d2c057ae0e0-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Shortcut Through Hell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/1-shortcut-through-hell.4daaf845e19b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a Rift Gate channel (the wait, floating, before a recall gate teleports you) is shorter.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `channelShareByLevel` | `0.75, 0.6, 0.5` | Share of a Rift Gate channel kept at levels 1, 2 and 3. |

### Lava Catch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch.11b4f9363af4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lava Catch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/2-lava-catch.45cf3e665610-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: an item on the ground near you that lava or fire starts to burn goes into your ender chest instead, if there is room. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | How near the burning item must be, in blocks, at levels 1, 2 and 3. |

### Molten Rebound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Molten Rebound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound.4f7017667a71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Molten Rebound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-nether/3-molten-rebound.d4f13cf99fd0-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Burrowing Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl.923c8cfdbd96-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Burrowing Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/1-burrowing-pearl.8bf1b86f27ef-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Ore Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock.c6d851f72a51-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Taglock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/2-ore-taglock.15f0651a0b15-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

Sneak and left-click an ore while holding a plain ender pearl to tag that ore with the pearl. Right-click the tagged pearl later to use it up and mine the ore from afar with a pickaxe from your off hand or hotbar. The drops go to your inventory, smelted when you hold Motherlode.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Farthest a tagged ore can be when you throw the pearl, at levels 1, 2 and 3, in blocks. |

### Petrified Escape

<div class="adapt-demo">
<video aria-label="First-person demonstration of Petrified Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape.60b2f8a18add-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Petrified Escape" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-pickaxe/3-petrified-escape.d693a19799e6-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Quiver Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift.c67dc582bc5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiver Rift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/1-quiver-rift.aba8e3b75f42-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Blink Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw.f42b03d96354-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/2-blink-draw.581f73e2346a-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Banked Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl.819643e67fa3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-ranged/3-banked-pearl.2ca106faefe5-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Deep Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink.cc202bfcd5e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/1-deep-blink.0de94595282f-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Salvage Portkey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey.1a4de95a121e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Salvage Portkey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/2-salvage-portkey.089a72bc2742-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and left-click the air with a Reliquary Portkey (Remote Access's key for opening a bound container from anywhere) to bind the underwater chest or barrel you are looking at, from far beyond normal reach. Right-click the Portkey to open it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 128` | Farthest a sunken container can be bound from at levels 1, 2 and 3, in blocks; never above 128. |

### Surface Shift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surface Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift.63cec6ac698f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Surface Shift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-seaborne/3-surface-shift.6f3021eaac52-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Ghost Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake.f963e20209c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ghost Wake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/1-ghost-wake.0019542ed2ea-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Hushed Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet.a97a476ffe5c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hushed Magnet" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/2-hushed-magnet.75bce8821564-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Void Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade.434605e9b22c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Fade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-stealth/3-void-fade.1d5abaf5336c-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Through Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut.171155d77b1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Through Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/1-through-cut.967290fae962-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Parting Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut.b5edc6a36b57-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Parting Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/2-parting-cut.ec5b8b0567ad-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Bleeding Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull.b09fd03c706b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-swords/3-bleeding-pull.ed9f3617c042-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Pack Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step.648ea3082735-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Step" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/1-pack-step.1c59cb5271f3-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Void Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/2-void-rations.2eb802ab1bde-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click one of your hurt pets with an empty hand to feed it a food it likes from your ender chest, which heals it. Wolves take meat, cats and ocelots fish, horses and llamas wheat, apples or hay, camels cactus and foxes berries. Needs Pocket Realm.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `4, 6, 8` | Health one bite heals at levels 1, 2 and 3. |

### Pet Anchor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor.c0346591f9d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Anchor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-taming/3-pet-anchor.5f51bfa0cafd-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Servant Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate.fe20b76532d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Servant Gate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/1-servant-gate.fe844fd5df35-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Void Ossuary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary.22a356866f19-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void Ossuary" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/2-void-ossuary.95b71c8a641e-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Banked Globes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes.b3f9bf69a4bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Banked Globes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-tragoul/3-banked-globes.46fbecfad71a-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Blink Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab.b086dabc8641-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blink Jab" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/1-blink-jab.6ff421139fc7-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Phase Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge.93173037f7a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Phase Dodge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/2-phase-dodge.b26c775d98b1-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video aria-label="First-person demonstration of Knuckle Stash" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/rift-unarmed/3-knuckle-stash.c3d3c4d40772-pov.webm" muted loop playsinline controls preload="none"></video>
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
