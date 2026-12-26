---
title: "Mutation Abilities - Excavation"
description: "The abilities of every mutation Excavation leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Enchanting](/adapt/mutation-abilities/enchanting) · [All mutations](/adapt/mutation-abilities) · [Golemancy →](/adapt/mutation-abilities/golemancy)

Choose a partner below to see the three abilities you get when **Excavation** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/excavation/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/excavation/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Excavation leading Agility makes the **Fleet Dredger**. [Swap lead to Agility](/adapt/mutation-abilities/agility#excavation)

[← Previous](/adapt/mutation-abilities/enchanting#unarmed "Iron-Fisted Runesmith") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#architect "Stonewrought Dredger")

### Claw Up

<div class="adapt-demo">
<video aria-label="First-person demonstration of Claw Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up.7f1c51ea9083-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Claw Up" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up.429fca7da3fd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Claw Up, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up-pack.7bc81537a3b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Claw Up, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up-pack.cfdb0387c4a2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Claw Up, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up-plain.d14fb7e05646-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Claw Up, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/1-claw-up-plain.7aae99dcd5ff-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

With a shovel in hand, hold jump against any natural wall to climb it. You take no fall damage while climbing.

How to use: Hold jump against a wall of soil or stone with a shovel in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `softSpeedByLevel` | `4, 5, 7` | Climb speed on soft faces at levels 1, 2 and 3, in blocks per second. |
| `hardSpeedByLevel` | `3, 4, 5` | Climb speed on hard natural faces at levels 1, 2 and 3, in blocks per second. |
| `pitchGesture` | `40` | Upward look in degrees that counts as holding jump where the client sends no jump key. |
| `durabilityBlocksSoft` | `2` | Blocks climbed on soft faces for each point of shovel durability. |
| `durabilityBlocksHard` | `1` | Blocks climbed on hard faces for each point of shovel durability. |
| `clingFromLevel` | `2` | Level from which sneaking against a face clings in place. |
| `mantleFromLevel` | `3` | Level from which the climb pulls over the top edge and digs through soft overhangs. |
| `reach` | `0.55` | Blocks from the body's centre that a face may be and still be gripped. |
| `mantleHeight` | `1.1` | Height of the lift over the top edge, in blocks. |
| `mantlePush` | `0.25` | Speed toward the face when pulling over its edge, in blocks per tick. |

### Plough Run

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plough Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run.1b60b7403179-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Plough Run" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run.426fe11c1092-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Plough Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run-pack.1fccb80f79d3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Plough Run, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run-pack.8192f2f8c57b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Plough Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run-plain.22102b8cc11c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Plough Run, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/2-plough-run-plain.285aa970432d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sprint at a bank of soft ground with a shovel and you run straight through it. Look up to cut a stair.

How to use: Sprint at soft ground two or more blocks high with a shovel in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `1, 3, 3` | Corridor width at levels 1, 2 and 3, in blocks. |
| `heightByLevel` | `2, 2, 3` | Corridor height at levels 1, 2 and 3, in blocks. |
| `blocksPerSecondByLevel` | `24, 36, 48` | Most blocks cut per second at levels 1, 2 and 3. |
| `minFaceHeight` | `2` | Least height of a soft face that is cut, in blocks; lower rises are stepped over. |
| `stairFromLevel` | `2` | Level from which looking up cuts a rising stair. |
| `stairPitch` | `20` | Upward look in degrees that cuts a stair instead of a level corridor. |
| `maxLeadBlocks` | `3` | Most blocks ahead of the body the cut reaches to cover ping. |
| `sprintSpeed` | `0.28` | Speed counted for a sprint that is not moving yet, in blocks per tick. |
| `durabilityPerBlock` | `1` | Shovel durability each cut block costs. |

### Slide Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slide Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam.ccc1f15dff22-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slide Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam.4f49438559b7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slide Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam-pack.3995a8c4dadd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slide Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam-pack.5570d016c27e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slide Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam-plain.6d5e97de772f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slide Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-agility/3-slide-slam-plain.a51f749fa5cc-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper) and [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream).

Right-click the ground with a shovel while sliding to slam along your slide and ride the wave through. Faster slides hit harder, and each creature hit shortens the cooldown.

How to use: Sprint, sneak to slide, then right-click the ground with a shovel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `8, 10, 12` | Length of the slam line and the ride at levels 1, 2 and 3, in blocks. |
| `damagePerSpeed` | `1.5` | Damage added per block per second you were moving above walking speed. |
| `maxSpeedBonus` | `9` | Most damage the speed adds to each target. |
| `walkSpeed` | `4.317` | Walking speed, in blocks per second, above which the speed bonus counts. |
| `sprintSpeed` | `0.28` | Least ride speed, in blocks per tick; sprint speed. |
| `cutPerHitMillis` | `1500` | Milliseconds each creature hit takes off the slam cooldown. |
| `floorMillis` | `3000` | Shortest slam cooldown the cuts can leave, in milliseconds. |
| `noKnockbackFromLevel` | `2` | Level from which you take no knockback while sliding. |
| `chargeRefillFromLevel` | `3` | Level from which the ride ends with Skyrunner's air charges full. |
| `maxTargets` | `12` | Most creatures one ride hits. |
| `shoveSpeed` | `0.7` | Sideways speed a hit creature is thrown off the path, in blocks per tick. |
| `shoveLift` | `0.35` | Upward speed a hit creature is thrown with, in blocks per tick. |
| `carryEveryTicks` | `4` | Ticks between speed top-ups for players without the client mod. |
| `airClickPitch` | `45` | Least downward look, in degrees, that counts a click on air as a click on the ground. |

## Architect {#architect .pt-4 .pt-md-0}

Excavation leading Architect makes the **Stonewrought Dredger**. [Swap lead to Architect](/adapt/mutation-abilities/architect#excavation)

[← Previous](/adapt/mutation-abilities/excavation#agility "Fleet Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#axes "Cleaving Dredger")

### Foundation Pour

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foundation Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour.21608dbd5191-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Foundation Pour" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour.df5676e0d015-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Foundation Pour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour-pack.70245d6e1ea7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Foundation Pour, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour-pack.dfa6a8bbb273-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Foundation Pour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour-plain.5f39b18ed602-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Foundation Pour, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/1-foundation-pour-plain.9a92880fba70-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper) and [Chalk Line](/adapt/12-skill-architect#chalk-line-architect-chalk-line).

Hold a block in your off hand when you plant the second stake and the staked ground is dug out and poured full of it. Sneak-right-click with the stakes to pour along a chalk guide.

How to use: Plant the second stake with a block in your off hand, or sneak-right-click with a chalk guide drawn.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `2, 3, 4` | How deep a pour digs and fills, from the first stake's level, at levels 1, 2 and 3. |
| `maxBlocksByLevel` | `256, 768, 1536` | Most blocks one pour lays at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Shovel durability lost per block dug for a pour. |
| `blocksPerTick` | `64` | Blocks dug or poured per tick, before the server-wide cap. |

### Lift Shaft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lift Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft.af7f5c7e3726-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Lift Shaft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft.a787775eff42-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lift Shaft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft-pack.4a7076d41c8f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Lift Shaft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft-pack.93c4083434f4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lift Shaft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft-plain.14919d80f3c4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Lift Shaft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/2-lift-shaft-plain.6720aec5372b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Sink a Landshaper shaft with a block in your off hand and it digs on through stone, lines its walls and links its ends as an elevator. Sneak-right-click the floor of a shaft you dug with the stakes to finish it the same way.

How to use: Sneak-dig with a block in your off hand, or sneak-right-click a shaft floor with the stakes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `16, 32, 64` | Total depth of a sunk shaft at levels 1, 2 and 3, in blocks. |
| `maxExistingHeightByLevel` | `64, 128, 256` | Tallest shaft finished from its floor at levels 1, 2 and 3, in blocks. |
| `floorMargin` | `16` | Blocks kept above the world floor. |
| `minShaftHeight` | `4` | Least height of a shaft finished from its floor, in blocks. |
| `minTrackedDepth` | `4` | Blocks dug in a row before a column counts as a shaft you dug. |
| `journalMillis` | `604800000` | Milliseconds a dug column stays yours. |
| `durabilityPerBlock` | `1` | Tool durability each dug block costs. |
| `sliceBlocks` | `64` | Blocks dug per slice before the pack is checked for room. |
| `pauseCheckTicks` | `20` | Ticks between pack checks while the dig waits for room. |
| `maxPauseTicks` | `1200` | Ticks a dig waits for room before it gives up. |
| `maxAwayBlocks` | `32` | Farthest you may walk from the shaft top while it is dug, in blocks. |

### Room Cut

<div class="adapt-demo">
<video aria-label="First-person demonstration of Room Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut.fd7942244ebb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Room Cut" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut.600eb20c79c5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Room Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut-pack.c228871f1db2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Room Cut, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut-pack.5ef4442efe71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Room Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut-plain.5e21808b3aa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Room Cut, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-architect/3-room-cut-plain.73df8da5e833-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Below ground, sneak-right-click a wall with the stakes to carve a room into it through soil and stone. Hold a block in your off hand to line and light it.

How to use: Sneak-right-click a wall with the stakes below ground, again to cancel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `sideByLevel` | `7, 11, 15` | Width and depth of the room at levels 1, 2 and 3, in blocks. |
| `heightByLevel` | `4, 5, 6` | Height of the room at levels 1, 2 and 3, in blocks. |
| `lightSpacing` | `5` | Blocks between lights on the ceiling. |
| `previewTicks` | `60` | Ticks the outline shows before the room is cut. |
| `maxSkyLightAtFeet` | `0` | Highest sky light at your feet that still counts as below ground. |
| `durabilityPerBlock` | `1` | Tool durability each dug block costs. |
| `sliceBlocks` | `64` | Blocks dug per slice before the pack is checked for room. |
| `pauseCheckTicks` | `20` | Ticks between pack checks while the cut waits for room. |
| `maxPauseTicks` | `1200` | Ticks a cut waits for room before it gives up. |
| `maxAwayBlocks` | `32` | Farthest you may walk from the room while it is cut, in blocks. |
| `refusedOutlineCap` | `24` | Most refused cells outlined for the player. |

## Axes {#axes .pt-4 .pt-md-0}

Excavation leading Axes makes the **Cleaving Dredger**. [Swap lead to Axes](/adapt/mutation-abilities/axes#excavation)

[← Previous](/adapt/mutation-abilities/excavation#architect "Stonewrought Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#blocking "Shielded Dredger")

### Thrown Spade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Thrown Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade.e5aeed18b328-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Thrown Spade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade.f603e7af3c85-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Thrown Spade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade-pack.fe4f219eb84f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Thrown Spade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade-pack.5a8026a3741b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Thrown Spade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade-plain.000021a38844-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Thrown Spade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/1-thrown-spade-plain.45b193e8f3db-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3.

Press the spade key to throw your shovel. It digs out the ground where it lands, strikes what it hits with your axe's damage and returns to you.

How to use: Press the spade key (swap hands) with a shovel in your main hand, not sneaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `16, 24, 32` | Blocks the shovel flies at levels 1, 2 and 3. |
| `faceByLevel` | `2, 3, 3` | Side of the square face dug where the shovel lands, at levels 1, 2 and 3. |
| `depthByLevel` | `1, 1, 2` | Layers of the face dug into the ground at levels 1, 2 and 3. |
| `speed` | `1.6` | Blocks the shovel travels each tick. |
| `returnTicks` | `10` | Ticks the shovel takes to fly back after it lands. |
| `throwDurability` | `1` | Shovel durability each throw costs. |
| `durabilityPerBlock` | `1` | Shovel durability each dug block costs. |
| `spareDurability` | `2` | Durability the shovel keeps after paying for the throw and a full face; a shovel that cannot keep it is not thrown. |
| `minDamage` | `2` | Damage the shovel deals when no axe on the hotbar hits harder. |
| `sunderStacks` | `1` | Sundering Cleave stacks a hit leaves on the creature. |
| `lostAfterMillis` | `4000` | Milliseconds after the flight and return before a throw that never came back no longer blocks the next one. |
| `maxInFlight` | `64` | Most thrown shovels in the air on the server at once. |

### Widowmaker

<div class="adapt-demo">
<video aria-label="First-person demonstration of Widowmaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker.c277316ef3aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Widowmaker" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker.5009537c3ce7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Widowmaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker-pack.0bb74b15c953-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Widowmaker, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker-pack.9167140bcae1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Widowmaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker-plain.4409412ee8de-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Widowmaker, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/2-widowmaker-plain.7238d51e1f24-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 10 s, 8 s, 6 s at levels 1, 2 and 3.

Sneak-right-click the base of a tree with an axe to tear out its roots and drop it the way you face. Mobs under it are crushed and knocked flat, and the logs come to you.

How to use: Sneak and right-click the lowest log of a natural tree with an axe, standing on natural ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `10000, 8000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perLogDamageByLevel` | `1.5, 2, 2.5` | Damage each creature on the line takes per log of the tree, at levels 1, 2 and 3. |
| `maxDamageByLevel` | `12, 18, 24` | Most damage the tree deals to one creature at levels 1, 2 and 3. |
| `maxLogs` | `24` | Most logs a tree counts for its damage and its scan. |
| `lineWidth` | `1.5` | Width of the fall line in blocks for a one block trunk. |
| `wideLineWidth` | `2` | Width of the fall line in blocks for a two by two trunk. |
| `playerDamageCap` | `6` | Most damage a player on the line takes. |
| `knockdownTicks` | `30` | Ticks a creature stays knocked flat: slowed and unable to attack. |
| `mobSlowAmplifier` | `2` | Slowness amplifier on knocked flat creatures; 2 is Slowness III. |
| `playerSlowAmplifier` | `0` | Slowness amplifier on players on the line; 0 is Slowness I. |
| `sunderStacks` | `2` | Sunder stacks each creature on the line takes. |
| `leanTicks` | `8` | Ticks the tree leans and creaks before it falls. |
| `leanDegrees` | `8` | Degrees the tree leans before it falls. |
| `fallTicks` | `12` | Ticks the tree takes to swing down after the lean. |
| `settleTicks` | `6` | Ticks the fallen tree lies before it breaks apart. |
| `rootDepth` | `3` | Most root blocks under the stump that are dug out and filled with dirt. |

### Felling Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Felling Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam.e06fb9e7955f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Felling Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam.94e5b458abb3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Felling Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam-pack.58e36ef8ccfd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Felling Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam-pack.398f557d3a71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Felling Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam-plain.a41498e0fed2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Felling Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-axes/3-felling-slam-plain.9d95414cbf26-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Sneak-right-click the ground with an axe to slam. Your slam runs farther, adds your axe damage, shreds armor and knocks shields down.

How to use: Sneak and right-click the top of a block with an axe, or with a shovel while an axe is on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthBonus` | `3` | Blocks the slam line runs past Landshaper's own length. |
| `sunderStacksByLevel` | `2, 3, 4` | Sundering Cleave stacks each target takes at levels 1, 2 and 3. |
| `axeDurability` | `2` | Axe durability each slam costs. |
| `shieldTicks` | `30` | Ticks a raised shield the slam hits stays down, as an axe hit drops it. |

## Blocking {#blocking .pt-4 .pt-md-0}

Excavation leading Blocking makes the **Shielded Dredger**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#excavation)

[← Previous](/adapt/mutation-abilities/excavation#axes "Cleaving Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#brewing "Distilled Dredger")

### Counter Heave

<div class="adapt-demo">
<video aria-label="First-person demonstration of Counter Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave.83a0d3549aad-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Counter Heave" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave.bd6cb2c08085-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Counter Heave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave-pack.83815a8eb8a4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Counter Heave, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave-pack.b96e058e365e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Counter Heave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave-plain.560f5bf30bbc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Counter Heave, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/1-counter-heave-plain.b7b2027073f6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Hits your shield blocks on natural ground load Braces. A perfect guard, or lowering a full shield, slams the ground at your attacker, harder for each Brace.

How to use: Block with a shield on natural ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `braceCapByLevel` | `3, 4, 5` | Most Braces that can be banked at levels 1, 2 and 3. |
| `damagePerBrace` | `0.4` | Slam damage added per Brace spent, as a share of Landshaper's slam damage. |
| `lengthPerBrace` | `2` | Blocks added to the slam line per Brace spent. |
| `baseLength` | `6` | Length of the slam line with no Braces, in blocks. Match Landshaper's own slam length. |
| `staggerMillis` | `1500` | Milliseconds a full bank staggers what the slam hits. |
| `decayMillis` | `4000` | Milliseconds without a blocked hit before a Brace is lost. |
| `shieldDurability` | `4` | Durability the shield pays for each slam. |

### Rampart

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart.36f8e293f149-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rampart" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart.22ac4a2bbfcd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rampart, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart-pack.384277c1c143-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rampart, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart-pack.763858036bf1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rampart, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart-plain.51b54daf6039-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rampart, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/2-rampart-plain.b533d18f7072-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall) and [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

On natural ground, Living Wall rises as an earth rampart that heaves aside whatever stood in it.

How to use: Plant your shield with Living Wall on natural ground.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `5, 7, 9` | Rampart width in blocks at levels 1, 2 and 3. |
| `heightByLevel` | `2, 3, 3` | Rampart height in blocks at levels 1, 2 and 3. |
| `slitAtLevel` | `3` | Level from which the middle column keeps a firing slit. |
| `slitHeight` | `1` | Height above the ground of the firing slit, in blocks. |
| `distance` | `2` | Blocks in front of you the rampart rises. |
| `lifeMillisByLevel` | `30000, 45000, 60000` | Milliseconds the rampart stands at levels 1, 2 and 3. |
| `fallShare` | `0.5` | Share of cells that must be broken out before the rest fall. |
| `push` | `0.6` | Horizontal speed the heave throws creatures with. |
| `lift` | `0.3` | Upward speed the heave adds. |
| `slowTicks` | `40` | Ticks of Slowness the heave leaves. |
| `slowAmplifier` | `1` | Slowness level the heave leaves, counted from 0. |

### Dug In

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dug In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in.0fa20b1533ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dug In" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in.47b6448a9313-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dug In, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in-pack.d3c0778b49ca-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dug In, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in-pack.418ecf2f9dd7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dug In, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in-plain.a40ce90c3549-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dug In, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-blocking/3-dug-in-plain.8970f01fa040-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After you dig with a shovel, your off-hand shield blocks shots from any side and one melee hit for a moment.

How to use: Dig natural soft ground with a shovel and a shield in your off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `2000, 3000, 4000` | Milliseconds after each dig that the shield guards from every side at levels 1, 2 and 3. |

## Brewing {#brewing .pt-4 .pt-md-0}

Excavation leading Brewing makes the **Distilled Dredger**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#excavation)

[← Previous](/adapt/mutation-abilities/excavation#blocking "Shielded Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#chronos "Timeless Dredger")

### Laced Slam

<div class="adapt-demo">
<video aria-label="First-person demonstration of Laced Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam.9102b2c5301e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Laced Slam" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam.712a0da7ec29-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Laced Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam-pack.ce187d3c9102-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Laced Slam, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam-pack.b0f5d6f8539a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Laced Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam-plain.2e757244fdf8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Laced Slam, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/1-laced-slam-plain.fb9bbd4c812a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Your slam carries the potion you hold to everything it hits and leaves a lingering strip. Each slam spends a quarter of the potion.

How to use: Slam with Landshaper or Earth Mover while Brewing Fuel can draw a potion: off hand, bandolier, or hotbar with a shield or clock in the off hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durationShareByLevel` | `1, 1.25, 1.5` | Share of the potion's duration a slam target gets at levels 1, 2 and 3. |
| `lingerSecondsByLevel` | `3, 4, 5` | Seconds the slam line lingers at levels 1, 2 and 3. |
| `lingerShare` | `0.25` | Share of a slam target's dose the strip gives each second. |
| `stripHeight` | `1.5` | Blocks above or below the slam line the strip reaches. |

### Steeped Spoil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Steeped Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil.16c5025b7e8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Steeped Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil.61396cb72603-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Steeped Spoil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil-pack.43330df07315-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Steeped Spoil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil-pack.dc1ebf16ee1f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Steeped Spoil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil-plain.efc21d14a07b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Steeped Spoil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/2-steeped-spoil-plain.ab87251fa48d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Each swing that digs natural ground stretches your potion effects, and while you keep digging they are one level stronger.

How to use: Dig natural soft ground with a shovel while a drunk or splashed beneficial potion is on you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `secondsPerSwingByLevel` | `2, 3, 4` | Seconds each counted swing adds to every beneficial potion effect at levels 1, 2 and 3. |
| `capMultiplierByLevel` | `2, 3, 4` | Longest total an application may last, as a multiple of its brewed duration, at levels 1, 2 and 3. |
| `digWindowMillis` | `3000` | Milliseconds after the last counted swing the effects stay one level higher. |
| `stepCaps` | `haste = 2, jump_boost = 2, regeneration = 1, resistance = 1, speed = 2, strength = 2` | Highest amplifier the step reaches per effect, by effect name; Haste III is 2. |
| `defaultStepCap` | `1` | Highest amplifier the step reaches for an effect not in the list; level II is 1. |

### Vitriol

<div class="adapt-demo">
<video aria-label="First-person demonstration of Vitriol" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/3-vitriol.23a9fe1fd357-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Vitriol, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/3-vitriol-pack.01fea18019c7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Vitriol, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-brewing/3-vitriol-plain.4d9f73602694-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Press the spade key with a harmful potion ready to spend a quarter of it: for a while your shovel cuts natural stone like soil and leaves ores standing.

How to use: Press the spade key (swap hands) with a shovel in your main hand, not sneaking, and a harmful potion in your bandolier, off hand or hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `30000, 45000, 60000` | Milliseconds the shovel cuts rock at levels 1, 2 and 3. |
| `dissolvable` | `"stone", "deepslate", "andesite", "diorite", "granite", "tuff", "calcite", "sandstone"` | Blocks the shovel treats as soft ground during the window. |
| `clingFromLevel` | `3` | Level from which the brew clings to the dissolved face. |
| `clingMillis` | `5000` | Milliseconds the brew clings to each dissolved block. |
| `clingShare` | `0.25` | Share of the brew's duration a mob touching the face gets. |
| `clingReach` | `1.2` | Blocks from a dissolved block's centre a mob counts as touching it. |
| `maxClingCells` | `64` | Most dissolved blocks the brew clings to at once. |
| `clingCheckTicks` | `10` | Ticks between checks of the clinging face. |
| `clingDoseGapTicks` | `20` | Ticks before the same mob can be dosed by the face again. |

## Chronos {#chronos .pt-4 .pt-md-0}

Excavation leading Chronos makes the **Timeless Dredger**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#excavation)

[← Previous](/adapt/mutation-abilities/excavation#brewing "Distilled Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#crafting "Forged Dredger")

### Echo Dig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Echo Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig.6287d3f8aa4f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Echo Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig.79bd673e0632-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Echo Dig, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig-pack.7838f2acbfcd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Echo Dig, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig-pack.221b38122943-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Echo Dig, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig-plain.9e4350a4b63e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Echo Dig, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/1-echo-dig-plain.ced064f569ca-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Each face you dig is dug again a moment later, one block deeper. Soft ground only, and sand and gravel above it hang until the last echo is done.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `echoesByLevel` | `1, 2, 3` | Echoes after each dig at levels 1, 2 and 3. |
| `echoDelayTicks` | `10` | Ticks between a dig and each echo of it. |
| `holdGraceTicks` | `10` | Ticks sand and gravel stay held after the last echo. |
| `columnHeight` | `8` | Blocks up each column above and beside a dig that are held. |
| `durabilityPerBlock` | `1` | Shovel durability each echoed block costs. |
| `blocksPerTick` | `9` | Echoed blocks broken per tick. |
| `faceWaitTicks` | `8` | Ticks to wait for Landshaper's face report before a lone block is echoed. |

### Still Earth

<div class="adapt-demo">
<video aria-label="First-person demonstration of Still Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth.7893cfab8364-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Still Earth" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth.0973349412b8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Still Earth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth-pack.25ae98d764d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Still Earth, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth-pack.701af0f55e96-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Still Earth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth-plain.3a9f6a028dde-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Still Earth, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/2-still-earth-plain.ba525abbcd04-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Creatures your slam hits freeze in place, and shots crossing the line hang in the air.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `freezeMillisByLevel` | `1500, 2000, 2500` | Freeze length at levels 1, 2 and 3, in milliseconds. |
| `bossShare` | `0.5` | Share of the freeze a boss gets. |
| `playerSlowTicks` | `20` | Slowness a hit player gets, in ticks. |
| `playerSlowAmplifier` | `2` | Slowness amplifier a hit player gets. |
| `slownessAmplifier` | `6` | Slowness amplifier of the stop where ticks cannot be stopped outright. |

### Deep Time

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Time" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/3-deep-time.79766ee95764-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Time, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/3-deep-time-pack.d45feced5a1b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Time, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-chronos/3-deep-time-plain.f2273dc78a5f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Digging natural ground recharges Second Chance and Frozen Moment and fills your time bottles.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `swingsPerStepByLevel` | `16, 12, 8` | Counted swings per step at levels 1, 2 and 3. |
| `stepMillis` | `1000` | Milliseconds one step takes off Second Chance and Frozen Moment. |
| `rechargeCapSecondsByLevel` | `15, 20, 30` | Most seconds off each recharge per minute at levels 1, 2 and 3. |
| `bottleSecondsPerStep` | `10` | Seconds one step adds to a carried time bottle. |
| `bottleCapSecondsByLevel` | `120, 180, 240` | Most bottle seconds added per hour at levels 1, 2 and 3. |
| `bottleCapacitySeconds` | `900` | Seconds one bottle can hold. |
| `meterMillis` | `3000` | Milliseconds the swing meter stays on the HUD after a swing. |
| `cueTicks` | `12` | Ticks the step cue lasts. |

## Crafting {#crafting .pt-4 .pt-md-0}

Excavation leading Crafting makes the **Forged Dredger**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#excavation)

[← Previous](/adapt/mutation-abilities/excavation#chronos "Timeless Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#discovery "Wayfaring Dredger")

### Field Kiln

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Kiln" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln.fed2c8bcc131-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Kiln" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln.b092e31f974a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Kiln, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln-pack.7b354db9eeed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Kiln, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln-pack.ef925feb76d5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Kiln, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln-plain.13baac1f444d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Kiln, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/1-field-kiln-plain.baffc96d2c94-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Press the spade key to light your shovel's kiln: sand, clay and concrete powder you dig drop smelted or set. Smelting burns fuel from your inventory.

How to use: Press the spade key (swap hands) with a shovel in your main hand, not sneaking.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `conversions` | `"*_concrete_powder>*_concrete@1@false", "sand>glass@1@true", "red_sand>glass@1@true", "clay>terracotta@2@true", "clay_ball>brick@2@true"` | What the kiln fires as input&gt;output@level@fuel entries; a * stands for any dye colour and carries over. |
| `fuelItems` | `"coal=8", "charcoal=8", "coal_block=80", "blaze_rod=12", "dried_kelp_block=20"` | Items one fuel fires at the furnace rate, as item=count entries, tried in order. |
| `coalItems` | `8` | Items one coal fires at the furnace rate, the scale fuelItems and itemsPerCoalByLevel are measured against. |
| `itemsPerCoalByLevel` | `8, 8, 16` | Items one coal fires at levels 1, 2 and 3. |

### Spoil Satchel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spoil Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel.beed10297971-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spoil Satchel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel.9b77cfb67a8f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spoil Satchel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel-pack.363c0a4244c5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spoil Satchel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel-pack.e326cd449038-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spoil Satchel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel-plain.7e026964a9bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spoil Satchel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/2-spoil-satchel-plain.8e3b5041add8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Soil you dig goes into a satchel instead of your inventory. Placing those blocks refills from it. Sneak and press the spade key to open it.

How to use: Sneak and press the spade key (swap hands) with a shovel in your main hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `capacityByLevel` | `4096, 8192, 16384` | Items the satchel holds at levels 1, 2 and 3. |
| `refillTo` | `64` | Size a placed stack is topped back up to from the satchel. |

### Buried Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge.0c8a8d4cf6c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Buried Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge.154aa9f6ba70-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Buried Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge-pack.6d440d6d7250-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Buried Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge-pack.305ff0a00082-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Buried Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge-plain.a8c394970c81-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Buried Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-crafting/3-buried-charge-plain.66ce85a9d5e5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s.

Sneak-right-click soft ground with a shovel to bury a charge pressed from 16 satchel spoil. The first hostile mob to step on it is thrown up by the ground.

How to use: Sneak-right-click natural dirt, grass, sand, gravel, clay or mud with a shovel while the satchel holds 16 spoil.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 4000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `spoilPerCharge` | `16` | Spoil a charge presses from the satchel. |
| `maxArmedByLevel` | `2, 3, 4` | Most charges armed at once at levels 1, 2 and 3. |
| `radiusByLevel` | `2, 2.5, 3` | Burst radius in blocks at levels 1, 2 and 3. |
| `damageByLevel` | `8, 11, 14` | Burst damage at levels 1, 2 and 3 with an iron shovel; other shovels scale it as Earth Mover does. |
| `referenceShovelDamage` | `4.5` | Shovel damage the damage values are measured against, an iron shovel's. |
| `lifeMillis` | `600000` | Milliseconds a charge stays armed. |
| `ownerRange` | `48` | Blocks from a charge its owner must stay within. |
| `disarmRefund` | `0.5` | Share of a charge's spoil given back when it disarms from distance or logout. |
| `checkTicks` | `5` | Ticks between checks of a charge. |
| `delayTicks` | `5` | Ticks between a mob stepping on a charge and the burst. |
| `chainTicks` | `6` | Ticks between one burst and the next charge it sets off. |
| `idleTicks` | `20` | Ticks between the loose-soil puffs an armed charge gives off. |
| `liftVelocity` | `0.75` | Upward speed a burst gives a mob, about three blocks of rise. |
| `outwardVelocity` | `0.5` | Sideways speed a burst gives a mob, away from the cell. |
| `slowTicks` | `60` | Ticks of Slowness a burst leaves on a mob. |
| `slowAmplifier` | `1` | Slowness amplifier a burst leaves on a mob, 1 being Slowness II. |

## Discovery {#discovery .pt-4 .pt-md-0}

Excavation leading Discovery makes the **Wayfaring Dredger**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#excavation)

[← Previous](/adapt/mutation-abilities/excavation#crafting "Forged Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#enchanting "Runic Dredger")

### Dig Site

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dig Site" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site.cd261896e8bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dig Site" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site.15acbe8ede2f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dig Site, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site-pack.a2c29826896c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dig Site, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site-pack.d074905023ad-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dig Site, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site-plain.8ff1915728e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dig Site, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/1-dig-site-plain.116ca0a9aa1d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging dirt, grass, sand or gravel with a shovel near a structure can turn up treasure such as flint, a pottery sherd or an emerald.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 16, 32` | Blocks from a structure a dig still counts at levels 1, 2 and 3. |
| `suspiciousChance` | `0.25` | Chance a suspicious block would turn up a reward, before the level share. |
| `shareByLevel` | `0.2, 0.35, 0.5` | Share of that chance a dig gets at levels 1, 2 and 3. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted rewards formatted as MATERIAL:weight:min:max. |

### Fossil Find

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fossil Find" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/2-fossil-find.efe4febd4be5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fossil Find, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/2-fossil-find-pack.ee5ed4bfe5fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fossil Find, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/2-fossil-find-plain.d6342ec87d42-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: digging dirt, grass, sand, gravel, mud or clay with a shovel can turn up a fossil: a skeleton skull, a bone block or a pottery sherd.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.04, 0.08, 0.12` | Chance a soft-ground dig turns up a fossil at levels 1, 2 and 3. |
| `fossils` | `"skeleton_skull", "bone_block", "skull_pottery_sherd", "archer_pottery_sherd", "prize_pottery_sherd", "danger_pottery_sherd"` | Fossils a find can be. |

### Survey Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Survey Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/3-survey-burrow.f332d783b9ff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Survey Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/3-survey-burrow-pack.730126325fae-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Survey Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-discovery/3-survey-burrow-plain.fdd97f41dc3f-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 20 s, 15 s, 10 s at levels 1, 2 and 3.

Sneak and dig soft ground with a shovel near a structure to sink a Landshaper shaft, and the shaft carries on from its floor as a sloping tunnel toward the structure. The tunnel cuts only soft ground and stops at the first other block.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 15000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `10, 16, 24` | Length of the sloping tunnel at levels 1, 2 and 3, in blocks. |
| `chunkRadius` | `3` | Chunks around the shaft searched for structures. |
| `safeFloorMargin` | `16` | Blocks above the world floor the tunnel never cuts below. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Excavation leading Enchanting makes the **Runic Dredger**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#excavation)

[← Previous](/adapt/mutation-abilities/excavation#discovery "Wayfaring Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#golemancy "Clockwork Dredger")

### Buried Library

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library.2e426614dcec-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Buried Library" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library.10816a9e6dc2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Buried Library, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library-pack.34eebac9d44f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Buried Library, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library-pack.a9645614b499-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Buried Library, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library-plain.974c0aac9e7d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Buried Library, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/1-buried-library-plain.1ad4a37160be-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Uncover enchanted books in loose soil, twice as often in water or rain. Higher ranks can roll stronger books, up to the natural limit of each enchantment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bookChance` | `0.01` | Chance a loose soft-ground dig turns up a book. |
| `maxBookLevelByLevel` | `2, 3, 4` | Highest enchantment level a found book can carry at levels 1, 2 and 3. |
| `enchantments` | `"efficiency", "unbreaking", "fortune", "protection", "sharpness", "power", "feather_falling", "respiration"` | Enchantments a found book can carry. |

### Enchanted Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/2-enchanted-clods.cab6cd99de62-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Enchanted Clods, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/2-enchanted-clods-pack.35f34abe8fec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Enchanted Clods, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/2-enchanted-clods-plain.e9fe82626c2a-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: clods from Clod Hurler (blocks your shovel digs and flings at a hostile mob in sight) deal extra damage for each Efficiency level on the shovel in your hand when they hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `damagePerLevelByLevel` | `0.5, 0.75, 1` | Damage added per Efficiency level on the shovel at levels 1, 2 and 3. |

### Buried Curse

<div class="adapt-demo">
<video aria-label="First-person demonstration of Buried Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/3-buried-curse.aa796bf3c0fd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Buried Curse" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/3-buried-curse.00c2d15c0394-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Buried Curse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/3-buried-curse-pack.743ad689d96f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Buried Curse, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/3-buried-curse-pack.a6baf896ef73-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Buried Curse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/3-buried-curse-plain.f28d9d447393-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Buried Curse, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-enchanting/3-buried-curse-plain.991ab735da5f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Grave soil you dig draws your curses down into it. After enough digs, the curses on an item you wear or carry are buried for good.

How to use: Dig dirt, grass, podzol or mycelium with a shovel while wearing or carrying a cursed item.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `digsPerCleanseByLevel` | `24, 14, 7` | Grave-soil digs per cleansed item at levels 1, 2 and 3. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Excavation leading Golemancy makes the **Clockwork Dredger**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#excavation)

[← Previous](/adapt/mutation-abilities/excavation#enchanting "Runic Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#herbalism "Verdant Dredger")

### Earthwork Crew

<div class="adapt-demo">
<video aria-label="First-person demonstration of Earthwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew.293f44abfab6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Earthwork Crew" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew.42da7e93e469-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Earthwork Crew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew-pack.37e47ab3535e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Earthwork Crew, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew-pack.f0fd82cd002d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Earthwork Crew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew-plain.fcf4fb901e88-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Earthwork Crew, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/1-earthwork-crew-plain.0be749f547a2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Right-click your golem with Grading Stakes to hand it the staked area. Breaker and Gatherer golems level it for you and store the spoil in their chest.

How to use: Right-click your Breaker or Gatherer golem with Grading Stakes that hold a staked area.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `crewByLevel` | `1, 2, 3` | Golems of yours that may work plans at once at levels 1, 2 and 3. |
| `blocksPerSecondByLevel` | `4, 6, 8` | Blocks each golem cuts or fills per second at levels 1, 2 and 3. |
| `sideByLevel` | `16, 24, 32` | Side of the largest square a golem works at levels 1, 2 and 3. |
| `depth` | `8` | Blocks above and below the plane a golem digs or fills. |
| `rangeBlocks` | `128` | Blocks from the plan's centre you may be while the crew works. |
| `secondsPerStep` | `0.25` | Seconds between golem job steps; keep it at the golem runtime step of 5 ticks. |
| `columnsPerStep` | `48` | Columns of the plan a golem looks at in one step. |
| `recheckSteps` | `8` | Steps between looks while the crew waits on a full or empty chest. |
| `outlineSteps` | `20` | Steps between redraws of the plan outline for you. |
| `outlineTicks` | `120` | Ticks each outline draw lasts. |
| `cueEverySteps` | `2` | Steps between golem dig cues. |
| `staleMillis` | `5000` | Milliseconds without a step before a golem stops counting toward the crew. |
| `fillMaterials` | `"dirt", "coarse_dirt", "sand", "gravel"` | Blocks a golem fills holes with, tried in order, taken from its home chest. |

### Pitch to the Guard

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pitch to the Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard.a27b5226beb2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pitch to the Guard" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard.2fa757cd7f01-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pitch to the Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard-pack.834c634f2609-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pitch to the Guard, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard-pack.01c65a7fb1c0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pitch to the Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard-plain.0e7104e79254-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pitch to the Guard, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/2-pitch-to-the-guard-plain.15a354a35f7d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Creatures your slam hits are thrown to your nearest guardian golem, which strikes each one.

How to use: Slam with Landshaper or the Earth Mover wave while a Guardian golem of yours is in range.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rangeByLevel` | `12, 16, 24` | Blocks to your Guardian golem it must be within at levels 1, 2 and 3. |
| `strikeByLevel` | `1.5, 1.75, 2` | Golem strike as a multiple of its attack at levels 1, 2 and 3. |
| `maxThrowSpeed` | `1.2` | Fastest throw toward the golem. |
| `speedPerRoot` | `0.25` | Throw speed per square root of the distance to the golem. |
| `lift` | `0.4` | Upward speed of the throw. |
| `strikeTicks` | `20` | Ticks after the throw the golem strikes when landings cannot be read, about when the mob lands. |
| `strikeReach` | `4` | Blocks from the golem a landed mob must be for the strike. |
| `fallbackAttack` | `7` | Attack damage used for a golem that reports none. |
| `hurryBonus` | `0.25` | Extra movement speed your golems in range gain, as a share of their speed. |
| `hurryTicks` | `100` | Ticks the speed boost lasts. |

### Clay Sentinel

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clay Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel.3ea83806a843-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clay Sentinel" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel.52989be6fc95-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clay Sentinel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel-pack.3b6c9f83ec4e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clay Sentinel, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel-pack.5d7eb6092207-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clay Sentinel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel-plain.392968847b68-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clay Sentinel, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-golemancy/3-clay-sentinel-plain.3543ae199b93-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 90 s, 75 s, 1 min at levels 1, 2 and 3, counted from when it ends.

Press the spade key to raise a clay golem from 32 soil. It guards you for a while, then crumbles.

How to use: Press the spade key with a shovel in hand.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `90000, 75000, 60000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthByLevel` | `40, 60, 80` | Sentinel health at levels 1, 2 and 3. |
| `attackByLevel` | `7, 10, 13` | Sentinel attack damage at levels 1, 2 and 3. |
| `durationMillisByLevel` | `60000, 90000, 120000` | How long it stands at levels 1, 2 and 3, in milliseconds. |
| `soilCost` | `32` | Soil spent to raise it. |
| `spawnSide` | `1.5` | Blocks to your side it rises. |
| `slowTicks` | `40` | Ticks its hits slow for. |
| `slowAmplifier` | `1` | Slowness amplifier of its hits. |
| `riseTicks` | `14` | Ticks the rising effect takes. |
| `watchTicks` | `10` | Ticks between checks for the sentinel having crumbled. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Excavation leading Herbalism makes the **Verdant Dredger**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#excavation)

[← Previous](/adapt/mutation-abilities/excavation#golemancy "Clockwork Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#hunter "Feral Dredger")

### Furrow Digger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Furrow Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/1-furrow-digger.971dcc050058-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Furrow Digger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/1-furrow-digger-pack.3aa634699e7e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Furrow Digger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/1-furrow-digger-plain.bb06456959c1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: digging dirt or grass with a shovel turns the dirt under the dug block into farmland, a few blocks per swing. From level 2 each one is planted with seeds, a carrot or a potato from your inventory, and at level 3 the farmland starts watered.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `3, 6, 9` | Cells tilled per swing at levels 1, 2 and 3. |
| `seedLevel` | `2` | Level from which tilled cells are planted from your inventory. |
| `wetLevel` | `3` | Level from which the farmland starts watered. |

### Sifted Seeds

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sifted Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds.52b2ce8487fa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sifted Seeds" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds.7a4914348018-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sifted Seeds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds-pack.c7cbb0522e1c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sifted Seeds, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds-pack.d0db4a522b59-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sifted Seeds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds-plain.41723cc7a1c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sifted Seeds, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/2-sifted-seeds-plain.47a1bd40880d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: digging dirt or grass with a shovel can turn up wheat, beetroot, pumpkin or melon seeds, or an oak or birch sapling.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `luckChance` | `0.1` | Herbalist's Luck chance a dig rolls against, before the level share. |
| `shareByLevel` | `0.75, 1, 1.5` | Share of that chance at levels 1, 2 and 3. |
| `finds` | `"wheat_seeds", "beetroot_seeds", "pumpkin_seeds", "melon_seeds", "oak_sapling", "birch_sapling"` | Seeds and saplings a find can be. |

### Mud Planter

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Planter" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/3-mud-planter.8cbfb8f575e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mud Planter, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/3-mud-planter-pack.97009890fe51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mud Planter, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-herbalism/3-mud-planter-plain.e985ee797466-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: digging mud or clay with a shovel can turn up sugar cane, kelp or a lily pad.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `mudlarkChance` | `0.25` | Mudlark's bonus roll chance on a mud or clay dig. |
| `shareByLevel` | `0.4, 0.6, 0.9` | Share of those rolls that turn up a plant at levels 1, 2 and 3. |
| `plants` | `"sugar_cane", "kelp", "lily_pad"` | Plants a find can be. |

## Hunter {#hunter .pt-4 .pt-md-0}

Excavation leading Hunter makes the **Feral Dredger**. [Swap lead to Hunter](/adapt/mutation-abilities/hunter#excavation)

[← Previous](/adapt/mutation-abilities/excavation#herbalism "Verdant Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#kinetics "Kinetic Dredger")

### Pit Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pit Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare.7b3353eced0b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pit Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare.72e36a3e185d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pit Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare-pack.e0d3c613d138-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pit Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare-pack.e614d3644f76-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pit Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare-plain.94feb865889d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pit Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/1-pit-snare-plain.4e11bdeea481-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Dig soft ground with a shovel while a hostile mob is nearby to leave a pit in the hole for a while. The first hostile mob to step into it is rooted (stopped in place) for a moment and glows for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `holdTicksByLevel` | `50, 80, 120` | Ticks a caught hostile is held at levels 1, 2 and 3. |
| `pitsByLevel` | `2, 4, 6` | Most open pits at once at levels 1, 2 and 3. |
| `hostileRadius` | `12` | Blocks around you a hostile must be within for a dig to make a pit. |
| `pitTicks` | `1200` | Ticks a pit stays open before it closes unsprung. |
| `checkTicks` | `5` | Ticks between checks of a pit's cell. |
| `trailTicks` | `200` | Ticks the caught hostile glows as its blood trail. |

### Ground Listener

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ground Listener" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/2-ground-listener.2faec1a849a6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ground Listener, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/2-ground-listener-pack.37fc6bc45646-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ground Listener, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/2-ground-listener-plain.c8d448ad41b8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 3 s.

Passive: digging soft ground with a shovel makes hostile mobs near you that are out of your line of sight glow through walls for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 3000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | Blocks around you searched at levels 1, 2 and 3. |
| `glowTicks` | `40` | Ticks a heard mob stays outlined. |
| `maxMarks` | `12` | Most mobs one listen outlines. |

### Mud Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/3-mud-clod.895048a5e47b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mud Clod, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/3-mud-clod-pack.53a14c1a21b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mud Clod, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-hunter/3-mud-clod-plain.00acbc0d94e9-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Clod Hurler](/adapt/20-skill-excavation#clod-hurler-excavation-clod-hurler).

Wet clods from Clod Hurler stick to what they hit, slowing it and giving you Predator Focus stacks your next melee hit on it spends. Mud and clay are wet, and so is ground dug beside water or thrown while you stand in water or rain.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowTicksByLevel` | `30, 50, 70` | Slowness from a wet clod at levels 1, 2 and 3, in ticks. |
| `slowAmplifier` | `1` | Slowness amplifier of the sticking clod. |
| `stacksByLevel` | `1, 2, 3` | Predator Focus stacks a clod puts on its target at levels 1, 2 and 3. |
| `focusPerStack` | `0.15` | Extra melee damage share per stack spent. |
| `focusMillis` | `6000` | Milliseconds the stacks wait for your melee hit. |
| `wetDigMillis` | `3000` | Milliseconds a dig of ground water touched keeps its clod wet. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Excavation leading Kinetics makes the **Kinetic Dredger**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#excavation)

[← Previous](/adapt/mutation-abilities/excavation#hunter "Feral Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#nether "Infernal Dredger")

### Heavy Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Heavy Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing.dda10df726ac-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Heavy Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing.ec2e4cd302d5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Heavy Landing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing-pack.b7ae34a352aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Heavy Landing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing-pack.d23361e52d28-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Heavy Landing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing-plain.1b2ee47311b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Heavy Landing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/1-heavy-landing-plain.698bc90ae4a2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam, and each one takes extra fall damage when it lands, as if it fell from higher up. From level 2 its landing also throws the hostile mobs around it outward.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fallMultiplierByLevel` | `1.5, 1.75, 2.25` | Fall damage multiplier on launched mobs at levels 1, 2 and 3. |
| `burstLevel` | `2` | Level from which a launched mob's landing throws the mobs around it. |
| `burstRadius` | `3` | Blocks around the landing the burst reaches. |
| `burstForce` | `0.7` | Outward speed of the burst. |
| `burstLift` | `0.35` | Upward speed of the burst. |
| `minimumFallBlocks` | `4` | Fall height in blocks a launched mob counts at least, so a low arc still lands hard. |
| `fallWindowMillis` | `4000` | Milliseconds after the launch a fall still counts as the heavy landing. |

### Titan Digger

<div class="adapt-demo">
<video aria-label="First-person demonstration of Titan Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/2-titan-digger.ef80159f686b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Titan Digger" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/2-titan-digger.1a92b288756a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Titan Digger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/2-titan-digger-pack.203b0b7ff102-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Titan Digger, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/2-titan-digger-pack.b9446c81aed7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Titan Digger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/2-titan-digger-plain.c28f1cabdfed-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Titan Digger, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/2-titan-digger-plain.4b19ca52b9b3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: while you are in Titan form (sneak and press swap hands while looking up), each soft block you dig with a shovel also breaks the blocks around it in the face you dig into. At level 3 it takes the face behind it too. Each extra block costs shovel durability.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cellsByLevel` | `5, 7, 8` | Cells around the dug block taken in Titan form at levels 1, 2 and 3. |
| `deeperLevel` | `3` | Level from which the dig also takes the face one row deeper. |
| `durabilityPerBlock` | `1` | Shovel durability spent per extra block. |

### Dive Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dive Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow.84d462420008-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dive Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow.b02864b8c340-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dive Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow-pack.6449e0200fa4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dive Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow-pack.bd3502d471fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dive Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow-plain.3312d3d0c72b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dive Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-kinetics/3-dive-burrow-plain.34ffe6d3254f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 18 s, 13 s, 8 s at levels 1, 2 and 3.

Passive: when you fall from high up onto soft ground such as dirt, sand or gravel, the ground under you is dug out a few blocks deep and you take no fall damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `18000, 13000, 8000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `depthByLevel` | `2, 3, 4` | Blocks the landing digs down at levels 1, 2 and 3. |
| `minFallBlocks` | `8` | Least fall height in blocks that counts as a dive. |

## Nether {#nether .pt-4 .pt-md-0}

Excavation leading Nether makes the **Infernal Dredger**. [Swap lead to Nether](/adapt/mutation-abilities/nether#excavation)

[← Previous](/adapt/mutation-abilities/excavation#kinetics "Kinetic Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#pickaxes "Deep Dredger")

### Burning Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Burning Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/1-burning-clods.ae7455de392c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Burning Clods, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/1-burning-clods-pack.7d4402fa4c6b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Burning Clods, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/1-burning-clods-plain.5e27d9df7a29-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Clod Hurler](/adapt/20-skill-excavation#clod-hurler-excavation-clod-hurler).

Crouch to throw a burning clod that weakens the monster it hits. Soul sand and soul soil always burn.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `weaknessTicksByLevel` | `80, 120, 160` | Duration of Weakness on struck monsters in ticks. |
| `fireTicksByLevel` | `40, 60, 80` | Fire on the hit mob at levels 1, 2 and 3, in ticks. |

### Soul Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soul Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/2-soul-burrow.f3314e8f1b60-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soul Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/2-soul-burrow-pack.8d433eed251e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soul Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/2-soul-burrow-plain.7fbfee5231aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and dig soul sand or soul soil with a shovel to sink a Landshaper shaft. For a few seconds after, while you stay in the shaft, fire does not hurt you and ghasts cannot target you. Lava still hurts you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lastsMillisByLevel` | `12000, 24000, 45000` | Milliseconds the soul shaft hides you at levels 1, 2 and 3. |

### Ashen Landing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ashen Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing.4f974c5e0deb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ashen Landing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing.930ad43314d7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ashen Landing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing-pack.62dafeab06ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ashen Landing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing-pack.14455e3e9a1d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ashen Landing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing-plain.ac9bac4f1096-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ashen Landing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-nether/3-ashen-landing-plain.726b523a33d6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Nether terrain cushions your falls and reduces damage from walking on magma. At rank III both hits are harmless.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cutByLevel` | `0.5, 0.75, 1` | Share of fall and hot floor damage prevented on Nether ground at levels 1, 2 and 3. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Excavation leading Pickaxes makes the **Deep Dredger**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#excavation)

[← Previous](/adapt/mutation-abilities/excavation#nether "Infernal Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#ranged "Far-Sighted Dredger")

### Mixed Face

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mixed Face" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/1-mixed-face.b753621485a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mixed Face, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/1-mixed-face-pack.5616f26f5ae6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mixed Face, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/1-mixed-face-plain.007269885cba-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when you mine stone with a pickaxe (Earthshaker) or dig soft ground with a shovel (Landshaper), the rest of the 3 by 3 face around the block breaks too, stone and soft ground alike, each with the right tool from your hotbar. Each level reaches one face deeper, and each block costs its tool durability.

| Key | Default | What it does |
|---|---|---|
| `depthLevelOffset` | `0` | Levels subtracted from the level to get the face depth; at 0 the depth equals the level. |
| `durabilityPerBlock` | `1` | Extra durability each tool loses per block it breaks for the face. |
| `blocksPerTick` | `8` | Face blocks broken per tick, before the server-wide cap. |
| `delayTicks` | `2` | Ticks after the swing before the rest of the face breaks, once the upgrade has bored or dug. |
| `cooldownMillis` | `0` | Cooldown after a face is cleared, in milliseconds. |

### Deep Ping

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Ping" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/2-deep-ping.560f4d418ecb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deep Ping" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/2-deep-ping.e29bbc7d5b9a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Ping, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/2-deep-ping-pack.544fe87274d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Deep Ping, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/2-deep-ping-pack.5d1023da7559-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Ping, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/2-deep-ping-plain.cdb4941fa9cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Deep Ping, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/2-deep-ping-plain.75b2cce82e5f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2.5 s, 2 s, 1.5 s at levels 1, 2 and 3.

Passive: digging soft ground with a shovel outlines the nearest ores around the dug block through the ground, colored by ore type and seen only by you, for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2500, 2000, 1500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `baseRange` | `0` | Ping range in blocks before the level bonus. |
| `extraRangeByLevel` | `6, 8, 10` | Blocks of range at levels 1, 2 and 3; the sweep caps at 8. |
| `maxMarks` | `8` | Most ores one ping outlines. |
| `pulses` | `3` | Seconds the outline stays up. |

### Deep Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deep Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/3-deep-burrow.dd6f77c006ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deep Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/3-deep-burrow-pack.0964e15cae23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deep Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-pickaxe/3-deep-burrow-plain.2f9ca154a950-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Sneak and dig soft ground with a shovel to sink a Landshaper shaft, and when it reaches stone the pickaxe in your hotbar digs on a few blocks deeper. Each block costs that pickaxe durability, and it stops above lava or a drop.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stoneByLevel` | `4, 8, 12` | Most stone blocks a shaft cuts past its soft ground at levels 1, 2 and 3. |
| `durabilityPerBlock` | `1` | Pickaxe durability spent per stone block. |
| `safeFloorMargin` | `16` | Blocks above the world floor the shaft never cuts below. |

## Ranged {#ranged .pt-4 .pt-md-0}

Excavation leading Ranged makes the **Far-Sighted Dredger**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#excavation)

[← Previous](/adapt/mutation-abilities/excavation#pickaxes "Deep Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#rift "Rifted Dredger")

### Loaded Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Loaded Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/1-loaded-clods.34baf8a7a7a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Loaded Clods, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/1-loaded-clods-pack.6d207e37f22d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Loaded Clods, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/1-loaded-clods-plain.5d2aa5291cc6-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) deal bonus damage. From level 2 they also give the mob Slowness for a moment, and at level 3 a share of the hit ricochets to the nearest other hostile mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `forceBonus` | `0.25` | Extra damage share every loaded clod deals. |
| `pinTicks` | `40` | Ticks of slowness a clod pins its target with from level 2. |
| `pinAmplifier` | `1` | Slowness amplifier of the pin. |
| `ricochetShare` | `0.5` | Share of the clod's damage the level 3 ricochet deals to the next hostile. |
| `ricochetRadius` | `6` | Blocks the ricochet looks for its next hostile. |

### Hanging Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hanging Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/2-hanging-launch.4c516fabd7c6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hanging Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/2-hanging-launch-pack.6971040b6936-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hanging Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/2-hanging-launch-plain.d8f915e4bcf1-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam, and a few of them get Levitation near the top of the arc, hanging in the air for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hangTicksByLevel` | `30, 45, 60` | Ticks a thrown mob hangs at levels 1, 2 and 3. |
| `mobsByLevel` | `3, 5, 7` | Most mobs of one wave that hang at levels 1, 2 and 3. |
| `apexTicks` | `6` | Ticks after the launch the hang starts, near the top of the arc. |

### Foxhole Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Foxhole Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/3-foxhole-draw.b232bf5c0e7f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Foxhole Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/3-foxhole-draw-pack.cf72d4d602df-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Foxhole Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-ranged/3-foxhole-draw-plain.e7bc5491f60c-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper).

Crouch behind a low earthen bank or fire from a Landshaper shaft for a faster draw. The shaft also keeps monsters that cannot see you from targeting you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drawByLevel` | `0.25, 0.4, 0.55` | Share of the missing draw a shot from the shaft makes up at levels 1, 2 and 3. |
| `drawWindowTicks` | `60` | Ticks a bow drawn in the shaft keeps the faster draw. |
| `shaftMillis` | `300000` | Milliseconds a dug shaft counts as your foxhole. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |

## Rift {#rift .pt-4 .pt-md-0}

Excavation leading Rift makes the **Rifted Dredger**. [Swap lead to Rift](/adapt/mutation-abilities/rift#excavation)

[← Previous](/adapt/mutation-abilities/excavation#ranged "Far-Sighted Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#seaborne "Tidal Dredger")

### Ender Spoil

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ender Spoil" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/1-ender-spoil.0f5686cb850b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ender Spoil, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/1-ender-spoil-pack.cd7b716e7112-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ender Spoil, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/1-ender-spoil-plain.891d1bac74bd-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 40 s, 28 s, 15 s at levels 1, 2 and 3.

Passive: drops from blocks you break with a shovel that do not fit in your inventory go into your ender chest. From level 2, after you sink a deep Landshaper shaft (sneak and dig soft ground with a shovel), sneak at its bottom to teleport back to the top.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `40000, 28000, 15000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blinkLevel` | `2` | Level from which a deep shaft gives a blink back to its top. |
| `blinkDepthByLevel` | `8, 8, 6` | Shaft depth that must be passed for the blink at levels 1, 2 and 3. |
| `blinkMillis` | `120000` | Milliseconds after the dig that the blink waits at the bottom. |

### Sinkhole Clod

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sinkhole Clod" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/2-sinkhole-clod.258447823234-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sinkhole Clod, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/2-sinkhole-clod-pack.7cd062fd5fdf-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sinkhole Clod, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/2-sinkhole-clod-plain.e11268ee7b1e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: when a Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) hits a mob, the mob is teleported into the last hole you dug with a shovel, as long as that hole is still open and close enough.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest a mob may be from the hole to be pulled in at levels 1, 2 and 3, in blocks. |

### Dirt Ballast

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast.d313015bf1cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Dirt Ballast" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast.f5fabbea80cc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dirt Ballast, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast-pack.80a221e916fb-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Dirt Ballast, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast-pack.3e3eb489f766-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dirt Ballast, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast-plain.ff0ae466dcc9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Dirt Ballast, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-rift/3-dirt-ballast-plain.da42b715c07d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 45 s, 30 s, 20 s at levels 1, 2 and 3.

When no other save catches a killing hit, dirt from your inventory or ender chest is spent to blink you clear of it, as Void Skin does with a pearl.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `45000, 30000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dirtByLevel` | `24, 16, 8` | Dirt from the inventory, then the ender chest, one save costs at levels 1, 2 and 3. |
| `blinkBlocks` | `8` | Blocks the blink carries you. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Excavation leading Seaborne makes the **Tidal Dredger**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#excavation)

[← Previous](/adapt/mutation-abilities/excavation#rift "Rifted Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#stealth "Silent Dredger")

### Dry Dig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dry Dig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/1-dry-dig.f3f7df809d8b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dry Dig, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/1-dry-dig-pack.d12333c52308-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dry Dig, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/1-dry-dig-plain.5fad3753cbaa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: soft ground you dig with a shovel next to water leaves an air pocket the water cannot flow into for a while, so you can tunnel along a riverbed and breathe. At level 3 sand, gravel, mud and clay dug this way can also turn up treasure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `dryTicksByLevel` | `400, 800, 1200` | Ticks the dug cell stays dry at levels 1, 2 and 3. |
| `treasureLevel` | `3` | Level from which dry digs of loose ground roll treasure. |
| `treasureChance` | `0.06` | Chance a dry dig of loose ground rolls treasure. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure formatted as MATERIAL:weight:min:max. |

### Silt Cloud

<div class="adapt-demo">
<video aria-label="First-person demonstration of Silt Cloud" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/2-silt-cloud.922b3d247300-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Silt Cloud, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/2-silt-cloud-pack.81e7c3726a8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Silt Cloud, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/2-silt-cloud-plain.bf7e637fcb1e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 8 s, 6 s, 4 s at levels 1, 2 and 3.

Passive: digging sand, gravel or mud with a shovel in or next to water stirs up silt that gives Blindness to the hostile mobs around you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `40, 60, 80` | Blindness on nearby monsters at levels 1, 2 and 3, in ticks. |
| `radius` | `6` | Blocks around you the silt reaches. |
| `maxTargets` | `8` | Most monsters one cloud blinds. |

### Riverbed Burrow

<div class="adapt-demo">
<video aria-label="First-person demonstration of Riverbed Burrow" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/3-riverbed-burrow.0df7fb169bb8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Riverbed Burrow, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/3-riverbed-burrow-pack.47820dd90595-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Riverbed Burrow, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-seaborne/3-riverbed-burrow-plain.4248304d9ffa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 12 s, 8 s, 5 s at levels 1, 2 and 3.

Digging with a shovel under water marks the chests, barrels and suspicious sand buried around you, as Deep Salvager marks them.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 8000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | Blocks around the dig searched at levels 1, 2 and 3. |
| `maxMarks` | `8` | Most blocks marked by one dig. |
| `markTicks` | `200` | Ticks the marks stay up. |
| `scanGapMillis` | `2000` | Milliseconds between two searches by one player, found or not. |

## Stealth {#stealth .pt-4 .pt-md-0}

Excavation leading Stealth makes the **Silent Dredger**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#excavation)

[← Previous](/adapt/mutation-abilities/excavation#seaborne "Tidal Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#swords "Bladed Dredger")

### Shaft Foxhole

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shaft Foxhole" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/1-shaft-foxhole.ece8b3501a12-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shaft Foxhole, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/1-shaft-foxhole-pack.bdd8e7d3b6fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shaft Foxhole, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/1-shaft-foxhole-plain.3c990fbfce2d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Sneak and dig soft ground with a shovel to sink a Landshaper shaft, then stand at its bottom and start sneaking. After a moment you turn invisible, and mobs hunting you lose track of you and cannot target you. Standing up or leaving the shaft ends it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `meldDelayTicksByLevel` | `25, 10, 0` | Ticks of sneaking at the bottom before you meld at levels 1, 2 and 3. |
| `meldTicks` | `600` | Most ticks one meld lasts while you keep still. |
| `loseRadius` | `16` | Blocks around you in which hunting mobs lose you when you meld. |
| `shaftMillis` | `300000` | Milliseconds a dug shaft counts as your foxhole. |

### Quiet Digging

<div class="adapt-demo">
<video aria-label="First-person demonstration of Quiet Digging" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging.679ba05eeea0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Quiet Digging" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging.4c2ef9fa67fc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Quiet Digging, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging-pack.b71772091c66-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Quiet Digging, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging-pack.6c6d9db0e54e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Quiet Digging, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging-plain.89c89379f17c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Quiet Digging, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/2-quiet-digging-plain.f25c0105c678-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Sneak and dig soft ground with a shovel, and for a moment after each dig no mob can start targeting you. Each time you start sneaking you get a few such digs, and mobs already chasing you keep chasing.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `digsByLevel` | `8, 16, 32` | Quiet digs per crouch at levels 1, 2 and 3. |
| `silentTicks` | `600` | Most ticks one crouch keeps your digs silent to other players. |
| `quietMillis` | `2000` | Milliseconds after a quiet dig that mobs do not turn on you. |

### Ambush Launch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Launch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/3-ambush-launch.7e8080719242-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ambush Launch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/3-ambush-launch-pack.bd7c95098d85-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ambush Launch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-stealth/3-ambush-launch-plain.c635f758ca0d-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 14 s, 10 s, 7 s at levels 1, 2 and 3.

Sneak and right-click with a shovel to launch hostile mobs with Earth Mover's wave or Landshaper's slam. Each mob that cannot see you when it is hit takes multiplied damage, up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `14000, 10000, 7000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `assassinateMultiplier` | `2.3` | Assassinate damage multiplier the ambush draws on. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of that multiplier an ambush launch applies at levels 1, 2 and 3. |
| `maxDamage` | `30` | Most damage one ambushed mob can take from the launch. |

## Swords {#swords .pt-4 .pt-md-0}

Excavation leading Swords makes the **Bladed Dredger**. [Swap lead to Swords](/adapt/mutation-abilities/swords#excavation)

[← Previous](/adapt/mutation-abilities/excavation#stealth "Silent Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#taming "Wild Dredger")

### Barrow Blade

<div class="adapt-demo">
<video aria-label="First-person demonstration of Barrow Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade.ff27b7a4aa03-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Barrow Blade" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade.17eb4caffb1d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Barrow Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade-pack.605ab325fc77-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Barrow Blade, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade-pack.70da7eab9c41-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Barrow Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade-plain.98be38ac3c5e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Barrow Blade, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/1-barrow-blade-plain.866295a75ce8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Passive: digging dirt or grass with a shovel can open a grave, raising a zombie or skeleton that attacks you. Killing it with a sword can drop a treasure find and gives your sword hits bonus damage for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `rollChanceByLevel` | `0.45, 0.75, 1` | Chance a sword kill on a grave mob turns up a find at levels 1, 2 and 3. |
| `sharpByLevel` | `1, 2, 3` | Damage the sharpened sword adds per hit at levels 1, 2 and 3. |
| `sharpMillisByLevel` | `60000, 90000, 120000` | Milliseconds the edge lasts at levels 1, 2 and 3. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted finds formatted as MATERIAL:weight:min:max. |

### Dirt in the Eyes

<div class="adapt-demo">
<video aria-label="First-person demonstration of Dirt in the Eyes" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/2-dirt-in-the-eyes.222616b4964a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Dirt in the Eyes, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/2-dirt-in-the-eyes-pack.64fb8b722c93-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Dirt in the Eyes, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/2-dirt-in-the-eyes-plain.8175f01bf6aa-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) blind the mob they hit for a moment. Your next sword hit on that mob before the Blindness ends deals bonus damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 30, 40` | Blindness on the hit mob at levels 1, 2 and 3, in ticks. |
| `focusBonus` | `0.3` | Extra damage share of the focused sword hit on a blinded mob. |

### Mud Coated Edge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mud Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge.d052680e0ba1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Mud Coated Edge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge.222cbe319703-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mud Coated Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge-pack.422580aebc6e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Mud Coated Edge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge-pack.cac14405f8c2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mud Coated Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge-plain.64278b7e527c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Mud Coated Edge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-swords/3-mud-coated-edge-plain.6c3543ea7379-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Dig mud or clay with a shovel to coat your sword, and its next few melee hits poison the target. Each mud or clay dig refills the coat.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hitsByLevel` | `5, 8, 12` | Sword hits one coat lasts at levels 1, 2 and 3. |
| `poisonTicksByLevel` | `60, 90, 120` | Poison per coated hit at levels 1, 2 and 3, in ticks. |

## Taming {#taming .pt-4 .pt-md-0}

Excavation leading Taming makes the **Wild Dredger**. [Swap lead to Taming](/adapt/mutation-abilities/taming#excavation)

[← Previous](/adapt/mutation-abilities/excavation#swords "Bladed Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#tragoul "Sanguine Dredger")

### Clod Call

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clod Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/1-clod-call.6220058aef5f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clod Call, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/1-clod-call-pack.602b054e459b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clod Call, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/1-clod-call-plain.10c34c846aa0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) hits a mob, your nearest pets attack it and it glows for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `markTicksByLevel` | `120, 180, 240` | Ticks the hit mob stays marked at levels 1, 2 and 3. |
| `petsByLevel` | `2, 3, 5` | Pets that answer the mark at levels 1, 2 and 3. |
| `petRadius` | `24` | Blocks around you to look for pets. |

### Graveyard Dogs

<div class="adapt-demo">
<video aria-label="First-person demonstration of Graveyard Dogs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs.b839985c175a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Graveyard Dogs" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs.9930bb8c136c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Graveyard Dogs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs-pack.569f86347f7a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Graveyard Dogs, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs-pack.b606b2613a7e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Graveyard Dogs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs-plain.71838a3736f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Graveyard Dogs, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/2-graveyard-dogs-plain.d15d2738f804-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot.

Passive: digging dirt or grass with a shovel can open a grave, raising a zombie or skeleton that attacks you, and your nearest pets go for it at once. If a pet kills it, it drops bone loot such as bones, bone meal or a skull.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `petsByLevel` | `2, 3, 5` | Pets sent at the grave mob at levels 1, 2 and 3. |
| `petRadius` | `24` | Blocks around you to look for pets. |
| `lootTable` | `"BONE:40:1:2", "BONE_MEAL:25:2:4", "ROTTEN_FLESH:20:1:2", "BONE_BLOCK:6:1:1", "SKELETON_SKULL:2:1:1"` | Weighted bone loot formatted as MATERIAL:weight:min:max. |

### Soft Landing Pack

<div class="adapt-demo">
<video aria-label="First-person demonstration of Soft Landing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack.fb2fd8d444bb-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Soft Landing Pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack.e1bb0e347ee7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Soft Landing Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack-pack.5264260bd7f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Soft Landing Pack, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack-pack.4aa7267734b2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Soft Landing Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack-plain.1f8e45b17af6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Soft Landing Pack, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-taming/3-soft-landing-pack-plain.1304f91b4e2b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Nearby pets take less fall damage on any surface, with extra protection from Soft Fall on soft ground. Rank III prevents the fall damage entirely.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `protectionByLevel` | `0.5, 0.75, 1` | Share of pet fall damage prevented on all ground at levels 1, 2 and 3. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of your Soft Fall cut your pets get at levels 1, 2 and 3. |
| `ownerRadius` | `32` | Blocks from you a pet can be and still be covered. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Excavation leading TragOul makes the **Sanguine Dredger**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#excavation)

[← Previous](/adapt/mutation-abilities/excavation#taming "Wild Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/excavation#unarmed "Iron-Fisted Dredger")

### Risen Graves

<div class="adapt-demo">
<video aria-label="First-person demonstration of Risen Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves.f15ff5acc09b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Risen Graves" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves.a917094a4068-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Risen Graves, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves-pack.49f751f94b39-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Risen Graves, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves-pack.c352f3dbfc6c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Risen Graves, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves-plain.fec786fdf40c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Risen Graves, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/1-risen-graves-plain.9b665ec898b7-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot.

Passive: digging dirt or grass with a shovel can open a grave, raising a zombie or skeleton that fights hostile mobs for you and crumbles after a while. It never attacks players or pets, and only a few can be up at once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `graveChance` | `0.03` | Chance an earthen shovel dig opens a grave. |
| `graveCooldownMillis` | `20000` | Milliseconds between graves for one player. |
| `lastsTicksByLevel` | `1200, 1800, 2400` | Ticks a risen grave mob stays before it crumbles at levels 1, 2 and 3. |
| `maxRisen` | `2` | Most risen grave mobs one player can have at once. |
| `huntRadius` | `12` | Blocks around the grave a risen mob looks for prey. |

### Plague Clods

<div class="adapt-demo">
<video aria-label="First-person demonstration of Plague Clods" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/2-plague-clods.19073a72562e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Plague Clods, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/2-plague-clods-pack.a1545a50a315-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Plague Clods, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/2-plague-clods-plain.4e190c149980-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: Clod Hurler clods (blocks your shovel digs and flings at a hostile mob in sight) poison the mob they hit. If it dies while still poisoned, the poison jumps once to the nearest hostile mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `poisonTicksByLevel` | `60, 90, 120` | Poison from a clod at levels 1, 2 and 3, in ticks. |
| `jumpRadius` | `4` | Blocks the poison looks for its next host when a poisoned mob dies. |

### Bone Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bone Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt.9a66b9487c9c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bone Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt.86a54015140e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bone Dirt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt-pack.3cdd139b6a61-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bone Dirt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt-pack.db357c0f149f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bone Dirt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt-plain.bbf1e81cc7bd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bone Dirt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-tragoul/3-bone-dirt-plain.6f51f1098be3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: digging dirt, soul sand or soul soil with a shovel can turn up bones, which Deathless uses to absorb hits and raise skeleton servants.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.4` | Chance a dig turns up bones at levels 1, 2 and 3. |
| `bonesByLevel` | `1, 1, 2` | Bones per find at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Excavation leading Unarmed makes the **Iron-Fisted Dredger**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#excavation)

[← Previous](/adapt/mutation-abilities/excavation#tragoul "Sanguine Dredger") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/golemancy#agility "Fleet Artificer")

### Mole Hands

<div class="adapt-demo">
<video aria-label="First-person demonstration of Mole Hands" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/1-mole-hands.b91638b2288e-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Mole Hands, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/1-mole-hands-pack.f1bd904c4743-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Mole Hands, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/1-mole-hands-plain.a4efe3cd9daf-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with nothing in either hand, you dig dirt, grass, sand, gravel, clay and mud almost as fast as with a shovel. From level 2 each such block also breaks a few more around it in the face you dig into, and at level 3 their drops go into your inventory and loose ground can turn up treasure.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shovelSpeedByLevel` | `0.8, 1, 1.25` | Share of an iron shovel's speed bare hands reach at levels 1, 2 and 3. |
| `shovelSpeedMultiplier` | `6` | How much faster an iron shovel digs soft ground than a bare hand. |
| `spreadLevel` | `2` | Level from which a bare-hand dig spreads through the face. |
| `spreadBlocks` | `4` | Most extra blocks one bare-hand dig takes. |
| `lootLevel` | `3` | Level from which bare-hand digs roll treasure and drop into your inventory. |
| `treasureChance` | `0.05` | Chance a bare-hand dig of loose ground rolls treasure at the loot level. |
| `lootTable` | `"BONE:30:1:2", "FLINT:30:1:2", "CLAY_BALL:15:1:3", "ANGLER_POTTERY_SHERD:6:1:1", "ARMS_UP_POTTERY_SHERD:6:1:1", "SKULL_POTTERY_SHERD:4:1:1", "EMERALD:3:1:1"` | Weighted treasure formatted as MATERIAL:weight:min:max. |

### Clod Combo

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clod Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo.6581d6e7b1d0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clod Combo" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo.fe9a19e291be-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clod Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo-pack.792c995a05d5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clod Combo, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo-pack.c21c5895153b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clod Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo-plain.1eeb0ae1d1b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clod Combo, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/2-clod-combo-plain.d50aa4cf2bec-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: each Clod Hurler clod (a block your shovel digs and flings at a hostile mob in sight) that hits a mob adds a combo stack to it, up to a cap, kept for a few seconds after the last clod. Your next punch on that mob with an empty hand spends them all for bonus damage. Stacks build on one mob at a time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `maxStacksByLevel` | `3, 4, 6` | Most combo stacks clods build on one mob at levels 1, 2 and 3. |
| `damagePerStack` | `1` | Extra punch damage per stack cashed in. |
| `holdMillis` | `8000` | Milliseconds the stacks wait for your punch after the last clod. |

### Fistful of Dirt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fistful of Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt.e38d6eb2976a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fistful of Dirt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt.8b90a73f8605-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fistful of Dirt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt-pack.d4516e1ddc1d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fistful of Dirt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt-pack.7496ae623007-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fistful of Dirt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt-plain.d07bbf4d427c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fistful of Dirt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/excavation-unarmed/3-fistful-of-dirt-plain.18ae7f9abb50-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 4.5 s at levels 1, 2 and 3.

Passive: if a mob hits you while you are digging soft ground, your next punch on it with an empty hand, within a few seconds, blinds it for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 4500` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `20, 40, 60` | Blindness from the fistful at levels 1, 2 and 3, in ticks. |
| `diggingMillis` | `3000` | Milliseconds after a dig that you still count as digging. |
| `grudgeMillis` | `6000` | Milliseconds the fistful waits for your punch. |

## Fuel

An upgrade that overcharges with Excavation's Fuel takes 8 dirt, sand or gravel. The settings are in `adaptations/adapt/excavation/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `amount` | `8` | Dirt, sand or gravel taken per use. |

## See also

[← Enchanting](/adapt/mutation-abilities/enchanting) · [All mutations](/adapt/mutation-abilities) · [Golemancy →](/adapt/mutation-abilities/golemancy)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Excavation upgrades](/adapt/upgrades/excavation). Skill: [Excavation](/adapt/20-skill-excavation).
