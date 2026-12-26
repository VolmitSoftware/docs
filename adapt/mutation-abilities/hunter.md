---
title: "Mutation Abilities - Hunter"
description: "The abilities of every mutation Hunter leads"
published: true
date: 2026-12-23T18:48:43.000Z
tags: "adapt"
editor: markdown
dateCreated: 2026-11-29T00:00:00.000Z
---
[← Herbalism](/adapt/mutation-abilities/herbalism) · [All mutations](/adapt/mutation-abilities) · [Kinetics →](/adapt/mutation-abilities/kinetics)

Choose a partner below to see the three abilities you get when **Hunter** leads a [mutation](/adapt/35-mutations). The arrows move between pairs.

Each ability's settings are in `adaptations/adapt/mutated/hunter/adapt/<partner>/signature/<slot>.toml`, for example `adaptations/adapt/mutated/hunter/adapt/agility/signature/first.toml`. Set `enabled = false` in one to turn that ability off. A default of three numbers gives levels 1, 2 and 3.

## Agility {#agility .pt-4 .pt-md-0}

Hunter leading Agility makes the **Fleet Predator**. [Swap lead to Agility](/adapt/mutation-abilities/agility#hunter)

[← Previous](/adapt/mutation-abilities/herbalism#unarmed "Iron-Fisted Warden") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#architect "Stonewrought Predator")

### Skyfang

<div class="adapt-demo">
<video aria-label="First-person demonstration of Skyfang" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/1-skyfang.975b5fd6e410-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Skyfang" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/1-skyfang.60d419a04545-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Skyfang, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/1-skyfang-pack.65c55c2d2138-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Skyfang, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/1-skyfang-pack.cca65070f8f6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Skyfang, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/1-skyfang-plain.5bc9221cc4ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Skyfang, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/1-skyfang-plain.bd8765558079-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s, 4 s, 3 s at levels 1, 2 and 3. Requires [Skyrunner](/adapt/upgrades/agility#skyrunner-upgraded-agility-skyrunner) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Air dash toward a creature to dive onto it. Your next hit on it starts with Apex Predator's ramp part built and gives back a mid-air charge.

How to use: Look at a creature and air dash.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `5000, 4000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `coneDegrees` | `25` | Half-angle of the look cone a creature must be in, in degrees. |
| `reachByLevel` | `10, 12, 14` | Farthest creature a dive locks onto at levels 1, 2 and 3, in blocks. |
| `rampShareByLevel` | `0.4, 0.6, 0.8` | Share of Apex Predator's ramp cap the dive's hit opens with at levels 1, 2 and 3. |
| `hitWindowMillis` | `1000` | Time after the dive ends in which the hit still counts, in milliseconds. |
| `playerStacks` | `2` | Stacks the dive's hit adds against a player instead of the share. |
| `homingTicks` | `10` | Ticks the dash keeps curving toward the creature. |
| `turnRadiansPerTick` | `0.35` | Most the dash turns toward the creature each tick, in radians. |
| `stopReach` | `1.5` | Distance from the creature at which the dive stops, in blocks. |

### Run Down

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/2-run-down.c9530ae63570-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run Down" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/2-run-down.46bc9ef0d7c9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Run Down, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/2-run-down-pack.f41163965c8d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Run Down, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/2-run-down-pack.47fcb795e17b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Run Down, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/2-run-down-plain.6633b0de483a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Run Down, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/2-run-down-plain.a8d8cf7d996b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Slipstream](/adapt/upgrades/agility#slipstream-upgraded-agility-slipstream) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Sprint hits no longer slow you or reset Slipstream's speed, and they add an extra Apex Predator stack. At full speed they hit harder, and a kill passes half your ramp to your next target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `carryMillis` | `1500` | How long a sprint hit keeps Slipstream's run counted as carried, in milliseconds. |
| `buildSteps` | `1` | Slipstream build steps each sprint hit adds. |
| `extraStacks` | `1` | Extra Apex Predator stacks a sprint hit adds on a creature. |
| `bigGameExtraStacks` | `2` | Extra Apex Predator stacks a sprint hit adds on big game. |
| `fullSpeedBonusByLevel` | `0.08, 0.12, 0.16` | Extra damage of a sprint hit at Slipstream's top speed at levels 1, 2 and 3. |
| `carryShare` | `0.5` | Share of the ramp a full-speed kill carries to the next creature. |
| `carryWindowMillis` | `3000` | How long a carried ramp waits for the next creature hit, in milliseconds. |
| `sprintBlocksPerTick` | `0.2806` | Sprinting ground speed the restored speed is scaled from, in blocks per tick. |

### Near Miss

<div class="adapt-demo">
<video aria-label="First-person demonstration of Near Miss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/3-near-miss.917840e3f9a3-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Near Miss" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/3-near-miss.b9a97966a2b4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Near Miss, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/3-near-miss-pack.6f676afa27aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Near Miss, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/3-near-miss-pack.6cb2a0ee8240-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Near Miss, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/3-near-miss-plain.fc5ebbef525d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Near Miss, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-agility/3-near-miss-plain.c1b32a7d9b51-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3. Requires [Untouchable](/adapt/upgrades/agility#untouchable-upgraded-agility-untouchable) and [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy).

A projectile Untouchable sidesteps sets off Blood Frenzy as if it had hit you, and puts its shooter on your blood trail.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |

## Architect {#architect .pt-4 .pt-md-0}

Hunter leading Architect makes the **Stonewrought Predator**. [Swap lead to Architect](/adapt/mutation-abilities/architect#hunter)

[← Previous](/adapt/mutation-abilities/hunter#agility "Fleet Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#axes "Cleaving Predator")

### Snap Cover

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snap Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/1-snap-cover.57fc6f2fdbfd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snap Cover" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/1-snap-cover.a312f59eeafe-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snap Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/1-snap-cover-pack.7f1141c8bbcc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snap Cover, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/1-snap-cover-pack.9dee8d88d8f9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snap Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/1-snap-cover-plain.513775e18782-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snap Cover, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/1-snap-cover-plain.38bc3bef1396-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 9 s at levels 1, 2 and 3.

When a shot hits you, a wall of tinted glass rises between you and the shooter for a few seconds. Nothing can break or blow it up. With Stalker's Trail, the shooter goes on your blood trail.

How to use: Get hit by a shot from a mob or player.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 9000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `widthByLevel` | `3, 4, 5` | Wall width at levels 1, 2 and 3, in blocks. |
| `height` | `3` | Wall height in blocks. |
| `distance` | `2` | Blocks between you and the wall, toward the shooter. |
| `ticksByLevel` | `100, 140, 180` | How long the wall stands at levels 1, 2 and 3, in ticks. |
| `rowDelayTicks` | `1` | Ticks between one row of glass and the next as the wall rises. |

### Killing Pen

<div class="adapt-demo">
<video aria-label="First-person demonstration of Killing Pen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/2-killing-pen.a2e71c80867a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Killing Pen" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/2-killing-pen.e712bc42e5e9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Killing Pen, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/2-killing-pen-pack.809aec96fc82-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Killing Pen, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/2-killing-pen-pack.d3f36e1546e7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Killing Pen, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/2-killing-pen-plain.16f997f4f125-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Killing Pen, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/2-killing-pen-plain.d26783bd6a27-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1 min, 45 s, 30 s at levels 1, 2 and 3. Requires [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator) and [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder).

Raise a ring of tinted glass around you and your prey for a while. Walking mobs cannot cross it and your Apex Predator ramp on mobs inside never fades, with an extra stack per hit. It has no roof: flyers, climbers and teleporters still get in. Players can break it, and it stays open beside villagers, golems, pets, mounts and bosses.

How to use: Sneak and press swap hands with a weapon or tool near your prey.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `60000, 45000, 30000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `4, 5, 6` | Ring radius at levels 1, 2 and 3, in blocks. |
| `height` | `3` | Ring height in blocks. |
| `ticksByLevel` | `200, 240, 300` | How long the ring stands at levels 1, 2 and 3, in ticks. |
| `extraStacks` | `1` | Extra Apex Predator stacks each hit on a mob inside the ring adds. |
| `preyReach` | `8` | How near prey on your ramp or blood trail must be to raise the ring, in blocks. |
| `gap` | `1` | Blocks of ring left open round bosses, claimed creatures and other players. |
| `buildBlocksPerTick` | `64` | Most ring blocks placed in one tick. |
| `snapUp` | `2` | Blocks above your feet a ring column may stand. |
| `snapDown` | `4` | Blocks below your feet a ring column may stand. |
| `holdRefreshTicks` | `10` | Ticks between refreshes of the ramp hold on mobs inside. |
| `holdMarginMillis` | `1000` | Milliseconds the ramp hold outlasts each refresh. |

### Site Watch

<div class="adapt-demo">
<video aria-label="First-person demonstration of Site Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/3-site-watch.3fd0dc0bf081-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Site Watch" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/3-site-watch.27c4e0f0e722-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Site Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/3-site-watch-pack.8b92f4dac0b3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Site Watch, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/3-site-watch-pack.ac14b17c6541-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Site Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/3-site-watch-plain.1f2ada353ac1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Site Watch, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-architect/3-site-watch-plain.fcb3452abef6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail) and [Master Builder](/adapt/upgrades/architect#master-builder-upgraded-architect-master-builder).

While you are near what you placed in the last half hour, creepers by it cannot light, mob blasts do not break it, and hostile mobs that come close are snared, put on your blood trail and outlined for you. Stops when you walk away or stand idle for two minutes.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `creeperRadiusByLevel` | `6, 8, 10` | Creepers this close to your recent placements cannot light, at levels 1, 2 and 3, in blocks. |
| `snareRadiusByLevel` | `4, 5, 6` | Hostile mobs this close to your recent placements are snared, at levels 1, 2 and 3, in blocks. |
| `rootTicksByLevel` | `60, 80, 100` | How long a snared mob is rooted at levels 1, 2 and 3, in ticks. |
| `presenceRange` | `32` | How near your recent placements you must be for the site to be watched, in blocks. |
| `idleMillis` | `120000` | Milliseconds without moving or acting before the site stops being watched. |
| `recatchMillis` | `30000` | Milliseconds before the same mob can be snared again. |
| `placementWindowMillis` | `1800000` | How long a placed block counts as recent work, in milliseconds. |
| `extraStacks` | `1` | Extra Apex Predator stacks each hit on a snared mob adds. |
| `presenceGraceMillis` | `1000` | Milliseconds a scan's verdict that you are at the site lasts for blasts and fuses. |
| `swellReach` | `3` | Distance in blocks from its target at which a creeper counts as lighting, for the snuff effect. |
| `snuffCueMillis` | `1500` | Least milliseconds between two snuff effects on one creeper. |
| `sparedCuesPerBlast` | `8` | Most spared blocks one blast flashes. |
| `flashTicks` | `10` | Ticks the snuff and spared flashes last. |
| `reloadSlices` | `6` | Slices the half hour is cut into when a saved site is read back after a restart. |

## Axes {#axes .pt-4 .pt-md-0}

Hunter leading Axes makes the **Cleaving Predator**. [Swap lead to Axes](/adapt/mutation-abilities/axes#hunter)

[← Previous](/adapt/mutation-abilities/hunter#architect "Stonewrought Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#blocking "Shielded Predator")

### Deadfall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Deadfall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/1-deadfall.3be03406351b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Deadfall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/1-deadfall.6c2387ac813b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Deadfall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/1-deadfall-pack.5fce360e1cc0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Deadfall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/1-deadfall-pack.4246fbb8c3e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Deadfall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/1-deadfall-plain.e606f84e25c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Deadfall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/1-deadfall-plain.5214e50041c0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3. Requires [Timberfall](/adapt/upgrades/axes#timberfall-upgraded-axes-timberfall) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Felling a tree with mobs ahead drops the trunk on them: they take damage, are pinned, and gain your Apex stacks. Big game takes 50% more. Players under it take half and are slowed instead.

How to use: Fell a natural tree with Timberfall while a hostile mob stands ahead of you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthCapByLevel` | `6, 8, 10` | Most blocks the fallen trunk reaches at levels 1, 2 and 3; a shorter trunk reaches its own length. |
| `damageByLevel` | `6, 9, 12` | Damage each creature under the trunk takes at levels 1, 2 and 3. |
| `bigGameMultiplier` | `1.5` | Damage multiplier on big game such as hoglins, ravagers and bosses. |
| `pinTicksByLevel` | `30, 40, 50` | Ticks a creature stays pinned under the trunk at levels 1, 2 and 3; 20 ticks is 1 s. |
| `stacksByLevel` | `2, 3, 4` | Apex Predator stacks each creature under the trunk starts at, at levels 1, 2 and 3. |
| `coneDegrees` | `40` | Full width in degrees of the cone round your look that a hostile must stand in. |
| `range` | `10` | Blocks a hostile may stand from you and still set off the fall. |
| `maxTargets` | `8` | Most creatures one fall can strike. |
| `minTrunkLogs` | `3` | Logs a felled trunk needs before it falls on anything. |
| `hitWidth` | `0.9` | Blocks either side of the trunk's line that a creature's feet may stand and still be struck. |
| `fallTicks` | `20` | Ticks between the felling and the trunk landing; matches Timberfall's topple. |
| `playerDamageShare` | `0.5` | Share of the damage a player under the trunk takes. 0.5 is half. |
| `playerSlowTicks` | `20` | Ticks of Slowness a player under the trunk gets instead of a pin. |
| `playerSlowAmplifier` | `1` | Slowness amplifier for a player under the trunk; 1 is Slowness II. |

### Marking Throw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/2-marking-throw.fc5399cc2f2a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marking Throw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/2-marking-throw.d35510a514f0-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marking Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/2-marking-throw-pack.f999b28390ab-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marking Throw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/2-marking-throw-pack.441a1ddccb2e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marking Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/2-marking-throw-plain.5dc956ca2dd0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marking Throw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/2-marking-throw-plain.c5d046f7d803-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Worldsplitter](/adapt/upgrades/axes#worldsplitter-upgraded-axes-worldsplitter), [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator) and [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

An axe you throw marks what it hits: blood trail, Apex Predator stacks and full Sundering Cleave shred.

How to use: Throw your axe with Worldsplitter and hit a creature.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `3, 4, 5` | Apex Predator stacks a thrown axe adds to what it hits at levels 1, 2 and 3. |

### Wild Turn

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wild Turn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/3-wild-turn.1f9c9fad4cba-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wild Turn" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/3-wild-turn.c394373b6d3b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wild Turn, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/3-wild-turn-pack.fcc3bbb98c25-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wild Turn, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/3-wild-turn-pack.afd3ee74ddd4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wild Turn, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/3-wild-turn-plain.6e3f80526027-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wild Turn, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-axes/3-wild-turn-plain.7372cf080afb-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 8 s, 6 s, 5 s at levels 1, 2 and 3. Requires [Sundering Cleave](/adapt/upgrades/axes#sundering-cleave-upgraded-axes-sundering-cleave) and [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy).

After a hit sets off Blood Frenzy, your next axe swing spins all the way round and shreds everything it hits to full.

How to use: Take a hit that sets off Blood Frenzy, then swing your axe within 2 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `8000, 6000, 5000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `2000` | Millis after the frenzy that the next axe swing still turns. |
| `radiusByLevel` | `4, 4.5, 5` | Blocks round you the turn reaches at levels 1, 2 and 3. |
| `shareByLevel` | `0.9, 1, 1.1` | Share of the swing's damage every creature round you takes at levels 1, 2 and 3. 1.0 is the full swing. |
| `playerShare` | `0.75` | Share of that damage a player round you takes; players also get one shred stack, not the full shred. |

## Blocking {#blocking .pt-4 .pt-md-0}

Hunter leading Blocking makes the **Shielded Predator**. [Swap lead to Blocking](/adapt/mutation-abilities/blocking#hunter)

[← Previous](/adapt/mutation-abilities/hunter#axes "Cleaving Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#brewing "Distilled Predator")

### Cornered Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/1-cornered-quarry.79c4101397cd-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cornered Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/1-cornered-quarry.287493f18add-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cornered Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/1-cornered-quarry-pack.c3f9a2d45f23-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cornered Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/1-cornered-quarry-pack.35ba8a698a33-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cornered Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/1-cornered-quarry-plain.67ceb429eaec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cornered Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/1-cornered-quarry-plain.250698047ce6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

With a shield in your off hand, front hits from the creature you are ramping are sometimes stopped, more often the more Apex Predator stacks you hold on it. Each stop wears the shield as a block does and adds a stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.06, 0.08, 0.1` | Chance per Apex stack on the attacker that a front hit is stopped, at levels 1, 2 and 3. |
| `capByLevel` | `0.6, 0.7, 0.8` | Most chance a hit from a creature is stopped, at levels 1, 2 and 3. |
| `playerPerStackByLevel` | `0.03, 0.04, 0.05` | Chance per Apex stack that a front hit from a player is stopped, at levels 1, 2 and 3. |
| `playerCap` | `0.3` | Most chance a hit from a player is stopped. |
| `coneDegrees` | `90` | Width of the front cone a hit must come from, in degrees. |
| `stacksPerStop` | `1` | Apex Predator stacks each stopped hit adds on the attacker. |

### Braced Fury

<div class="adapt-demo">
<video aria-label="First-person demonstration of Braced Fury" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/2-braced-fury.db4fcc58574f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Braced Fury" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/2-braced-fury.af9d12411fe7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Braced Fury, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/2-braced-fury-pack.cc2eb706ea86-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Braced Fury, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/2-braced-fury-pack.1eca5383eb0b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Braced Fury, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/2-braced-fury-plain.23e7083082b1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Braced Fury, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/2-braced-fury-plain.738714b6c169-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 1.5 s, 1.25 s, 1 s at levels 1, 2 and 3. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy) and [Mirror Guard](/adapt/upgrades/blocking#mirror-guard-upgraded-blocking-mirror-guard).

Hits you stop with your shield set off Blood Frenzy as if they had landed, and add Apex Predator stacks to the attacker.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `1500, 1250, 1000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksByLevel` | `1, 1, 2` | Apex Predator stacks added on the attacker of each stopped hit, at levels 1, 2 and 3. |

### Snaring Wall

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snaring Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/3-snaring-wall.9f5055e9095a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snaring Wall" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/3-snaring-wall.bfeb3252284d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snaring Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/3-snaring-wall-pack.6843365ec46b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snaring Wall, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/3-snaring-wall-pack.97a41eaf0cba-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snaring Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/3-snaring-wall-plain.ce023b8b5252-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snaring Wall, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-blocking/3-snaring-wall-plain.0b14af8d935e-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Living Wall](/adapt/upgrades/blocking#living-wall-upgraded-blocking-living-wall) and [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Creatures that reach your planted Living Wall, front, back or ends, are snared there and marked. Each one snared brings your next wall back sooner.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `band` | `2` | How far past each face and end of the wall a creature is snared, in blocks. |
| `rootTicksByLevel` | `60, 80, 100` | How long a snared creature stays rooted at levels 1, 2 and 3, in ticks. |
| `extraStacks` | `1` | Apex Predator stacks added to each of your hits on a rooted creature. |
| `cooldownCutMillis` | `2000` | Time each snared creature takes off Living Wall's next cooldown, in milliseconds. |
| `maxCutShare` | `0.5` | Most of Living Wall's cooldown the snares of one wall can cut. |

## Brewing {#brewing .pt-4 .pt-md-0}

Hunter leading Brewing makes the **Distilled Predator**. [Swap lead to Brewing](/adapt/mutation-abilities/brewing#hunter)

[← Previous](/adapt/mutation-abilities/hunter#blocking "Shielded Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#chronos "Timeless Predator")

### Marked Dose

<div class="adapt-demo">
<video aria-label="First-person demonstration of Marked Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/1-marked-dose.23804c669009-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Marked Dose" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/1-marked-dose.e755ed335ced-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Marked Dose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/1-marked-dose-pack.ce6915f913c1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Marked Dose, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/1-marked-dose-pack.db794647aeda-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Marked Dose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/1-marked-dose-plain.a21aafacc840-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Marked Dose, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/1-marked-dose-plain.d482399d9dd2-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Witch's Shelf](/adapt/upgrades/brewing#witchs-shelf-upgraded-brewing-witchs-shelf) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

A harmful splash or lingering potion you throw puts every creature it doses on your blood trail. Each holds an Apex Predator floor of one stack per harmful effect on it, for as long as the dose lasts, so switching between them never drops below it. Against players the floor is halved.

How to use: Throw a harmful splash or lingering potion at creatures.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perEffectStacks` | `1` | Apex Predator stacks the floor holds per harmful effect on the creature. |
| `capByLevel` | `2, 3, 4` | Highest floor a dosed creature can hold at levels 1, 2 and 3. |
| `playerShare` | `0.5` | Share of the floor a dosed player gets, rounded down. |

### Reflex Swig

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reflex Swig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/2-reflex-swig.670a187c993b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reflex Swig" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/2-reflex-swig.e761a4d7d68c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reflex Swig, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/2-reflex-swig-pack.30293cc0354c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reflex Swig, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/2-reflex-swig-pack.d576a53b77f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reflex Swig, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/2-reflex-swig-plain.4a8ee787d42a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reflex Swig, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/2-reflex-swig-plain.611caaf2866f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 40 s, 30 s, 20 s at levels 1, 2 and 3.

A non-lethal hit that drops you low makes you drink the first protective potion from the left of your hotbar at once: healing, regeneration, resistance, absorption, health boost, fire resistance against fire, or the Apothecary elixir. Turtle Master is skipped. Against mobs the potion lasts longer and heals more the closer to death you are. A hit from a player drinks it as brewed and doubles the cooldown. While ready, a swirl of potion colour circles your head.

How to use: Take a non-lethal hit that leaves you low, with a protective potion on your hotbar.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `40000, 30000, 20000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healthFractionByLevel` | `0.5, 0.5, 0.6` | Share of your health a hit must leave you below, at levels 1, 2 and 3. |
| `boostByLevel` | `1.25, 1.5, 2` | Most a drink can lengthen its effects and its instant healing, at levels 1, 2 and 3, reached at zero health. |
| `playerBoost` | `1` | Strength multiplier of a drink after a hit from a player. |
| `playerCooldownMultiplier` | `2` | How many times longer the cooldown lasts after a hit from a player. |
| `protectiveEffects` | `"minecraft:instant_health", "minecraft:regeneration", "minecraft:resistance", "minecraft:absorption", "minecraft:health_boost"` | Effects that make a potion protective. |
| `excludedEffects` | `"minecraft:slowness"` | Effects that keep a potion from being drunk by the reflex. |

### Bitter Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bitter Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/3-bitter-blood.74e8f8b1c36e-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bitter Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/3-bitter-blood.d94072371b7c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bitter Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/3-bitter-blood-pack.512799c7e5c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bitter Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/3-bitter-blood-pack.445df7baa064-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bitter Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/3-bitter-blood-plain.fe415ed45430-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bitter Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-brewing/3-bitter-blood-plain.7133ddfd4895-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 6 s, 5 s, 4 s at levels 1, 2 and 3. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy) and [Witch's Shelf](/adapt/upgrades/brewing#witchs-shelf-upgraded-brewing-witchs-shelf).

When Blood Frenzy fires from a hit by a living attacker, your harmful effects with the most time left (poison, wither, slowness, weakness, mining fatigue, blindness, darkness, nausea, levitation) leave you and land on the attacker for their remaining time. Effects passed to a player last at most 10 seconds.

How to use: Carry a harmful effect and get hit by a living attacker so Blood Frenzy fires.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `6000, 5000, 4000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `effectsByLevel` | `1, 1, 2` | How many harmful effects move at levels 1, 2 and 3. |
| `amplifierBonusByLevel` | `0, 0, 1` | Levels added to each returned effect at levels 1, 2 and 3. |
| `playerCapTicks` | `200` | Longest an effect passed to a player can last, in ticks. |
| `effects` | `"minecraft:poison", "minecraft:wither", "minecraft:slowness", "minecraft:weakness", "minecraft:mining_fatigue", "minecraft:blindness", "minecraft:darkness", "minecraft:nausea", "minecraft:levitation"` | Effects that can move, never Blood Frenzy's own Hunger. |

## Chronos {#chronos .pt-4 .pt-md-0}

Hunter leading Chronos makes the **Timeless Predator**. [Swap lead to Chronos](/adapt/mutation-abilities/chronos#hunter)

[← Previous](/adapt/mutation-abilities/hunter#brewing "Distilled Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#crafting "Forged Predator")

### Wound Clock

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wound Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/1-wound-clock.954f18db2656-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wound Clock" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/1-wound-clock.df60f6aff4eb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wound Clock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/1-wound-clock-pack.5a748ad94276-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wound Clock, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/1-wound-clock-pack.afa6e2939aa8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wound Clock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/1-wound-clock-plain.ce0a539dea6f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wound Clock, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/1-wound-clock-plain.84636e3bca19-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Frozen Moment](/adapt/upgrades/chronos#frozen-moment-upgraded-chronos-frozen-moment) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Creatures you strike inside your stasis field gain Apex Predator stacks every second they stay in it, each on its own count, and keep them a little after. Your hits in the field ramp twice as fast. Players in the field gain at most 2 stacks this way.

How to use: Throw a Frozen Moment field, then hit each creature inside it once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `stacksPerSecond` | `1` | Stacks a struck creature gains each second in your field. |
| `bigGameStacksPerSecond` | `2` | Stacks big game gains each second in your field. |
| `hitStacksInField` | `2` | Stacks each of your hits on a creature in the field counts, instead of one. |
| `holdAfterMillisByLevel` | `3000, 4000, 5000` | How long stacks hold after a creature leaves the field or it closes, at levels 1, 2 and 3, in milliseconds. |
| `playerMaxStacks` | `2` | Most stacks a player in your field gains this way. |
| `maxTracked` | `16` | Most struck creatures counted at once. |
| `pulseMillis` | `1000` | Milliseconds between two field pulses; the stack hold covers one pulse more than the hold. |

### Reprise

<div class="adapt-demo">
<video aria-label="First-person demonstration of Reprise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/2-reprise.4b389e4ba154-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Reprise" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/2-reprise.f92ae90fa6d2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Reprise, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/2-reprise-pack.62109a13a3e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Reprise, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/2-reprise-pack.c95163c9e300-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Reprise, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/2-reprise-plain.ea5cad22bd09-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Reprise, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/2-reprise-plain.601c5bfcddfd-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Second Chance](/adapt/upgrades/chronos#second-chance-upgraded-chronos-second-chance), [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Kills at full Apex Predator ramp wind Second Chance back. Every rewind sets off Blood Frenzy as if you were at the lowest health you had in those seconds, free of Hunger, and keeps your ramp on your last target at half its cap or more. Player kills and farmed kills do not count.

How to use: Kill creatures at full Apex Predator ramp, then rewind with Second Chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `refillMillisByLevel` | `10000, 15000, 20000` | Recharge a kill at full ramp takes off Second Chance at levels 1, 2 and 3, in milliseconds. |
| `bigGameRefillMillisByLevel` | `20000, 30000, 40000` | Recharge a big game kill at full ramp takes off at levels 1, 2 and 3, in milliseconds. |
| `manualFloorMillis` | `45000` | Soonest Second Chance can come back after a manual rewind, in milliseconds. |
| `saveFloorMillis` | `90000` | Soonest Second Chance can come back after a death save, in milliseconds. |
| `rampShareKept` | `0.5` | Share of the ramp cap the last target's ramp is raised to on a rewind. |

### Slow Blood

<div class="adapt-demo">
<video aria-label="First-person demonstration of Slow Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/3-slow-blood.86b3a0b0b86c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Slow Blood" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/3-slow-blood.bef6a21494c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Slow Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/3-slow-blood-pack.85cc7ea77e98-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Slow Blood, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/3-slow-blood-pack.29c093d81451-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Slow Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/3-slow-blood-plain.8dab3182cf0d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Slow Blood, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-chronos/3-slow-blood-plain.914fea775f35-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail) and [Frozen Moment](/adapt/upgrades/chronos#frozen-moment-upgraded-chronos-frozen-moment).

Creatures on your blood trail are slowed, cannot regenerate, attack less often, and their shots at you fly slower but hit as hard as normal. Bosses are only slowed. Players are slowed for a few seconds, then not again for a while.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `slowAmplifierByLevel` | `0, 1, 1` | Slowness amplifier on trailed creatures at levels 1, 2 and 3; 0 is Slowness I. |
| `attackSlowByLevel` | `0.25, 0.35, 0.5` | Share by which trailed melee mobs swing less often at levels 1, 2 and 3. |
| `projectileSpeedByLevel` | `0.7, 0.6, 0.5` | Speed of a trailed mob's shot at you at levels 1, 2 and 3, as a share of its normal speed. |
| `range` | `24` | How far trailed creatures may be from you, in blocks. |
| `playerSlowMillis` | `6000` | Longest a player on your trail stays slowed, in milliseconds. |
| `playerImmuneMillis` | `20000` | How long a player cannot be slowed again afterwards, in milliseconds. |
| `playerSlowAmplifier` | `0` | Slowness amplifier on players; 0 is Slowness I. |
| `refreshTicks` | `30` | Ticks each refresh of the slow lasts; refreshed every second. |
| `swingTicks` | `20` | A melee mob's normal ticks between swings, which the attack slow stretches. |

## Crafting {#crafting .pt-4 .pt-md-0}

Hunter leading Crafting makes the **Forged Predator**. [Swap lead to Crafting](/adapt/mutation-abilities/crafting#hunter)

[← Previous](/adapt/mutation-abilities/hunter#chronos "Timeless Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#discovery "Wayfaring Predator")

### Field Dressing

<div class="adapt-demo">
<video aria-label="First-person demonstration of Field Dressing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/1-field-dressing.d7f28456fbfe-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Field Dressing" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/1-field-dressing.74df74d12b58-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Field Dressing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/1-field-dressing-pack.ee87868ee238-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Field Dressing, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/1-field-dressing-pack.ba3b86c2902f-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Field Dressing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/1-field-dressing-plain.63164b526552-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Field Dressing, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/1-field-dressing-plain.e90670080627-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Bulk Artisan](/adapt/17-skill-crafting#bulk-artisan-crafting-bulk-artisan).

Passive: with Field Workshop, a few of the drops from each mob you kill are turned into useful items on the spot: bones into bone meal, string into white wool and rotten flesh into leather. Items Drop to Inventory then sends them to your inventory.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `itemsByLevel` | `4, 8, 16` | Drop items converted per kill at levels 1, 2 and 3. |
| `halfwayTicks` | `6` | Ticks the raw drop flies before it turns into its product where clients draw fly-ins. |

### Lucky Craft

<div class="adapt-demo">
<video aria-label="First-person demonstration of Lucky Craft" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/2-lucky-craft.0e6f0797ffa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Lucky Craft, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/2-lucky-craft-pack.12d3c8cadd5b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Lucky Craft, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/2-lucky-craft-plain.df8710e2a5a3-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Hunter's Luck](/adapt/22-skill-hunter#hunters-luck-hunter-luck) and [Masterwork](/adapt/17-skill-crafting#masterwork-crafting-masterwork).

Hunter's Luck from a hit also raises your Masterwork rolls for a few minutes: gear you craft plain gets a second Masterwork chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.4` | Second Masterwork chance at levels 1, 2 and 3. |
| `windowMillis` | `300000` | How long the luck lasts after the hit, in milliseconds. |

### Honed Focus

<div class="adapt-demo">
<video aria-label="First-person demonstration of Honed Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/3-honed-focus.3878f7970c25-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Honed Focus" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/3-honed-focus.d1a23bfbb501-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Honed Focus, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/3-honed-focus-pack.63c7439e1f72-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Honed Focus, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/3-honed-focus-pack.cba028e4431e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Honed Focus, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/3-honed-focus-plain.8a8ab8918c22-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Honed Focus, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-crafting/3-honed-focus-plain.cfa664f3b731-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: once your Apex Predator stacks on a target reach their cap, each further hit on it with a masterwork weapon (one that rolled a Grand Artisan masterwork bonus) counts as one more stack, up to a few. The more extra durability the masterwork bonus gave, the more extra stacks it allows.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `durabilityPerStepByLevel` | `100, 75, 50` | Masterwork durability per extra ramp step at levels 1, 2 and 3. |
| `maxSteps` | `3` | Most extra ramp steps. |

## Discovery {#discovery .pt-4 .pt-md-0}

Hunter leading Discovery makes the **Wayfaring Predator**. [Swap lead to Discovery](/adapt/mutation-abilities/discovery#hunter)

[← Previous](/adapt/mutation-abilities/hunter#crafting "Forged Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#enchanting "Runic Predator")

### Big Game Compass

<div class="adapt-demo">
<video aria-label="First-person demonstration of Big Game Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/1-big-game-compass.db43675c1fa6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Big Game Compass" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/1-big-game-compass.f0df7878d885-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Big Game Compass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/1-big-game-compass-pack.37849d286859-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Big Game Compass, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/1-big-game-compass-pack.e1d7073955c5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Big Game Compass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/1-big-game-compass-plain.71eb107eed4a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Big Game Compass, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/1-big-game-compass-plain.8f16470120ef-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 7 s, 5 s, 3 s at levels 1, 2 and 3. Requires [Omniscience](/adapt/upgrades/discovery#omniscience-upgraded-discovery-omniscience).

Omniscience points out the biggest wild game near you: a ravager, warden or elder guardian stays on your compass, and the first hoglin, polar bear or other big beast you come near is flagged once.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `7000, 5000, 3000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `64, 96, 128` | How far the quarry is sensed at levels 1, 2 and 3, in blocks. |
| `verticalReach` | `48` | How far above and below you the search reaches, in blocks. |
| `speciesQuietMillis` | `300000` | How long a species of elite game stays quiet after it was flagged, in milliseconds. |

### First Trophy

<div class="adapt-demo">
<video aria-label="First-person demonstration of First Trophy" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/2-first-trophy.bb0a00ff46f2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of First Trophy, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/2-first-trophy-pack.1cce656a34d7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of First Trophy, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/2-first-trophy-plain.8fe0594993a8-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: the first time you kill each kind of mob (the kill Explorer's Luck rewards), it rolls for Stalker's Trail trophies (extra drops and sometimes the mob's head) as if you had sneaked, with a better head chance. If the kill was already a sneaking or long-range kill, you get an extra head roll instead.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `headMultiplierByLevel` | `2, 3, 5` | Times Trophy Skinner's head chance on a first kill at levels 1, 2 and 3. |

### Snare Alarm

<div class="adapt-demo">
<video aria-label="First-person demonstration of Snare Alarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/3-snare-alarm.9b71cb8ab5b9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Snare Alarm" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/3-snare-alarm.b203a8d1ed30-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Snare Alarm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/3-snare-alarm-pack.da7fd2254768-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Snare Alarm, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/3-snare-alarm-pack.470f1d1fadf4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Snare Alarm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/3-snare-alarm-plain.1ed3b4280358-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Snare Alarm, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-discovery/3-snare-alarm-plain.d9e1949fdcd6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Omniscience, when one of your Stalker's Trail snares roots or catches a mob, your action bar shows that mob's direction and distance for a while, as long as you stay within range of it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shownMillisByLevel` | `20000, 40000, 60000` | How long the catch is shown at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `64, 128, 256` | Farthest you can be from the catch at levels 1, 2 and 3, in blocks. |

## Enchanting {#enchanting .pt-4 .pt-md-0}

Hunter leading Enchanting makes the **Runic Predator**. [Swap lead to Enchanting](/adapt/mutation-abilities/enchanting#hunter)

[← Previous](/adapt/mutation-abilities/hunter#discovery "Wayfaring Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#excavation "Earthen Predator")

### Enchanted Quarry

<div class="adapt-demo">
<video aria-label="First-person demonstration of Enchanted Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/1-enchanted-quarry.0b3501ee80cc-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Enchanted Quarry" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/1-enchanted-quarry.07e3d2eb842e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Enchanted Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/1-enchanted-quarry-pack.85149b207292-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Enchanted Quarry, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/1-enchanted-quarry-pack.69a552546669-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Enchanted Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/1-enchanted-quarry-plain.20ce5b951b6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Enchanted Quarry, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/1-enchanted-quarry-plain.554733351c96-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Passive: killing a mob on your blood trail that wears or holds enchanted gear may drop one of that gear's enchantments as an enchanted book, on top of Arcane Siphon's own chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bookChanceByLevel` | `0.75, 0.9, 1` | Chance of the book at levels 1, 2 and 3. |

### Trophy Tome

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/2-trophy-tome.828eab166392-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trophy Tome" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/2-trophy-tome.232f750148d6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Tome, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/2-trophy-tome-pack.020b53602f65-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trophy Tome, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/2-trophy-tome-pack.79109e55cc26-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Tome, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/2-trophy-tome-plain.f687a720905d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trophy Tome, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/2-trophy-tome-plain.23ca5a5bc02b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

A clean kill of big game, from hoglins and ghasts to ravagers, can leave an enchanted book made for that quarry: Smite for the undead, Impaling for sea beasts, Sharpness for the rest.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.35, 0.6, 0.85` | Chance of the book from big game at levels 1, 2 and 3. |
| `eliteChanceShare` | `0.5` | Share of that chance an elite kill, such as a hoglin or ghast, rolls at. |
| `eliteMaxBookLevel` | `2` | Highest book level an elite kill leaves. |

### Rune Trail

<div class="adapt-demo">
<video aria-label="First-person demonstration of Rune Trail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/3-rune-trail.ddb33859d107-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Rune Trail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/3-rune-trail.eeaa940264bd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Rune Trail, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/3-rune-trail-pack.f247e0395734-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Rune Trail, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/3-rune-trail-pack.c77229722704-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Rune Trail, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/3-rune-trail-plain.22b0b2a7f877-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Rune Trail, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-enchanting/3-rune-trail-plain.0e20cfce1f85-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Read the enchantments on a tracked mob and strike it harder while its gear and trail are visible to you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.15, 0.25, 0.4` | Bonus damage to the enchanted mob whose gear you are reading. |
| `shownByLevel` | `1, 2, 99` | Enchantments named at levels 1, 2 and 3; the all-at value or more names every one. |
| `allAt` | `99` | Count at which every enchantment is named. |

## Excavation {#excavation .pt-4 .pt-md-0}

Hunter leading Excavation makes the **Earthen Predator**. [Swap lead to Excavation](/adapt/mutation-abilities/excavation#hunter)

[← Previous](/adapt/mutation-abilities/hunter#enchanting "Runic Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#golemancy "Clockwork Predator")

### Go to Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Go to Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/1-go-to-ground.72ae2dacd1e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Go to Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/1-go-to-ground.83f07c18cfe7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Go to Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/1-go-to-ground-pack.a423dae8c4ea-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Go to Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/1-go-to-ground-pack.afd576ffb0e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Go to Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/1-go-to-ground-plain.c9d8f43fb2fe-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Go to Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/1-go-to-ground-plain.569c36182f7b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 20 s, 16 s, 12 s at levels 1, 2 and 3. Requires [Landshaper](/adapt/upgrades/excavation#landshaper-upgraded-excavation-landshaper) and [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy).

Sneak-dig the ground under you while hunted to sink out of sight for a few seconds. Mobs lose you, your regeneration runs a level stronger, and the ground bursts open when you come up, throwing creatures nearby and arming an ambush hit.

How to use: Sneak and dig the block under you with a shovel.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 16000, 12000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `underTicksByLevel` | `60, 80, 100` | How long the ground stays closed over you at levels 1, 2 and 3, in ticks. |
| `ambushStacksByLevel` | `4, 5, 6` | Apex Predator stacks your first hit after coming up adds at levels 1, 2 and 3. |
| `huntedTicks` | `100` | How long after a hostile targets you that you may still dive, in ticks. |
| `shakeRadius` | `24` | How far around you hunting mobs lose you, in blocks. |
| `regenExtraLevels` | `1` | Levels added to your regeneration while you are under. |
| `minUnderTicks` | `10` | Ticks you must spend under before a jump brings you up. |
| `closeGraceTicks` | `20` | Extra ticks the earth is held beyond your time under, as a safety margin. |
| `burstRadius` | `3` | How far from where you surface creatures are thrown up, in blocks. |
| `burstLift` | `0.6` | Upward speed the burst gives creatures. |
| `ambushTicks` | `60` | How long after coming up your next hit counts as the ambush, in ticks. |
| `preciseMillis` | `2000` | How long a kill by the ambush hit counts as precise, in milliseconds. |

### Grit Blind

<div class="adapt-demo">
<video aria-label="First-person demonstration of Grit Blind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/2-grit-blind.4585832d77e2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Grit Blind" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/2-grit-blind.cb0812306422-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Grit Blind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/2-grit-blind-pack.eb5fe8e8c102-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Grit Blind, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/2-grit-blind-pack.694f21c6e921-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Grit Blind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/2-grit-blind-plain.bb57a09b18dd-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Grit Blind, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/2-grit-blind-plain.999a7caf1321-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Requires [Clod Hurler](/adapt/20-skill-excavation#clod-hurler-excavation-clod-hurler) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Clods you hurl burst into grit in the creature's face. It loses you and cannot notice you beyond a few blocks, and your first hit on it starts your Apex Predator ramp partway up and counts as unseen.

How to use: Dig soft ground with a shovel while a mob is in sight.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blindTicksByLevel` | `40, 60, 80` | How long a hit creature stays blind at levels 1, 2 and 3, in ticks. |
| `rampShareByLevel` | `0.3, 0.4, 0.5` | Share of your Apex Predator cap the first hit opens at, at levels 1, 2 and 3. |
| `maxTargetRange` | `3` | Farthest a blind creature can take a new target, in blocks. |
| `perMobCooldownTicks` | `160` | Time before the same creature can be blinded again, in ticks. |
| `playerBlindTicks` | `20` | How long a hit player is blind, in ticks. |
| `playerStackCap` | `2` | Most Apex Predator stacks the opener builds on a player. |
| `preciseMillis` | `2000` | How long a kill by the opening hit counts as precise, in milliseconds. |

### Tripping Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Tripping Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/3-tripping-ground.f8b274e616c0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Tripping Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/3-tripping-ground.744650da5558-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Tripping Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/3-tripping-ground-pack.e7bd0cd61e3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Tripping Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/3-tripping-ground-pack.6733a8bd782d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Tripping Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/3-tripping-ground-plain.b5f6571a06f0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Tripping Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-excavation/3-tripping-ground-plain.74e01893fe60-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Requires [Earth Mover](/adapt/20-skill-excavation#earth-mover-excavation-earth-mover) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

Earth Mover holds the creatures you are hunting where they stand instead of throwing them back, and adds Apex Predator stacks on each. The rest of the wave is thrown as usual.

How to use: Sneak-right-click the air with a shovel near creatures you hold stacks on.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tripTicksByLevel` | `20, 30, 40` | How long a held creature cannot move or attack at levels 1, 2 and 3, in ticks. |
| `stacksByLevel` | `2, 3, 4` | Apex Predator stacks each held creature gains at levels 1, 2 and 3. |
| `perMobCooldownTicks` | `120` | Time before the same creature can be tripped again, in ticks. |
| `maxQuarryPerWave` | `3` | Most quarry one wave holds. |

## Golemancy {#golemancy .pt-4 .pt-md-0}

Hunter leading Golemancy makes the **Clockwork Predator**. [Swap lead to Golemancy](/adapt/mutation-abilities/golemancy#hunter)

[← Previous](/adapt/mutation-abilities/hunter#excavation "Earthen Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#herbalism "Verdant Predator")

### Shared Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shared Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/1-shared-instinct.62376a68d4c9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shared Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/1-shared-instinct.28eb97929639-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shared Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/1-shared-instinct-pack.cde9a0db8b3a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shared Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/1-shared-instinct-pack.e12cd460147c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shared Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/1-shared-instinct-plain.aabfc69d7ba8-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shared Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/1-shared-instinct-plain.be1ca51f8092-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a hit you take sets off Blood Frenzy, your golems near you get Strength and Speed for a few seconds. When it sets off Hunter's Resistance, they also get your Resistance for part of its time.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `8, 12, 16` | How far from you golems share the buffs at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.7, 0.85, 1` | Share of the buff's length the golems get at levels 1, 2 and 3. |
| `frenzyTicks` | `100` | Full length of the strength and speed golems take from Blood Frenzy, in ticks. |

### Gatherer Spoils

<div class="adapt-demo">
<video aria-label="First-person demonstration of Gatherer Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/2-gatherer-spoils.ad03201e929c-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Gatherer Spoils" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/2-gatherer-spoils.dd395dfd7f08-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Gatherer Spoils, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/2-gatherer-spoils-pack.20947405fa9f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Gatherer Spoils, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/2-gatherer-spoils-pack.bb0341673592-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Gatherer Spoils, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/2-gatherer-spoils-plain.8789c230119d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Gatherer Spoils, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/2-gatherer-spoils-plain.8d79a666edf8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Items Drop to Inventory](/adapt/22-skill-hunter#items-drop-to-inventory-hunter-drop-to-inventory).

Passive: when you kill a mob and its drops do not all fit in your inventory, the rest land beside your nearest Gatherer golem (a golem with Forgemaster's Gatherer Core) instead of at your feet, for it to gather.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `24, 36, 48` | How far your Gatherer golem may be at levels 1, 2 and 3, in blocks. |

### Iron Adrenaline

<div class="adapt-demo">
<video aria-label="First-person demonstration of Iron Adrenaline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/3-iron-adrenaline.7a0cf07baef0-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Iron Adrenaline, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/3-iron-adrenaline-pack.bcb450bd115a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Iron Adrenaline, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-golemancy/3-iron-adrenaline-plain.f24f5de42e93-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Blood Frenzy, your melee hits deal extra damage while your nearest golem is more hurt than you. The bonus grows with the gap, as if Blood Frenzy's low-health boost read the golem's health instead of yours.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `6, 8, 10` | How far your golem may be at levels 1, 2 and 3, in blocks. |
| `weightByLevel` | `0.5, 0.75, 1` | Weight of the golem's missing health at levels 1, 2 and 3. |

## Herbalism {#herbalism .pt-4 .pt-md-0}

Hunter leading Herbalism makes the **Verdant Predator**. [Swap lead to Herbalism](/adapt/mutation-abilities/herbalism#hunter)

[← Previous](/adapt/mutation-abilities/hunter#golemancy "Clockwork Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#kinetics "Kinetic Predator")

### Swarm Call

<div class="adapt-demo">
<video aria-label="First-person demonstration of Swarm Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/1-swarm-call.b1911c105703-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Swarm Call" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/1-swarm-call.19b829631d67-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Swarm Call, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/1-swarm-call-pack.08c6c847b44f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Swarm Call, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/1-swarm-call-pack.634583866e22-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Swarm Call, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/1-swarm-call-plain.4582b33cf7e5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Swarm Call, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/1-swarm-call-plain.f8a49ded0db0-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 12 s, 10 s at levels 1, 2 and 3. Requires [Wildgrowth](/adapt/upgrades/herbalism#wildgrowth-upgraded-herbalism-wildgrowth).

When something hurts you with a plant within 8 blocks, bees burst out of the plant and sting it for 6 seconds. The swarm's damage is capped and the bees die to any hit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 12000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `beesByLevel` | `3, 5, 8` | Bees conjured at levels 1, 2 and 3. |
| `damageCapByLevel` | `24, 30, 36` | Most damage one swarm deals to a creature at levels 1, 2 and 3. |
| `plantReach` | `8` | How far from you a plant can be for the bees to rise from it, in blocks. |
| `swarmTicks` | `120` | Ticks the swarm lasts before the bees vanish. |
| `stingsPerSecond` | `3` | Stings the whole swarm lands per second on a creature. |
| `stingDamage` | `2` | Damage of one sting on a creature. |
| `poisonTicks` | `80` | Ticks of poison one sting gives a creature. |
| `poisonAmplifier` | `0` | Poison level a sting gives a creature, 0 being level I. |
| `playerStingsPerSecond` | `1` | Stings the whole swarm lands per second on a player. |
| `playerDamage` | `1` | Damage of one sting on a player. |
| `playerDamageCap` | `6` | Most damage one swarm deals to a player. |
| `beeHealth` | `2` | Health of a conjured bee; any hit kills it. |
| `stingReach` | `3` | Blocks from the attacker a bee must be within to sting. |
| `flightSpeed` | `1.4` | Speed the bees fly at. |

### Bramble Ground

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bramble Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/2-bramble-ground.4f5e3f88ca98-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bramble Ground" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/2-bramble-ground.55e374112f8e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bramble Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/2-bramble-ground-pack.45e054d07acc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bramble Ground, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/2-bramble-ground-pack.02c5573c3a61-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bramble Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/2-bramble-ground-plain.c3237fb8f288-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bramble Ground, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/2-bramble-ground-plain.7661348ef520-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Wildgrowth](/adapt/upgrades/herbalism#wildgrowth-upgraded-herbalism-wildgrowth) and [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

While Wildgrowth's aura runs, hostile mobs near you that stand on or beside plants are seized by roots and put on your blood trail. Your hits on a rooted mob add an extra Apex Predator stack.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `6, 8, 10` | How far from you creatures are seized at levels 1, 2 and 3, in blocks. |
| `pulseTicks` | `40` | Ticks between pulses. |
| `rootTicksByLevel` | `30, 40, 50` | How long a creature stays rooted at levels 1, 2 and 3, in ticks. |
| `recatchMillis` | `8000` | Milliseconds before the same creature can be rooted again. |
| `maxPerPulse` | `6` | Most creatures one pulse roots. |
| `plantReach` | `1` | How far from the creature a plant may stand for its roots to rise, in blocks. |
| `extraStacks` | `1` | Apex Predator stacks added to each of your hits on a rooted creature. |

### Hunter's Larder

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunter&#x27;s Larder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/3-hunters-larder.443558bf3064-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunter&#x27;s Larder" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/3-hunters-larder.effd950a47cc-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hunter&#x27;s Larder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/3-hunters-larder-pack.77caaedb6d0c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hunter&#x27;s Larder, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/3-hunters-larder-pack.c7e8c8107a1b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hunter&#x27;s Larder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/3-hunters-larder-plain.9d64f5be33ec-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hunter&#x27;s Larder, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-herbalism/3-hunters-larder-plain.9e7bd64d0da4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy) and [Iron Stomach](/adapt/upgrades/herbalism#iron-stomach-upgraded-herbalism-iron-stomach).

Blood Frenzy costs food instead of Hunger or Poison, and hits Iron Stomach absorbs still set it off. The first food you finish in each frenzy heals you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `foodCost` | `2` | Food points each frenzy costs; no frenzy fires below this. |
| `healPerFood` | `1` | Health healed per food point the first meal of a frenzy restores. |
| `healCap` | `6` | Most health the first meal of a frenzy heals. |
| `pvpHealCap` | `3` | Most health that meal heals when a player hit you recently. |
| `pvpWindowMillis` | `10000` | How long after a hit from a player the lower heal cap applies, in milliseconds. |

## Kinetics {#kinetics .pt-4 .pt-md-0}

Hunter leading Kinetics makes the **Kinetic Predator**. [Swap lead to Kinetics](/adapt/mutation-abilities/kinetics#hunter)

[← Previous](/adapt/mutation-abilities/hunter#herbalism "Verdant Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#nether "Infernal Predator")

### Wounded Charge

<div class="adapt-demo">
<video aria-label="First-person demonstration of Wounded Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/1-wounded-charge.76d5359396a9-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Wounded Charge" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/1-wounded-charge.f306c24cd353-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Wounded Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/1-wounded-charge-pack.131b97bb0615-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Wounded Charge, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/1-wounded-charge-pack.a75f4dd53e48-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Wounded Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/1-wounded-charge-plain.16a3eeaafd97-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Wounded Charge, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/1-wounded-charge-plain.477f5e200019-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy) and [Lancer](/adapt/upgrades/kinetics#lancer-upgraded-kinetics-lancer).

The speed burst Blood Frenzy gives you after a hit counts as a charge: your next spear hit within 3 seconds deals part of Lancer's full charge damage.

How to use: Take a hit that sets off Blood Frenzy, then thrust your spear within 3 seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillis` | `3000` | How long after the hit the charge waits for a spear hit, in milliseconds. |
| `chargeShareByLevel` | `0.5, 0.75, 1` | Share of Lancer's full charge damage the hit deals at levels 1, 2 and 3. |

### Stooping Strike

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stooping Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/2-stooping-strike.5d83de6f4e05-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stooping Strike" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/2-stooping-strike.55d8f9037843-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stooping Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/2-stooping-strike-pack.ff685bd56b6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stooping Strike, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/2-stooping-strike-pack.b76df89fa657-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stooping Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/2-stooping-strike-plain.91a190e39622-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stooping Strike, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/2-stooping-strike-plain.f8af180aeb99-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Comet](/adapt/upgrades/kinetics#comet-upgraded-kinetics-comet) and [Apex Predator](/adapt/upgrades/hunter#apex-predator-upgraded-hunter-apex-predator).

A landed mace smash adds Apex Predator stacks for the height you fell, ready for your next hit, and gives back the wind charge you threw to climb.

How to use: Smash a creature with a mace after a fall. Throw a wind charge in the 5 seconds before to get one back.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `blocksPerStackByLevel` | `3, 2.5, 2` | Blocks of fall that earn one Apex Predator stack at levels 1, 2 and 3. |
| `bigGameMultiplier` | `2` | Multiplier on the stacks a smash on big game earns. |
| `smashRampShare` | `0.5` | Share of the ramp cap a smash's own hit may use. |
| `playerSmashStacks` | `2` | Most ramp stacks a smash on a player uses. |
| `playerShare` | `0.5` | Share of the stacks a smash on a player earns. |
| `refundWindowMillis` | `5000` | How long after throwing a wind charge a smash still gives it back, in milliseconds. |

### Run Through

<div class="adapt-demo">
<video aria-label="First-person demonstration of Run Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/3-run-through.083d75372783-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Run Through" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/3-run-through.de582a86ed48-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Run Through, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/3-run-through-pack.215f1427acff-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Run Through, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/3-run-through-pack.bdd00cefc6f2-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Run Through, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/3-run-through-plain.024b4595426c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Run Through, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-kinetics/3-run-through-plain.436a6fc8f380-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 3 s, 2.5 s, 2 s at levels 1, 2 and 3. Requires [Lancer](/adapt/upgrades/kinetics#lancer-upgraded-kinetics-lancer) and [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

A fast spear hit that kills or badly wounds keeps your speed and also strikes the next creature ahead.

How to use: Charge a creature with a spear at 0.3 blocks per tick or faster and leave it dead or under half health.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `3000, 2500, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `3, 4, 5` | Blocks past the first target that the spear still reaches at levels 1, 2 and 3. |
| `shareByLevel` | `0.6, 0.8, 1` | Share of the first hit's damage the second creature takes at levels 1, 2 and 3. |
| `minSpeed` | `0.3` | Slowest spear hit that runs through, in blocks per tick. |
| `woundedBelow` | `0.5` | Share of its maximum health a creature must be left under for the hit to run through. |
| `lineWidth` | `1` | How far to either side of the charge line a creature still counts as in line, in blocks. |

## Nether {#nether .pt-4 .pt-md-0}

Hunter leading Nether makes the **Infernal Predator**. [Swap lead to Nether](/adapt/mutation-abilities/nether#hunter)

[← Previous](/adapt/mutation-abilities/hunter#kinetics "Kinetic Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#pickaxes "Deep Predator")

### Fire Blooded

<div class="adapt-demo">
<video aria-label="First-person demonstration of Fire Blooded" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/1-fire-blooded.bd70e1445b53-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Fire Blooded" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/1-fire-blooded.906b587120bd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Fire Blooded, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/1-fire-blooded-pack.3198b2789c67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Fire Blooded, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/1-fire-blooded-pack.eba47b79dc80-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Fire Blooded, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/1-fire-blooded-plain.8a36ec6a5319-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Fire Blooded, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/1-fire-blooded-plain.0bbb73f975d3-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy).

Strike a burning wild monster to start Blood Frenzy. Lava and magma also set it off.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalMillisByLevel` | `3000, 2000, 1000` | Shortest time between two burns that count as a hit at levels 1, 2 and 3, in milliseconds. |

### Nether Trophies

<div class="adapt-demo">
<video aria-label="First-person demonstration of Nether Trophies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/2-nether-trophies.678580482146-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Nether Trophies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/2-nether-trophies.e4cbc4c8c568-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Nether Trophies, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/2-nether-trophies-pack.b5db85af64f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Nether Trophies, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/2-nether-trophies-pack.3f260ba7d5c4-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Nether Trophies, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/2-nether-trophies-plain.3cf983242d48-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Nether Trophies, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/2-nether-trophies-plain.9fde9d13ff67-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: your Stalker's Trail trophy kills (kills made while sneaking or with a long-range shot) of blazes, ghasts and wither skeletons may drop an extra blaze rod, ghast tear or wither skeleton skull.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.15, 0.25, 0.4` | Chance of the extra rare drop at levels 1, 2 and 3. |

### Ember Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ember Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/3-ember-snare.5f7588a01436-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ember Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/3-ember-snare.f064380b542a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ember Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/3-ember-snare-pack.4142445d5a17-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ember Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/3-ember-snare-pack.8ef7e887b385-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ember Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/3-ember-snare-plain.9ed07d8e863f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ember Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-nether/3-ember-snare-plain.2f44fd0d1478-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a mob your snare roots or catches (Stalker's Trail snares, set by right-clicking a block with a crafted snare) is set on fire for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `fireTicksByLevel` | `80, 120, 180` | How long the caught mob burns at levels 1, 2 and 3, in ticks. |

## Pickaxes {#pickaxes .pt-4 .pt-md-0}

Hunter leading Pickaxes makes the **Deep Predator**. [Swap lead to Pickaxes](/adapt/mutation-abilities/pickaxe#hunter)

[← Previous](/adapt/mutation-abilities/hunter#nether "Infernal Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#ranged "Far-Sighted Predator")

### Spawner Hunt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spawner Hunt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/1-spawner-hunt.92283283ad3f-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spawner Hunt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/1-spawner-hunt.371143ea2a18-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spawner Hunt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/1-spawner-hunt-pack.8351ed4a9b51-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spawner Hunt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/1-spawner-hunt-pack.4a161ddc2e8b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spawner Hunt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/1-spawner-hunt-plain.899ff7386d88-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spawner Hunt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/1-spawner-hunt-plain.0e0958de506b-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: once you have killed enough mobs that came out of one spawner, breaking that spawner with any pickaxe drops it as an item, with no Silk Touch or sneaking needed. Its kill count then starts over.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `killsByLevel` | `24, 16, 10` | Kills from one spawner needed at levels 1, 2 and 3. |
| `spawnerReach` | `4` | How far from a spawned mob its spawner is looked for, in blocks. |
| `maxTracked` | `4096` | Spawner mobs remembered at once. |

### Stone Trail

<div class="adapt-demo">
<video aria-label="First-person demonstration of Stone Trail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/2-stone-trail.edbcf3678220-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Stone Trail" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/2-stone-trail.af31ba8790bf-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Stone Trail, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/2-stone-trail-pack.c3457240b533-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Stone Trail, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/2-stone-trail-pack.68579ef22c71-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Stone Trail, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/2-stone-trail-plain.876118c96454-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Stone Trail, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/2-stone-trail-plain.4bd69de39176-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Passive: when the nearest mob on your blood trail is hidden from you behind a few solid blocks, it glows red for you through them, so you can keep following it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `throughBlocksByLevel` | `8, 16, 24` | Most solid blocks the glow shows through at levels 1, 2 and 3. |
| `maxDistance` | `48` | Farthest prey that can glow through rock, in blocks. |

### Hard Hide

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hard Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/3-hard-hide.6703e329dc6a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hard Hide" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/3-hard-hide.c285154de111-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hard Hide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/3-hard-hide-pack.022dee860e67-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hard Hide, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/3-hard-hide-pack.73ea8e170573-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hard Hide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/3-hard-hide-plain.16acd8b8f915-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hard Hide, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-pickaxe/3-hard-hide-plain.add670a92743-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. Cooldown: 4 s, 3 s, 2 s at levels 1, 2 and 3. Requires [Eternal Pick](/adapt/upgrades/pickaxe#eternal-pick-upgraded-pickaxe-eternal-pick).

Mine natural ore to build Stone Skin before a fight. Hits taken just after mining also build it, up to the Eternal Pick limit.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `4000, 3000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `miningMillis` | `3000` | How long after a pickaxe break you count as mining, in milliseconds. |

## Ranged {#ranged .pt-4 .pt-md-0}

Hunter leading Ranged makes the **Far-Sighted Predator**. [Swap lead to Ranged](/adapt/mutation-abilities/ranged#hunter)

[← Previous](/adapt/mutation-abilities/hunter#pickaxes "Deep Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#rift "Rifted Predator")

### Called Shot

<div class="adapt-demo">
<video aria-label="First-person demonstration of Called Shot" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/1-called-shot.c9c69d61cb5d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Called Shot, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/1-called-shot-pack.1b3f40de4643-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Called Shot, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/1-called-shot-plain.4852ced175ab-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: while you hold a Tracker's Compass set to a kind of mob, the nearest wild one of that kind glows gold for you, far beyond the compass's range. With the compass in your off hand, start drawing a bow while aiming at the glowing mob, and the arrow you shoot curves onto it.

| Key | Default | What it does |
|---|---|---|
| `glowRangeAtFirstLevel` | `96` | How far the quarry glows for you at level 1, in blocks. |
| `glowRangeAtTopLevel` | `128` | How far the quarry glows for you at the top level, in blocks. |
| `lockRangeAtFirstLevel` | `40` | Farthest a drawn bow locks on at level 1, in blocks. |
| `lockRangeAtTopLevel` | `64` | Farthest a drawn bow locks on at the top level, in blocks. |
| `aimConeDegrees` | `12` | Widest angle between your aim and the quarry that still locks, in degrees. |
| `rescanPulses` | `6` | Glow pulses a found quarry, or finding none, is kept before the area is searched again. |
| `lockMillis` | `4000` | How long a lock waits for the shot, in milliseconds. |
| `maxFlightMillis` | `6000` | Longest a called arrow steers, in milliseconds. |
| `initialArcDistance` | `12` | Distance the opening curve lasts, in blocks. |
| `initialArcControlDistance` | `8` | How far ahead the opening curve bends from, in blocks. |
| `lungeRadius` | `2.5` | Distance from the quarry where the arrow turns hardest, in blocks. |
| `turnDegreesPerTick` | `10` | Steering per tick in flight, in degrees. |
| `lungeTurnDegreesPerTick` | `18` | Steering per tick near the quarry, in degrees. |
| `cooldownMillis` | `0` | Cooldown after a called shot, in milliseconds. |
| `launchers` | `"minecraft:bow"` | Item ids or #tags of the bows, crossbows and other launchers it works with, modded ones included; * for any. |
| `projectiles` | `"minecraft:arrow", "minecraft:spectral_arrow", "#minecraft:arrows", "minecraft:trident"` | Entity or item ids or #tags of the projectiles it works with, such as minecraft:trident or #minecraft:arrows; * for any. |

### Spooked Draw

<div class="adapt-demo">
<video aria-label="First-person demonstration of Spooked Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/2-spooked-draw.17ef7d8591a2-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Spooked Draw" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/2-spooked-draw.6d57ef579842-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Spooked Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/2-spooked-draw-pack.2ad1f33c0cd3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Spooked Draw, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/2-spooked-draw-pack.acbc33f241f6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Spooked Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/2-spooked-draw-plain.95eb1a29eb22-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Spooked Draw, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/2-spooked-draw-plain.a4e46775450f-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 12 s, 9 s, 6 s at levels 1, 2 and 3.

Passive: after any hit you take, the next arrow you shoot within a few seconds flies faster, and the target it strikes is rooted (stopped in place) for a moment.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `12000, 9000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `windowMillisByLevel` | `6000, 9000, 12000` | How long after the hit the arrow is on edge at levels 1, 2 and 3, in milliseconds. |
| `speedFactor` | `1.5` | How many times as fast the edged arrow flies. |
| `pinTicks` | `40` | How long a struck target is pinned, in ticks. |
| `flightTicks` | `200` | How long an edged arrow keeps its pin, in ticks. |
| `maxArrows` | `256` | Edged arrows in flight at once on the server. |

### Long Game

<div class="adapt-demo">
<video aria-label="First-person demonstration of Long Game" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/3-long-game.7f3646231527-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Long Game, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/3-long-game-pack.c50ffd3a6a13-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Long Game, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-ranged/3-long-game-plain.3ab635ac073e-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: with Apex Predator, your arrows and other projectiles deal extra damage to big game (ravagers, iron golems, wardens, elder guardians and bosses).

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bigGameBonus` | `0.6` | Full bonus on big game, as Big Game Hunter gives in melee at its top level. 0.6 is 60%. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of the full bonus at levels 1, 2 and 3. |

## Rift {#rift .pt-4 .pt-md-0}

Hunter leading Rift makes the **Rifted Predator**. [Swap lead to Rift](/adapt/mutation-abilities/rift#hunter)

[← Previous](/adapt/mutation-abilities/hunter#ranged "Far-Sighted Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#seaborne "Tidal Predator")

### Pearl Yank

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Yank" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/1-pearl-yank.ecd901053458-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Yank" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/1-pearl-yank.e023a91162fb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pearl Yank, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/1-pearl-yank-pack.2cb31d89e669-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pearl Yank, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/1-pearl-yank-pack.842a460d471c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pearl Yank, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/1-pearl-yank-plain.f9b987957935-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pearl Yank, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/1-pearl-yank-plain.0335837f3b2d-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 15 s, 10 s, 6 s at levels 1, 2 and 3. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Passive: when an ender pearl you throw lands, the nearest mob on your blood trail within range is teleported to the landing spot too, so it arrives right beside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `15000, 10000, 6000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `16, 24, 32` | Farthest trailed mob the pearl pulls at levels 1, 2 and 3, in blocks. |

### Hunted Blink

<div class="adapt-demo">
<video aria-label="First-person demonstration of Hunted Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/2-hunted-blink.16183ae350db-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Hunted Blink" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/2-hunted-blink.baa7d5958443-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Hunted Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/2-hunted-blink-pack.febbcf344def-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Hunted Blink, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/2-hunted-blink-pack.86a7208b01ef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Hunted Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/2-hunted-blink-plain.9f70187242a7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Hunted Blink, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/2-hunted-blink-plain.4f0490ff40c6-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a hit you take sets off Blood Frenzy, Phase Step's blink (double jump to teleport ahead) is ready again at once, at most once every few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `intervalMillisByLevel` | `8000, 6000, 4000` | Shortest time between two rearms at levels 1, 2 and 3, in milliseconds. |
| `pipTicks` | `40` | Ticks the readied blink shows at the screen edge where the client draws it. |
| `chainSpeed` | `0.8` | Speed the frenzy burst keeps along the blink when the readied blink fires, in blocks per tick. |

### Pearl Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pearl Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/3-pearl-snare.59d1f028a610-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pearl Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/3-pearl-snare.57fe90bf6c49-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pearl Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/3-pearl-snare-pack.81e1ca00511f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pearl Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/3-pearl-snare-pack.f82439621887-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pearl Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/3-pearl-snare-plain.20893ca5306b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pearl Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-rift/3-pearl-snare-plain.c7df8bc16db9-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

After your snare catches something, an ender pearl thrown toward it rifts you straight to the trapped mob.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `tagMillisByLevel` | `20000, 35000, 50000` | How long the tag lasts at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `32, 48, 64` | Farthest the snared mob may be when you throw, at levels 1, 2 and 3, in blocks. |
| `aimDegrees` | `30` | How far off the bearing to the snared mob a pearl may be thrown and still count, in degrees. |

## Seaborne {#seaborne .pt-4 .pt-md-0}

Hunter leading Seaborne makes the **Tidal Predator**. [Swap lead to Seaborne](/adapt/mutation-abilities/seaborne#hunter)

[← Previous](/adapt/mutation-abilities/hunter#rift "Rifted Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#stealth "Silent Predator")

### Blood in the Water

<div class="adapt-demo">
<video aria-label="First-person demonstration of Blood in the Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/1-blood-in-the-water.2be9e0bc3f82-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Blood in the Water" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/1-blood-in-the-water.3c7b8436e4c1-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Blood in the Water, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/1-blood-in-the-water-pack.f0120c9c345f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Blood in the Water, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/1-blood-in-the-water-pack.3b3a8a670a2a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Blood in the Water, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/1-blood-in-the-water-plain.f9b919551683-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Blood in the Water, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/1-blood-in-the-water-plain.52b74c918919-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 2 s. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Passive: when you hit a mob on your blood trail while it is in water, nearby dolphins and axolotls attack it, and it gets Slowness for a few seconds so it cannot outswim you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `huntersByLevel` | `2, 3, 5` | Dolphins and axolotls sent at levels 1, 2 and 3. |
| `reachByLevel` | `12, 18, 24` | How far the sea hunters answer at levels 1, 2 and 3, in blocks. |
| `slowTicks` | `100` | How long the prey is slowed, in ticks. |
| `slowAmplifier` | `1` | Amplifier of the prey's slowness. |

### Shark Burst

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shark Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/2-shark-burst.71e718ae3aaa-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shark Burst" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/2-shark-burst.229fa38155ae-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shark Burst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/2-shark-burst-pack.8241e84efa41-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shark Burst, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/2-shark-burst-pack.1518bcce1cdb-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shark Burst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/2-shark-burst-plain.a97ea3f58935-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shark Burst, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/2-shark-burst-plain.d1c9d3b692ae-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s.

Passive: when you take a hit while in water, you are thrown forward where you look and get Dolphin's Grace for a moment, so you can dart away.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `speedByLevel` | `1.5, 2, 2.5` | How many times normal swim speed the burst reaches at levels 1, 2 and 3. |
| `swimSpeed` | `0.4` | Normal swim speed the burst multiplies, in blocks per tick. |
| `burstTicks` | `40` | How long the burst keeps you gliding through water, in ticks. |

### Sea Trophies

<div class="adapt-demo">
<video aria-label="First-person demonstration of Sea Trophies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/3-sea-trophies.b261a00f9831-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Sea Trophies" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/3-sea-trophies.ada0c140b27a-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Sea Trophies, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/3-sea-trophies-pack.63e43adbf0e1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Sea Trophies, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/3-sea-trophies-pack.d85ececefc3b-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Sea Trophies, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/3-sea-trophies-plain.1e7285abd710-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Sea Trophies, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-seaborne/3-sea-trophies-plain.540c869938c4-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: your Stalker's Trail trophy kills (made while sneaking or with a long-range shot) of mobs in water may drop a prismarine shard or an ink sac, and rarely a nautilus shell, or a trident from a drowned.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `rareChanceByLevel` | `0.08, 0.15, 0.25` | Chance of the rare trophy at levels 1, 2 and 3. |
| `commonChance` | `0.5` | Chance of prismarine or an ink sac. |

## Stealth {#stealth .pt-4 .pt-md-0}

Hunter leading Stealth makes the **Silent Predator**. [Swap lead to Stealth](/adapt/mutation-abilities/stealth#hunter)

[← Previous](/adapt/mutation-abilities/hunter#seaborne "Tidal Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#swords "Bladed Predator")

### Ambush Instinct

<div class="adapt-demo">
<video aria-label="First-person demonstration of Ambush Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/1-ambush-instinct.38ad09cda6b5-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Ambush Instinct" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/1-ambush-instinct.2bd2eedafc60-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Ambush Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/1-ambush-instinct-pack.e1fb3b35ae42-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Ambush Instinct, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/1-ambush-instinct-pack.e7eb66376b1e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Ambush Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/1-ambush-instinct-plain.0eb9331de248-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Ambush Instinct, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/1-ambush-instinct-plain.b4023a561439-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: when a hit you take turns you invisible through Vanishing Step, mobs near you that are hunting you lose track of you, and no mob can make you its target for a few seconds after.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `hiddenMillisByLevel` | `4000, 6000, 9000` | How long mobs cannot pick you up at levels 1, 2 and 3, in milliseconds. |
| `dropRadius` | `24` | How far around you hunting mobs drop you, in blocks. |

### Smoke Flight

<div class="adapt-demo">
<video aria-label="First-person demonstration of Smoke Flight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/2-smoke-flight.c678dcc2fadf-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Smoke Flight" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/2-smoke-flight.353bd7ea3046-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Smoke Flight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/2-smoke-flight-pack.14e0e4b539da-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Smoke Flight, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/2-smoke-flight-pack.c68921bc1af5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Smoke Flight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/2-smoke-flight-plain.d4ed8d187765-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Smoke Flight, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/2-smoke-flight-plain.70ffebe87fed-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 20 s, 14 s, 10 s at levels 1, 2 and 3.

Passive: when a hit you take sets off Blood Frenzy and you carry gunpowder, one is used to leave a smoke cloud where you stand for a few seconds. Mobs inside it lose track of any player and cannot pick a new player target.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `20000, 14000, 10000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `cloudRadius` | `3` | Radius of the smoke cloud, in blocks. |
| `cloudMillis` | `6000` | How long the smoke cloud lasts, in milliseconds. |
| `maxClouds` | `32` | Smoke clouds on the server at once. |

### Shadow Mend

<div class="adapt-demo">
<video aria-label="First-person demonstration of Shadow Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/3-shadow-mend.c0a8b5ef5ff1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Shadow Mend" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/3-shadow-mend.ee6b7d907d55-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Shadow Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/3-shadow-mend-pack.89cc9dd25895-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Shadow Mend, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/3-shadow-mend-pack.ca4e9f92c7e3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Shadow Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/3-shadow-mend-plain.80ce36ab47c3-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Shadow Mend, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-stealth/3-shadow-mend-plain.378969f8c907-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Blood Frenzy](/adapt/upgrades/hunter#blood-frenzy-upgraded-hunter-blood-frenzy).

Blood Frenzy's regeneration after a hit is one level stronger and lasts longer while you sneak, are invisible or stand in a Smoke Flight cloud.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `lengthByLevel` | `1.25, 1.5, 2` | How many times as long the regeneration lasts at levels 1, 2 and 3. |

## Swords {#swords .pt-4 .pt-md-0}

Hunter leading Swords makes the **Bladed Predator**. [Swap lead to Swords](/adapt/mutation-abilities/swords#hunter)

[← Previous](/adapt/mutation-abilities/hunter#stealth "Silent Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#taming "Wild Predator")

### Patient Kill

<div class="adapt-demo">
<video aria-label="First-person demonstration of Patient Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/1-patient-kill.e8ca5a90e545-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Patient Kill" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/1-patient-kill.12fe2313b7a7-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Patient Kill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/1-patient-kill-pack.1b37e75f2645-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Patient Kill, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/1-patient-kill-pack.a82446e11123-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Patient Kill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/1-patient-kill-plain.15cc6d5ca743-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Patient Kill, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/1-patient-kill-plain.3e015b26f3d5-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Duelist's Verdict, a sword hit that would leave its target below a share of its maximum health kills it outright. The share grows with each Apex Predator stack you have on that target (one per hit in a row on it), up to a cap.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `perStackByLevel` | `0.03, 0.045, 0.06` | Finishing threshold added per stack at levels 1, 2 and 3. 0.02 is 2% of its health. |
| `capByLevel` | `0.2, 0.3, 0.4` | Highest finishing threshold at levels 1, 2 and 3. |
| `notchTicks` | `80` | Ticks the finish line stays on the target's health bar after a hit where clients draw marks. |

### Trail Closer

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Closer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/2-trail-closer.22d448343ff1-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Closer" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/2-trail-closer.dde393568cc5-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trail Closer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/2-trail-closer-pack.33edc7d0d87c-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trail Closer, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/2-trail-closer-pack.a4962770392d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trail Closer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/2-trail-closer-plain.7ef86d3770f7-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trail Closer, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/2-trail-closer-plain.4de5d62e54aa-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. Cooldown: 2 s. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Passive: when you sprint and hit a target on your blood trail with a sword, you are pushed farther forward on top of Lunge Strike's lunge (the dash a sprinting sword hit gives), so you stay on it.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `2000, 2000, 2000` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraBlocksByLevel` | `2, 3, 5` | Extra lunge at levels 1, 2 and 3, in blocks. |
| `surgePerBlock` | `0.3` | Push given per block of extra lunge. |

### Desperate Bleed

<div class="adapt-demo">
<video aria-label="First-person demonstration of Desperate Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/3-desperate-bleed.2214e9ca97f6-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Desperate Bleed" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/3-desperate-bleed.64ac16f93742-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Desperate Bleed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/3-desperate-bleed-pack.9f6545e6913f-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Desperate Bleed, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/3-desperate-bleed-pack.cb0b9ee988f3-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Desperate Bleed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/3-desperate-bleed-plain.7ed20296d9ba-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Desperate Bleed, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-swords/3-desperate-bleed-plain.ab39464e44b8-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown. Requires [Witherblade](/adapt/upgrades/swords#witherblade-upgraded-swords-witherblade).

Witherblade wounds on monsters last at least half the extra time even at full health. Missing health deepens the wound, including against players.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `extraMillisByLevel` | `1000, 2000, 3000` | Wound time added near zero health at levels 1, 2 and 3, in milliseconds. |

## Taming {#taming .pt-4 .pt-md-0}

Hunter leading Taming makes the **Wild Predator**. [Swap lead to Taming](/adapt/mutation-abilities/taming#hunter)

[← Previous](/adapt/mutation-abilities/hunter#swords "Bladed Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#tragoul "Sanguine Predator")

### Pack Hunt

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Hunt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/1-pack-hunt.8b1ebc5933ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Hunt" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/1-pack-hunt.0ee710dea94c-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Hunt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/1-pack-hunt-pack.a1fd6c246f0a-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Hunt, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/1-pack-hunt-pack.3878b30d9a80-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Hunt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/1-pack-hunt-plain.940a692cb252-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Hunt, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/1-pack-hunt-plain.d59ba4f046bf-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. Cooldown: 5 s.

Passive: a few of your pets near you go after the nearest mob on your blood trail, or, while you hold a Tracker's Compass, the nearest mob of its kind. They never chase far from you, and their bites add to your Apex Predator stacks on it and deal more damage for each stack.

| Key | Default | What it does |
|---|---|---|
| `rangeAtFirstLevel` | `16` | How far from you the pack picks up a quarry at level 1, in blocks. |
| `rangeAtTopLevel` | `32` | How far from you the pack picks up a quarry at the top level, in blocks. |
| `leash` | `32` | Farthest a hunting pet goes from you, in blocks. |
| `recallMargin` | `16` | Extra reach past the leash searched for pets to call back, in blocks. |
| `petsAtFirstLevel` | `2` | Pets that join a hunt at level 1. |
| `petsAtTopLevel` | `4` | Pets that join a hunt at the top level. |
| `perStackAtFirstLevel` | `0.05` | Pet damage added per Apex Predator ramp stack on the quarry at level 1. 0.05 is 5%. |
| `perStackAtTopLevel` | `0.1` | Pet damage added per ramp stack on the quarry at the top level. |
| `cooldownMillis` | `5000` | Cooldown between two hunts, in milliseconds. |

### Pack Adrenaline

<div class="adapt-demo">
<video aria-label="First-person demonstration of Pack Adrenaline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/2-pack-adrenaline.4718e00862e0-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Pack Adrenaline" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/2-pack-adrenaline.d6edc4aa21b9-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Pack Adrenaline, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/2-pack-adrenaline-pack.528acdbbcd79-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Pack Adrenaline, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/2-pack-adrenaline-pack.6e4bf2c6508d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Pack Adrenaline, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/2-pack-adrenaline-plain.1afdbd444cbc-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Pack Adrenaline, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/2-pack-adrenaline-plain.ec313f3a8453-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: when a hit you take sets off Blood Frenzy, your pets near you get Speed and Strength for a few seconds, so they fight harder alongside you.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `radiusByLevel` | `12, 18, 24` | How far from you pets share the frenzy at levels 1, 2 and 3, in blocks. |
| `frenzyTicks` | `100` | Full length of Blood Frenzy's speed and strength for pets, in ticks; pets get half. |

### Trophy Treats

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Treats" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/3-trophy-treats.da9ed1c3c82d-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Treats, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/3-trophy-treats-pack.a7b1008b9238-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Treats, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-taming/3-trophy-treats-plain.9fd2a8516ee0-pov.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: when you make a Stalker's Trail trophy kill (a kill made while sneaking or with a long-range shot), your tamed wolves near the body heal some health and get Strength for a few seconds.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `healByLevel` | `8, 12, 16` | Health each wolf regains at levels 1, 2 and 3. |
| `strengthTicks` | `100` | How long the wolves' strength lasts, in ticks. |
| `feedRadius` | `8` | How far from the body wolves eat, in blocks. |

## TragOul {#tragoul .pt-4 .pt-md-0}

Hunter leading TragOul makes the **Sanguine Predator**. [Swap lead to TragOul](/adapt/mutation-abilities/tragoul#hunter)

[← Previous](/adapt/mutation-abilities/hunter#taming "Wild Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/hunter#unarmed "Iron-Fisted Predator")

### Bleeding Kin

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Kin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/1-bleeding-kin.7da6d138f460-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Kin" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/1-bleeding-kin.869afca51fce-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bleeding Kin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/1-bleeding-kin-pack.f7bc514c5fd5-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bleeding Kin, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/1-bleeding-kin-pack.8da0d3079fee-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bleeding Kin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/1-bleeding-kin-plain.e2c745962667-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bleeding Kin, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/1-bleeding-kin-plain.635fdd2c6219-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Passive: each melee hit on a mob on your blood trail also hurts the nearest other mob of the same kind near it, for a share of the hit's damage.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `reachByLevel` | `8, 12, 16` | How far the kin may be at levels 1, 2 and 3, in blocks. |
| `shareByLevel` | `0.4, 0.55, 0.7` | Share of the hit the kin takes at levels 1, 2 and 3. |

### Bleeding Snare

<div class="adapt-demo">
<video aria-label="First-person demonstration of Bleeding Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/2-bleeding-snare.b2bc6da96bd4-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Bleeding Snare" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/2-bleeding-snare.2789a04131ef-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Bleeding Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/2-bleeding-snare-pack.5274f34fccc4-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Bleeding Snare, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/2-bleeding-snare-pack.9aada073b38d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Bleeding Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/2-bleeding-snare-plain.653b593c57aa-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Bleeding Snare, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/2-bleeding-snare-plain.9515ad9d9e73-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown.

Passive: a mob your snare roots or catches bleeds for a few seconds, losing some health every second, and you heal for whatever it loses.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `drainByLevel` | `1.5, 2.5, 3.5` | Health drained each second at levels 1, 2 and 3. |
| `drains` | `4` | Seconds the snared mob bleeds, about as long as a snare holds it. |

### Trophy Bones

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trophy Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/3-trophy-bones.e4f503f8499a-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trophy Bones" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/3-trophy-bones.9bcdfe0520e6-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trophy Bones, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/3-trophy-bones-pack.29b567a1a852-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trophy Bones, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/3-trophy-bones-pack.dac380b0df8e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trophy Bones, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/3-trophy-bones-plain.0e2da5ea33c2-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trophy Bones, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-tragoul/3-trophy-bones-plain.b2a89a1bc922-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a Stalker's Trail trophy kill (made while sneaking or with a long-range shot) may also drop a Bone Harvest globe, a blood or bone globe that gives you a buff when you pick it up.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `chanceByLevel` | `0.45, 0.65, 0.9` | Chance of the globe at levels 1, 2 and 3. |

## Unarmed {#unarmed .pt-4 .pt-md-0}

Hunter leading Unarmed makes the **Iron-Fisted Predator**. [Swap lead to Unarmed](/adapt/mutation-abilities/unarmed#hunter)

[← Previous](/adapt/mutation-abilities/hunter#tragoul "Sanguine Predator") · [All mutations](/adapt/mutation-abilities) · [Next →](/adapt/mutation-abilities/kinetics#agility "Fleet Meteor")

### Cornered Brawler

<div class="adapt-demo">
<video aria-label="First-person demonstration of Cornered Brawler" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/1-cornered-brawler.47186fe5fdf7-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Cornered Brawler" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/1-cornered-brawler.c0403bee09dd-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Cornered Brawler, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/1-cornered-brawler-pack.7c9419e04798-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Cornered Brawler, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/1-cornered-brawler-pack.3a08cda9c910-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Cornered Brawler, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/1-cornered-brawler-plain.6427255e544b-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Cornered Brawler, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/1-cornered-brawler-plain.ab28af288484-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

First slot. No cooldown.

Passive: with Blood Frenzy, your hits without a weapon deal extra damage the lower your health is. With Unbroken Combo, a hit you take that sets off Blood Frenzy also adds a few combo stacks.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `boostByLevel` | `1.25, 1.5, 2` | How many times Blood Frenzy's low-health boost bare-hand hits get at levels 1, 2 and 3. |
| `stacksByLevel` | `2, 3, 4` | Combo stacks a frenzied hit adds at levels 1, 2 and 3. |

### Trail Pounce

<div class="adapt-demo">
<video aria-label="First-person demonstration of Trail Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/2-trail-pounce.511801afd65b-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Trail Pounce" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/2-trail-pounce.f7cab38da7c8-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Trail Pounce, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/2-trail-pounce-pack.9ebb595520d6-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Trail Pounce, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/2-trail-pounce-pack.6ecad9706322-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Trail Pounce, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/2-trail-pounce-plain.859a03a8f100-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Trail Pounce, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/2-trail-pounce-plain.ee78b489268a-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Second slot. No cooldown. Requires [Stalker's Trail](/adapt/upgrades/hunter#stalkers-trail-upgraded-hunter-stalkers-trail).

Passive: a sprinting hit without a weapon on a target on your blood trail deals extra damage and starts its blood trail over at full length.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `bonusByLevel` | `0.3, 0.45, 0.6` | Extra punch damage at levels 1, 2 and 3. 0.2 is 20%. |

### Clean Fist

<div class="adapt-demo">
<video aria-label="First-person demonstration of Clean Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/3-clean-fist.e1e36d0134f8-pov.webm" muted loop playsinline controls preload="none"></video>
<video aria-label="Third-person demonstration of Clean Fist" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/3-clean-fist.9620faef156e-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="First-person demonstration of Clean Fist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/3-clean-fist-pack.e7441d4aa4ad-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="pack" aria-label="Third-person demonstration of Clean Fist, resource pack" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/3-clean-fist-pack.f174f8a2aa7d-observer.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="First-person demonstration of Clean Fist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/3-clean-fist-plain.53e55dd0dae1-pov.webm" muted loop playsinline controls preload="none"></video>
<video data-client="vanilla" aria-label="Third-person demonstration of Clean Fist, vanilla client" src="https://media.volmitsoftware.com/adapt-assets/demos/mutations/hunter-unarmed/3-clean-fist-plain.de848abeb416-observer.webm" muted loop playsinline controls preload="none"></video>
</div>

Third slot. No cooldown.

Passive: a kill you make with a hit without a weapon rolls for Stalker's Trail trophies (extra drops and sometimes a head) even if you were not sneaking, at a share of the usual trophy chance.

| Key | Default | What it does |
|---|---|---|
| `cooldownMillisByLevel` | `0, 0, 0` | Cooldown after the ability fires, at levels 1, 2 and 3, in milliseconds. |
| `shareByLevel` | `0.5, 0.75, 1` | Share of Stalker's Trail's trophy chance a bare-hand kill rolls at levels 1, 2 and 3. |

## Fuel

An upgrade that overcharges with Hunter's Fuel takes 2 points of hunger. The settings are in `adaptations/adapt/hunter/fuel.toml`.

| Key | Default | What it does |
|---|---|---|
| `hunger` | `2` | Hunger points taken per use. |

## See also

[← Herbalism](/adapt/mutation-abilities/herbalism) · [All mutations](/adapt/mutation-abilities) · [Kinetics →](/adapt/mutation-abilities/kinetics)

Mutations: [Mutations](/adapt/35-mutations). Upgrades: [Hunter upgrades](/adapt/upgrades/hunter). Skill: [Hunter](/adapt/22-skill-hunter).
