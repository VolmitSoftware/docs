---
title: "Mutation Abilities - Pickaxes"
description: "The abilities of every mutation Pickaxes leads"
published: true
date: 2026-12-23T18:48:43.000Z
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

### Cragbite

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cragbite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite.34d4cbff15c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cragbite" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite.36e46dc2ef40-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cragbite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite-pack.c998cf84cb08-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cragbite, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite-pack.d8040708d30b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cragbite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite-plain.0762361836a1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cragbite, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/1-cragbite-plain.a8c3c2829385-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Wall Jump](/adapt/11-skill-agility#wall-jump-agility-wall-jump).

Walk into natural rock with a pickaxe in hand and hold jump to climb it as you would a ladder. Sneak to hang still and mine. At the top you vault onto the ledge. From level 2 you can crawl a short way along an overhang ceiling, and at level 3 you mine at full speed while you hang. Blocks a player placed cannot be climbed.

How to use: Hold jump against natural rock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `climbSpeedByLevel` | `0.12, 0.16, 0.2` | Climb speed in blocks per tick at levels 1, 2 and 3; a ladder is about 0.12. |
| `overhangBlocksByLevel` | `0, 3, 3` | Blocks of overhang ceiling you can crawl along at levels 1, 2 and 3. |
| `blocksPerDurabilityByLevel` | `4, 6, 8` | Blocks climbed for each point of pickaxe durability at levels 1, 2 and 3. |
| `hangingBreakMultiplierByLevel` | `1, 1, 5` | Break speed multiplier while you hang on the face at levels 1, 2 and 3; 5 cancels the airborne penalty. |
| `reach` | `0.4` | Blocks between you and the face that still count as touching it. |
| `slideSpeed` | `0.15` | Downward speed while you hold the face with neither jump nor sneak. |
| `ceilingPress` | `0.02` | Upward speed that keeps you pressed to an overhang ceiling. |
| `checkTicks` | `2` | Ticks between checks of the face. |
| `gripTicks` | `10` | Ticks between the grit falls of each grip. |

### Tunnel Sprint

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunnel Sprint" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/2-tunnel-sprint.5e9518026ef1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tunnel Sprint, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/2-tunnel-sprint-pack.02a63b4c23c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tunnel Sprint, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/2-tunnel-sprint-plain.755370e7ab58-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Wind Up](/adapt/11-skill-agility#wind-up-agility-wind-up).

Sprint into natural rock with a pickaxe in hand and it breaks ahead of you, so you run on through a 1 by 2 tunnel. Deepslate slows you to what you can cut. Ores in the path drop and their veins glow, but the vein stays for you to mine, so Motherlode does not take it. Placed blocks, obsidian and anything holding back water or lava stop you.

How to use: Sprint into natural rock with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerSecondByLevel` | `12, 16, 20` | Blocks broken per second at levels 1, 2 and 3; a tunnel column is 2 blocks. |
| `deepslateWeight` | `2` | Break cost of a deepslate or tuff block against the rate. |
| `lookaheadBase` | `2` | Columns broken ahead of you before your ping is counted. |
| `lookaheadMax` | `4` | Most columns broken ahead, counting ping. |
| `graceMillis` | `750` | Milliseconds the run lasts after you stop pressing forward or lose sprint. |
| `slipstreamCapShare` | `0.5` | Most of Slipstream's running bonus that raises the rate, as a share. |
| `maxBlocksPerTick` | `3` | Most blocks broken in one tick. |
| `bucketTicks` | `5` | Ticks of rate the bucket can bank. |
| `sprintBlocksPerSecond` | `5.6` | Sprint speed in blocks per second that the deepslate hold is measured against. |
| `miningExhaustion` | `0.005` | Exhaustion each broken block costs, as vanilla mining does. |
| `forwardStep` | `0.05` | Smallest step along your heading, in blocks per move, that counts as pressing forward where keys are not sent. |
| `veinGlowTicks` | `200` | Ticks the rest of a path ore's vein glows for you. |
| `veinGlowRadius` | `4` | Blocks around a path ore searched for the rest of its vein. |
| `veinGlowMax` | `24` | Most vein blocks shown for one path ore. |

### Seam Hook

<div class="adapt-demo">
<video aria-label="First-person demonstration of Seam Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook.9eaddd2eb1ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Seam Hook" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook.be7f0cd1b269-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Seam Hook, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook-pack.b04c46d61ea5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Seam Hook, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook-pack.b1df53ff3519-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Seam Hook, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook-plain.05fc8e0c048b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Seam Hook, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-agility/3-seam-hook-plain.5ae3cc39dd63-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3. Requires [Wall Jump](/adapt/11-skill-agility#wall-jump-agility-wall-jump).

Right-click ore out of reach with a pickaxe and the vein breaks and flies back to you; you are then pulled onto the wall unless you sneak. On plain rock it pulls you over and you hold on as a wall jump latch does until you jump or sneak.

How to use: Right-click distant ore or rock with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `12, 16, 20` | Blocks you can hook at levels 1, 2 and 3. |
| `minReach` | `4` | Blocks within which the hook does nothing, left to your normal reach. |
| `hookDurability` | `1` | Durability each hook costs on top of each block mined. |
| `maxVein` | `64` | Most extra vein blocks broken with Motherlode, under Motherlode's own cap. |
| `releaseTicks` | `4` | Ticks after the hook before the reel starts; sneaking then stays put. |
| `speedPerBlock` | `0.25` | Pull speed per block of distance. |
| `maxSpeed` | `2` | Highest pull speed. |
| `lift` | `0.2` | Extra upward speed so the pull clears the floor. |
| `arriveDistance` | `1.2` | Blocks from the arrival that count as arrived. |
| `travelSlackTicks` | `6` | Ticks past the expected travel time before the reel latches wherever you are. |
| `maxLatchTicks` | `200` | Most ticks you hold the face before you let go on your own. |

## Architect {#architect .pt-4 .pt-md-0}

Pickaxes leading Architect makes the **Stonewrought Delver**. [Swap lead to Architect](/adapt/mutation-abilities/architect#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#agility "Fleet Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#axes "Cleaving Delver")

### Tunnel Builder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tunnel Builder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/1-tunnel-builder.18e8aaff187c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tunnel Builder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/1-tunnel-builder-pack.324865dde9b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tunnel Builder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/1-tunnel-builder-plain.03a25b14c33c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each Earthshaker bore finishes its tunnel with cobblestone or cobbled deepslate from your inventory, up to 16 blocks per bore. Level 1 fills gaps and caps lava and water in the floor, level 2 also seals openings in the walls and ceiling, level 3 also cuts a sloped bore into stairs. A block in your off hand still lines the walls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `placementsPerBore` | `16` | Most blocks placed by one bore. |
| `sealLevel` | `2` | Level from which wall and ceiling openings are sealed. |
| `stairLevel` | `3` | Level from which a sloped bore gets stairs. |
| `stairPitchDegrees` | `20` | Look pitch in degrees from which a bore counts as sloped. |
| `gapDepth` | `3` | Most blocks under a floor gap before it counts as a chasm and is left alone. |
| `blocksPerTick` | `16` | Blocks placed per tick, before the server-wide cap. |
| `liningCeilingLevel` | `3` | Level from which the off-hand block also lines the ceiling. |
| `liningPerBore` | `9` | Most stone blocks swapped for the off-hand block per bore. |
| `durabilityPerSwap` | `1` | Pickaxe durability lost per stone block swapped for the off-hand block. |
| `cuesPerBore` | `16` | Most placed blocks that get their own effect per bore. |

### Cut to Plan

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cut to Plan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/2-cut-to-plan.d829edfdec10-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cut to Plan, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/2-cut-to-plan-pack.c0ce7faf43af-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cut to Plan, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/2-cut-to-plan-plain.0d9d6372326a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder).

Sneak-mine inside a rectangle you chalked and that layer of it is dug out at three times your pickaxe's speed, a durability point per block. Earthshaker does not bore inside your rectangle. Ore drops as usual; stone can be discarded from this page.

How to use: Sneak-mine inside your chalk rectangle.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxSideByLevel` | `7, 9, 12` | Longest side of the layer dug at levels 1, 2 and 3. |
| `speedFactor` | `3` | How many times faster than the pickaxe's own break speed the layer is dug. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per block dug. |
| `minDurabilityLeft` | `2` | Durability the pickaxe must keep; the job stops rather than go below it. |
| `blocksPerTick` | `64` | Most blocks dug in one tick, kept at or under the server-wide build cap. |
| `flatDepth` | `48` | How far below a flat chalk rectangle the plan reaches, in blocks. |
| `leashBlocks` | `24` | Blocks you may walk from the swung block before the job stops. |
| `cueRepeatTicks` | `30` | Ticks between repeats of the chalk pulse while a long job runs. |

### Spanwork

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spanwork" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/3-spanwork.36c93f68bf6b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spanwork, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/3-spanwork-pack.00ffbf946e77-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spanwork, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-architect/3-spanwork-plain.a91c9b93752f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder).

