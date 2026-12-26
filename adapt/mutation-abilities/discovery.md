---
title: "Mutation Abilities - Discovery"
description: "The abilities of every mutation Discovery leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Crafting](/adapt/mutation-abilities/crafting) · [All mutations](/adapt/mutation-abilities) · [Enchanting →](/adapt/mutation-abilities/enchanting)

Choose a partner below to see the three abilities you get when **Discovery** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/discovery/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/discovery/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Discovery leading Agility makes the **Fleet Seeker**. [Swap lead to Agility](/adapt/mutation-abilities/agility#discovery)

[← Previous](/adapt/mutation-abilities/crafting#unarmed "Iron-Fisted Artisan") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#architect "Stonewrought Seeker")

### Handhold

<div class="adapt-demo">
<video aria-label="First-person demonstration of Handhold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold.cc87f337528c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Handhold" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold.afd156cf169f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Handhold, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold-pack.df6ceb8cec5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Handhold, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold-pack.1c66a02aff26-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Handhold, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold-plain.cfd6ec99252f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Handhold, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/1-handhold-plain.688db819f497-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Look at a wall to see the way up, then jump at a ledge and pull yourself onto it.

How to use: Jump, Air Dash or Wall Jump with your crosshair on the top edge of a ledge. Look at a wall from the ground for half a second to trace the climb.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ledgeHeightByLevel` | `3, 4, 5` | Highest ledge top above your feet you can pull yourself onto, at levels 1, 2 and 3, in blocks. |
| `minimumRise` | `1.6` | Lowest ledge top above your feet that counts as a ledge, in blocks. |
| `horizontalReach` | `4` | Farthest a ledge can be from your feet, measured flat, in blocks. |
| `lookReach` | `5` | How far your crosshair is traced for a ledge, in blocks. |
| `mantleCooldownMillis` | `600` | Time between two mantles, in milliseconds. |
| `landingGuardMillis` | `3000` | Time the landing after a mantle is kept from fall damage, at most, in milliseconds. |
| `dashRefundLevel` | `2` | The ability level from which each mantle gives back one Air Dash charge. |
| `freshChunkMemory` | `32` | Chunks entered for the first time that are remembered for a first climb. |
| `routeLookMillis` | `500` | Time a grounded look must rest on a wall to read the climb, in milliseconds. |
| `routeLookReach` | `6` | How far a grounded look reaches for a wall to read, in blocks. |
| `routeHeight` | `24` | Highest the traced route climbs above your feet, in blocks. |
| `routeWidth` | `8` | Columns along your look the route trace reads, starting at the wall. |
| `routeTicks` | `80` | How long the traced route shows, in ticks. |
| `routeCooldownMillis` | `4000` | Time between two route traces, in milliseconds. |
| `routeThickness` | `0.06` | Thickness of the traced route line, in blocks. |
| `borderMargin` | `1` | Distance a ledge must keep from the world border, in blocks. |

### Uncharted Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Uncharted Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground.92c64fa91c66-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Uncharted Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground.4d90da3d352d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Uncharted Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground-pack.8009a39da212-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Uncharted Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground-pack.8414e36e4c3f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Uncharted Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground-plain.c1b714749fa1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Uncharted Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/2-uncharted-ground-plain.2eacd0b3809f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Setting foot in a chunk you have never entered resets your Agility moves, refills your air charges and gives you speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedTicksByLevel` | `60, 100, 160` | How long the speed lasts at levels 1, 2 and 3, in ticks. |
| `speedAmplifierByLevel` | `0, 0, 1` | Speed amplifier at levels 1, 2 and 3; 0 is Speed I. |
| `ringRadius` | `0.8` | Radius of the ring at your feet when it fires, in blocks. |

### Clean Getaway

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clean Getaway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway.ecfc990a973c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clean Getaway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway.b3f0b3a4f56d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clean Getaway, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway-pack.9a24f5533187-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clean Getaway, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway-pack.76e6e4ba4ccc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clean Getaway, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway-plain.99a40c816d15-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clean Getaway, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-agility/3-clean-getaway-plain.f7d3e283014d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

When Experimental Resistance saves you, your air moves refill and you get a burst of speed. Get clear of your attackers and you get the levels back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `burstTicksByLevel` | `40, 60, 80` | How long Speed and Jump Boost last after a save at levels 1, 2 and 3, in ticks. |
| `speedAmplifier` | `2` | Speed amplifier of the burst; 2 is Speed III. |
| `jumpAmplifier` | `1` | Jump Boost amplifier of the burst; 1 is Jump Boost II. |
| `refundShareByLevel` | `0.5, 0.75, 1` | Share of the save's levels given back after a clean escape, at levels 1, 2 and 3. |
| `clearRadius` | `12` | Radius around you that must be free of pursuers for the refund, in blocks. |
| `checkDelayTicks` | `80` | Ticks after the save before the escape is checked. |
| `attackerWindowMillis` | `10000` | How recently a player must have hit you to count as a pursuer, in milliseconds. |

## Architect {#architect .pt-4 .pt-md-0}

Discovery leading Architect makes the **Stonewrought Seeker**. [Swap lead to Architect](/adapt/mutation-abilities/architect#discovery)

[← Previous](/adapt/mutation-abilities/discovery#agility "Fleet Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#axes "Cleaving Seeker")

### Borrowed Plans

<div class="adapt-demo">
<video aria-label="First-person demonstration of Borrowed Plans" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/1-borrowed-plans.dda2d576d5e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Borrowed Plans, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/1-borrowed-plans-pack.608472223d8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Borrowed Plans, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/1-borrowed-plans-plain.280e088d4f1b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s. Requires [Skyhook](/adapt/upgrades/architect#skyhook-upgraded-architect-skyhook).

Right-click your Mason's Template inside a generated building to copy that building piece, then stamp it anywhere from your own blocks.

How to use: Right-click with the Mason's Template inside a generated structure, into the air or with an empty template.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `captureSideByLevel` | `16, 24, 32` | Longest side of a copy at levels 1, 2 and 3, in blocks; a larger piece is cut down around you. |
| `planSlotsByLevel` | `0, 3, 8` | Plans kept in the Atlas at levels 1, 2 and 3. |
| `planBytes` | `49152` | Largest stored plan, in bytes after compression. |
| `planBytesOverhead` | `256` | Bytes allowed per plan for its name and list entry on top of the plan itself. |
| `outlineTicks` | `40` | Ticks the chalk outline of a copy stays up. |

### Panic Room

<div class="adapt-demo">
<video aria-label="First-person demonstration of Panic Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room.f4ddc5c80e1a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Panic Room" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room.18884a645a15-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Panic Room, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room-pack.b62cb1edea67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Panic Room, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room-pack.9f2e1b137cbc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Panic Room, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room-plain.2bf621748d28-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Panic Room, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/2-panic-room-plain.1eaa0458ce70-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

When Experimental Resistance saves you, mobs beside you are shoved away and a glass cell with a roof closes around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shellTicksByLevel` | `60, 80, 100` | How long the shell stands at levels 1, 2 and 3, in ticks. |
| `healAtLevel3` | `4` | Health regained when the shell closes at the heal level. |
| `healLevel` | `3` | Level from which closing the shell heals. |
| `pushStrength` | `0.6` | Horizontal speed a mob beside you is pushed out with. |
| `pushLift` | `0.1` | Upward speed added to the push. |
| `pushDelayTicks` | `2` | Ticks between the push and the first layer of glass. |
| `crackTicks` | `10` | Ticks the shards of a cracking shell take to fall and settle. |

### False Door

<div class="adapt-demo">
<video aria-label="First-person demonstration of False Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door.66ea27dd4e25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of False Door" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door.de4aa4b4846e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of False Door, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door-pack.e71b988be7ce-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of False Door, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door-pack.539f6381d86f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of False Door, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door-plain.bdd18cb5086d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of False Door, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-architect/3-false-door-plain.967e48fcd333-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3. Requires [Mason's Eraser](/adapt/12-skill-architect#masons-eraser-architect-demolition).

Your Mason's Eraser opens a doorway through the wall of a structure you have logged, and the wall closes behind you.

How to use: Log the structure with Trailblazer or Explorer's Luck, then use the Mason's Eraser on its wall.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 2, 2` | Doorway width in blocks at levels 1, 2 and 3. |
| `heightByLevel` | `2, 3, 3` | Doorway height in blocks at levels 1, 2 and 3. |
| `depthByLevel` | `3, 5, 8` | Most blocks of wall a doorway goes through at levels 1, 2 and 3. |
| `openMillisByLevel` | `8000, 12000, 16000` | How long a doorway stays open at levels 1, 2 and 3, in milliseconds. |
| `closeAfterExitMillis` | `1000` | How soon the doorway closes after you step out of its far end, in milliseconds. |
| `checkTicks` | `5` | Ticks between checks of an open doorway. |
| `leaseGraceTicks` | `40` | Ticks the blocks stay held past the planned close, so the close always runs first. |
| `exitMargin` | `0.3` | How far past the far face you must stand to count as through, in blocks. |
| `pushClearance` | `0.6` | How far outside the doorway a mob caught in it is put, in blocks. |
| `closeCueTicks` | `8` | Ticks the closing look plays. |
| `structures` | `"stronghold", "ancient_city", "monument", "end_city", "bastion_remnant", "fortress", "mansion", "trial_chambers", "desert_pyramid", "jungle_pyramid", "pillager_outpost"` | Structures whose walls open, by structure id path. |
| `masonry` | `"brick", "tile", "cobble", "prismarine", "purpur", "polished", "sandstone", "planks", "_log", "_wood", "chiseled", "cut_", "blackstone", "copper", "glass", "wool", "terracotta", "quartz", "smooth_stone", "sea_lantern", "gilded"` | Words in a block id that mark it as structure masonry a doorway may lift. |
| `neverLifted` | `"spawner", "trial_spawner", "vault", "end_portal_frame", "bedrock", "reinforced_deepslate", "chest", "trapped_chest", "barrel"` | Blocks a doorway never lifts, by id path; the doorway stops in front of them. |

## Axes {#axes .pt-4 .pt-md-0}

Discovery leading Axes makes the **Cleaving Seeker**. [Swap lead to Axes](/adapt/mutation-abilities/axes#discovery)

[← Previous](/adapt/mutation-abilities/discovery#architect "Stonewrought Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#blocking "Shielded Seeker")

### Pack Cleave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave.d73eac3b6d2f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Cleave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave.6a128ba7aa14-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave-pack.1af3b6c4849d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Cleave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave-pack.db736fee713a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave-plain.0cf990b44f75-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Cleave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/1-pack-cleave-plain.fe8cee606d99-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Cleave](/adapt/13-skill-axes#cleave-axe-cleave).

Your axe hits strike every creature of a studied species around your target at full damage, and a killing blow carries its overkill into the next one.

How to use: Hit a creature of a species you have studied with an axe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `3, 4, 5` | How far around the struck creature its kin are hit, in blocks, at levels 1, 2 and 3. |
| `cappedRadiusBonus` | `1` | Blocks added to the reach when your bank on the species is at its cap. |
| `maxTargetsByLevel` | `4, 6, 8` | Most creatures one swing spreads to at levels 1, 2 and 3. |
| `overkillShareByLevel` | `0.5, 0.75, 1` | Share of a killing hit's overkill carried into the next creature at levels 1, 2 and 3. |
| `overkillReach` | `4` | How far from the kill the overkill finds its next creature, in blocks. |

### Read the Grain

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Grain" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/2-read-the-grain.b8c5c5394566-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Read the Grain, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/2-read-the-grain-pack.2c652385e5d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Read the Grain, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/2-read-the-grain-plain.a8f1686405a9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Requires [Sunder](/adapt/13-skill-axes#sunder-axe-sunder).

Read a creature, and your next axe hit on it lands every Sundering Cleave stack at once.

How to use: Look at a creature for half a second, then hit it with an axe or a thrown axe within 8 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `8000` | How long after an Insight read the next axe hit opens the target, in milliseconds. |
| `shredTicksByLevel` | `160, 200, 240` | How long the read hit's shred lasts at levels 1, 2 and 3, in ticks. |
| `arcLevel` | `2` | Level from which the read hit's arc targets take extra shred. |
| `arcStacks` | `2` | Shred stacks each arc target of the read hit ends the swing with. |
| `bonusLevel` | `3` | Level from which your axe deals more damage to a read target at full shred. |
| `cappedDamageBonus` | `0.2` | Extra axe damage on a read target while it holds the full shred, as a fraction. |
| `playerMaxStacks` | `2` | Most shred stacks a read hit lands on a player. |
| `targetCooldownMillis` | `12000` | How long before one creature can be read open again by the same player, in milliseconds. |
| `playerCooldownMillis` | `15000` | How long before one player can be read open again by the same player, in milliseconds. |

### Seeking Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/3-seeking-throw.0d0febd8f155-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seeking Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/3-seeking-throw-pack.aac37e00f231-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seeking Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-axes/3-seeking-throw-plain.305f4d45694a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Your thrown axe flies to the creature you are reading, and a killing throw on a studied species is ready again at once.

How to use: Look at a mob for half a second, then throw your axe with Worldsplitter within 3 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `readWindowMillis` | `3000` | How recently you must have read a creature for the throw to seek it, in milliseconds. |
| `rangeByLevel` | `24, 32, 40` | Farthest a read creature may be from you for the throw to seek it, in blocks, at levels 1, 2 and 3. |
| `turnDegreesByLevel` | `30, 45, 60` | Most degrees the axe turns over its flight at levels 1, 2 and 3. |
| `turnDegreesPerTick` | `3` | Most degrees the axe turns in one tick. |
| `returnExtraLevel` | `3` | Level from which the returning axe strikes studied creatures beside its path. |
| `returnExtra` | `2` | Most extra studied creatures the returning axe strikes. |
| `returnReach` | `3` | How far from the return line a studied creature may stand to be struck, in blocks. |

## Blocking {#blocking .pt-4 .pt-md-0}

Discovery leading Blocking makes the **Shielded Seeker**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#discovery)

[← Previous](/adapt/mutation-abilities/discovery#axes "Cleaving Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#brewing "Distilled Seeker")

### Read the Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Read the Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/1-read-the-strike.d7a954f0599c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Read the Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/1-read-the-strike-pack.2f3257451fcb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Read the Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/1-read-the-strike-plain.42681d7f6cb5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Passive: while you hold a shield in either hand, the next attack from the mob or player you look at, or just looked at, is parried: the hit is cancelled, the attacker is pushed back and you get a little experience. Each attacker can be parried only once in a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `1500, 2000, 3000` | How long after you look away the parry stays ready, at levels 1, 2 and 3, in milliseconds. |
| `creatureCooldownMillisByLevel` | `20000, 15000, 10000` | How long before the same creature can be parried again, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerParry` | `3` | Experience points each parry pays, never for a farmed creature. |
| `knockback` | `0.6` | Speed the parried creature is pushed back with. |
| `gazeRange` | `16` | Farthest a creature can be read from, in blocks. |

### Known Habits

<div class="adapt-demo">
<video aria-label="First-person demonstration of Known Habits" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits.3d8846c0868f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Known Habits" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits.2303f4c910ec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Known Habits, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits-pack.ab6d63e98f9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Known Habits, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits-pack.761b23372469-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Known Habits, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits-plain.024337f340d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Known Habits, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/2-known-habits-plain.c47ee55d5c26-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While your shield is raised it blocks melee hits and shots from every side by species you have studied.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `readWindowMillis` | `10000` | How long a read mob stays covered, in milliseconds. |
| `readLevel` | `2` | Level from which a mob read with Insight is covered whatever its species. |
| `upgradeLevel` | `3` | Level from which a flank block also feeds Mirror Guard and Tempered Aegis. |

### Lesson Learned

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lesson Learned" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/3-lesson-learned.6fc583e0a9c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lesson Learned, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/3-lesson-learned-pack.7057bb2b8bdb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lesson Learned, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-blocking/3-lesson-learned-plain.5da9e706aac3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

With a shield in hand, Experimental Resistance blocks the killing hit outright and wears the shield instead of taking your levels. Your next block within 3 seconds is a Perfect Guard.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityByLevel` | `40, 30, 20` | Shield durability one save costs at levels 1, 2 and 3. |
| `guardWindowMillis` | `3000` | How long your next block counts as a Perfect Guard after a save, in milliseconds. |

## Brewing {#brewing .pt-4 .pt-md-0}

Discovery leading Brewing makes the **Distilled Seeker**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#discovery)

[← Previous](/adapt/mutation-abilities/discovery#blocking "Shielded Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#chronos "Timeless Seeker")

### Ready Remedy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ready Remedy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy.e141216963f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ready Remedy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy.f6fd3dd7b01c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ready Remedy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy-pack.94c50e154892-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ready Remedy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy-pack.e22e1e2111ec-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ready Remedy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy-plain.74347f999e21-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ready Remedy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/1-ready-remedy-plain.54ae4fb1d62e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Discovery spots lava, long falls, drowning water and poisoning creatures ahead of you, and the right potion you carry is drunk before they reach you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationBonusByLevel` | `0.5, 0.75, 1` | Extra potion length at levels 1, 2 and 3, as a share of the brewed length. |
| `hazardCooldownMillis` | `30000` | Milliseconds before the same hazard kind may draw another potion. |
| `fallDamageTrigger` | `6` | Fall damage after Feather Falling that counts as a long fall. |
| `lookAheadBlocks` | `3` | Blocks of movement ahead scanned for lava and fire. |
| `minWalkSpeed` | `0.03` | Horizontal speed in blocks per tick under which you count as standing still for the path scan. |
| `airFraction` | `0.5` | Share of your air under which drowning counts. |
| `airPocketReach` | `4` | Blocks above your eyes searched for an air pocket. |
| `threatRadius` | `4` | Blocks within which a read poisoner draws Regeneration. |
| `readWindowMillis` | `120000` | How long a read of a poisoner counts, in milliseconds. |
| `pvpGateMillis` | `10000` | Milliseconds after a player fight in which nothing is drunk. |

### Potion Pawn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Potion Pawn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn.c2191878399f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Potion Pawn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn.1952976ece28-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Potion Pawn, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn-pack.2e803fe452f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Potion Pawn, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn-pack.4a732ae971c3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Potion Pawn, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn-plain.60bbe46c05d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Potion Pawn, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/2-potion-pawn-plain.5b9cb97d4cac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

When Experimental Resistance saves you, it drinks your strongest healing potion one level stronger and takes no levels.

How to use: Carry a Healing, Regeneration or Absorption potion.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `amplifierBonus` | `1` | Levels added to the potion's strength when it is drunk for a save. |
| `maxAmplifier` | `2` | Highest strength a drunk potion reaches; 2 is level III. |
| `splashLevel` | `3` | The ability level from which allies beside you get the healing too. |
| `allyRadius` | `4` | Blocks around you in which allies share the healing. |

### Tailored Brew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tailored Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew.40cbce5f7f22-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tailored Brew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew.95ef36282eda-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tailored Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew-pack.344a2b76fb23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tailored Brew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew-pack.251e0d9c69e9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tailored Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew-plain.6abec9a30a90-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tailored Brew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-brewing/3-tailored-brew-plain.0d2a5a90611c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Potions you throw hit species you have studied one level harder and longer, and always work the right way on them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMultiplierByLevel` | `1.5, 1.75, 2` | How much longer harmful effects last on studied creatures at levels 1, 2 and 3. |
| `amplifierBonus` | `1` | Levels added to a harmful effect on a studied creature. |
| `maxAmplifier` | `2` | Highest strength a tailored effect reaches; 2 is level III. |
| `poisonSwapLevel` | `3` | The ability level from which Poison turns to Wither on poison-immune studied creatures. |
| `ringRadius` | `2.5` | Radius of the chalk ring at the impact, in blocks. |

## Chronos {#chronos .pt-4 .pt-md-0}

Discovery leading Chronos makes the **Timeless Seeker**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#discovery)

[← Previous](/adapt/mutation-abilities/discovery#brewing "Distilled Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#crafting "Forged Seeker")

### First Sight Mark

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Sight Mark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/1-first-sight-mark.b1229cefed6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of First Sight Mark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/1-first-sight-mark-pack.02276bc4c97b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of First Sight Mark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/1-first-sight-mark-plain.b7d53beeb2ec-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3.

Walking into a structure marks its door. Right-click a clock and stand still for a second to go back to the mark, and again within a minute to return. Sneak to pick an older mark.

How to use: Right-click a clock and stand still for a second. Sneak and right-click a clock to pick an older mark.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillisByLevel` | `600000, 1200000, 1800000` | How long a mark lasts at levels 1, 2 and 3, in milliseconds. |
| `revisitMillis` | `300000` | How long you must stay out of a structure before walking in marks it again, in milliseconds. |
| `reachByLevel` | `256, 512, 1024` | Farthest you can be from the mark and return, at levels 1, 2 and 3, in blocks. |
| `marksByLevel` | `1, 2, 3` | How many marks are kept at levels 1, 2 and 3, newest first. |
| `returnWindowMillis` | `60000` | How long after a recall the same click returns you to where you recalled from, in milliseconds. |
| `channelTicks` | `20` | Ticks you must stand still after the click before the recall happens. |
| `scanMillis` | `500` | How often players are checked for walking into a structure, in milliseconds. |

### Seen It Coming

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seen It Coming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming.d9478508d2b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seen It Coming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming.921798e8b51f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seen It Coming, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming-pack.5224a5ca5f04-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seen It Coming, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming-pack.a5ac94f7a61b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seen It Coming, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming-plain.a10afa0aa5ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seen It Coming, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/2-seen-it-coming-plain.19e29b9c549f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mobs you look at move through slower time for a while: their attacks on you come late and their shots fly slowly.

How to use: Look at a creature for half a second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lingerMillisByLevel` | `5000, 7000, 10000` | How long a read keeps its creature slowed after the look, at levels 1, 2 and 3, in milliseconds. |
| `intervalFactorByLevel` | `1.5, 1.75, 2` | How many times a read creature's normal attack interval must pass between its landed hits, at levels 1, 2 and 3. |
| `projectileSpeedByLevel` | `0.7, 0.6, 0.5` | The share of its speed a read creature's shot keeps, at levels 1, 2 and 3. |
| `maxMobsByLevel` | `3, 4, 6` | Most creatures slowed at once, at levels 1, 2 and 3. |
| `bossShare` | `0.5` | Share of the slowing that bosses get. |
| `attackIntervalMillis` | `1000` | A creature's normal time between melee hits on you, in milliseconds. |
| `roarDamage` | `6` | Damage a ravager's roar deals; a ravager hit this small or smaller is taken for the roar and never delayed. |
| `aimDegrees` | `25` | How far from the line to you a shot may be aimed, in degrees, to count as aimed at you. |
| `aimRange` | `64` | Farthest a shot's target can be for it to count as aimed at you, in blocks. |
| `forgetMillis` | `10000` | How long a landed hit is remembered, in milliseconds. |

### Spent Years

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spent Years" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years.bed642020179-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spent Years" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years.c643cb0dcf33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spent Years, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years-pack.3d94866113a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spent Years, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years-pack.4e7f7f049c25-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spent Years, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years-plain.02521dea032e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spent Years, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-chronos/3-spent-years-plain.69f33809d3ab-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your experience levels stand in for time. They pay off a Second Chance that is still recharging, and the extra seconds of a Time Bomb when your bottles run dry.

How to use: Sneak and swap hands while Second Chance recharges, or throw a Time Bomb with a time extension set and too little bottle time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerLevelByLevel` | `15, 20, 30` | Bottle seconds one experience level covers at levels 1, 2 and 3. |
| `recallCooldownCut` | `0.25` | Share of the next Second Chance recharge that is cut when levels paid at least half of this one. |
| `cutLevel` | `3` | The ability level from which the cooldown cut applies. |
| `cutWindowMillis` | `10000` | How long after the levels paid the cut still applies to the rewind, in milliseconds. |

## Crafting {#crafting .pt-4 .pt-md-0}

Discovery leading Crafting makes the **Forged Seeker**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#discovery)

[← Previous](/adapt/mutation-abilities/discovery#chronos "Timeless Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#enchanting "Runic Seeker")

### Remembered Stores

<div class="adapt-demo">
<video aria-label="First-person demonstration of Remembered Stores" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/1-remembered-stores.8ee3fe5a90a0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Remembered Stores, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/1-remembered-stores-pack.e824eaf81902-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Remembered Stores, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/1-remembered-stores-plain.0633b85483c7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Recipe book clicks pull missing ingredients from containers you have opened before, within reach.

How to use: Click a recipe in the recipe book at any crafting grid.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 64, 128` | How far a remembered container may be at levels 1, 2 and 3, in blocks. |
| `rememberedByLevel` | `64, 128, 256` | Containers remembered at levels 1, 2 and 3; the oldest opened is forgotten first. |
| `maxContainersPerCraft` | `16` | Most containers read for one recipe click, nearest first. |
| `bulkRefillMillis` | `1000` | Time between two shift-click refills, in milliseconds. |
| `lineTicks` | `20` | Ticks the line to a source container stays up. |

### Pattern Book

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pattern Book" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/2-pattern-book.83c7fef4ed7e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pattern Book, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/2-pattern-book-pack.8198f346446c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pattern Book, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/2-pattern-book-plain.8b9fe370ca38-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Take the pattern off gear you found, and that kind of gear comes off your table enchanted the same way.

How to use: Sneak + right-click the air holding found gear; then craft that kind of gear.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `usesByLevel` | `4, 6, 8` | Crafts each pattern enchants at levels 1, 2 and 3. |
| `slotsByLevel` | `2, 4, 6` | Patterns kept at once at levels 1, 2 and 3. |
| `raiseLevel` | `3` | Level from which one enchantment of a crafted piece is one level higher, never past its max. |
| `excluded` | `"minecraft:mending", "minecraft:frost_walker", "minecraft:soul_speed", "minecraft:swift_sneak", "minecraft:wind_burst", "minecraft:binding_curse", "minecraft:vanishing_curse"` | Enchantments a pattern never takes: treasure enchantments and curses, for versions without the enchantment tags. |
| `patternBytes` | `4096` | Largest stored pattern list, in bytes. |

### Trim Lore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trim Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore.15113aa04a54-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trim Lore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore.37b508ba42e4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trim Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore-pack.c3ef8ea6cf5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trim Lore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore-pack.aff8e005f6be-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trim Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore-plain.f41b9ef2aa59-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trim Lore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-crafting/3-trim-lore-plain.23a1644cba44-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Each armor trim guards you against the creatures of the structure its template came from.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perPieceByLevel` | `0.06, 0.09, 0.12` | Damage taken off per trimmed piece of the attacker's home at levels 1, 2 and 3. |
| `trailRuinShare` | `0.25` | Share of a piece a trail ruin trim counts toward every home. |
| `trailRuinPatterns` | `"wayfinder", "raiser", "shaper", "host"` | Trail ruin trim patterns, which count toward every home. |
| `bossShare` | `0.5` | Share of the cut that applies to bosses. |
| `bosses` | `"minecraft:wither", "minecraft:ender_dragon", "minecraft:warden"` | Bosses, which take only the boss share of the cut. |
| `cap` | `0.48` | Largest share of a hit this ability takes off. |
| `perkLevel` | `3` | Level from which four pieces of one home add its set perk. |
| `setPieces` | `4` | Pieces of one home a set perk needs. |
| `fangShare` | `0.5` | Share of evoker fang damage left with a full raid set. |
| `homes` | `"raid;sentry,vex;minecraft:pillager,minecraft:vindicator,minecraft:evoker,minecraft:illusioner,minecraft:vex,minecraft:ravager,minecraft:evoker_fangs", "fortress;rib;minecraft:wither_skeleton,minecraft:blaze,minecraft:wither", "bastion;snout;minecraft:piglin,minecraft:piglin_brute,minecraft:hoglin,minecraft:zoglin", "deep_dark;ward,silence;minecraft:warden,biome:minecraft:deep_dark", "ocean;tide,coast;minecraft:guardian,minecraft:elder_guardian,minecraft:drowned", "desert;dune;minecraft:husk", "jungle;wild;minecraft:spider,minecraft:cave_spider", "end;eye;minecraft:enderman,minecraft:endermite,minecraft:ender_dragon", "end_city;spire;minecraft:shulker", "trial;flow,bolt;minecraft:breeze,minecraft:bogged"` | Homes as name;trim patterns;creatures, where a creature may be biome:&lt;id&gt; for everything in that biome. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Discovery leading Enchanting makes the **Runic Seeker**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#discovery)

[← Previous](/adapt/mutation-abilities/discovery#crafting "Forged Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#excavation "Earthen Seeker")

### Lorekeeper

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lorekeeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/1-lorekeeper.d56192cb9ce9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lorekeeper" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/1-lorekeeper.9c0e94bd259f-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lorekeeper, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/1-lorekeeper-pack.999fb70562b4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lorekeeper, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/1-lorekeeper-plain.a8c4bfccc6eb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Structure loot you open first has its enchanted books at full strength, and from level 2 its enchanted gear too. At level 3 each chest also adds that structure's signature book.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gearLevel` | `2` | Level from which enchanted gear in the roll is raised to maximum too. |
| `signatureLevel` | `3` | Level from which each chest adds one book of its structure's signature enchantment. |
| `signatureMap` | `"minecraft:ancient_city=minecraft:swift_sneak", "minecraft:bastion_remnant=minecraft:soul_speed", "minecraft:end_city=minecraft:mending", "minecraft:stronghold=minecraft:mending", "minecraft:mansion=minecraft:mending"` | Structure and the enchantment its chests add, as structure=enchantment. |
| `tablePool` | `"minecraft:protection", "minecraft:fire_protection", "minecraft:feather_falling", "minecraft:blast_protection", "minecraft:projectile_protection", "minecraft:respiration", "minecraft:aqua_affinity", "minecraft:thorns", "minecraft:depth_strider", "minecraft:sharpness", "minecraft:smite", "minecraft:bane_of_arthropods", "minecraft:knockback", "minecraft:fire_aspect", "minecraft:looting", "minecraft:sweeping_edge", "minecraft:efficiency", "minecraft:silk_touch", "minecraft:unbreaking", "minecraft:fortune", "minecraft:power", "minecraft:punch", "minecraft:flame", "minecraft:infinity", "minecraft:luck_of_the_sea", "minecraft:lure", "minecraft:loyalty", "minecraft:impaling", "minecraft:riptide", "minecraft:channeling", "minecraft:multishot", "minecraft:quick_charge", "minecraft:piercing", "minecraft:mending"` | Enchantments the random signature book draws from where the game gives no enchanting table tag. |

### Far-Travelled

<div class="adapt-demo">
<video aria-label="First-person demonstration of Far-Travelled" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/2-far-travelled.6045049e4c7d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Far-Travelled, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/2-far-travelled-pack.b30cc6f72949-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Far-Travelled, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/2-far-travelled-plain.1fad3e42efda-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

New biomes, structures and creatures build renown, and renown ascends an enchantment on the gear you wear past its maximum.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `renownPerAscensionByLevel` | `12, 10, 8` | Renown that buys one ascension at levels 1, 2 and 3. |
| `discoveryRenown` | `1` | Renown for a new biome, structure type, dimension, species killed or advancement. |
| `containerRenown` | `0.25` | Renown for the first opening of a natural loot container. |
| `reserveCap` | `3` | Ascensions that wait when no piece is eligible. |
| `reverseOrder` | `false` | Whether the off hand and boots are tried before the main hand and chestplate. |

### Studied Runes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes.c0be5acaec78-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Runes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes.f2d2a31a811d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Studied Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes-pack.559d79969048-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Studied Runes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes-pack.fabe947d04ea-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Studied Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes-plain.f1ed4c79487d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Studied Runes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-enchanting/3-studied-runes-plain.13148cc52d4e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Against species you have studied, your weapon's damage enchantment counts as whichever suits them: Smite, Bane of Arthropods, Impaling or Sharpness. An Insight look also lists the enchantments on a creature's gear.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `levelOffsetByLevel` | `-2, -1, 0` | Levels added to your highest damage enchantment at levels 1, 2 and 3; zero or below. |
| `sharpnessFirst` | `1` | Sharpness damage at level 1, the vanilla value. |
| `sharpnessPerLevel` | `0.5` | Sharpness damage for each level after the first, the vanilla value. |
| `typedPerLevel` | `2.5` | Damage per level of Smite, Bane of Arthropods and Impaling, the vanilla value. |
| `glyphHeight` | `0.6` | Where the glyph sits on the creature, as a share of its height. |
| `glyphParticles` | `8` | Enchant particles in the plain fallback when the client draws no glyph. |
| `gazeRange` | `24` | Farthest a creature's gear can be read from, in blocks. |
| `rowTicks` | `60` | Ticks the gear rows stay over the creature, where clients draw marks. |

## Excavation {#excavation .pt-4 .pt-md-0}

Discovery leading Excavation makes the **Earthen Seeker**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#discovery)

[← Previous](/adapt/mutation-abilities/discovery#enchanting "Runic Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#golemancy "Clockwork Seeker")

### Unearth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unearth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth.39ca69e0450d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unearth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth.2d48bdca4a87-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unearth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth-pack.65380def8988-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unearth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth-pack.180435d37568-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unearth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth-plain.618267710e2d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unearth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/1-unearth-plain.ff199c95bade-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 30 s, 20 s, 15 s at levels 1, 2 and 3.

Sneak and press swap-hands with a shovel to dig out the connected natural soft ground around you down to stone, leaving suspicious blocks in place.

How to use: Sneak and press swap-hands with a shovel, looking at natural soft ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 20000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `7, 11, 15` | How far from you the clear reaches at levels 1, 2 and 3, in blocks. |
| `blocksByLevel` | `512, 1500, 3000` | Most blocks one use digs at levels 1, 2 and 3. |
| `blocksPerDurability` | `4` | Blocks dug per point of shovel durability. |
| `blocksPerTick` | `64` | Most blocks dug in one tick. |
| `aimReach` | `5` | How far you can look at the ground to start a clear, in blocks. |
| `findGlowTicks` | `600` | How long suspicious blocks met by a clear glow for you, in ticks. |
| `outlineReachByLevel` | `32, 48, 64` | How far suspicious blocks and buried treasure are outlined at levels 1, 2 and 3, in blocks. |
| `outlineMillis` | `4000` | Milliseconds between outline refreshes. |
| `outlineOverlapTicks` | `10` | Ticks an outline overlaps the next refresh so it never blinks. |
| `outlineLimit` | `32` | Most finds outlined per refresh. |

### Underway

<div class="adapt-demo">
<video aria-label="First-person demonstration of Underway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway.d22826fb57b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Underway" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway.7fce721f496a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Underway, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway-pack.d8c79168929c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Underway, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway-pack.67ef360b0b03-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Underway, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway-plain.25527b1ea506-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Underway, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/2-underway-plain.40c362e23545-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Sprint and press swap-hands with a shovel to travel through sand, dirt and gravel; the ground closes behind you and you see what is buried nearby.

How to use: Sprint and press swap-hands with a shovel, facing natural soft ground; press again to stop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `5, 6, 7` | Travel speed at levels 1, 2 and 3, in blocks per second. |
| `lengthByLevel` | `32, 48, 64` | Longest dive at levels 1, 2 and 3, in blocks. |
| `blocksPerDurability` | `4` | Blocks travelled per point of shovel durability. |
| `senseRadius` | `16` | Radius creatures, containers and finds are outlined in while you travel, in blocks. |
| `senseLimit` | `32` | Most containers and finds outlined at once. |
| `senseTicks` | `10` | Ticks between outline refreshes while you travel. |
| `senseOverlapTicks` | `5` | Ticks an outline overlaps the next refresh so it never blinks. |
| `maxPitch` | `45` | Steepest dive up or down, in degrees from level. |
| `aimReach` | `2` | How far you can look at the ground to start a dive, in blocks. |
| `closeBehind` | `2` | How far behind your body a cell closes, in blocks. |
| `surfaceRadius` | `4` | How far from where a dive ends you may surface, in blocks. |
| `cellLifeTicks` | `600` | Longest an open cell is held before it closes regardless, in ticks. |
| `dustTicks` | `4` | Ticks between dust puffs on the surface over your path. |

### Dig In

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dig In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in.2d005fbb7c64-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dig In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in.c50b77bccd5f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dig In, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in-pack.34c88af4f90b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dig In, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in-pack.3ec3c5b7e03d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dig In, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in-plain.9cebb10d535d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dig In, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-excavation/3-dig-in-plain.8bb6742265c2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Digging soft ground with a shovel while something hunts you builds armor, which fades once you stop digging.

How to use: Dig natural soft ground with a shovel near a hostile mob or a player who hit you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `4, 6, 8` | Most armor the layer reaches at levels 1, 2 and 3. |
| `holdMillis` | `6000` | How long the layer holds after your last dig, in milliseconds. |
| `decayMillis` | `2000` | Milliseconds per point the layer loses once the hold runs out. |
| `threatRadius` | `16` | How near a hostile mob or a recent attacker must be for a dig to count, in blocks. |
| `attackerWindowMillis` | `10000` | How recently a player must have hit you to count as a threat, in milliseconds. |
| `updateMillis` | `1000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `14` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Discovery leading Golemancy makes the **Clockwork Seeker**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#discovery)

[← Previous](/adapt/mutation-abilities/discovery#excavation "Earthen Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#herbalism "Verdant Seeker")

### Shared Field Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Field Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes.ac5cd22883ee-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Field Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes.b1d19759ae0f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Field Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes-pack.62ef882ae0c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shared Field Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes-pack.d2e2c79ec6e1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Field Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes-plain.61e890b7961b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shared Field Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/1-shared-field-notes-plain.0943fa453f1d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Field Notes](/adapt/18-skill-discovery#field-notes-discovery-field-notes).

Your golems' hits gain several times your Field Notes bonus against each species you have studied. From level 2 they take that bonus less damage from those species, and their kills bank toward your notes and pay the first kill bounty.

How to use: Let a bound golem hit a creature of a species you hold a Field Notes or Explorer's Luck bonus on.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `2, 3, 4` | How many times your banked bonus a golem's hit adds against that species, at levels 1, 2 and 3. |
| `guardLevel` | `2` | The level from which golems take your banked bonus less damage from that species. |
| `guardShare` | `1` | Share of your banked bonus a golem takes off a hit from that species. |
| `bountyFromLevel` | `2` | The level from which a golem's first kill of a species pays you its bounty. |
| `bankPerKill` | `0.25` | Bonus a golem kill banks below the bounty level when Explorer's Luck holds your notes. |

### Breach Team

<div class="adapt-demo">
<video aria-label="First-person demonstration of Breach Team" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team.534c25358e3e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Breach Team" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team.af620b3c9294-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Breach Team, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team-pack.0217ddc51e47-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Breach Team, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team-pack.d8dffb013b66-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Breach Team, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team-plain.54cb963d648e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Breach Team, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/2-breach-team-plain.957a0cd5274f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

On entering a new structure, your following golems charge in stronger, draw the defenders onto themselves and drop their Shattered Cores at your feet.

How to use: Walk into a generated structure you have not stood in for 5 minutes with combat golems following you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `30000, 45000, 60000` | How long the breach lasts at levels 1, 2 and 3, in milliseconds. |
| `damageBonusByLevel` | `0.4, 0.6, 0.8` | Attack damage golems gain at levels 1, 2 and 3, as a share. |
| `resistanceByLevel` | `0, 0, 1` | Resistance level golems gain at levels 1, 2 and 3, from 0 (Resistance I). |
| `knockbackResistance` | `1` | Knockback resistance golems gain, from 0 to 1. |
| `tauntMillis` | `5000` | How long hostile mobs near a golem switch their target to it, in milliseconds. |
| `tauntRadius` | `8` | How near a golem a hostile mob must be to switch its target to it, in blocks. |
| `followRadius` | `32` | How far from you a following golem still joins the breach, in blocks. |
| `maxGolems` | `8` | Most golems that join a breach. |
| `chargeRadius` | `24` | How far a golem looks for a hostile to charge, in blocks. |
| `reorderMillis` | `4000` | How long before a golem is sent again at the same hostile, in milliseconds. |
| `revisitMillis` | `300000` | How long a structure stays visited after you leave it, in milliseconds. |
| `trailTicks` | `60` | How long each golem's charge trail draws, in ticks. |

### Pointed Gaze

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pointed Gaze" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze.5be686ffbf06-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pointed Gaze" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze.7c0c4189006a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pointed Gaze, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze-pack.6e6b18fc1a38-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pointed Gaze, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze-pack.4ff5b2296a5d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pointed Gaze, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze-plain.5886c55cc0f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pointed Gaze, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-golemancy/3-pointed-gaze-plain.f600728ca2dc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3.

Look at a foe for a moment and your combat golems nearby attack it together, faster and harder.

How to use: Hold your Insight look on a hostile creature for half a second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `gazeMillis` | `500` | How long you hold the look before golems go, in milliseconds. |
| `gazeRange` | `32` | Farthest a creature can be looked at from, in blocks. |
| `reachByLevel` | `16, 24, 32` | Reach around you in which combat golems answer, at levels 1, 2 and 3, in blocks. |
| `damageBonusByLevel` | `0.3, 0.45, 0.6` | Extra damage golems deal to the focus, at levels 1, 2 and 3, as a share. |
| `focusMillis` | `10000` | How long golems keep after the creature, in milliseconds. |
| `chaseSpeedBonus` | `0.3` | Movement speed golems gain on the way to the focus, as a share. |
| `maxGolems` | `12` | Most golems sent at once. |
| `slowGolems` | `2` | Golems that must have hit the focus within contactMillis before it is slowed. |
| `contactMillis` | `1000` | How recent a golem's hit must be to count as in contact, in milliseconds. |
| `slowAmplifier` | `1` | Slowness level on the focus while golems are in contact, from 0 (Slowness I). |
| `slowTicks` | `30` | How long each slow refresh lasts, in ticks. |
| `maxEyeFlashes` | `6` | Most golem eyes flashed when the gaze lands. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Discovery leading Herbalism makes the **Verdant Seeker**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#discovery)

[← Previous](/adapt/mutation-abilities/discovery#golemancy "Clockwork Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#hunter "Feral Seeker")

### While You Wander

<div class="adapt-demo">
<video aria-label="First-person demonstration of While You Wander" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander.bc85ab940dfd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of While You Wander" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander.a5e50c468fe8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of While You Wander, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander-pack.dd8ff5018fe3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of While You Wander, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander-pack.61a99bb5ffd2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of While You Wander, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander-plain.c5d2b5b2b67a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of While You Wander, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/1-while-you-wander-plain.1c8b2f3a8b94-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Discovery XP you earn far from your fields banks growth for them. When you return, the crops grow by what you banked.

How to use: Sweep a field with Harvest Moon to keep it, then explore more than 128 blocks away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `xpPerStageByLevel` | `100, 75, 50` | Novelty Discovery XP per banked growth stage at levels 1, 2 and 3. |
| `fieldsByLevel` | `2, 3, 4` | Fields kept at levels 1, 2 and 3; a new field past the cap replaces the oldest. |
| `fieldRadius` | `24` | Radius of a field around the middle of the sweep that marked it, in blocks. |
| `fieldHeight` | `4` | Blocks above and below the field middle whose crops grow. |
| `awayDistance` | `128` | Distance from a field beyond which novelty XP banks growth for it, in blocks. |
| `maxStages` | `7` | Most growth stages one field can bank. |
| `returnDistance` | `48` | Distance from a field within which its bank is spent, in blocks. |
| `cropsPerTick` | `64` | Most crops advanced in one tick while a field grows. |
| `slicesPerTick` | `2` | Rows of the field scanned in one tick while it grows. |

### Harvest Lessons

<div class="adapt-demo">
<video aria-label="First-person demonstration of Harvest Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons.22eea7bc9f67-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Harvest Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons.97f739ec393d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Harvest Lessons, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons-pack.619679ad6346-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Harvest Lessons, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons-pack.83611395a856-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Harvest Lessons, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons-plain.4ebd925dd649-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Harvest Lessons, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/2-harvest-lessons-plain.d110cc9cb4c1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Ripe crops you harvest drop experience. Crops grown by bone meal or Adapt growth pay nothing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cropsPerPointByLevel` | `3, 2, 1` | Ripe natural crops per experience point at levels 1, 2 and 3; fractions carry over. |
| `maxPointsPerMinute` | `600` | Most experience points paid in one minute. |
| `maxOrbPoints` | `7` | Most points in one experience orb. |
| `maxMotes` | `6` | Most green motes the plain effect shows for one payout. |

### Native Thicket

<div class="adapt-demo">
<video aria-label="First-person demonstration of Native Thicket" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket.c2872b798342-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Native Thicket" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket.1631385928d7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Native Thicket, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket-pack.6865e0f973bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Native Thicket, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket-pack.f43f159b1ccb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Native Thicket, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket-plain.8a982c66875c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Native Thicket, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-herbalism/3-native-thicket-plain.7c3ddc2dd9e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 30 s, 25 s, 20 s at levels 1, 2 and 3.

Raise the plants of the biome you stand in around you: thorns, cactus, vine walls and more.

How to use: Sneak and press swap-hands with a hoe, standing on natural ground in a biome you have visited.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 25000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `5, 7, 9` | Thicket radius at levels 1, 2 and 3, in blocks. |
| `lifeMillisByLevel` | `6000, 8000, 10000` | How long the plants stand at levels 1, 2 and 3, in milliseconds. |
| `damageByLevel` | `1, 1.5, 2` | Damage per second of thorns and roots at levels 1, 2 and 3. |
| `cactusDamage` | `2` | Damage per second to a mob touching thicket cactus. |
| `bossDamageShare` | `0.5` | Share of thicket damage a boss takes. |
| `areaTicks` | `10` | Ticks between passes over what stands in the thicket. |
| `slowMarginTicks` | `5` | Extra ticks each slow outlasts a pass. |
| `thornSlowAmplifier` | `1` | Slowness amplifier of thorns, 0 for Slowness I. |
| `rootSlowAmplifier` | `1` | Slowness amplifier of nether roots, 0 for Slowness I. |
| `halfSpeedAmplifier` | `2` | Slowness amplifier of grass and kelp, about half speed at 2. |
| `tipMillis` | `1000` | Milliseconds a mob stands on dripleaf before it tips. |
| `tipTicks` | `20` | Ticks a tipped mob staggers. |
| `tipSlowAmplifier` | `3` | Slowness amplifier of a tipped mob's stagger. |
| `poisonTicks` | `60` | Ticks of Poison I a mob in mushrooms takes. |
| `playerSlowMillis` | `2000` | Milliseconds a player walking into the thicket is slowed at most. |
| `wallHeight` | `3` | Height of the vine walls, in blocks. |
| `snap` | `2` | Blocks above or below your feet a plant may root. |
| `plantsPerTick` | `64` | Most plants raised in one tick. |
| `fadeTicks` | `10` | Ticks the plants take to wither back into the soil. |

## Hunter {#hunter .pt-4 .pt-md-0}

Discovery leading Hunter makes the **Feral Seeker**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#discovery)

[← Previous](/adapt/mutation-abilities/discovery#herbalism "Verdant Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#kinetics "Kinetic Seeker")

### Sighted

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sighted" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted.49f4e60e10e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sighted" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted.89c590181f76-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sighted, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted-pack.bfed8a7a7acc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sighted, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted-pack.641a3262e9ed-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sighted, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted-plain.3022a03d1584-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sighted, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/1-sighted-plain.8e2225466e50-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Look at a mob to mark it as your quarry. You see it through walls, and your hits on it fire your Struck boons as if you had been hit.

How to use: Look at a mob for three quarters of a second, then hit it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markMillis` | `750` | How long you hold the look to mark a quarry, in milliseconds. |
| `gazeRange` | `32` | Farthest a mob can be marked from, in blocks. |
| `quarryMillis` | `60000` | How long a quarry stays marked, in milliseconds. |
| `glanceWindowMillis` | `15000` | How long after a quarry dies a single glance marks the next one, in milliseconds. |
| `glowRangeByLevel` | `48, 64, 96` | How far the quarry is seen through walls at levels 1, 2 and 3, in blocks. |
| `paceMillisByLevel` | `1500, 1250, 1000` | Shortest gap between boon triggers at levels 1, 2 and 3, in milliseconds. |
| `bossPaceMultiplier` | `2` | How many times longer the gap is when the quarry is a boss. |
| `boonTicks` | `100` | How long each free boon lasts, in ticks. |
| `glowRefreshTicks` | `10` | How long each outline refresh lasts, in ticks. |

### Tripwire Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tripwire Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct.c7e078a03d4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tripwire Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct.502bf0a1d77e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tripwire Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct-pack.b9b0af0754ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tripwire Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct-pack.6d16cf2f7c81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tripwire Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct-plain.2e294b107460-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tripwire Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/2-tripwire-instinct-plain.b77e464a7345-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Your placed snares leap onto creatures you have studied or read when they come close.

How to use: Place a Hunter's Snare near where studied or read creatures will pass.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `3, 5, 7` | How far a snare leaps at levels 1, 2 and 3, in blocks. |
| `rootTicksByLevel` | `30, 40, 50` | Shortest root a leap gives a hostile mob at levels 1, 2 and 3, in ticks. |
| `rootSpeedShare` | `-1` | Movement speed share a leap root takes away, from 0 to -1. |
| `leapCooldownMillis` | `3000` | Shortest gap between two leaps of one snare, in milliseconds. |
| `readWindowMillis` | `20000` | How recent an Insight read must be for its creature to count as known, in milliseconds. |

### Known Prey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Known Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey.3f847019a09e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Known Prey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey.2193d84b901a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Known Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey-pack.e4e4d16870d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Known Prey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey-pack.858fa594eb84-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Known Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey-plain.8933b7254ec8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Known Prey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-hunter/3-known-prey-plain.26443e942bee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your Apex Predator ramp starts higher on studied species and carries from one creature of that species to the next.

How to use: Hit creatures of a species you have studied with Apex Predator or Predator Focus.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `startStacksByLevel` | `2, 3, 4` | Stacks the first hit on a studied species starts the ramp at, at levels 1, 2 and 3. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Discovery leading Kinetics makes the **Kinetic Seeker**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#discovery)

[← Previous](/adapt/mutation-abilities/discovery#hunter "Feral Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#nether "Infernal Seeker")

### Pulse Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/1-pulse-leap.f28b4ad45d89-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pulse Leap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/1-pulse-leap-pack.57cead5cb899-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pulse Leap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/1-pulse-leap-plain.341f7696a292-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 35 s, 25 s, 15 s at levels 1, 2 and 3.

Sneak and right-click with a compass to send a Cartographer Pulse: when it finds a structure, you are also launched toward it and drift down with lighter gravity until you land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `35000, 25000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `launchBlocksByLevel` | `10, 14, 18` | Blocks of launch at levels 1, 2 and 3. |
| `speedPerRootBlock` | `0.35` | Horizontal speed per square root of the launch blocks. |
| `lift` | `0.6` | Upward speed of the launch. |
| `gravityCut` | `0.6` | Share of gravity taken away while you hang. |
| `maxHangTicks` | `200` | Longest hang, in ticks, in case you never touch the ground. |

### Summit Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Summit Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey.f55df31ebf87-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Summit Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey.fe5e3353603f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Summit Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey-pack.948717d98fdb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Summit Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey-pack.61fa73dcc145-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Summit Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey-plain.305f218d3d7e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Summit Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/2-summit-survey-plain.069d337f2168-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3. Requires [Moon Jump](/adapt/23-skill-kinetics#moon-jump-kinetics-moon-jump).

Passive: at the top of each jump while Featherweight is active (your higher, floating jumps), your action bar lists the nearest few structures around you with direction and distance for a few seconds, and a short line points to each.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `listedByLevel` | `3, 4, 6` | Structures listed at levels 1, 2 and 3. |
| `baseRange` | `256` | Search range before the level's bonus, in blocks. |
| `rangeBonusByLevel` | `0.25, 0.5, 1` | Search range bonus at levels 1, 2 and 3, as a share. |
| `listTicks` | `100` | How long the list shows, in ticks. |

### First Footfall

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Footfall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall.999eca6b9e19-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of First Footfall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall.a96bc730e406-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of First Footfall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall-pack.2f856ba0509b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of First Footfall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall-pack.12eb6a6a36a0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of First Footfall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall-plain.594c5f7f9422-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of First Footfall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-kinetics/3-first-footfall-plain.23375e9eb347-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Your first hard landing after arriving in a biome you have not been in for a while costs less fall damage and gives you a burst of speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `biomeWindowMillis` | `600000` | How long you must stay out of a biome before arriving there counts again, in milliseconds. |
| `fallCutByLevel` | `0.5, 0.75, 1` | Share of the fall damage taken away at levels 1, 2 and 3. |
| `burstTicks` | `100` | Speed burst length before the level's multiplier, in ticks. |
| `burstMultiplierByLevel` | `1.5, 2, 3` | Speed burst length multiplier at levels 1, 2 and 3. |
| `speedBonus` | `0.4` | Movement speed added during the burst, as a share. |

## Nether {#nether .pt-4 .pt-md-0}

Discovery leading Nether makes the **Infernal Seeker**. [Swap lead to Nether](/adapt/mutation-abilities/nether#discovery)

[← Previous](/adapt/mutation-abilities/discovery#kinetics "Kinetic Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#pickaxes "Deep Seeker")

### Ember Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Eye with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye.df265e66632a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye.41051a542b9c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ember Eye with the Adapt client, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye-pack.e8e1a53cf243-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ember Eye, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye-pack.59478d66adbf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ember Eye with the Adapt client, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye-plain.4591f43f2304-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ember Eye, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/1-ember-eye-plain.1ee1ae63fa8f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: ancient debris, gilded blackstone, chests and spawners near you glow for you through rock. The scan repeats on a slow pulse.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 10, 16` | Reach through rock at levels 1, 2 and 3, in blocks. |
| `pulseMillis` | `10000` | Milliseconds between pulses. |
| `maxOutlines` | `12` | Most blocks of each kind outlined per pulse. |

### Basalt Armor

<div class="adapt-demo">
<video aria-label="First-person demonstration of Basalt Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor.ed7c7c521c4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Basalt Armor" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor.f1cb13bf6e7f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Basalt Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor-pack.3c1a64c8e5fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Basalt Armor, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor-pack.0569f21329da-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Basalt Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor-plain.70bff85aae6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Basalt Armor, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/2-basalt-armor-plain.cc7eac07a4e3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: basalt, blackstone and nether bricks around you count as extra hard rock for World Armor (bonus armor from hard blocks like stone around you), so you get more armor in basalt deltas and fortresses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deepslateShareByLevel` | `0.5, 0.75, 1` | Extra weight of each nether rock block at levels 1, 2 and 3, as a share of deepslate's World Armor weight. |
| `updateMillis` | `3000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |

### Lava Reading

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Reading with the Adapt client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/3-lava-reading.1e8bef5cc4e6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lava Reading with the Adapt client, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/3-lava-reading-pack.797b411cc32f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lava Reading with the Adapt client, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-nether/3-lava-reading-plain.70fb54a5d420-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Look at lava for a moment and a line only you see marks the shortest straight crossing of that pool. Your action bar shows its length in blocks and about how much food walking across it would cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 48, 72` | Longest crossing read at levels 1, 2 and 3, in blocks each way. |
| `lookMillis` | `1000` | How long you look at the lava before it is read, in milliseconds. |
| `lookReach` | `32` | Farthest lava you can read from, in blocks. |
| `foodPerBlock` | `0.25` | Food a Lava Walker crossing costs per block of lava, for the estimate shown. |
| `lineTicks` | `100` | How long the crossing line shows, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Discovery leading Pickaxes makes the **Deep Seeker**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#discovery)

[← Previous](/adapt/mutation-abilities/discovery#nether "Infernal Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#ranged "Far-Sighted Seeker")

### Prospector's Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Prospector's Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye.d9b251f45f1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Prospector&#x27;s Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye.68ec72b1bd3f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Prospector's Eye, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye-pack.63a4f764b100-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Prospector&#x27;s Eye, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye-pack.b647c5cc5643-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Prospector's Eye, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye-plain.1acf96448ed7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Prospector&#x27;s Eye, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/1-prospectors-eye-plain.060175f8b1b6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: ore within a few blocks in front of you glows for you through stone, for each kind of ore you have mined enough of while you have this ability. Deepslate ores count with their stone kind.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `4, 6, 8` | Reach of the ore outlines at levels 1, 2 and 3, in blocks. |
| `minedPerFamilyByLevel` | `48, 24, 12` | Ore of one kind you must have mined to see that kind, at levels 1, 2 and 3. |
| `viewConeCos` | `0.5` | Narrowest view alignment (cosine) that still outlines an ore. |
| `maxOutlines` | `10` | Most ores outlined per pulse. |
| `pulseMillis` | `1500` | Milliseconds between scans. |

### Lode Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lode Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/2-lode-compass.3191ccfc10d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lode Compass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/2-lode-compass-pack.42ae9eb4504f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lode Compass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/2-lode-compass-plain.aa81fa78a7e5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 30 s, 18 s, 10 s at levels 1, 2 and 3. Requires [Cartographer Pulse](/adapt/18-skill-discovery#cartographer-pulse-discovery-cartographer-pulse).

Sneak and right-click with a compass while holding an ore, raw ore, ingot or gem in your off hand to point the compass at the nearest block of that ore instead of a structure. A line only you see shows the way, and your action bar shows the distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `30000, 18000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `outlineRange` | `24` | Distance within which a client with the mod outlines the vein itself, in blocks. |
| `reachByLevel` | `24, 32, 48` | Vein search reach at levels 1, 2 and 3, in blocks. |
| `sampleStep` | `2` | Blocks between the read positions; veins are wider than one block. |
| `lineTicks` | `80` | How long the direction line shows, in ticks. |

### Stone Bound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Bound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound.968d6bd740dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Bound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound.3c02f64c1c10-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Bound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound-pack.2058c94d4409-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stone Bound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound-pack.aecef00a0684-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Bound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound-plain.2578e052d8db-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stone Bound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-pickaxe/3-stone-bound-plain.8def1820790e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Eternal Pick stack you carry (gained by mining natural blocks, fading when you stop) raises your World Armor (bonus armor from hard blocks like stone around you) by a share, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.15, 0.25, 0.35` | World Armor raised per Stone Skin stack at levels 1, 2 and 3, as a share. |
| `maxStacks` | `5` | Most Stone Skin stacks counted. |
| `updateMillis` | `1000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |

## Ranged {#ranged .pt-4 .pt-md-0}

Discovery leading Ranged makes the **Far-Sighted Seeker**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#discovery)

[← Previous](/adapt/mutation-abilities/discovery#pickaxes "Deep Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#rift "Rifted Seeker")

### Studied Target

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Target" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/1-studied-target.29fa85a75214-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Studied Target, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/1-studied-target-pack.c0f9d60a03f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Studied Target, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/1-studied-target-plain.8483e65ecea7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Look at a mob for a moment to lock onto it for a while, shown by a red ring. Your next arrow curves to it in flight, and from level 3 it does so even when the mob is behind cover.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `homingDegreesPerTick` | `12` | How fast the seeking arrow turns toward the target where it flies as a bolt, in degrees per tick. |
| `gazeMillisByLevel` | `1000, 750, 500` | How long you study a creature at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 36, 48` | Farthest a creature can be locked from at levels 1, 2 and 3, in blocks. |
| `lockMillisByLevel` | `8000, 12000, 16000` | How long a lock waits for the shot at levels 1, 2 and 3, in milliseconds. |
| `throughCoverLevel` | `3` | The level from which the arrow seeks a locked creature behind cover. |
| `maxFlightMillis` | `6000` | Longest a seeking arrow steers, in milliseconds. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Pulse Flare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pulse Flare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare.aeff39de2110-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pulse Flare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare.58acdbc6cc16-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pulse Flare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare-pack.aa432ca9726e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pulse Flare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare-pack.b7edf00cedb4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pulse Flare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare-plain.2c5f6d5dc194-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pulse Flare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/2-pulse-flare-plain.8f7a060bcb7b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Cartographer Pulse](/adapt/18-skill-discovery#cartographer-pulse-discovery-cartographer-pulse).

A Cartographer Pulse while you carry a bow or crossbow also fires a burning flare arrow toward the structure and leaves a marker line pointing at it. It uses one arrow.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `flareTicksByLevel` | `1200, 2400, 3600` | How long the flare and its marker last at levels 1, 2 and 3, in ticks. |
| `flareSpeed` | `3` | Speed of the flare arrow. |
| `lineBlocks` | `24` | Length of the marker line, in blocks. |

### Distant Lessons

<div class="adapt-demo">
<video aria-label="First-person demonstration of Distant Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons.50bbfdfe01a8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Distant Lessons" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons.06762ac94205-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Distant Lessons, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons-pack.410e5f2d356b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Distant Lessons, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons-pack.cb9a139beede-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Distant Lessons, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons-plain.119baa796aa7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Distant Lessons, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-ranged/3-distant-lessons-plain.e292fff473fe-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Field Notes](/adapt/18-skill-discovery#field-notes-discovery-field-notes).

A distant bow kill doubles Field Notes credit. Nearby creatures of the same species light up for you and take Slowness II.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `distanceByLevel` | `30, 25, 20` | Distance a kill needs at levels 1, 2 and 3, in blocks. |
| `radiusByLevel` | `8, 12, 16` | Search radius around the kill at levels 1, 2 and 3, in blocks. |
| `durationTicksByLevel` | `80, 120, 160` | Duration of the outline and Slowness II at levels 1, 2 and 3, in ticks. |
| `maxTargets` | `8` | Most creatures revealed by a single kill. |

## Rift {#rift .pt-4 .pt-md-0}

Discovery leading Rift makes the **Rifted Seeker**. [Swap lead to Rift](/adapt/mutation-abilities/rift#discovery)

[← Previous](/adapt/mutation-abilities/discovery#ranged "Far-Sighted Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#seaborne "Tidal Seeker")

### Seeker's Eye

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seeker's Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye.ff677072b461-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seeker&#x27;s Eye" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye.b3cf45cf8217-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seeker's Eye, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye-pack.99b978a14ea0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seeker&#x27;s Eye, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye-pack.a1693796826f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seeker's Eye, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye-plain.5a979e1042f9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seeker&#x27;s Eye, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/1-seekers-eye-plain.cfc5d6ae8544-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and left-click with an ender eye to choose a structure kind, then right-click with it to use the eye up and find the nearest structure of that kind. A particle trail points the way, your compass points to it and your action bar shows its distance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `eyeSpeed` | `0.8` | Speed of the thrown eye where it flies as a bolt, in blocks per tick. |
| `eyeHangTicks` | `80` | Ticks the thrown eye lasts where it flies as a bolt. |
| `reachByLevel` | `500, 1000, 2000` | Search reach at levels 1, 2 and 3, in blocks. |
| `flightBlocks` | `12` | How far the eye's trail reaches, in blocks. |

### Survey Pearl

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Pearl" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/2-survey-pearl.a5ed730d26ef-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Survey Pearl, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/2-survey-pearl-pack.9248f12c8ff0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Survey Pearl, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/2-survey-pearl-plain.c55e7a52260e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when an ender pearl you throw lands, chests and spawners around the landing spot glow for you through blocks for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `10, 14, 18` | Reach around the landing at levels 1, 2 and 3, in blocks. |
| `glowTicks` | `100` | How long the glow lasts, in ticks. |
| `maxOutlines` | `12` | Most blocks outlined per landing. |

### Atlas Recall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Atlas Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall.c24ca4241f59-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Atlas Recall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall.c556fc9ef484-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Atlas Recall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall-pack.6be9355f45e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Atlas Recall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall-pack.27eba6645d5c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Atlas Recall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall-plain.23d24621ccbb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Atlas Recall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-rift/3-atlas-recall-plain.60ea47356d23-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Chart structures and take a compass bearing back. Away from home, Void Skin takes you to the nearest charted refuge when swarmed or stranded outside the Nether.

How to use: Sneak and swing a book at the sky. Stand inside a structure to mark it, or outside to take a bearing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `300, 600, 1000` | Farthest charted spot used at levels 1, 2 and 3, in blocks. |
| `windowMillis` | `1000` | How soon after the lethal hit the save blink is caught, in milliseconds. |
| `swarmCount` | `3` | Monsters within Void Skin's hop reach that make a creature's killing blow count as a swarm. |
| `homeRadius` | `96` | Distance from your bed inside which saves keep Void Skin's local hop, in blocks. |
| `chartedCap` | `16` | How many charted spots are remembered; the oldest go first. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Discovery leading Seaborne makes the **Tidal Seeker**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#discovery)

[← Previous](/adapt/mutation-abilities/discovery#rift "Rifted Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#stealth "Silent Seeker")

### Seafloor Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seafloor Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey.9554bbcc481c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seafloor Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey.982629a71039-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seafloor Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey-pack.ffbae387dcde-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seafloor Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey-pack.71abdf5fadb5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seafloor Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey-plain.b2fa277a24f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seafloor Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/1-seafloor-survey-plain.b5ef87ea090a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are in water, your action bar names the nearest shipwreck, ocean ruin, ocean monument or buried treasure with its direction and distance, and a short line points to it. From level 2, chests and spawners near you also glow for you through blocks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseRange` | `160` | Sea structure search range before the multiplier, in blocks. |
| `rangeMultiplierByLevel` | `1.5, 2, 3` | Search range multiplier at levels 1, 2 and 3. |
| `maxRange` | `600` | Longest search range, in blocks. |
| `pulseMillis` | `4000` | Milliseconds between survey pulses while in water. |
| `keenEyeFromLevel` | `2` | The level from which Keen Eye outlines chests all around you. |
| `keenEyeReach` | `16` | Reach of the chest outlines, in blocks. |
| `maxOutlines` | `8` | Most chests outlined per pulse. |

### Tidal Brush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tidal Brush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush.8c36d897eee2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tidal Brush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush.9d227402d221-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tidal Brush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush-pack.18fcebaa5a97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tidal Brush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush-pack.3c4a2fdb5843-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tidal Brush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush-plain.6e5da16dd402-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tidal Brush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/2-tidal-brush-plain.17f4416972ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you finish brushing suspicious sand or gravel while in water or rain, you get extra common archaeology finds such as brick, clay or flint. Each block also has a chance to give a nautilus shell or prismarine crystals.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `2, 3, 4` | Brushing speed at levels 1, 2 and 3; each whole step above 1 is one extra find and the rest is the chance of another. |
| `seaFindChance` | `0.25` | Chance a finished block also gives a sea find. |
| `shellShare` | `0.3` | Share of sea finds that are a nautilus shell rather than prismarine crystals. |

### Brine Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Brine Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending.27308845c95c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Brine Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending.d82a68a8ae95-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Brine Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending-pack.83e22719bdd5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Brine Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending-pack.8ee821041908-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Brine Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending-plain.992da95c68af-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Brine Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-seaborne/3-brine-mending-plain.6d78b8dbb1af-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you are in water or rain, Better Mending (sneak and left-click with a damaged Mending item to repair it with experience points) repairs more durability per experience point.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 2, 3` | Repair per experience point multiplier at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Discovery leading Stealth makes the **Silent Seeker**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#discovery)

[← Previous](/adapt/mutation-abilities/discovery#seaborne "Tidal Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#swords "Bladed Seeker")

### Unseen Study

<div class="adapt-demo">
<video aria-label="First-person demonstration of Unseen Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study.37350ce5a636-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Unseen Study" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study.36a132d205c0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Unseen Study, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study-pack.3a293bc99808-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Unseen Study, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study-pack.cabdac73fcb4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Unseen Study, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study-plain.406f458bde93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Unseen Study, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/1-unseen-study-plain.01dadc2ebe2b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Look at a mob and your action bar shows whether it can see you. If it can, keep looking at it while you sneak for a moment: it loses track of you and cannot target you again for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `1200, 900, 600` | How long you study a creature while sneaking at levels 1, 2 and 3, in milliseconds. |
| `targetCooldownMillisByLevel` | `15000, 10000, 6000` | How long before the same creature can be studied again at levels 1, 2 and 3, in milliseconds. |
| `lostMillis` | `5000` | How long a studied creature cannot take you as its target again, in milliseconds. |
| `gazeRange` | `24` | Farthest a creature can be studied from, in blocks. |

### Blindside Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blindside Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes.8a29e2c3afe6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blindside Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes.a6a0a075bbbc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blindside Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes-pack.0f70f29cbbea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blindside Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes-pack.5ff1c34e3422-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blindside Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes-plain.78027945c041-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blindside Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/2-blindside-notes-plain.f384fd4f0bb4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Field Notes](/adapt/18-skill-discovery#field-notes-discovery-field-notes).

Your Field Notes damage bonus for a species counts for more on hits that creature never saw coming, from behind or while Stealth hides you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.25, 1.5, 2` | Field Notes bonus multiplier on unseen hits at levels 1, 2 and 3. |

### Vanishing Lesson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vanishing Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson.96fb596db7d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Vanishing Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson.ccd38915a077-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vanishing Lesson, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson-pack.e0fd285457e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Vanishing Lesson, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson-pack.3ed7ce22c0e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vanishing Lesson, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson-plain.94c9aa515cee-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Vanishing Lesson, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-stealth/3-vanishing-lesson-plain.a5e23660885c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), a smoke cloud bursts around you for a few seconds. Inside it you turn invisible, mobs drop their aggression and cannot target you, and everything inside is blinded, you included.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudSecondsByLevel` | `2, 3, 4` | How long the cloud lasts at levels 1, 2 and 3, in seconds. |
| `radius` | `3` | Radius of the cloud in blocks. |

## Swords {#swords .pt-4 .pt-md-0}

Discovery leading Swords makes the **Bladed Seeker**. [Swap lead to Swords](/adapt/mutation-abilities/swords#discovery)

[← Previous](/adapt/mutation-abilities/discovery#stealth "Silent Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#taming "Wild Seeker")

### Studied Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/1-studied-strike.6dea479e0fb4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Studied Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/1-studied-strike-pack.82c3a217c966-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Studied Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/1-studied-strike-plain.1bbf79813387-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 18 s, 13 s, 8 s at levels 1, 2 and 3.

Look at a mob or player for a few seconds until sparks burst over it. Your next sword hit on it deals extra damage, as Duelist's Verdict's bonus against low-health targets would, whatever its health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 13000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `crosshairTicks` | `200` | Ticks the crosshair stays on a studied creature for a client with the mod. |
| `studyMillisByLevel` | `2000, 1500, 1000` | How long you study a creature at levels 1, 2 and 3, in milliseconds. |
| `finishingBonus` | `0.35` | Finishing bonus without Duelist's Verdict, as a share of the hit. |
| `gazeRange` | `16` | Farthest a creature can be studied from, in blocks. |

### Last Lesson

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson.0bbaf7180a81-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Last Lesson" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson.cd0f38baf912-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Last Lesson, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson-pack.fecb693b73cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Last Lesson, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson-pack.54ca1974a123-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Last Lesson, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson-plain.550023d87e33-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Last Lesson, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/2-last-lesson-plain.ae0a3605c600-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after Experimental Resistance saves you (it spends experience levels to soften a hit that would leave you at low health), your next sword hit within a few seconds heals you for a share of its damage. Only the first sword hit after the save counts.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `0.4, 0.55, 0.7` | Share of the hit's damage healed at levels 1, 2 and 3. |
| `windowMillis` | `4000` | How long after the save the healing hit may land, in milliseconds. |

### Ground Truth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Truth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth.16a28718de87-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ground Truth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth.71e41c169a08-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ground Truth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth-pack.7aec7c27e0ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ground Truth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth-pack.78c8f3076e45-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ground Truth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth-plain.8c59f1ab5c01-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ground Truth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-swords/3-ground-truth-plain.469670d82cba-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while exactly one hostile mob or player is near you, World Armor (bonus armor from hard blocks like stone around you) gives you more armor.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `multiplierByLevel` | `1.5, 1.75, 2` | World Armor multiplier in a duel at levels 1, 2 and 3. |
| `engageRadius` | `8` | Radius in which foes count toward the duel, in blocks. |
| `updateMillis` | `1000` | Milliseconds between armor refreshes for one player. |
| `maxBonus` | `6` | Most armor this ability adds. |
| `radius` | `3` | Radius of the block scan around you, in blocks. |

## Taming {#taming .pt-4 .pt-md-0}

Discovery leading Taming makes the **Wild Seeker**. [Swap lead to Taming](/adapt/mutation-abilities/taming#discovery)

[← Previous](/adapt/mutation-abilities/discovery#swords "Bladed Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#tragoul "Sanguine Seeker")

### Pack Scouts

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Scouts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts.416848839522-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Scouts" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts.e5cef0f73406-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Scouts, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts-pack.70769a72b280-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Scouts, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts-pack.cf6f84e288de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Scouts, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts-plain.11dac8a786c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Scouts, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/1-pack-scouts-plain.654a6ab45824-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: chests and spawners near your closest few pets glow for you through blocks. From level 2, when one of your pets is the first to reach a biome or structure type you have never visited, you get experience and a short burst of speed.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | Outline reach around each pet at levels 1, 2 and 3, in blocks. |
| `petsByLevel` | `2, 3, 4` | Pets that scout at levels 1, 2 and 3. |
| `trailblazerFromLevel` | `2` | The level from which a pet's first visit earns a reward. |
| `petRange` | `48` | How far from you a pet can be and still scout, in blocks. |
| `maxOutlinesPerPet` | `4` | Most outlines around one pet per pulse. |
| `experiencePerVisit` | `10` | Experience points a pet's first visit pays you. |
| `speedBonus` | `0.2` | Movement speed added after a pet's first visit, as a share. |
| `speedTicks` | `100` | How long the speed burst lasts, in ticks. |
| `pulseMillis` | `2000` | Milliseconds between scouting pulses. |

### Studied Taming

<div class="adapt-demo">
<video aria-label="First-person demonstration of Studied Taming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming.7e2d57bdbda3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Studied Taming" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming.e3f937edb671-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Studied Taming, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming-pack.1f39b7a0fd68-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Studied Taming, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming-pack.083e4acdf000-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Studied Taming, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming-plain.97cba001ab40-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Studied Taming, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/2-studied-taming-plain.67305727c53f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Look at an untamed animal for a moment, then feed it its taming food: Wild Empathy (a better chance to tame an animal) gets an extra chance to tame it at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyMillisByLevel` | `1250, 900, 550` | How long you study the animal at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.3, 0.5, 0.8` | Tame chance added at levels 1, 2 and 3, in points of chance. |
| `gazeRange` | `16` | Farthest an animal can be studied from, in blocks. |

### Pack Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes.82fa86f6208a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes.b4be5504ce81-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes-pack.9fe87dcc47b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes-pack.65bf33b15bf6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes-plain.364f4d2a63d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-taming/3-pack-notes-plain.e7f1a02fd176-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Field Notes](/adapt/18-skill-discovery#field-notes-discovery-field-notes).

Passive: when one of your pets kills a mob, it can count as your own kill for Explorer's Luck, banking extra damage against that kind of mob and paying its first-kill skill XP.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.75, 0.9, 1` | Chance a pet kill counts as yours at levels 1, 2 and 3, so on average its share of a kill. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Discovery leading TragOul makes the **Sanguine Seeker**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#discovery)

[← Previous](/adapt/mutation-abilities/discovery#taming "Wild Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/discovery#unarmed "Iron-Fisted Seeker")

### Blood Ledger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood Ledger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger.8e25534db070-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood Ledger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger.2f46fe2e79f7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood Ledger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger-pack.88351b94763a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood Ledger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger-pack.8f1e66cb3e10-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood Ledger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger-plain.27357ea89930-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood Ledger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/1-blood-ledger-plain.4ea9d8174c9c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Experimental Resistance can save you at zero experience. Each point of stored blood covers a level, then at rank two bones pay the balance before any experience is taken.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bloodPerLevel` | `1` | Crimson Tide blood, in health points, that pays one level of a save. |
| `bonesFromLevel` | `2` | The ability level from which bones also pay. |
| `bonesPerLevelByLevel` | `2, 2, 1` | Bones that pay one level of a save, at levels 1, 2 and 3. |

### Learned Bleeding

<div class="adapt-demo">
<video aria-label="First-person demonstration of Learned Bleeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding.8e760af8a4fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Learned Bleeding" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding.818086971dde-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Learned Bleeding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding-pack.3277a13e6ae7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Learned Bleeding, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding-pack.ebdbd24d4864-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Learned Bleeding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding-plain.3f35ce70fce8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Learned Bleeding, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/2-learned-bleeding-plain.ae3a873fe890-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when you hit a mob whose kind you have banked damage against with Explorer's Luck, Crimson Tide (all damage you deal heals you for a share) heals you extra, up to a limit each second.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.35` | Extra siphon healing at levels 1, 2 and 3, as a share of the siphon's own. |
| `healCapPerSecond` | `2` | Most extra health healed per second. |

### Pilgrim's Servant

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pilgrim's Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant.ed6639b481fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pilgrim&#x27;s Servant" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant.700b63e2e313-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pilgrim's Servant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant-pack.fcc629c399ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pilgrim&#x27;s Servant, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant-pack.74fdb4e387d4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pilgrim's Servant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant-plain.c634db6d8b0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pilgrim&#x27;s Servant, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-tragoul/3-pilgrims-servant-plain.fac9ab6aa5c2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 90 s, 1 min, 45 s at levels 1, 2 and 3.

Walking into a structure you have not been in lately raises a free Skeletal Servant beside you to walk in with you. It needs no bones.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `90000, 60000, 45000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeTicksByLevel` | `1200, 1800, 2400` | How long the servant stays at levels 1, 2 and 3, in ticks. |
| `revisitMillis` | `1200000` | How long you must stay out of a structure before walking in counts again, in milliseconds. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Discovery leading Unarmed makes the **Iron-Fisted Seeker**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#discovery)

[← Previous](/adapt/mutation-abilities/discovery#tragoul "Sanguine Seeker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/enchanting#agility "Fleet Runesmith")

### Stone Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/1-stone-knuckles.66d8d778e419-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/1-stone-knuckles-pack.3f84cba84bc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/1-stone-knuckles-plain.ce89faef4128-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while World Armor gives you armor (bonus armor from hard blocks like stone around you), your punches with an empty main hand deal extra damage for each point of it, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerPointByLevel` | `0.15, 0.25, 0.35` | Bare hand damage per World Armor point at levels 1, 2 and 3. |
| `capByLevel` | `3, 4, 5` | Most extra damage per punch at levels 1, 2 and 3. |

### Weak Point

<div class="adapt-demo">
<video aria-label="First-person demonstration of Weak Point" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/2-weak-point.2feb81793678-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Weak Point, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/2-weak-point-pack.c738696b48d2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Weak Point, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/2-weak-point-plain.f484cfac51e2-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Punch an unfamiliar creature to inflict Slowness II and Weakness II. Sneak and punch to expose a familiar one. Once per creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseTicks` | `60` | Slowness and weakness length before the level's extra, in ticks. |
| `extraTicksByLevel` | `40, 80, 120` | Extra length at levels 1, 2 and 3, in ticks. |
| `rememberedCreatures` | `512` | Creatures remembered as already struck before the memory resets. |

### Bare Brushing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bare Brushing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing.29d434ff1c2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bare Brushing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing.9a225cb79d5e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bare Brushing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing-pack.f03d527950df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bare Brushing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing-pack.202d673b2064-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bare Brushing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing-plain.a9bbfb7d8144-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bare Brushing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/discovery-unarmed/3-bare-brushing-plain.8f2a389981f5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Right-click suspicious sand or gravel with an empty hand to brush it, faster than with a brush. A block brushed clean this way gives you one Archaeologist reward, with a better chance of a rare one, but its own buried item is lost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.75, 2.25, 3` | Brushing speed at levels 1, 2 and 3, against a brush's. |
| `rareBonusByLevel` | `0.05, 0.12, 0.2` | Rare find chance added at levels 1, 2 and 3. |
| `strokeMillis` | `600` | Milliseconds between strokes at brush speed; each stroke dusts one stage. |
| `rareChanceWithoutArchaeologist` | `0.04` | Rare find chance used when you have not learned Archaeologist. |

## Fuel

An upgrade that overcharges with Discovery's Fuel takes 1 paper or map. The settings are in `adaptations/adapt/discovery/fuel.toml`.

## See also

[← Crafting](/adapt/mutation-abilities/crafting) · [All mutations](/adapt/mutation-abilities) · [Enchanting →](/adapt/mutation-abilities/enchanting)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Discovery upgrades](/adapt/upgrades/discovery). Skill: [Discovery](/adapt/18-skill-discovery).
