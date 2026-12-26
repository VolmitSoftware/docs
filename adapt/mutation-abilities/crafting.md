---
title: "Mutation Abilities - Crafting"
description: "The abilities of every mutation Crafting leads"
published: true
date: 2026-12-23T18:49:13.000Z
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

### Cut for Motion

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cut for Motion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion.cda19f265af3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cut for Motion" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion.88fd4777525a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cut for Motion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion-pack.7bd2127e51ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cut for Motion, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion-pack.f85065b9beec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cut for Motion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion-plain.4beee49859ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cut for Motion, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/1-cut-for-motion-plain.6bdc8fec0bb6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Air Dash](/adapt/11-skill-agility#air-dash-agility-air-dash).

A hit that lands just after you Air Dash, release a wall jump, vault or slide misses you, as long as you wear armor you crafted. Each dodge wears that armor a little.

How to use: Air Dash, wall jump, vault or slide just before a hit lands.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `500, 600, 750` | Milliseconds after an Air Dash, wall jump, Vault or slide that a hit is dodged, at levels 1, 2 and 3. |
| `wearByLevel` | `8, 6, 4` | Durability worn from your marked armor per dodge at levels 1, 2 and 3, taken from Masterwork bonus first. |
| `dodgeableCauses` | `"ENTITY_ATTACK", "ENTITY_SWEEP_ATTACK", "PROJECTILE", "BLOCK_EXPLOSION", "ENTITY_EXPLOSION"` | Damage causes a dodge can cancel, by name. |
| `slipBlocks` | `1` | Blocks the dodge slips you sideways. |
| `awayShare` | `0.4` | Share of the slip that points away from the source rather than to the side. |
| `contactReach` | `0.6` | Blocks toward the source where the missed hit is drawn. |
| `contactHeight` | `1.1` | Height above the feet where the missed hit is drawn. |

### Catwalk