Passive: when an Earthshaker bore breaks into a ravine, a deep gap or a fluid, the rock it cut runs on ahead as a 3-wide floor, then cobblestone from your inventory. At the top level the span gets a curb.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spanLengthByLevel` | `8, 16, 24` | Blocks the span runs at levels 1, 2 and 3. |
| `width` | `3` | Width of the span in blocks. |
| `curbLevel` | `3` | Level from which the span gets a 1-high curb on both edges. |
| `blocksPerTick` | `4` | Blocks laid per tick, before the server-wide cap. |
| `stairPitchDegrees` | `20` | Look pitch in degrees from which a bore counts as sloped and the span is laid as stairs. |
| `rubbleItems` | `"minecraft:cobblestone", "minecraft:cobbled_deepslate", "minecraft:andesite", "minecraft:diorite", "minecraft:granite", "minecraft:tuff"` | Item ids of dropped rock the span takes from the bore before the inventory. |

## Axes {#axes .pt-4 .pt-md-0}

Pickaxes leading Axes makes the **Cleaving Delver**. [Swap lead to Axes](/adapt/mutation-abilities/axes#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#architect "Stonewrought Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#blocking "Shielded Delver")

### Pick Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pick Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw.85fd0580c00a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pick Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw.33fbcf38cd2f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pick Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw-pack.2ced9eed9ce0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pick Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw-pack.47a39303eeeb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pick Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw-plain.f931546564e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pick Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/1-pick-throw-plain.08f73a73f0b1-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter).

Press swap-hands with a pickaxe to throw it. It mines the ore vein or bores the rock it hits, or smashes the creature it hits and the hostiles around it, then flies back with the drops.

How to use: Swap-hands with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `24, 32, 40` | Blocks the pickaxe flies at levels 1, 2 and 3. |
| `speed` | `2` | Blocks the thrown pickaxe travels each tick. |
| `smashRadiusByLevel` | `2, 3, 3` | Blocks around the impact where hostiles take the smash, at levels 1, 2 and 3. |
| `smashShare` | `0.5` | Share of the throw's damage the smash deals to each hostile around the impact. |
| `smashForce` | `1` | Knockback strength of the smash, 0.2 to 2. |
| `minDamage` | `1` | Damage of a throw when the pickaxe has less attack damage than this. |
| `throwDurability` | `2` | Durability the pickaxe loses for each throw, on top of each block it breaks. |
| `maxVein` | `64` | Most vein blocks broken beyond the struck ore with Motherlode, under Motherlode's own cap. |
| `faceRadius` | `1` | Blocks out from the struck block that a rock bore reaches in each direction. |
| `returnGraceMillis` | `4000` | Milliseconds past its flight time before a new throw is allowed again regardless of the return. |
| `pollTicks` | `2` | Ticks between checks that the pickaxe is back in its slot. |
| `deliveryTicks` | `200` | Ticks after the impact before the drops are handed over even if the pickaxe is not back. |

### Pillar Fell

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pillar Fell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell.2d9a34c807e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pillar Fell" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell.15194da08563-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pillar Fell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell-pack.72ea43a4337c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pillar Fell, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell-pack.93bf5161dba7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pillar Fell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell-plain.95dc564f3142-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pillar Fell, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/2-pillar-fell-plain.db8c4e3073f4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Timberfall](/adapt/upgrades/axes#timberfall-upgraded-axes-timberfall).

Break the foot of a natural rock pillar with a pickaxe and the whole pillar topples away from you. Every block is mined into your pack, and whatever it lands on is crushed and sundered.

How to use: Mine the base of a free-standing natural rock pillar with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxBlocksByLevel` | `16, 32, 48` | Most blocks of one column that fall, at levels 1, 2 and 3. |
| `damageCapByLevel` | `8, 12, 16` | Most crush damage a fall deals to one creature, at levels 1, 2 and 3. |
| `sunderByLevel` | `0, 1, 2` | Sunder layers each creature in the strip gains, at levels 1, 2 and 3. |
| `damagePerBlock` | `1` | Crush damage for each felled block, before the cap. |
| `playerShare` | `0.5` | Share of the crush damage a player in the strip takes. |
| `minHeight` | `4` | Fewest layers a column must have to fall. |
| `maxWidth` | `3` | Most blocks across, along either axis, a column may be. |
| `durabilityPerBlock` | `1` | Durability the pickaxe loses for each felled block. |
| `toppleTicks` | `8` | Ticks the column takes to tip over before it lands. |
| `landingSample` | `2` | Blocks along the landing strip between protection checks. |
| `stripMargin` | `0.6` | Blocks beside the column's width that still count as in the strip. |
| `stripHeight` | `1.5` | Blocks above the column's width that still count as in the strip. |
| `pushStrength` | `0.9` | Horizontal push, away from you, on what the column lands on. |
| `pushLift` | `0.15` | Upward push on what the column lands on. |

### Hafted Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hafted Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick.79785d09f805-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hafted Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick.485b85ec22b1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hafted Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick-pack.02a1ad426489-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hafted Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick-pack.40856e21aa2b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hafted Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick-plain.f73661cbee61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hafted Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-axes/3-hafted-pick-plain.b4b0df47b1de-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Cleave](/adapt/13-skill-axes#cleave-axe-cleave).

Passive: a full pickaxe swing also hits the hostiles beside your target and shreds their armor. While you mine with hostiles close in front, each block you break sweeps them too. At the top level every third hit on one target breaks its guard.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `arcByLevel` | `90, 120, 150` | Full width of the cleave arc in degrees at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.7, 0.9` | Share of a charged hit the other hostiles in the arc take, at levels 1, 2 and 3. |
| `sweepShareByLevel` | `0.4, 0.55, 0.7` | Share of the pickaxe's attack damage each mining sweep deals, at levels 1, 2 and 3. |
| `sweepGapMillisByLevel` | `500, 400, 300` | Milliseconds between mining sweeps, at levels 1, 2 and 3. |
| `minCharge` | `0.9` | Attack charge, 0 to 1, a hit needs to cleave. |
| `radius` | `3` | Blocks around the target the charged cleave reaches. |
| `miningReach` | `3` | Blocks in front of you a hostile must be within for the mining sweep to start. |
| `frontHalfArcDegrees` | `60` | Half the width in degrees of the cone in front of you that starts a mining sweep. |
| `maxTargets` | `6` | Most other creatures one cleave or sweep strikes. |
| `cleavePlayers` | `true` | Whether a charged hit also cleaves other players where PvP is allowed. |
| `ignorePassive` | `false` | Whether the arc skips passive and neutral mobs. |
| `heavyLevel` | `3` | Level from which the third hit on one target breaks its guard. |
| `heavyHits` | `3` | Charged hits on one target in a row that land the guard break. |
| `heavyWindowMillis` | `4000` | Milliseconds, from the first hit, a run of charged hits has to complete. |
| `cueHeight` | `0.9` | Blocks above your feet the sweep is drawn at. |

## Blocking {#blocking .pt-4 .pt-md-0}

Pickaxes leading Blocking makes the **Shielded Delver**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#axes "Cleaving Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#brewing "Distilled Delver")

### Miner's Bulwark

<div class="adapt-demo">
<video aria-label="First-person demonstration of Miner's Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark.076386970852-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Miner&#x27;s Bulwark" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark.0e289861f769-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Miner's Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark-pack.b33bed797874-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Miner&#x27;s Bulwark, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark-pack.90aa72191ce7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Miner's Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark-plain.9fd11193fbe5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Miner&#x27;s Bulwark, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/1-miners-bulwark-plain.06a56cc545a7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: for 2 seconds after each natural block you break with a pickaxe, the shield in your off hand blocks mob hits as if you had raised it: from behind and the sides, then from every side at levels 2 and 3, and explosions are cut by 75 percent at level 3. Swapping off the pickaxe or attacking ends it, and players still need a raised shield.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowTicks` | `40` | Ticks after a natural pickaxe break that the shield keeps guarding. |
| `arcDegreesByLevel` | `240, 360, 360` | Degrees around straight behind you that the shield covers at levels 1, 2 and 3; 360 is every direction. |
| `explosionCutLevel` | `3` | Lowest level at which the shield also cuts explosion damage. |
| `explosionCut` | `0.75` | Share of explosion damage the shield cuts at and above the explosion level. |
| `explosionWear` | `10` | Shield durability an explosion cut wears off. |
| `axeDisableTicks` | `100` | Ticks the shield stays disabled after an axe-wielding mob strikes it. |
| `mobsOnly` | `true` | Only hits from mobs are blocked; players still need a raised shield. |
| `flickTicks` | `4` | Ticks the shield shows in view after a block. |
| `impactReach` | `0.7` | Blocks from you to the rock dust at the impact. |
| `impactHeight` | `1.2` | Blocks above your feet where the impact cue is anchored. |

### Quarried Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarried Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/2-quarried-wall.3bc4c970f289-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quarried Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/2-quarried-wall-pack.99248aa6734f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quarried Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/2-quarried-wall-plain.3995d1d77120-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall).

With a pickaxe on your hotbar, Living Wall seals the tunnel or cave opening in front of you with its own rock, whatever its shape, and your shield comes straight back. Mine one block for a firing slit; mining three opens the whole plug. The plug drops nothing.

