---
title: "Mutation Abilities - Crafting"
description: "The abilities of every mutation Crafting leads"
published: true
date: 2026-12-23T15:47:28.131Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Chronos](/adapt/mutation-abilities/chronos) · [All mutations](/adapt/mutation-abilities) · [Discovery →](/adapt/mutation-abilities/discovery)

Choose a partner below to see the three abilities you get when **Crafting** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/crafting/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/crafting/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Crafting leading Agility makes the **Fleet Artisan**. [Swap lead to Agility](/adapt/mutation-abilities/agility#crafting)

[← Previous](/adapt/mutation-abilities/chronos#unarmed "Iron-Fisted Timekeeper") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#architect "Stonewrought Artisan")

**Catwalk**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catwalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk.d180a29a63c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catwalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk.23727e26c10a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Cut for Motion**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cut for Motion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion.cda19f265af3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cut for Motion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion.88fd4777525a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Wound Spring**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wound Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring.9363827a2b3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wound Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring.afceab439b6f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Worn In Boots

<div class="adapt-demo">
<video aria-label="First-person demonstration of Worn In Boots" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-worn-in-boots.cb588630ebfa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 3 s.

Passive: boots you craft carry your mark. While you wear your own marked boots and have Slipstream, starting a sprint gives you a short burst of Speed that covers Slipstream's slow build-up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `startByLevel` | `0.2, 0.3, 0.4` | How far toward top speed a sprint starts at levels 1, 2 and 3. |
| `burstTicks` | `40` | Ticks of Speed I at the top start share, scaled down for lower levels. |

### Hurdle Rails

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hurdle Rails" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-hurdle-rails.c2cfd949a633-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: fences, walls and fence gates you craft carry your mark. When Vault (sprint and jump at a fence to clear it) takes you over one you placed, it carries you farther forward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryByLevel` | `1, 2, 3` | Extra blocks of forward carry at levels 1, 2 and 3. |
| `speedPerBlock` | `0.12` | Speed added for each block of carry. |

### Running Bench

<div class="adapt-demo">
<video aria-label="First-person demonstration of Running Bench" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-running-bench.13dd7d052e39-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you open a workstation from your hand with Field Workshop (click the air holding it) while sprinting, each craft you take from it gives you bonus armor for a few seconds. More crafts add time, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdMillisByLevel` | `1000, 2000, 3000` | Milliseconds of armor each craft banks at levels 1, 2 and 3. |
| `mostMillisByLevel` | `6000, 8000, 10000` | Most milliseconds banked at once at levels 1, 2 and 3. |
| `armor` | `4` | Armor points held, standing in for Armor Up's armor. |

## Architect {#architect .pt-4 .pt-md-0}

Crafting leading Architect makes the **Stonewrought Artisan**. [Swap lead to Architect](/adapt/mutation-abilities/architect#crafting)

[← Previous](/adapt/mutation-abilities/crafting#agility "Fleet Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#axes "Cleaving Artisan")

**Bill of Materials**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bill of Materials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/2-bill-of-materials.86ad94bb53c0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Surveyor's Reach**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surveyor&#x27;s Reach" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/3-surveyors-reach.7dd05fae4a14-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Prefab Crate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prefab Crate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/1-prefab-crate.5a8835a0247c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft the Prefab Crate to pack a build copied with a Mason's Template (Skyhook's copy tool) and every block it needs from your inventory. Right-click a spot to preview it, left-click to turn it, and right-click the same spot again to unfold it there. Blocks it could not place come back with the template.

| Key | Default | What it does |
|---|---|---|
| `blocksAtFirstLevel` | `216` | Most blocks one crate holds at level 1. |
| `blocksAtTopLevel` | `2744` | Most blocks one crate holds at the top level. |
| `blocksPerTickAtFirstLevel` | `4` | Blocks a crate lays per tick at level 1, before the server-wide cap. |
| `blocksPerTickAtTopLevel` | `16` | Blocks a crate lays per tick at the top level, before the server-wide cap. |
| `previewSeconds` | `30` | Seconds a crate preview stays up waiting for the second right-click. |
| `cooldownMillis` | `0` | Cooldown after a crate unfolds, in milliseconds. |

### Template Copy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Template Copy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/2-template-copy.2258e5be5391-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Put a Mason's Template with a saved shape and one sheet of paper in the grid. Take the result one craft at a time. You keep the original, and the copies preserve its shape, rotation and mirror setting. At level 1 you need three more sheets of plain paper in your inventory. At levels 2 and 3 you can make up to two or three copies at once. Each builder supplies their own blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `copiesByLevel` | `1, 2, 3` | Copies one craft makes at levels 1, 2 and 3. |
| `paperPerCopyByLevel` | `4, 2, 1` | Paper each copy costs at levels 1, 2 and 3, counting the one in the grid. |

### Fine Chalk

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fine Chalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/3-fine-chalk.7c706457e40d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: Chalk Wands you craft for Master Builder (wands that draw build guides only you see) can roll a Masterwork bonus, as Grand Artisan's tools and armor do. While you hold a Masterwork wand, your block reach is longer, so you can set its points far away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Blocks past arm's reach a Masterwork wand sets points at levels 1, 2 and 3. |

## Axes {#axes .pt-4 .pt-md-0}

Crafting leading Axes makes the **Cleaving Artisan**. [Swap lead to Axes](/adapt/mutation-abilities/axes#crafting)

[← Previous](/adapt/mutation-abilities/crafting#architect "Stonewrought Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#blocking "Shielded Artisan")

**Axe Volley**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley.e89bf0e82214-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Axe Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley.f0baa50dfea8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Balanced Haft**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Balanced Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft.5fa7db81e183-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Balanced Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft.e5376b0494a7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Unmaking Blow**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unmaking Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow.39ebf0e12a14-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unmaking Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow.de0657f97b98-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Hewn Salvage

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hewn Salvage" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-hewn-salvage.c4f24496ee62-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click a dropped item with any axe to take it apart into half of its main material, as Unmaker's take-apart does with shears. Wooden items give back a larger share of their planks. Each item taken apart costs the axe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `woodShareByLevel` | `0.6, 0.8, 1` | Share of the planks a wooden item gives back at levels 1, 2 and 3. |

### Timber Masterwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Timber Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-timber-masterwork.8bbdd1191235-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: logs you break carry your mark, and so do the planks and sticks you craft from them. Tools and armor you craft with any of your marked wood roll a Masterwork bonus (extra durability shown as Masterwork on the item) more often than your usual chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceScaleByLevel` | `1.25, 1.5, 2` | Masterwork chance times this for gear of your own wood, at levels 1, 2 and 3. |

### Thrown Teardown

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Teardown" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-thrown-teardown.ad4bad630fa4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when an axe you throw with Worldsplitter (left-click the air with an axe) lands, the dropped items right around that spot are taken apart, as Unmaker's take-apart does. Each gives back a share of its main material, left where the item lay.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `1, 2, 3` | Dropped stacks one throw takes apart at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.5, 0.75` | Share of the ingredients given back at levels 1, 2 and 3. |
| `reach` | `1.5` | Blocks from the landing spot searched for dropped items. |

## Blocking {#blocking .pt-4 .pt-md-0}

Crafting leading Blocking makes the **Shielded Artisan**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#crafting)

[← Previous](/adapt/mutation-abilities/crafting#axes "Cleaving Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#brewing "Distilled Artisan")

**Tower Brace**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tower Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace.6294c3142be6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tower Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace.e6c23d138578-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rim Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rim Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/3-rim-throw.ec0c6b8f29fc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spare Strap**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Strap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/1-spare-strap.fb6269fab364-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tuned Shield

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tuned Shield" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/1-tuned-shield.97fb0c6622d2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1.5 s.

Passive: shields you craft can roll a Masterwork bonus (extra durability), as Grand Artisan's tools and armor do. With Mirror Guard, a Masterwork shield raised a little too early for the parry still cancels the hit, without reflecting it, and a bigger bonus allows an earlier raise.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1500, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksPerStepByLevel` | `1, 1, 2` | Extra parry ticks per step of Masterwork points at levels 1, 2 and 3. |
| `maxTicksByLevel` | `4, 6, 8` | Most extra parry ticks at levels 1, 2 and 3. |
| `pointsPerStep` | `50` | Masterwork points per step. |
| `minFacingAlignment` | `0.15` | How squarely the attacker must face the shield, from -1 to 1, as Perfect Guard asks. |

### Patch Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patch Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-patch-kit.fdabc68c378f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft a damaged shield together with the patch materials the recipe shows to repair it, with no anvil and no level cost. Each patch restores a set amount of durability, and one craft takes several patches.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `25, 50, 100` | Durability each plank or ingot restores at levels 1, 2 and 3. |

### Bench Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bench Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/3-bench-cover.c0f1839dc3f9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while a workstation you opened from your hand with Field Workshop (click the air holding it) is open, a hit from in front of you is stopped by the shield in your off hand, which loses durability instead. A shield worn out this way breaks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wearByLevel` | `2, 3, 4` | Shield durability each stopped hit costs at levels 1, 2 and 3. |
| `minFacingAlignment` | `0.15` | How squarely the attacker must face you, from -1 to 1. |

## Brewing {#brewing .pt-4 .pt-md-0}

Crafting leading Brewing makes the **Distilled Artisan**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#crafting)

[← Previous](/adapt/mutation-abilities/crafting#blocking "Shielded Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#chronos "Timeless Artisan")

**Laced Steel**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laced Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel.24d330153b71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Laced Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel.b57764838705-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Brewed Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/1-brewed-rations.6e2d6f56bf2e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft brewed rations to stretch a potion over several meals: each portion gives the potion's first effect when eaten, for a share of the potion's length. Shift-click crafting does not work for them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `portionsByLevel` | `2, 3, 4` | Portions one food and one potion make at levels 1, 2 and 3. |
| `lengthByLevel` | `0.5, 0.75, 1` | Share of the potion's length each portion gives at levels 1, 2 and 3. |

### Potion Splice

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Splice" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-potion-splice.0e0fb2d0d353-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft a spliced potion to merge two drinkable potions of the same effect into one bottle. It lasts as long as the longer one plus a share of the shorter, at the stronger level of the two.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterShareByLevel` | `0.25, 0.4, 0.6` | Share of the shorter potion's length added at levels 1, 2 and 3. |

### Steeped Lining

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining.e23502c6cd02-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining.77d611b945c3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Craft steeped armor: an armor piece that holds a beneficial potion's effect, named on the piece. When a mob or player hits you while you wear it, it may give you that effect for a few seconds, and each piece has its own cooldown.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.15, 0.2` | Chance per hit a steeped piece gives its effect at levels 1, 2 and 3. |
| `effectTicks` | `100` | Ticks of the effect a steeped piece gives. |
| `pieceCooldownMillis` | `30000` | Milliseconds before the same piece can give its effect again. |

## Chronos {#chronos .pt-4 .pt-md-0}

Crafting leading Chronos makes the **Timeless Artisan**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#crafting)

[← Previous](/adapt/mutation-abilities/crafting#brewing "Distilled Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#discovery "Wayfaring Artisan")

**Unexploded**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unexploded" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded.4f8cdb4f9df1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unexploded" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded.528ba969f1a8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Clockwork Double**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double.0e92321af86b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clockwork Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double.30d414c99871-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Practiced Hands**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Practiced Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands.502f74c51a9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Practiced Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands.0c9dcbf66dcf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Undo the Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Undo the Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-undo-the-craft.37438e67edda-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you take apart an unstackable item you crafted a short while ago with Unmaker's take-apart (drop it, then sneak and right-click it with shears), you get back a larger share of its main material.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 0.9, 1` | Share of the ingredients given back inside the window at levels 1, 2 and 3. |
| `windowMillisByLevel` | `120000, 300000, 600000` | How long after the craft the larger refund lasts at levels 1, 2 and 3, in milliseconds. |

### Clockwork Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-clockwork-edge.5126ec51c6b7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft a Clockwork Edge sword or axe. While you have Frozen Moment, its hits on mobs add stacks of Slowness, each stack one level stronger, and a few stacks root the target (stop it in place) for a moment, then the count starts over. Players are not affected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsPerStackByLevel` | `2, 1, 1` | Hits for one slowness stack at levels 1, 2 and 3. |
| `levelsBelowByLevel` | `2, 1, 0` | Levels below your Aberrant Touch the stacks cap at, at levels 1, 2 and 3. |
| `rootAtStacks` | `4` | Stacks that root the target. |
| `slownessTicks` | `60` | Ticks each slowness stack lasts. |
| `rootTicks` | `30` | Ticks a root holds. |
| `rootAmplifier` | `6` | Slowness amplifier of the root. |

### Familiar Pattern

<div class="adapt-demo">
<video aria-label="First-person demonstration of Familiar Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-familiar-pattern.626a3d308fc0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you take a craft from the same recipe as your last one within a few seconds, some of the materials it used come back to your inventory. Each repeat restarts the timer, and only recipes made from several different materials count. Rare materials such as nether stars and smithing templates come back only at `rareRefundChance`; otherwise a common material comes back in their place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refundByLevel` | `1, 1, 2` | Ingredients handed back per repeat at levels 1, 2 and 3. |
| `windowMillisByLevel` | `10000, 20000, 30000` | How long a craft is remembered at levels 1, 2 and 3, in milliseconds. |
| `minimumMaterials` | `3` | Different materials a recipe needs before repeats refund, as Thrifty Hands asks. |
| `rareIngredients` | smithing templates, `nether_star`, netherite, `heart_of_the_sea`, `heavy_core`, `echo_shard`, `totem_of_undying`, `elytra` and other rare items | Ingredients refunded only rarely. Item ids; a leading `*` matches any id ending with the rest, as in `*_smithing_template`. |
| `rareRefundChance` | `0.02` | Chance a refund that lands on a rare ingredient hands it back; otherwise a common ingredient comes back instead. |

## Discovery {#discovery .pt-4 .pt-md-0}

Crafting leading Discovery makes the **Wayfaring Artisan**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#crafting)

[← Previous](/adapt/mutation-abilities/crafting#chronos "Timeless Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#enchanting "Runic Artisan")

**Seam Finder**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seam Finder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder.128ebaf83190-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seam Finder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder.a3ab39b12558-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Studied Plate**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Plate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate.41ea84c30164-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Plate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate.57134ed8f788-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Relic Settings**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Settings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings.fe4f1c1bbcf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Relic Settings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings.32cf3bb3d1dd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Charted Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charted Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-charted-compass.357a6328c5fa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you craft a compass, every ordinary compass you carry points at the nearest structure within range, such as a village, desert pyramid, igloo or buried treasure. It needs Omniscience.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `500, 1000, 2000` | Blocks searched for a structure at levels 1, 2 and 3. |
| `mostSearches` | `4` | Structure kinds searched per craft, in Sixth Sense's order. |

### Sherd Mold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sherd Mold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-sherd-mold.3b3b566c925a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Put one pottery sherd and one clay ball in the grid. Keep the rest of the clay in your inventory. At level 1 you spend four clay balls in total and can make one copy per real-world day. At levels 2 and 3 you spend three or two clay balls per copy and can make two or three copies a day. You keep the original sherd.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `clayByLevel` | `4, 3, 2` | Clay balls one copy costs at levels 1, 2 and 3, counting the one in the grid. |
| `copiesPerDayByLevel` | `1, 2, 3` | Copies a day at levels 1, 2 and 3. |

### Dissected Gear

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dissected Gear" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-dissected-gear.afb3c3e16cd1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: unstackable items a mob drops when a player kills it remember the mob's kind. With Explorer's Luck, taking one apart with Unmaker's take-apart (drop it, then sneak and right-click it with shears) counts as kills toward Explorer's Luck's bonus damage against that kind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsByLevel` | `1, 2, 3` | Kills counted per piece taken apart at levels 1, 2 and 3. |
| `dailyCap` | `10` | Most kills a day counted this way for one species. |
| `bonusPerKill` | `0.15` | Field Notes bonus banked per counted kill, as Field Notes banks for a real kill. |
| `speciesCap` | `2` | Most Field Notes bonus this can bank for one species. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Crafting leading Enchanting makes the **Runic Artisan**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#crafting)

[← Previous](/adapt/mutation-abilities/crafting#discovery "Wayfaring Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#excavation "Earthen Artisan")

**Scribed Library**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scribed Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/3-scribed-library.cb00f3637b7c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Etched Reforge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Etched Reforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/1-etched-reforge.82c002c9af80-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Use a smithing table to write an enchanted book's strongest enchantments onto a tool, weapon or armor piece, using up the book. At level 3, a piece with a Masterwork bonus (extra durability shown as Masterwork on the item) also raises its lowest enchantment by one level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Enchantments of the book written at levels 1, 2 and 3, highest level first. |
| `maxLevels` | `"protection:4", "fire_protection:4", "blast_protection:4", "projectile_protection:4", "feather_falling:4", "respiration:3", "depth_strider:3", "thorns:3", "unbreaking:3", "sharpness:5", "smite:5", "bane_of_arthropods:5", "knockback:2", "fire_aspect:2", "looting:3", "sweeping_edge:3", "efficiency:5", "fortune:3", "power:5", "punch:2", "luck_of_the_sea:3", "lure:3", "loyalty:3", "impaling:5", "riptide:3", "quick_charge:3", "piercing:4", "soul_speed:3", "swift_sneak:3", "density:5", "breach:4", "wind_burst:3"` | Highest level each enchantment can be raised to, as id:level without the minecraft prefix. |

### Unpicked Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unpicked Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/2-unpicked-runes.e21f41f077f0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you take apart an enchanted item with Unmaker's take-apart (drop it, then sneak and right-click it with shears), you may also get one of its enchantments back on an enchanted book. Level 1 returns its lowest enchantment, level 2 a random one and level 3 its highest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.2, 0.35, 0.5` | Chance of the book at levels 1, 2 and 3. |

### Masterwork Discount

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Discount" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/3-masterwork-discount.c3a0589062a2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: anvil work where either item carries a Masterwork bonus (extra durability shown as Masterwork on the item) costs fewer experience levels, never less than one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelsByLevel` | `1, 2, 3` | Levels taken off each anvil combine at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Crafting leading Excavation makes the **Earthen Artisan**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#crafting)

[← Previous](/adapt/mutation-abilities/crafting#enchanting "Runic Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#golemancy "Clockwork Artisan")

**Earthwork**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork.9c69f11fb13b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork.07c5edf6e812-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Packed Earth**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Packed Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/3-packed-earth.69c21d46c158-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Stonebiter**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonebiter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/1-stonebiter.d9b1abf413ea-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Sifter's Grid

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sifter's Grid" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/1-sifters-grid.df750cfbc8b3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft flint, clay balls and packed mud with the sieve recipes this ability adds. Every so many items you sift this way roll for treasure, as Gravekeeper's digging does, and a find such as a pottery sherd or an emerald drops at your feet.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `siftsPerRollByLevel` | `16, 12, 8` | Sifted items between treasure rolls at levels 1, 2 and 3. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure entries formatted as MATERIAL:weight:min:max. |

### Clay Thrift

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clay Thrift" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-clay-thrift.1d3c298f6617-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each craft that uses sand, gravel, clay, mud, soul sand or similar soft ground has a chance to hand one of that material back to your inventory, even when the recipe uses nothing else.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.1, 0.2, 0.3` | Chance per craft to hand back a unit at levels 1, 2 and 3. |
| `softMaterials` | `"sand", "red_sand", "clay", "clay_ball", "mud", "packed_mud", "gravel", "soul_sand", "soul_soil"` | Item ids, without the minecraft prefix, that count as soft ground materials. |

### Masterwork Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/3-masterwork-spade.023691531b95-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you have Landshaper, digging with a shovel that carries a Masterwork bonus breaks a few more soft blocks around the dug block, in the plane you face, reaching one block further out than Landshaper. The bonus is extra durability shown as Masterwork on the item. Each extra block costs shovel durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `1, 2, 3` | Extra cells taken around each block at levels 1, 2 and 3. |
| `durabilityPerCell` | `1` | Shovel durability each extra cell costs, as Tunneler charges. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Crafting leading Golemancy makes the **Clockwork Artisan**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#crafting)

[← Previous](/adapt/mutation-abilities/crafting#excavation "Earthen Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#herbalism "Verdant Artisan")

**Golem Armory**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Armory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory.d403bfbf4b40-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Armory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory.b4eaac74818a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Fuel Surge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fuel Surge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge.b65bbc0cb235-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fuel Surge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge.e3833fa5d720-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Field Assembly**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Assembly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly.7d58f3e29060-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Assembly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly.ec47f777138d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Bench Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bench Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-bench-runes.5c4b90c1756e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft tier 1 runes (the golem upgrades Runeforged infuses at the Animus Plinth) without the plinth ritual, paying a share of the experience levels the ritual costs. The craft is refused if you lack the levels. At level 3, with Grand Artisan, a craft may hand back one of its materials.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelShareByLevel` | `0.75, 0.6, 0.5` | Share of the ritual's levels a bench rune costs at levels 1, 2 and 3. |
| `thriftChance` | `0.25` | Chance at level 3 that Thrifty Hands hands back one of the four plinth items. |

### Workshop Golems

<div class="adapt-demo">
<video aria-label="First-person demonstration of Workshop Golems" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-workshop-golems.991a08000199-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you open a crafting table, stacks from the home chests of your golems nearby (the chest each golem works from) move into your free inventory slots so you can craft with them. What is left goes back when you close it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Blocks to the farthest home chest read at levels 1, 2 and 3. |
| `mostChests` | `8` | Most home chests one table reads. |
| `mostStacks` | `27` | Most stacks one table lends, never more than your free slots. |

### Walking Workshop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Walking Workshop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-walking-workshop.0c7bcfb6ff98-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and right-click one of your golems with an empty hand to use a workstation kept in its home chest, with no hunger cost, while the golem is near that chest. Level 1 opens crafting tables, level 2 adds stonecutters, looms and cartography tables, level 3 anvils and grindstones. It needs Field Workshop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `homeChestReach` | `96` | Farthest a golem can be from its home chest and still open its stations, in blocks. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Crafting leading Herbalism makes the **Verdant Artisan**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#crafting)

[← Previous](/adapt/mutation-abilities/crafting#golemancy "Clockwork Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#hunter "Feral Artisan")

### Gardener's Masterwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gardener's Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork.0d7afa8c73b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gardener&#x27;s Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork.3edf48db8590-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: hoes you craft may come out with a reach mark, shown on the hoe, covering a 3 by 3 square or, from a rare roll at level 3, a wider one. While you have Harvest Moon, right-clicking a fully grown crop with a reach hoe also harvests and replants the grown crops in that square around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachChanceByLevel` | `0.2, 0.35, 0.5` | Share of crafted hoes that roll reach at levels 1, 2 and 3. |
| `topRollChance` | `0.25` | Share of level 3 reach rolls that reach 5 by 5 instead of 3 by 3. |

### Homegrown Portions

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homegrown Portions" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/2-homegrown-portions.4b955475b8cb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: crops you harvest fully grown remember you, and food you craft or smelt from them can give extra portions, a second roll on top of Provisioner's bonus portions (extra food when you craft or cook food).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.3, 0.5, 0.7` | Chance of the second roll at levels 1, 2 and 3. |
| `portions` | `1` | Extra portions the second roll gives. |
| `dishes` | `"bread", "cookie", "pumpkin_pie", "cake", "baked_potato", "mushroom_stew", "beetroot_soup", "rabbit_stew", "suspicious_stew"` | Dishes that count as food besides what the server calls edible, as ids without the minecraft prefix. |

### Seed Satchel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seed Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel.5dd1c4d8d353-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seed Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel.08a0ce849ea2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a right-click uses up the last seeds, carrots, potatoes or nether wart in your hand, your hand refills with up to a stack of the same item from the Backpacks you carry. It needs Wildgrowth.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `backpacksByLevel` | `1, 2, 3` | Backpacks searched at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

Crafting leading Hunter makes the **Feral Artisan**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#crafting)

[← Previous](/adapt/mutation-abilities/crafting#herbalism "Verdant Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#kinetics "Kinetic Artisan")

### Trophy Forging

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Forging" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/1-trophy-forging.bbb5b6b36424-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you have Stalker's Trail, drops from mobs you kill remember their kind. A weapon you craft with such a drop is marked with that kind and deals extra damage to it. Arrows and bolts it shoots, and a marked trident you throw, deal the extra damage too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.1, 0.15, 0.2` | Extra damage against the remembered species at levels 1, 2 and 3. |

### Snare Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/2-snare-kit.b5a5ffc25b0f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft snares one at a time, not with a shift-click, and each craft makes more of them. These are the snares Stalker's Trail sets on a block to root hostile mobs (stop them in place) and catch animals. Each craft also rolls your Masterwork chance for extra snares.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `snaresByLevel` | `3, 4, 5` | Snares one craft makes at levels 1, 2 and 3. |
| `masterworkExtraByLevel` | `1, 2, 3` | Extra snares when the craft rolls Masterwork at levels 1, 2 and 3. |

### Hunter's Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunter's Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/3-hunters-rations.94684e36acb5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: meat and fish that drop from mobs you kill, and food you cook or craft from them, give you Speed for a few seconds when you eat them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMillisByLevel` | `3000, 5000, 8000` | How long the speed lasts at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifier` | `1` | Speed amplifier, 0 for Speed I. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Crafting leading Kinetics makes the **Kinetic Artisan**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#crafting)

[← Previous](/adapt/mutation-abilities/crafting#hunter "Feral Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#nether "Infernal Artisan")

### Rolling Workshop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rolling Workshop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/1-rolling-workshop.1f3dfcb0e52d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you open a workstation from your hand with Field Workshop (click the air holding it) while moving, your speed and direction are saved, and closing it sends you on with a share of that speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.6, 0.8, 1` | Share of your speed given back at levels 1, 2 and 3. |
| `minimumSpeed` | `0.05` | Least speed, in blocks per tick, that counts as moving. |

### Gust Batch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Batch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/2-gust-batch.2627cf50bc3b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: crafting wind charges gives you a few extra per craft, except with shift-click. A wind charge you crafted bursts wider when you throw it, also pushing away mobs and players just outside the normal burst.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraByLevel` | `1, 2, 3` | Extra wind charges per craft at levels 1, 2 and 3. |
| `burstScaleByLevel` | `1.1, 1.2, 1.3` | How much wider a crafted charge bursts at levels 1, 2 and 3. |
| `vanillaRadius` | `2.5` | Blocks a plain wind charge bursts across; only what lies past it gets the extra push. |
| `push` | `0.8` | Outward push given past the plain burst. |
| `lift` | `0.35` | Upward lift given past the plain burst. |

### Ballast Packs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ballast Packs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs.c21c4a5d7029-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ballast Packs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs.b3aa5bb6bce9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you start sneaking with a mace or spear in your main hand, each completely full Backpack you carry adds knockback resistance until you stand up, on top of Heavy Frame's (sneaking with a mace or spear steadies you). Only a few Backpacks count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perPackByLevel` | `0.05, 0.08, 0.1` | Knockback resistance per full backpack at levels 1, 2 and 3. |
| `mostPacks` | `3` | Most backpacks that count. |

## Nether {#nether .pt-4 .pt-md-0}

Crafting leading Nether makes the **Infernal Artisan**. [Swap lead to Nether](/adapt/mutation-abilities/nether#crafting)

[← Previous](/adapt/mutation-abilities/crafting#kinetics "Kinetic Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#pickaxes "Deep Artisan")

### Hellforged Smithing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellforged Smithing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/1-hellforged-smithing.115314667b85-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: gear you upgrade to netherite at a smithing table can come out with Grand Artisan's Masterwork bonus (extra durability shown as Masterwork on the item). Each Masterwork netherite armor piece you wear adds a chance to shrug off Wither, with Wither King, and fire or lava damage, with Hellwalker.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `masterworkChanceByLevel` | `0.4, 0.7, 1` | Chance a netherite upgrade rolls Masterwork at levels 1, 2 and 3. |
| `resistPerPieceByLevel` | `0.05, 0.07, 0.1` | Resist chance each worn Masterwork netherite piece adds at levels 1, 2 and 3. |

### Crafted Skulls Burn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crafted Skulls Burn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/2-crafted-skulls-burn.9b8d209dc48b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: wither skeleton skulls you craft can fly charged when you throw them with Wither King (right-click with a skull to throw it). A charged skull deals extra damage and leaves a longer Wither on what it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargedByLevel` | `0.25, 0.5, 0.75` | Chance a thrown crafted skull flies charged at levels 1, 2 and 3. |
| `damageScale` | `1.5` | Damage times this for a charged skull. |
| `witherTicks` | `160` | Ticks of Wither II a charged skull leaves. |

### Field Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/3-field-smelter.f8c6c34712c5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 20 s, 10 s at levels 1, 2 and 3.

Right-click lava or a magma block with a blast furnace in your main hand to smelt the raw iron, gold and copper and the ancient debris you carry, up to a set amount per use. Raw ores become ingots and ancient debris becomes netherite scrap, with no fuel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `8, 16, 32` | Raw ore smelted per use at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Crafting leading Pickaxes makes the **Deep Artisan**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#crafting)

[← Previous](/adapt/mutation-abilities/crafting#nether "Infernal Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#ranged "Far-Sighted Artisan")

### Grid Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grid Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/1-grid-smelter.a9c324d38c0f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Put raw iron, gold or copper in the crafting grid to smelt it. One coal or charcoal from your inventory pays for 8, 12 or 16 ingots at levels 1, 2 and 3. You can split that fuel across several crafts. Shift-clicking requires enough fuel for the whole stack. At level 3, Motherlode gives each ingot a chance to produce a second one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `orePerCoalByLevel` | `8, 12, 16` | Raw ore smelted per coal or charcoal burned at levels 1, 2 and 3. |

### Deep Masterwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/2-deep-masterwork.8db3e1aebebb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Earthshaker, mining deepslate or obsidian with a pickaxe that carries a Masterwork bonus (extra durability shown as Masterwork on the item) gives you extra break speed, renewed as long as you keep digging. It adds to Earthshaker's own faster deepslate and obsidian mining.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra break speed at levels 1, 2 and 3. |
| `durationTicks` | `40` | Ticks each surge of speed lasts, renewed while you keep digging. |

### Chisel Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chisel Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/3-chisel-kit.02d0d7298adb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s.

Craft a Chisel Kit and right-click natural ore with it while you have Motherlode. An attempt spends one use of the kit and leaves your pickaxe untouched. All chisel abilities and players share [one bonus per natural ore](/adapt/25-skill-pickaxes). A miss can still break the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `usesByLevel` | `8, 16, 24` | Uses a chisel lasts at levels 1, 2 and 3. |
| `dropChance` | `0.25` | Chance each use chips off a piece of the ore. |

## Ranged {#ranged .pt-4 .pt-md-0}

Crafting leading Ranged makes the **Far-Sighted Artisan**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#crafting)

[← Previous](/adapt/mutation-abilities/crafting#pickaxes "Deep Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#rift "Rifted Artisan")

### Masterwork Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching.116fd513b729-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masterwork Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching.114872094e61-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: arrows you craft can roll a Masterwork bonus, as Grand Artisan's tools and armor do. A Masterwork arrow you shoot flies faster, so it hits harder, and at level 3 it also passes through one more mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra speed of a Masterwork arrow at levels 1, 2 and 3. |
| `pierceByLevel` | `0, 0, 1` | Extra mobs a Masterwork arrow pierces at levels 1, 2 and 3. |

### Tipping Batch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipping Batch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/2-tipping-batch.ef6a4a1a2704-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Take the eight tipped arrows from the grid with a single click. The same potion tips up to 8, 16 or 24 more plain arrows from your inventory at levels 1, 2 and 3. Those extras go straight into your inventory. Shift-clicking gives you the standard batch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `16, 24, 32` | Arrows one potion tips at levels 1, 2 and 3. |

### Masterwork Bowstring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Bowstring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring.7076416ca079-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masterwork Bowstring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring.de3b50ce5378-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: bows and crossbows you craft can roll a Masterwork bonus (extra durability), as Grand Artisan's tools and armor do. An arrow shot from a Masterwork bow before full draw flies as if you had drawn it further. Crossbows only get the durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drawByLevel` | `0.1, 0.15, 0.2` | How much further along a part draw counts at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Crafting leading Rift makes the **Rifted Artisan**. [Swap lead to Rift](/adapt/mutation-abilities/rift#crafting)

[← Previous](/adapt/mutation-abilities/crafting#ranged "Far-Sighted Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#seaborne "Tidal Artisan")

### Ender Workbench

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Workbench" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/1-ender-workbench.47398bb5a3a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you open a crafting table, placed or opened from your hand with Field Workshop, stacks from the first slots of your ender chest move into your free inventory slots so you can craft with them. What is left goes back to the ender chest when you close it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slotsByLevel` | `9, 18, 27` | Ender chest slots a table reads at levels 1, 2 and 3. |

### Rift Artisan

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rift Artisan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/2-rift-artisan.ed72741d2f8c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you craft a Rift Gate eye (an eye of ender that binds to a spot you teleport back to), a plain eye of ender or a Reliquary Portkey (opens a bound container from anywhere), you may get a second one free. Shift-click batch crafts do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.35` | Chance of the pair at levels 1, 2 and 3. |

### Void-Stitched Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void-Stitched Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor.03310c1200e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void-Stitched Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor.70c040c00ca7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when a hit would kill you and you carry no ender pearl, a worn armor piece with a Masterwork bonus pays for Voidborn's rescue (a teleport to safety) instead. It loses part of that bonus, which is extra durability shown as Masterwork on the item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `0.4, 0.3, 0.2` | Share of the piece's Masterwork bonus a save burns at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Crafting leading Seaborne makes the **Tidal Artisan**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#crafting)

[← Previous](/adapt/mutation-abilities/crafting#rift "Rifted Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#stealth "Silent Artisan")

### Trident Pattern

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/1-trident-pattern.e38eb2f5d8c9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft a trident with the recipe this ability adds. A trident made this way can roll a Masterwork bonus (extra durability), as Grand Artisan's tools and armor do, at a share of your usual chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceScaleByLevel` | `0.5, 0.75, 1` | Share of your Masterwork chance a crafted trident rolls at levels 1, 2 and 3. |

### Air Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/2-air-rations.521392edc8eb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: fish you cook in a furnace or smoker, and food you craft with fish, gives you Water Breathing for a few seconds when you eat it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `breathMillisByLevel` | `5000, 8000, 12000` | How long Water Breathing lasts at levels 1, 2 and 3, in milliseconds. |

### Net Maker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Net Maker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/3-net-maker.7ea456e4a0c1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: fishing rods you craft can roll a Masterwork bonus (extra durability), as Grand Artisan's tools and armor do. With Deep Fortune, each catch on a Masterwork rod has an extra chance to also bring a bonus item and some experience orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.05, 0.1, 0.15` | Extra bonus chance per catch at levels 1, 2 and 3. |
| `bonusXp` | `4` | Experience orbs a bonus catch awards, as Fisher's Fantasy does. |

## Stealth {#stealth .pt-4 .pt-md-0}

Crafting leading Stealth makes the **Silent Artisan**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#crafting)

[← Previous](/adapt/mutation-abilities/crafting#seaborne "Tidal Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#swords "Bladed Artisan")

**Smoke Hem**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Hem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem.bd88329e8da4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoke Hem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem.f52060f57e78-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Felt Lining

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felt Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining.86e68b70b119-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felt Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining.e9a68a31d9f1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: armor you craft carries your mark. While you wear enough of your own marked pieces and are not sneaking, a mob that is not facing you cannot start targeting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `piecesByLevel` | `4, 3, 2` | Own crafted pieces needed at levels 1, 2 and 3. |
| `lookingAlignment` | `0.3` | How squarely a mob must face you to still notice you, from -1 to 1. |

### Soft Soles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Soles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-soft-soles.58b5a45d69a6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: boots you craft carry your mark. While you wear your own marked boots, sculk sensors and shriekers do not pick up your footsteps, from level 2 also your landings, swimming and splashing, and at level 3 your eating, drinking and handling of items.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `quietWindowMillis` | `4000` | After a hushed vibration, how long later ones are hushed without a new cue, in milliseconds. |

### Skull Mask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Mask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask.2be3212a9bff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Mask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask.906948071a9e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a zombie head, skeleton skull, creeper head or wither skeleton skull you craft with Craftable Skulls works as a mask. Wearing it, mobs of that kind (their variants such as husks and strays included) ignore you until you come close, though a mob you hit still fights back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `noticeDistanceByLevel` | `8, 5, 2` | Blocks within which a mob of the mask's kind still notices you at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Crafting leading Swords makes the **Bladed Artisan**. [Swap lead to Swords](/adapt/mutation-abilities/swords#crafting)

[← Previous](/adapt/mutation-abilities/crafting#stealth "Silent Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#taming "Wild Artisan")

### Bladesmith's Bench

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bladesmith's Bench" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/1-bladesmiths-bench.64b512c90496-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: a sword you craft that comes out with Grand Artisan's Masterwork bonus (extra durability shown as Masterwork on the item) also rolls extra attack damage, written on the sword. Repairing two swords together adds up their Heirloom Edge kills (the kills a named sword counts toward its damage bonus).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumByLevel` | `0.5, 0.5, 1` | Least extra attack damage a Masterwork sword rolls at levels 1, 2 and 3. |
| `maximumByLevel` | `1, 2, 3` | Most extra attack damage a Masterwork sword rolls at levels 1, 2 and 3. |

### Pocket Whetstone

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pocket Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/2-pocket-whetstone.2312ce38991a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pocket Whetstone" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/2-pocket-whetstone.baf9e5ee0c3f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min.

Sneak and right-click with a sword while holding a grindstone in your off hand to get Whetstone Ritual's sharpening (bonus damage on sword hits for a while) without placing the grindstone. It gives a share of the ritual's bonus and costs no durability or experience levels.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the ritual's sharpness a held grindstone gives at levels 1, 2 and 3. |

### Mended Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mended Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/3-mended-edge.0c415ce651bc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each mob you kill with a sword that carries a Masterwork bonus (extra durability shown as Masterwork on the item) restores some of the sword's durability. Player kills do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `1, 2, 3` | Durability regained per kill at levels 1, 2 and 3. |

## Taming {#taming .pt-4 .pt-md-0}

Crafting leading Taming makes the **Wild Artisan**. [Swap lead to Taming](/adapt/mutation-abilities/taming#crafting)

[← Previous](/adapt/mutation-abilities/crafting#swords "Bladed Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#tragoul "Sanguine Artisan")

### Fitted Tack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fitted Tack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/1-fitted-tack.575099a42ef5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8.5 s, 7 s, 5 s at levels 1, 2 and 3.

Passive: saddles, wolf armor and horse armor you craft can roll a Masterwork bonus, as Grand Artisan's tools and armor do. With Alpha, when a mob or player hurts a pet wearing a Masterwork piece, the pet heals extra on top of Alpha's healing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8500, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healScaleByLevel` | `1.25, 1.5, 2` | Tame Regeneration healing times this for a pet in Masterwork tack, at levels 1, 2 and 3. |

### Crafted Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crafted Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/2-crafted-treats.87660808b82a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: food you craft becomes a treat. Right-click one of your pets with a treat to use it up: the pet heals a good amount, whatever it normally eats, and gets Speed for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMillisByLevel` | `5000, 10000, 15000` | How long a treat speeds the pet at levels 1, 2 and 3, in milliseconds. |
| `healing` | `8` | Health a treat restores, twice what a plain feed gives. |
| `speedAmplifier` | `0` | Speed amplifier a treat gives, 0 for Speed I. |
| `dishes` | `"bread", "cookie", "pumpkin_pie", "cake", "baked_potato", "mushroom_stew", "beetroot_soup", "rabbit_stew"` | Dishes that count as food besides what the server calls edible, as ids without the minecraft prefix. |

### Pet Collar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar.19f76cf1a06a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar.c1e5de58f39d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s.

Craft a Pet Collar and put it on a pet by right-clicking your pet with it, up to a cap of collared pets. Sneak and right-click the air holding another collar to teleport every collared pet in a loaded area to you. It needs One Mind. A collared pet that dies or passes to another owner frees its collar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 30000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `1, 2, 3` | Pets you can collar at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Crafting leading TragOul makes the **Sanguine Artisan**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#crafting)

[← Previous](/adapt/mutation-abilities/crafting#taming "Wild Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#unarmed "Iron-Fisted Artisan")

### Blood Set Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Set Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/1-blood-set-craft.659a8a5633bf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak as you pick up a blood globe from Bone Harvest to save it. Place a saved globe in your off hand and craft one tool or piece of armor. A blood globe can give the item a high Masterwork durability bonus, guaranteed at level 3. A bone globe from Charnel Compactor refunds one of each plain stackable ingredient. For example, crafting an iron pickaxe returns one ingot and one stick.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `topShareByLevel` | `0.5, 0.333, 0.25` | Top share of the Masterwork bonus range a blood globe rolls from at levels 1, 2 and 3. |

### Ossuary Repair

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ossuary Repair" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/2-ossuary-repair.3932296ad461-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft a damaged armor piece with the repair recipe this ability adds to mend it, with no anvil and no level cost. With Deathless, each piece mended this way that you wear takes a little off every hit you take, up to a cap for the set.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairPerBoneByLevel` | `8, 12, 16` | Durability each bone restores at levels 1, 2 and 3. |
| `marrowByLevel` | `0.05, 0.1, 0.15` | Marrow Armor bonus written on a mended piece at levels 1, 2 and 3. |
| `marrowShare` | `0.25` | Share of a hit one full point of bonus takes off, standing in for Marrow Armor's own absorb. |
| `mostReduction` | `0.15` | Most of a hit the mended pieces together take off. |

### Charnel Compactor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charnel Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/3-charnel-compactor.8ea87028c491-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and press swap hands while looking at a crafting table to press the bones you carry into bone blocks and your rotten flesh into leather. Every few bone blocks pressed roll for a bone globe, which Blood Set Craft spends from your off hand to hand back one of each material of a tool or armor craft.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonesPerBlock` | `3` | Bones pressed into one bone block. |
| `fleshPerLeather` | `2` | Rotten flesh pressed into one leather. |
| `blocksPerGlobe` | `9` | Bone blocks pressed for each globe roll. |
| `globeChanceByLevel` | `0.333, 0.5, 1` | Chance each roll makes a bone globe at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Crafting leading Unarmed makes the **Iron-Fisted Artisan**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#crafting)

[← Previous](/adapt/mutation-abilities/crafting#tragoul "Sanguine Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#agility "Fleet Seeker")

### Hand Wraps

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hand Wraps" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/1-hand-wraps.6c70c42150c2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft Hand Wraps and hold them in your off hand: your punches with an empty main hand deal extra damage, and each punch uses up one of the uses shown on the wraps. Crafted wraps can roll a Masterwork bonus, as Grand Artisan's tools and armor do, which gives them more uses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 1.5, 2` | Fist damage the wraps add at levels 1, 2 and 3. |
| `punches` | `96` | Punches fresh wraps last before Masterwork adds its points. |

### Stitched Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stitched Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/2-stitched-combo.b0f18bc22558-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stitched Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/2-stitched-combo.69eb5e8e515b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Unbroken Combo, your punches with an empty main hand deal extra damage when the Hand Wraps in your off hand carry a Masterwork bonus. A bigger bonus adds more damage, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most damage steps at levels 1, 2 and 3. |
| `pointsPerStack` | `25` | Masterwork points per damage step. |
| `damagePerStack` | `0.05` | Damage each step adds, as a share of the punch. |

### Quick Rewrap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quick Rewrap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/3-quick-rewrap.6e004570bf06-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you punch with an empty main hand and the Hand Wraps in your off hand are worn out, they rewrap at once from string in your inventory, restoring part of their uses, so that punch already counts. It needs Titan Fists.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stringByLevel` | `3, 2, 1` | String one rewrap uses at levels 1, 2 and 3. |
| `restoredByLevel` | `0.5, 0.75, 1` | Share of the wraps' durability restored at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Crafting's Fuel takes 1 iron nugget. The settings are in `adaptations/adapt/crafting/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `1` | Iron nuggets taken per use. |

## See also

[← Chronos](/adapt/mutation-abilities/chronos) · [All mutations](/adapt/mutation-abilities) · [Discovery →](/adapt/mutation-abilities/discovery)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Crafting upgrades](/adapt/upgrades/crafting). Skill: [Crafting](/adapt/17-skill-crafting).