<div class="adapt-demo">
<video aria-label="First-person demonstration of Catwalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk.d180a29a63c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Catwalk" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk.23727e26c10a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Catwalk, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk-pack.ba71d7a549a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Catwalk, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk-pack.a9c439d1f218-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Catwalk, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk-plain.91883aa800a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Catwalk, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/2-catwalk-plain.eb59cd1b048f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3, counted from when it ends. Requires [Air Dash](/adapt/11-skill-agility#air-dash-agility-air-dash).

Air Dash over a drop while wearing boots you made and a walkway unrolls along your dash and on ahead while you sprint, climbing or falling with your look. Each block wears your boots a little and crumbles soon after you leave it.

How to use: Air Dash over a drop, then keep sprinting.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBlocksByLevel` | `12, 20, 28` | Most walkway blocks per dash at levels 1, 2 and 3. |
| `minDrop` | `3` | Blocks the ground must lie below your feet, after a sprint jump's height, for a dash to start a walkway. |
| `jumpClearance` | `1.25` | Height a sprint jump lifts the feet, taken off the measured drop. |
| `maxPitchDegrees` | `30` | Steepest look up or down, in degrees, the walkway follows. |
| `risePerBlock` | `0.5` | Blocks of rise or fall per block forward at the steepest look. |
| `leadBlocks` | `2.5` | Blocks the walkway keeps laid ahead of you. |
| `lingerMillis` | `6000` | Milliseconds a walkway block stays after you leave it. |
| `wearPerBlock` | `1` | Boot durability per walkway block, taken from the Masterwork bonus first. |

### Wound Spring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wound Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring.9363827a2b3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wound Spring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring.afceab439b6f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wound Spring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring-pack.29e900a98c76-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wound Spring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring-pack.b864a8d313dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wound Spring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring-plain.53ce0c3512e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wound Spring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-agility/3-wound-spring-plain.97c49433e258-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Air Dash](/adapt/11-skill-agility#air-dash-agility-air-dash).

When Air Dash is out of charges, your Air Dash input fires an extra dash, one iron nugget each, up to three before you land on solid ground. Wall grabs, latches and wall jumps do not refill them.

How to use: Use your Air Dash input in mid-air with no charges left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraDashesByLevel` | `1, 2, 3` | Springs per airtime at levels 1, 2 and 3. |
| `strengthByLevel` | `0.7, 0.85, 1` | Share of the dash's strength a spring throws with at levels 1, 2 and 3. |
| `minAirTicks` | `4` | Ticks off the ground before a landing on solid ground winds the springs back. |
| `ringBehind` | `0.5` | Blocks behind you where the spring's ring is drawn. |
| `ringHeight` | `0.9` | Height above the feet where the spring's ring is drawn. |

## Architect {#architect .pt-4 .pt-md-0}

Crafting leading Architect makes the **Stonewrought Artisan**. [Swap lead to Architect](/adapt/mutation-abilities/architect#crafting)

[← Previous](/adapt/mutation-abilities/crafting#agility "Fleet Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#axes "Cleaving Artisan")

### Prefab Crate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prefab Crate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/1-prefab-crate.5a8835a0247c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Prefab Crate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/1-prefab-crate-pack.c8aa6aa90d3c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Prefab Crate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/1-prefab-crate-plain.87e569e468e1-pov.webm" muted loop playsinline controls preload="none"></video>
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

### Bill of Materials

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bill of Materials" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/2-bill-of-materials.86ad94bb53c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bill of Materials, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/2-bill-of-materials-pack.d982e58283e3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bill of Materials, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/2-bill-of-materials-plain.50b7c7733fa2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Your build tools take the blocks they are missing from your ender chest and the containers around you, and erased or folded blocks go back into the chest they came from.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 32, 48` | Blocks around you containers are used from at levels 1, 2 and 3. |
| `maxContainers` | `64` | Most containers one scan uses, nearest first. |
| `enderChest` | `true` | Whether the ender chest is drawn from before the containers. |
| `scanMillis` | `1000` | Milliseconds a list of containers in range is reused. |
| `cueGapMillis` | `500` | Milliseconds between flight cues for the same container. |
| `settleTicks` | `1` | Ticks after an erase before returned blocks are sorted into storage. |

### Surveyor's Reach

<div class="adapt-demo">
<video aria-label="First-person demonstration of Surveyor&#x27;s Reach" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/3-surveyors-reach.7dd05fae4a14-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Surveyor&#x27;s Reach, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/3-surveyors-reach-pack.c910e17e9937-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Surveyor&#x27;s Reach, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-architect/3-surveyors-reach-plain.19c0f3122679-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Chalk Line, Builder's Wand and Prefab Crates set points and place from much farther away. Breaking reach is unchanged.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `64, 80, 96` | Blocks Architect aims reach while an Architect tool is in hand, at levels 1, 2 and 3. |
| `cueTicks` | `10` | Ticks the chalk line to a far point stays drawn. |

## Axes {#axes .pt-4 .pt-md-0}

Crafting leading Axes makes the **Cleaving Artisan**. [Swap lead to Axes](/adapt/mutation-abilities/axes#crafting)

[← Previous](/adapt/mutation-abilities/crafting#architect "Stonewrought Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#blocking "Shielded Artisan")

### Axe Volley

<div class="adapt-demo">
<video aria-label="First-person demonstration of Axe Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley.e89bf0e82214-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Axe Volley" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley.f0baa50dfea8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Axe Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley-pack.e7716e4ffd13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Axe Volley, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley-pack.544373203f51-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Axe Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley-plain.dcf137bf3b44-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Axe Volley, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/1-axe-volley-plain.1a59c7592637-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

When you throw an axe with Worldsplitter, the other axes you crafted on your hotbar fly with it in a fan. Each one smashes where it lands and returns to its slot.

How to use: Throw an axe with Worldsplitter while axes you crafted sit in your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraAxesByLevel` | `1, 2, 3` | Extra marked axes that fly with the throw at levels 1, 2 and 3. |
| `fanDegrees` | `10` | Degrees between neighbouring axes of the fan. |
| `volleyWindowMillis` | `6000` | Milliseconds after a volley in which a player it hits takes at most one smash and one axe strike from it. |
| `cueReach` | `0.6` | Blocks ahead of the eyes where each extra axe's launch is drawn. |
| `cueDrop` | `0.35` | Blocks below the eyes where each extra axe's launch is drawn. |
| `whooshPitch` | `1.3` | Pitch of the first extra axe's whoosh. |
| `whooshPitchStep` | `0.1` | Pitch added for each later extra axe's whoosh. |

### Balanced Haft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Balanced Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft.5fa7db81e183-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Balanced Haft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft.e5376b0494a7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Balanced Haft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft-pack.4032c7d3d5f4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Balanced Haft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft-pack.23bc2e580d80-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Balanced Haft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft-plain.e5913f62a9e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Balanced Haft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/2-balanced-haft-plain.fa981e7a1186-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Axes you crafted swing faster in your hands, a little less against players. A shield you disable stays safe from you for a few seconds after it comes back up.

How to use: Hold an axe you crafted.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.2, 0.35, 0.5` | Attack speed added to a held axe you crafted at levels 1, 2 and 3, as a share of its base. |
| `playerSpeedByLevel` | `0.1, 0.18, 0.25` | Attack speed a swing at a player counts with at levels 1, 2 and 3, as a share of the axe's base. |
| `shieldDisableSpacingMillis` | `8000` | Milliseconds after you disable a shield before your axe can disable it again. |

### Unmaking Blow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unmaking Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow.39ebf0e12a14-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unmaking Blow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow.de0657f97b98-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unmaking Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow-pack.78ea5b0b5ad5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unmaking Blow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow-pack.901e1bcfac42-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unmaking Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow-plain.263a613de5a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unmaking Blow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-axes/3-unmaking-blow-plain.ce2f045d5ad4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

An axe hit on a creature at full shred tears off its best armor piece for good and hits harder. Players only take durability loss on that piece.

How to use: Hit a creature with an axe once your Sunder or Sundering Cleave shred on it is full.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mobBonusByLevel` | `4, 6, 8` | Damage added to the blow on a creature at levels 1, 2 and 3. |
| `playerBonusByLevel` | `2, 3, 4` | Damage added to the blow on a player at levels 1, 2 and 3. |
| `playerWearShareByLevel` | `0.08, 0.12, 0.16` | Share of a player's armor piece's maximum durability the blow takes at levels 1, 2 and 3. |
| `spacingMillisByLevel` | `6000, 5000, 4000` | Milliseconds before the same target can be unmade again at levels 1, 2 and 3. |
| `maxTracked` | `256` | Most targets one player's spacing remembers at once. |

## Blocking {#blocking .pt-4 .pt-md-0}

Crafting leading Blocking makes the **Shielded Artisan**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#crafting)

[← Previous](/adapt/mutation-abilities/crafting#axes "Cleaving Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#brewing "Distilled Artisan")

### Spare Strap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Strap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/1-spare-strap.fb6269fab364-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spare Strap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/1-spare-strap-pack.1b8ba3b100fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spare Strap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/1-spare-strap-plain.d4cd0fdbd2c6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 14 s, 8 s at levels 1, 2 and 3.

When your off-hand shield is knocked down by an axe or breaks, a spare from your inventory or backpack straps on at once. The knocked shield cannot block until its own time is up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 14000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `raisedFromLevel` | `3` | Level from which a spare straps on already raised when you were holding block. |
| `settleTicks` | `2` | Ticks after a disable before a cooldown another hook put on the shield type moves onto the knocked shield. |
| `blockPitch` | `1.6` | Pitch of the shield clack when the spare locks in. |
| `flickSpread` | `0.12` | Spread of the leather flecks at the off hand. |
| `flickSpeed` | `0.06` | Speed of the leather flecks at the off hand. |
| `packRingSize` | `0.5` | Size in blocks of the strap ring resource pack viewers see. |
| `packRingTicks` | `5` | Ticks the strap ring resource pack viewers see is held. |

### Tower Brace

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tower Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace.6294c3142be6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tower Brace" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace.e6c23d138578-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tower Brace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace-pack.e3b26badbf13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tower Brace, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace-pack.e41535989c6d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tower Brace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace-plain.58e3c0423b90-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tower Brace, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/2-tower-brace-plain.0e4b609a0bda-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Bastion Stance](/adapt/14-skill-blocking#bastion-stance-blocking-bastion-stance).

Stand your ground in Bastion Stance with a shield you crafted and it blocks hits from the side, then from every side. Hits off the front cost double durability, and at the top level shots blocked that way are turned away.

How to use: Hold Bastion Stance with a shield you crafted and stand still.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcDegreesByLevel` | `135, 180, 180` | Degrees from your facing within which a hit is blocked at levels 1, 2 and 3; 180 covers every side. |
| `wearMultiplier` | `2` | Shield wear for a side or rear block, as a multiple of a front block's. |
| `deflectFromLevel` | `3` | Level from which a shot blocked off the front arc is turned away from you. |
| `stillBlocks` | `0.2` | Blocks your feet may drift before the brace drops. |
| `stillTicks` | `10` | Ticks your feet must stay set before the brace holds. |
| `axeDisableTicks` | `100` | Ticks an axe hit from the side or back disables the shield for. |
| `deflectShare` | `0.6` | Share of a deflected shot's speed it keeps. |
| `minDeflectSpeed` | `0.5` | Least speed in blocks per tick a deflected shot leaves with. |
| `deflectLift` | `0.15` | Upward speed added to a deflected shot. |
| `sideBlockPitch` | `0.7` | Pitch of the shield clang for a side or rear block. |
| `watchTicks` | `5` | Ticks between checks for the brace ring while in Bastion Stance. |
| `ringRadius` | `0.7` | Radius in blocks of the brace ring. |
| `ringTicks` | `10` | Ticks the brace ring resource pack viewers see is held. |

### Rim Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rim Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/3-rim-throw.ec0c6b8f29fc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rim Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/3-rim-throw-pack.c3454f9fe833-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rim Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-blocking/3-rim-throw-plain.82e760576338-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 7 s, 6 s at levels 1, 2 and 3.

Sneak and left-click the air to throw the shield you crafted. It rebounds between enemies, hits harder for its Masterwork, and returns. You cannot block while it flies.

How to use: Sneak and left-click the air with a shield you crafted in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 7000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `targetsByLevel` | `2, 3, 4` | Creatures the disc can hit at levels 1, 2 and 3. |
| `damageByLevel` | `4, 6, 8` | Damage each hit deals at levels 1, 2 and 3, before the Masterwork bonus. |
| `pointsPerDamage` | `40` | Masterwork points per point of bonus damage. |
| `maxBonus` | `4` | Most bonus damage the Masterwork points give. |
| `chainRange` | `6` | Blocks from the last creature hit within which the disc finds the next. |
| `throwRange` | `16` | Blocks the first creature may stand from you. |
| `aimDegrees` | `20` | Degrees off your aim the first creature may stand. |
| `flightTicks` | `24` | Ticks from the throw until the shield is back on your arm; you cannot block meanwhile. |
| `durabilityCost` | `6` | Shield durability each throw costs. |
| `staggerTicks` | `10` | Ticks a struck creature is staggered. |
| `staggerAmplifier` | `2` | Slowness amplifier of the stagger. |
| `staggerKnockback` | `0.3` | Knockback of the stagger. |
| `spinDegreesPerTick` | `60` | Degrees the disc turns each tick. |
| `discScale` | `0.8` | Scale of the flying disc. |
| `viewRange` | `48` | Blocks within which players see the disc. |
| `whirPitch` | `1.4` | Pitch of the throw's whir. |

## Brewing {#brewing .pt-4 .pt-md-0}

Crafting leading Brewing makes the **Distilled Artisan**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#crafting)

[← Previous](/adapt/mutation-abilities/crafting#blocking "Shielded Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#chronos "Timeless Artisan")

### Brewed Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brewed Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/1-brewed-rations.6e2d6f56bf2e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brewed Rations, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/1-brewed-rations-pack.08def971ddda-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brewed Rations, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/1-brewed-rations-plain.0cafbfecf8ca-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft a food with a potion and you get portions that each give the potion's effect when eaten, for part of its length. Portions of an instant effect stack to 16.

How to use: Craft a food and a potion together at a table.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `portionsByLevel` | `2, 3, 4` | Portions one food and one potion make at levels 1, 2 and 3. |
| `lengthByLevel` | `0.5, 0.75, 1` | Share of the potion's length each portion gives at levels 1, 2 and 3. |
| `instantStackSize` | `16` | Largest stack of portions that carry an instant effect such as Healing. |

### Laced Steel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laced Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel.24d330153b71-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Laced Steel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel.b57764838705-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Laced Steel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel-pack.394f2944486c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Laced Steel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel-pack.0297df76009c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Laced Steel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel-plain.fc02798e79f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Laced Steel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/2-laced-steel-plain.4df203c7b463-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft a sword, axe, mace, spear or trident with a harmful potion and the weapon is coated. Each hit gives the target the potion's effects for a share of their length.

How to use: Craft a melee weapon and a harmful potion together at a table.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `32, 48, 64` | Landed hits a coating lasts at levels 1, 2 and 3. |
| `durationShareByLevel` | `0.3, 0.4, 0.5` | Share of the potion's length each hit gives at levels 1, 2 and 3. |
| `harmingDamageByLevel` | `2, 3, 4` | Magic damage per hit from a coating of Instant Harming at levels 1, 2 and 3. |
| `playerDurationShare` | `0.5` | Share of the length a player takes compared with a creature. |
| `witherPlayerCapTicks` | `60` | Longest Wither a hit gives a player, in ticks. |
| `harmingSpacingMillis` | `500` | Milliseconds between two Instant Harming damages from one player. |
| `minEffectTicks` | `20` | Shortest length an effect carries, in ticks. |
| `hitHeightShare` | `0.6` | Height of the hit puff on the target, as a share of its height. |
| `packRingSize` | `0.9` | Size of the pack ring drawn when a weapon is coated, in blocks. |
| `packRingTicks` | `8` | Ticks the pack ring stays. |

### Steeped Lining

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining.e23502c6cd02-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining.77d611b945c3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steeped Lining, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining-pack.a142c3642f3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steeped Lining, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining-pack.e60aaae5bd71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steeped Lining, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining-plain.f69c59f91c77-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steeped Lining, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-brewing/3-steeped-lining-plain.e04339986130-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Craft armor with a beneficial potion and the piece gives you that effect for as long as you wear it, until its steeped time runs out. Steep again to refill.

How to use: Craft an armor piece and a potion together at a table.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `storeMultiplierByLevel` | `2, 3, 4` | Times the potion's full length one potion adds to a piece's store at levels 1, 2 and 3. |
| `maxPotionsStored` | `3` | Most potions' worth of store one piece holds. |
| `allowed` | `"speed:2", "haste:2", "strength:2", "jump_boost:2", "night_vision:1", "water_breathing:1", "fire_resistance:1", "slow_falling:1", "luck:2", "resistance:1", "regeneration:1"` | Effects that can be steeped, each as a name and the highest level, such as speed:2. |
| `applyTicks` | `600` | Most ticks one renewal gives the effect. |
| `renewBelowTicks` | `200` | Ticks left on the effect under which it is renewed. |
| `driftEveryPasses` | `2` | Passes between two drifts of colour from a steeped piece; a pass is two seconds. |
| `packRingSize` | `0.9` | Size of the pack ring drawn when a piece is steeped, in blocks. |
| `packRingTicks` | `8` | Ticks the pack ring stays. |

## Chronos {#chronos .pt-4 .pt-md-0}

Crafting leading Chronos makes the **Timeless Artisan**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#crafting)

[← Previous](/adapt/mutation-abilities/crafting#brewing "Distilled Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#discovery "Wayfaring Artisan")

### Clockwork Double

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clockwork Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double.0e92321af86b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clockwork Double" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double.30d414c99871-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clockwork Double, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double-pack.1eb14a2a798d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clockwork Double, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double-pack.3ed896915482-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clockwork Double, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double-plain.837bfcdb975b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clockwork Double, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/1-clockwork-double-plain.93c420a243cb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Spend stored time to wind up a clockwork double in your crafted armor. It draws nearby mobs and repeats your blows with the other weapon you crafted on your hotbar.

How to use: Sneak and left-click air holding a clock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsCost` | `20` | Stored seconds a wind-up takes from a carried Time in a Bottle. |
| `durationTicksByLevel` | `160, 200, 240` | Ticks the double stands at levels 1, 2 and 3. |
| `echoShareByLevel` | `0.45, 0.6, 0.75` | Share of the hotbar weapon's damage each echo deals at levels 1, 2 and 3. |
| `radius` | `6` | Blocks from the double within which your hits are echoed. |
| `echoDelayTicks` | `5` | Ticks between your hit and the double's echo. |
| `playerShare` | `0.5` | Share of the echo's damage a player takes. |
| `fistDamage` | `1` | Damage an echo deals with no crafted weapon on the hotbar. |
| `hotbarSlots` | `9` | Hotbar slots searched for the echo weapon. |
| `fireTicksPerLevel` | `80` | Burn ticks per Fire Aspect level on an echo. |
| `knockbackPerLevel` | `0.5` | Push per Knockback level on an echo, in blocks per tick. |
| `knockbackLift` | `0.1` | Lift added to an echo's knockback, in blocks per tick. |
| `tauntRadius` | `8` | Blocks within which hostile mobs turn on the double when it appears. |
| `tauntTicks` | `40` | Ticks the mobs stay on the double. |
| `baseHealth` | `20` | The double's health before the Masterwork bonus. |
| `healthPerPoints` | `20` | Masterwork points on your worn armor per extra point of health. |
| `maxHealth` | `40` | Most health the double can have. |
| `tickPeriod` | `10` | Ticks between clock beats while the double stands. |
| `chestHeight` | `1.2` | Height of the clock beat above the feet, in blocks. |
| `viewRange` | `48` | Blocks within which players see the double. |

### Practiced Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Practiced Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands.502f74c51a9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Practiced Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands.0c9dcbf66dcf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Practiced Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands-pack.6a0ae9f9a9ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Practiced Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands-pack.84f4f8ff6ff0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Practiced Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands-plain.04e160f76420-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Practiced Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/2-practiced-hands-plain.250902e87463-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Food, crossbows and shields you crafted are quicker in your hands: you eat faster, load faster and block sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `eatShareByLevel` | `0.6, 0.5, 0.4` | Share of the normal eating time your crafted food takes at levels 1, 2 and 3. |
| `minEatTicks` | `12` | Fewest ticks a hurried eat can take. |
| `crossbowShareByLevel` | `0.8, 0.7, 0.6` | Share of the normal charge time your crafted crossbows take at levels 1, 2 and 3. |
| `instantShieldFromLevel` | `2` | Level from which shields you crafted block from the first tick of raising. |
| `eatTicks` | `32` | Vanilla ticks to eat most food. |
| `quickEatItems` | `"minecraft:dried_kelp"` | Foods vanilla eats in the short time. |
| `quickEatTicks` | `16` | Vanilla ticks to eat the quick foods. |
| `slowEatItems` | `"minecraft:honey_bottle"` | Foods vanilla takes longer to finish. |
| `slowEatTicks` | `40` | Vanilla ticks to finish the slow foods. |
| `excludedItems` | `"minecraft:potion", "minecraft:milk_bucket", "minecraft:ominous_bottle"` | Items that count as food to the game but are not hurried. |
| `crossbowChargeTicks` | `25` | Vanilla ticks a crossbow takes to charge without Quick Charge. |
| `quickChargeTicksPerLevel` | `5` | Ticks each Quick Charge level takes off the charge. |
| `crossbowReleaseTicks` | `3` | Ticks a crossbow's use runs past its charge. |
| `raiseCheckTicks` | `2` | Ticks after raising at which a shield no longer raised loses its stamp. |

### Unexploded

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unexploded" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded.4f8cdb4f9df1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unexploded" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded.528ba969f1a8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unexploded, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded-pack.d114fcebaf84-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unexploded, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded-pack.07c777a61d94-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unexploded, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded-plain.f2e6d742f6df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unexploded, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-chronos/3-unexploded-plain.4335b5389aba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and right-click with a clock soon after an explosion or fire to rewind the blocks it destroyed nearby, paying stored time.

How to use: Sneak and right-click a block holding a clock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `120000, 300000, 600000` | How long after the loss a block can be rewound at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 16, 24` | Blocks from the clicked block within which losses are rewound at levels 1, 2 and 3. |
| `blocksPerSecond` | `16` | Blocks rewound per stored second paid. |
| `spreadTicks` | `40` | Ticks the rewind is spread over. |
| `maxPerTick` | `64` | Most blocks placed in one tick. |
| `maxPerChunk` | `4096` | Most lost blocks remembered per chunk. |
| `neverRestored` | `"minecraft:tnt", "minecraft:respawn_anchor"` | Blocks never rewound, besides anything that holds items and beds. |
| `droplessInBlasts` | `"minecraft:tnt"` | Blocks that drop nothing when a blast takes them, as primed TNT. |

## Discovery {#discovery .pt-4 .pt-md-0}

Crafting leading Discovery makes the **Wayfaring Artisan**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#crafting)

[← Previous](/adapt/mutation-abilities/crafting#chronos "Timeless Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#enchanting "Runic Artisan")

### Studied Plate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Plate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate.41ea84c30164-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Plate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate.57134ed8f788-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Studied Plate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate-pack.147e15ded866-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Studied Plate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate-pack.9503f7c1263c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Studied Plate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate-plain.e3867416b50d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Studied Plate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/1-studied-plate-plain.44cd99fb7610-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Explorer's Luck](/adapt/upgrades/discovery#explorers-luck-upgraded-discovery-explorers-luck).

Armor you crafted takes less damage from every species you have banked damage against, more with more crafted pieces worn. Players are never affected.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1, 1.5, 2` | Times the species' banked damage cut from each hit with four crafted pieces worn, at levels 1, 2 and 3. |
| `pieceShare` | `0.25, 0.5, 0.75, 1` | Share of the full cut with one, two, three and four of your crafted pieces worn. |
| `maxShare` | `0.6` | Most of one hit the cut can take, as a share of the hit. |
| `cueSpacingMillis` | `250` | Shortest time between two cut effects on one player, in milliseconds. |
| `faceOffset` | `0.3` | How far toward the attacker the effect sits off the body, in blocks. |
| `fallbackMotes` | `4` | Ink motes in the cut effect on plain clients. |
| `packRingSize` | `0.35` | Size of the pack ring drawn on a cut, in blocks. |
| `packRingTicks` | `6` | Ticks the pack ring stays. |

### Seam Finder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seam Finder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder.128ebaf83190-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seam Finder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder.a3ab39b12558-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seam Finder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder-pack.aa656bcecd96-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seam Finder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder-pack.2d4982f22179-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seam Finder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder-plain.524f69c5a49e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seam Finder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/2-seam-finder-plain.02e9a2f2a784-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Omniscience](/adapt/upgrades/discovery#omniscience-upgraded-discovery-omniscience).

Look at a creature for a second, then hit it with a weapon you crafted: the blow ignores its armor and lands as a critical. Against players it ignores part of the armor.

How to use: Rest Omniscience's readout on a creature, then hit it with a weapon or arrow from gear you crafted.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyTicks` | `20` | Ticks the readout must rest on a creature before it is studied. |
| `windowTicks` | `120` | Ticks a study stays open after the readout last rested on the creature. |
| `criticalMultiplier` | `1.5` | Damage multiplier of the forced critical against creatures; a hit that is already critical is not raised again. |
| `playerArmorIgnoreByLevel` | `0.25, 0.35, 0.5` | Share of a player's armor and toughness the hit ignores at levels 1, 2 and 3. |
| `spacingMillisByLevel` | `6000, 5000, 4000` | Milliseconds before the same target can take another seam hit, at levels 1, 2 and 3. |
| `spacingMemory` | `32` | Targets remembered per player before spent spacing is cleared. |
| `studyCueTicks` | `12` | Ticks the study mark draws on the player's own client. |
| `fallbackSpecks` | `4` | Dust specks in the plain-client effects. |
| `fallbackCrits` | `6` | Critical sparks in the plain-client hit. |

### Relic Settings

<div class="adapt-demo">
<video aria-label="First-person demonstration of Relic Settings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings.fe4f1c1bbcf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Relic Settings" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings.32cf3bb3d1dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Relic Settings, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings-pack.fc6b9a550935-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Relic Settings, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings-pack.bdaf2c34db6f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Relic Settings, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings-plain.d10aa581ad19-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Relic Settings, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-discovery/3-relic-settings-plain.bd12729ea61b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Grand Artisan](/adapt/upgrades/crafting#grand-artisan-upgraded-crafting-grand-artisan).

Set a relic you found into gear you crafted at the smithing table: an Echo Shard, Heart of the Sea, Heavy Core, Dragon Head, or a found Silence or Eye template. Each gives that piece a power. More settings at higher levels.

How to use: With Grand Artisan, put armor you crafted, its own material and a relic in a smithing table.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `relics` | `"echo_shard", "heart_of_the_sea", "heavy_core", "dragon_head", "silence", "eye"` | Relics that can be set: echo_shard, heart_of_the_sea, heavy_core, dragon_head, silence and eye. |
| `settingsByLevel` | `1, 2, 4` | Set relics that act at levels 1, 2 and 3, counting pieces you crafted, worn or carried, at the table. |
| `detectionScale` | `0.5` | Share of a hostile mob's sight range at which it notices a player wearing a Silence setting. |
| `conduitTicks` | `60` | Ticks of Conduit Power one renewal gives a wet player wearing a Heart of the Sea setting. |
| `conduitRenewTicks` | `30` | Ticks left on Conduit Power under which it is renewed. |
| `markSpacingMillis` | `2000` | Shortest time between two marks of one relic's trait acting, in milliseconds. |
| `fallbackSpecks` | `6` | Dust specks in the plain-client setting effect. |
| `brushWindowMillis` | `500` | Milliseconds after a brush finishes in which a trim template dropped beside it counts as found. |
| `brushReach` | `1.5` | Blocks from a brushed block's centre within which its dropped find is stamped found. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Crafting leading Enchanting makes the **Runic Artisan**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#crafting)

[← Previous](/adapt/mutation-abilities/crafting#discovery "Wayfaring Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#excavation "Earthen Artisan")

### Etched Reforge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Etched Reforge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/1-etched-reforge.82c002c9af80-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Etched Reforge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/1-etched-reforge-pack.d93c342711c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Etched Reforge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/1-etched-reforge-plain.8ce20cfb2a46-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Reforge gear with an enchanted book to write the book's enchantments onto it. At level 3 a Masterwork piece also raises its lowest enchantment one level, once per piece.

How to use: Smithing table, enchanted book in the template slot.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `enchantmentsByLevel` | `1, 2, 3` | Enchantments of the book written at levels 1, 2 and 3, highest level first. |
| `maxLevels` | `"protection:4", "fire_protection:4", "blast_protection:4", "projectile_protection:4", "feather_falling:4", "respiration:3", "depth_strider:3", "thorns:3", "unbreaking:3", "sharpness:5", "smite:5", "bane_of_arthropods:5", "knockback:2", "fire_aspect:2", "looting:3", "sweeping_edge:3", "efficiency:5", "fortune:3", "power:5", "punch:2", "luck_of_the_sea:3", "lure:3", "loyalty:3", "impaling:5", "riptide:3", "quick_charge:3", "piercing:4", "soul_speed:3", "swift_sneak:3", "density:5", "breach:4", "wind_burst:3"` | Highest level each enchantment can be raised to, as id:level without the minecraft prefix. |

### Unpicked Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unpicked Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/2-unpicked-runes.e21f41f077f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unpicked Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/2-unpicked-runes-pack.70e7095d4f8c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unpicked Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/2-unpicked-runes-plain.196f30b8c5d9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Take apart enchanted gear with shears to get its enchantments back as books: the best one at first, all of them at the top level. Curses are lost.

How to use: Sneak and right-click a dropped enchanted item with shears.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `booksByLevel` | `1, 2, 99` | Books returned at levels 1, 2 and 3, best enchantments first; a number past the item's count returns all. |
| `rareFirst` | `"mending", "frost_walker", "swift_sneak", "soul_speed"` | Enchantments that rank ahead of others of the same level, as vanilla names without the minecraft prefix. |
| `cursed` | `"binding_curse", "vanishing_curse"` | Curses, as vanilla names without the minecraft prefix. |
| `allFrom` | `99` | A books count at or above this shows as All in the tooltip. |

### Scribed Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Scribed Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/3-scribed-library.cb00f3637b7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Scribed Library, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/3-scribed-library-pack.f04c71a4fcbd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Scribed Library, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-enchanting/3-scribed-library-plain.5f459dbb3f5a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Enchantments you unpick, reforge or enchant are remembered. Sneak and right-click a crafting table with a book to write any of them again for lapis and levels.

How to use: Sneak and right-click a crafting table holding a book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lapisPerLevelByLevel` | `3, 2, 1` | Lapis per enchantment level of a written book at levels 1, 2 and 3. |
| `xpLevelsPerLevelByLevel` | `3, 2, 2` | Experience levels per enchantment level of a written book at levels 1, 2 and 3. |
| `treasureFromLevel` | `3` | The ability level from which treasure enchantments can be written. |
| `treasure` | `"mending", "frost_walker", "swift_sneak", "soul_speed"` | Treasure enchantments, as vanilla names without the minecraft prefix. |
| `cursed` | `"binding_curse", "vanishing_curse"` | Curses, as vanilla names without the minecraft prefix. |

## Excavation {#excavation .pt-4 .pt-md-0}

Crafting leading Excavation makes the **Earthen Artisan**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#crafting)

[← Previous](/adapt/mutation-abilities/crafting#enchanting "Runic Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#golemancy "Clockwork Artisan")

### Stonebiter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stonebiter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/1-stonebiter.d9b1abf413ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stonebiter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/1-stonebiter-pack.581e5d8d87fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stonebiter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/1-stonebiter-plain.d870dd518940-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A shovel you crafted digs stone like a pickaxe of its tier, and Landshaper carves stone too. Ores are left alone.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stoneBlocks` | `"stone", "netherrack"` | Block ids, without the minecraft prefix, the shovel digs from level 1. |
| `deepBlocks` | `"deepslate", "tuff", "calcite", "granite", "diorite", "andesite", "basalt", "blackstone", "end_stone"` | Block ids, without the minecraft prefix, the shovel also digs from the deep level. |
| `deepFromLevel` | `2` | Level from which the deep blocks join. |
| `shaftFromLevel` | `3` | Level from which Landshaper's sneak shaft passes through the stone. |
| `wrongToolPenalty` | `3.333` | How much slower the game breaks a block with a tool that cannot harvest it. |
| `speedTicks` | `100` | Ticks the stone speed lasts once a dig starts. |
| `maxHaste` | `255` | Highest Haste amplifier used where the break speed attribute is missing. |
| `fallbackDust` | `4` | Dust bits of the stone a plain viewer sees per dig. |

### Earthwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork.9c69f11fb13b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork.07c5edf6e812-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earthwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork-pack.ed8a58fc6dfe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earthwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork-pack.275c0c5558d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earthwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork-plain.a328b1109e19-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earthwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/2-earthwork-plain.b942123fc079-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Sneak and swap hands with a shovel to raise a rampart of packed earth in front of you, from the dirt and mud you carry.

How to use: Sneak and swap hands holding a shovel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Rampart width in blocks at levels 1, 2 and 3. |
| `height` | `3` | Rampart height in blocks. |
| `distance` | `2` | Blocks between you and the rampart. |
| `riseTicks` | `10` | Ticks the rampart takes to rise, bottom row first. |
| `maxDrop` | `2` | Blocks a column may step down to reach the ground over a dip. |
| `dirtItems` | `"dirt", "coarse_dirt", "rooted_dirt", "grass_block", "podzol", "mycelium", "dirt_path"` | Item ids, without the minecraft prefix, laid as coarse dirt. |
| `mudItems` | `"mud", "packed_mud", "muddy_mangrove_roots"` | Item ids, without the minecraft prefix, laid as packed mud. |
| `fallbackDustPerColumn` | `4` | Dust bits per column a plain viewer sees as the rampart rises. |

### Packed Earth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Packed Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/3-packed-earth.69c21d46c158-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Packed Earth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/3-packed-earth-pack.5f994f0faff4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Packed Earth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-excavation/3-packed-earth-plain.7e45442a2cc9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Digging natural earth with a shovel while wearing at least two pieces of armor you crafted builds a layer of absorption hearts that stays until it is hit away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `8, 12, 16` | Most absorption points the layer holds at levels 1, 2 and 3; two points are one heart. |
| `blocksPerPoint` | `4` | Natural blocks dug per absorption point. |
| `fullSetBlocksPerPoint` | `2` | Natural blocks dug per absorption point with a full set of marked armor. |
| `minPieces` | `2` | Marked armor pieces needed to build and keep the layer. |
| `fullSetPieces` | `4` | Marked armor pieces that count as a full set. |
| `pointsPerTamp` | `1` | Absorption points each tamp adds. |
| `checkTicks` | `20` | Ticks between checks that the marked armor is still worn. |
| `renewTicks` | `1200` | Ticks between renewals of the absorption ceiling while the layer stands. |
| `chestHeight` | `1.2` | Height above the feet where the crumbs settle. |
| `fallbackCrumbs` | `5` | Crumbs of the dug block a plain viewer sees per point. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Crafting leading Golemancy makes the **Clockwork Artisan**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#crafting)

[← Previous](/adapt/mutation-abilities/crafting#excavation "Earthen Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#herbalism "Verdant Artisan")

### Golem Armory

<div class="adapt-demo">
<video aria-label="First-person demonstration of Golem Armory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory.d403bfbf4b40-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Golem Armory" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory.b4eaac74818a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Golem Armory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory-pack.7d567710a7c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Golem Armory, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory-pack.4ddd43d36564-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Golem Armory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory-plain.5b8d6d10e31c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Golem Armory, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/1-golem-armory-plain.028b5664c963-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Give your iron, copper and frost golems a weapon and armor you crafted. They fight with its damage, enchantments and protection, and the gear wears as they fight.

How to use: Sneak and right-click your golem holding a weapon or armor piece you crafted; with an empty hand to take the gear back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorSlotsByLevel` | `1, 2, 4` | Armor pieces a golem can wear at levels 1, 2 and 3. |
| `ignoredEnchantments` | `"minecraft:looting", "minecraft:mending"` | Enchantments a golem's gear never uses: its kills drop as with no Looting, and Mending never repairs it. |
| `fireTicksPerLevel` | `80` | Ticks a struck creature burns per Fire Aspect level. |
| `knockbackPerLevel` | `0.5` | Extra push per Knockback level, in blocks per tick. |
| `damagePerArmorPoint` | `4` | Damage a golem takes for each point of durability its armor loses. |
| `fallbackSparkles` | `6` | Sparkles drawn for players without the Adapt client. |

### Field Assembly

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Assembly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly.7d58f3e29060-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Assembly" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly.ec47f777138d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Assembly, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly-pack.d4ec9dcb1f77-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Assembly, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly-pack.7c816e0a95ca-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Assembly, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly-plain.236cec194c57-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Assembly, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/2-field-assembly-plain.87f5e61617a4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and right-click the ground with the Artificer's Crook to assemble an iron sentinel there from ingots you carry. It fights mobs near you for a while, then falls apart.

How to use: Sneak and right-click the ground with the Artificer's Crook.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ingotsByLevel` | `9, 7, 5` | Iron ingots one sentinel costs at levels 1, 2 and 3, from your inventory and then your backpacks. |
| `lifetimeTicksByLevel` | `400, 600, 900` | Ticks a sentinel stands at levels 1, 2 and 3. |
| `maxActiveByLevel` | `1, 1, 2` | Sentinels you may have standing at once at levels 1, 2 and 3. |
| `health` | `100` | Sentinel health, as a vanilla iron golem's. |
| `attack` | `15` | Sentinel attack damage, as a vanilla iron golem's. |
| `reach` | `6` | Farthest blocks from you the clicked ground may be. |
| `watchTicks` | `10` | Ticks between checks of the sentinel's life. |
| `fallbackParts` | `12` | Iron flakes drawn for players without the Adapt client. |

### Fuel Surge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fuel Surge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge.b65bbc0cb235-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fuel Surge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge.e3833fa5d720-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fuel Surge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge-pack.95610e793932-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fuel Surge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge-pack.30c4a2536c2a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fuel Surge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge-plain.697eb96eb2a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fuel Surge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-golemancy/3-fuel-surge-plain.97882b9a4491-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Sneak and right-click air with the Artificer's Crook to overclock every golem you own nearby for a short time: faster, harder-hitting, unshakable and partly healed. Costs iron nuggets per golem.

How to use: Sneak and right-click air with the Artificer's Crook.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radius` | `16` | Blocks from you a golem may stand to surge. |
| `nuggetsPerGolem` | `2` | Iron nuggets each golem costs, from your inventory and then your backpacks. |
| `durationTicksByLevel` | `200, 300, 400` | Ticks a surge lasts at levels 1, 2 and 3. |
| `boostByLevel` | `0.6, 0.8, 1` | Extra attack damage, attack speed and work speed as a share at levels 1, 2 and 3; 1 doubles them. |
| `healShare` | `0.2` | Share of its maximum health a golem heals when its surge starts. |
| `fallbackPuffs` | `8` | Steam puffs drawn per golem for players without the Adapt client. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Crafting leading Herbalism makes the **Verdant Artisan**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#crafting)

[← Previous](/adapt/mutation-abilities/crafting#golemancy "Clockwork Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#hunter "Feral Artisan")

### Gardener's Masterwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gardener's Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork.0d7afa8c73b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gardener&#x27;s Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork.3edf48db8590-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gardener's Masterwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork-pack.a88cbc9c5d08-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gardener&#x27;s Masterwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork-pack.7a7c112c032d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gardener's Masterwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork-plain.a463280ee13a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gardener&#x27;s Masterwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/1-gardeners-masterwork-plain.6b3ac8dbc522-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Harvest & Replant](/adapt/21-skill-herbalism#harvest-replant-herbalism-replant).

Passive: hoes you craft may come out with a reach mark, shown on the hoe, covering a 3 by 3 square or, from a rare roll at level 3, a wider one. While you have Harvest Moon, right-clicking a fully grown crop with a reach hoe also harvests and replants the grown crops in that square around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachChanceByLevel` | `0.5, 0.75, 1` | Share of crafted hoes that roll reach at levels 1, 2 and 3. |
| `topRollChance` | `0.25` | Share of level 3 reach rolls that reach 5 by 5 instead of 3 by 3. |

### Homegrown Portions

<div class="adapt-demo">
<video aria-label="First-person demonstration of Homegrown Portions" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/2-homegrown-portions.4b955475b8cb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Homegrown Portions, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/2-homegrown-portions-pack.4605634b4be5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Homegrown Portions, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/2-homegrown-portions-plain.06e01bb78fa2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: crops you harvest fully grown remember you, and food you craft or smelt from them can give extra portions, a second roll on top of Provisioner's bonus portions (extra food when you craft or cook food).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance of the second roll at levels 1, 2 and 3. |
| `portions` | `1` | Extra portions the second roll gives. |
| `dishes` | `"bread", "cookie", "pumpkin_pie", "cake", "baked_potato", "mushroom_stew", "beetroot_soup", "rabbit_stew", "suspicious_stew"` | Dishes that count as food besides what the server calls edible, as ids without the minecraft prefix. |

### Seed Satchel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seed Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel.5dd1c4d8d353-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seed Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel.08a0ce849ea2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seed Satchel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel-pack.259045bff75d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seed Satchel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel-pack.55b04c918f01-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seed Satchel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel-plain.3ba637eb7384-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seed Satchel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-herbalism/3-seed-satchel-plain.4d136463cabb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Seed Sower](/adapt/21-skill-herbalism#seed-sower-herbalism-seed-sower).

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
<video data-client="pack" aria-label="First-person demonstration of Trophy Forging, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/1-trophy-forging-pack.90e55bbe56b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Forging, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/1-trophy-forging-plain.447e339e33fc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you have Stalker's Trail, drops from mobs you kill remember their kind. A weapon you craft with such a drop is marked with that kind and deals extra damage to it. Arrows and bolts it shoots, and a marked trident you throw, deal the extra damage too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.2, 0.35, 0.5` | Extra damage against the remembered species at levels 1, 2 and 3. |

### Snare Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/2-snare-kit.b5a5ffc25b0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snare Kit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/2-snare-kit-pack.71fc10d09072-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snare Kit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/2-snare-kit-plain.2078018b0b96-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Hunter's Rations, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/3-hunters-rations-pack.d236293a63ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hunter's Rations, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-hunter/3-hunters-rations-plain.f2a847368893-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: meat and fish that drop from mobs you kill, and food you cook or craft from them, give you Speed for a few seconds when you eat them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMillisByLevel` | `12000, 20000, 30000` | How long the speed lasts at levels 1, 2 and 3, in milliseconds. |
| `speedAmplifier` | `1` | Speed amplifier, 0 for Speed I. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Crafting leading Kinetics makes the **Kinetic Artisan**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#crafting)

[← Previous](/adapt/mutation-abilities/crafting#hunter "Feral Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#nether "Infernal Artisan")

### Rolling Workshop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rolling Workshop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/1-rolling-workshop.1f3dfcb0e52d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rolling Workshop, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/1-rolling-workshop-pack.de742251028c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rolling Workshop, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/1-rolling-workshop-plain.99ac416aac46-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Portable Tables](/adapt/17-skill-crafting#portable-tables-crafting-stations).

Passive: when you open a workstation from your hand with Field Workshop (click the air holding it) while moving, your speed and direction are saved, and closing it sends you on with a share of that speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `keptByLevel` | `0.8, 0.9, 1` | Share of your speed given back at levels 1, 2 and 3. |
| `minimumSpeed` | `0.05` | Least speed, in blocks per tick, that counts as moving. |

### Gust Batch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gust Batch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/2-gust-batch.2627cf50bc3b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gust Batch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/2-gust-batch-pack.58eb5bcb75c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gust Batch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/2-gust-batch-plain.59bfa5187913-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: crafting wind charges gives you a few extra per craft, except with shift-click. A wind charge you crafted bursts wider when you throw it, also pushing away mobs and players just outside the normal burst.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraByLevel` | `2, 4, 6` | Extra wind charges per craft at levels 1, 2 and 3. |
| `burstScaleByLevel` | `1.1, 1.2, 1.3` | How much wider a crafted charge bursts at levels 1, 2 and 3. |
| `vanillaRadius` | `2.5` | Blocks a plain wind charge bursts across; only what lies past it gets the extra push. |
| `push` | `0.8` | Outward push given past the plain burst. |
| `lift` | `0.35` | Upward lift given past the plain burst. |

### Ballast Packs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ballast Packs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs.c21c4a5d7029-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ballast Packs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs.b3aa5bb6bce9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ballast Packs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs-pack.2c84288c234d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ballast Packs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs-pack.1b44074b3fb1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ballast Packs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs-plain.8799befcd365-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ballast Packs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-kinetics/3-ballast-packs-plain.3fbea3fce924-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Heavy Frame](/adapt/23-skill-kinetics#heavy-frame-kinetics-heavy-frame).

Backpacks you carry weigh down Heavy Frame's plant: each closes part of the gap to full knockback immunity by how full it is.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perPackGapShareByLevel` | `0.2, 0.26, 0.3` | Share of the gap to full knockback immunity each full backpack closes at levels 1, 2 and 3. |
| `mostPacks` | `3` | Most backpacks' worth that counts. |

## Nether {#nether .pt-4 .pt-md-0}

Crafting leading Nether makes the **Infernal Artisan**. [Swap lead to Nether](/adapt/mutation-abilities/nether#crafting)

[← Previous](/adapt/mutation-abilities/crafting#kinetics "Kinetic Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#pickaxes "Deep Artisan")

### Hellforged Smithing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellforged Smithing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/1-hellforged-smithing.115314667b85-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellforged Smithing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/1-hellforged-smithing-pack.6f169fa2d484-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellforged Smithing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/1-hellforged-smithing-plain.7bbdbc58037a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: gear you upgrade to netherite at a smithing table can come out with Grand Artisan's Masterwork bonus (extra durability shown as Masterwork on the item). Each Masterwork netherite armor piece you wear adds a chance to shrug off Wither, with Wither King, and fire or lava damage, with Hellwalker.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `masterworkChanceByLevel` | `0.75, 0.9, 1` | Chance a netherite upgrade rolls Masterwork at levels 1, 2 and 3. |
| `resistPerPieceByLevel` | `0.05, 0.07, 0.1` | Resist chance each worn Masterwork netherite piece adds at levels 1, 2 and 3. |

### Crafted Skulls Burn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crafted Skulls Burn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/2-crafted-skulls-burn.9b8d209dc48b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Crafted Skulls Burn, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/2-crafted-skulls-burn-pack.a5fc3e6776ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crafted Skulls Burn, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/2-crafted-skulls-burn-plain.2685271f788d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: wither skeleton skulls you craft can fly charged when you throw them with Wither King (right-click with a skull to throw it). A charged skull deals extra damage and leaves a longer Wither on what it hits.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chargedByLevel` | `0.5, 0.75, 1` | Chance a thrown crafted skull flies charged at levels 1, 2 and 3. |
| `damageScale` | `1.5` | Damage times this for a charged skull. |
| `witherTicks` | `160` | Ticks of Wither II a charged skull leaves. |

### Field Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/3-field-smelter.f8c6c34712c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Smelter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/3-field-smelter-pack.a78669ee34ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Smelter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-nether/3-field-smelter-plain.3635f4d8de91-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 16 s, 10 s, 6 s at levels 1, 2 and 3.

Smelt ore over lava or magma. A held blast furnace processes a mixed load. Sneak with raw ore or ancient debris to smelt just that material, also at a lit furnace or blast furnace.

How to use: Right-click heat with a blast furnace, or sneak and right-click with the ore.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `16000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `16, 32, 64` | Raw ore smelted per use at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Crafting leading Pickaxes makes the **Deep Artisan**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#crafting)

[← Previous](/adapt/mutation-abilities/crafting#nether "Infernal Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#ranged "Far-Sighted Artisan")

### Grid Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grid Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/1-grid-smelter.a9c324d38c0f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grid Smelter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/1-grid-smelter-pack.d274e07c9985-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grid Smelter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/1-grid-smelter-plain.65393a27b4b4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Put raw iron, gold or copper in the crafting grid to smelt it. One coal or charcoal from your inventory pays for 12, 20 or 32 ingots at levels 1, 2 and 3. You can split that fuel across several crafts. Shift-clicking requires enough fuel for the whole stack. At level 3, Motherlode gives each ingot a chance to produce a second one.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `orePerCoalByLevel` | `12, 20, 32` | Raw ore smelted per coal or charcoal burned at levels 1, 2 and 3. |

### Deep Masterwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Masterwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/2-deep-masterwork.8db3e1aebebb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Masterwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/2-deep-masterwork-pack.5ae88e755499-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Masterwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/2-deep-masterwork-plain.96ce399a5066-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you have Earthshaker, mining deepslate or obsidian with a pickaxe that carries a Masterwork bonus (extra durability shown as Masterwork on the item) gives you extra break speed, renewed as long as you keep digging. It adds to Earthshaker's own faster deepslate and obsidian mining.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.2, 0.4, 0.65` | Extra break speed at levels 1, 2 and 3. |
| `durationTicks` | `40` | Ticks each surge of speed lasts, renewed while you keep digging. |

### Chisel Kit

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chisel Kit" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/3-chisel-kit.02d0d7298adb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chisel Kit, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/3-chisel-kit-pack.d4e88082384e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chisel Kit, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-pickaxe/3-chisel-kit-plain.f68e3b2e3174-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 1 s. Requires [Ore Chisel](/adapt/25-skill-pickaxes#ore-chisel-pickaxe-chisel).

Craft a Chisel Kit and right-click natural ore with it while you have Motherlode. An attempt spends one use of the kit and leaves your pickaxe untouched. All chisel abilities and players share [one bonus per natural ore](/adapt/25-skill-pickaxes). A miss can still break the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `usesByLevel` | `16, 32, 64` | Uses a chisel lasts at levels 1, 2 and 3. |
| `dropChance` | `0.25` | Chance each use chips off a piece of the ore. |

## Ranged {#ranged .pt-4 .pt-md-0}

Crafting leading Ranged makes the **Far-Sighted Artisan**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#crafting)

[← Previous](/adapt/mutation-abilities/crafting#pickaxes "Deep Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#rift "Rifted Artisan")

### Masterwork Fletching

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching.116fd513b729-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masterwork Fletching" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching.114872094e61-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Masterwork Fletching, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching-pack.aa839a28c095-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Masterwork Fletching, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching-pack.deede3892f60-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Masterwork Fletching, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching-plain.c40d3f22ac2c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Masterwork Fletching, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/1-masterwork-fletching-plain.ffc18090f6be-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: arrows you craft can roll a Masterwork bonus, as Grand Artisan's tools and armor do. A Masterwork arrow you shoot flies faster, so it hits harder, and at level 3 it also passes through one more mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.1, 0.2, 0.3` | Extra speed of a Masterwork arrow at levels 1, 2 and 3. |
| `pierceByLevel` | `0, 1, 2` | Extra mobs a Masterwork arrow pierces at levels 1, 2 and 3. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

### Tipping Batch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tipping Batch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/2-tipping-batch.ef6a4a1a2704-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tipping Batch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/2-tipping-batch-pack.e0ed76c67e33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tipping Batch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/2-tipping-batch-plain.0905533d7989-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Take the eight tipped arrows from the grid with a single click. The same potion tips up to 16, 32 or 56 more plain arrows from your inventory at levels 1, 2 and 3. Those extras go straight into your inventory. Shift-clicking gives you the standard batch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arrowsByLevel` | `24, 40, 64` | Arrows one potion tips at levels 1, 2 and 3. |

### Masterwork Bowstring

<div class="adapt-demo">
<video aria-label="First-person demonstration of Masterwork Bowstring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring.7076416ca079-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Masterwork Bowstring" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring.de3b50ce5378-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Masterwork Bowstring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring-pack.d6c84297dfc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Masterwork Bowstring, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring-pack.868ecd7908f8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Masterwork Bowstring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring-plain.e8de6e3f8cd9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Masterwork Bowstring, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-ranged/3-masterwork-bowstring-plain.5eee42282e58-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: bows and crossbows you craft can roll a Masterwork bonus (extra durability), as Grand Artisan's tools and armor do. An arrow shot from a Masterwork bow before full draw flies as if you had drawn it further. Crossbows only get the durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drawByLevel` | `0.15, 0.25, 0.35` | How much further along a part draw counts at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Crafting leading Rift makes the **Rifted Artisan**. [Swap lead to Rift](/adapt/mutation-abilities/rift#crafting)

[← Previous](/adapt/mutation-abilities/crafting#ranged "Far-Sighted Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#seaborne "Tidal Artisan")

### Ender Workbench

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Workbench" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/1-ender-workbench.47398bb5a3a8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ender Workbench, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/1-ender-workbench-pack.90c823e86cdc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ender Workbench, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/1-ender-workbench-plain.886d119f1f02-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Rift Artisan, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/2-rift-artisan-pack.236c5805ece1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rift Artisan, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/2-rift-artisan-plain.02ede7bfaeb6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you craft a Rift Gate eye (an eye of ender that binds to a spot you teleport back to), a plain eye of ender or a Reliquary Portkey (opens a bound container from anywhere), you may get a second one free. Shift-click batch crafts do not count.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.4, 0.65, 1` | Chance of the pair at levels 1, 2 and 3. |

### Void-Stitched Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Void-Stitched Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor.03310c1200e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Void-Stitched Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor.70c040c00ca7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Void-Stitched Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor-pack.ccd11a089d3b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Void-Stitched Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor-pack.17b88ac1926d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Void-Stitched Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor-plain.4d7ae10bc98a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Void-Stitched Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-rift/3-void-stitched-armor-plain.7d527907d28e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Void Skin](/adapt/27-skill-rift#void-skin-rift-void-skin).

Passive: when a hit would kill you and you carry no ender pearl, a worn armor piece with a Masterwork bonus pays for Voidborn's rescue (a teleport to safety) instead. It loses part of that bonus, which is extra durability shown as Masterwork on the item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costByLevel` | `0.3, 0.2, 0.1` | Share of the piece's Masterwork bonus a save burns at levels 1, 2 and 3. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Crafting leading Seaborne makes the **Tidal Artisan**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#crafting)

[← Previous](/adapt/mutation-abilities/crafting#rift "Rifted Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#stealth "Silent Artisan")

### Trident Pattern

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trident Pattern" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/1-trident-pattern.e38eb2f5d8c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trident Pattern, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/1-trident-pattern-pack.9a78489c8599-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trident Pattern, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/1-trident-pattern-plain.414c7783e6c5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Craft a trident with the recipe this ability adds. A trident made this way can roll a Masterwork bonus (extra durability), as Grand Artisan's tools and armor do, at a share of your usual chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceScaleByLevel` | `1, 1.75, 2.5` | Share of your Masterwork chance a crafted trident rolls at levels 1, 2 and 3. |

### Air Rations

<div class="adapt-demo">
<video aria-label="First-person demonstration of Air Rations" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/2-air-rations.521392edc8eb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Air Rations, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/2-air-rations-pack.2cec44b97988-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Air Rations, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/2-air-rations-plain.b0943d1edce3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: fish you cook in a furnace or smoker, and food you craft with fish, gives you Water Breathing for a few seconds when you eat it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `breathMillisByLevel` | `30000, 60000, 120000` | How long Water Breathing lasts at levels 1, 2 and 3, in milliseconds. |

### Net Maker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Net Maker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/3-net-maker.7ea456e4a0c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Net Maker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/3-net-maker-pack.c9b57d6d549e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Net Maker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-seaborne/3-net-maker-plain.e64f1467d3e1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Fisher's Fantasy](/adapt/28-skill-seaborne#fishers-fantasy-seaborne-fishers-fantasy).

Passive: fishing rods you craft can roll a Masterwork bonus (extra durability), as Grand Artisan's tools and armor do. With Deep Fortune, each catch on a Masterwork rod has an extra chance to also bring a bonus item and some experience orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.4` | Extra bonus chance per catch at levels 1, 2 and 3. |
| `bonusXp` | `4` | Experience orbs a bonus catch awards, as Fisher's Fantasy does. |
| `lineBlocks` | `5` | Blocks out along your look where the bonus catch starts its flight in where clients draw fly-ins. |

## Stealth {#stealth .pt-4 .pt-md-0}

Crafting leading Stealth makes the **Silent Artisan**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#crafting)

[← Previous](/adapt/mutation-abilities/crafting#seaborne "Tidal Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#swords "Bladed Artisan")

### Felt Lining

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felt Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining.86e68b70b119-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felt Lining" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining.e9a68a31d9f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felt Lining, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining-pack.69904f1e5643-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felt Lining, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining-pack.eed51dd3a8d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felt Lining, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining-plain.1f3315056e86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felt Lining, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/1-felt-lining-plain.ef499636ce8d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Umbral Form](/adapt/upgrades/stealth#umbral-form-upgraded-stealth-umbral-form).

Armor lined with wool keeps you unseen while you walk, then sprint, then jump, as long as nothing sees you.

How to use: Craft an armor piece with two wool at any crafting grid, then wear your lined pieces.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `piecesByLevel` | `4, 3, 2` | Own lined pieces worn that keep you unseen at levels 1, 2 and 3. |
| `posturesByLevel` | `1, 2, 3` | How many of walking, sprinting and jumping keep you unseen at levels 1, 2 and 3. |
| `playerSightRange` | `24` | Blocks within which another player can see you. |
| `playerSightHalfAngle` | `70` | Degrees either side of a player's look inside which they see you. |
| `breakMillis` | `1500` | Milliseconds the unseen state stays off after you strike or take a hit. |
| `wispIntervalMillis` | `900` | Milliseconds between the wisps at your boots while you move unseen. |

### Smoke Hem

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Hem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem.bd88329e8da4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoke Hem" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem.f52060f57e78-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smoke Hem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem-pack.cf85f6a2b437-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smoke Hem, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem-pack.6f2166749e8f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoke Hem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem-plain.26a8238a95f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smoke Hem, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/2-smoke-hem-plain.69d76b2aedec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 14 s, 8 s at levels 1, 2 and 3. Requires [Silent Step](/adapt/29-skill-stealth#silent-step-stealth-silent-step).

When a mob spots you while you are unseen, a smoke pellet from your pack bursts and the mob loses you again.

How to use: Carry a smoke pellet; gunpowder and an ink sac craft four.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 14000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spotRange` | `16` | Blocks within which a mob that spots you triggers the hem. |
| `pelletsPerSave` | `1` | Smoke pellets spent per save. |

### Skull Mask

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skull Mask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask.2be3212a9bff-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skull Mask" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask.906948071a9e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skull Mask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask-pack.31f358592e85-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skull Mask, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask-pack.d1bfb778f3c8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skull Mask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask-plain.024db227b991-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skull Mask, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-stealth/3-skull-mask-plain.ebef17e9afaa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Silent Step](/adapt/29-skill-stealth#silent-step-stealth-silent-step).

Craft a mob head into your helmet. Mobs of that kind ignore you unless you hit one or come very close. The helmet keeps its armor.

How to use: Craft a helmet with a mob head at any crafting grid, then wear it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `6, 3, 0` | Blocks within which a mob of the mask's family still notices you at levels 1, 2 and 3. |
| `halfRangeFromLevel` | `3` | The first level at which every other hostile notices you from a shorter distance. |
| `halfRangeScale` | `0.5` | Share of a hostile's usual notice range that remains for it from that level on. |
| `struckMillis` | `60000` | Milliseconds a mob you struck keeps seeing you through the mask. |
| `struckCap` | `64` | Most struck mobs remembered per player. |
| `families` | `creeper_head = [creeper], dragon_head = [enderman], piglin_head = [piglin, piglin_brute], skeleton_skull = [skeleton, stray, bogged], wither_skeleton_skull = [wither_skeleton], zombie_head = [zombie, husk, drowned, zombie_villager]` | Mob kinds each head fools, by head item name. |

## Swords {#swords .pt-4 .pt-md-0}

Crafting leading Swords makes the **Bladed Artisan**. [Swap lead to Swords](/adapt/mutation-abilities/swords#crafting)

[← Previous](/adapt/mutation-abilities/crafting#stealth "Silent Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#taming "Wild Artisan")

### Bladesmith's Bench

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bladesmith's Bench" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/1-bladesmiths-bench.64b512c90496-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bladesmith's Bench, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/1-bladesmiths-bench-pack.22c13ce04f1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bladesmith's Bench, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/1-bladesmiths-bench-plain.8b058a6dea2b-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Pocket Whetstone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/2-pocket-whetstone-pack.eae0d2477fd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pocket Whetstone, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/2-pocket-whetstone-pack.566887971f78-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pocket Whetstone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/2-pocket-whetstone-plain.08a401ead755-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pocket Whetstone, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/2-pocket-whetstone-plain.8169741bcdd1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 35 s, 25 s, 15 s at levels 1, 2 and 3. Requires [Whetstone Ritual](/adapt/30-skill-swords#whetstone-ritual-sword-whetstone-ritual).

Sharpen a sword anywhere with a carried grindstone. At top rank the portable ritual gives a quarter more sharpness damage.

How to use: Sneak and right-click with a sword. Hold a grindstone off hand or keep that hand free.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `35000, 25000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.8, 1, 1.25` | Share of the ritual's sharpness a portable grindstone gives at levels 1, 2 and 3. |

### Mended Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mended Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/3-mended-edge.0c415ce651bc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mended Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/3-mended-edge-pack.0018c6110b91-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mended Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-swords/3-mended-edge-plain.0527ff310121-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Kills with a worn Masterwork sword repair the edge and grant Strength for the next fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `temperTicksByLevel` | `60, 100, 160` | Duration of Strength in ticks after a Masterwork repair. |
| `repairByLevel` | `1, 2, 3` | Durability regained per kill at levels 1, 2 and 3. |

## Taming {#taming .pt-4 .pt-md-0}

Crafting leading Taming makes the **Wild Artisan**. [Swap lead to Taming](/adapt/mutation-abilities/taming#crafting)

[← Previous](/adapt/mutation-abilities/crafting#swords "Bladed Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#tragoul "Sanguine Artisan")

### Fitted Tack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fitted Tack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/1-fitted-tack.575099a42ef5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fitted Tack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/1-fitted-tack-pack.17132fbc6aa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fitted Tack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/1-fitted-tack-plain.2532b23ea2f1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 7 s, 5 s, 3 s at levels 1, 2 and 3. Requires [Tame Regeneration](/adapt/31-skill-taming#tame-regeneration-tame-health-regeneration).

Passive: saddles, wolf armor and horse armor you craft can roll a Masterwork bonus, as Grand Artisan's tools and armor do. With Alpha, when a mob or player hurts a pet wearing a Masterwork piece, the pet heals extra on top of Alpha's healing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healScaleByLevel` | `1.5, 2, 3` | Tame Regeneration healing times this for a pet in Masterwork tack, at levels 1, 2 and 3. |

### Crafted Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Crafted Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/2-crafted-treats.87660808b82a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Crafted Treats, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/2-crafted-treats-pack.29572e4c406e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Crafted Treats, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/2-crafted-treats-plain.ea9d1d5db860-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: food you craft becomes a treat. Right-click one of your pets with a treat to use it up: the pet heals a good amount, whatever it normally eats, and gets Speed for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMillisByLevel` | `20000, 40000, 60000` | How long a treat speeds the pet at levels 1, 2 and 3, in milliseconds. |
| `healing` | `8` | Health a treat restores, twice what a plain feed gives. |
| `speedAmplifier` | `0` | Speed amplifier a treat gives, 0 for Speed I. |
| `dishes` | `"bread", "cookie", "pumpkin_pie", "cake", "baked_potato", "mushroom_stew", "beetroot_soup", "rabbit_stew"` | Dishes that count as food besides what the server calls edible, as ids without the minecraft prefix. |

### Pet Collar

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pet Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar.19f76cf1a06a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pet Collar" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar.c1e5de58f39d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pet Collar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar-pack.5486e348e230-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pet Collar, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar-pack.89868dcf9501-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pet Collar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar-plain.78923343c7d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pet Collar, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-taming/3-pet-collar-plain.c029f940c6d2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 25 s, 18 s, 12 s at levels 1, 2 and 3. Requires [Beast Recall](/adapt/31-skill-taming#beast-recall-tame-beast-recall).

Craft a Pet Collar and put it on a pet by right-clicking your pet with it, up to a cap of collared pets. Sneak and right-click the air holding another collar to teleport every collared pet in a loaded area to you. It needs One Mind. A collared pet that dies or passes to another owner frees its collar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `25000, 18000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `petsByLevel` | `2, 4, 6` | Pets you can collar at levels 1, 2 and 3. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Crafting leading TragOul makes the **Sanguine Artisan**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#crafting)

[← Previous](/adapt/mutation-abilities/crafting#taming "Wild Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/crafting#unarmed "Iron-Fisted Artisan")

### Blood Set Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Set Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/1-blood-set-craft.659a8a5633bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Set Craft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/1-blood-set-craft-pack.8f81f29f0fc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Set Craft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/1-blood-set-craft-plain.fe4e34f7b5dd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

A kept globe is spent by your next iron or diamond tool or armor craft, or any gear craft while it is in your off hand. Blood rolls Masterwork from the top of its range, sure at level 3; bone hands back one of every input.

How to use: Sneak over a Bone Harvest blood globe to keep it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `topShareByLevel` | `0.5, 0.333, 0.25` | Top share of the Masterwork bonus range a blood globe rolls from at levels 1, 2 and 3. |
| `inventoryTiers` | `"iron", "diamond"` | Material prefixes of gear that spends a globe kept anywhere in the inventory; other gear spends only an off-hand globe. |

### Ossuary Repair

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ossuary Repair" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/2-ossuary-repair.3932296ad461-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ossuary Repair, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/2-ossuary-repair-pack.9640356518ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ossuary Repair, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/2-ossuary-repair-plain.ea72a4120bf4-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Craft a damaged armor piece with the repair recipe this ability adds to mend it, with no anvil and no level cost. With Deathless, each piece mended this way that you wear takes a little off every hit you take, up to a cap for the set.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairPerBoneByLevel` | `12, 20, 32` | Durability each bone restores at levels 1, 2 and 3. |
| `marrowByLevel` | `0.05, 0.1, 0.15` | Marrow Armor bonus written on a mended piece at levels 1, 2 and 3. |
| `marrowShare` | `0.25` | Share of a hit one full point of bonus takes off, standing in for Marrow Armor's own absorb. |
| `mostReduction` | `0.15` | Most of a hit the mended pieces together take off. |

### Charnel Compactor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Charnel Compactor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/3-charnel-compactor.8ea87028c491-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Charnel Compactor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/3-charnel-compactor-pack.f72f79533a5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Charnel Compactor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-tragoul/3-charnel-compactor-plain.88f0218be995-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Compactor](/adapt/17-skill-crafting#compactor-crafting-compactor).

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
<video data-client="pack" aria-label="First-person demonstration of Hand Wraps, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/1-hand-wraps-pack.85dd0588b4fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hand Wraps, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/1-hand-wraps-plain.12c79835f710-pov.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Stitched Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/2-stitched-combo-pack.94561952ab85-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stitched Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/2-stitched-combo-pack.234afe5898cd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stitched Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/2-stitched-combo-plain.89373f907287-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stitched Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/2-stitched-combo-plain.d2a4642c9e50-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Combo Chain](/adapt/33-skill-unarmed#combo-chain-unarmed-combo-chain).

Each 25 Masterwork points in your hand wraps adds a step of bonus damage to every punch, up to three steps. Your normal Combo Chain builds on top.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 2, 3` | Most damage steps at levels 1, 2 and 3. |
| `pointsPerStack` | `25` | Masterwork points per damage step. |
| `damagePerStack` | `0.25` | Damage each step adds, as a share of the punch. |

### Quick Rewrap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quick Rewrap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/3-quick-rewrap.6e004570bf06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quick Rewrap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/3-quick-rewrap-pack.bc2cf7051fb1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quick Rewrap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/crafting-unarmed/3-quick-rewrap-plain.e49fe320c27e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Iron Fists](/adapt/33-skill-unarmed#iron-fists-unarmed-iron-fists).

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