How to use: Face an opening, sneak still with the shield raised for 1 second, then release.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reach` | `3` | Blocks ahead of you within which the opening is read. |
| `widthByLevel` | `5, 7, 9` | Widest opening sealed at levels 1, 2 and 3. |
| `heightByLevel` | `3, 4, 5` | Tallest opening sealed at levels 1, 2 and 3. |
| `maxCellsByLevel` | `15, 28, 45` | Most cells one plug fills at levels 1, 2 and 3. |
| `durationTicksByLevel` | `600, 1200, 2400` | Ticks the plug stands at levels 1, 2 and 3. |
| `cellsToEnd` | `3` | Plug blocks you mine before the whole plug opens; fewer than this only cut firing slits. |

### Ore Plate

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Plate" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/3-ore-plate.9e54d45589e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Plate, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/3-ore-plate-pack.66fcb1be2327-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Plate, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-blocking/3-ore-plate-plain.72810fce5568-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: natural ore you mine plates your shield, rarer ore more. A blocked hit spends a plate: no wear on the shield, the attacker is hurt and shoved back, and a blocked arrow drops dead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oreFamilies` | `"copper", "iron", "gold", "redstone", "lapis", "coal", "diamond", "emerald", "ancient_debris"` | Ore names a plated ore path contains, matched in order; ancient debris is matched by its whole name. |
| `platesByFamily` | `1, 1, 1, 1, 1, 1, 3, 3, 5` | Plates each family in the ore list gives per block, in the same order. |
| `capByLevel` | `12, 20, 32` | Most plates held at levels 1, 2 and 3. |
| `thornsByLevel` | `2, 3, 4` | Damage a plated block deals to a melee attacker at levels 1, 2 and 3. |
| `knockbackBlocks` | `1.5` | Blocks a plated block shoves a melee attacker. |
| `blocksPerSpeed` | `2.2` | Blocks of travel per unit of launch speed on level ground. |
| `knockbackLift` | `0.2` | Upward speed of the shove. |
| `faceReach` | `0.6` | Blocks from you to the spark on the shield face. |
| `faceHeight` | `1.1` | Blocks above your feet where the spark is anchored. |

## Brewing {#brewing .pt-4 .pt-md-0}

Pickaxes leading Brewing makes the **Distilled Delver**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#blocking "Shielded Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#chronos "Timeless Delver")

### Rush Tonic

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rush Tonic" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/1-rush-tonic.9f3fbdf194fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rush Tonic, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/1-rush-tonic-pack.9c3424af84de-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rush Tonic, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/1-rush-tonic-plain.8492de02f179-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Haste from a potion you brewed and drank works one level higher while you hold a pickaxe, two at level 3, and the bonus lasts 10 seconds after the pickaxe leaves your hand. Each natural block you mine gives a little time back to drunk Haste, Night Vision and Fire Resistance, never past the length the potion was brewed with. Needs Bottled Haste or Apothecary.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraLevelsByLevel` | `1, 1, 2` | Haste levels added while a pickaxe is in hand at levels 1, 2 and 3. |
| `refillSecondsByLevel` | `0.5, 0.75, 1` | Seconds given back to each sustained effect per natural block at levels 1, 2 and 3. |
| `sustainedEffects` | `"minecraft:haste", "minecraft:night_vision", "minecraft:fire_resistance"` | Drunk effects a mined block tops up, never past their brewed length. |
| `graceTicks` | `200` | Ticks the extra Haste lasts after the last dig or after the pickaxe leaves the hand. |
| `hasteStepPerLevel` | `0.2` | Dig speed share vanilla Haste gives per level. |
| `cueEveryBlocks` | `4` | Refilling blocks between swirls on the pickaxe. |
| `brewVolume` | `0.15` | Volume of the brew bubble when time comes back. |

### Blackdamp

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blackdamp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp.e0d1b58612a5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blackdamp" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp.ce7706edd462-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blackdamp, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp-pack.178ea2c0bb7d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blackdamp, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp-pack.f317be49334d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blackdamp, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp-plain.6c83e942696e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blackdamp, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/2-blackdamp-plain.8f87b112d23f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Earthshaker](/adapt/upgrades/pickaxe#earthshaker-upgraded-pickaxe-earthshaker).

Your Prospector's Charges carry a quarter dose of a harmful splash or lingering brew you brewed from your Alchemist's Bandolier. The blast leaves a cloud of it in the hole, one block past the blast, on hostile mobs only. From level 2 a mob already carrying another of your brews spreads both to hostiles within 4 blocks; level 3 loads two brews into one cloud. A charge with no brew blasts as normal. Needs Earthshaker and Witch's Shelf or Lingering Brew.

How to use: Set a Prospector's Charge with a harmful brew in your Bandolier; pick the brew in this ability's settings.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudTicksByLevel` | `120, 160, 200` | Ticks the cloud lasts at levels 1, 2 and 3. |
| `extraRadius` | `1` | Blocks the cloud reaches past the blast radius. |
| `mixLevel` | `2` | Lowest level at which a mob carrying another of your brews spreads them by Volatile Mix's rule. |
| `mixRadius` | `4` | Blocks a Volatile Mix spread reaches from the carrier. |
| `twinLevel` | `3` | Lowest level at which a charge loads two brews into one cloud. |
| `pulseTicks` | `5` | Ticks between cloud pulses. |
| `reapplyTicks` | `20` | Ticks before the cloud doses the same mob again, as vanilla's reapply delay. |
| `lingerDivisor` | `4` | Each dose gives the brew's length divided by this, as a vanilla lingering cloud does. |
| `fallbackMotes` | `12` | Brew motes the plain fallback scatters through the hole. |

### Philter Skin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Philter Skin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/3-philter-skin.3041f3467f06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Philter Skin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/3-philter-skin-pack.fdb6b71b4ef9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Philter Skin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-brewing/3-philter-skin-plain.6113583b0731-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: while you hold a pickaxe and a beneficial potion you brewed is on you, harmful effects from mobs and the world, such as cave spider poison, mining fatigue and the warden's darkness, are refused. Each one refused shortens your longest brewed effect. Effects from players still land.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `costSecondsByLevel` | `20, 15, 10` | Seconds taken from the longest brewed effect per refusal at levels 1, 2 and 3. |
| `coveredEffects` | `"minecraft:poison", "minecraft:mining_fatigue", "minecraft:darkness", "minecraft:wither", "minecraft:slowness", "minecraft:weakness", "minecraft:hunger", "minecraft:blindness", "minecraft:nausea"` | Harmful effects that can be refused. |
| `chestShare` | `0.7` | Share of your height where the refusal ring sits. |
| `fallbackMotes` | `8` | Brew motes the plain fallback rings round the chest. |

## Chronos {#chronos .pt-4 .pt-md-0}

Pickaxes leading Chronos makes the **Timeless Delver**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#brewing "Distilled Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#crafting "Forged Delver")

### Rewound Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rewound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick.8e5a09e49b7b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rewound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick.16a446b66beb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rewound Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick-pack.87636edd0a67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rewound Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick-pack.988089fb6dd3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rewound Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick-plain.02d9cce77f1f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rewound Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/1-rewound-pick-plain.57f6564e74f9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 min, 90 s, 1 min at levels 1, 2 and 3.

Sneak and right-click air to rewind wear from the pick type in this slot. Unbreakable Pact triggers the same rewind at the last point of durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 90000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 60000, 120000` | How far back the wound back wear reaches at levels 1, 2 and 3, in milliseconds. |

### Stone Debt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt.ad179c1869dc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Debt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt.2cec331205de-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt-pack.ad5910dadc21-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stone Debt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt-pack.2c912f8d7202-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt-plain.71475565f96b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stone Debt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/2-stone-debt-plain.5596f5868784-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stone Skin](/adapt/25-skill-pickaxes#stone-skin-pickaxe-stone-skin).

Passive: while Eternal Pick's mining Resistance is on you (every few blocks you mine raise it a level), an extra share of each hit you take is held back and dealt to you over the next few seconds, as Borrowed Time does. These payments never take you below half a heart.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `deferByLevel` | `0.15, 0.22, 0.3` | Extra share of each hit deferred at levels 1, 2 and 3. |
| `pulses` | `5` | One second pulses the deferred share is paid back over. |
| `minimumDamage` | `1` | Smallest hit that is deferred. |

### Lasting Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lasting Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/3-lasting-survey.e802616fe4aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lasting Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/3-lasting-survey-pack.2800b6ec291b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lasting Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-chronos/3-lasting-survey-plain.a73d9af56020-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: each Quarry Sense scan (sneak and right-click with an iron or better pickaxe) also outlines the ores around you for longer, and the spot is remembered for a few minutes. Walk back to where you scanned and those outlines show again, with no new scan or cost.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseGlowTicks` | `120` | Ticks an outline lasts before the level factor. |
| `glowFactorByLevel` | `2, 3, 4` | How many times the base outline time they last at levels 1, 2 and 3. |
| `memoryMillisByLevel` | `240000, 480000, 900000` | How long a scanned spot is remembered at levels 1, 2 and 3, in milliseconds. |
| `returnRadius` | `3` | Blocks around the scanned spot that count as returning to it. |
| `radius` | `16` | Radius of the remembered scan in blocks. |
| `maxOres` | `16` | Most ores remembered per scan. |

## Crafting {#crafting .pt-4 .pt-md-0}

Pickaxes leading Crafting makes the **Forged Delver**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#chronos "Timeless Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#discovery "Wayfaring Delver")

### Vein to Block

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein to Block" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/1-vein-to-block.52b800b48876-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vein to Block, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/1-vein-to-block-pack.97ecfdd9e534-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vein to Block, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/1-vein-to-block-plain.77576b02b91e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

After Motherlode breaks a vein, Vein to Block packs matching materials from your inventory into storage blocks. Each block uses nine plain items and gives experience. Only complete groups count, up to the amount the vein dropped. Named items and anything in your offhand stay where they are.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `experiencePerBlockByLevel` | `3, 5, 8` | Experience paid per storage block made at levels 1, 2 and 3. |

