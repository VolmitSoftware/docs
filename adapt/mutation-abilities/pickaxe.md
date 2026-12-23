---
title: "Mutation Abilities - Pickaxes"
description: "The abilities of every mutation Pickaxes leads"
published: true
date: 2026-12-23T12:33:25.908Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Nether](/adapt/mutation-abilities/nether) · [All mutations](/adapt/mutation-abilities) · [Ranged →](/adapt/mutation-abilities/ranged)

Choose a partner below to see the three abilities you get when **Pickaxes** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/pickaxe/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/pickaxe/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Pickaxes leading Agility makes the **Fleet Delver**. [Swap lead to Agility](/adapt/mutation-abilities/agility#pickaxes)

[← Previous](/adapt/mutation-abilities/nether#unarmed "Iron-Fisted Ashwalker") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#architect "Stonewrought Delver")

**Seam Hook**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seam Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook.9eaddd2eb1ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seam Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook.051b127884a9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Cragbite**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cragbite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite.34d4cbff15c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cragbite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite.2a75a7e915bb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Tunnel Sprint**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunnel Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/2-tunnel-sprint.5e9518026ef1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Chimney Climb

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chimney Climb" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-chimney-climb.724229eaff79-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Cling to the side of a shaft (sneak in the air beside a wall) while you hold Skyrunner, and mine the block just above your head with a pickaxe to be lifted a block. Keep mining upward to climb the shaft, up to a few lifts per climb.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `liftsByLevel` | `4, 6, 8` | Lifts given during one climb at levels 1, 2 and 3. |
| `lift` | `0.42` | Upward speed of each lift. |

### Ore Rush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/2-ore-rush.07cc6c36d98f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Slipstream, each ore Motherlode breaks along a vein (the connected ores after the one you mine) banks some running speed. Start sprinting within a few seconds to spend it all at once: more ore means a faster and longer burst.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stepsPerOreByLevel` | `1, 2, 3` | Wind Up steps banked per ore at levels 1, 2 and 3. |
| `maxStepsByLevel` | `8, 12, 16` | Most steps banked at levels 1, 2 and 3. |
| `holdMillis` | `5000` | Milliseconds banked steps wait for you to sprint. |
| `speedPerStep` | `0.025` | Movement speed share each step adds. |
| `ticksPerStep` | `10` | Ticks of speed each step lasts. |

### Seam Leap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seam Leap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-leap.30fb43106f24-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Right-click with a pickaxe while aiming at an ore a few blocks away, beyond arm's reach, to be pulled up to it, as long as you hold Motherlode and Skyrunner. You get Slow Falling for a moment on the way, so you can mine a high seam without building up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `5, 7, 9` | Blocks to the ore you can leap at levels 1, 2 and 3. |
| `nearReach` | `3` | Blocks within which an ore counts as in reach and is left to Ore Chisel alone. |
| `speedPerBlock` | `0.25` | Pull speed per block of distance. |
| `maxSpeed` | `2` | Highest pull speed. |
| `lift` | `0.2` | Extra upward speed so the pull clears the floor. |
| `holdTicks` | `40` | Ticks you hang at the face on arrival. |

## Architect {#architect .pt-4 .pt-md-0}

Pickaxes leading Architect makes the **Stonewrought Delver**. [Swap lead to Architect](/adapt/mutation-abilities/architect#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#agility "Fleet Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#axes "Cleaving Delver")

**Cut to Plan**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cut to Plan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/2-cut-to-plan.d829edfdec10-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Spanwork**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spanwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/3-spanwork.36c93f68bf6b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Tunnel Builder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunnel Builder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/1-tunnel-builder.18e8aaff187c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each time Earthshaker bores a face (mining rock with a pickaxe also breaks the 3 by 3 face around it) while you look ahead, the floor around it becomes the block in your off hand, plus the walls from level 2 and the ceiling from level 3. A torch from your inventory goes down every few blocks.

| Key | Default | What it does |
|---|---|---|
| `wallsLevel` | `2` | Level from which the walls are lined as well as the floor. |
| `ceilingLevel` | `3` | Level from which the ceiling is lined too. |
| `torchSpacing` | `8` | Blocks between two torches along a tunnel. |
| `durabilityPerSwap` | `1` | Extra pickaxe durability lost per stone block swapped for lining. |
| `blocksPerTick` | `16` | Blocks lined per tick, before the server-wide cap. |
| `delayTicks` | `2` | Ticks after the swing before the ring is lined, once Earthshaker has bored. |
| `cooldownMillis` | `0` | Cooldown after a ring is lined, in milliseconds. |

### Chalked Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chalked Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/2-chalked-bore.04f0dfba605f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and mine stone or deepslate that lies on your chalk guide (the markers a Chalk Wand from Master Builder draws), with the wand in your off hand or hotbar. Earthshaker bores along the guide, breaking the rock on it as one passage, curves included. Each block costs pickaxe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `4, 8, 12` | Guide blocks bored by one swing at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per guide block bored. |

### Backfill Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Backfill Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/3-backfill-vein.0d1640f17199-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: after Motherlode breaks a vein (mining one ore breaks every connected block of it), the holes it left are filled with cobblestone or cobbled deepslate from your inventory, deepslate for deepslate ores when you have it. It stops when you run out, and never fills the spot you stand in.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holesByLevel` | `8, 16, 32` | Holes filled after one vein at levels 1, 2 and 3. |
| `maxTracked` | `64` | Most holes remembered from one vein. |

## Axes {#axes .pt-4 .pt-md-0}

Pickaxes leading Axes makes the **Cleaving Delver**. [Swap lead to Axes](/adapt/mutation-abilities/axes#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#architect "Stonewrought Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#blocking "Shielded Delver")

**Pick Throw**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pick Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw.85fd0580c00a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pick Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw.5363281fd4c5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Pillar Fell**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pillar Fell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell.0fe24c8cd1c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pillar Fell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell.25fdc8d72431-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Bark Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bark Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-bark-chisel.8a15f0c08f8d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With Motherlode, right-click a natural log with a pickaxe to chip off one plank and one stick. Each log gives up to two, three or four chips at levels 1, 2 and 3, shared across players. Logs placed by players give none. With Bark Hide, repeated chips also grant absorption.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chipsByLevel` | `2, 3, 4` | Chips one log gives at levels 1, 2 and 3. |
| `chipsPerStackByLevel` | `2, 1, 1` | Chips per point of Bark Hide absorption at levels 1, 2 and 3. |
| `maxAbsorption` | `4` | Most absorption the chips give. |
| `hideTicks` | `600` | Ticks the extra absorption room lasts. |
| `cooldownTicks` | `10` | Ticks of pickaxe cooldown after each chip. |

### Mineshaft Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mineshaft Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-mineshaft-bore.ec069e88ee6f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hold Earthshaker, sneak and mine stone, planks or a fence with a pickaxe to also clear the planks and fences in the face around that block, and rails and cobwebs too from level 2, so an old mineshaft opens as you dig. What it clears goes to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `railsLevel` | `2` | Level from which rails and cobwebs are cleared too. |

### Hafted Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hafted Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick.6291bee0b11d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hafted Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick.3faab44d851b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you hit a silverfish, cave spider or endermite with a pickaxe, a few other such pests near it in front of you take a share of the hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.3, 0.45, 0.6` | Share of the hit dealt to each other pest at levels 1, 2 and 3. |
| `targetsByLevel` | `1, 2, 3` | Other pests struck per hit at levels 1, 2 and 3. |
| `radius` | `3` | Blocks around the target that other pests are struck within. |
| `halfArcDegrees` | `60` | Half the width of the cone in degrees. |

## Blocking {#blocking .pt-4 .pt-md-0}

Pickaxes leading Blocking makes the **Shielded Delver**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#axes "Cleaving Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#brewing "Distilled Delver")

**Ore Plate**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Plate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/3-ore-plate.b3b6e84a0793-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Quarried Wall**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarried Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/2-quarried-wall.3bc4c970f289-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Miner's Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner's Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark.076386970852-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Miner&#x27;s Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark.3501b5d554ff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while Earthshaker bores (mining rock with a pickaxe also breaks the 3 by 3 face around it) with a shield in your off hand, hits from behind you are partly blocked for a few seconds after each bore. Each bored block also puts durability back on the shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reductionByLevel` | `0.4, 0.6, 0.8` | Share of each hit from behind the shield catches at levels 1, 2 and 3. |
| `repairPerFaceByLevel` | `1, 1, 2` | Shield durability restored per bored face at levels 1, 2 and 3. |
| `guardMillis` | `3000` | Milliseconds after a bored face that the shield keeps guarding your back. |

### Shield Prop

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shield Prop" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/2-shield-prop.4122473ab3d3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold a pickaxe with a shield in your off hand, sand, gravel and other falling blocks that land where you stand drop as items instead of burying you, up to a few each minute.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `catchesPerMinuteByLevel` | `4, 8, 16` | Falling blocks caught per minute at levels 1, 2 and 3. |

### Stone Steady

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Steady" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/3-stone-steady.8fc3ee3f5149-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while Eternal Pick's mining Resistance is built up past its first level (every few blocks you mine raise it a level), an axe hit that disables your raised shield takes it out for less time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shorterTicksByLevel` | `20, 40, 60` | Ticks taken off the shield cooldown at levels 1, 2 and 3. |
| `minimumStacks` | `2` | Stone Skin stacks needed. |

## Brewing {#brewing .pt-4 .pt-md-0}

Pickaxes leading Brewing makes the **Distilled Delver**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#blocking "Shielded Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#chronos "Timeless Delver")

**Rush Tonic**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rush Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/1-rush-tonic.9f3fbdf194fb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Blackdamp**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blackdamp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp.e0d1b58612a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blackdamp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp.ac4b4909a52d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Philter Skin**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Philter Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/3-philter-skin.3041f3467f06-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Bottled Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bottled Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/1-bottled-vein.834cc9435968-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each ore Motherlode breaks along a vein (the connected ores after the one you mine) adds a little time back to the helpful potion effects on you. An effect never gets more time than it had left when this first touched it, so veins hold your potions steady rather than lengthen them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ticksPerOreByLevel` | `20, 40, 60` | Ticks added to each helpful effect per ore at levels 1, 2 and 3. |

### Tempered Draught

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tempered Draught" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-tempered-draught.358146a64dd5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min.

Drink any potion, water bottles included, while your other hand holds a damaged pickaxe, and the pickaxe gets some durability back. It works only while you hold Eternal Pick (your pickaxe never breaks and mining repairs it).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 60000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `20, 35, 50` | Durability restored per drink at levels 1, 2 and 3. |

### Blazing Smelt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blazing Smelt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/3-blazing-smelt.7380d9e7de29-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: iron, gold and copper ore that Motherlode smelts (those ores drop ingots when mined with a pickaxe) may drop one more ingot while you carry blaze powder. One blaze powder burns for every few ores mined this way. Silk Touch turns it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraChanceByLevel` | `0.05, 0.1, 0.15` | Chance of one extra ingot per smelted ore at levels 1, 2 and 3. |
| `oresPerPowder` | `16` | Ores smelted with the bonus for each blaze powder burned. |

## Chronos {#chronos .pt-4 .pt-md-0}

Pickaxes leading Chronos makes the **Timeless Delver**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#brewing "Distilled Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#crafting "Forged Delver")

### Rewound Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick.8e5a09e49b7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rewound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick.80c5184d9547-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 min, 15 min, 10 min at levels 1, 2 and 3.

Passive: when Eternal Pick saves your pickaxe from breaking (it stops at its last point of durability), the durability it lost over the last stretch of mining comes back at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1200000, 900000, 600000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 60000, 120000` | How far back the wound back wear reaches at levels 1, 2 and 3, in milliseconds. |

### Stone Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt.73477c083ba4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt.f537db83df57-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while Eternal Pick's mining Resistance is on you (every few blocks you mine raise it a level), an extra share of each hit you take is held back and dealt to you over the next few seconds, as Borrowed Time does. These payments never take you below half a heart.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferByLevel` | `0.1, 0.15, 0.2` | Extra share of each hit deferred at levels 1, 2 and 3. |
| `pulses` | `5` | One second pulses the deferred share is paid back over. |
| `minimumDamage` | `1` | Smallest hit that is deferred. |

### Lasting Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lasting Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/3-lasting-survey.e802616fe4aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Quarry Sense scan (sneak and right-click with an iron or better pickaxe) also outlines the ores around you for longer, and the spot is remembered for a few minutes. Walk back to where you scanned and those outlines show again, with no new scan or cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseGlowTicks` | `120` | Ticks an outline lasts before the level factor. |
| `glowFactorByLevel` | `2, 3, 4` | How many times the base outline time they last at levels 1, 2 and 3. |
| `memoryMillisByLevel` | `120000, 240000, 360000` | How long a scanned spot is remembered at levels 1, 2 and 3, in milliseconds. |
| `returnRadius` | `3` | Blocks around the scanned spot that count as returning to it. |
| `radius` | `16` | Radius of the remembered scan in blocks. |
| `maxOres` | `16` | Most ores remembered per scan. |

## Crafting {#crafting .pt-4 .pt-md-0}

Pickaxes leading Crafting makes the **Forged Delver**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#chronos "Timeless Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#discovery "Wayfaring Delver")

### Vein to Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein to Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/1-vein-to-block.52b800b48876-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

After Motherlode breaks a vein, Vein to Block packs matching materials from your inventory into storage blocks. Each block uses nine plain items and gives experience. Only complete groups count, up to the amount the vein dropped. Named items and anything in your offhand stay where they are.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerBlockByLevel` | `2, 3, 4` | Experience paid per storage block made at levels 1, 2 and 3. |

### Maker Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Maker Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending.919f0b4bc961-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Maker Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending.baf12f65403c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each time Eternal Pick repairs your pickaxe as you mine, the damaged tool, armor piece or shield in your off hand is mended a little too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `2, 3, 4` | Durability restored to the off-hand item per repair at levels 1, 2 and 3. |

### Field Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend.234b7ce5d6c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend.20c4591cad54-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when Eternal Pick saves your pickaxe from breaking (it stops at its last point of durability), it uses one piece of its repair material from your inventory, such as an iron ingot for an iron pickaxe, to win back a good chunk of durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `repairByLevel` | `25, 40, 60` | Durability restored per ingot or gem at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Pickaxes leading Discovery makes the **Wayfaring Delver**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#crafting "Forged Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#enchanting "Runic Delver")

**Cave Map**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Map" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/3-cave-map.ab02f0d98444-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Mineral Notes**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mineral Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/2-mineral-notes.9c10a6e90d30-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

**Deep Survey**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/1-deep-survey.945cb2d715b0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Seam Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seam Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/1-seam-survey.8ef72084d0dd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each Quarry Sense scan (sneak and right-click with an iron or better pickaxe) also outlines budding amethyst nearby, so you can find geodes. From level 2 it outlines spawners and mineshafts too, and from level 3 every other structure around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusShareByLevel` | `0.5, 0.75, 1` | Share of the survey radius searched at levels 1, 2 and 3. |
| `scanRadius` | `24` | Full survey radius in blocks before the level share. |
| `mineshaftLevel` | `2` | Level from which mineshafts and dungeons are outlined. |
| `structuresLevel` | `3` | Level from which every other structure is outlined. |
| `maxMarks` | `8` | Most outlines of each kind per scan. |
| `glowTicks` | `200` | Ticks the outlines last. |

### Polished Relic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Polished Relic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/2-polished-relic.9decc496e8e6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Explorer's Luck, each natural head or skull you mine with a pickaxe, the kind Trophy Polish rewards, also drops a burst of extra experience orbs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `appraisalExperience` | `8` | Experience one appraisal is worth before the level multiplier. |
| `multiplierByLevel` | `1.5, 2, 2.5` | Times an appraisal's experience paid at levels 1, 2 and 3. |

### Assay Chisel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Assay Chisel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/3-assay-chisel.0ebeb731c6b8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s.

While you hold Motherlode, right-click an ore with a pickaxe to read its vein: the connected ore of that kind glows for you for a while, and your action bar shows how many blocks the vein has.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `glowTicksByLevel` | `200, 300, 400` | Ticks the vein glows at levels 1, 2 and 3. |
| `maxBlocksByLevel` | `16, 32, 64` | Most vein blocks read at levels 1, 2 and 3. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Pickaxes leading Enchanting makes the **Runic Delver**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#discovery "Wayfaring Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#excavation "Earthen Delver")

### Book Bound Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Book Bound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick.c750970ae7b8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Book Bound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick.a942ad9ed2d4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: carry an enchanted book of Fortune or Silk Touch, and ore you mine with a pickaxe that has neither enchantment borrows it. Sneak while mining to get the ore block itself as with Silk Touch, or mine normally for Fortune's extra drops. The book is never used up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fortuneCapByLevel` | `1, 2, 3` | Highest Fortune level a book lends at levels 1, 2 and 3. |

### Mending Pact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mending Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact.0b1a07822888-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mending Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact.5edfdcbe4161-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when Eternal Pick saves a pickaxe enchanted with Mending from breaking (it stops at its last point of durability), experience orbs around you are pulled to you, so Mending can start repairing it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `6, 8, 10` | Pull radius in blocks at levels 1, 2 and 3. |
| `maxOrbs` | `32` | Most orbs pulled at once. |

### Vein Experience

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein Experience" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/3-vein-experience.a0b9edc9a627-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: blocks Motherlode breaks along a vein (the connected blocks after the one you mine) drop more experience orbs when they drop any, as coal, lapis, redstone, diamond, emerald and quartz ores do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.25, 0.5, 0.75` | Extra experience share per chained ore at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Pickaxes leading Excavation makes the **Earthen Delver**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#enchanting "Runic Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#golemancy "Clockwork Delver")

### Pick and Sieve

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pick and Sieve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve.88e5d93606fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pick and Sieve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve.aa9fbb54cbf1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: your pickaxe digs dirt, sand, gravel, mud and clay at close to shovel speed. With Gravekeeper, those pickaxe digs can still turn up its treasure, bones and extra clay balls as a shovel would.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shovelShareByLevel` | `0.7, 0.85, 1` | Share of shovel speed the pickaxe reaches on soft ground at levels 1, 2 and 3. |
| `treasureChance` | `0.05` | Chance a sand, gravel, mud or clay dig turns up treasure. |
| `boneChance` | `0.05` | Chance an earthen dig turns up bone loot. |
| `bonusChance` | `0.15` | Chance a clay, mud or soul block dig gives a bonus drop. |

### Clay Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clay Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/2-clay-vein.4aa544666b89-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

While you hold Motherlode, sneak and mine clay or gravel with a pickaxe to break the connected blocks of the same kind too, with their drops sent to your inventory. Each block costs pickaxe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `8, 16, 24` | Most blocks one chain breaks at levels 1, 2 and 3. |

### Shared Rhythm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Rhythm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm.5b8b75e414f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Rhythm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm.2e093e0978b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each time Eternal Pick repairs your pickaxe as you mine, the first damaged shovel on your hotbar gets a share of the same repair.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of each pickaxe repair given to the shovel at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Pickaxes leading Golemancy makes the **Clockwork Delver**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#excavation "Earthen Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#herbalism "Verdant Delver")

### Ember Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/1-ember-smelter.a5224fe19ba9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while one of your golems carrying an Ember rune is near, iron, gold and copper ore you mine with a pickaxe is smelted into ingots with a better chance at an extra one, and the ingots go straight to your inventory. Silk Touch turns it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `8, 12, 16` | Blocks to the golem at levels 1, 2 and 3. |
| `extraChanceFactorByLevel` | `1.25, 1.5, 2` | Times Autosmelt's extra ingot chance at levels 1, 2 and 3. |

### Chisel Feed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chisel Feed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed.0d1126bc1869-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chisel Feed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed.c0aa8aad5862-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s.

While you hold Motherlode, right-click iron or copper ore with a pickaxe while one of your golems nearby is hurt, and the chips you knock off mend that golem. Each chip costs pickaxe durability, and the ore stays in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `6, 8, 12` | Blocks to the hurt golem at levels 1, 2 and 3. |
| `healByLevel` | `2, 3, 4` | Health each chip mends at levels 1, 2 and 3. |
| `durability` | `2` | Pickaxe durability spent per chip. |

### Spare Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick.18f077d4f334-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick.ab3343af6442-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 5 min, 4 min, 3 min at levels 1, 2 and 3.

Passive: when Eternal Pick saves your pickaxe from breaking (it stops at its last point of durability), your nearest copper golem or golem with a Gatherer core brings you the best spare pickaxe from its home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `300000, 240000, 180000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `32, 48, 64` | Blocks to the golem at levels 1, 2 and 3. |
| `minimumDurability` | `16` | Durability a spare pickaxe needs left to be brought. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Pickaxes leading Herbalism makes the **Verdant Delver**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#golemancy "Clockwork Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#hunter "Feral Delver")

### Geode Picking

<div class="adapt-demo">
<video aria-label="First-person demonstration of Geode Picking" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/1-geode-picking.5adfe544f7bb-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an amethyst cluster, glow lichen or cave vines you mine with a pickaxe may grow back in the same spot, the cluster as a small amethyst bud and the vines without berries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replantChanceByLevel` | `0.5, 0.75, 1` | Chance each cave plant replants at levels 1, 2 and 3. |

### Lush Sense

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lush Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/2-lush-sense.c848de6e932a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each Quarry Sense scan (sneak and right-click with an iron or better pickaxe) also outlines moss, rooted dirt, azalea, hanging roots and spore blossoms nearby in green, so you can tell where a lush cave lies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusShareByLevel` | `0.5, 0.75, 1` | Share of the survey radius searched at levels 1, 2 and 3. |
| `scanRadius` | `24` | Full survey radius in blocks before the level share. |
| `maxMarks` | `10` | Most lush markers outlined per scan. |
| `glowTicks` | `200` | Ticks the outlines last. |

### Fungus Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/3-fungus-vein.4fd41b31fcfd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

While you hold Motherlode, sneak and mine part of a huge mushroom or nether fungus tree with a pickaxe to break the connected caps, stems, wart blocks and shroomlights too, with the drops sent to your inventory. Each block costs pickaxe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 32, 64` | Most blocks one chain breaks at levels 1, 2 and 3. |

## Hunter {#hunter .pt-4 .pt-md-0}

Pickaxes leading Hunter makes the **Feral Delver**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#herbalism "Verdant Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#kinetics "Kinetic Delver")

### Stone Listener

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Listener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/1-stone-listener.120bc9d8b272-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Listener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/1-stone-listener.77b41cb66c08-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 10 s.

Passive: when Earthshaker bores a face or Motherlode breaks a vein (every connected block of an ore you mine), hostile mobs around you get a red outline you can see through rock for a few seconds. With Earthshaker, mining rock with a pickaxe also breaks the 3 by 3 face around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 10000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | Blocks around you mobs are shown within at levels 1, 2 and 3. |
| `shownTicksByLevel` | `40, 60, 80` | Ticks the outlines stay at levels 1, 2 and 3. |
| `maxMobs` | `12` | Most mobs outlined at once. |

### Spawner Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spawner Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy.8120c3ad9ebb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spawner Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy.471bc7740fb9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a natural spawner you break with a pickaxe also drops trophy materials for its mob, the kind Stalker's Trail's trophy kills give, such as bones from a skeleton spawner or string from a spider spawner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `1, 2, 3` | Trophy rolls per spawner at levels 1, 2 and 3. |
| `maxPerRoll` | `3` | Most items one roll drops. |

### Pit Trap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pit Trap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap.088a67441e9e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pit Trap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap.a2555314848f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 10 s, 8 s at levels 1, 2 and 3.

Break the block a hostile mob stands on with a pickaxe to drop it into the hole, slowed for a few seconds. With Stalker's Trail it also starts its blood trail on the mob (a glowing trail only you can see) at any health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 10000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `40, 60, 80` | Ticks the trapped mob is slowed at levels 1, 2 and 3. |
| `trailTicks` | `200` | Ticks the Blood Trail on a trapped mob lasts. |
| `trailRange` | `32` | Blocks within which the trail can be followed. |
| `maxTrails` | `8` | Most Blood Trails a hunter keeps at once. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Pickaxes leading Kinetics makes the **Kinetic Delver**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#hunter "Feral Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#nether "Infernal Delver")

**Titan Bore**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Titan Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore.9343746da01d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Titan Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore.54cc71ff3a04-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Rockhammer**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rockhammer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/2-rockhammer.b518e004a3ed-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Drop Shaft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drop Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/1-drop-shaft.7937f6b42cc1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Break the block under your feet with a pickaxe, without sneaking, and you keep digging as you drop: each block below you breaks as you reach it. Most of the fall damage is taken away, and the shaft stops at the hardest blocks such as obsidian and never opens into water or lava.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `4, 8, 12` | Blocks broken below the first at levels 1, 2 and 3. |
| `maxTicks` | `80` | Ticks a shaft keeps going before it gives up. |
| `maxHardness` | `5` | Hardest block the shaft breaks through. |
| `fallKept` | `0.2` | Share of fall distance kept each step, so the landing hurts as little as one on hay. |

### Quarry Quake

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Quake" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/2-quarry-quake.f5b5c50dca97-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: every few blocks you mine raise Eternal Pick's mining Resistance a level. Each mace smash (a mace hit while falling) that lands while it is on you gives you extra armor toughness for a few seconds. It grows with each level of that Resistance and stacks on Quake Guard's brace.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `toughnessPerStackByLevel` | `0.5, 0.75, 1` | Armor toughness per Stone Skin stack at levels 1, 2 and 3. |
| `braceTicks` | `60` | Ticks the extra toughness lasts after the smash. |

### Vein Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-vein-burst.3ee5549865c6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when Motherlode breaks a vein (mining one ore breaks every connected block of it), a gust bursts from the last block of the vein and throws the hostile mobs around it away from you, without damaging them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `2, 3, 4` | Burst radius in blocks at levels 1, 2 and 3. |
| `strength` | `1.2` | Horizontal speed given to each thrown mob. |
| `lift` | `0.45` | Upward speed given to each thrown mob. |

## Nether {#nether .pt-4 .pt-md-0}

Pickaxes leading Nether makes the **Infernal Delver**. [Swap lead to Nether](/adapt/mutation-abilities/nether#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#kinetics "Kinetic Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#ranged "Far-Sighted Delver")

**Hellforge Pick**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellforge Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick.e9a05ee162d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellforge Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick.0d25e680d648-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Hellblast Charge**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellblast Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge.d860197594da-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellblast Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge.ca2722208daf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

**Highway Bore**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Highway Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore.ce679786740c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Highway Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore.5899eca6aeb2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Molten Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Molten Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-molten-bore.89a54e526928-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Netherrack Mason, your pickaxe mines netherrack, basalt and blackstone faster. While you hold Earthshaker, sneak and mine those blocks to bore out the face around them too, and from level 2 lava sources the bore opens turn to obsidian.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.6, 0.8, 1` | Share of Netherrack Mason's speed bonus on nether stone at levels 1, 2 and 3. |
| `masonSpeed` | `0.5` | Break speed Netherrack Mason's full bonus is taken to be. |
| `coolingLevel` | `2` | Level from which lava sources a bore opens cool to obsidian. |

### Piglin Pass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Piglin Pass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-piglin-pass.ffdba6963ee6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: for a few seconds after you mine nether gold ore with a pickaxe, piglins will not target you, so mining gold near them does not start a fight. Gilded blackstone counts from level 2, and gold and raw gold blocks from level 3.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `passMillis` | `10000` | Milliseconds after a gold break that piglins stay calm toward you. |

### Lava Seal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lava Seal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-lava-seal.2136b1fe36d0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 45 s, 35 s, 25 s at levels 1, 2 and 3.

Passive: when you mine a block next to lava with a pickaxe, close to you, you get Fire Resistance and a burst of speed for a few seconds, and any fire on you goes out.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 35000, 25000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `immunityTicksByLevel` | `60, 80, 100` | Ticks of fire immunity at levels 1, 2 and 3. |
| `reach` | `3` | Blocks from your body the opened lava must be to count. |
| `escapeSpeed` | `0.3` | Movement speed share added while you escape. |

## Ranged {#ranged .pt-4 .pt-md-0}

Pickaxes leading Ranged makes the **Far-Sighted Delver**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#nether "Infernal Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#rift "Rifted Delver")

### Stone Splinters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Splinters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/1-stone-splinters.5e85bb5b4529-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each extra block Earthshaker bores (mining rock with a pickaxe also breaks the 3 by 3 face around it) may fire a stone shard that damages the nearest hostile mob in range. With Stormshot a shard also hits the next hostile mob behind it, and with Hunter's Web it slows its target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oneInByLevel` | `8, 6, 4` | One shard per this many bored blocks at levels 1, 2 and 3. |
| `reach` | `16` | Blocks a shard flies to find a hostile. |
| `damage` | `3` | Damage of one shard. |
| `pierceReach` | `3` | Blocks past the first target Arrow Piercing carries a shard. |
| `pinTicks` | `40` | Ticks of slowness Pinning Shot puts on a shard's target. |

### Chisel Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chisel Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/2-chisel-shot.8614f090fc7c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

With Motherlode, aim at natural ore beyond arm’s reach and right-click the air with a pickaxe. The shot costs pickaxe durability and can knock a piece loose if the ore is still there when it lands. All chisel abilities and players share [one bonus per natural ore](/adapt/25-skill-pickaxes). A miss can still break the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `5, 10, 15` | Blocks of reach past arm's length at levels 1, 2 and 3. |
| `chipChance` | `0.3` | Chance a far chisel knocks a chip loose. |
| `durability` | `2` | Pickaxe durability spent per far chisel. |

### Quarry Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer.5c376be2c24e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer.f71e6f156869-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: arrows you shoot while standing on stone or deepslate, with Eternal Pick's mining Resistance on you (every few blocks you mine raise it a level), deal extra damage for each level of that Resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.03, 0.04, 0.05` | Extra arrow damage per Stone Skin stack at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Pickaxes leading Rift makes the **Rifted Delver**. [Swap lead to Rift](/adapt/mutation-abilities/rift#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#ranged "Far-Sighted Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#seaborne "Tidal Delver")

### Deep Pocket Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Pocket Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/1-deep-pocket-pick.ae7f9cb78139-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your inventory is full, drops from blocks you mine with a pickaxe go to your ender chest instead of the ground. After Motherlode breaks a vein (mining one ore breaks every connected block of it), loose items lying around the vein go to your ender chest too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `1, 1.5, 2` | Radius around each vein block that loose drops are pulled from at levels 1, 2 and 3. |

### Spare Pick Pull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Pick Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull.6232bf74ece0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Pick Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull.7e0af28c3f37-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 min, 1 min, 30 s at levels 1, 2 and 3.

Passive: when Eternal Pick saves the pickaxe in your hand from breaking (it stops at its last point of durability), it trades places with the best spare pickaxe in your ender chest, highest material first, then most durability left.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 60000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumDurability` | `16` | Durability a spare pickaxe needs left to be brought to your hand. |

### End Stone Rush

<div class="adapt-demo">
<video aria-label="First-person demonstration of End Stone Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush.9cdb6491faa5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of End Stone Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush.689e5747eb0d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Earthshaker, hitting end stone, end stone bricks or purpur blocks with a pickaxe makes you mine them faster for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.2, 0.35, 0.5` | Extra break speed on end blocks at levels 1, 2 and 3. |
| `durationTicks` | `60` | Ticks the speed lasts after you start on a block. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Pickaxes leading Seaborne makes the **Tidal Delver**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#rift "Rifted Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#stealth "Silent Delver")

### Dry Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/1-dry-bore.c24a3827d5d1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when Earthshaker bores a face (mining rock with a pickaxe also breaks the 3 by 3 face around it) next to water, each block it cuts there is kept clear of water for a while, so you can tunnel under water and breathe in the gap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `200, 400, 600` | Ticks each cut face is kept clear of water at levels 1, 2 and 3. |

### Salvage Scan

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Scan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/2-salvage-scan.02e693e8b2bd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a Quarry Sense scan (sneak and right-click with an iron or better pickaxe) made while you are in water also outlines the chests and barrels around you in gold, such as those in shipwrecks and ruins.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `containersByLevel` | `3, 4, 6` | Most containers outlined at levels 1, 2 and 3. |
| `radius` | `24` | Radius of the container scan in blocks. |
| `glowTicks` | `200` | Ticks the container outlines last. |

### Quench Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quench Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/3-quench-strike.f8a486006321-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you stand in water or rain, mining a block next to lava with a pickaxe turns the lava touching that block into obsidian, or cobblestone where the lava is flowing, before it can reach you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `quenchesByLevel` | `1, 2, 4` | Lava blocks quenched per mined block at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Pickaxes leading Stealth makes the **Silent Delver**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#seaborne "Tidal Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#swords "Bladed Delver")

### Muffled Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Muffled Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick.2f0227e73ebc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Muffled Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick.6c0285a66446-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak with a pickaxe in hand, sculk sensors and shriekers may not hear the blocks you break, with a better chance at each level, so you can mine through an ancient city without waking the Warden.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoreChanceByLevel` | `0.5, 0.75, 1` | Share of sneaking mining sculk ignores at levels 1, 2 and 3. |

### Cave Ambush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Ambush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/2-cave-ambush.5dc1ef64f24b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

While you hold Death Mark, sneak and hit a mob with a pickaxe before it targets you for an ambush strike that deals extra damage, more at each level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorIgnoredByLevel` | `2, 3, 4` | Armor points the point goes through at levels 1, 2 and 3. |
| `strikeMultiplier` | `1.5` | Damage multiplier of the ambush strike. |
| `reductionPerArmor` | `0.04` | Share of damage one armor point would have stopped, given back by the pierce. |
| `maxPierceShare` | `0.5` | Largest share the pierce can add. |

### Rock Skin Ghost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rock Skin Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost.51707f89ae28-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rock Skin Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost.a373701fa519-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold Umbral Form, mining stone or deepslate with Eternal Pick's mining Resistance on you (every few blocks you mine raise it a level) stores a stone buffer, bigger for each level of that Resistance. The next damage you take is reduced by the buffer, and blocked if it is smaller.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bufferPerStackByLevel` | `1, 1.5, 2` | Damage soaked per Stone Skin stack at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Pickaxes leading Swords makes the **Bladed Delver**. [Swap lead to Swords](/adapt/mutation-abilities/swords#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#stealth "Silent Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#taming "Wild Delver")

### Whetstone Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetstone Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein.de71db77162b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Whetstone Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein.c57357d01bac-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while a sword is on your hotbar, every so many ores Motherlode breaks along a vein add a honing step of extra attack damage, up to a cap. The bonus fades a while after the last step.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oresPerStepByLevel` | `24, 16, 12` | Ores per honing step at levels 1, 2 and 3. |
| `maxStepsByLevel` | `1, 2, 3` | Most honing steps at levels 1, 2 and 3. |
| `damagePerStep` | `1` | Attack damage each step adds. |
| `edgeTicks` | `2400` | Ticks the honed edge lasts after the last step. |

### Shared Pact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/2-shared-pact.ae0d7a8c4a51-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you hold Eternal Pick, damage that would break one of your swords may leave it at its last point of durability instead, with a better chance at each level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance the pact holds the sword at levels 1, 2 and 3. |

### Trophy Notch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Notch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/3-trophy-notch.a4f7812c9eed-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each natural head or skull you mine with a pickaxe, the kind Trophy Polish rewards, counts as kills for the Heirloom Edge sword on your hotbar (a sword named at an anvil that grows stronger every few kills).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsByLevel` | `1, 1, 2` | Kills added per skull at levels 1, 2 and 3. |

## Taming {#taming .pt-4 .pt-md-0}

Pickaxes leading Taming makes the **Wild Delver**. [Swap lead to Taming](/adapt/mutation-abilities/taming#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#swords "Bladed Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#tragoul "Sanguine Delver")

**Pack Animal**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Animal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/2-pack-animal.ea68e2643320-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

### Ore Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/1-ore-hound.3f463e211e3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/1-ore-hound.6727849bc63c-ingame.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when you mine an ore with a pickaxe, your nearest tamed wolf runs to the closest other block of that ore nearby and then sits down, and that ore glows for you for a few seconds, even through rock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `searchRadiusByLevel` | `8, 12, 16` | Blocks searched for the next ore at levels 1, 2 and 3. |
| `wolfRadius` | `24` | Blocks within which your wolf answers. |
| `wolfSpeed` | `1.2` | Speed your wolf runs to the ore. |
| `sitAfterTicks` | `60` | Ticks after setting off that your wolf sits down. |
| `glowTicks` | `100` | Ticks the found ore glows. |

### Pack Llama

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Llama" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/2-pack-llama.1617c79cb69a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your inventory has no room, drops from blocks you mine with a pickaxe are moved next to your tamed llama nearby, where they wait for you without despawning and only you can pick them up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks to your llama at levels 1, 2 and 3. |

### Rhythm Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rhythm Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend.763b9e5e9d6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rhythm Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend.214671bbe5cf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each time Eternal Pick repairs your pickaxe as you mine, your nearest hurt pet is healed a little.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `1, 2, 3` | Health healed per repair at levels 1, 2 and 3. |
| `radius` | `16` | Blocks within which a pet is healed. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Pickaxes leading TragOul makes the **Sanguine Delver**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#taming "Wild Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#unarmed "Iron-Fisted Delver")

### Blooded Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blooded Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick.3467e9639f42-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blooded Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick.051dcee1a5e8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you are above half health, every so many blocks you mine with a damaged pickaxe take a little of your health and put durability back on the pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `16, 12, 8` | Blocks mined between drinks at levels 1, 2 and 3. |
| `repairByLevel` | `4, 6, 8` | Durability restored per drink at levels 1, 2 and 3. |
| `healthCost` | `1` | Health taken per drink. |

### Fossil Raise

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fossil Raise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/2-fossil-raise.f3aa4fe40646-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Break a natural bone block, such as one from a buried fossil, with a pickaxe to raise a Skeletal Servant (a skeleton that fights for you) from it for a limited time, with no bones spent. Only one servant raised this way stands at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lifetimeTicksByLevel` | `600, 1200, 1800` | Ticks the raised servant lasts at levels 1, 2 and 3. |

### Grave Robber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Robber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber.81da74de45b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Robber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber.aef4b71a61f2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a natural head or skull you mine with a pickaxe may also drop a bone globe from Bone Harvest. Pick it up before it fades to get short random buffs.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.333, 0.5, 1` | Chance of a globe per polished head at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Pickaxes leading Unarmed makes the **Iron-Fisted Delver**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#tragoul "Sanguine Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#agility "Fleet Marksman")

**Warmed Grip**

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warmed Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip.d63ed11324ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warmed Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip.5eb786810682-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

### Quarry Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles.542773ca10af-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles.701bee010c13-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each stone or deepslate block you mine with a pickaxe stores a little extra punch damage, up to a cap, kept for a few seconds after your last block. Switch to an empty hand and your next hit adds all of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBlock` | `1` | Fist damage stored per stone block mined. |
| `maxStoredByLevel` | `2, 4, 6` | Most fist damage stored at levels 1, 2 and 3. |
| `storeMillis` | `10000` | Milliseconds stored damage lasts after the last stone block. |

### Last Swing Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Last Swing Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-last-swing-hands.119e781f5ece-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: with Titan Fists, when Eternal Pick saves your pickaxe from breaking (it stops at its last point of durability), your bare hands mine stone and deepslate at a share of that pickaxe's speed for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `15000, 30000, 45000` | How long your hands take over at levels 1, 2 and 3, in milliseconds. |
| `speedShareByLevel` | `0.5, 0.75, 1` | Share of the pickaxe's speed your hands reach at levels 1, 2 and 3. |

### Rockslide Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rockslide Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge.3784ff2e7ebb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rockslide Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge.099399280bf8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Titan Fists, a sprinting punch with an empty hand while Eternal Pick's mining Resistance is on you (every few blocks you mine raise it a level) spends that Resistance to throw the target away from you, farther for each level spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `1, 1.5, 2` | Blocks of throw per Stone Skin stack at levels 1, 2 and 3. |
| `maxStacks` | `4` | Most Stone Skin stacks one hit spends. |
| `speedPerBlock` | `0.3` | Push speed per block of throw. |
| `maxSpeed` | `2.5` | Highest push speed one hit gives. |

## Fuel

An upgrade that overcharges with Pickaxes's Fuel takes 5 durability from your pickaxe. The settings are in `adaptations/adapt/pickaxe/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the pickaxe. |

## See also

[← Nether](/adapt/mutation-abilities/nether) · [All mutations](/adapt/mutation-abilities) · [Ranged →](/adapt/mutation-abilities/ranged)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Pickaxes upgrades](/adapt/upgrades/pickaxe). Skill: [Pickaxes](/adapt/25-skill-pickaxes).