### Maker Mending

<div class="adapt-demo">
<video aria-label="First-person demonstration of Maker Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending.919f0b4bc961-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Maker Mending" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending.ff9ee8bd0749-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Maker Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending-pack.4d9c0c7eae11-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Maker Mending, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending-pack.386163e2abf4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Maker Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending-plain.680b8946c5e8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Maker Mending, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/2-maker-mending-plain.4c60c21eff08-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Repair Rhythm](/adapt/25-skill-pickaxes#repair-rhythm-pickaxe-repair-rhythm).

Carry damaged gear in your off hand. Each natural ore you strike repairs it in bulk. Repair Rhythm also mends it between veins.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oreRepairByLevel` | `8, 16, 32` | Durability returned to offhand gear per hand-mined ore. |
| `repairByLevel` | `2, 3, 4` | Durability restored to the off-hand item per repair at levels 1, 2 and 3. |

### Field Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend.234b7ce5d6c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend.85417caddc1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend-pack.7d3b712296b2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend-pack.93fe114e0193-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend-plain.7d4b589f02b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-crafting/3-field-mend-plain.d314e34afafd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Put one matching repair material in your off hand. Sneak and right-click air for a major repair. Unbreakable Pact still uses a smaller emergency patch.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `manualShareByLevel` | `0.25, 0.5, 0.75` | Fraction of maximum durability restored with one matching material in the off hand. |
| `repairByLevel` | `25, 40, 60` | Durability restored per ingot or gem at levels 1, 2 and 3. |

## Discovery {#discovery .pt-4 .pt-md-0}

Pickaxes leading Discovery makes the **Wayfaring Delver**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#crafting "Forged Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#enchanting "Runic Delver")

### Deep Survey

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Survey" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/1-deep-survey.945cb2d715b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Survey, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/1-deep-survey-pack.90c9f64b07bf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Survey, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/1-deep-survey-plain.1efc8e3b6750-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Quarry Sense](/adapt/25-skill-pickaxes#quarry-sense-pickaxe-quarry-sense).

Passive: each Quarry Sense scan also outlines the structures stored in the loaded chunks around you through the rock, and marks spawners, ancient debris and geodes a shorter way out. The action bar names each structure kind found and its distance.

How to use: Scan with Quarry Sense.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `outlineRadiusByLevel` | `32, 48, 64` | Blocks around you whose structures are outlined, at levels 1, 2 and 3. |
| `oreRadiusByLevel` | `16, 24, 32` | Blocks around you searched for spawners, ancient debris and geodes, at levels 1, 2 and 3. |
| `outlineTicks` | `300` | Ticks the outlines stay shown. |
| `perKindCap` | `12` | Most outlines of each structure or block kind per scan. |
| `blockKinds` | `"ancient_debris", "spawner", "budding_amethyst"` | Block kinds, as vanilla names, the block search marks. |
| `maxBlockChecks` | `2048` | World blocks the block search reads per scan. |
| `denseRadius` | `6` | Radius around you read block by block before the rest of the budget is spread out. |
| `barKinds` | `4` | Structure kinds named on the action bar. |

### Mineral Notes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mineral Notes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/2-mineral-notes.9c10a6e90d30-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mineral Notes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/2-mineral-notes-pack.4fd498d21a6b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mineral Notes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/2-mineral-notes-plain.b2172f3500d5-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Quarry Sense](/adapt/25-skill-pickaxes#quarry-sense-pickaxe-quarry-sense).

Passive: mining natural ore studies its kind: 64 of coal, copper, iron, redstone, lapis, quartz or nether gold, 32 of gold or emerald, 16 of diamond or ancient debris. Quarry Sense then reaches farther for Studied kinds, outlines their whole vein and lists them first.

How to use: Mine natural ore, then scan with Quarry Sense.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `studyKinds` | `"coal_ore", "copper_ore", "iron_ore", "redstone_ore", "lapis_ore", "nether_quartz_ore", "nether_gold_ore", "gold_ore", "emerald_ore", "diamond_ore", "ancient_debris"` | Ore kinds that can be studied, as vanilla block names without the deepslate prefix. |
| `studyCounts` | `64, 64, 64, 64, 64, 64, 64, 32, 32, 16, 16` | Blocks of each study kind that must be mined to study it, in the same order as the kinds. |
| `reachFactorByLevel` | `1.5, 1.75, 2` | Times a Quarry Sense scan reaches for studied ores at levels 1, 2 and 3. |
| `shellChecks` | `2048` | World blocks the far pass reads per scan. |
| `stepPercent` | `20` | Study progress, in percent of the total, between action bar notes. |
| `shellVeins` | `8` | Most veins the far pass outlines per scan. |
| `veinCap` | `48` | Most blocks of one vein outlined. |
| `veinRadius` | `8` | Blocks from the found ore a vein is followed. |

### Cave Map

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Map" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/3-cave-map.ab02f0d98444-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cave Map, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/3-cave-map-pack.c6956c12b376-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cave Map, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-discovery/3-cave-map-plain.81f3c011f219-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Passive: when a block you mine opens onto a cave, its exposed ore, lava pools, deep drops and water pools are outlined for you for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `16, 24, 32` | Blocks around the break that are read, at levels 1, 2 and 3. |
| `ticksByLevel` | `160, 240, 320` | Ticks the outlines stay shown, at levels 1, 2 and 3. |
| `markers` | `48` | Most markers one map shows, nearest first. |
| `caveAirKinds` | `"cave_air"` | Block names, vanilla or modded, that count as cave air when a break is checked for a cave. |
| `minCaveAir` | `8` | Connected cave air blocks a broken block must touch to count as a breakthrough. |
| `connectChecks` | `32` | Blocks read while counting the connected cave air. |
| `dropDepth` | `6` | Blocks of air under a ledge before it counts as a drop. |
| `maxBlockChecks` | `2048` | World blocks the map reads, matching Quarry Sense's own budget. |
| `denseRadius` | `6` | Radius around the break read block by block before the rest of the budget is spread out. |
| `fadeTicks` | `10` | Ticks the outlines take to spread from the break to the edge of the map. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Pickaxes leading Enchanting makes the **Runic Delver**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#discovery "Wayfaring Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#excavation "Earthen Delver")

### Book Bound Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Book Bound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick.793644b7ff1e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Book Bound Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick.d914ec53f890-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Book Bound Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick-pack.75387b713a02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Book Bound Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick-pack.ef31f398d4d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Book Bound Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick-plain.99992d6ff283-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Book Bound Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/1-book-bound-pick-plain.5ab210f534b4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when the enchanting table gives your pickaxe neither Fortune nor Silk Touch, its book binds some Fortune into the pickaxe instead. Higher offers bind stronger Fortune for more ore.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fortuneCapByLevel` | `1, 2, 3` | Highest Fortune level bound at levels 1, 2 and 3. |
| `oresPerLevelByLevel` | `48, 72, 96` | Ores bound per level the table offer cost, at levels 1, 2 and 3. |

### Mending Pact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mending Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact.0b1a07822888-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mending Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact.120ad8275adf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mending Pact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact-pack.d44e5939e5e7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mending Pact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact-pack.9c30ca84573a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mending Pact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact-plain.1632da4a691f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mending Pact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/2-mending-pact-plain.416307a86b3e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4.5 s, 3.5 s, 2.5 s at levels 1, 2 and 3.

Passive: when your Mending pickaxe wears below a quarter of its durability, experience orbs around you are pulled in to mend it. With no orbs near, it mends from your partly filled experience bar instead, but never costs you a level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4500, 3500, 2500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `6, 8, 10` | Pull radius in blocks at levels 1, 2 and 3. |
| `maxOrbs` | `32` | Most orbs pulled at once. |
| `lowShare` | `0.25` | Share of the pickaxe's durability left at or below which it starts drawing experience. |
| `barPointsByLevel` | `5, 8, 12` | Most bar points spent per draw when no orbs are near, at levels 1, 2 and 3. |

### Vein Experience

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vein Experience" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/3-vein-experience.a0b9edc9a627-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vein Experience, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/3-vein-experience-pack.8f3b0ddb7b69-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vein Experience, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-enchanting/3-vein-experience-plain.a24e6a2380d3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: blocks Motherlode breaks along a vein (the connected blocks after the one you mine) drop more experience orbs when they drop any, as coal, lapis, redstone, diamond, emerald and quartz ores do.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.5, 0.75, 1` | Extra experience share per chained ore at levels 1, 2 and 3. |

## Excavation {#excavation .pt-4 .pt-md-0}

Pickaxes leading Excavation makes the **Earthen Delver**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#enchanting "Runic Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#golemancy "Clockwork Delver")

### Pick and Sieve

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pick and Sieve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve.88e5d93606fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pick and Sieve" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve.aa9fbb54cbf1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pick and Sieve, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve-pack.ad3893408797-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pick and Sieve, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve-pack.f7234be6c751-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pick and Sieve, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve-plain.0da83a710475-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pick and Sieve, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/1-pick-and-sieve-plain.3864e9b0c737-observer.webm" muted loop playsinline controls preload="none"></video>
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
<video data-client="pack" aria-label="First-person demonstration of Clay Vein, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/2-clay-vein-pack.97a07a02c45e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clay Vein, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/2-clay-vein-plain.cce257107811-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Veinminer](/adapt/25-skill-pickaxes#veinminer-pickaxe-veinminer).

While you hold Motherlode, sneak and mine clay or gravel with a pickaxe to break the connected blocks of the same kind too, with their drops sent to your inventory. Each block costs pickaxe durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksByLevel` | `12, 24, 36` | Most blocks one chain breaks at levels 1, 2 and 3. |

### Shared Rhythm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Rhythm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm.5b8b75e414f3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Rhythm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm.060ed575c8e5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Rhythm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm-pack.0fa61e241839-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shared Rhythm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm-pack.31b48c1afc0a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Rhythm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm-plain.39f12a378b20-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shared Rhythm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-excavation/3-shared-rhythm-plain.9bc98dc707bc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Repair Rhythm](/adapt/25-skill-pickaxes#repair-rhythm-pickaxe-repair-rhythm).

Each natural ore strike sends a repair to a shovel on your hotbar. Repair Rhythm also shares the wear it fixes on your pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oreRepairByLevel` | `12, 20, 32` | Base durability shared with a shovel for mining natural ore. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of each pickaxe repair given to the shovel at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Pickaxes leading Golemancy makes the **Clockwork Delver**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#excavation "Earthen Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#herbalism "Verdant Delver")

### Ember Smelter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Smelter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/1-ember-smelter.a5224fe19ba9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ember Smelter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/1-ember-smelter-pack.2d356ca82a68-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ember Smelter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/1-ember-smelter-plain.162f5b5ec56f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Autosmelt](/adapt/25-skill-pickaxes#autosmelt-pickaxe-autosmelt).

Passive: while one of your golems is near, iron, gold and copper ore you mine with a pickaxe is smelted into ingots and the ingots go straight to your inventory. A golem carrying an Ember rune (Runic Augments) also raises the chance at an extra one. It works only while you hold Motherlode (mined ore comes out smelted). Silk Touch turns it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadius` | `8` | Blocks to the golem. |
| `extraChanceFactorByLevel` | `1.5, 2, 3` | Times Autosmelt's extra ingot chance at levels 1, 2 and 3. |

### Chisel Feed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chisel Feed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed.0d1126bc1869-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Chisel Feed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed.c0aa8aad5862-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chisel Feed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed-pack.395aa3aead63-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Chisel Feed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed-pack.097238a0a1e4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chisel Feed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed-plain.5f4432eeed06-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Chisel Feed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/2-chisel-feed-plain.f248b2e900fb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 s. Requires [Ore Chisel](/adapt/25-skill-pickaxes#ore-chisel-pickaxe-chisel).

While you hold Motherlode, right-click iron or copper ore with a pickaxe while one of your golems nearby is hurt, and the chips you knock off mend that golem. Each chip costs pickaxe durability, and the ore stays in place.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1000, 1000, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `golemRadiusByLevel` | `6, 8, 12` | Blocks to the hurt golem at levels 1, 2 and 3. |
| `healByLevel` | `4, 6, 10` | Health each chip mends at levels 1, 2 and 3. |
| `durability` | `2` | Pickaxe durability spent per chip. |

### Spare Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick.18f077d4f334-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick.40ade2d88dcb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spare Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick-pack.e30838ef96d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spare Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick-pack.cf9143330084-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spare Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick-plain.ffb3657e0fe4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spare Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-golemancy/3-spare-pick-plain.baff1cf82bda-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 min, 2 min, 1 min at levels 1, 2 and 3.

Passive: when your pickaxe is about to break, your nearest copper golem or golem with a Gatherer core brings you the best spare pickaxe from its home chest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `180000, 120000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lowDurability` | `10` | Durability left on your pickaxe at or below which a spare is fetched. |
| `golemRadiusByLevel` | `32, 48, 64` | Blocks to the golem at levels 1, 2 and 3. |
| `minimumDurability` | `16` | Durability a spare pickaxe needs left to be brought. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Pickaxes leading Herbalism makes the **Verdant Delver**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#golemancy "Clockwork Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#hunter "Feral Delver")

### Geode Picking

<div class="adapt-demo">
<video aria-label="First-person demonstration of Geode Picking" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/1-geode-picking.5adfe544f7bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Geode Picking, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/1-geode-picking-pack.7c8a2f71530e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Geode Picking, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/1-geode-picking-plain.0a81cce56ba7-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: an amethyst cluster, glow lichen or cave vines you mine with a pickaxe may grow back in the same spot, the cluster as a small amethyst bud and the vines without berries.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `replantChanceByLevel` | `0.75, 0.9, 1` | Chance each cave plant replants at levels 1, 2 and 3. |

### Lush Sense

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lush Sense" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/2-lush-sense.c848de6e932a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lush Sense, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/2-lush-sense-pack.a4b7abaef437-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lush Sense, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/2-lush-sense-plain.343d7c9b5f56-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each Quarry Sense scan (sneak and right-click with an iron or better pickaxe) also outlines moss, rooted dirt, azalea, hanging roots and spore blossoms nearby in green, so you can tell where a lush cave lies.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusShareByLevel` | `0.75, 1, 1.25` | Share of the survey radius searched at levels 1, 2 and 3. |
| `scanRadius` | `24` | Full survey radius in blocks before the level share. |
| `maxMarks` | `10` | Most lush markers outlined per scan. |
| `glowTicks` | `200` | Ticks the outlines last. |

### Fungus Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fungus Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/3-fungus-vein.4fd41b31fcfd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fungus Vein, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/3-fungus-vein-pack.2b2a8e85608d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fungus Vein, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-herbalism/3-fungus-vein-plain.5c021828350b-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Veinminer](/adapt/25-skill-pickaxes#veinminer-pickaxe-veinminer).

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
<video data-client="pack" aria-label="First-person demonstration of Stone Listener, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/1-stone-listener-pack.4e33f38828f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stone Listener, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/1-stone-listener-pack.5b0a28692487-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Listener, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/1-stone-listener-plain.0a57c530be6d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stone Listener, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/1-stone-listener-plain.b7b0409bb497-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when Earthshaker bores a face or Motherlode breaks a vein (every connected block of an ore you mine), hostile mobs around you get a red outline you can see through rock for a few seconds. With Earthshaker, mining rock with a pickaxe also breaks the 3 by 3 face around it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 9, 12` | Blocks around you mobs are shown within at levels 1, 2 and 3. |
| `shownTicksByLevel` | `100, 160, 200` | Ticks the outlines stay at levels 1, 2 and 3. |
| `maxMobs` | `12` | Most mobs outlined at once. |

### Spawner Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spawner Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy.8120c3ad9ebb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spawner Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy.471bc7740fb9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spawner Trophy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy-pack.cee31edc4843-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spawner Trophy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy-pack.2b3c91ee6a6a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spawner Trophy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy-plain.b0c1cfc778d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spawner Trophy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/2-spawner-trophy-plain.f3e702f28296-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a natural spawner you break with a pickaxe also drops trophy materials for its mob, the kind Stalker's Trail's trophy kills give, such as bones from a skeleton spawner or string from a spider spawner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rollsByLevel` | `2, 4, 6` | Trophy rolls per spawner at levels 1, 2 and 3. |
| `maxPerRoll` | `3` | Most items one roll drops. |

### Pit Trap

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pit Trap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap.1c29f8ea4525-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pit Trap" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap.4cb4706adae2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pit Trap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap-pack.64d238c50315-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pit Trap, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap-pack.84291c48d6c0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pit Trap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap-plain.6959a864fdd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pit Trap, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-hunter/3-pit-trap-plain.2dced0b9844c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 9 s, 7 s, 5 s at levels 1, 2 and 3.

Hit a hostile mob standing on stone or deepslate with your pickaxe and, instead of being knocked back, it drops into the floor as the stone under it cracks away, slowed for a few seconds. With Stalker's Trail it also starts its blood trail on the mob at any health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `9000, 7000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `60, 80, 100` | Ticks the trapped mob is slowed at levels 1, 2 and 3. |
| `trailTicks` | `200` | Ticks the Blood Trail on a trapped mob lasts. |
| `trailRange` | `32` | Blocks within which the trail can be followed. |
| `maxTrails` | `8` | Most Blood Trails a hunter keeps at once. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Pickaxes leading Kinetics makes the **Kinetic Delver**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#hunter "Feral Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#nether "Infernal Delver")

### Drop Shaft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Drop Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/1-drop-shaft.7937f6b42cc1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Drop Shaft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/1-drop-shaft-pack.6e321dae8975-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Drop Shaft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/1-drop-shaft-plain.ab281721a2d0-pov.webm" muted loop playsinline controls preload="none"></video>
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

### Rockhammer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rockhammer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/2-rockhammer.b518e004a3ed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rockhammer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/2-rockhammer-pack.5fce7773aef5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rockhammer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/2-rockhammer-plain.5e2f52f3b380-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 4 s.

Passive: every natural block you break with a pickaxe stores 1 momentum (blocks a bore or vein breaks for you store a quarter), and it fades 20 seconds after you stop mining. Your next mace hit on a creature while you stand on the ground, with at least 8 momentum, spends it all and counts as a smash from a fall of the momentum divided by 4 blocks, with your Windburst, Breachwright and Quake Guard firing as on a real smash. Against players it counts as at most 4 blocks. 4 seconds between releases.

How to use: Mine natural blocks until your mace glints, then hit a creature with it from the ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capByLevel` | `24, 32, 40` | Most momentum stored at levels 1, 2 and 3. |
| `bonusBreakWeight` | `0.25` | Share of a block's momentum a bore or vein break adds. |
| `momentumPerBlock` | `4` | Momentum that counts as one block of smash height. |
| `minimumMomentum` | `8` | Least momentum a release needs. |
| `playerCapBlocks` | `4` | Tallest smash, in blocks, against another player. |
| `fadeMillis` | `20000` | Milliseconds without mining before the momentum is gone. |
| `glintShare` | `0.5` | Share of the cap at which the mace glints and hums. |

### Titan Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Titan Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore.9343746da01d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Titan Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore.71e85ca5d6d1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Titan Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore-pack.dac67f5c9252-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Titan Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore-pack.3cf539cc4d15-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Titan Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore-plain.923462112776-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Titan Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-kinetics/3-titan-bore-plain.8aaa960337eb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Mass Shift](/adapt/23-skill-kinetics#mass-shift-kinetics-mass-shift) and [Earthshaker](/adapt/upgrades/pickaxe#earthshaker-upgraded-pickaxe-earthshaker).

Passive: Mass Shift sets the size of Earthshaker's bore. In Titan form a sneaking bore cuts a face 5 wide and 3 high (5 by 5 from level 2) with Earthshaker's deepslate speed on every block. In Pocket form you mine blocks in a one block high gap 50% faster (75% at level 2, 100% at level 3) and a sneaking bore is a single block drill 3 deep. Normal form bores as usual.

How to use: Shift into Titan or Pocket form, then sneak and mine rock with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `titanWidthByLevel` | `5, 5, 5` | Titan bore face width at levels 1, 2 and 3, in blocks. |
| `titanHeightByLevel` | `3, 5, 5` | Titan bore face height at levels 1, 2 and 3, in blocks. |
| `pocketSpeedByLevel` | `0.5, 0.75, 1` | Extra break speed in a one block high gap in Pocket form at levels 1, 2 and 3. |
| `pocketDrillDepth` | `3` | Blocks deep the Pocket drill bores. |
| `speedTicks` | `60` | Ticks the Pocket speed lasts after you start on a block. |

## Nether {#nether .pt-4 .pt-md-0}

Pickaxes leading Nether makes the **Infernal Delver**. [Swap lead to Nether](/adapt/mutation-abilities/nether#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#kinetics "Kinetic Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#ranged "Far-Sighted Delver")

### Highway Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Highway Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore.ce679786740c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Highway Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore.5899eca6aeb2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Highway Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore-pack.7616e942f5c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Highway Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore-pack.4ebf5f517ec2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Highway Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore-plain.025a613d86d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Highway Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/1-highway-bore-plain.c8344d8ac343-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Earthshaker](/adapt/upgrades/pickaxe#earthshaker-upgraded-pickaxe-earthshaker) and [Netherrack Mason](/adapt/24-skill-nether#netherrack-mason-nether-netherrack-mason).

Passive: with Earthshaker and Netherrack Mason, a sneaking pickaxe break bores netherrack, basalt, blackstone, soul sand, soul soil, magma blocks and nether gold and quartz ore in a 3 by 3 face. Netherrack, basalt and blackstone also mine faster, by a multiple of Netherrack Mason's speed. Lava sources touching the bored face turn to obsidian, up to 16 blocks per bore; level 3 also seals lava within 2 blocks behind the walls, sources to obsidian and flows to blackstone.

How to use: Sneak and mine netherrack, basalt or blackstone with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedMultiplierByLevel` | `1, 1.5, 2` | Times Netherrack Mason's speed bonus the bore adds on nether stone at levels 1, 2 and 3. |
| `sealDepthByLevel` | `1, 1, 2` | Blocks behind the bored face lava is sealed at levels 1, 2 and 3. |
| `sealCapPerBore` | `16` | Most lava blocks one bore seals. |
| `flowSealDepth` | `2` | Distance from the bored face from which flowing lava turns to blackstone instead of being left to drain. |
| `speedTicks` | `40` | Ticks the nether stone speed lasts after you start on a block. |

### Hellblast Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellblast Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge.d860197594da-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellblast Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge.ca2722208daf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellblast Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge-pack.72c4f2253228-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellblast Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge-pack.64e262458d7f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellblast Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge-plain.b43cc6e8505c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellblast Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/2-hellblast-charge-plain.4ad6ca84c0b7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Earthshaker](/adapt/upgrades/pickaxe#earthshaker-upgraded-pickaxe-earthshaker).

Passive: a Prospector's Charge set on netherrack, basalt, blackstone or nether ore blows a sphere 2 blocks wider than usual. It breaks nether stone and nether ores, leaves ancient debris standing and outlines every debris within the sphere and 3 blocks past it for you alone for 20 seconds. The fuse is shorter at each level. At level 3 you can set a charge while swimming in lava with Hellwalker. Needs Earthshaker.

How to use: Set a Prospector's Charge on netherrack, basalt, blackstone or nether ore.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraRadius` | `2` | Blocks the blast sphere is wider than a plain charge's. |
| `fuseTicksByLevel` | `60, 40, 20` | Fuse of a charge on nether stone at levels 1, 2 and 3, in ticks. |
| `outlineTicks` | `400` | Ticks the ancient debris outline stays. |
| `outlineMargin` | `3` | Blocks past the blast sphere in which ancient debris is outlined. |
| `maxOutlines` | `64` | Most ancient debris one blast outlines. |
| `lavaSetLevel` | `3` | Lowest level at which a charge can be set while swimming in lava, with Hellwalker. |
| `blastVolume` | `0.5` | Volume of the blast sound; a plain charge plays it louder. |

### Hellforge Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hellforge Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick.e9a05ee162d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hellforge Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick.0d25e680d648-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hellforge Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick-pack.fd2c44b8b85d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hellforge Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick-pack.c5a060840234-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hellforge Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick-plain.5959db7c23af-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hellforge Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-nether/3-hellforge-pick-plain.8e4bbc89e245-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Hellwalker](/adapt/upgrades/nether#hellwalker-upgraded-nether-hellwalker).

Passive: natural ancient debris you mine with a pickaxe drops netherite scrap instead of the block, and sometimes a second scrap. Nether gold ore drops gold ingots, one per 4 nuggets rolled, rounded up. Nether quartz ore mines as if Fortune were one level higher. Placed blocks give nothing extra, and Silk Touch turns it off. Needs Hellwalker.

How to use: Mine ancient debris, nether gold ore or nether quartz ore with a pickaxe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraScrapChanceByLevel` | `0.3, 0.5, 0.75` | Chance of a second netherite scrap from one debris block at levels 1, 2 and 3. |
| `quartzFortuneBonus` | `1` | Fortune levels nether quartz ore mines above the pickaxe's own. |
| `fortuneCap` | `4` | Highest Fortune level the quartz roll is worked out at. |
| `nuggetsPerIngot` | `4` | Nuggets worth one ingot when nether gold ore drops are forged. |

## Ranged {#ranged .pt-4 .pt-md-0}

Pickaxes leading Ranged makes the **Far-Sighted Delver**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#nether "Infernal Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#rift "Rifted Delver")

### Stone Splinters

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Splinters" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/1-stone-splinters.5e85bb5b4529-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Splinters, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/1-stone-splinters-pack.c31265fba1bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Splinters, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/1-stone-splinters-plain.56c4b6a979ad-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Tunnel Bore](/adapt/25-skill-pickaxes#tunnel-bore-pickaxe-tunnel-bore).

Passive: each extra block Earthshaker bores (mining rock with a pickaxe also breaks the 3 by 3 face around it) may fire a stone shard that damages the nearest hostile mob in range. With Stormshot a shard also hits the next hostile mob behind it, and with Hunter's Web it slows its target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oneInByLevel` | `5, 3, 2` | One shard per this many bored blocks at levels 1, 2 and 3. |
| `reach` | `16` | Blocks a shard flies to find a hostile. |
| `damage` | `3` | Damage of one shard. |
| `pierceReach` | `3` | Blocks past the first target Arrow Piercing carries a shard. |
| `pinTicks` | `40` | Ticks of slowness Pinning Shot puts on a shard's target. |

### Chisel Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Chisel Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/2-chisel-shot.8614f090fc7c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Chisel Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/2-chisel-shot-pack.186713d2bc50-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Chisel Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/2-chisel-shot-plain.55f0ecaf858e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s, 2 s, 1.2 s at levels 1, 2 and 3. Requires [Ore Chisel](/adapt/25-skill-pickaxes#ore-chisel-pickaxe-chisel).

With Motherlode, aim at natural ore beyond arm’s reach and right-click the air with a pickaxe. The shot costs pickaxe durability and can knock a piece loose if the ore is still there when it lands. All chisel abilities and players share [one bonus per natural ore](/adapt/25-skill-pickaxes). A miss can still break the block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2000, 1200` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraReachByLevel` | `8, 14, 20` | Blocks of reach past arm's length at levels 1, 2 and 3. |
| `chipChance` | `0.3` | Chance a far chisel knocks a chip loose. |
| `durability` | `2` | Pickaxe durability spent per far chisel. |

### Quarry Archer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer.5c376be2c24e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Archer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer.d7c4de654119-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quarry Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer-pack.a53292fcce58-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quarry Archer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer-pack.ca7e51990f1d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quarry Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer-plain.b70ce39bfa7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quarry Archer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-ranged/3-quarry-archer-plain.22b2c1903037-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stone Skin](/adapt/25-skill-pickaxes#stone-skin-pickaxe-stone-skin).

Passive: arrows you shoot while standing on stone or deepslate, with Eternal Pick's mining Resistance on you (every few blocks you mine raise it a level), deal extra damage for each level of that Resistance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerStackByLevel` | `0.04, 0.06, 0.08` | Extra arrow damage per Stone Skin stack at levels 1, 2 and 3. |
| `launchers` | `"*"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"*"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

## Rift {#rift .pt-4 .pt-md-0}

Pickaxes leading Rift makes the **Rifted Delver**. [Swap lead to Rift](/adapt/mutation-abilities/rift#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#ranged "Far-Sighted Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#seaborne "Tidal Delver")

### Deep Pocket Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Pocket Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/1-deep-pocket-pick.ae7f9cb78139-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Pocket Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/1-deep-pocket-pick-pack.63b2ac77f46d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Pocket Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/1-deep-pocket-pick-plain.b080fccfde17-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when your inventory is full, drops from blocks you mine with a pickaxe go to your ender chest instead of the ground. After Motherlode breaks a vein (mining one ore breaks every connected block of it), loose items lying around the vein go to your ender chest too.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `pullRadiusByLevel` | `2, 3, 4` | Radius around each vein block that loose drops are pulled from at levels 1, 2 and 3. |

### Spare Pick Pull

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spare Pick Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull.6232bf74ece0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spare Pick Pull" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull.e353699b2ce1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spare Pick Pull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull-pack.fea3f6247749-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spare Pick Pull, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull-pack.d0bfbbc2ff75-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spare Pick Pull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull-plain.2a3c3b04df2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spare Pick Pull, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/2-spare-pick-pull-plain.98fce2d8c0ee-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 min, 1 min, 30 s at levels 1, 2 and 3.

Sneak and right-click air with a pick to exchange it for the best spare in your ender chest. Unbreakable Pact swaps a nearly broken pick automatically.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `120000, 60000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `minimumDurability` | `16` | Durability a spare pickaxe needs left to be brought to your hand. |

### End Stone Rush

<div class="adapt-demo">
<video aria-label="First-person demonstration of End Stone Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush.9cdb6491faa5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of End Stone Rush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush.689e5747eb0d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of End Stone Rush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush-pack.45f6e72839d4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of End Stone Rush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush-pack.349c68384422-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of End Stone Rush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush-plain.6c038624ce41-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of End Stone Rush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-rift/3-end-stone-rush-plain.74f83ceaf815-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Obsidian Rush](/adapt/25-skill-pickaxes#obsidian-rush-pickaxe-obsidian-rush).

Passive: while you hold Earthshaker, hitting end stone, end stone bricks or purpur blocks with a pickaxe makes you mine them faster for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `0.35, 0.55, 0.8` | Extra break speed on end blocks at levels 1, 2 and 3. |
| `durationTicks` | `60` | Ticks the speed lasts after you start on a block. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Pickaxes leading Seaborne makes the **Tidal Delver**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#rift "Rifted Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#stealth "Silent Delver")

### Dry Bore

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Bore" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/1-dry-bore.c24a3827d5d1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dry Bore, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/1-dry-bore-pack.cf219f9dc97a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dry Bore, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/1-dry-bore-plain.22912815522d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Tunnel Bore](/adapt/25-skill-pickaxes#tunnel-bore-pickaxe-tunnel-bore).

Passive: when Earthshaker bores a face (mining rock with a pickaxe also breaks the 3 by 3 face around it) next to water, each block it cuts there is kept clear of water for a while, so you can tunnel under water and breathe in the gap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `400, 800, 1200` | Ticks each cut face is kept clear of water at levels 1, 2 and 3. |

### Salvage Scan

<div class="adapt-demo">
<video aria-label="First-person demonstration of Salvage Scan" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/2-salvage-scan.02e693e8b2bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Salvage Scan, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/2-salvage-scan-pack.660d52c26cc5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Salvage Scan, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/2-salvage-scan-plain.2894d0fc3bc9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a Quarry Sense scan (sneak and right-click with an iron or better pickaxe) made while you are in water also outlines the chests and barrels around you in gold, such as those in shipwrecks and ruins.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `containersByLevel` | `4, 7, 10` | Most containers outlined at levels 1, 2 and 3. |
| `radius` | `24` | Radius of the container scan in blocks. |
| `glowTicks` | `200` | Ticks the container outlines last. |

### Quench Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quench Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/3-quench-strike.f8a486006321-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quench Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/3-quench-strike-pack.6bdc5548c30b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quench Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-seaborne/3-quench-strike-plain.4a519666161a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: for a while after you leave water, and while you stand in water or rain, mining a block next to lava with a pickaxe turns the lava touching that block into obsidian, or cobblestone where it flows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `wetMemoryMillis` | `45000` | How long after leaving water you still count as wet, in milliseconds. |
| `quenchesByLevel` | `2, 4, 8` | Lava blocks quenched per mined block at levels 1, 2 and 3. |

## Stealth {#stealth .pt-4 .pt-md-0}

Pickaxes leading Stealth makes the **Silent Delver**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#seaborne "Tidal Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#swords "Bladed Delver")

### Muffled Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Muffled Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick.2f0227e73ebc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Muffled Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick.6c0285a66446-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Muffled Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick-pack.1689f82311c8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Muffled Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick-pack.c87da6c65b08-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Muffled Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick-plain.2e3b9843de55-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Muffled Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/1-muffled-pick-plain.43fb1b415f3c-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you sneak with a pickaxe in hand, sculk sensors and shriekers may not hear the blocks you break, with a better chance at each level, so you can mine through an ancient city without waking the Warden.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `ignoreChanceByLevel` | `0.75, 0.9, 1` | Share of sneaking mining sculk ignores at levels 1, 2 and 3. |

### Cave Ambush

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cave Ambush" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/2-cave-ambush.5dc1ef64f24b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cave Ambush, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/2-cave-ambush-pack.e0a5813463da-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cave Ambush, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/2-cave-ambush-plain.0051862dcdd3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s. Requires [Assassinate](/adapt/29-skill-stealth#assassinate-stealth-assassinate).

While you hold Death Mark, sneak and hit a mob with a pickaxe before it targets you for an ambush strike that deals extra damage, more at each level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `armorIgnoredByLevel` | `3, 5, 7` | Armor points the point goes through at levels 1, 2 and 3. |
| `strikeMultiplier` | `1.5` | Damage multiplier of the ambush strike. |
| `reductionPerArmor` | `0.04` | Share of damage one armor point would have stopped, given back by the pierce. |
| `maxPierceShare` | `0.5` | Largest share the pierce can add. |

### Rock Skin Ghost

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rock Skin Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost.51707f89ae28-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rock Skin Ghost" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost.cb66a641459e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rock Skin Ghost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost-pack.217d304646f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rock Skin Ghost, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost-pack.c0c459561923-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rock Skin Ghost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost-plain.3fe2d1b6d9e4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rock Skin Ghost, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-stealth/3-rock-skin-ghost-plain.c8cb5f1ec0e0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Ghost's Armor](/adapt/29-skill-stealth#ghosts-armor-stealth-ghost-armor) and [Stone Skin](/adapt/25-skill-pickaxes#stone-skin-pickaxe-stone-skin).

Passive: while you hold Umbral Form, mining stone or deepslate with Eternal Pick's mining Resistance on you (every few blocks you mine raise it a level) stores a stone buffer, bigger for each level of that Resistance. The next damage you take is reduced by the buffer, and blocked if it is smaller.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bufferPerStackByLevel` | `1.5, 2, 2.5` | Damage soaked per Stone Skin stack at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Pickaxes leading Swords makes the **Bladed Delver**. [Swap lead to Swords](/adapt/mutation-abilities/swords#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#stealth "Silent Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#taming "Wild Delver")

### Whetstone Vein

<div class="adapt-demo">
<video aria-label="First-person demonstration of Whetstone Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein.de71db77162b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Whetstone Vein" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein.c57357d01bac-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Whetstone Vein, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein-pack.c607fa283405-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Whetstone Vein, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein-pack.1913b903bd84-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Whetstone Vein, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein-plain.a6585cd4e61b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Whetstone Vein, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/1-whetstone-vein-plain.cd21b858909a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while a sword is on your hotbar, every so many ores Motherlode breaks along a vein add a honing step of extra attack damage, up to a cap. The bonus fades a while after the last step.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oresPerStepByLevel` | `12, 8, 4` | Ores per honing step at levels 1, 2 and 3. |
| `maxStepsByLevel` | `1, 2, 3` | Most honing steps at levels 1, 2 and 3. |
| `damagePerStep` | `1` | Attack damage each step adds. |
| `edgeTicks` | `2400` | Ticks the honed edge lasts after the last step. |

### Shared Pact

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Pact" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/2-shared-pact.ae0d7a8c4a51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Pact, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/2-shared-pact-pack.50fe38896e02-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Pact, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/2-shared-pact-plain.bf9056bae889-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Unbreakable Pact](/adapt/25-skill-pickaxes#unbreakable-pact-pickaxe-unbreakable-pact).

Passive: while you hold Eternal Pick, damage that would break one of your swords may leave it at its last point of durability instead, with a better chance at each level.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.5, 0.75, 1` | Chance the pact holds the sword at levels 1, 2 and 3. |

### Trophy Notch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Notch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/3-trophy-notch.a4f7812c9eed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Notch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/3-trophy-notch-pack.ba480c7a8c9d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Notch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-swords/3-trophy-notch-plain.4002bea2c779-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a hostile mob you kill with your pickaxe may count toward the Heirloom Edge sword on your hotbar (a sword named at an anvil that grows stronger every few kills), so cave fights fought with the pick still grow the blade.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `notchChanceByLevel` | `0.75, 0.9, 1` | Chance a pickaxe kill adds one heirloom kill at levels 1, 2 and 3. |

## Taming {#taming .pt-4 .pt-md-0}

Pickaxes leading Taming makes the **Wild Delver**. [Swap lead to Taming](/adapt/mutation-abilities/taming#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#swords "Bladed Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#tragoul "Sanguine Delver")

### Ore Hound

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ore Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/1-ore-hound.3f463e211e3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ore Hound" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/1-ore-hound.6727849bc63c-ingame.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ore Hound, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/1-ore-hound-pack.7cf950fb18aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ore Hound, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/1-ore-hound-plain.e879547701dc-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 12 s, 8 s, 5 s at levels 1, 2 and 3.

Passive: when you mine an ore with a pickaxe, your nearest tamed wolf runs to the closest other block of that ore nearby and then sits down, and that ore glows for you for a few seconds, even through rock.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `searchRadiusByLevel` | `8, 12, 16` | Blocks searched for the next ore at levels 1, 2 and 3. |
| `wolfRadius` | `24` | Blocks within which your wolf answers. |
| `wolfSpeed` | `1.2` | Speed your wolf runs to the ore. |
| `sitAfterTicks` | `60` | Ticks after setting off that your wolf sits down. |
| `glowTicks` | `100` | Ticks the found ore glows. |

### Pack Animal

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Animal" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/2-pack-animal.ea68e2643320-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Animal, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/2-pack-animal-pack.656b54ace3fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Animal, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/2-pack-animal-plain.4d7aad7748b6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when your inventory has no room, drops from ore and blocks you mine with a pickaxe are carried to a tamed pet of yours sitting or parked nearby, where they wait for you without despawning and only you can pick them up. Plain stone is left where it falls.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 16, 20` | Blocks to your pet at levels 1, 2 and 3. |
| `maxHeldStacks` | `36` | Most stacks held beside one pet at once; past this, drops fall as usual. |

### Rhythm Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rhythm Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend.763b9e5e9d6c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rhythm Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend.57f2a261588d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rhythm Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend-pack.82d205db3832-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rhythm Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend-pack.a521a273d4cf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rhythm Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend-plain.7ccbecfa036c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rhythm Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-taming/3-rhythm-mend-plain.f86c751d2fed-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Repair Rhythm](/adapt/25-skill-pickaxes#repair-rhythm-pickaxe-repair-rhythm).

Mining ore heals your closest wounded pet. The smaller repairs from Repair Rhythm keep the pet recovering between veins.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oreHealByLevel` | `4, 6, 8` | Health returned to the nearest wounded pet per hand-mined ore. |
| `healByLevel` | `1, 2, 3` | Health healed per repair at levels 1, 2 and 3. |
| `radius` | `16` | Blocks within which a pet is healed. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Pickaxes leading TragOul makes the **Sanguine Delver**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#taming "Wild Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/pickaxe#unarmed "Iron-Fisted Delver")

### Blooded Pick

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blooded Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick.3467e9639f42-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blooded Pick" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick.9f4ef2634433-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blooded Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick-pack.20fc71a96ba7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blooded Pick, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick-pack.7096f3c6376b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blooded Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick-plain.29e678140db4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blooded Pick, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/1-blooded-pick-plain.1521b66cd593-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Natural ore repairs the pick and gives you health back. Between veins a worn pick trades health above half for durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `0.5, 1, 1.5` | Health paid back on mining natural ore with a worn pickaxe. |
| `blocksByLevel` | `16, 12, 8` | Blocks mined between drinks at levels 1, 2 and 3. |
| `repairByLevel` | `4, 6, 8` | Durability restored per drink at levels 1, 2 and 3. |
| `healthCost` | `1` | Health taken per drink. |

### Fossil Raise

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fossil Raise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/2-fossil-raise.f3aa4fe40646-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fossil Raise, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/2-fossil-raise-pack.3bb7165b2a9a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fossil Raise, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/2-fossil-raise-plain.7b5ece8a7fe1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Mine a vein to raise a skeletal servant to guard the dig. A fossil calls one immediately. Only one can guard you at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `oresByLevel` | `8, 5, 3` | Natural ore blocks that wake one servant in the absence of a fossil. |
| `lifetimeTicksByLevel` | `600, 1200, 1800` | Ticks the raised servant lasts at levels 1, 2 and 3. |

### Grave Robber

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grave Robber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber.81da74de45b0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grave Robber" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber.aef4b71a61f2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grave Robber, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber-pack.b1fe4363e044-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grave Robber, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber-pack.f7f8506682f1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grave Robber, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber-plain.faffdf4800e9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grave Robber, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-tragoul/3-grave-robber-plain.ec4abb6f85ea-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s. Requires [Bone Harvest](/adapt/32-skill-tragoul#bone-harvest-tragoul-bone-harvest).

Kill an undead with a pickaxe to raise it as a temporary Skeletal Servant for no bones. These recruits use their own cap. The kill can also drop a Bone Harvest globe.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.25, 0.35, 0.5` | Chance of a globe per undead kill at levels 1, 2 and 3. |
| `durationTicksByLevel` | `600, 900, 1200` | Servant lifetime at each level in ticks. |
| `capByLevel` | `2, 3, 4` | Maximum living recruits at each level. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Pickaxes leading Unarmed makes the **Iron-Fisted Delver**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#pickaxes)

[← Previous](/adapt/mutation-abilities/pickaxe#tragoul "Sanguine Delver") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/ranged#agility "Fleet Marksman")

### Quarry Knuckles

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quarry Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles.04c0c960b10a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quarry Knuckles" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles.b9660552d4ce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quarry Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles-pack.9858cf3fe73c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quarry Knuckles, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles-pack.099f73a75b33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quarry Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles-plain.59d30e5ae93d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quarry Knuckles, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/1-quarry-knuckles-plain.409994cd85c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: each stone or deepslate block you mine with a pickaxe stores a little extra punch damage, up to a cap, kept for a few seconds after your last block. Switch to an empty hand and your next hit adds all of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerBlock` | `1` | Fist damage stored per stone block mined. |
| `maxStoredByLevel` | `2, 4, 6` | Most fist damage stored at levels 1, 2 and 3. |
| `storeMillis` | `10000` | Milliseconds stored damage lasts after the last stone block. |

### Warmed Grip

<div class="adapt-demo">
<video aria-label="First-person demonstration of Warmed Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip.807aaec91d4e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Warmed Grip" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip.a58fbd64810e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Warmed Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip-pack.7ffd1d775681-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Warmed Grip, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip-pack.3a91aef6d906-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Warmed Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip-plain.155dd5aa7081-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Warmed Grip, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/2-warmed-grip-plain.657a8b33c84e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: after you kill a hostile mob with your bare hands, your pickaxe bites into stone and deepslate faster for a while, your arms still warm from the fight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationMillisByLevel` | `20000, 35000, 50000` | How long the warmed grip lasts at levels 1, 2 and 3, in milliseconds. |
| `speedBonusByLevel` | `0.2, 0.35, 0.5` | Extra pickaxe break speed on stone and deepslate at levels 1, 2 and 3. |

### Rockslide Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rockslide Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge.235ac5ad0d98-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rockslide Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge.47716770d055-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rockslide Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge-pack.381002945f2b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rockslide Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge-pack.b6b66878f2e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rockslide Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge-plain.7188caf3c36e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rockslide Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/pickaxe-unarmed/3-rockslide-charge-plain.3ef8cc5a794d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stone Skin](/adapt/25-skill-pickaxes#stone-skin-pickaxe-stone-skin) and [Battering Charge](/adapt/33-skill-unarmed#battering-charge-unarmed-battering-charge).

Passive: with Titan Fists, a sprinting punch with an empty hand within a few seconds of mining spends Eternal Pick's mining Resistance (every few blocks you mine raise it a level) to throw the target away from you, farther for each level spent.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `1.5, 2, 2.5` | Blocks of throw per Stone Skin stack at levels 1, 2 and 3. |
| `maxStacks` | `4` | Most Stone Skin stacks one hit spends. |
| `speedPerBlock` | `0.3` | Push speed per block of throw. |
| `maxSpeed` | `2.5` | Highest push speed one hit gives. |
| `bankMillis` | `10000` | Milliseconds a Stone Skin tier from natural stone mining stays banked for the punch. |

## Fuel

An upgrade that overcharges with Pickaxes's Fuel takes 5 durability from your pickaxe. The settings are in `adaptations/adapt/pickaxe/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `durability` | `5` | Durability taken from the pickaxe. |

## See also

[← Nether](/adapt/mutation-abilities/nether) · [All mutations](/adapt/mutation-abilities) · [Ranged →](/adapt/mutation-abilities/ranged)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Pickaxes upgrades](/adapt/upgrades/pickaxe). Skill: [Pickaxes](/adapt/25-skill-pickaxes).
